/**
 * Dedicated Off-Main-Thread Web Worker for MediaPipe HandLandmarker (CPU WASM XNNPACK).
 * Keeps Three.js 4x MSAA 3D rendering and UI click handlers silky smooth (0ms main-thread blocking).
 */
self.exports = {};
self.module = { exports: self.exports };
importScripts('./vision_bundle_worker.js');
const { FilesetResolver, HandLandmarker } = self.module.exports;
delete self.module;
delete self.exports;

let landmarker = null;
let procCanvas = null;
let procCtx = null;
let padCanvas = null;
let padCtx = null;
let frameCounter = 0;
let missedFrames = 0;
let lastTimestampMs = 0;
let nightLut = null;
let lowLightGain = false;
let lastAvgLuma = 128;
let visualGain = 1.0;

function ensureCanvases(w, h) {
  if (!procCanvas || procCanvas.width !== w || procCanvas.height !== h) {
    procCanvas = new OffscreenCanvas(w, h);
    procCtx = procCanvas.getContext('2d', { willReadFrequently: true });
    padCanvas = new OffscreenCanvas(w, h);
    padCtx = padCanvas.getContext('2d');
  }
}

function calibrateNightVision(rawImgData) {
  const data = rawImgData.data;
  const totalPixels = rawImgData.width * rawImgData.height;
  const stride = Math.max(1, Math.floor(totalPixels / 1024));
  const hist = new Uint32Array(256);
  let count = 0;
  let sum = 0;

  for (let p = 0; p < totalPixels; p += stride) {
    const idx = p * 4;
    const y = (data[idx] * 77 + data[idx + 1] * 150 + data[idx + 2] * 29) >> 8;
    hist[y]++;
    sum += y;
    count++;
  }

  const avg = count > 0 ? sum / count : 128;
  lastAvgLuma = Math.round(avg);

  if (avg >= 96) {
    lowLightGain = false;
    nightLut = null;
    visualGain = 1.0;
    return;
  }

  const p5Target = Math.floor(count * 0.05);
  let acc = 0;
  let p5 = 0;
  for (let i = 0; i < 256; i++) {
    acc += hist[i];
    if (acc >= p5Target) {
      p5 = i;
      break;
    }
  }

  const blackPt = Math.max(0, Math.min(48, p5 - 4));
  const span = Math.max(52, 245 - blackPt);
  const gamma = Math.max(0.42, Math.min(0.86, 0.42 + (avg / 96) * 0.44));

  const lut = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    const norm = Math.max(0, Math.min(1, (i - blackPt) / span));
    lut[i] = Math.min(255, Math.round(Math.pow(norm, gamma) * 255));
  }
  nightLut = lut;
  lowLightGain = true;
  visualGain = Math.min(2.35, Math.max(1.3, 1.15 + (96 - avg) / 68));
}

function applyNightVision(rawImgData) {
  if (!nightLut) return;
  const lut = nightLut;
  const data = rawImgData.data;
  for (let i = 0; i < data.length; i += 4) {
    data[i] = lut[data[i]];
    data[i + 1] = lut[data[i + 1]];
    data[i + 2] = lut[data[i + 2]];
  }
  procCtx.putImageData(rawImgData, 0, 0);
}

self.onmessage = async (ev) => {
  const msg = ev.data;
  if (!msg) return;

  if (msg.type === 'init') {
    try {
      const mpBase = msg.baseUrl || new URL('./', self.location.href).href;
      const fileset =
        msg.wasmLoaderPath && msg.wasmBinaryPath
          ? { wasmLoaderPath: msg.wasmLoaderPath, wasmBinaryPath: msg.wasmBinaryPath }
          : await FilesetResolver.forVisionTasks(`${mpBase}wasm`);
      const baseOptions = msg.modelBuffer
        ? { modelAssetBuffer: new Uint8Array(msg.modelBuffer), delegate: 'CPU' }
        : { modelAssetPath: `${mpBase}hand_landmarker.task`, delegate: 'CPU' };
      landmarker = await HandLandmarker.createFromOptions(fileset, {
        baseOptions,
        runningMode: 'VIDEO',
        numHands: Math.max(1, Math.min(2, Number(msg.numHands) || 1)),
        minHandDetectionConfidence: 0.12,
        minHandPresenceConfidence: 0.15,
        minTrackingConfidence: 0.12
      });
      self.postMessage({ type: 'ready' });
    } catch (err) {
      self.postMessage({ type: 'error', message: String(err?.message || err) });
    }
    return;
  }

  if (msg.type === 'reset') {
    frameCounter = 0;
    missedFrames = 0;
    nightLut = null;
    lowLightGain = false;
    return;
  }

  if (msg.type === 'frame') {
    const { bitmap, ts, w, h } = msg;
    if (!landmarker || !bitmap) {
      bitmap?.close?.();
      self.postMessage({ type: 'result', landmarks: null, worldLandmarks: null, avgLuma: lastAvgLuma, lowLightGain, visualGain });
      return;
    }

    const t0 = performance.now();
    try {
      ensureCanvases(w, h);
      procCtx.drawImage(bitmap, 0, 0, w, h);
      bitmap.close();

      frameCounter++;
      const needCalibrate = frameCounter % 24 === 1;
      if (needCalibrate || nightLut) {
        const imgData = procCtx.getImageData(0, 0, w, h);
        if (needCalibrate) calibrateNightVision(imgData);
        if (nightLut) applyNightVision(imgData);
      }

      // Close-up letterboxed fallback pass when hand is missing for >= 3 frames
      const usePaddedPass = missedFrames >= 3 && frameCounter % 2 === 0;
      let detectInput = procCanvas;
      const padScale = 0.72;
      const padMargin = (1 - padScale) * 0.5;
      if (usePaddedPass) {
        padCtx.fillStyle = '#1d222c';
        padCtx.fillRect(0, 0, w, h);
        padCtx.drawImage(
          procCanvas,
          Math.round(w * padMargin),
          Math.round(h * padMargin),
          Math.round(w * padScale),
          Math.round(h * padScale)
        );
        detectInput = padCanvas;
      }

      lastTimestampMs = Math.max(lastTimestampMs + 1, Math.floor(ts));
      const res = landmarker.detectForVideo(detectInput, lastTimestampMs);

      if (res.landmarks && res.landmarks.length > 0) {
        missedFrames = 0;
        const mapHand = (rawLm) =>
          usePaddedPass
            ? rawLm.map((p) => ({
                x: Math.max(0, Math.min(1, (p.x - padMargin) / padScale)),
                y: Math.max(0, Math.min(1, (p.y - padMargin) / padScale)),
                z: p.z
              }))
            : rawLm;
        const allHands = res.landmarks.map(mapHand);
        const allWorldHands = res.worldLandmarks || [];
        self.postMessage({
          type: 'result',
          landmarks: allHands[0],
          worldLandmarks: allWorldHands[0] || null,
          hands: allHands,
          worldHands: allWorldHands,
          avgLuma: lastAvgLuma,
          lowLightGain,
          visualGain,
          inferMs: Math.round(performance.now() - t0)
        });
      } else {
        missedFrames++;
        self.postMessage({
          type: 'result',
          landmarks: null,
          worldLandmarks: null,
          hands: [],
          worldHands: [],
          avgLuma: lastAvgLuma,
          lowLightGain,
          visualGain,
          inferMs: Math.round(performance.now() - t0)
        });
      }
    } catch (err) {
      try { bitmap.close(); } catch {}
      self.postMessage({
        type: 'result',
        landmarks: null,
        worldLandmarks: null,
        avgLuma: lastAvgLuma,
        lowLightGain,
        visualGain,
        error: String(err?.message || err)
      });
    }
  }
};
