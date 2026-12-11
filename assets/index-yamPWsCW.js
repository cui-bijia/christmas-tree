(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ol="174",zs={ROTATE:0,DOLLY:1,PAN:2},Fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dd=0,_c=1,fd=2,qh=1,$h=2,vi=3,Vi=0,vn=1,Jn=2,Si=0,Hs=1,Bi=2,vc=3,xc=4,pd=5,rs=100,md=101,gd=102,_d=103,vd=104,xd=200,yd=201,Md=202,Sd=203,za=204,Ha=205,wd=206,bd=207,Ed=208,Td=209,Ad=210,Cd=211,Pd=212,Rd=213,Ld=214,Ga=0,Va=1,Wa=2,qs=3,Xa=4,Ya=5,qa=6,$a=7,jh=0,Dd=1,Id=2,ki=0,Zh=1,Kh=2,Jh=3,Bl=4,Qh=5,tu=6,eu=7,nu=300,$s=301,js=302,ja=303,Za=304,qo=306,Lr=1e3,as=1001,Ka=1002,Un=1003,Ud=1004,Kr=1005,oi=1006,na=1007,ls=1008,Ei=1009,iu=1010,su=1011,Dr=1012,kl=1013,us=1014,ai=1015,li=1016,zl=1017,Hl=1018,Zs=1020,ru=35902,ou=1021,au=1022,ti=1023,lu=1024,cu=1025,Gs=1026,Ks=1027,Gl=1028,Vl=1029,hu=1030,Wl=1031,Xl=1033,Uo=33776,No=33777,Fo=33778,Oo=33779,Ja=35840,Qa=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,_l=37820,vl=37821,Bo=36492,xl=36494,yl=36495,uu=36283,Ml=36284,Sl=36285,wl=36286,Nd=3200,Fd=3201,du=0,Od=1,xi="",bn="srgb",Js="srgb-linear",zo="linear",Se="srgb",xs=7680,yc=519,Bd=512,kd=513,zd=514,fu=515,Hd=516,Gd=517,Vd=518,Wd=519,Mc=35044,Sc="300 es",yi=2e3,Ho=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wc=1234567;const Tr=Math.PI/180,Ir=180/Math.PI;function ps(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Yl(i,t){return(i%t+t)%t}function Xd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ar(i,t,e){return(1-e)*i+e*t}function qd(i,t,e,n){return Ar(i,t,1-Math.exp(-e*n))}function $d(i,t=1){return t-Math.abs(Yl(i,t*2)-t)}function jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jd(i,t){return i+Math.random()*(t-i)}function Qd(i){return i*(.5-Math.random())}function tf(i){i!==void 0&&(wc=i);let t=wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ef(i){return i*Tr}function nf(i){return i*Ir}function sf(i){return(i&i-1)===0&&i!==0}function rf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function af(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ve={DEG2RAD:Tr,RAD2DEG:Ir,generateUUID:ps,clamp:ae,euclideanModulo:Yl,mapLinear:Xd,inverseLerp:Yd,lerp:Ar,damp:qd,pingpong:$d,smoothstep:jd,smootherstep:Zd,randInt:Kd,randFloat:Jd,randFloatSpread:Qd,seededRandom:tf,degToRad:ef,radToDeg:nf,isPowerOfTwo:sf,ceilPowerOfTwo:rf,floorPowerOfTwo:of,setQuaternionFromProperEuler:af,normalize:Mn,denormalize:Ns};class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class le{constructor(t,e,n,s,r,o,a,l,c){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],A=s[1],w=s[4],y=s[7],D=s[2],L=s[5],S=s[8];return r[0]=o*v+a*A+l*D,r[3]=o*m+a*w+l*L,r[6]=o*p+a*y+l*S,r[1]=c*v+h*A+u*D,r[4]=c*m+h*w+u*L,r[7]=c*p+h*y+u*S,r[2]=d*v+f*A+g*D,r[5]=d*m+f*w+g*L,r[8]=d*p+f*y+g*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ia.makeScale(t,e)),this}rotate(t){return this.premultiply(ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ia=new le;function pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){const i=Go("canvas");return i.style.display="block",i}const bc={};function es(i){i in bc||(bc[i]=!0,console.warn(i))}function cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function uf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ec=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function df(){const i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?zo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Ec,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}const xe=df();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ys;class ff{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ys===void 0&&(ys=Go("canvas")),ys.width=t.width,ys.height=t.height;const n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ys}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Go("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pf=0;class ql{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sa(s[o].image)):r.push(sa(s[o]))}else r=sa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function sa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mf=0;class xn extends fs{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,n=as,s=as,r=oi,o=ls,a=ti,l=Ei,c=xn.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ps(),this.name="",this.source=new ql(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=nu;xn.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,y=(f+1)/2,D=(p+1)/2,L=(h+d)/4,S=(u+v)/4,T=(g+m)/4;return w>y&&w>D?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=L/n,r=S/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=L/s,r=T/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=S/r,s=T/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-v)/A,this.z=(d-h)/A,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gf extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ql(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends gf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mu extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _f extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,A=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const D=Math.sqrt(w),L=Math.atan2(D,p*A);m=Math.sin(m*L)/D,a=Math.sin(a*L)/D}const y=a*A;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-a){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ac.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ra.copy(this).projectOnVector(t),this.sub(ra)}reflect(t){return this.sub(ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ra=new P,Ac=new Wi;class ms{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),Qr.subVectors(this.max,dr),Ms.subVectors(t.a,dr),Ss.subVectors(t.b,dr),ws.subVectors(t.c,dr),Ai.subVectors(Ss,Ms),Ci.subVectors(ws,Ss),ji.subVectors(Ms,ws);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-ji.z,ji.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,ji.z,0,-ji.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-ji.y,ji.x,0];return!oa(e,Ms,Ss,ws,Qr)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,Ms,Ss,ws,Qr))?!1:(to.crossVectors(Ai,Ci),e=[to.x,to.y,to.z],oa(e,Ms,Ss,ws,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const di=[new P,new P,new P,new P,new P,new P,new P,new P],qn=new P,Jr=new ms,Ms=new P,Ss=new P,ws=new P,Ai=new P,Ci=new P,ji=new P,dr=new P,Qr=new P,to=new P,Zi=new P;function oa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);const a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const vf=new ms,fr=new P,aa=new P;class rr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):vf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);const e=fr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(aa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(aa)),this.expandByPoint(fr.copy(t.center).sub(aa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fi=new P,la=new P,eo=new P,Pi=new P,ca=new P,no=new P,ha=new P;class $o{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){la.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(la);const r=t.distanceTo(e)*.5,o=-this.direction.dot(eo),a=Pi.dot(this.direction),l=-Pi.dot(eo),c=Pi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(la).addScaledVector(eo,d),f}intersectSphere(t,e){fi.subVectors(t.center,this.origin);const n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){ca.subVectors(e,t),no.subVectors(n,t),ha.crossVectors(ca,no);let o=this.direction.dot(ha),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);const l=a*this.direction.dot(no.crossVectors(Pi,no));if(l<0)return null;const c=a*this.direction.dot(ca.cross(Pi));if(c<0||l+c>o)return null;const h=-a*Pi.dot(ha);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),o=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xf,t,yf)}lookAt(t,e,n){const s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ri.crossVectors(n,Rn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ri.crossVectors(n,Rn)),Ri.normalize(),io.crossVectors(Rn,Ri),s[0]=Ri.x,s[4]=io.x,s[8]=Rn.x,s[1]=Ri.y,s[5]=io.y,s[9]=Rn.y,s[2]=Ri.z,s[6]=io.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],A=n[3],w=n[7],y=n[11],D=n[15],L=s[0],S=s[4],T=s[8],x=s[12],_=s[1],b=s[5],I=s[9],U=s[13],F=s[2],W=s[6],H=s[10],X=s[14],G=s[3],et=s[7],ht=s[11],mt=s[15];return r[0]=o*L+a*_+l*F+c*G,r[4]=o*S+a*b+l*W+c*et,r[8]=o*T+a*I+l*H+c*ht,r[12]=o*x+a*U+l*X+c*mt,r[1]=h*L+u*_+d*F+f*G,r[5]=h*S+u*b+d*W+f*et,r[9]=h*T+u*I+d*H+f*ht,r[13]=h*x+u*U+d*X+f*mt,r[2]=g*L+v*_+m*F+p*G,r[6]=g*S+v*b+m*W+p*et,r[10]=g*T+v*I+m*H+p*ht,r[14]=g*x+v*U+m*X+p*mt,r[3]=A*L+w*_+y*F+D*G,r[7]=A*S+w*b+y*W+D*et,r[11]=A*T+w*I+y*H+D*ht,r[15]=A*x+w*U+y*X+D*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],A=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,w=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*v*c-g*u*c+g*a*f-o*v*f-h*a*p+o*u*p,D=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,L=e*A+n*w+s*y+r*D;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/L;return t[0]=A*S,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*S,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*S,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*S,t[4]=w*S,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*S,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*S,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*S,t[8]=y*S,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*S,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*S,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*S,t[12]=D*S,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*S,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*S,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*S,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,A=l*c,w=l*h,y=l*u,D=n.x,L=n.y,S=n.z;return s[0]=(1-(v+p))*D,s[1]=(f+y)*D,s[2]=(g-w)*D,s[3]=0,s[4]=(f-y)*L,s[5]=(1-(d+p))*L,s[6]=(m+A)*L,s[7]=0,s[8]=(g+w)*S,s[9]=(m-A)*S,s[10]=(1-(d+v))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=bs.set(s[0],s[1],s[2]).length();const o=bs.set(s[4],s[5],s[6]).length(),a=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);const c=1/r,h=1/o,u=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=yi){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===yi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ho)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h;let g,v;if(a===yi)g=(o+r)*u,v=-2*u;else if(a===Ho)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bs=new P,$n=new Me,xf=new P(0,0,0),yf=new P(1,1,1),Ri=new P,io=new P,Rn=new P,Cc=new Me,Pc=new Wi;class ci{constructor(t=0,e=0,n=0,s=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class $l{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mf=0;const Rc=new P,Es=new Wi,pi=new Me,so=new P,pr=new P,Sf=new P,wf=new Wi,Lc=new P(1,0,0),Dc=new P(0,1,0),Ic=new P(0,0,1),Uc={type:"added"},bf={type:"removed"},Ts={type:"childadded",child:null},ua={type:"childremoved",child:null};class Qe extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DEFAULT_UP.clone();const t=new P,e=new ci,n=new Wi,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new le}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Rc.copy(t).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?so.copy(t):so.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(pr,so,this.up):pi.lookAt(so,pr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(pi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bf),ua.child=t,this.dispatchEvent(ua),ua.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Qe.DEFAULT_UP=new P(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new P,mi=new P,da=new P,gi=new P,As=new P,Cs=new P,Nc=new P,fa=new P,pa=new P,ma=new P,ga=new Ee,_a=new Ee,va=new Ee;class Qn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),mi.subVectors(n,e),da.subVectors(t,e);const o=jn.dot(jn),a=jn.dot(mi),l=jn.dot(da),c=mi.dot(mi),h=mi.dot(da),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ga.setScalar(0),_a.setScalar(0),va.setScalar(0),ga.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),va.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ga,r.x),o.addScaledVector(_a,r.y),o.addScaledVector(va,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),mi.subVectors(t,e),jn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),jn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Qn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;As.subVectors(s,n),Cs.subVectors(r,n),fa.subVectors(t,n);const l=As.dot(fa),c=Cs.dot(fa);if(l<=0&&c<=0)return e.copy(n);pa.subVectors(t,s);const h=As.dot(pa),u=Cs.dot(pa);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(As,o);ma.subVectors(t,r);const f=As.dot(ma),g=Cs.dot(ma);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Cs,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Nc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Nc,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(As,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ro={h:0,s:0,l:0};function xa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Yl(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xa(o,r,t+1/3),this.g=xa(o,r,t),this.b=xa(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){const n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return xe.fromWorkingColorSpace(mn.copy(this),t),Math.round(ae(mn.r*255,0,255))*65536+Math.round(ae(mn.g*255,0,255))*256+Math.round(ae(mn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(mn.copy(this),e);const n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=bn){xe.fromWorkingColorSpace(mn.copy(this),t);const e=mn.r,n=mn.g,s=mn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(ro);const n=Ar(Li.h,ro.h,e),s=Ar(Li.s,ro.s,e),r=Ar(Li.l,ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new qt;qt.NAMES=gu;let Ef=0;class or extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Hs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ha,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bi extends or{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ze=new P,oo=new rt;let Tf=0;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mc,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mc&&(t.usage=this.usage),t}}class _u extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vu extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Af=0;const zn=new Me,ya=new Qe,Ps=new P,Ln=new ms,mr=new ms,an=new P;class Ue extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?vu:_u)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ve(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Ln.min,mr.min),Ln.expandByPoint(an),an.addVectors(Ln.max,mr.max),Ln.expandByPoint(an)):(Ln.expandByPoint(mr.min),Ln.expandByPoint(mr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),an.add(Ps)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new P,l[T]=new P;const c=new P,h=new P,u=new P,d=new rt,f=new rt,g=new rt,v=new P,m=new P;function p(T,x,_){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(b),a[T].add(v),a[x].add(v),a[_].add(v),l[T].add(m),l[x].add(m),l[_].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let T=0,x=A.length;T<x;++T){const _=A[T],b=_.start,I=_.count;for(let U=b,F=b+I;U<F;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const w=new P,y=new P,D=new P,L=new P;function S(T){D.fromBufferAttribute(s,T),L.copy(D);const x=a[T];w.copy(x),w.sub(D.multiplyScalar(D.dot(x))).normalize(),y.crossVectors(L,x);const b=y.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,b)}for(let T=0,x=A.length;T<x;++T){const _=A[T],b=_.start,I=_.count;for(let U=b,F=b+I;U<F;U+=3)S(t.getX(U+0)),S(t.getX(U+1)),S(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fc=new Me,Ki=new $o,ao=new rr,Oc=new P,lo=new P,co=new P,ho=new P,Ma=new P,uo=new P,Bc=new P,fo=new P;class j extends Qe{constructor(t=new Ue,e=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ma.fromBufferAttribute(u,t),o?uo.addScaledVector(Ma,h):uo.addScaledVector(Ma.sub(e),h))}e.add(uo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(ao.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(ao,Oc)===null||Ki.origin.distanceToSquared(Oc)>(t.far-t.near)**2))&&(Fc.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],A=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=A,D=w;y<D;y+=3){const L=a.getX(y),S=a.getX(y+1),T=a.getX(y+2);s=po(this,p,t,n,c,h,u,L,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const A=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);s=po(this,o,t,n,c,h,u,A,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],A=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=A,D=w;y<D;y+=3){const L=y,S=y+1,T=y+2;s=po(this,p,t,n,c,h,u,L,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const A=m,w=m+1,y=m+2;s=po(this,o,t,n,c,h,u,A,w,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Cf(i,t,e,n,s,r,o,a){let l;if(t.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vi,a),l===null)return null;fo.copy(a),fo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(fo);return c<e.near||c>e.far?null:{distance:c,point:fo.clone(),object:i}}function po(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,lo),i.getVertexPosition(l,co),i.getVertexPosition(c,ho);const h=Cf(i,t,e,n,lo,co,ho,Bc);if(h){const u=new P;Qn.getBarycoord(Bc,lo,co,ho,u),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,l,c,u,new rt)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,a,l,c,u,new rt)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};Qn.getNormal(lo,co,ho,d.normal),h.face=d,h.barycoord=u}return h}class ze extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(v,m,p,A,w,y,D,L,S,T,x){const _=y/S,b=D/T,I=y/2,U=D/2,F=L/2,W=S+1,H=T+1;let X=0,G=0;const et=new P;for(let ht=0;ht<H;ht++){const mt=ht*b-U;for(let Ct=0;Ct<W;Ct++){const bt=Ct*_-I;et[v]=bt*A,et[m]=mt*w,et[p]=F,c.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[p]=L>0?1:-1,h.push(et.x,et.y,et.z),u.push(Ct/S),u.push(1-ht/T),X+=1}}for(let ht=0;ht<T;ht++)for(let mt=0;mt<S;mt++){const Ct=d+mt+W*ht,bt=d+mt+W*(ht+1),Z=d+(mt+1)+W*(ht+1),at=d+(mt+1)+W*ht;l.push(Ct,bt,at),l.push(bt,Z,at),G+=6}a.addGroup(f,G,x),f+=G,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Sn(i){const t={};for(let e=0;e<i.length;e++){const n=Qs(i[e]);for(const s in n)t[s]=n[s]}return t}function Pf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Ur={clone:Qs,merge:Sn};var Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends or{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yu extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new P,kc=new rt,zc=new rt;class Dn extends yu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,kc,zc),e.subVectors(zc,kc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Rs=-90,Ls=1;class Df extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(Rs,Ls,t,e);s.layers=this.layers,this.add(s);const r=new Dn(Rs,Ls,t,e);r.layers=this.layers,this.add(r);const o=new Dn(Rs,Ls,t,e);o.layers=this.layers,this.add(o);const a=new Dn(Rs,Ls,t,e);a.layers=this.layers,this.add(a);const l=new Dn(Rs,Ls,t,e);l.layers=this.layers,this.add(l);const c=new Dn(Rs,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Mu extends xn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class If extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Mu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:oi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ze(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Si});r.uniforms.tEquirect.value=e;const o=new j(s,r),a=e.minFilter;return e.minFilter===ls&&(e.minFilter=oi),new Df(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class re extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Uf={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class jl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new jl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Su extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Nf extends xn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Un,h=Un,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hc extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ds=new Me,Gc=new Me,mo=[],Vc=new ms,Ff=new Me,gr=new j,_r=new rr;class Vo extends j{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ff)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Vc.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Vc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),_r.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Gc.multiplyMatrices(n,Ds),gr.matrixWorld=Gc,gr.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){const l=mo[o];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nf(new Float32Array(s*this.count),s,this.count,Gl,ai));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wa=new P,Of=new P,Bf=new le;class Fi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=wa.subVectors(n,e).cross(Of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bf.getNormalMatrix(t),s=this.coplanarPoint(wa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new rr,go=new P;class Zl{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],A=s[13],w=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+o,d+h,m+g,y+A).normalize(),n[3].setComponents(l-o,d-h,m-g,y-A).normalize(),n[4].setComponents(l-a,d-u,m-v,y-w).normalize(),e===yi)n[5].setComponents(l+a,d+u,m+v,y+w).normalize();else if(e===Ho)n[5].setComponents(a,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jo extends or{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wc=new Me,bl=new $o,_o=new rr,vo=new P;class Ws extends Qe{constructor(t=new Ue,e=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Wc.copy(s).invert(),bl.copy(t.ray).applyMatrix4(Wc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);vo.fromBufferAttribute(u,m),Xc(vo,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)vo.fromBufferAttribute(u,g),Xc(vo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xc(i,t,e,n,s,r,o){const a=bl.distanceSqToPoint(i);if(a<e){const l=new P;bl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Zn extends xn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wu extends xn{constructor(t,e,n,s,r,o,a,l,c,h=Gs){if(h!==Gs&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=us),n===void 0&&h===Ks&&(n=Zs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Un,this.minFilter=l!==void 0?l:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ql(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,s=[],r=[],o=[],a=new P,l=new Me;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kl extends hi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kf extends Kl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Jl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const xo=new P,ba=new Jl,Ea=new Jl,Ta=new Jl;class qe extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),c=xo);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ba.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Ea.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Ta.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ea.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ta.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ba.calc(l),Ea.calc(l),Ta.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function zf(i,t){const e=1-i;return e*e*t}function Hf(i,t){return 2*(1-i)*i*t}function Gf(i,t){return i*i*t}function Cr(i,t,e,n){return zf(i,t)+Hf(i,e)+Gf(i,n)}function Vf(i,t){const e=1-i;return e*e*e*t}function Wf(i,t){const e=1-i;return 3*e*e*i*t}function Xf(i,t){return 3*(1-i)*i*i*t}function Yf(i,t){return i*i*i*t}function Pr(i,t,e,n,s){return Vf(i,t)+Wf(i,e)+Xf(i,n)+Yf(i,s)}class bu extends hi{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qf extends hi{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y),Pr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eu extends hi{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $f extends hi{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tu extends hi{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Au extends hi{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y),Cr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Yc(a,l.x,c.x,h.x,u.x),Yc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new rt().fromArray(s))}return this}}var Wo=Object.freeze({__proto__:null,ArcCurve:kf,CatmullRomCurve3:qe,CubicBezierCurve:bu,CubicBezierCurve3:qf,EllipseCurve:Kl,LineCurve:Eu,LineCurve3:$f,QuadraticBezierCurve:Tu,QuadraticBezierCurve3:Au,SplineCurve:Cu});class jf extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wo[s.type]().fromJSON(s))}return this}}class qc extends jf{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Eu(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Tu(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new bu(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Cu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Kl(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Xo extends Ue{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,d=new rt,f=new P,g=new P,v=new P;let m=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let A=0;A<=e;A++){const w=n+A*h*s,y=Math.sin(w),D=Math.cos(w);for(let L=0;L<=t.length-1;L++){u.x=t[L].x*y,u.y=t[L].y,u.z=t[L].x*D,o.push(u.x,u.y,u.z),d.x=A/e,d.y=L/(t.length-1),a.push(d.x,d.y);const S=l[3*L+0]*y,T=l[3*L+1],x=l[3*L+0]*D;c.push(S,T,x)}}for(let A=0;A<e;A++)for(let w=0;w<t.length-1;w++){const y=w+A*t.length,D=y,L=y+t.length,S=y+t.length+1,T=y+1;r.push(D,L,T),r.push(S,T,L)}this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.points,t.segments,t.phiStart,t.phiLength)}}class Ql extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new P,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ql(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class _n extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;A(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function A(){const y=new P,D=new P;let L=0;const S=(e-t)/n;for(let T=0;T<=r;T++){const x=[],_=T/r,b=_*(e-t)+t;for(let I=0;I<=s;I++){const U=I/s,F=U*l+a,W=Math.sin(F),H=Math.cos(F);D.x=b*W,D.y=-_*n+m,D.z=b*H,u.push(D.x,D.y,D.z),y.set(W,S,H).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-_),x.push(g++)}v.push(x)}for(let T=0;T<s;T++)for(let x=0;x<r;x++){const _=v[x][T],b=v[x+1][T],I=v[x+1][T+1],U=v[x][T+1];(t>0||x!==0)&&(h.push(_,b,U),L+=3),(e>0||x!==r-1)&&(h.push(b,I,U),L+=3)}c.addGroup(p,L,0),p+=L}function w(y){const D=g,L=new rt,S=new P;let T=0;const x=y===!0?t:e,_=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;const b=g;for(let I=0;I<=s;I++){const F=I/s*l+a,W=Math.cos(F),H=Math.sin(F);S.x=x*H,S.y=m*_,S.z=x*W,u.push(S.x,S.y,S.z),d.push(0,_,0),L.x=W*.5+.5,L.y=H*.5*_+.5,f.push(L.x,L.y),g++}for(let I=0;I<s;I++){const U=D+I,F=b+I;y===!0?h.push(F,F+1,U):h.push(F+1,F,U),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hn extends _n{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Hn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cs extends qc{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new qc().fromJSON(s))}return this}}class Zf{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=Pu(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,d,f,g;if(s&&(o=ep(t,e,o,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let v=n;v<r;v+=n)d=t[v],f=t[v+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Nr(o,a,n,l,c,g,0),a}}function Pu(i,t,e,n,s){let r,o;if(s===dp(i,t,e,n)>0)for(r=t;r<e;r+=n)o=$c(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=$c(r,i[r],i[r+1],o);return o&&Zo(o,o.next)&&(Or(o),o=o.next),o}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zo(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&op(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Jf(i,n,s,r):Kf(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Or(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Qf(ds(i),t,e),Nr(i,t,e,n,s,r,2)):o===2&&tp(i,t,e,n,s,r):Nr(ds(i),t,e,n,s,r,1);break}}}function Kf(i){const t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Os(s,a,r,l,o,c,g.x,g.y)&&Ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jf(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=El(f,g,t,e,n),A=El(v,m,t,e,n);let w=i.prevZ,y=i.nextZ;for(;w&&w.z>=p&&y&&y.z<=A;){if(w.x>=f&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Os(a,h,l,u,c,d,w.x,w.y)&&Ge(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Os(a,h,l,u,c,d,y.x,y.y)&&Ge(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Os(a,h,l,u,c,d,w.x,w.y)&&Ge(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=A;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Os(a,h,l,u,c,d,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Qf(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Zo(s,r)&&Ru(s,n,n.next,r)&&Fr(s,r)&&Fr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Or(n),Or(n.next),n=i=r),n=n.next}while(n!==i);return ds(n)}function tp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cp(o,a)){let l=Lu(o,a);o=ds(o,o.next),l=ds(l,l.next),Nr(o,t,e,n,s,r,0),Nr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ep(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Pu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(lp(c));for(s.sort(np),r=0;r<s.length;r++)e=ip(s[r],e);return e}function np(i,t){return i.x-t.x}function ip(i,t){const e=sp(i,t);if(!e)return t;const n=Lu(e,i);return ds(n,n.next),ds(e,e.next)}function sp(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Os(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Fr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&rp(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function rp(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function op(i,t,e,n){let s=i;do s.z===0&&(s.z=El(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ap(s)}function ap(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function El(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Os(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function cp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hp(i,t)&&(Fr(i,t)&&Fr(t,i)&&up(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Zo(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zo(i,t){return i.x===t.x&&i.y===t.y}function Ru(i,t,e,n){const s=Mo(Ge(i,t,e)),r=Mo(Ge(i,t,n)),o=Mo(Ge(e,n,i)),a=Mo(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&yo(i,e,t)||r===0&&yo(i,n,t)||o===0&&yo(e,i,n)||a===0&&yo(e,t,n))}function yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mo(i){return i>0?1:i<0?-1:0}function hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ru(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fr(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function up(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lu(i,t){const e=new Tl(i.i,i.x,i.y),n=new Tl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $c(i,t,e,n){const s=new Tl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class zi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return zi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];jc(t),Zc(n,t);let o=t.length;e.forEach(jc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Zc(n,e[l]);const a=Zf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function jc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class tr extends Ue{constructor(t=new cs([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:fp;let w,y=!1,D,L,S,T;p&&(w=p.getSpacedPoints(h),y=!0,d=!1,D=p.computeFrenetFrames(h,!1),L=new P,S=new P,T=new P),d||(m=0,f=0,g=0,v=0);const x=a.extractPoints(c);let _=x.shape;const b=x.holes;if(!zi.isClockWise(_)){_=_.reverse();for(let ot=0,st=b.length;ot<st;ot++){const R=b[ot];zi.isClockWise(R)&&(b[ot]=R.reverse())}}const U=zi.triangulateShape(_,b),F=_;for(let ot=0,st=b.length;ot<st;ot++){const R=b[ot];_=_.concat(R)}function W(ot,st,R){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(st,R)}const H=_.length,X=U.length;function G(ot,st,R){let Dt,pt,Pt;const dt=ot.x-st.x,kt=ot.y-st.y,tt=R.x-ot.x,C=R.y-ot.y,M=dt*dt+kt*kt,O=dt*C-kt*tt;if(Math.abs(O)>Number.EPSILON){const J=Math.sqrt(M),K=Math.sqrt(tt*tt+C*C),Y=st.x-kt/J,Rt=st.y+dt/J,St=R.x-C/K,At=R.y+tt/K,Jt=((St-Y)*C-(At-Rt)*tt)/(dt*C-kt*tt);Dt=Y+dt*Jt-ot.x,pt=Rt+kt*Jt-ot.y;const lt=Dt*Dt+pt*pt;if(lt<=2)return new rt(Dt,pt);Pt=Math.sqrt(lt/2)}else{let J=!1;dt>Number.EPSILON?tt>Number.EPSILON&&(J=!0):dt<-Number.EPSILON?tt<-Number.EPSILON&&(J=!0):Math.sign(kt)===Math.sign(C)&&(J=!0),J?(Dt=-kt,pt=dt,Pt=Math.sqrt(M)):(Dt=dt,pt=kt,Pt=Math.sqrt(M/2))}return new rt(Dt/Pt,pt/Pt)}const et=[];for(let ot=0,st=F.length,R=st-1,Dt=ot+1;ot<st;ot++,R++,Dt++)R===st&&(R=0),Dt===st&&(Dt=0),et[ot]=G(F[ot],F[R],F[Dt]);const ht=[];let mt,Ct=et.concat();for(let ot=0,st=b.length;ot<st;ot++){const R=b[ot];mt=[];for(let Dt=0,pt=R.length,Pt=pt-1,dt=Dt+1;Dt<pt;Dt++,Pt++,dt++)Pt===pt&&(Pt=0),dt===pt&&(dt=0),mt[Dt]=G(R[Dt],R[Pt],R[dt]);ht.push(mt),Ct=Ct.concat(mt)}for(let ot=0;ot<m;ot++){const st=ot/m,R=f*Math.cos(st*Math.PI/2),Dt=g*Math.sin(st*Math.PI/2)+v;for(let pt=0,Pt=F.length;pt<Pt;pt++){const dt=W(F[pt],et[pt],Dt);it(dt.x,dt.y,-R)}for(let pt=0,Pt=b.length;pt<Pt;pt++){const dt=b[pt];mt=ht[pt];for(let kt=0,tt=dt.length;kt<tt;kt++){const C=W(dt[kt],mt[kt],Dt);it(C.x,C.y,-R)}}}const bt=g+v;for(let ot=0;ot<H;ot++){const st=d?W(_[ot],Ct[ot],bt):_[ot];y?(S.copy(D.normals[0]).multiplyScalar(st.x),L.copy(D.binormals[0]).multiplyScalar(st.y),T.copy(w[0]).add(S).add(L),it(T.x,T.y,T.z)):it(st.x,st.y,0)}for(let ot=1;ot<=h;ot++)for(let st=0;st<H;st++){const R=d?W(_[st],Ct[st],bt):_[st];y?(S.copy(D.normals[ot]).multiplyScalar(R.x),L.copy(D.binormals[ot]).multiplyScalar(R.y),T.copy(w[ot]).add(S).add(L),it(T.x,T.y,T.z)):it(R.x,R.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){const st=ot/m,R=f*Math.cos(st*Math.PI/2),Dt=g*Math.sin(st*Math.PI/2)+v;for(let pt=0,Pt=F.length;pt<Pt;pt++){const dt=W(F[pt],et[pt],Dt);it(dt.x,dt.y,u+R)}for(let pt=0,Pt=b.length;pt<Pt;pt++){const dt=b[pt];mt=ht[pt];for(let kt=0,tt=dt.length;kt<tt;kt++){const C=W(dt[kt],mt[kt],Dt);y?it(C.x,C.y+w[h-1].y,w[h-1].x+R):it(C.x,C.y,u+R)}}}Z(),at();function Z(){const ot=s.length/3;if(d){let st=0,R=H*st;for(let Dt=0;Dt<X;Dt++){const pt=U[Dt];Mt(pt[2]+R,pt[1]+R,pt[0]+R)}st=h+m*2,R=H*st;for(let Dt=0;Dt<X;Dt++){const pt=U[Dt];Mt(pt[0]+R,pt[1]+R,pt[2]+R)}}else{for(let st=0;st<X;st++){const R=U[st];Mt(R[2],R[1],R[0])}for(let st=0;st<X;st++){const R=U[st];Mt(R[0]+H*h,R[1]+H*h,R[2]+H*h)}}n.addGroup(ot,s.length/3-ot,0)}function at(){const ot=s.length/3;let st=0;_t(F,st),st+=F.length;for(let R=0,Dt=b.length;R<Dt;R++){const pt=b[R];_t(pt,st),st+=pt.length}n.addGroup(ot,s.length/3-ot,1)}function _t(ot,st){let R=ot.length;for(;--R>=0;){const Dt=R;let pt=R-1;pt<0&&(pt=ot.length-1);for(let Pt=0,dt=h+m*2;Pt<dt;Pt++){const kt=H*Pt,tt=H*(Pt+1),C=st+Dt+kt,M=st+pt+kt,O=st+pt+tt,J=st+Dt+tt;Vt(C,M,O,J)}}}function it(ot,st,R){l.push(ot),l.push(st),l.push(R)}function Mt(ot,st,R){Ft(ot),Ft(st),Ft(R);const Dt=s.length/3,pt=A.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);Kt(pt[0]),Kt(pt[1]),Kt(pt[2])}function Vt(ot,st,R,Dt){Ft(ot),Ft(st),Ft(Dt),Ft(st),Ft(R),Ft(Dt);const pt=s.length/3,Pt=A.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);Kt(Pt[0]),Kt(Pt[1]),Kt(Pt[3]),Kt(Pt[1]),Kt(Pt[2]),Kt(Pt[3])}function Ft(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function Kt(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wo[s.type]().fromJSON(s)),new tr(n,t.options)}}const fp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-u),new rt(d,1-g),new rt(v,1-p)]:[new rt(a,1-l),new rt(h,1-u),new rt(f,1-g),new rt(m,1-p)]}};function pp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class In extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const A=p*d-o;for(let w=0;w<c;w++){const y=w*u-r;g.push(y,-A,0),v.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){const w=A+c*p,y=A+c*(p+1),D=A+1+c*(p+1),L=A+1+c*p;f.push(w,y,L),f.push(y,D,L)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}class tc extends Ue{constructor(t=new cs([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(r,3)),this.setAttribute("uv",new ve(o,2));function c(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;zi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const A=g[m];zi.isClockWise(A)===!0&&(g[m]=A.reverse())}const v=zi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const A=g[m];f=f.concat(A)}for(let m=0,p=f.length;m<p;m++){const A=f[m];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let m=0,p=v.length;m<p;m++){const A=v[m],w=A[0]+u,y=A[1]+u,D=A[2]+u;n.push(w,y,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return mp(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new tc(n,t.curveSegments)}}function mp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class fe extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const A=[],w=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let D=0;D<=e;D++){const L=D/e;u.x=-t*Math.cos(s+L*r)*Math.sin(o+w*a),u.y=t*Math.cos(o+w*a),u.z=t*Math.sin(s+L*r)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(L+y,1-w),A.push(c++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){const w=h[p][A+1],y=h[p][A],D=h[p+1][A],L=h[p+1][A+1];(p!==0||o>0)&&f.push(w,y,L),(p!==n-1||l<Math.PI)&&f.push(y,D,L)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ke extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,A=(s+1)*f+g;o.push(v,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ke extends Ue{constructor(t=new Au(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new rt;let h=new P;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function v(){for(let w=0;w<e;w++)m(w);m(r===!1?e:0),A(),p()}function m(w){h=t.getPointAt(w/e,h);const y=o.normals[w],D=o.binormals[w];for(let L=0;L<=s;L++){const S=L/s*Math.PI*2,T=Math.sin(S),x=-Math.cos(S);l.x=x*y.x+T*D.x,l.y=x*y.y+T*D.y,l.z=x*y.z+T*D.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){const D=(s+1)*(w-1)+(y-1),L=(s+1)*w+(y-1),S=(s+1)*w+y,T=(s+1)*(w-1)+y;g.push(D,L,T),g.push(L,S,T)}}function A(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)c.x=w/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ke(new Wo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class gp extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class he extends or{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ln extends he{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class _p extends or{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vp extends or{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ec extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xp extends ec{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Aa=new Me,Kc=new P,Jc=new P;class Du{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zl,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kc),Jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jc),e.updateMatrixWorld(),Aa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Aa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Qc=new Me,vr=new P,Ca=new P;class yp extends Du{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(vr),Ca.copy(n.position),Ca.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ca),n.updateMatrixWorld(),s.makeTranslation(-vr.x,-vr.y,-vr.z),Qc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qc)}}class Hi extends ec{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class nc extends yu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mp extends Du{constructor(){super(new nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sp extends ec{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Mp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wp extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Iu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=th(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=th();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function th(){return performance.now()}const eh=new Me;class ic{constructor(t,e,n=0,s=1/0){this.ray=new $o(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $l,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return eh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(t,e=!0,n=[]){return Al(t,this,n,e),n.sort(nh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Al(t[s],this,n,e);return n.sort(nh),n}}function nh(i,t){return i.distance-t.distance}function Al(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Al(r[o],t,e,!0)}}class ih{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class bp extends fs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function sh(i,t,e,n){const s=Ep(n);switch(e){case ou:return i*t;case lu:return i*t;case cu:return i*t*2;case Gl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case hu:return i*t*2/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case au:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case Xl:return i*t*4/s.components*s.byteLength;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case el:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bo:case xl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uu:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ep(i){switch(i){case Ei:case iu:return{byteLength:1,components:1};case Dr:case su:case li:return{byteLength:2,components:1};case zl:case Hl:return{byteLength:2,components:4};case us:case kl:case ai:return{byteLength:4,components:1};case ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,am=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,xm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Em=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,u0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,M0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,I0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,U0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,N0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,V0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,X0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,q0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,K0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ng=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:Ap,alphahash_pars_fragment:Cp,alphamap_fragment:Pp,alphamap_pars_fragment:Rp,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Ip,aomap_pars_fragment:Up,batching_pars_vertex:Np,batching_vertex:Fp,begin_vertex:Op,beginnormal_vertex:Bp,bsdfs:kp,iridescence_fragment:zp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:Yp,color_pars_fragment:qp,color_pars_vertex:$p,color_vertex:jp,common:Zp,cube_uv_reflection_fragment:Kp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:tm,emissivemap_fragment:em,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:om,envmap_pars_fragment:am,envmap_pars_vertex:lm,envmap_physical_pars_fragment:xm,envmap_vertex:cm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:dm,fog_pars_fragment:fm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:_m,lights_pars_begin:vm,lights_toon_fragment:ym,lights_toon_pars_fragment:Mm,lights_phong_fragment:Sm,lights_phong_pars_fragment:wm,lights_physical_fragment:bm,lights_physical_pars_fragment:Em,lights_fragment_begin:Tm,lights_fragment_maps:Am,lights_fragment_end:Cm,logdepthbuf_fragment:Pm,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Im,map_pars_fragment:Um,map_particle_fragment:Nm,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Bm,morphinstance_vertex:km,morphcolor_vertex:zm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Vm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:Ym,normal_pars_vertex:qm,normal_vertex:$m,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Qm,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:f0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:_0,tonemapping_fragment:v0,tonemapping_pars_fragment:x0,transmission_fragment:y0,transmission_pars_fragment:M0,uv_pars_fragment:S0,uv_pars_vertex:w0,uv_vertex:b0,worldpos_vertex:E0,background_vert:T0,background_frag:A0,backgroundCube_vert:C0,backgroundCube_frag:P0,cube_vert:R0,cube_frag:L0,depth_vert:D0,depth_frag:I0,distanceRGBA_vert:U0,distanceRGBA_frag:N0,equirect_vert:F0,equirect_frag:O0,linedashed_vert:B0,linedashed_frag:k0,meshbasic_vert:z0,meshbasic_frag:H0,meshlambert_vert:G0,meshlambert_frag:V0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:Y0,meshnormal_frag:q0,meshphong_vert:$0,meshphong_frag:j0,meshphysical_vert:Z0,meshphysical_frag:K0,meshtoon_vert:J0,meshtoon_frag:Q0,points_vert:tg,points_frag:eg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},Ut={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ri={basic:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Sn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Sn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new qt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Sn([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Sn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Sn([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Sn([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Sn([Ut.common,Ut.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Sn([Ut.lights,Ut.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ri.physical={uniforms:Sn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const So={r:0,b:0,g:0},Qi=new ci,og=new Me;function ag(i,t,e,n,s,r,o){const a=new qt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?e:t).get(y)),y}function v(w){let y=!1;const D=g(w);D===null?p(a,l):D&&D.isColor&&(p(D,1),y=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,y){const D=g(y);D&&(D.isCubeTexture||D.mapping===qo)?(h===void 0&&(h=new j(new ze(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Qs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(Qi)),h.material.toneMapped=xe.getTransfer(D.colorSpace)!==Se,(u!==D||d!==D.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=D,d=D.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new j(new In(2,2),new nn({name:"BackgroundMaterial",uniforms:Qs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=xe.getTransfer(D.colorSpace)!==Se,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||d!==D.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=D,d=D.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,y){w.getRGB(So,xu(i)),n.buffers.color.setClear(So.r,So.g,So.b,y,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:v,addToRenderList:m,dispose:A}}function lg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(_,b,I,U,F){let W=!1;const H=u(U,I,b);r!==H&&(r=H,c(r.object)),W=f(_,U,I,F),W&&g(_,U,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(_,b,I,U),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,b,I){const U=I.wireframe===!0;let F=n[_.id];F===void 0&&(F={},n[_.id]=F);let W=F[b.id];W===void 0&&(W={},F[b.id]=W);let H=W[U];return H===void 0&&(H=d(l()),W[U]=H),H}function d(_){const b=[],I=[],U=[];for(let F=0;F<e;F++)b[F]=0,I[F]=0,U[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:I,attributeDivisors:U,object:_,attributes:{},index:null}}function f(_,b,I,U){const F=r.attributes,W=b.attributes;let H=0;const X=I.getAttributes();for(const G in X)if(X[G].location>=0){const ht=F[G];let mt=W[G];if(mt===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor)),ht===void 0||ht.attribute!==mt||mt&&ht.data!==mt.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(_,b,I,U){const F={},W=b.attributes;let H=0;const X=I.getAttributes();for(const G in X)if(X[G].location>=0){let ht=W[G];ht===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(ht=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(ht=_.instanceColor));const mt={};mt.attribute=ht,ht&&ht.data&&(mt.data=ht.data),F[G]=mt,H++}r.attributes=F,r.attributesNum=H,r.index=U}function v(){const _=r.newAttributes;for(let b=0,I=_.length;b<I;b++)_[b]=0}function m(_){p(_,0)}function p(_,b){const I=r.newAttributes,U=r.enabledAttributes,F=r.attributeDivisors;I[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),F[_]!==b&&(i.vertexAttribDivisor(_,b),F[_]=b)}function A(){const _=r.newAttributes,b=r.enabledAttributes;for(let I=0,U=b.length;I<U;I++)b[I]!==_[I]&&(i.disableVertexAttribArray(I),b[I]=0)}function w(_,b,I,U,F,W,H){H===!0?i.vertexAttribIPointer(_,b,I,F,W):i.vertexAttribPointer(_,b,I,U,F,W)}function y(_,b,I,U){v();const F=U.attributes,W=I.getAttributes(),H=b.defaultAttributeValues;for(const X in W){const G=W[X];if(G.location>=0){let et=F[X];if(et===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),et!==void 0){const ht=et.normalized,mt=et.itemSize,Ct=t.get(et);if(Ct===void 0)continue;const bt=Ct.buffer,Z=Ct.type,at=Ct.bytesPerElement,_t=Z===i.INT||Z===i.UNSIGNED_INT||et.gpuType===kl;if(et.isInterleavedBufferAttribute){const it=et.data,Mt=it.stride,Vt=et.offset;if(it.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)p(G.location+Ft,it.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let Ft=0;Ft<G.locationSize;Ft++)w(G.location+Ft,mt/G.locationSize,Z,ht,Mt*at,(Vt+mt/G.locationSize*Ft)*at,_t)}else{if(et.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)p(G.location+it,et.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let it=0;it<G.locationSize;it++)m(G.location+it);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let it=0;it<G.locationSize;it++)w(G.location+it,mt/G.locationSize,Z,ht,mt*at,mt/G.locationSize*it*at,_t)}}else if(H!==void 0){const ht=H[X];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(G.location,ht);break;case 3:i.vertexAttrib3fv(G.location,ht);break;case 4:i.vertexAttrib4fv(G.location,ht);break;default:i.vertexAttrib1fv(G.location,ht)}}}}A()}function D(){T();for(const _ in n){const b=n[_];for(const I in b){const U=b[I];for(const F in U)h(U[F].object),delete U[F];delete b[I]}delete n[_]}}function L(_){if(n[_.id]===void 0)return;const b=n[_.id];for(const I in b){const U=b[I];for(const F in U)h(U[F].object),delete U[F];delete b[I]}delete n[_.id]}function S(_){for(const b in n){const I=n[b];if(I[_.id]===void 0)continue;const U=I[_.id];for(const F in U)h(U[F].object),delete U[F];delete I[_.id]}}function T(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:x,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:m,disableUnusedAttributes:A}}function cg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==ti&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const T=S===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ei&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ai&&!T)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:D,maxSamples:L}}function ug(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Fi,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const A=r?0:n,w=A*4;let y=p.clippingState||null;l.value=y,y=h(g,d,w,f);for(let D=0;D!==w;++D)y[D]=e[D];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=f;w!==v;++w,y+=4)o.copy(u[w]).applyMatrix4(A,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function dg(i){let t=new WeakMap;function e(o,a){return a===ja?o.mapping=$s:a===Za&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ja||a===Za)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new If(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Bs=4,rh=[.125,.215,.35,.446,.526,.582],os=20,Pa=new nc,oh=new qt;let Ra=null,La=0,Da=0,Ia=!1;const ns=(1+Math.sqrt(5))/2,Is=1/ns,ah=[new P(-ns,Is,0),new P(ns,Is,0),new P(-Is,0,ns),new P(Is,0,ns),new P(0,ns,-Is),new P(0,ns,Is),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],fg=new P;class Cl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=fg}=r;Ra=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,La,Da),this._renderer.xr.enabled=Ia,t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:li,format:ti,colorSpace:Js,depthBuffer:!1},s=lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pg(r)),this._blurMaterial=mg(r,t,e)}return s}_compileMaterial(t){const e=new j(this._lodPlanes[0],t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,n,s,r){const l=new Dn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(oh),u.toneMapping=ki,u.autoClear=!1;const g=new bi({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),v=new j(new ze,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(oh),m=!0);for(let A=0;A<6;A++){const w=A%3;w===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[A],r.y,r.z)):w===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[A]));const y=this._cubeSize;wo(s,w*y,A>2?y:0,y,y),u.setRenderTarget(s),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===$s||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new j(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;wo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ah[(s-r-1)%ah.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new j(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*os-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);const p=[];let A=0;for(let S=0;S<os;++S){const T=S/v,x=Math.exp(-T*T/2);p.push(x),S===0?A+=x:S<m&&(A+=2*x)}for(let S=0;S<p.length;S++)p[S]=p[S]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;const y=this._sizeLods[s],D=3*y*(s>w-Bs?s-w+Bs:0),L=4*(this._cubeSize-y);wo(e,D,L,3*y,2*y),l.setRenderTarget(e),l.render(u,Pa)}}function pg(i){const t=[],e=[],n=[];let s=i;const r=i-Bs+1+rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Bs?l=rh[o-i+Bs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,A=new Float32Array(v*g*f),w=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let L=0;L<f;L++){const S=L%3*2/3-1,T=L>2?0:-1,x=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];A.set(x,v*g*L),w.set(d,m*g*L);const _=[L,L,L,L,L,L];y.set(_,p*g*L)}const D=new Ue;D.setAttribute("position",new He(A,v)),D.setAttribute("uv",new He(w,m)),D.setAttribute("faceIndex",new He(y,p)),t.push(D),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lh(i,t,e){const n=new Vn(i,t,e);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function mg(i,t,e){const n=new Float32Array(os),s=new P(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function ch(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function hh(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function sc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ja||l===Za,h=l===$s||l===js;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Cl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Cl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function _g(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vg(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const A=f.array;v=f.version;for(let w=0,y=A.length;w<y;w+=3){const D=A[w+0],L=A[w+1],S=A[w+2];d.push(D,L,L,S,S,D)}}else if(g!==void 0){const A=g.array;v=g.version;for(let w=0,y=A.length/3-1;w<y;w+=3){const D=w+0,L=w+1,S=w+2;d.push(D,L,L,S,S,D)}}else return;const m=new(pu(d)?vu:_u)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let A=0;A<g;A++)p+=f[A]*v[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mg(i,t,e){const n=new WeakMap,s=new Ee;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let x=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let w=0;f===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let y=a.attributes.position.count*w,D=1;y>t.maxTextureSize&&(D=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const L=new Float32Array(y*D*4*u),S=new mu(L,y,D,u);S.type=ai,S.needsUpdate=!0;const T=w*4;for(let _=0;_<u;_++){const b=m[_],I=p[_],U=A[_],F=y*D*4*_;for(let W=0;W<b.count;W++){const H=W*T;f===!0&&(s.fromBufferAttribute(b,W),L[F+H+0]=s.x,L[F+H+1]=s.y,L[F+H+2]=s.z,L[F+H+3]=0),g===!0&&(s.fromBufferAttribute(I,W),L[F+H+4]=s.x,L[F+H+5]=s.y,L[F+H+6]=s.z,L[F+H+7]=0),v===!0&&(s.fromBufferAttribute(U,W),L[F+H+8]=s.x,L[F+H+9]=s.y,L[F+H+10]=s.z,L[F+H+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:S,size:new rt(y,D)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Sg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Nu=new xn,uh=new wu(1,1),Fu=new mu,Ou=new _f,Bu=new Mu,dh=[],fh=[],ph=new Float32Array(16),mh=new Float32Array(9),gh=new Float32Array(4);function ar(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=fh[t];e===void 0&&(e=new Int32Array(t),fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Ag(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;gh.set(n),i.uniformMatrix2fv(this.addr,!1,gh),rn(e,n)}}function Cg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;mh.set(n),i.uniformMatrix3fv(this.addr,!1,mh),rn(e,n)}}function Pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;ph.set(n),i.uniformMatrix4fv(this.addr,!1,ph),rn(e,n)}}function Rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function Ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Ug(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function Fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Bg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uh.compareFunction=fu,r=uh):r=Nu,e.setTexture2D(t||r,s)}function kg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ou,s)}function zg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bu,s)}function Hg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fu,s)}function Gg(i){switch(i){case 5126:return wg;case 35664:return bg;case 35665:return Eg;case 35666:return Tg;case 35674:return Ag;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Rg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ig;case 5125:return Ug;case 36294:return Ng;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Vg(i,t){i.uniform1fv(this.addr,t)}function Wg(i,t){const e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function Xg(i,t){const e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Yg(i,t){const e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function qg(i,t){const e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $g(i,t){const e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jg(i,t){const e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zg(i,t){i.uniform1iv(this.addr,t)}function Kg(i,t){i.uniform2iv(this.addr,t)}function Jg(i,t){i.uniform3iv(this.addr,t)}function Qg(i,t){i.uniform4iv(this.addr,t)}function t_(i,t){i.uniform1uiv(this.addr,t)}function e_(i,t){i.uniform2uiv(this.addr,t)}function n_(i,t){i.uniform3uiv(this.addr,t)}function i_(i,t){i.uniform4uiv(this.addr,t)}function s_(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nu,r[o])}function r_(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ou,r[o])}function o_(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bu,r[o])}function a_(i,t,e){const n=this.cache,s=t.length,r=Ko(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fu,r[o])}function l_(i){switch(i){case 5126:return Vg;case 35664:return Wg;case 35665:return Xg;case 35666:return Yg;case 35674:return qg;case 35675:return $g;case 35676:return jg;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return t_;case 36294:return e_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}class c_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gg(e.type)}}class h_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l_(e.type)}}class u_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ua=/(\w+)(\])?(\[|\.)?/g;function _h(i,t){i.seq.push(t),i.map[t.id]=t}function d_(i,t,e){const n=i.name,s=n.length;for(Ua.lastIndex=0;;){const r=Ua.exec(n),o=Ua.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_h(e,c===void 0?new c_(a,i,t):new h_(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new u_(a),_h(e,u)),e=u}}}class ko{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function vh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const f_=37297;let p_=0;function m_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const xh=new le;function g_(i){xe._getMatrix(xh,xe.workingColorSpace,i);const t=`mat3( ${xh.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m_(i.getShaderSource(t),o)}else return s}function __(i,t){const e=g_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v_(i,t){let e;switch(t){case Zh:e="Linear";break;case Kh:e="Reinhard";break;case Jh:e="Cineon";break;case Bl:e="ACESFilmic";break;case tu:e="AgX";break;case eu:e="Neutral";break;case Qh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bo=new P;function x_(){xe.getLuminanceCoefficients(bo);const i=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function M_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Mr(i){return i!==""}function Mh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(w_,E_)}const b_=new Map;function E_(i,t){let e=ce[t];if(e===void 0){const n=b_.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pl(e)}const T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(T_,A_)}function A_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function P_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case js:t="ENVMAP_TYPE_CUBE";break;case qo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:t="ENVMAP_MODE_REFRACTION";break}return t}function L_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jh:t="ENVMAP_BLENDING_MULTIPLY";break;case Dd:t="ENVMAP_BLENDING_MIX";break;case Id:t="ENVMAP_BLENDING_ADD";break}return t}function D_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function I_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=C_(e),c=P_(e),h=R_(e),u=L_(e),d=D_(e),f=y_(e),g=M_(r),v=s.createProgram();let m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Mr).join(`
`),p.length>0&&(p+=`
`)):(m=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),p=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ce.tonemapping_pars_fragment:"",e.toneMapping!==ki?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,__("linearToOutputTexel",e.outputColorSpace),x_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mr).join(`
`)),o=Pl(o),o=Mh(o,e),o=Sh(o,e),a=Pl(a),a=Mh(a,e),a=Sh(a,e),o=wh(o),a=wh(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=A+m+o,y=A+p+a,D=vh(s,s.VERTEX_SHADER,w),L=vh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,D),s.attachShader(v,L),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(b){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(D).trim(),F=s.getShaderInfoLog(L).trim();let W=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,L);else{const X=yh(s,D,"vertex"),G=yh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+X+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||F==="")&&(H=!1);H&&(b.diagnostics={runnable:W,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(D),s.deleteShader(L),T=new ko(s,v),x=S_(s,v)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,f_)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=L,this}let U_=0;class N_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new F_(t),e.set(t,n)),n}}class F_{constructor(t){this.id=U_++,this.code=t,this.usedTimes=0}}function O_(i,t,e,n,s,r,o){const a=new $l,l=new N_,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,_,b,I,U){const F=I.fog,W=U.geometry,H=x.isMeshStandardMaterial?I.environment:null,X=(x.isMeshStandardMaterial?e:t).get(x.envMap||H),G=X&&X.mapping===qo?X.image.height:null,et=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));const ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=ht!==void 0?ht.length:0;let Ct=0;W.morphAttributes.position!==void 0&&(Ct=1),W.morphAttributes.normal!==void 0&&(Ct=2),W.morphAttributes.color!==void 0&&(Ct=3);let bt,Z,at,_t;if(et){const $t=ri[et];bt=$t.vertexShader,Z=$t.fragmentShader}else bt=x.vertexShader,Z=x.fragmentShader,l.update(x),at=l.getVertexShaderID(x),_t=l.getFragmentShaderID(x);const it=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Vt=U.isInstancedMesh===!0,Ft=U.isBatchedMesh===!0,Kt=!!x.map,ot=!!x.matcap,st=!!X,R=!!x.aoMap,Dt=!!x.lightMap,pt=!!x.bumpMap,Pt=!!x.normalMap,dt=!!x.displacementMap,kt=!!x.emissiveMap,tt=!!x.metalnessMap,C=!!x.roughnessMap,M=x.anisotropy>0,O=x.clearcoat>0,J=x.dispersion>0,K=x.iridescence>0,Y=x.sheen>0,Rt=x.transmission>0,St=M&&!!x.anisotropyMap,At=O&&!!x.clearcoatMap,Jt=O&&!!x.clearcoatNormalMap,lt=O&&!!x.clearcoatRoughnessMap,xt=K&&!!x.iridescenceMap,Ot=K&&!!x.iridescenceThicknessMap,k=Y&&!!x.sheenColorMap,ct=Y&&!!x.sheenRoughnessMap,Et=!!x.specularMap,Lt=!!x.specularColorMap,Ht=!!x.specularIntensityMap,N=Rt&&!!x.transmissionMap,ft=Rt&&!!x.thicknessMap,q=!!x.gradientMap,nt=!!x.alphaMap,ut=x.alphaTest>0,yt=!!x.alphaHash,Tt=!!x.extensions;let Zt=ki;x.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Zt=i.toneMapping);const ne={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:Z,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:_t,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&U._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&U.instanceColor!==null,instancingMorph:Vt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Js,alphaToCoverage:!!x.alphaToCoverage,map:Kt,matcap:ot,envMap:st,envMapMode:st&&X.mapping,envMapCubeUVHeight:G,aoMap:R,lightMap:Dt,bumpMap:pt,normalMap:Pt,displacementMap:d&&dt,emissiveMap:kt,normalMapObjectSpace:Pt&&x.normalMapType===Od,normalMapTangentSpace:Pt&&x.normalMapType===du,metalnessMap:tt,roughnessMap:C,anisotropy:M,anisotropyMap:St,clearcoat:O,clearcoatMap:At,clearcoatNormalMap:Jt,clearcoatRoughnessMap:lt,dispersion:J,iridescence:K,iridescenceMap:xt,iridescenceThicknessMap:Ot,sheen:Y,sheenColorMap:k,sheenRoughnessMap:ct,specularMap:Et,specularColorMap:Lt,specularIntensityMap:Ht,transmission:Rt,transmissionMap:N,thicknessMap:ft,gradientMap:q,opaque:x.transparent===!1&&x.blending===Hs&&x.alphaToCoverage===!1,alphaMap:nt,alphaTest:ut,alphaHash:yt,combine:x.combine,mapUv:Kt&&v(x.map.channel),aoMapUv:R&&v(x.aoMap.channel),lightMapUv:Dt&&v(x.lightMap.channel),bumpMapUv:pt&&v(x.bumpMap.channel),normalMapUv:Pt&&v(x.normalMap.channel),displacementMapUv:dt&&v(x.displacementMap.channel),emissiveMapUv:kt&&v(x.emissiveMap.channel),metalnessMapUv:tt&&v(x.metalnessMap.channel),roughnessMapUv:C&&v(x.roughnessMap.channel),anisotropyMapUv:St&&v(x.anisotropyMap.channel),clearcoatMapUv:At&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:k&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ct&&v(x.sheenRoughnessMap.channel),specularMapUv:Et&&v(x.specularMap.channel),specularColorMapUv:Lt&&v(x.specularColorMap.channel),specularIntensityMapUv:Ht&&v(x.specularIntensityMap.channel),transmissionMapUv:N&&v(x.transmissionMap.channel),thicknessMapUv:ft&&v(x.thicknessMap.channel),alphaMapUv:nt&&v(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Pt||M),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Kt||nt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ct,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&b.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Kt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Jn,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Tt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&x.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function p(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const b in x.defines)_.push(b),_.push(x.defines[b]);return x.isRawShaderMaterial===!1&&(A(_,x),w(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function A(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function w(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){const _=g[x.type];let b;if(_){const I=ri[_];b=Ur.clone(I.uniforms)}else b=x.uniforms;return b}function D(x,_){let b;for(let I=0,U=h.length;I<U;I++){const F=h[I];if(F.cacheKey===_){b=F,++b.usedTimes;break}}return b===void 0&&(b=new I_(i,_,x,r),h.push(b)),b}function L(x){if(--x.usedTimes===0){const _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function S(x){l.remove(x)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:D,releaseProgram:L,releaseShaderCache:S,programs:h,dispose:T}}function B_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Eh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Th(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||k_),n.length>1&&n.sort(d||Eh),s.length>1&&s.sort(d||Eh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function z_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Th,i.set(n,[o])):s>=r.length?(o=new Th,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function H_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new qt};break;case"SpotLight":e={position:new P,direction:new P,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function G_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let V_=0;function W_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X_(i){const t=new H_,e=G_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new Me,o=new Me;function a(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,A=0,w=0,y=0,D=0,L=0,S=0;c.sort(W_);for(let x=0,_=c.length;x<_;x++){const b=c[x],I=b.color,U=b.intensity,F=b.distance,W=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(b.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(b.sh.coefficients[H],U);S++}else if(b.isDirectionalLight){const H=t.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const X=b.shadow,G=e.get(b);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=b.shadow.matrix,A++}n.directional[f]=H,f++}else if(b.isSpotLight){const H=t.get(b);H.position.setFromMatrixPosition(b.matrixWorld),H.color.copy(I).multiplyScalar(U),H.distance=F,H.coneCos=Math.cos(b.angle),H.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),H.decay=b.decay,n.spot[v]=H;const X=b.shadow;if(b.map&&(n.spotLightMap[D]=b.map,D++,X.updateMatrices(b),b.castShadow&&L++),n.spotLightMatrix[v]=X.matrix,b.castShadow){const G=e.get(b);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=W,y++}v++}else if(b.isRectAreaLight){const H=t.get(b);H.color.copy(I).multiplyScalar(U),H.halfWidth.set(b.width*.5,0,0),H.halfHeight.set(0,b.height*.5,0),n.rectArea[m]=H,m++}else if(b.isPointLight){const H=t.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),H.distance=b.distance,H.decay=b.decay,b.castShadow){const X=b.shadow,G=e.get(b);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=b.shadow.matrix,w++}n.point[g]=H,g++}else if(b.isHemisphereLight){const H=t.get(b);H.skyColor.copy(b.color).multiplyScalar(U),H.groundColor.copy(b.groundColor).multiplyScalar(U),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==A||T.numPointShadows!==w||T.numSpotShadows!==y||T.numSpotMaps!==D||T.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+D-L,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=S,T.directionalLength=f,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=A,T.numPointShadows=w,T.numSpotShadows=y,T.numSpotMaps=D,T.numLightProbes=S,n.version=V_++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const w=c[p];if(w.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(w.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(w.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Ah(i){const t=new X_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Y_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ah(i),t.set(s,[a])):r>=o.length?(a=new Ah(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function j_(i,t,e){let n=new Zl;const s=new rt,r=new rt,o=new Ee,a=new _p({depthPacking:Fd}),l=new vp,c={},h=e.maxTextureSize,u={[Vi]:vn,[vn]:Vi,[Jn]:Jn},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:q_,fragmentShader:$_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ue;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new j(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let p=this.type;this.render=function(L,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const x=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Si),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==vi&&this.type===vi,F=p===vi&&this.type!==vi;for(let W=0,H=L.length;W<H;W++){const X=L[W],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const et=G.getFrameExtents();if(s.multiply(et),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,G.mapSize.y=r.y)),G.map===null||U===!0||F===!0){const mt=this.type!==vi?{minFilter:Un,magFilter:Un}:{};G.map!==null&&G.map.dispose(),G.map=new Vn(s.x,s.y,mt),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ht=G.getViewportCount();for(let mt=0;mt<ht;mt++){const Ct=G.getViewport(mt);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),I.viewport(o),G.updateMatrices(X,mt),n=G.getFrustum(),y(S,T,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===vi&&A(G,T),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,_,b)};function A(L,S){const T=t.update(v);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Vn(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(S,null,T,d,v,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(S,null,T,f,v,null)}function w(L,S,T,x){let _=null;const b=T.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(b!==void 0)_=b;else if(_=T.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const I=_.uuid,U=S.uuid;let F=c[I];F===void 0&&(F={},c[I]=F);let W=F[U];W===void 0&&(W=_.clone(),F[U]=W,S.addEventListener("dispose",D)),_=W}if(_.visible=S.visible,_.wireframe=S.wireframe,x===vi?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=i.properties.get(_);I.light=T}return _}function y(L,S,T,x,_){if(L.visible===!1)return;if(L.layers.test(S.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===vi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,L.matrixWorld);const U=t.update(L),F=L.material;if(Array.isArray(F)){const W=U.groups;for(let H=0,X=W.length;H<X;H++){const G=W[H],et=F[G.materialIndex];if(et&&et.visible){const ht=w(L,et,x,_);L.onBeforeShadow(i,L,S,T,U,ht,G),i.renderBufferDirect(T,null,U,ht,L,G),L.onAfterShadow(i,L,S,T,U,ht,G)}}}else if(F.visible){const W=w(L,F,x,_);L.onBeforeShadow(i,L,S,T,U,W,null),i.renderBufferDirect(T,null,U,W,L,null),L.onAfterShadow(i,L,S,T,U,W,null)}}const I=L.children;for(let U=0,F=I.length;U<F;U++)y(I[U],S,T,x,_)}function D(L){L.target.removeEventListener("dispose",D);for(const T in c){const x=c[T],_=L.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const Z_={[Ga]:Va,[Wa]:qa,[Xa]:$a,[qs]:Ya,[Va]:Ga,[qa]:Wa,[$a]:Xa,[Ya]:qs};function K_(i,t){function e(){let N=!1;const ft=new Ee;let q=null;const nt=new Ee(0,0,0,0);return{setMask:function(ut){q!==ut&&!N&&(i.colorMask(ut,ut,ut,ut),q=ut)},setLocked:function(ut){N=ut},setClear:function(ut,yt,Tt,Zt,ne){ne===!0&&(ut*=Zt,yt*=Zt,Tt*=Zt),ft.set(ut,yt,Tt,Zt),nt.equals(ft)===!1&&(i.clearColor(ut,yt,Tt,Zt),nt.copy(ft))},reset:function(){N=!1,q=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,q=null,nt=null,ut=null;return{setReversed:function(yt){if(ft!==yt){const Tt=t.get("EXT_clip_control");ft?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT);const Zt=ut;ut=null,this.setClear(Zt)}ft=yt},getReversed:function(){return ft},setTest:function(yt){yt?it(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(yt){q!==yt&&!N&&(i.depthMask(yt),q=yt)},setFunc:function(yt){if(ft&&(yt=Z_[yt]),nt!==yt){switch(yt){case Ga:i.depthFunc(i.NEVER);break;case Va:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=yt}},setLocked:function(yt){N=yt},setClear:function(yt){ut!==yt&&(ft&&(yt=1-yt),i.clearDepth(yt),ut=yt)},reset:function(){N=!1,q=null,nt=null,ut=null,ft=!1}}}function s(){let N=!1,ft=null,q=null,nt=null,ut=null,yt=null,Tt=null,Zt=null,ne=null;return{setTest:function($t){N||($t?it(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function($t){ft!==$t&&!N&&(i.stencilMask($t),ft=$t)},setFunc:function($t,Ne,We){(q!==$t||nt!==Ne||ut!==We)&&(i.stencilFunc($t,Ne,We),q=$t,nt=Ne,ut=We)},setOp:function($t,Ne,We){(yt!==$t||Tt!==Ne||Zt!==We)&&(i.stencilOp($t,Ne,We),yt=$t,Tt=Ne,Zt=We)},setLocked:function($t){N=$t},setClear:function($t){ne!==$t&&(i.clearStencil($t),ne=$t)},reset:function(){N=!1,ft=null,q=null,nt=null,ut=null,yt=null,Tt=null,Zt=null,ne=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,A=null,w=null,y=null,D=null,L=null,S=new qt(0,0,0),T=0,x=!1,_=null,b=null,I=null,U=null,F=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=X>=2);let et=null,ht={};const mt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),bt=new Ee().fromArray(mt),Z=new Ee().fromArray(Ct);function at(N,ft,q,nt){const ut=new Uint8Array(4),yt=i.createTexture();i.bindTexture(N,yt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<q;Tt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(ft+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return yt}const _t={};_t[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(qs),pt(!1),Pt(_c),it(i.CULL_FACE),R(Si);function it(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Mt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Vt(N,ft){return u[N]!==ft?(i.bindFramebuffer(N,ft),u[N]=ft,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ft(N,ft){let q=f,nt=!1;if(N){q=d.get(ft),q===void 0&&(q=[],d.set(ft,q));const ut=N.textures;if(q.length!==ut.length||q[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Tt=ut.length;yt<Tt;yt++)q[yt]=i.COLOR_ATTACHMENT0+yt;q.length=ut.length,nt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,nt=!0);nt&&i.drawBuffers(q)}function Kt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const ot={[rs]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};ot[_d]=i.MIN,ot[vd]=i.MAX;const st={[xd]:i.ZERO,[yd]:i.ONE,[Md]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Ha]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function R(N,ft,q,nt,ut,yt,Tt,Zt,ne,$t){if(N===Si){v===!0&&(Mt(i.BLEND),v=!1);return}if(v===!1&&(it(i.BLEND),v=!0),N!==pd){if(N!==m||$t!==x){if((p!==rs||y!==rs)&&(i.blendEquation(i.FUNC_ADD),p=rs,y=rs),$t)switch(N){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}A=null,w=null,D=null,L=null,S.set(0,0,0),T=0,m=N,x=$t}return}ut=ut||ft,yt=yt||q,Tt=Tt||nt,(ft!==p||ut!==y)&&(i.blendEquationSeparate(ot[ft],ot[ut]),p=ft,y=ut),(q!==A||nt!==w||yt!==D||Tt!==L)&&(i.blendFuncSeparate(st[q],st[nt],st[yt],st[Tt]),A=q,w=nt,D=yt,L=Tt),(Zt.equals(S)===!1||ne!==T)&&(i.blendColor(Zt.r,Zt.g,Zt.b,ne),S.copy(Zt),T=ne),m=N,x=!1}function Dt(N,ft){N.side===Jn?Mt(i.CULL_FACE):it(i.CULL_FACE);let q=N.side===vn;ft&&(q=!q),pt(q),N.blending===Hs&&N.transparent===!1?R(Si):R(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function Pt(N){N!==dd?(it(i.CULL_FACE),N!==b&&(N===_c?i.cullFace(i.BACK):N===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),b=N}function dt(N){N!==I&&(H&&i.lineWidth(N),I=N)}function kt(N,ft,q){N?(it(i.POLYGON_OFFSET_FILL),(U!==ft||F!==q)&&(i.polygonOffset(ft,q),U=ft,F=q)):Mt(i.POLYGON_OFFSET_FILL)}function tt(N){N?it(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+W-1),et!==N&&(i.activeTexture(N),et=N)}function M(N,ft,q){q===void 0&&(et===null?q=i.TEXTURE0+W-1:q=et);let nt=ht[q];nt===void 0&&(nt={type:void 0,texture:void 0},ht[q]=nt),(nt.type!==N||nt.texture!==ft)&&(et!==q&&(i.activeTexture(q),et=q),i.bindTexture(N,ft||_t[N]),nt.type=N,nt.texture=ft)}function O(){const N=ht[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(N){bt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),bt.copy(N))}function ct(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function Et(N,ft){let q=c.get(ft);q===void 0&&(q=new WeakMap,c.set(ft,q));let nt=q.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(ft,N.name),q.set(N,nt))}function Lt(N,ft){const nt=c.get(ft).get(N);l.get(ft)!==nt&&(i.uniformBlockBinding(ft,nt,N.__bindingPointIndex),l.set(ft,nt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,ht={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,A=null,w=null,y=null,D=null,L=null,S=new qt(0,0,0),T=0,x=!1,_=null,b=null,I=null,U=null,F=null,bt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:Mt,bindFramebuffer:Vt,drawBuffers:Ft,useProgram:Kt,setBlending:R,setMaterial:Dt,setFlipSided:pt,setCullFace:Pt,setLineWidth:dt,setPolygonOffset:kt,setScissorTest:tt,activeTexture:C,bindTexture:M,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:K,texImage2D:xt,texImage3D:Ot,updateUBOMapping:Et,uniformBlockBinding:Lt,texStorage2D:Jt,texStorage3D:lt,texSubImage2D:Y,texSubImage3D:Rt,compressedTexSubImage2D:St,compressedTexSubImage3D:At,scissor:k,viewport:ct,reset:Ht}}function J_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):Go("canvas")}function v(C,M,O){let J=1;const K=tt(C);if((K.width>O||K.height>O)&&(J=O/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(J*K.width),Rt=Math.floor(J*K.height);u===void 0&&(u=g(Y,Rt));const St=M?g(Y,Rt):u;return St.width=Y,St.height=Rt,St.getContext("2d").drawImage(C,0,0,Y,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+Rt+")."),St}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,M,O,J,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=M;if(M===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),M===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),M===i.RGBA){const Rt=K?zo:xe.getTransfer(J);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Rt===Se?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(C,M){let O;return C?M===null||M===us||M===Zs?O=i.DEPTH24_STENCIL8:M===ai?O=i.DEPTH32F_STENCIL8:M===Dr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===us||M===Zs?O=i.DEPTH_COMPONENT24:M===ai?O=i.DEPTH_COMPONENT32F:M===Dr&&(O=i.DEPTH_COMPONENT16),O}function D(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Un&&C.minFilter!==oi?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function L(C){const M=C.target;M.removeEventListener("dispose",L),T(M),M.isVideoTexture&&h.delete(M)}function S(C){const M=C.target;M.removeEventListener("dispose",S),_(M)}function T(C){const M=n.get(C);if(M.__webglInit===void 0)return;const O=C.source,J=d.get(O);if(J){const K=J[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&x(C),Object.keys(J).length===0&&d.delete(O)}n.remove(C)}function x(C){const M=n.get(C);i.deleteTexture(M.__webglTexture);const O=C.source,J=d.get(O);delete J[M.__cacheKey],o.memory.textures--}function _(C){const M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let K=0;K<M.__webglFramebuffer[J].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[J][K]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=C.textures;for(let J=0,K=O.length;J<K;J++){const Y=n.get(O[J]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(O[J])}n.remove(C)}let b=0;function I(){b=0}function U(){const C=b;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),b+=1,C}function F(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function W(C,M){const O=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,C,M);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function H(C,M){const O=n.get(C);if(C.version>0&&O.__version!==C.version){Z(O,C,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function X(C,M){const O=n.get(C);if(C.version>0&&O.__version!==C.version){Z(O,C,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function G(C,M){const O=n.get(C);if(C.version>0&&O.__version!==C.version){at(O,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const et={[Lr]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},ht={[Un]:i.NEAREST,[Ud]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},mt={[Bd]:i.NEVER,[Wd]:i.ALWAYS,[kd]:i.LESS,[fu]:i.LEQUAL,[zd]:i.EQUAL,[Vd]:i.GEQUAL,[Hd]:i.GREATER,[Gd]:i.NOTEQUAL};function Ct(C,M){if(M.type===ai&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===oi||M.magFilter===na||M.magFilter===Kr||M.magFilter===ls||M.minFilter===oi||M.minFilter===na||M.minFilter===Kr||M.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,et[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,et[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,et[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,mt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Un||M.minFilter!==Kr&&M.minFilter!==ls||M.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function bt(C,M){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",L));const J=M.source;let K=d.get(J);K===void 0&&(K={},d.set(J,K));const Y=F(M);if(Y!==C.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[Y].usedTimes++;const Rt=K[C.__cacheKey];Rt!==void 0&&(K[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&x(M)),C.__cacheKey=Y,C.__webglTexture=K[Y].texture}return O}function Z(C,M,O){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);const K=bt(C,M),Y=M.source;e.bindTexture(J,C.__webglTexture,i.TEXTURE0+O);const Rt=n.get(Y);if(Y.version!==Rt.__version||K===!0){e.activeTexture(i.TEXTURE0+O);const St=xe.getPrimaries(xe.workingColorSpace),At=M.colorSpace===xi?null:xe.getPrimaries(M.colorSpace),Jt=M.colorSpace===xi||St===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let lt=v(M.image,!1,s.maxTextureSize);lt=kt(M,lt);const xt=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type);let k=w(M.internalFormat,xt,Ot,M.colorSpace,M.isVideoTexture);Ct(J,M);let ct;const Et=M.mipmaps,Lt=M.isVideoTexture!==!0,Ht=Rt.__version===void 0||K===!0,N=Y.dataReady,ft=D(M,lt);if(M.isDepthTexture)k=y(M.format===Ks,M.type),Ht&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,k,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,k,lt.width,lt.height,0,xt,Ot,null));else if(M.isDataTexture)if(Et.length>0){Lt&&Ht&&e.texStorage2D(i.TEXTURE_2D,ft,k,Et[0].width,Et[0].height);for(let q=0,nt=Et.length;q<nt;q++)ct=Et[q],Lt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,ct.width,ct.height,xt,Ot,ct.data):e.texImage2D(i.TEXTURE_2D,q,k,ct.width,ct.height,0,xt,Ot,ct.data);M.generateMipmaps=!1}else Lt?(Ht&&e.texStorage2D(i.TEXTURE_2D,ft,k,lt.width,lt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,xt,Ot,lt.data)):e.texImage2D(i.TEXTURE_2D,0,k,lt.width,lt.height,0,xt,Ot,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Lt&&Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,k,Et[0].width,Et[0].height,lt.depth);for(let q=0,nt=Et.length;q<nt;q++)if(ct=Et[q],M.format!==ti)if(xt!==null)if(Lt){if(N)if(M.layerUpdates.size>0){const ut=sh(ct.width,ct.height,M.format,M.type);for(const yt of M.layerUpdates){const Tt=ct.data.subarray(yt*ut/ct.data.BYTES_PER_ELEMENT,(yt+1)*ut/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,yt,ct.width,ct.height,1,xt,Tt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,ct.width,ct.height,lt.depth,xt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,k,ct.width,ct.height,lt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,ct.width,ct.height,lt.depth,xt,Ot,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,k,ct.width,ct.height,lt.depth,0,xt,Ot,ct.data)}else{Lt&&Ht&&e.texStorage2D(i.TEXTURE_2D,ft,k,Et[0].width,Et[0].height);for(let q=0,nt=Et.length;q<nt;q++)ct=Et[q],M.format!==ti?xt!==null?Lt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,ct.width,ct.height,xt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,q,k,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,ct.width,ct.height,xt,Ot,ct.data):e.texImage2D(i.TEXTURE_2D,q,k,ct.width,ct.height,0,xt,Ot,ct.data)}else if(M.isDataArrayTexture)if(Lt){if(Ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,k,lt.width,lt.height,lt.depth),N)if(M.layerUpdates.size>0){const q=sh(lt.width,lt.height,M.format,M.type);for(const nt of M.layerUpdates){const ut=lt.data.subarray(nt*q/lt.data.BYTES_PER_ELEMENT,(nt+1)*q/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,xt,Ot,ut)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,xt,Ot,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,lt.width,lt.height,lt.depth,0,xt,Ot,lt.data);else if(M.isData3DTexture)Lt?(Ht&&e.texStorage3D(i.TEXTURE_3D,ft,k,lt.width,lt.height,lt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,xt,Ot,lt.data)):e.texImage3D(i.TEXTURE_3D,0,k,lt.width,lt.height,lt.depth,0,xt,Ot,lt.data);else if(M.isFramebufferTexture){if(Ht)if(Lt)e.texStorage2D(i.TEXTURE_2D,ft,k,lt.width,lt.height);else{let q=lt.width,nt=lt.height;for(let ut=0;ut<ft;ut++)e.texImage2D(i.TEXTURE_2D,ut,k,q,nt,0,xt,Ot,null),q>>=1,nt>>=1}}else if(Et.length>0){if(Lt&&Ht){const q=tt(Et[0]);e.texStorage2D(i.TEXTURE_2D,ft,k,q.width,q.height)}for(let q=0,nt=Et.length;q<nt;q++)ct=Et[q],Lt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,xt,Ot,ct):e.texImage2D(i.TEXTURE_2D,q,k,xt,Ot,ct);M.generateMipmaps=!1}else if(Lt){if(Ht){const q=tt(lt);e.texStorage2D(i.TEXTURE_2D,ft,k,q.width,q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Ot,lt)}else e.texImage2D(i.TEXTURE_2D,0,k,xt,Ot,lt);m(M)&&p(J),Rt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function at(C,M,O){if(M.image.length!==6)return;const J=bt(C,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);const Y=n.get(K);if(K.version!==Y.__version||J===!0){e.activeTexture(i.TEXTURE0+O);const Rt=xe.getPrimaries(xe.workingColorSpace),St=M.colorSpace===xi?null:xe.getPrimaries(M.colorSpace),At=M.colorSpace===xi||Rt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Jt=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,xt=[];for(let nt=0;nt<6;nt++)!Jt&&!lt?xt[nt]=v(M.image[nt],!0,s.maxCubemapSize):xt[nt]=lt?M.image[nt].image:M.image[nt],xt[nt]=kt(M,xt[nt]);const Ot=xt[0],k=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),Et=w(M.internalFormat,k,ct,M.colorSpace),Lt=M.isVideoTexture!==!0,Ht=Y.__version===void 0||J===!0,N=K.dataReady;let ft=D(M,Ot);Ct(i.TEXTURE_CUBE_MAP,M);let q;if(Jt){Lt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Et,Ot.width,Ot.height);for(let nt=0;nt<6;nt++){q=xt[nt].mipmaps;for(let ut=0;ut<q.length;ut++){const yt=q[ut];M.format!==ti?k!==null?Lt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut,0,0,yt.width,yt.height,k,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut,Et,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut,0,0,yt.width,yt.height,k,ct,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut,Et,yt.width,yt.height,0,k,ct,yt.data)}}}else{if(q=M.mipmaps,Lt&&Ht){q.length>0&&ft++;const nt=tt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Et,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){Lt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,xt[nt].width,xt[nt].height,k,ct,xt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Et,xt[nt].width,xt[nt].height,0,k,ct,xt[nt].data);for(let ut=0;ut<q.length;ut++){const Tt=q[ut].image[nt].image;Lt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut+1,0,0,Tt.width,Tt.height,k,ct,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut+1,Et,Tt.width,Tt.height,0,k,ct,Tt.data)}}else{Lt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,k,ct,xt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Et,k,ct,xt[nt]);for(let ut=0;ut<q.length;ut++){const yt=q[ut];Lt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut+1,0,0,k,ct,yt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut+1,Et,k,ct,yt.image[nt])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Y.__version=K.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function _t(C,M,O,J,K,Y){const Rt=r.convert(O.format,O.colorSpace),St=r.convert(O.type),At=w(O.internalFormat,Rt,St,O.colorSpace),Jt=n.get(M),lt=n.get(O);if(lt.__renderTarget=M,!Jt.__hasExternalTextures){const xt=Math.max(1,M.width>>Y),Ot=Math.max(1,M.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Y,At,xt,Ot,M.depth,0,Rt,St,null):e.texImage2D(K,Y,At,xt,Ot,0,Rt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,K,lt.__webglTexture,0,pt(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,K,lt.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(C,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){const J=M.depthTexture,K=J&&J.isDepthTexture?J.type:null,Y=y(M.stencilBuffer,K),Rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=pt(M);Pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,Y,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,C)}else{const J=M.textures;for(let K=0;K<J.length;K++){const Y=J[K],Rt=r.convert(Y.format,Y.colorSpace),St=r.convert(Y.type),At=w(Y.internalFormat,Rt,St,Y.colorSpace),Jt=pt(M);O&&Pt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,At,M.width,M.height):Pt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,At,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,At,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const K=J.__webglTexture,Y=pt(M);if(M.depthTexture.format===Gs)Pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===Ks)Pt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Vt(C){const M=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){const K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",K)};J.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=J}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Mt(M.__webglFramebuffer,C)}else if(O){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),it(M.__webglDepthbuffer[J],C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),it(M.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(C,M,O){const J=n.get(C);M!==void 0&&_t(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Vt(C)}function Kt(C){const M=C.texture,O=n.get(C),J=n.get(M);C.addEventListener("dispose",S);const K=C.textures,Y=C.isWebGLCubeRenderTarget===!0,Rt=K.length>1;if(Rt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let St=0;St<6;St++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[St]=[];for(let At=0;At<M.mipmaps.length;At++)O.__webglFramebuffer[St][At]=i.createFramebuffer()}else O.__webglFramebuffer[St]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let St=0;St<M.mipmaps.length;St++)O.__webglFramebuffer[St]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let St=0,At=K.length;St<At;St++){const Jt=n.get(K[St]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Pt(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let St=0;St<K.length;St++){const At=K[St];O.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[St]);const Jt=r.convert(At.format,At.colorSpace),lt=r.convert(At.type),xt=w(At.internalFormat,Jt,lt,At.colorSpace,C.isXRRenderTarget===!0),Ot=pt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,xt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,O.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),it(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,M);for(let St=0;St<6;St++)if(M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)_t(O.__webglFramebuffer[St][At],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,At);else _t(O.__webglFramebuffer[St],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let St=0,At=K.length;St<At;St++){const Jt=K[St],lt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Ct(i.TEXTURE_2D,Jt),_t(O.__webglFramebuffer,C,Jt,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,J.__webglTexture),Ct(St,M),M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)_t(O.__webglFramebuffer[At],C,M,i.COLOR_ATTACHMENT0,St,At);else _t(O.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,St,0);m(M)&&p(St),e.unbindTexture()}C.depthBuffer&&Vt(C)}function ot(C){const M=C.textures;for(let O=0,J=M.length;O<J;O++){const K=M[O];if(m(K)){const Y=A(C),Rt=n.get(K).__webglTexture;e.bindTexture(Y,Rt),p(Y),e.unbindTexture()}}}const st=[],R=[];function Dt(C){if(C.samples>0){if(Pt(C)===!1){const M=C.textures,O=C.width,J=C.height;let K=i.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(C),St=M.length>1;if(St)for(let At=0;At<M.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<M.length;At++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);const Jt=n.get(M[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,K,i.NEAREST),l===!0&&(st.length=0,R.length=0,st.push(i.COLOR_ATTACHMENT0+At),C.depthBuffer&&C.resolveDepthBuffer===!1&&(st.push(Y),R.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let At=0;At<M.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);const Jt=n.get(M[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function pt(C){return Math.min(s.maxSamples,C.samples)}function Pt(C){const M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dt(C){const M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function kt(C,M){const O=C.colorSpace,J=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Js&&O!==xi&&(xe.getTransfer(O)===Se?(J!==ti||K!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Pt}function Q_(i,t){function e(n,s=xi){let r;const o=xe.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.BYTE;if(n===su)return i.SHORT;if(n===Dr)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===ou)return i.ALPHA;if(n===au)return i.RGB;if(n===ti)return i.RGBA;if(n===lu)return i.LUMINANCE;if(n===cu)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===Ks)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===hu)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===Uo||n===No||n===Fo||n===Oo)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Qa||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===xl||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===Ml||n===Sl||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new nn({vertexShader:tv,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new j(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class iv extends fs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new nv,m=e.getContextAttributes();let p=null,A=null;const w=[],y=[],D=new rt;let L=null;const S=new Dn;S.viewport=new Ee;const T=new Dn;T.viewport=new Ee;const x=[S,T],_=new wp;let b=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=w[Z];return at===void 0&&(at=new Sa,w[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=w[Z];return at===void 0&&(at=new Sa,w[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=w[Z];return at===void 0&&(at=new Sa,w[Z]=at),at.getHandSpace()};function U(Z){const at=y.indexOf(Z.inputSource);if(at===-1)return;const _t=w[at];_t!==void 0&&(_t.update(Z.inputSource,Z.frame,c||o),_t.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<w.length;Z++){const at=y[Z];at!==null&&(y[Z]=null,w[Z].disconnect(at))}b=null,I=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,A=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,it=null,Mt=null;m.depth&&(Mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?Ks:Gs,it=m.stencil?Zs:us);const Vt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Vn(d.textureWidth,d.textureHeight,{format:ti,type:Ei,depthTexture:new wu(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Vn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(Z){for(let at=0;at<Z.removed.length;at++){const _t=Z.removed[at],it=y.indexOf(_t);it>=0&&(y[it]=null,w[it].disconnect(_t))}for(let at=0;at<Z.added.length;at++){const _t=Z.added[at];let it=y.indexOf(_t);if(it===-1){for(let Vt=0;Vt<w.length;Vt++)if(Vt>=y.length){y.push(_t),it=Vt;break}else if(y[Vt]===null){y[Vt]=_t,it=Vt;break}if(it===-1)break}const Mt=w[it];Mt&&Mt.connect(_t)}}const H=new P,X=new P;function G(Z,at,_t){H.setFromMatrixPosition(at.matrixWorld),X.setFromMatrixPosition(_t.matrixWorld);const it=H.distanceTo(X),Mt=at.projectionMatrix.elements,Vt=_t.projectionMatrix.elements,Ft=Mt[14]/(Mt[10]-1),Kt=Mt[14]/(Mt[10]+1),ot=(Mt[9]+1)/Mt[5],st=(Mt[9]-1)/Mt[5],R=(Mt[8]-1)/Mt[0],Dt=(Vt[8]+1)/Vt[0],pt=Ft*R,Pt=Ft*Dt,dt=it/(-R+Dt),kt=dt*-R;if(at.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(kt),Z.translateZ(dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Mt[10]===-1)Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const tt=Ft+dt,C=Kt+dt,M=pt-kt,O=Pt+(it-kt),J=ot*Kt/C*tt,K=st*Kt/C*tt;Z.projectionMatrix.makePerspective(M,O,J,K,tt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function et(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,_t=Z.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(_t=v.depthFar)),_.near=T.near=S.near=at,_.far=T.far=S.far=_t,(b!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,I=_.far),S.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,_.layers.mask=S.layers.mask|T.layers.mask;const it=Z.parent,Mt=_.cameras;et(_,it);for(let Vt=0;Vt<Mt.length;Vt++)et(Mt[Vt],it);Mt.length===2?G(_,S,T):_.projectionMatrix.copy(S.projectionMatrix),ht(Z,_,it)};function ht(Z,at,_t){_t===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(_t.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ir*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let mt=null;function Ct(Z,at){if(h=at.getViewerPose(c||o),g=at,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let it=!1;_t.length!==_.cameras.length&&(_.cameras.length=0,it=!0);for(let Ft=0;Ft<_t.length;Ft++){const Kt=_t[Ft];let ot=null;if(f!==null)ot=f.getViewport(Kt);else{const R=u.getViewSubImage(d,Kt);ot=R.viewport,Ft===0&&(t.setRenderTargetTextures(A,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(A))}let st=x[Ft];st===void 0&&(st=new Dn,st.layers.enable(Ft),st.viewport=new Ee,x[Ft]=st),st.matrix.fromArray(Kt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Kt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ot.x,ot.y,ot.width,ot.height),Ft===0&&(_.matrix.copy(st.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),it===!0&&_.cameras.push(st)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Ft=u.getDepthInformation(_t[0]);Ft&&Ft.isValid&&Ft.texture&&v.init(t,Ft,s.renderState)}}for(let _t=0;_t<w.length;_t++){const it=y[_t],Mt=w[_t];it!==null&&Mt!==void 0&&Mt.update(it,at,c||o)}mt&&mt(Z,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}const bt=new Uu;bt.setAnimationLoop(Ct),this.setAnimationLoop=function(Z){mt=Z},this.dispose=function(){}}}const ts=new ci,sv=new Me;function rv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,A,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const A=t.get(p),w=A.envMap,y=A.envMapRotation;w&&(m.envMap.value=w,ts.copy(y),ts.x*=-1,ts.y*=-1,ts.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),m.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(ts)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,A,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,w){const y=w.program;n.uniformBlockBinding(A,y)}function c(A,w){let y=s[A.id];y===void 0&&(g(A),y=h(A),s[A.id]=y,A.addEventListener("dispose",m));const D=w.program;n.updateUBOMapping(A,D);const L=t.render.frame;r[A.id]!==L&&(d(A),r[A.id]=L)}function h(A){const w=u();A.__bindingPointIndex=w;const y=i.createBuffer(),D=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,y),y}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const w=s[A.id],y=A.uniforms,D=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let L=0,S=y.length;L<S;L++){const T=Array.isArray(y[L])?y[L]:[y[L]];for(let x=0,_=T.length;x<_;x++){const b=T[x];if(f(b,L,x,D)===!0){const I=b.__offset,U=Array.isArray(b.value)?b.value:[b.value];let F=0;for(let W=0;W<U.length;W++){const H=U[W],X=v(H);typeof H=="number"||typeof H=="boolean"?(b.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,I+F,b.__data)):H.isMatrix3?(b.__data[0]=H.elements[0],b.__data[1]=H.elements[1],b.__data[2]=H.elements[2],b.__data[3]=0,b.__data[4]=H.elements[3],b.__data[5]=H.elements[4],b.__data[6]=H.elements[5],b.__data[7]=0,b.__data[8]=H.elements[6],b.__data[9]=H.elements[7],b.__data[10]=H.elements[8],b.__data[11]=0):(H.toArray(b.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,w,y,D){const L=A.value,S=w+"_"+y;if(D[S]===void 0)return typeof L=="number"||typeof L=="boolean"?D[S]=L:D[S]=L.clone(),!0;{const T=D[S];if(typeof L=="number"||typeof L=="boolean"){if(T!==L)return D[S]=L,!0}else if(T.equals(L)===!1)return T.copy(L),!0}return!1}function g(A){const w=A.uniforms;let y=0;const D=16;for(let S=0,T=w.length;S<T;S++){const x=Array.isArray(w[S])?w[S]:[w[S]];for(let _=0,b=x.length;_<b;_++){const I=x[_],U=Array.isArray(I.value)?I.value:[I.value];for(let F=0,W=U.length;F<W;F++){const H=U[F],X=v(H),G=y%D,et=G%X.boundary,ht=G+et;y+=et,ht!==0&&D-ht<X.storage&&(y+=D-ht),I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=X.storage}}}const L=y%D;return L>0&&(y+=D-L),A.__size=y,A.__cache={},this}function v(A){const w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function m(A){const w=A.target;w.removeEventListener("dispose",m);const y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class av{constructor(t={}){const{canvas:e=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const A=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bn,this.toneMapping=ki,this.toneMappingExposure=1;const y=this;let D=!1,L=0,S=0,T=null,x=-1,_=null;const b=new Ee,I=new Ee;let U=null;const F=new qt(0);let W=0,H=e.width,X=e.height,G=1,et=null,ht=null;const mt=new Ee(0,0,H,X),Ct=new Ee(0,0,H,X);let bt=!1;const Z=new Zl;let at=!1,_t=!1;this.transmissionResolutionScale=1;const it=new Me,Mt=new Me,Vt=new P,Ft=new Ee,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function st(){return T===null?G:1}let R=n;function Dt(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ol}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",yt,!1),R===null){const B="webgl2";if(R=Dt(B,E),R===null)throw Dt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let pt,Pt,dt,kt,tt,C,M,O,J,K,Y,Rt,St,At,Jt,lt,xt,Ot,k,ct,Et,Lt,Ht,N;function ft(){pt=new _g(R),pt.init(),Lt=new Q_(R,pt),Pt=new hg(R,pt,t,Lt),dt=new K_(R,pt),Pt.reverseDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),kt=new yg(R),tt=new B_,C=new J_(R,pt,dt,tt,Pt,Lt,kt),M=new dg(y),O=new gg(y),J=new Tp(R),Ht=new lg(R,J),K=new vg(R,J,kt,Ht),Y=new Sg(R,K,J,kt),k=new Mg(R,Pt,C),lt=new ug(tt),Rt=new O_(y,M,O,pt,Pt,Ht,lt),St=new rv(y,tt),At=new z_,Jt=new Y_(pt),Ot=new ag(y,M,O,dt,Y,f,l),xt=new j_(y,Y,Pt),N=new ov(R,kt,Pt,dt),ct=new cg(R,pt,kt),Et=new xg(R,pt,kt),kt.programs=Rt.programs,y.capabilities=Pt,y.extensions=pt,y.properties=tt,y.renderLists=At,y.shadowMap=xt,y.state=dt,y.info=kt}ft();const q=new iv(y,R);this.xr=q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const E=pt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=pt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(H,X,!1))},this.getSize=function(E){return E.set(H,X)},this.setSize=function(E,B,$=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,X=B,e.width=Math.floor(E*G),e.height=Math.floor(B*G),$===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(H*G,X*G).floor()},this.setDrawingBufferSize=function(E,B,$){H=E,X=B,G=$,e.width=Math.floor(E*$),e.height=Math.floor(B*$),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(b)},this.getViewport=function(E){return E.copy(mt)},this.setViewport=function(E,B,$,Q){E.isVector4?mt.set(E.x,E.y,E.z,E.w):mt.set(E,B,$,Q),dt.viewport(b.copy(mt).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Ct)},this.setScissor=function(E,B,$,Q){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,B,$,Q),dt.scissor(I.copy(Ct).multiplyScalar(G).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(E){dt.setScissorTest(bt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,$=!0){let Q=0;if(E){let z=!1;if(T!==null){const vt=T.texture.format;z=vt===Xl||vt===Wl||vt===Vl}if(z){const vt=T.texture.type,It=vt===Ei||vt===us||vt===Dr||vt===Zs||vt===zl||vt===Hl,Bt=Ot.getClearColor(),zt=Ot.getClearAlpha(),jt=Bt.r,Wt=Bt.g,Xt=Bt.b;It?(g[0]=jt,g[1]=Wt,g[2]=Xt,g[3]=zt,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=jt,v[1]=Wt,v[2]=Xt,v[3]=zt,R.clearBufferiv(R.COLOR,0,v))}else Q|=R.COLOR_BUFFER_BIT}B&&(Q|=R.DEPTH_BUFFER_BIT),$&&(Q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ot.dispose(),At.dispose(),Jt.dispose(),tt.dispose(),M.dispose(),O.dispose(),Y.dispose(),Ht.dispose(),N.dispose(),Rt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Wn),q.removeEventListener("sessionend",Re),Xn.stop()};function nt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=kt.autoReset,B=xt.enabled,$=xt.autoUpdate,Q=xt.needsUpdate,z=xt.type;ft(),kt.autoReset=E,xt.enabled=B,xt.autoUpdate=$,xt.needsUpdate=Q,xt.type=z}function yt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Tt(E){const B=E.target;B.removeEventListener("dispose",Tt),Zt(B)}function Zt(E){ne(E),tt.remove(E)}function ne(E){const B=tt.get(E).programs;B!==void 0&&(B.forEach(function($){Rt.releaseProgram($)}),E.isShaderMaterial&&Rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,$,Q,z,vt){B===null&&(B=Kt);const It=z.isMesh&&z.matrixWorld.determinant()<0,Bt=Xr(E,B,$,Q,z);dt.setMaterial(Q,It);let zt=$.index,jt=1;if(Q.wireframe===!0){if(zt=K.getWireframeAttribute($),zt===void 0)return;jt=2}const Wt=$.drawRange,Xt=$.attributes.position;let pe=Wt.start*jt,_e=(Wt.start+Wt.count)*jt;vt!==null&&(pe=Math.max(pe,vt.start*jt),_e=Math.min(_e,(vt.start+vt.count)*jt)),zt!==null?(pe=Math.max(pe,0),_e=Math.min(_e,zt.count)):Xt!=null&&(pe=Math.max(pe,0),_e=Math.min(_e,Xt.count));const Fe=_e-pe;if(Fe<0||Fe===1/0)return;Ht.setup(z,Q,Bt,$,zt);let Ae,ue=ct;if(zt!==null&&(Ae=J.get(zt),ue=Et,ue.setIndex(Ae)),z.isMesh)Q.wireframe===!0?(dt.setLineWidth(Q.wireframeLinewidth*st()),ue.setMode(R.LINES)):ue.setMode(R.TRIANGLES);else if(z.isLine){let Yt=Q.linewidth;Yt===void 0&&(Yt=1),dt.setLineWidth(Yt*st()),z.isLineSegments?ue.setMode(R.LINES):z.isLineLoop?ue.setMode(R.LINE_LOOP):ue.setMode(R.LINE_STRIP)}else z.isPoints?ue.setMode(R.POINTS):z.isSprite&&ue.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))ue.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Yt=z._multiDrawStarts,Le=z._multiDrawCounts,oe=z._multiDrawCount,Ce=zt?J.get(zt).bytesPerElement:1,Xe=tt.get(Q).currentProgram.getUniforms();for(let cn=0;cn<oe;cn++)Xe.setValue(R,"_gl_DrawID",cn),ue.render(Yt[cn]/Ce,Le[cn])}else if(z.isInstancedMesh)ue.renderInstances(pe,Fe,z.count);else if($.isInstancedBufferGeometry){const Yt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Le=Math.min($.instanceCount,Yt);ue.renderInstances(pe,Fe,Le)}else ue.render(pe,Fe)};function $t(E,B,$){E.transparent===!0&&E.side===Jn&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,qi(E,B,$),E.side=Vi,E.needsUpdate=!0,qi(E,B,$),E.side=Jn):qi(E,B,$)}this.compile=function(E,B,$=null){$===null&&($=E),p=Jt.get($),p.init(B),w.push(p),$.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==$&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const Q=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const vt=z.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){const Bt=vt[It];$t(Bt,$,z),Q.add(Bt)}else $t(vt,$,z),Q.add(vt)}),p=w.pop(),Q},this.compileAsync=function(E,B,$=null){const Q=this.compile(E,B,$);return new Promise(z=>{function vt(){if(Q.forEach(function(It){tt.get(It).currentProgram.isReady()&&Q.delete(It)}),Q.size===0){z(E);return}setTimeout(vt,10)}pt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Ne=null;function We(E){Ne&&Ne(E)}function Wn(){Xn.stop()}function Re(){Xn.start()}const Xn=new Uu;Xn.setAnimationLoop(We),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(E){Ne=E,q.setAnimationLoop(E),E===null?Xn.stop():Xn.start()},q.addEventListener("sessionstart",Wn),q.addEventListener("sessionend",Re),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,B,T),p=Jt.get(E,w.length),p.init(B),w.push(p),Mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Mt),_t=this.localClippingEnabled,at=lt.init(this.clippingPlanes,_t),m=At.get(E,A.length),m.init(),A.push(m),q.enabled===!0&&q.isPresenting===!0){const vt=y.xr.getDepthSensingMesh();vt!==null&&gs(vt,B,-1/0,y.sortObjects)}gs(E,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(et,ht),ot=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ot&&Ot.addToRenderList(m,E),this.info.render.frame++,at===!0&&lt.beginShadows();const $=p.state.shadowsArray;xt.render($,E,B),at===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const vt=B.cameras;if(z.length>0)for(let It=0,Bt=vt.length;It<Bt;It++){const zt=vt[It];Hr(Q,z,E,zt)}ot&&Ot.render(E);for(let It=0,Bt=vt.length;It<Bt;It++){const zt=vt[It];_s(m,E,zt,zt.viewport)}}else z.length>0&&Hr(Q,z,E,B),ot&&Ot.render(E),_s(m,E,B);T!==null&&S===0&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(y,E,B),Ht.resetDefaultState(),x=-1,_=null,w.pop(),w.length>0?(p=w[w.length-1],at===!0&&lt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function gs(E,B,$,Q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){Q&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);const It=Y.update(E),Bt=E.material;Bt.visible&&m.push(E,It,Bt,$,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const It=Y.update(E),Bt=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ft.copy(It.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Bt)){const zt=It.groups;for(let jt=0,Wt=zt.length;jt<Wt;jt++){const Xt=zt[jt],pe=Bt[Xt.materialIndex];pe&&pe.visible&&m.push(E,It,pe,$,Ft.z,Xt)}}else Bt.visible&&m.push(E,It,Bt,$,Ft.z,null)}}const vt=E.children;for(let It=0,Bt=vt.length;It<Bt;It++)gs(vt[It],B,$,Q)}function _s(E,B,$,Q){const z=E.opaque,vt=E.transmissive,It=E.transparent;p.setupLightsView($),at===!0&&lt.setGlobalState(y.clippingPlanes,$),Q&&dt.viewport(b.copy(Q)),z.length>0&&vs(z,B,$),vt.length>0&&vs(vt,B,$),It.length>0&&vs(It,B,$),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Hr(E,B,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Vn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?li:Ei,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const vt=p.state.transmissionRenderTarget[Q.id],It=Q.viewport||b;vt.setSize(It.z*y.transmissionResolutionScale,It.w*y.transmissionResolutionScale);const Bt=y.getRenderTarget();y.setRenderTarget(vt),y.getClearColor(F),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),ot&&Ot.render($);const zt=y.toneMapping;y.toneMapping=ki;const jt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),at===!0&&lt.setGlobalState(y.clippingPlanes,Q),vs(E,$,Q),C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Xt=0,pe=B.length;Xt<pe;Xt++){const _e=B[Xt],Fe=_e.object,Ae=_e.geometry,ue=_e.material,Yt=_e.group;if(ue.side===Jn&&Fe.layers.test(Q.layers)){const Le=ue.side;ue.side=vn,ue.needsUpdate=!0,Gr(Fe,$,Q,Ae,ue,Yt),ue.side=Le,ue.needsUpdate=!0,Wt=!0}}Wt===!0&&(C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt))}y.setRenderTarget(Bt),y.setClearColor(F,W),jt!==void 0&&(Q.viewport=jt),y.toneMapping=zt}function vs(E,B,$){const Q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,vt=E.length;z<vt;z++){const It=E[z],Bt=It.object,zt=It.geometry,jt=Q===null?It.material:Q,Wt=It.group;Bt.layers.test($.layers)&&Gr(Bt,B,$,zt,jt,Wt)}}function Gr(E,B,$,Q,z,vt){E.onBeforeRender(y,B,$,Q,z,vt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(y,B,$,Q,E,vt),z.transparent===!0&&z.side===Jn&&z.forceSinglePass===!1?(z.side=vn,z.needsUpdate=!0,y.renderBufferDirect($,B,Q,z,E,vt),z.side=Vi,z.needsUpdate=!0,y.renderBufferDirect($,B,Q,z,E,vt),z.side=Jn):y.renderBufferDirect($,B,Q,z,E,vt),E.onAfterRender(y,B,$,Q,z,vt)}function qi(E,B,$){B.isScene!==!0&&(B=Kt);const Q=tt.get(E),z=p.state.lights,vt=p.state.shadowsArray,It=z.state.version,Bt=Rt.getParameters(E,z.state,vt,B,$),zt=Rt.getProgramCacheKey(Bt);let jt=Q.programs;Q.environment=E.isMeshStandardMaterial?B.environment:null,Q.fog=B.fog,Q.envMap=(E.isMeshStandardMaterial?O:M).get(E.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,jt===void 0&&(E.addEventListener("dispose",Tt),jt=new Map,Q.programs=jt);let Wt=jt.get(zt);if(Wt!==void 0){if(Q.currentProgram===Wt&&Q.lightsStateVersion===It)return Wr(E,Bt),Wt}else Bt.uniforms=Rt.getUniforms(E),E.onBeforeCompile(Bt,y),Wt=Rt.acquireProgram(Bt,zt),jt.set(zt,Wt),Q.uniforms=Bt.uniforms;const Xt=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xt.clippingPlanes=lt.uniform),Wr(E,Bt),Q.needsLights=qr(E),Q.lightsStateVersion=It,Q.needsLights&&(Xt.ambientLightColor.value=z.state.ambient,Xt.lightProbe.value=z.state.probe,Xt.directionalLights.value=z.state.directional,Xt.directionalLightShadows.value=z.state.directionalShadow,Xt.spotLights.value=z.state.spot,Xt.spotLightShadows.value=z.state.spotShadow,Xt.rectAreaLights.value=z.state.rectArea,Xt.ltc_1.value=z.state.rectAreaLTC1,Xt.ltc_2.value=z.state.rectAreaLTC2,Xt.pointLights.value=z.state.point,Xt.pointLightShadows.value=z.state.pointShadow,Xt.hemisphereLights.value=z.state.hemi,Xt.directionalShadowMap.value=z.state.directionalShadowMap,Xt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Xt.spotShadowMap.value=z.state.spotShadowMap,Xt.spotLightMatrix.value=z.state.spotLightMatrix,Xt.spotLightMap.value=z.state.spotLightMap,Xt.pointShadowMap.value=z.state.pointShadowMap,Xt.pointShadowMatrix.value=z.state.pointShadowMatrix),Q.currentProgram=Wt,Q.uniformsList=null,Wt}function Vr(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ko.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Wr(E,B){const $=tt.get(E);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Xr(E,B,$,Q,z){B.isScene!==!0&&(B=Kt),C.resetTextureUnits();const vt=B.fog,It=Q.isMeshStandardMaterial?B.environment:null,Bt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Js,zt=(Q.isMeshStandardMaterial?O:M).get(Q.envMap||It),jt=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Wt=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xt=!!$.morphAttributes.position,pe=!!$.morphAttributes.normal,_e=!!$.morphAttributes.color;let Fe=ki;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Fe=y.toneMapping);const Ae=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ue=Ae!==void 0?Ae.length:0,Yt=tt.get(Q),Le=p.state.lights;if(at===!0&&(_t===!0||E!==_)){const tn=E===_&&Q.id===x;lt.setState(Q,E,tn)}let oe=!1;Q.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Le.state.version||Yt.outputColorSpace!==Bt||z.isBatchedMesh&&Yt.batching===!1||!z.isBatchedMesh&&Yt.batching===!0||z.isBatchedMesh&&Yt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Yt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Yt.instancing===!1||!z.isInstancedMesh&&Yt.instancing===!0||z.isSkinnedMesh&&Yt.skinning===!1||!z.isSkinnedMesh&&Yt.skinning===!0||z.isInstancedMesh&&Yt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Yt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Yt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Yt.instancingMorph===!1&&z.morphTexture!==null||Yt.envMap!==zt||Q.fog===!0&&Yt.fog!==vt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==lt.numPlanes||Yt.numIntersection!==lt.numIntersection)||Yt.vertexAlphas!==jt||Yt.vertexTangents!==Wt||Yt.morphTargets!==Xt||Yt.morphNormals!==pe||Yt.morphColors!==_e||Yt.toneMapping!==Fe||Yt.morphTargetsCount!==ue)&&(oe=!0):(oe=!0,Yt.__version=Q.version);let Ce=Yt.currentProgram;oe===!0&&(Ce=qi(Q,B,z));let Xe=!1,cn=!1,$i=!1;const we=Ce.getUniforms(),yn=Yt.uniforms;if(dt.useProgram(Ce.program)&&(Xe=!0,cn=!0,$i=!0),Q.id!==x&&(x=Q.id,cn=!0),Xe||_!==E){dt.buffers.depth.getReversed()?(it.copy(E.projectionMatrix),hf(it),uf(it),we.setValue(R,"projectionMatrix",it)):we.setValue(R,"projectionMatrix",E.projectionMatrix),we.setValue(R,"viewMatrix",E.matrixWorldInverse);const un=we.map.cameraPosition;un!==void 0&&un.setValue(R,Vt.setFromMatrixPosition(E.matrixWorld)),Pt.logarithmicDepthBuffer&&we.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&we.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,cn=!0,$i=!0)}if(z.isSkinnedMesh){we.setOptional(R,z,"bindMatrix"),we.setOptional(R,z,"bindMatrixInverse");const tn=z.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),we.setValue(R,"boneTexture",tn.boneTexture,C))}z.isBatchedMesh&&(we.setOptional(R,z,"batchingTexture"),we.setValue(R,"batchingTexture",z._matricesTexture,C),we.setOptional(R,z,"batchingIdTexture"),we.setValue(R,"batchingIdTexture",z._indirectTexture,C),we.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&we.setValue(R,"batchingColorTexture",z._colorsTexture,C));const hn=$.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&k.update(z,$,Ce),(cn||Yt.receiveShadow!==z.receiveShadow)&&(Yt.receiveShadow=z.receiveShadow,we.setValue(R,"receiveShadow",z.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(yn.envMap.value=zt,yn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&B.environment!==null&&(yn.envMapIntensity.value=B.environmentIntensity),cn&&(we.setValue(R,"toneMappingExposure",y.toneMappingExposure),Yt.needsLights&&Yr(yn,$i),vt&&Q.fog===!0&&St.refreshFogUniforms(yn,vt),St.refreshMaterialUniforms(yn,Q,G,X,p.state.transmissionRenderTarget[E.id]),ko.upload(R,Vr(Yt),yn,C)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ko.upload(R,Vr(Yt),yn,C),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&we.setValue(R,"center",z.center),we.setValue(R,"modelViewMatrix",z.modelViewMatrix),we.setValue(R,"normalMatrix",z.normalMatrix),we.setValue(R,"modelMatrix",z.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const tn=Q.uniformsGroups;for(let un=0,hr=tn.length;un<hr;un++){const Ti=tn[un];N.update(Ti,Ce),N.bind(Ti,Ce)}}return Ce}function Yr(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function qr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,B,$){tt.get(E.texture).__webglTexture=B,tt.get(E.depthTexture).__webglTexture=$;const Q=tt.get(E);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=$===void 0,Q.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const $=tt.get(E);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0};const Jo=R.createFramebuffer();this.setRenderTarget=function(E,B=0,$=0){T=E,L=B,S=$;let Q=!0,z=null,vt=!1,It=!1;if(E){const zt=tt.get(E);if(zt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(R.FRAMEBUFFER,null),Q=!1;else if(zt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(zt.__hasExternalTextures)C.rebindTextures(E,tt.get(E.texture).__webglTexture,tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Xt=E.depthTexture;if(zt.__boundDepthTexture!==Xt){if(Xt!==null&&tt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const jt=E.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);const Wt=tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?z=Wt[B][$]:z=Wt[B],vt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?z=tt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[$]:z=Wt,b.copy(E.viewport),I.copy(E.scissor),U=E.scissorTest}else b.copy(mt).multiplyScalar(G).floor(),I.copy(Ct).multiplyScalar(G).floor(),U=bt;if($!==0&&(z=Jo),dt.bindFramebuffer(R.FRAMEBUFFER,z)&&Q&&dt.drawBuffers(E,z),dt.viewport(b),dt.scissor(I),dt.setScissorTest(U),vt){const zt=tt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,zt.__webglTexture,$)}else if(It){const zt=tt.get(E.texture),jt=B;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,zt.__webglTexture,$,jt)}else if(E!==null&&$!==0){const zt=tt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,zt.__webglTexture,$)}x=-1},this.readRenderTargetPixels=function(E,B,$,Q,z,vt,It){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){dt.bindFramebuffer(R.FRAMEBUFFER,Bt);try{const zt=E.texture,jt=zt.format,Wt=zt.type;if(!Pt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Q&&$>=0&&$<=E.height-z&&R.readPixels(B,$,Q,z,Lt.convert(jt),Lt.convert(Wt),vt)}finally{const zt=T!==null?tt.get(T).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,B,$,Q,z,vt,It){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It]),Bt){const zt=E.texture,jt=zt.format,Wt=zt.type;if(!Pt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-Q&&$>=0&&$<=E.height-z){dt.bindFramebuffer(R.FRAMEBUFFER,Bt);const Xt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Xt),R.bufferData(R.PIXEL_PACK_BUFFER,vt.byteLength,R.STREAM_READ),R.readPixels(B,$,Q,z,Lt.convert(jt),Lt.convert(Wt),0);const pe=T!==null?tt.get(T).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,pe);const _e=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await cf(R,_e,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Xt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,vt),R.deleteBuffer(Xt),R.deleteSync(_e),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,$=0){E.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const Q=Math.pow(2,-$),z=Math.floor(E.image.width*Q),vt=Math.floor(E.image.height*Q),It=B!==null?B.x:0,Bt=B!==null?B.y:0;C.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,$,0,0,It,Bt,z,vt),dt.unbindTexture()};const Qo=R.createFramebuffer(),ni=R.createFramebuffer();this.copyTextureToTexture=function(E,B,$=null,Q=null,z=0,vt=null){E.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,E=arguments[1],B=arguments[2],vt=arguments[3]||0,$=null),vt===null&&(z!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=z,z=0):vt=0);let It,Bt,zt,jt,Wt,Xt,pe,_e,Fe;const Ae=E.isCompressedTexture?E.mipmaps[vt]:E.image;if($!==null)It=$.max.x-$.min.x,Bt=$.max.y-$.min.y,zt=$.isBox3?$.max.z-$.min.z:1,jt=$.min.x,Wt=$.min.y,Xt=$.isBox3?$.min.z:0;else{const hn=Math.pow(2,-z);It=Math.floor(Ae.width*hn),Bt=Math.floor(Ae.height*hn),E.isDataArrayTexture?zt=Ae.depth:E.isData3DTexture?zt=Math.floor(Ae.depth*hn):zt=1,jt=0,Wt=0,Xt=0}Q!==null?(pe=Q.x,_e=Q.y,Fe=Q.z):(pe=0,_e=0,Fe=0);const ue=Lt.convert(B.format),Yt=Lt.convert(B.type);let Le;B.isData3DTexture?(C.setTexture3D(B,0),Le=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Le=R.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Le=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);const oe=R.getParameter(R.UNPACK_ROW_LENGTH),Ce=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Xe=R.getParameter(R.UNPACK_SKIP_PIXELS),cn=R.getParameter(R.UNPACK_SKIP_ROWS),$i=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ae.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ae.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,jt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xt);const we=E.isDataArrayTexture||E.isData3DTexture,yn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const hn=tt.get(E),tn=tt.get(B),un=tt.get(hn.__renderTarget),hr=tt.get(tn.__renderTarget);dt.bindFramebuffer(R.READ_FRAMEBUFFER,un.__webglFramebuffer),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,hr.__webglFramebuffer);for(let Ti=0;Ti<zt;Ti++)we&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tt.get(E).__webglTexture,z,Xt+Ti),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tt.get(B).__webglTexture,vt,Fe+Ti)),R.blitFramebuffer(jt,Wt,It,Bt,pe,_e,It,Bt,R.DEPTH_BUFFER_BIT,R.NEAREST);dt.bindFramebuffer(R.READ_FRAMEBUFFER,null),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||tt.has(E)){const hn=tt.get(E),tn=tt.get(B);dt.bindFramebuffer(R.READ_FRAMEBUFFER,Qo),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ni);for(let un=0;un<zt;un++)we?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,hn.__webglTexture,z,Xt+un):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,hn.__webglTexture,z),yn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tn.__webglTexture,vt,Fe+un):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,tn.__webglTexture,vt),z!==0?R.blitFramebuffer(jt,Wt,It,Bt,pe,_e,It,Bt,R.COLOR_BUFFER_BIT,R.NEAREST):yn?R.copyTexSubImage3D(Le,vt,pe,_e,Fe+un,jt,Wt,It,Bt):R.copyTexSubImage2D(Le,vt,pe,_e,jt,Wt,It,Bt);dt.bindFramebuffer(R.READ_FRAMEBUFFER,null),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else yn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Le,vt,pe,_e,Fe,It,Bt,zt,ue,Yt,Ae.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Le,vt,pe,_e,Fe,It,Bt,zt,ue,Ae.data):R.texSubImage3D(Le,vt,pe,_e,Fe,It,Bt,zt,ue,Yt,Ae):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,vt,pe,_e,It,Bt,ue,Yt,Ae.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,vt,pe,_e,Ae.width,Ae.height,ue,Ae.data):R.texSubImage2D(R.TEXTURE_2D,vt,pe,_e,It,Bt,ue,Yt,Ae);R.pixelStorei(R.UNPACK_ROW_LENGTH,oe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ce),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Xe),R.pixelStorei(R.UNPACK_SKIP_ROWS,cn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$i),vt===0&&B.generateMipmaps&&R.generateMipmap(Le),dt.unbindTexture()},this.copyTextureToTexture3D=function(E,B,$=null,Q=null,z=0){return E.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Q=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,$,Q,z)},this.initRenderTarget=function(E){tt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){L=0,S=0,T=null,dt.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const Ch={type:"change"},rc={type:"start"},ku={type:"end"},Eo=new $o,Ph=new Fi,lv=Math.cos(70*Ve.DEG2RAD),en=new P,An=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Na=1e-6;class cv extends bp{constructor(t,e=null){super(t,e),this.state=be.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zs.ROTATE,MIDDLE:zs.DOLLY,RIGHT:zs.PAN},this.touches={ONE:Fs.ROTATE,TWO:Fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Wi,this._lastTargetPosition=new P,this._quat=new Wi().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ih,this._sphericalDelta=new ih,this._scale=1,this._panOffset=new P,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new P,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uv.bind(this),this._onPointerDown=hv.bind(this),this._onPointerUp=dv.bind(this),this._onContextMenu=xv.bind(this),this._onMouseWheel=mv.bind(this),this._onKeyDown=gv.bind(this),this._onTouchStart=_v.bind(this),this._onTouchMove=vv.bind(this),this._onMouseDown=fv.bind(this),this._onMouseMove=pv.bind(this),this._interceptControlDown=yv.bind(this),this._interceptControlUp=Mv.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ch),this.update(),this.state=be.NONE}update(t=null){const e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=An:n>Math.PI&&(n-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=en.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Eo.origin.copy(this.object.position),Eo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eo.direction))<lv?this.object.lookAt(this.target):(Ph.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eo.intersectPlane(Ph,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Na||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Na||this._lastTargetPosition.distanceToSquared(this.target)>Na?(this.dispatchEvent(Ch),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?An/60*this.autoRotateSpeed*t:An/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;en.copy(s).sub(this.target);let r=en.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function hv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function uv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function dv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ku),this.state=be.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function fv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=be.DOLLY;break;case zs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}break;case zs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(rc)}function pv(i){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function mv(i){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(i.preventDefault(),this.dispatchEvent(rc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(ku))}function gv(i){this.enabled!==!1&&this._handleKeyDown(i)}function _v(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=be.TOUCH_ROTATE;break;case Fs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case Fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=be.TOUCH_DOLLY_PAN;break;case Fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(rc)}function vv(i){switch(this._trackPointer(i),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=be.NONE}}function xv(i){this.enabled!==!1&&i.preventDefault()}function yv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const zu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class lr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Sv=new nc(-1,1,1,-1,0,1);class wv extends Ue{constructor(){super(),this.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ve([0,2,0,0,2,0],2))}}const bv=new wv;class oc{constructor(t){this._mesh=new j(bv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Sv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ev extends lr{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof nn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ur.clone(t.uniforms),this.material=new nn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new oc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Rh extends lr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Tv extends lr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Av{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new Vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ev(zu),this.copyPass.material.blending=Si,this.clock=new Iu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Rh!==void 0&&(o instanceof Rh?n=!0:o instanceof Tv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Cv extends lr{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const Pv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class er extends lr{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new qt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Vn(r,o,{type:li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Vn(r,o,{type:li});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Vn(r,o,{type:li});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Pv;this.highPassUniforms=Ur.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=zu;this.copyUniforms=Ur.clone(h.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Bi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new qt,this.oldClearAlpha=1,this.basic=new bi,this.fsQuad=new oc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=er.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=er.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new nn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new nn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}er.BlurDirectionX=new rt(1,0);er.BlurDirectionY=new rt(0,1);const Rv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Lv extends lr{constructor(){super();const t=Rv;this.uniforms=Ur.clone(t.uniforms),this.material=new gp({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new oc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Zh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===eu?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Yi={main:{id:"main",label:"圣诞主景",position:[-1.2,5.2,23.6],target:[2.2,3.8,-1]},santaFace:{id:"santaFace",label:"圣诞老人表情",tracking:"caravan",offset:[.85,2.28,.98],targetOffset:[-.76,2.18,.02]},followSanta:{id:"followSanta",label:"跟随圣诞老人",tracking:"caravan",offset:[4.2,2.3,6.4],targetOffset:[.4,1.35,0]},sleighDetail:{id:"sleighDetail",label:"雪橇驯鹿特写",tracking:"caravan",offset:[2.8,1.45,3.8],targetOffset:[.8,1.1,0]},treeDetail:{id:"treeDetail",label:"圣诞树细节",position:[2.8,4.9,5.4],target:[2.8,4.7,-1.2]},cabin:{id:"cabin",label:"木屋灯火",position:[-5.8,2.9,-1.2],target:[-9.6,1.7,-6.8]},valley:{id:"valley",label:"雪谷全景",position:[-16,9.6,30.5],target:[1.5,3.4,-1.2]},summit:{id:"summit",label:"山巅俯瞰",position:[13.2,18.8,20.5],target:[2.8,2.6,-1.2]},auroraLow:{id:"auroraLow",label:"仰望极光",position:[1.8,1.85,11.2],target:[2.8,6.8,-1.2]}},Gi={dawn:{id:"dawn",label:"拂晓",telemetry:"海拔 1420 m · -7°C",skyTop:"#111b36",skyMid:"#2b3a63",skyHorizon:"#9e7068",fogColor:"#374261",fogDensity:.0115,ambientColor:"#7f95ba",ambientIntensity:.52,sunColor:"#e8aa87",sunIntensity:.82,sunPos:[-28,12,-32],auroraStrength:.14,starBase:.35,exposure:.84},noon:{id:"noon",label:"正午",telemetry:"海拔 1420 m · -1°C",skyTop:"#264f82",skyMid:"#5882ad",skyHorizon:"#9eb8d1",fogColor:"#7797b8",fogDensity:.009,ambientColor:"#b5cbe0",ambientIntensity:.74,sunColor:"#f5e8d6",sunIntensity:1.05,sunPos:[16,36,20],auroraStrength:0,starBase:.08,exposure:.88},dusk:{id:"dusk",label:"黄昏",telemetry:"海拔 1420 m · -3°C",skyTop:"#0d152e",skyMid:"#2e2952",skyHorizon:"#915750",fogColor:"#2c2947",fogDensity:.012,ambientColor:"#8276a3",ambientIntensity:.46,sunColor:"#e0835c",sunIntensity:.78,sunPos:[30,10,-24],auroraStrength:.24,starBase:.62,exposure:.8},night:{id:"night",label:"夜晚",telemetry:"海拔 1420 m · -4°C",skyTop:"#070f1e",skyMid:"#132238",skyHorizon:"#233856",fogColor:"#1b2c46",fogDensity:.0125,ambientColor:"#56729c",ambientIntensity:.36,sunColor:"#8aaad4",sunIntensity:.44,sunPos:[-16,26,20],auroraStrength:.32,starBase:.88,exposure:.76}},Lh={light:{id:"light",label:"初雪",windForce:.25,snowCount:950,snowSize:.26,snowSpeed:.68},medium:{id:"medium",label:"降雪",windForce:.55,snowCount:1750,snowSize:.31,snowSpeed:1},blizzard:{id:"blizzard",label:"风雪",windForce:1.25,snowCount:2500,snowSize:.36,snowSpeed:1.55}},Hu={spread:1,flatten:1,orbitTilt:24,lateralTilt:23,thickness:1,depthTravel:1},Sr=typeof window<"u"&&(window.innerWidth<=768||!!window.matchMedia?.("(pointer: coarse)")?.matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")),ac={auto:{id:"auto",label:"自动灵动"},warm:{id:"warm",label:"慈祥微笑"},laugh:{id:"laugh",label:"开怀大笑"},wink:{id:"wink",label:"调皮眨眼"},wonder:{id:"wonder",label:"星空惊叹"}},Dv={cameraPreset:"main",pointerEnabled:!0,paradeActive:!0,paradeSpeed:.32,autoTour:!1,santaExpression:"auto",timeOfDay:"night",weather:"medium",windForce:.55,snowCount:Sr?700:1750,snowSize:.31,snowSpeed:1,starIntensity:1,mode:"assembled",photoCount:6,treeDensity:Sr?3800:8e3,bgDensity:Sr?1500:5e3,galaxyBrightness:.72,litForeground:!0,...Hu,morphDuration:1.65,fusionGlow:1.4,fallTurns:1.2,spinTurns:2.2,hueShift:1,ribbonHeight:1,greetingLine1:"Merry",greetingLine2:"Christmas",musicTrack:"medley",musicPlaying:!1,gestureEnabled:!1,panelCollapsed:Sr};class Iv{constructor(t=Dv){this.state={...t},this.listeners=new Set}get(){return this.state}set(t){const e={};let n=!1;for(const[s,r]of Object.entries(t))this.state[s]!==r&&(this.state[s]=r,e[s]=r,n=!0);if(n)for(const s of this.listeners)s(this.state,e)}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}}const cr=function(i,t){let s=i;const r=wr[t];let o=null,a=0,l=null;const c=[],h={},u=function(S,T){a=s*4+17,o=(function(x){const _=new Array(x);for(let b=0;b<x;b+=1){_[b]=new Array(x);for(let I=0;I<x;I+=1)_[b][I]=null}return _})(a),d(0,0),d(a-7,0),d(0,a-7),v(),g(),p(S,T),s>=7&&m(S),l==null&&(l=y(s,r,c)),A(l,T)},d=function(S,T){for(let x=-1;x<=7;x+=1)if(!(S+x<=-1||a<=S+x))for(let _=-1;_<=7;_+=1)T+_<=-1||a<=T+_||(0<=x&&x<=6&&(_==0||_==6)||0<=_&&_<=6&&(x==0||x==6)||2<=x&&x<=4&&2<=_&&_<=4?o[S+x][T+_]=!0:o[S+x][T+_]=!1)},f=function(){let S=0,T=0;for(let x=0;x<8;x+=1){u(!0,x);const _=Ui.getLostPoint(h);(x==0||S>_)&&(S=_,T=x)}return T},g=function(){for(let S=8;S<a-8;S+=1)o[S][6]==null&&(o[S][6]=S%2==0);for(let S=8;S<a-8;S+=1)o[6][S]==null&&(o[6][S]=S%2==0)},v=function(){const S=Ui.getPatternPosition(s);for(let T=0;T<S.length;T+=1)for(let x=0;x<S.length;x+=1){const _=S[T],b=S[x];if(o[_][b]==null)for(let I=-2;I<=2;I+=1)for(let U=-2;U<=2;U+=1)I==-2||I==2||U==-2||U==2||I==0&&U==0?o[_+I][b+U]=!0:o[_+I][b+U]=!1}},m=function(S){const T=Ui.getBCHTypeNumber(s);for(let x=0;x<18;x+=1){const _=!S&&(T>>x&1)==1;o[Math.floor(x/3)][x%3+a-8-3]=_}for(let x=0;x<18;x+=1){const _=!S&&(T>>x&1)==1;o[x%3+a-8-3][Math.floor(x/3)]=_}},p=function(S,T){const x=r<<3|T,_=Ui.getBCHTypeInfo(x);for(let b=0;b<15;b+=1){const I=!S&&(_>>b&1)==1;b<6?o[b][8]=I:b<8?o[b+1][8]=I:o[a-15+b][8]=I}for(let b=0;b<15;b+=1){const I=!S&&(_>>b&1)==1;b<8?o[8][a-b-1]=I:b<9?o[8][15-b-1+1]=I:o[8][15-b-1]=I}o[a-8][8]=!S},A=function(S,T){let x=-1,_=a-1,b=7,I=0;const U=Ui.getMaskFunction(T);for(let F=a-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let W=0;W<2;W+=1)if(o[_][F-W]==null){let H=!1;I<S.length&&(H=(S[I]>>>b&1)==1),U(_,F-W)&&(H=!H),o[_][F-W]=H,b-=1,b==-1&&(I+=1,b=7)}if(_+=x,_<0||a<=_){_-=x,x=-x;break}}},w=function(S,T){let x=0,_=0,b=0;const I=new Array(T.length),U=new Array(T.length);for(let X=0;X<T.length;X+=1){const G=T[X].dataCount,et=T[X].totalCount-G;_=Math.max(_,G),b=Math.max(b,et),I[X]=new Array(G);for(let bt=0;bt<I[X].length;bt+=1)I[X][bt]=255&S.getBuffer()[bt+x];x+=G;const ht=Ui.getErrorCorrectPolynomial(et),Ct=Br(I[X],ht.getLength()-1).mod(ht);U[X]=new Array(ht.getLength()-1);for(let bt=0;bt<U[X].length;bt+=1){const Z=bt+Ct.getLength()-U[X].length;U[X][bt]=Z>=0?Ct.getAt(Z):0}}let F=0;for(let X=0;X<T.length;X+=1)F+=T[X].totalCount;const W=new Array(F);let H=0;for(let X=0;X<_;X+=1)for(let G=0;G<T.length;G+=1)X<I[G].length&&(W[H]=I[G][X],H+=1);for(let X=0;X<b;X+=1)for(let G=0;G<T.length;G+=1)X<U[G].length&&(W[H]=U[G][X],H+=1);return W},y=function(S,T,x){const _=Dh.getRSBlocks(S,T),b=Ih();for(let U=0;U<x.length;U+=1){const F=x[U];b.put(F.getMode(),4),b.put(F.getLength(),Ui.getLengthInBits(F.getMode(),S)),F.write(b)}let I=0;for(let U=0;U<_.length;U+=1)I+=_[U].dataCount;if(b.getLengthInBits()>I*8)throw"code length overflow. ("+b.getLengthInBits()+">"+I*8+")";for(b.getLengthInBits()+4<=I*8&&b.put(0,4);b.getLengthInBits()%8!=0;)b.putBit(!1);for(;!(b.getLengthInBits()>=I*8||(b.put(236,8),b.getLengthInBits()>=I*8));)b.put(17,8);return w(b,_)};h.addData=function(S,T){T=T||"Byte";let x=null;switch(T){case"Numeric":x=Uv(S);break;case"Alphanumeric":x=Nv(S);break;case"Byte":x=Fv(S);break;case"Kanji":x=Ov(S);break;default:throw"mode:"+T}c.push(x),l=null},h.isDark=function(S,T){if(S<0||a<=S||T<0||a<=T)throw S+","+T;return o[S][T]},h.getModuleCount=function(){return a},h.make=function(){if(s<1){let S=1;for(;S<40;S++){const T=Dh.getRSBlocks(S,r),x=Ih();for(let b=0;b<c.length;b++){const I=c[b];x.put(I.getMode(),4),x.put(I.getLength(),Ui.getLengthInBits(I.getMode(),S)),I.write(x)}let _=0;for(let b=0;b<T.length;b++)_+=T[b].dataCount;if(x.getLengthInBits()<=_*8)break}s=S}u(!1,f())},h.createTableTag=function(S,T){S=S||2,T=typeof T>"u"?S*4:T;let x="";x+='<table style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: "+T+"px;",x+='">',x+="<tbody>";for(let _=0;_<h.getModuleCount();_+=1){x+="<tr>";for(let b=0;b<h.getModuleCount();b+=1)x+='<td style="',x+=" border-width: 0px; border-style: none;",x+=" border-collapse: collapse;",x+=" padding: 0px; margin: 0px;",x+=" width: "+S+"px;",x+=" height: "+S+"px;",x+=" background-color: ",x+=h.isDark(_,b)?"#000000":"#ffffff",x+=";",x+='"/>';x+="</tr>"}return x+="</tbody>",x+="</table>",x},h.createSvgTag=function(S,T,x,_){let b={};typeof arguments[0]=="object"&&(b=arguments[0],S=b.cellSize,T=b.margin,x=b.alt,_=b.title),S=S||2,T=typeof T>"u"?S*4:T,x=typeof x=="string"?{text:x}:x||{},x.text=x.text||null,x.id=x.text?x.id||"qrcode-description":null,_=typeof _=="string"?{text:_}:_||{},_.text=_.text||null,_.id=_.text?_.id||"qrcode-title":null;const I=h.getModuleCount()*S+T*2;let U,F,W,H,X="",G;for(G="l"+S+",0 0,"+S+" -"+S+",0 0,-"+S+"z ",X+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',X+=b.scalable?"":' width="'+I+'px" height="'+I+'px"',X+=' viewBox="0 0 '+I+" "+I+'" ',X+=' preserveAspectRatio="xMinYMin meet"',X+=_.text||x.text?' role="img" aria-labelledby="'+D([_.id,x.id].join(" ").trim())+'"':"",X+=">",X+=_.text?'<title id="'+D(_.id)+'">'+D(_.text)+"</title>":"",X+=x.text?'<description id="'+D(x.id)+'">'+D(x.text)+"</description>":"",X+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',X+='<path d="',W=0;W<h.getModuleCount();W+=1)for(H=W*S+T,U=0;U<h.getModuleCount();U+=1)h.isDark(W,U)&&(F=U*S+T,X+="M"+F+","+H+G);return X+='" stroke="transparent" fill="black"/>',X+="</svg>",X},h.createDataURL=function(S,T){S=S||2,T=typeof T>"u"?S*4:T;const x=h.getModuleCount()*S+T*2,_=T,b=x-T;return Hv(x,x,function(I,U){if(_<=I&&I<b&&_<=U&&U<b){const F=Math.floor((I-_)/S),W=Math.floor((U-_)/S);return h.isDark(W,F)?0:1}else return 1})},h.createImgTag=function(S,T,x){S=S||2,T=typeof T>"u"?S*4:T;const _=h.getModuleCount()*S+T*2;let b="";return b+="<img",b+=' src="',b+=h.createDataURL(S,T),b+='"',b+=' width="',b+=_,b+='"',b+=' height="',b+=_,b+='"',x&&(b+=' alt="',b+=D(x),b+='"'),b+="/>",b};const D=function(S){let T="";for(let x=0;x<S.length;x+=1){const _=S.charAt(x);switch(_){case"<":T+="&lt;";break;case">":T+="&gt;";break;case"&":T+="&amp;";break;case'"':T+="&quot;";break;default:T+=_;break}}return T},L=function(S){S=typeof S>"u"?2:S;const x=h.getModuleCount()*1+S*2,_=S,b=x-S;let I,U,F,W,H;const X={"██":"█","█ ":"▀"," █":"▄","  ":" "},G={"██":"▀","█ ":"▀"," █":" ","  ":" "};let et="";for(I=0;I<x;I+=2){for(F=Math.floor((I-_)/1),W=Math.floor((I+1-_)/1),U=0;U<x;U+=1)H="█",_<=U&&U<b&&_<=I&&I<b&&h.isDark(F,Math.floor((U-_)/1))&&(H=" "),_<=U&&U<b&&_<=I+1&&I+1<b&&h.isDark(W,Math.floor((U-_)/1))?H+=" ":H+="█",et+=S<1&&I+1>=b?G[H]:X[H];et+=`
`}return x%2&&S>0?et.substring(0,et.length-x-1)+Array(x+1).join("▀"):et.substring(0,et.length-1)};return h.createASCII=function(S,T){if(S=S||1,S<2)return L(T);S-=1,T=typeof T>"u"?S*2:T;const x=h.getModuleCount()*S+T*2,_=T,b=x-T;let I,U,F,W;const H=Array(S+1).join("██"),X=Array(S+1).join("  ");let G="",et="";for(I=0;I<x;I+=1){for(F=Math.floor((I-_)/S),et="",U=0;U<x;U+=1)W=1,_<=U&&U<b&&_<=I&&I<b&&h.isDark(F,Math.floor((U-_)/S))&&(W=0),et+=W?H:X;for(F=0;F<S;F+=1)G+=et+`
`}return G.substring(0,G.length-1)},h.renderTo2dContext=function(S,T){T=T||2;const x=h.getModuleCount();for(let _=0;_<x;_++)for(let b=0;b<x;b++)S.fillStyle=h.isDark(_,b)?"black":"white",S.fillRect(b*T,_*T,T,T)},h};cr.stringToBytes=function(i){const t=[];for(let e=0;e<i.length;e+=1){const n=i.charCodeAt(e);t.push(n&255)}return t};cr.createStringToBytes=function(i,t){const e=(function(){const s=kv(i),r=function(){const l=s.read();if(l==-1)throw"eof";return l};let o=0;const a={};for(;;){const l=s.read();if(l==-1)break;const c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),f=h<<8|u;a[d]=f,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){const r=[];for(let o=0;o<s.length;o+=1){const a=s.charCodeAt(o);if(a<128)r.push(a);else{const l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};const gn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},wr={L:1,M:0,Q:3,H:2},Ii={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ui=(function(){const i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case Ii.PATTERN000:return function(a,l){return(a+l)%2==0};case Ii.PATTERN001:return function(a,l){return a%2==0};case Ii.PATTERN010:return function(a,l){return l%3==0};case Ii.PATTERN011:return function(a,l){return(a+l)%3==0};case Ii.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Ii.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Ii.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Ii.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Br([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Br([1,Ni.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case gn.MODE_NUMBER:return 10;case gn.MODE_ALPHA_NUM:return 9;case gn.MODE_8BIT_BYTE:return 8;case gn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case gn.MODE_NUMBER:return 12;case gn.MODE_ALPHA_NUM:return 11;case gn.MODE_8BIT_BYTE:return 16;case gn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case gn.MODE_NUMBER:return 14;case gn.MODE_ALPHA_NUM:return 13;case gn.MODE_8BIT_BYTE:return 16;case gn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){const a=o.getModuleCount();let l=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1){let f=0;const g=o.isDark(u,d);for(let v=-1;v<=1;v+=1)if(!(u+v<0||a<=u+v))for(let m=-1;m<=1;m+=1)d+m<0||a<=d+m||v==0&&m==0||g==o.isDark(u+v,d+m)&&(f+=1);f>5&&(l+=3+f-5)}for(let u=0;u<a-1;u+=1)for(let d=0;d<a-1;d+=1){let f=0;o.isDark(u,d)&&(f+=1),o.isDark(u+1,d)&&(f+=1),o.isDark(u,d+1)&&(f+=1),o.isDark(u+1,d+1)&&(f+=1),(f==0||f==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(u,d)&&!o.isDark(u,d+1)&&o.isDark(u,d+2)&&o.isDark(u,d+3)&&o.isDark(u,d+4)&&!o.isDark(u,d+5)&&o.isDark(u,d+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,u)&&!o.isDark(d+1,u)&&o.isDark(d+2,u)&&o.isDark(d+3,u)&&o.isDark(d+4,u)&&!o.isDark(d+5,u)&&o.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let d=0;d<a;d+=1)o.isDark(d,u)&&(c+=1);const h=Math.abs(100*c/a/a-50)/5;return l+=h*10,l},s})(),Ni=(function(){const i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;const e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Br=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;const e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;const r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){const r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Ni.gexp(Ni.glog(n.getAt(o))+Ni.glog(s.getAt(a)));return Br(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;const r=Ni.glog(n.getAt(0))-Ni.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Ni.gexp(Ni.glog(s.getAt(a))+r);return Br(o,0).mod(s)},n},Dh=(function(){const i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){const o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case wr.L:return i[(s-1)*4+0];case wr.M:return i[(s-1)*4+1];case wr.Q:return i[(s-1)*4+2];case wr.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){const o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;const a=o.length/3,l=[];for(let c=0;c<a;c+=1){const h=o[c*3+0],u=o[c*3+1],d=o[c*3+2];for(let f=0;f<h;f+=1)l.push(t(u,d))}return l},e})(),Ih=function(){const i=[];let t=0;const e={};return e.getBuffer=function(){return i},e.getAt=function(n){const s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){const s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Uv=function(i){const t=gn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){const a=e;let l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};const s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},Nv=function(i){const t=gn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){const o=e;let a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};const s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Fv=function(i){const t=gn.MODE_8BIT_BYTE,e=cr.stringToBytes(i),n={};return n.getMode=function(){return t},n.getLength=function(s){return e.length},n.write=function(s){for(let r=0;r<e.length;r+=1)s.put(e[r],8)},n},Ov=function(i){const t=gn.MODE_KANJI,e=cr.stringToBytes;(function(r,o){const a=e(r);if(a.length!=2||(a[0]<<8|a[1])!=o)throw"sjis not supported."})("友",38726);const n=e(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return~~(n.length/2)},s.write=function(r){const o=n;let a=0;for(;a+1<o.length;){let l=(255&o[a])<<8|255&o[a+1];if(33088<=l&&l<=40956)l-=33088;else if(57408<=l&&l<=60351)l-=49472;else throw"illegal char at "+(a+1)+"/"+l;l=(l>>>8&255)*192+(l&255),r.put(l,13),a+=2}if(a<o.length)throw"illegal char at "+(a+1)},s},Gu=function(){const i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},Bv=function(){let i=0,t=0,e=0,n="";const s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){const a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},kv=function(i){const t=i;let e=0,n=0,s=0;const r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}const l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}const a=n>>>s-8&255;return s-=8,a};const o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},zv=function(i,t){const e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);const h=2,u=a(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};const o=function(c){const h=c;let u=0,d=0;const f={};return f.write=function(g,v){if(g>>>v)throw"length over";for(;u+v>=8;)h.writeByte(255&(g<<u|d)),v-=8-u,g>>>=8-u,d=0,u=0;d=g<<u|d,u=u+v},f.flush=function(){u>0&&h.writeByte(d)},f},a=function(c){const h=1<<c,u=(1<<c)+1;let d=c+1;const f=l();for(let A=0;A<h;A+=1)f.add(String.fromCharCode(A));f.add(String.fromCharCode(h)),f.add(String.fromCharCode(u));const g=Gu(),v=o(g);v.write(h,d);let m=0,p=String.fromCharCode(s[m]);for(m+=1;m<s.length;){const A=String.fromCharCode(s[m]);m+=1,f.contains(p+A)?p=p+A:(v.write(f.indexOf(p),d),f.size()<4095&&(f.size()==1<<d&&(d+=1),f.add(p+A)),p=A)}return v.write(f.indexOf(p),d),v.write(u,d),v.flush(),g.toByteArray()},l=function(){const c={};let h=0;const u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},Hv=function(i,t,e){const n=zv(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));const s=Gu();n.write(s);const r=Bv(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r};cr.stringToBytes;function Gv(i=8){const t=(d,f=1,g=1,v=!0)=>(d.colorSpace=v?bn:xi,d.anisotropy=i,(f!==1||g!==1)&&(d.wrapS=Lr,d.wrapT=Lr,d.repeat.set(f,g)),d.needsUpdate=!0,d);function e(){const f=document.createElement("canvas");f.width=512,f.height=512;const g=f.getContext("2d");g.clearRect(0,0,512,512);const v=(m,p,A,w,y,D)=>{g.strokeStyle="#3b281a",g.lineWidth=y,g.lineCap="round",g.beginPath(),g.moveTo(m,p),g.lineTo(A,w),g.stroke();const L=A-m,S=w-p,T=Math.hypot(L,S),x=Math.atan2(S,L),_=Math.floor(T*.42);for(let b=0;b<=_;b++){const I=b/Math.max(1,_),U=m+L*I,F=p+S*I,W=(1-I*.62)*(y*6.8+18);for(const H of[-1,1]){const X=Math.sin(b*12.9898+H*4.14)*.16,G=x+H*(.62+X),et=U+Math.cos(G)*W,ht=F+Math.sin(G)*W,mt=g.createLinearGradient(U,F,et,ht);mt.addColorStop(0,"#0f2c1b"),mt.addColorStop(.55,"#1e5231"),mt.addColorStop(.84,"#2f6e3e"),mt.addColorStop(1,I>.55&&D>.35?"#c8def2":"#42804d"),g.strokeStyle=mt,g.lineWidth=Math.max(2,(1-I*.45)*4.4),g.beginPath(),g.moveTo(U,F),g.lineTo(et,ht),g.stroke()}}};return v(256,488,256,36,9,.8),v(256,415,118,255,6.5,.65),v(256,415,394,255,6.5,.65),v(256,315,125,170,5.5,.78),v(256,315,387,170,5.5,.78),v(256,215,165,96,4.5,.9),v(256,215,347,96,4.5,.9),t(new Zn(f),1,1,!0)}function n(){const f=document.createElement("canvas");f.width=512,f.height=512;const g=f.getContext("2d"),v=document.createElement("canvas");v.width=512,v.height=512;const m=v.getContext("2d");g.fillStyle="#808080",g.fillRect(0,0,512,512),m.fillStyle="#cfcfcf",m.fillRect(0,0,512,512);for(let w=0;w<60;w++){const y=w/60*512,D=g.createLinearGradient(0,y,0,y+18);D.addColorStop(0,"rgba(255,255,255,0.06)"),D.addColorStop(.5,"rgba(0,0,0,0.05)"),D.addColorStop(1,"rgba(255,255,255,0.04)"),g.fillStyle=D,g.fillRect(0,y,512,18)}let p=1337;const A=()=>(p=(p*1664525+1013904223)%4294967296,p/4294967296);for(let w=0;w<3600;w++){const y=A()*512,D=A()*512,L=1+A()*2.2,S=A()>.5;g.fillStyle=S?"rgba(255,255,255,0.22)":"rgba(40,40,50,0.16)",g.fillRect(y,D,L,L),A()>.78&&(m.fillStyle="#242424",m.fillRect(y,D,2.2,2.2))}return{snowBump:t(new Zn(f),26,26,!1),snowRoughness:t(new Zn(v),26,26,!1)}}function s(){const f=document.createElement("canvas");f.width=256,f.height=256;const g=f.getContext("2d"),v=8,m=256/v;for(let p=0;p<v;p++){const A=p*m,w=g.createLinearGradient(0,A,0,A+m);w.addColorStop(0,"#361e12"),w.addColorStop(.25,"#6d4129"),w.addColorStop(.65,"#593320"),w.addColorStop(1,"#26140c"),g.fillStyle=w,g.fillRect(0,A,256,m),g.strokeStyle="rgba(26, 12, 5, 0.25)",g.lineWidth=1;for(let y=0;y<6;y++){const D=A+4+y*((m-8)/6);g.beginPath(),g.moveTo(0,D),g.bezierCurveTo(256*.3,D+(y%2?2:-2),256*.7,D+(y%2?-2:2),256,D),g.stroke()}}return t(new Zn(f),1,1,!0)}function r(){const f=document.createElement("canvas");f.width=256,f.height=256;const g=f.getContext("2d"),v=g.createRadialGradient(128,152,16,128,128,155);return v.addColorStop(0,"#fff7cc"),v.addColorStop(.5,"#ffbe59"),v.addColorStop(1,"#c96b20"),g.fillStyle=v,g.fillRect(0,0,256,256),g.fillStyle="rgba(255, 250, 240, 0.35)",g.beginPath(),g.arc(0,256,56,0,Math.PI*2),g.arc(256,256,56,0,Math.PI*2),g.fill(),g.strokeStyle="#3d2215",g.lineWidth=18,g.strokeRect(9,9,238,238),g.lineWidth=10,g.beginPath(),g.moveTo(256/2,0),g.lineTo(256/2,256),g.moveTo(0,256*.36),g.lineTo(256,256*.36),g.moveTo(0,256*.68),g.lineTo(256,256*.68),g.stroke(),t(new Zn(f),1,1,!0)}function o(){const f=document.createElement("canvas");f.width=64,f.height=64;const g=f.getContext("2d"),v=g.createRadialGradient(32,32,2,32,32,30);return v.addColorStop(0,"rgba(235, 244, 255, 0.85)"),v.addColorStop(.5,"rgba(210, 228, 250, 0.32)"),v.addColorStop(1,"rgba(210, 228, 250, 0)"),g.fillStyle=v,g.fillRect(0,0,64,64),t(new Zn(f),1,1,!0)}function a(){const f=document.createElement("canvas");f.width=256,f.height=256;const g=f.getContext("2d"),v=g.createLinearGradient(0,0,0,256);v.addColorStop(0,"#6c4225"),v.addColorStop(.5,"#8c5a36"),v.addColorStop(.85,"#aa7850"),v.addColorStop(1,"#d9bfa0"),g.fillStyle=v,g.fillRect(0,0,256,256);let m=901;const p=()=>(m=(m*1664525+1013904223)%4294967296)/4294967296;for(let A=0;A<1400;A++){const w=p()*256,y=p()*256;g.strokeStyle=p()>.5?"rgba(255,235,210,0.09)":"rgba(42,22,10,0.12)",g.lineWidth=1,g.beginPath(),g.moveTo(w,y),g.lineTo(w+(p()-.5)*4,y+6+p()*6),g.stroke()}for(let A=0;A<42;A++){const w=p()*256,y=18+p()*115;g.fillStyle="rgba(246, 232, 210, 0.24)",g.beginPath(),g.ellipse(w,y,2.5+p()*3,1.8+p()*2,p()*Math.PI,0,Math.PI*2),g.fill()}return t(new Zn(f),1,1,!0)}function l(){const f=document.createElement("canvas");f.width=256,f.height=256;const g=f.getContext("2d");g.fillStyle="#9c1623",g.fillRect(0,0,256,256),g.strokeStyle="rgba(242, 198, 96, 0.42)",g.lineWidth=1.6;const v=32;for(let m=-256;m<256*2;m+=v)g.beginPath(),g.moveTo(m,0),g.lineTo(m+256,256),g.stroke(),g.beginPath(),g.moveTo(m,0),g.lineTo(m-256,256),g.stroke();g.fillStyle="rgba(255, 224, 138, 0.72)";for(let m=v/2;m<256;m+=v)for(let p=v/2;p<256;p+=v)g.beginPath(),g.arc(m,p,2.2,0,Math.PI*2),g.fill();return g.fillStyle="#e5b84f",g.fillRect(0,0,256,12),g.fillRect(0,244,256,12),t(new Zn(f),2,1,!0)}function c(){const g=document.createElement("canvas");g.width=256,g.height=512;const v=g.getContext("2d");v.clearRect(0,0,256,512),v.strokeStyle="#1b1615",v.lineWidth=8,v.beginPath(),v.moveTo(256/2,502),v.lineTo(256/2,42),v.stroke();const m=22;for(let p=0;p<m;p++){const A=p/(m-1),w=38+A*444,y=10+Math.pow(A,.88)*106,D=4+Math.floor(A*7);for(let L=0;L<D;L++){const S=D===1?0:L/(D-1)*2-1,T=256/2+S*y*.92,x=w+Math.abs(S)*(10+A*18)+Math.sin(p*5+L*3)*4;v.strokeStyle=p<6?"#1d3848":"#132735",v.lineWidth=5+(1-Math.abs(S))*4,v.lineCap="round",v.beginPath(),v.moveTo(256/2,w-6),v.quadraticCurveTo((256/2+T)*.5,w+2,T,x),v.stroke();for(let _=-2;_<=2;_++)v.strokeStyle=_===-2?"rgba(182, 212, 238, 0.48)":"#173140",v.lineWidth=2.2,v.beginPath(),v.moveTo(T-S*12,x-4),v.lineTo(T+_*5,x+6+Math.abs(_)*2),v.stroke()}}return t(new Zn(g),1,1,!0)}const{snowBump:h,snowRoughness:u}=n();return{pineBough:e(),alpinePineSprite:c(),snowBump:h,snowRoughness:u,timberLog:s(),cabinWindow:r(),smokePuff:o(),deerFur:a(),brocade:l()}}function Oi(i,t){const e=Math.hypot(i,t),n=Ve.smoothstep(e,12.5,28),s=Math.sin(i*.058+.4)*Math.cos(t*.058-.2)*2.1+Math.sin(i*.12-t*.09)*.85+Math.cos(i*.028+t*.035)*1.4,r=1-.58*Math.exp(-(i*i)/340),o=Math.max(0,-t-22)*.21*r,a=Math.max(0,Math.abs(i)-22)*.2,l=Math.max(0,e-38)*.16*r*(.65+.5*Math.abs(Math.sin(Math.atan2(t,i)*3.5+.8))),c=t>10?Ve.smoothstep(t,10,36)*.8:0,h=(s+o+a+l)*(1-c*.78);return Math.max(-.15,h*n)}function Vv(i,t,{isMobile:e=!1}={}){const n=new re;i.add(n);const s={uTime:{value:0},uSkyTop:{value:new qt("#040918")},uSkyMid:{value:new qt("#0c1b38")},uSkyHorizon:{value:new qt("#1d365e")},uAuroraStrength:{value:.95},uStarIntensity:{value:1.4}},r=new nn({side:vn,depthWrite:!1,uniforms:s,vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyMid;
      uniform vec3 uSkyHorizon;
      uniform float uAuroraStrength;
      uniform float uStarIntensity;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);

        vec3 col = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.28, h));
        col = mix(col, uSkyTop, smoothstep(0.24, 0.85, h));

        // Crisp twinkling sky starfield (2 scale layers for sharper depth)
        if (h > 0.04 && uStarIntensity > 0.02) {
          for (int layer = 0; layer < 2; layer++) {
            float scale = layer == 0 ? 48.0 : 88.0;
            vec2 starUV = dir.xz / (dir.y + 0.35) * scale;
            vec2 cell = floor(starUV);
            vec2 gv = fract(starUV) - 0.5;
            float rnd = hash(cell + float(layer) * 31.7);
            if (rnd > 0.955) {
              float d = length(gv);
              float twinkle = 0.55 + 0.45 * sin(uTime * (1.8 + rnd * 3.8) + rnd * 40.0);
              float star = smoothstep(0.14, 0.008, d) * twinkle * smoothstep(0.04, 0.22, h);
              vec3 tint = rnd > 0.98 ? vec3(1.0, 0.93, 0.78) : vec3(0.88, 0.95, 1.0);
              col += tint * star * (layer == 0 ? 0.78 : 0.45) * min(uStarIntensity, 1.7);
            }
          }
        }

        // Flowing emerald-teal Nordic Aurora Borealis curtains
        if (uAuroraStrength > 0.01 && h > 0.05 && h < 0.75) {
          float az = atan(dir.x, -dir.z);
          float bandMask = smoothstep(0.05, 0.16, h) * smoothstep(0.72, 0.24, h);
          float frontBias = smoothstep(-2.4, 0.0, -abs(az));

          float wave1 = sin(az * 2.8 + uTime * 0.24 + noise(vec2(az * 1.8, uTime * 0.12)) * 2.2);
          float ribbon1 = exp(-pow((h - 0.24 - wave1 * 0.065) * 9.0, 2.0));
          float rays1 = 0.55 + 0.45 * noise(vec2(az * 18.0 + uTime * 0.2, h * 3.5 - uTime * 0.25));

          float wave2 = cos(az * 2.2 - uTime * 0.18 + noise(vec2(az * 2.5 + 3.1, uTime * 0.1)) * 2.0);
          float ribbon2 = exp(-pow((h - 0.35 - wave2 * 0.055) * 9.5, 2.0));
          float rays2 = 0.55 + 0.45 * noise(vec2(az * 14.0 - uTime * 0.15, h * 4.2));

          vec3 auroraGreen = vec3(0.10, 0.68, 0.52) * ribbon1 * rays1;
          vec3 auroraCyan = vec3(0.16, 0.46, 0.72) * ribbon2 * rays2 * 0.55;
          col += (auroraGreen + auroraCyan) * bandMask * (0.45 + 0.55 * frontBias) * uAuroraStrength * 0.34;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `}),o=new j(new fe(148,48,28),r);n.add(o);const a=new In(185,185,160,160);a.rotateX(-Math.PI/2);const l=a.attributes.position,c=new Float32Array(l.count*3),h=new qt("#5a7396"),u=new qt("#8099ba"),d=new qt("#3f5578"),f=new qt;for(let tt=0;tt<l.count;tt++){const C=l.getX(tt),M=l.getZ(tt),O=Oi(C,M);l.setY(tt,O);const J=Ve.clamp(O/14,0,1),K=Math.sin(C*.35)*Math.cos(M*.35)*.5+.5;f.copy(h).lerp(u,.22+J*.56),O>4&&K>.62&&f.lerp(d,.44),c[tt*3]=f.r,c[tt*3+1]=f.g,c[tt*3+2]=f.b}a.setAttribute("color",new He(c,3)),a.computeVertexNormals();const g=new he({vertexColors:!0,bumpMap:t.snowBump,bumpScale:.1,roughness:.96,metalness:0}),v=new j(a,g);v.receiveShadow=!0,n.add(v);const m=e?240:460,p=new he({map:t.alpinePineSprite,alphaTest:.32,side:Jn,roughness:.94,metalness:0}),A=new In(2.5,4.9);A.translate(0,2.35,0);const w=new In(2.5,4.9);w.rotateY(Math.PI/2),w.translate(0,2.35,0);const y=new Vo(A,p,m),D=new Vo(w,p,m),L=new Qe,S=new qt;let T=0,x=42;const _=()=>(x=(x*1664525+1013904223)%4294967296,x/4294967296);let b=0;for(;T<m&&b<3400;){b++;const tt=_()*Math.PI*2,C=17.5+Math.pow(_(),.78)*62,M=Math.cos(tt)*C,O=Math.sin(tt)*C;if(O>8&&Math.abs(M)<17||Math.hypot(M-2.8,O+1.2)<12.2||Math.hypot(M+9.6,O+6.8)<5||Math.hypot(M+16.5,O+22)<5)continue;const J=Oi(M,O),K=.65+_()*.95;L.position.set(M,J-.14,O),L.rotation.set(0,_()*Math.PI,0),L.scale.set(K*(.85+_()*.28),K*(.95+_()*.35),K*(.85+_()*.28)),L.updateMatrix(),y.setMatrixAt(T,L.matrix),D.setMatrixAt(T,L.matrix);const Y=.7+_()*.35;S.setRGB(.76*Y,.88*Y,1*Y),y.setColorAt(T,S),D.setColorAt(T,S),T++}[y,D].forEach(tt=>{tt.count=T,tt.instanceMatrix.needsUpdate=!0,tt.instanceColor&&(tt.instanceColor.needsUpdate=!0),n.add(tt)});const I=[],U=[],F=[];let W=0;const H=new he({map:t.timberLog,roughness:.86,metalness:.04}),X=new he({color:"#341e14",roughness:.88}),G=new he({color:"#6b6463",roughness:.94}),et=new he({color:"#eef5ff",bumpMap:t.snowBump,bumpScale:.06,roughness:.82}),ht=new he({color:"#4d2b1d",roughness:.88}),mt=new he({map:t.cabinWindow,emissiveMap:t.cabinWindow,emissive:"#e8a244",emissiveIntensity:.92,roughness:.32}),Ct=new ln({color:"#d8efff",emissive:"#355a7a",emissiveIntensity:.16,roughness:.1,metalness:.1,clearcoat:1,transparent:!0,opacity:.84});function bt(tt,C,M,O=1){const J=Oi(tt,C),K=new re;K.position.set(tt,J-.06,C),K.rotation.y=M,K.scale.setScalar(O);const Y=new j(new ze(3,.34,2.5),G);Y.position.y=.17,Y.castShadow=!0,Y.receiveShadow=!0,K.add(Y);const Rt=new j(new ze(2.8,1.72,2.25),H);Rt.position.y=1.18,Rt.castShadow=!0,Rt.receiveShadow=!0,K.add(Rt),[[-1.4,-1.12],[1.4,-1.12],[-1.4,1.12],[1.4,1.12]].forEach(([ut,yt])=>{const Tt=new j(new _n(.11,.11,1.76,8),X);Tt.position.set(ut,1.18,yt),K.add(Tt)});const St=(ut,yt,Tt,Zt=0,ne=.64,$t=.64)=>{const Ne=new re;Ne.position.set(ut,yt,Tt),Ne.rotation.y=Zt;const We=new j(new In(ne,$t),mt);Ne.add(We);const Wn=new j(new ze(ne+.12,.08,.16),et);Wn.position.set(0,-$t/2-.03,.05),Ne.add(Wn),K.add(Ne)};St(-.74,1.24,1.14,0),St(.74,1.24,1.14,0),St(1.42,1.24,0,Math.PI/2,.72,.64),St(-1.42,1.24,0,-Math.PI/2,.72,.64);const At=new j(new ze(.62,1.12,.1),X);At.position.set(0,.88,1.11),K.add(At);const Jt=new j(new fe(.08,10,10),new he({color:"#fff3c4",emissive:"#ffae38",emissiveIntensity:2.2}));Jt.position.set(0,1.58,1.24),K.add(Jt);const lt=new cs;lt.moveTo(-1.76,0),lt.lineTo(0,1.32),lt.lineTo(1.76,0),lt.lineTo(1.52,-.14),lt.lineTo(0,1.02),lt.lineTo(-1.52,-.14),lt.closePath();const xt=new j(new tr(lt,{depth:2.86,bevelEnabled:!1}),ht);xt.position.set(0,1.98,-1.43),xt.castShadow=!0,K.add(xt);const Ot=new cs;Ot.moveTo(-1.82,.04),Ot.lineTo(0,1.48),Ot.lineTo(1.82,.04),Ot.lineTo(1.72,-.08),Ot.lineTo(0,1.28),Ot.lineTo(-1.72,-.08),Ot.closePath();const k=new j(new tr(Ot,{depth:2.94,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05}),et);k.position.set(0,2.02,-1.47),K.add(k);const ct=new cs;ct.moveTo(-1.4,0),ct.lineTo(0,1.1),ct.lineTo(1.4,0),ct.closePath();const Et=new tc(ct),Lt=new j(Et,H);Lt.position.set(0,2.02,1.12),K.add(Lt);const Ht=new j(Et,H);Ht.rotation.y=Math.PI,Ht.position.set(0,2.02,-1.12),K.add(Ht),St(0,2.42,1.14,0,.36,.36);for(let ut=-3;ut<=3;ut++){const yt=new j(new Hn(.032,.22+Math.abs(ut)%2*.1,5),Ct);yt.rotation.x=Math.PI,yt.position.set(1.68,1.88,ut*.42),K.add(yt)}const N=new j(new ze(.46,1.25,.46),G);N.position.set(.84,2.75,-.45),K.add(N);const ft=new j(new ze(.56,.12,.56),et);ft.position.set(.84,3.4,-.45),K.add(ft);const q=new Hi("#f5a54a",1.65*O,11*O,1.8);q.position.set(.2,1.5,2),K.add(q),I.push(q),K.traverse(ut=>{ut.isMesh&&(ut.userData.interactiveCabin=!0,U.push(ut))}),n.add(K);const nt=new P(.84,3.55,-.45);K.localToWorld(nt),F.push(nt)}bt(-9.6,-6.8,.52,1.05),bt(-16.5,-22,.32,.88);function Z(tt,C){const M=Oi(tt,C),O=new re;O.position.set(tt,M,C);const J=new he({color:"#1b2029",metalness:.78,roughness:.35}),K=new he({color:"#e6ba58",metalness:.9,roughness:.24}),Y=new j(new _n(.14,.24,.55,10),J);Y.position.y=.27,O.add(Y);const Rt=new j(new _n(.055,.09,3.3,10),J);Rt.position.y=2.1,Rt.castShadow=!0,O.add(Rt);const St=new j(new ke(.11,.036,8,16),new he({color:"#c42230",roughness:.45}));St.rotation.x=Math.PI/2,St.position.y=3.2,O.add(St);const At=new j(new _n(.22,.14,.46,6),new he({color:"#ffebc0",emissive:"#e8a848",emissiveIntensity:1.15,roughness:.18}));At.position.y=3.92,O.add(At);const Jt=new j(new Hn(.32,.26,6),J);Jt.position.y=4.26,O.add(Jt);const lt=new j(new fe(.05,8,8),K);lt.position.y=4.42,O.add(lt);const xt=new Hi("#f5b358",2,12,1.7);xt.position.y=3.85,O.add(xt),I.push(xt),n.add(O)}Z(-8.1,-1.6);const at=26,_t=new Float32Array(at*3),it=[];for(let tt=0;tt<at;tt++){const C=F[tt%F.length],M=Math.random();it.push({origin:C,phase:M,speed:.16+Math.random()*.08,drift:(Math.random()-.5)*.4}),_t[tt*3]=C.x,_t[tt*3+1]=C.y+M*3.5,_t[tt*3+2]=C.z}const Mt=new Ue;Mt.setAttribute("position",new He(_t,3));const Vt=new jo({color:"#d8e7fa",map:t.smokePuff,size:1.35,transparent:!0,opacity:.28,depthWrite:!1});n.add(new Ws(Mt,Vt));const Ft=3e3,Kt=new Float32Array(Ft*3),ot=new Float32Array(Ft*3);for(let tt=0;tt<Ft;tt++)Kt[tt*3]=(Math.random()-.5)*72,Kt[tt*3+1]=Math.random()*34,Kt[tt*3+2]=(Math.random()-.5)*72,ot[tt*3]=Math.random()*Math.PI*2,ot[tt*3+1]=.65+Math.random()*.85,ot[tt*3+2]=.55+Math.random()*1.15;const st=new Ue;st.setAttribute("position",new He(Kt,3)),st.setAttribute("aSeed",new He(ot,3));const R={uTime:{value:0},uSize:{value:.31},uSpeed:{value:1},uWind:{value:.55},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},Dt=new nn({transparent:!0,depthWrite:!1,blending:Bi,uniforms:R,vertexShader:`
      attribute vec3 aSeed;
      uniform float uTime;
      uniform float uSize;
      uniform float uSpeed;
      uniform float uWind;
      uniform float uPixelRatio;
      varying float vAlpha;

      void main() {
        vec3 p = position;
        float t = uTime * uSpeed * aSeed.y;
        p.y = mod(p.y - t * 2.1, 34.0);
        p.x = mod(p.x + t * uWind * 2.6 + sin(uTime * 0.9 + aSeed.x) * 0.9 + 36.0, 72.0) - 36.0;
        p.z = mod(p.z + cos(uTime * 0.7 + aSeed.x * 1.3) * 0.75 + 36.0, 72.0) - 36.0;

        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float dist = max(1.0, -mvPosition.z);
        gl_PointSize = clamp((uSize * 205.0 * aSeed.z * uPixelRatio) / dist, 1.4, 22.0);

        float topFade = smoothstep(34.0, 30.0, p.y);
        float botFade = smoothstep(0.0, 1.8, p.y);
        vAlpha = topFade * botFade * (0.32 + 0.34 * aSeed.z * 0.65);
      }
    `,fragmentShader:`
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float soft = pow(max(0.0, 1.0 - d * 2.0), 1.8);
        gl_FragColor = vec4(0.95, 0.98, 1.0, soft * vAlpha);
      }
    `}),pt=new Ws(st,Dt);st.setDrawRange(0,1750),n.add(pt);function Pt(tt,C){s.uSkyTop.value.set(C.skyTop),s.uSkyMid.value.set(C.skyMid),s.uSkyHorizon.value.set(C.skyHorizon),s.uAuroraStrength.value=C.auroraStrength,s.uStarIntensity.value=C.starBase*tt.starIntensity,R.uSize.value=tt.snowSize,R.uSpeed.value=tt.snowSpeed,R.uWind.value=tt.windForce,st.setDrawRange(0,Math.min(Ft,Math.max(0,Math.floor(tt.snowCount))))}function dt(tt,C,M){s.uTime.value=tt,R.uTime.value=tt,W=Math.max(0,W-C);const O=W>0?Math.sin(W/2.2*Math.PI):0;I.forEach((K,Y)=>{const Rt=Y===0?1.7:Y===1?1.2:1.9;K.intensity=Rt+O*1.8+Math.sin(tt*5.8+Y*2.1)*.16}),mt.emissiveIntensity=.92+O*.55;const J=Mt.attributes.position;for(let K=0;K<at;K++){const Y=it[K];Y.phase=(Y.phase+C*Y.speed)%1;const Rt=Y.phase*4.2;J.setXYZ(K,Y.origin.x+Y.phase*M.windForce*1.6+Math.sin(tt*1.4+K)*.25,Y.origin.y+Rt,Y.origin.z+Y.drift*Y.phase)}J.needsUpdate=!0}function kt(tt){R.uPixelRatio.value=tt}return{group:n,cabinHitMeshes:U,triggerCabinWarmth:()=>{W=2.2},applyState:Pt,update:dt,setPixelRatio:kt}}function xr(i,t=36,e=22){const n=i.map(m=>new P(m.x,m.y,m.z||0)),s=i.map(m=>new P(m.rx,m.ry,0)),r=new qe(n,!1,"centripetal",.5),o=new qe(s,!1,"centripetal",.5),a=[],l=[],c=[],h=new P,u=new P(0,1,0),d=new P,f=new P;for(let m=0;m<=t;m++){const p=m/t,A=r.getPoint(p);r.getTangent(p,h).normalize(),Math.abs(h.y)>.96?d.set(0,0,1):d.crossVectors(h,u).normalize(),f.crossVectors(d,h).normalize();const w=o.getPoint(p),y=Math.max(.004,w.x),D=Math.max(.004,w.y);for(let L=0;L<=e;L++){const S=L/e,T=S*Math.PI*2,x=Math.cos(T),_=Math.sin(T),b=A.x+d.x*(x*y)+f.x*(_*D),I=A.y+d.y*(x*y)+f.y*(_*D),U=A.z+d.z*(x*y)+f.z*(_*D);a.push(b,I,U),l.push(p,S)}}const g=e+1;for(let m=0;m<t;m++)for(let p=0;p<e;p++){const A=m*g+p,w=(m+1)*g+p,y=(m+1)*g+(p+1),D=m*g+(p+1);c.push(A,w,D),c.push(w,y,D)}const v=new Ue;return v.setAttribute("position",new ve(a,3)),v.setAttribute("uv",new ve(l,2)),v.setIndex(c),v.computeVertexNormals(),v}function Wv(i,t,{isMobile:e=!1}={}){const n=new re;i.add(n);const s=[],r=[],o=[],a=new ln({color:"#b81d29",roughness:.52,metalness:.04,sheen:.9,sheenColor:new qt("#ff969e")}),l=new ln({color:"#91111d",roughness:.16,metalness:.25,clearcoat:1,clearcoatRoughness:.08}),c=new ln({color:"#f2c45a",emissive:"#6e4908",emissiveIntensity:.28,roughness:.18,metalness:.94,clearcoat:.65}),h=new he({color:"#f3f6fc",roughness:.92}),u=new he({color:"#f2c0a2",roughness:.58}),d=new he({color:"#1b1d24",roughness:.36,metalness:.15}),f=new he({color:"#7a5134",roughness:.92}),g=new he({map:t?.deerFur||null,color:t?.deerFur?"#f2ece4":"#8a5934",roughness:.78}),v=new he({color:"#e6d3b8",roughness:.86}),m=new he({color:"#d89f96",roughness:.8}),p=new he({color:"#dec49c",roughness:.58,metalness:.08}),A=new ln({map:t?.brocade||null,color:"#ffffff",roughness:.52,sheen:.78,sheenColor:new qt("#ffd0a0")}),w=new ln({color:"#d92534",roughness:.18,clearcoat:.9}),y=new ln({color:"#fffaf2",roughness:.18,clearcoat:.9});function D(V,wt=null){return V.traverse(Nt=>{Nt.isMesh&&(Nt.castShadow=!0,Nt.receiveShadow=!0,wt&&(Nt.userData.interactive=wt,o.push(Nt)))}),V}const L=160,S=new Float32Array(L*3),T=new Float32Array(L*3),x=new Float32Array(L),_=Array.from({length:L},()=>new P);let b=0;for(let V=0;V<L;V++)S[V*3+1]=-999,x[V]=0;const I=new Ue;I.setAttribute("position",new He(S,3)),I.setAttribute("color",new He(T,3));const U=new Ws(I,new jo({size:.42,map:t?.smokePuff||null,vertexColors:!0,transparent:!0,opacity:.92,blending:Bi,depthWrite:!1}));U.frustumCulled=!1,n.add(U);function F(V,wt=32,Nt=["#ffe48f","#ff6e7a","#ffffff","#7cf5e0"]){const Qt=new qt;for(let ie=0;ie<wt;ie++){const ee=b%L;b++,S[ee*3]=V.x+(Math.random()-.5)*.65,S[ee*3+1]=V.y+(Math.random()-.5)*.55,S[ee*3+2]=V.z+(Math.random()-.5)*.65;const de=Math.random()*Math.PI*2,$e=1.2+Math.random()*2.9;_[ee].set(Math.cos(de)*$e,2.4+Math.random()*3.6,Math.sin(de)*$e),x[ee]=.9+Math.random()*.6,Qt.set(Nt[ie%Nt.length]),T[ee*3]=Qt.r,T[ee*3+1]=Qt.g,T[ee*3+2]=Qt.b}I.attributes.position.needsUpdate=!0,I.attributes.color.needsUpdate=!0}function W(V=1){const wt=new re;wt.scale.setScalar(V);const Nt=new qe([new P(0,0,0),new P(0,.56,0),new P(.08,.73,0),new P(.21,.69,0),new P(.24,.55,0)]);wt.add(new j(new Ke(Nt,22,.036,10,!1),y));const Qt=new P(0,0,1),ie=new ke(.037,.011,8,14);for(let ee=0;ee<8;ee++){const de=(ee+.45)/8.5,$e=Nt.getPointAt(de),je=Nt.getTangentAt(de).normalize(),dn=new j(ie,w);dn.position.copy($e),dn.quaternion.setFromUnitVectors(Qt,je),wt.add(dn)}return wt}function H(V,wt,Nt,Qt,ie,ee=0){const de=new re,$e=new ln({color:Qt,emissive:Qt,emissiveIntensity:ee,roughness:.42,metalness:.08,clearcoat:.25}),je=new ln({color:ie,emissive:ie,emissiveIntensity:ee*.5,roughness:.22,metalness:.7,clearcoat:.5}),dn=new j(new ze(V,wt*.88,Nt),$e);dn.position.y=wt*.88/2,de.add(dn);const ui=new j(new ze(V*1.05,wt*.18,Nt*1.05),$e);ui.position.y=wt*.91,de.add(ui);const Cn=Math.min(V,Nt)*.16,Pn=new j(new ze(V*1.07,wt+.025,Cn),je);Pn.position.y=wt/2,de.add(Pn);const Oe=new j(new ze(Cn,wt+.025,Nt*1.07),je);Oe.position.y=wt/2,de.add(Oe);const On=new ke(Math.min(V,Nt)*.15,.028,8,16);for(let Bn=0;Bn<4;Bn++){const on=Bn*Math.PI/2+Math.PI/4,ii=new j(On,je);ii.position.set(Math.cos(on)*.08,wt+.07,Math.sin(on)*.08),ii.rotation.set(.45,-on,.35),de.add(ii)}return D(de)}const X=xr([{x:-.78,y:1.08,rx:.02,ry:.02},{x:-.68,y:1.09,rx:.22,ry:.24},{x:-.44,y:1.06,rx:.31,ry:.34},{x:-.1,y:1.03,rx:.25,ry:.28},{x:.24,y:1.08,rx:.3,ry:.37},{x:.5,y:1.18,rx:.24,ry:.31},{x:.64,y:1.24,rx:.04,ry:.04}],34,24),G=xr([{x:-.05,y:-.06,rx:.21,ry:.22},{x:.08,y:.18,rx:.17,ry:.19},{x:.2,y:.44,rx:.14,ry:.16},{x:.28,y:.64,rx:.17,ry:.2},{x:.46,y:.6,rx:.125,ry:.135},{x:.65,y:.56,rx:.088,ry:.095},{x:.72,y:.55,rx:.02,ry:.02}],32,20),et=xr([{x:0,y:.06,rx:.135,ry:.14},{x:.04,y:-.22,rx:.085,ry:.09},{x:.06,y:-.44,rx:.064,ry:.068},{x:.04,y:-.68,rx:.046,ry:.05},{x:.03,y:-.82,rx:.054,ry:.058},{x:.03,y:-.89,rx:.048,ry:.052}],20,14),ht=xr([{x:0,y:.08,rx:.155,ry:.17},{x:-.04,y:-.2,rx:.095,ry:.11},{x:-.11,y:-.44,rx:.065,ry:.072},{x:-.05,y:-.68,rx:.046,ry:.05},{x:-.02,y:-.82,rx:.054,ry:.058},{x:-.02,y:-.89,rx:.048,ry:.052}],20,14);function mt({scale:V=1,name:wt="驯鹿",id:Nt="deer-0",isRudolph:Qt=!1,pawOffset:ie=0}){const ee=new re;ee.scale.setScalar(V);const de=new re;ee.add(de),de.add(new j(X,g));const $e=xr([{x:.42,y:1.32,rx:.14,ry:.12},{x:.56,y:1.12,rx:.24,ry:.22},{x:.48,y:.86,rx:.19,ry:.16},{x:.28,y:.78,rx:.04,ry:.04}],16,16);de.add(new j($e,v));const je=new j(new _n(.31,.34,.68,22,1,!0,-Math.PI*.64,Math.PI*1.28),A);je.rotation.z=Math.PI/2,je.position.set(-.08,1.05,0),de.add(je),[-.42,.26].forEach(Gt=>{const Pe=new j(new ke(.325,.022,8,24),c);Pe.rotation.y=Math.PI/2,Pe.position.set(Gt,1.05,0),de.add(Pe)});const dn=[{key:"fl",x:.36,z:.16,front:!0},{key:"fr",x:.36,z:-.16,front:!0},{key:"bl",x:-.44,z:.17,front:!1},{key:"br",x:-.44,z:-.17,front:!1}],ui={};dn.forEach(({key:Gt,x:Pe,z:ye,front:De})=>{const fn=new re;fn.position.set(Pe,.94,ye),fn.add(new j(De?et:ht,g));const kn=new j(new _n(.05,.064,.11,12),d);kn.position.set(De?.03:-.02,-.89,0),fn.add(kn),de.add(fn),ui[Gt]=fn});const Cn=new re;Cn.position.set(-.72,1.12,0);const Pn=new j(new Hn(.1,.28,12),v);Pn.position.set(-.08,.05,0),Pn.rotation.z=.85,Cn.add(Pn),de.add(Cn);const Oe=new re;Oe.position.set(.46,1.18,0),de.add(Oe),Oe.add(new j(G,g));const On=new j(new fe(.1,14,12),v);On.position.set(.62,.56,0),On.scale.set(1.15,.85,.92),Oe.add(On);const Bn=new he({color:Qt?"#ef233c":"#d64550",emissive:"#ff2b44",emissiveIntensity:Qt?1.45:.72,roughness:.16}),on=new j(new fe(.064,14,14),Bn);on.position.set(.73,.565,0),Oe.add(on);let ii=null;(!e||Qt)&&(ii=new Hi("#ff4d63",Qt?1.3:.4,4.2,2),ii.position.set(.82,.57,0),Oe.add(ii));const $r=[],jr=new fe(.044,12,8,0,Math.PI*2,0,Math.PI*.54);[-.135,.135].forEach(Gt=>{const Pe=new j(new fe(.04,12,12),new ln({color:"#111318",roughness:.05,clearcoat:1}));Pe.position.set(.4,.67,Gt),Oe.add(Pe);const ye=new j(new fe(.013,8,8),new bi({color:"#ffffff"}));ye.position.set(.43,.685,Gt+(Gt>0?.02:-.02)),Oe.add(ye);const De=new j(jr,g);De.position.set(.4,.67,Gt),De.rotation.x=Gt>0?-.68:.68,Oe.add(De),$r.push({mesh:De,side:Gt>0?1:-1})});const ur=[];[-1,1].forEach(Gt=>{const Pe=new re;Pe.position.set(.2,.76,Gt*.13);const ye=new j(new Hn(.074,.24,10),g);ye.position.set(0,.1,Gt*.04),ye.rotation.set(Gt*.55,0,.36),ye.scale.set(.62,1,1),Pe.add(ye);const De=new j(new Hn(.044,.17,8),m);De.position.set(.025,.1,Gt*.045),De.rotation.set(Gt*.55,0,.36),De.scale.set(.55,1,1),Pe.add(De),Oe.add(Pe),ur.push({pivot:Pe,side:Gt})}),[-1,1].forEach(Gt=>{const Pe=new qe([new P(.26,.78,Gt*.08),new P(.16,1.09,Gt*.25),new P(.25,1.4,Gt*.42),new P(.46,1.62,Gt*.35)]);Oe.add(new j(new Ke(Pe,22,.024,8,!1),p));const ye=new qe([new P(.19,1.01,Gt*.2),new P(.39,1.11,Gt*.27),new P(.52,1.22,Gt*.22)]);Oe.add(new j(new Ke(ye,12,.016,6,!1),p));const De=new qe([new P(.22,1.27,Gt*.36),new P(.36,1.5,Gt*.48)]);Oe.add(new j(new Ke(De,10,.014,6,!1),p));const fn=new qe([new P(.2,1.17,Gt*.31),new P(.06,1.41,Gt*.39)]);Oe.add(new j(new Ke(fn,10,.013,6,!1),p));const kn=new j(new fe(.044,10,10),c);kn.position.set(.35,1.33,Gt*.4),Oe.add(kn)});const Yn=new j(new ke(.22,.044,10,22),a);Yn.position.set(.46,1.22,0),Yn.rotation.y=Math.PI/2,Yn.rotation.x=.42,de.add(Yn),[-.15,-.075,0,.075,.15].forEach((Gt,Pe)=>{const ye=new j(new fe(.048,10,10),c);ye.position.set(.62-Math.abs(Gt)*.38,1.05+(Pe===2?-.035:.015),Gt),de.add(ye)});const gt={id:Nt,name:wt,isRudolph:Qt,pawOffset:ie,group:ee,bodyRig:de,headPivot:Oe,legPivots:ui,tailPivot:Cn,earPivots:ur,deerEyelids:$r,noseMat:Bn,noseLight:ii,phase:ie*1.9+.5,actionTimer:0};return s.push(gt),D(ee,{type:"reindeer",id:Nt,name:wt,hoverLabel:`点击抚摸 ${wt}`,record:gt})}const Ct=2.8,bt=-1.2,Z=6.15;let at=Math.PI*.72;const _t=new re;n.add(_t);const it=new re;it.position.set(-1.35,0,0);let Mt=0;[-.7,.7].forEach(V=>{const wt=new qe([new P(-1.44,.16,V),new P(-.35,.08,V),new P(.95,.09,V),new P(1.58,.32,V),new P(1.84,.74,V),new P(1.62,.98,V),new P(1.36,.87,V),new P(1.45,.68,V)]);it.add(new j(new Ke(wt,38,.048,10,!1),c));const Nt=new qe([new P(.85,.56,V),new P(1.22,.44,V),new P(1.38,.24,V)]);it.add(new j(new Ke(Nt,14,.026,8,!1),c)),[-.88,.02,.78].forEach(Qt=>{const ie=new j(new _n(.032,.032,.48,8),c);ie.position.set(Qt,.34,V),it.add(ie)})});const Vt=new cs;Vt.moveTo(-1.28,.54),Vt.lineTo(1.22,.54),Vt.bezierCurveTo(1.48,.56,1.56,.92,1.38,1.22),Vt.bezierCurveTo(1.22,1.34,.98,1.14,.76,1.02),Vt.bezierCurveTo(.28,.88,-.32,1.02,-.78,1.48),Vt.bezierCurveTo(-1.05,1.72,-1.44,1.66,-1.42,1.32),Vt.bezierCurveTo(-1.4,.96,-1.36,.7,-1.28,.54),Vt.closePath();const Ft=new tr(Vt,{depth:.08,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:3});[-.72,.64].forEach(V=>{const wt=new j(Ft,l);wt.position.z=V,it.add(wt)});const Kt=new j(new ze(2.48,.14,1.36),l);Kt.position.set(-.04,.58,0),it.add(Kt);const ot=new j(new ze(.75,.18,1.24),A);ot.position.set(-.78,.72,0),it.add(ot);const st=new j(new ze(.16,1.02,1.36),l);st.position.set(-1.28,1.08,0),st.rotation.z=.16,it.add(st);const R=new j(new ze(.14,.68,1.36),l);R.position.set(1.28,.88,0),R.rotation.z=-.22,it.add(R),[-.7,.7].forEach(V=>{const wt=new qe([new P(-1.38,1.54,V),new P(-.78,1.48,V),new P(.05,1.02,V),new P(.85,1.08,V),new P(1.38,1.24,V)]);it.add(new j(new Ke(wt,28,.035,8,!1),c));const Nt=new j(new ke(.14,.022,8,18),c);Nt.position.set(-.98,1.18,V+(V>0?.06:-.06)),it.add(Nt)});const Dt=new re;Dt.position.set(1.34,1.38,.72),Dt.add(new j(new _n(.09,.07,.05,8),c));const pt=new j(new _n(.085,.075,.22,8),new he({color:"#ffebc2",emissive:"#e3a240",emissiveIntensity:1.15,roughness:.2}));pt.position.y=.13,Dt.add(pt);const Pt=new j(new Hn(.12,.11,8),c);Pt.position.y=.28,Dt.add(Pt);const dt=new Hi("#f0b055",1.45,9,1.8);dt.position.y=.15,Dt.add(dt),it.add(Dt);const kt=[],tt=H(.5,.64,.48,"#f5f2ea","#c82d38");tt.position.set(-.42,.66,-.24),tt.rotation.y=.18,it.add(tt),kt.push({mesh:tt,baseY:.66});const C=H(.46,.5,.44,"#237552","#f2c45a");C.position.set(-.46,.66,.28),C.rotation.y=-.22,it.add(C),kt.push({mesh:C,baseY:.66});const M=H(.42,.44,.42,"#d93848","#fff4cc");M.position.set(-.96,.66,.3),it.add(M),kt.push({mesh:M,baseY:.66});const O=W(.95);O.position.set(-.22,.72,.36),O.rotation.z=.22,it.add(O);const J=new re;J.position.set(-.94,.66,-.2),J.scale.setScalar(.84);const K=new j(new fe(.42,18,16),f);K.position.y=.36,K.scale.set(.95,.88,1.05),J.add(K);const Y=new j(new ke(.15,.036,8,18),c);Y.rotation.x=Math.PI/2,Y.position.y=.74,J.add(Y);const Rt=new j(new Hn(.2,.2,12),f);Rt.rotation.x=Math.PI,Rt.position.y=.82,J.add(Rt);const St=W(.75);St.position.set(-.04,.72,.05),St.rotation.z=.38,J.add(St);const At=H(.2,.2,.2,"#e03142","#ffe082");At.position.set(.1,.76,-.05),At.rotation.set(.2,.5,-.25),J.add(At),it.add(J),_t.add(D(it,{type:"sleigh",name:"红金雪橇",hoverLabel:"点击摇响红金雪橇"}));const Jt=mt({scale:1.08,name:"领头驯鹿鲁道夫",id:"deer-lead",isRudolph:!0,pawOffset:0});Jt.position.set(1.85,0,0),Jt.rotation.y=0,_t.add(Jt),[-.24,.24].forEach(V=>{const wt=new P(-.030000000000000027,1.08,V*2),Nt=new P(1.85+.45,1.22,V),Qt=wt.clone().lerp(Nt,.5);Qt.y-=.34;const ie=new qe([wt,Qt,Nt]);_t.add(new j(new Ke(ie,22,.022,6,!1),c))});const lt=new re;lt.position.set(-1.35+.56,.62,0),lt.rotation.y=Math.PI/2-.18,lt.scale.setScalar(.82);const xt=new re;lt.add(xt);let Ot=0;[-.21,.21].forEach(V=>{const wt=new j(new _n(.13,.15,.36,14),d);wt.position.set(V,.18,0),xt.add(wt);const Nt=new j(new ke(.132,.036,8,16),h);Nt.rotation.x=Math.PI/2,Nt.position.set(V,.35,0),xt.add(Nt);const Qt=new j(new fe(.145,12,10),d);Qt.position.set(V,.1,.08),Qt.scale.set(1,.72,1.25),xt.add(Qt)});const k=[new rt(.66,.34),new rt(.58,.68),new rt(.56,.96),new rt(.48,1.32),new rt(.32,1.62),new rt(.19,1.72)],ct=new Xo(k,32),Et=ct.attributes.position;for(let V=0;V<Et.count;V++){const wt=Et.getX(V),Nt=Et.getY(V),Qt=Et.getZ(V);if(Nt<.85){const ie=Math.atan2(Qt,wt),ee=1+Math.sin(ie*8)*.032*((.85-Nt)/.51);Et.setX(V,wt*ee),Et.setZ(V,Qt*ee)}}ct.computeVertexNormals(),xt.add(new j(ct,a));const Lt=new j(new ke(.66,.092,12,28),h);Lt.rotation.x=Math.PI/2,Lt.position.y=.36,xt.add(Lt);const Ht=new qe([new P(0,.38,.65),new P(0,.68,.58),new P(0,.96,.56),new P(0,1.32,.48),new P(0,1.6,.33)]);xt.add(new j(new Ke(Ht,18,.055,10,!1),h)),[[1.14,.545],[1.34,.495],[1.5,.41]].forEach(([V,wt])=>{const Nt=new j(new fe(.034,10,10),c);Nt.position.set(0,V,wt),xt.add(Nt)});const N=new j(new Hn(.54,.36,24,1,!0),a);N.position.y=1.52,xt.add(N);const ft=new j(new ke(.52,.064,10,26),h);ft.rotation.x=Math.PI/2,ft.position.y=1.36,xt.add(ft);const q=new j(new _n(.555,.575,.14,24),d);q.position.y=.94,xt.add(q);const nt=new j(new ke(.105,.028,8,4),c);nt.rotation.z=Math.PI/4,nt.position.set(0,.94,.585),xt.add(nt);const ut=new re;ut.position.set(-.42,1.5,0);const yt=new qe([new P(0,0,0),new P(-.24,-.26,.16),new P(-.34,-.53,.32)]);ut.add(new j(new fe(.145,14,12),a)),ut.add(new j(new Ke(yt,14,.122,12,!1),a));const Tt=new j(new ke(.126,.046,8,16),h);Tt.position.set(-.34,-.53,.32),Tt.rotation.x=Math.PI/2.6,ut.add(Tt);const Zt=new j(new fe(.112,12,10),d);Zt.position.set(-.36,-.58,.38),ut.add(Zt);const ne=W(1.38);ne.position.set(-.36,-.94,.4),ne.rotation.set(.16,Math.PI*.62,.12),ut.add(ne),xt.add(ut);const $t=new re;$t.position.set(.42,1.5,0);const Ne=new qe([new P(0,0,0),new P(.26,-.24,.05),new P(.32,-.52,.14)]);$t.add(new j(new fe(.145,14,12),a)),$t.add(new j(new Ke(Ne,14,.125,12,!1),a));const We=new j(new ke(.128,.048,8,16),h);We.position.set(.32,-.52,.14),We.rotation.x=Math.PI/2.2,$t.add(We);const Wn=new j(new fe(.115,12,10),d);Wn.position.set(.34,-.6,.16),$t.add(Wn),xt.add($t);const Re=new re;Re.position.set(0,1.74,0),xt.add(Re);const Xn=new j(new fe(.32,30,22),u);Xn.position.y=.2,Xn.scale.set(.98,1.04,.96),Re.add(Xn),[-1,1].forEach(V=>{const wt=new j(new fe(.064,12,10),u);wt.position.set(V*.305,.195,-.02),wt.scale.set(.46,1.05,.78),Re.add(wt)});const gs=new Hi("#ffe0b4",.62,2.6,2);gs.position.set(.12,.26,.72),Re.add(gs);const _s=new he({color:"#ee8888",emissive:"#c84b4b",emissiveIntensity:.08,roughness:.55}),Hr=new he({color:"#fbf7f0",roughness:.22}),vs=new ln({color:"#5c331c",roughness:.12,clearcoat:.85}),Gr=new ln({color:"#0d0f14",roughness:.04,clearcoat:1}),qi=new bi({color:"#ffffff"}),Vr=new he({color:"#5b3c2c",roughness:.6}),Wr=new ln({color:"#e8f4ff",roughness:.05,metalness:.05,transparent:!0,opacity:.18,clearcoat:1}),Xr=[],Yr=[],qr=[],Jo=new fe(.0545,16,10,0,Math.PI*2,0,Math.PI*.54),Qo=new fe(.054,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5);[-1,1].forEach(V=>{const wt=new j(new fe(.068,14,12),_s);wt.position.set(V*.162,.145,.238),wt.scale.set(1.18,.72,.54),Re.add(wt),Xr.push({mesh:wt,baseY:.145});const Nt=new re;Nt.position.set(V*.104,.244,.256);const Qt=new j(new fe(.05,16,14),Hr);Nt.add(Qt);const ie=new re,ee=new j(new fe(.031,14,12),vs);ee.position.set(0,0,.036),ee.scale.set(1,1,.45),ie.add(ee);const de=new j(new fe(.0185,12,10),Gr);de.position.set(0,0,.044),de.scale.set(1,1,.4),ie.add(de);const $e=new j(new fe(.0082,8,8),qi);$e.position.set(.011,.011,.051),ie.add($e);const je=new j(new fe(.0045,6,6),qi);je.position.set(-.009,-.008,.05),ie.add(je),Nt.add(ie);const dn=new re,ui=new j(Jo,u);dn.add(ui);const Cn=new j(new ke(.053,.0055,6,14,Math.PI*.85),Vr);Cn.rotation.x=Math.PI/2,Cn.rotation.z=Math.PI*.075,dn.add(Cn),dn.rotation.x=-.82,Nt.add(dn);const Pn=new re,Oe=new j(Qo,u);Pn.add(Oe),Pn.rotation.x=.72,Nt.add(Pn),Re.add(Nt),Yr.push({side:V,eyeGroup:Nt,pupilRig:ie,lidTopPivot:dn,lidBotPivot:Pn});const On=new re;On.position.set(V*.106,.314,.304);const Bn=new qe([new P(-V*.054,-.008,.006),new P(0,.016,.014),new P(V*.058,-.012,-.006)]),on=new j(new Ke(Bn,12,.022,8,!1),h);On.add(on),Re.add(On),qr.push({side:V,pivot:On,baseY:.314})});const ni=new re;ni.position.set(0,.24,.324),[-1,1].forEach(V=>{const wt=new j(new ke(.061,.0072,8,24),c);wt.position.set(V*.104,0,0),ni.add(wt);const Nt=new j(new Ql(.056,20),Wr);Nt.position.set(V*.104,0,.001),ni.add(Nt);const Qt=new qe([new P(V*.165,.005,-.004),new P(V*.265,.004,-.14),new P(V*.305,-.025,-.34)]);ni.add(new j(new Ke(Qt,10,.0055,6,!1),c))});const E=new j(new ke(.044,.0065,6,12,Math.PI),c);E.position.set(0,-.008,.004),ni.add(E),Re.add(ni);const B=new j(new fe(.054,16,14),_s);B.position.set(0,.178,.312),B.scale.set(1.06,.9,1.04),Re.add(B);const $=new re;$.position.set(0,.07,.185);const Q=[new rt(.01,-.42),new rt(.11,-.36),new rt(.21,-.24),new rt(.275,-.09),new rt(.285,.04),new rt(.24,.12),new rt(.02,.14)],z=new j(new Xo(Q,24),h);z.scale.set(.98,1,.64),z.rotation.x=.12,$.add(z),[-1,1].forEach(V=>{const wt=new qe([new P(V*.27,.25,-.14),new P(V*.265,.12,-.04),new P(V*.21,-.02,.06)]);$.add(new j(new Ke(wt,10,.062,8,!1),h))}),Re.add($);const vt=new re;vt.position.set(0,.088,.368);const It=new he({color:"#b43440",roughness:.42}),Bt=new he({color:"#4c1018",roughness:.72}),zt=new he({color:"#e26a76",roughness:.48}),jt=new j(new ke(.064,.014,8,18,Math.PI),It);jt.rotation.z=Math.PI,vt.add(jt);const Wt=new re,Xt=new j(new fe(.062,16,12),Bt);Xt.scale.set(1.22,.96,.45),Wt.add(Xt);const pe=new j(new fe(.038,10,8),zt);pe.position.set(0,-.026,.018),pe.scale.set(1.12,.56,.62),Wt.add(pe);const _e=new j(new ke(.06,.013,8,16,Math.PI),It);_e.rotation.z=Math.PI,_e.position.set(0,-.008,.02),Wt.add(_e),Wt.position.set(0,-.018,.004),Wt.scale.set(.001,.001,.001),Wt.visible=!1,vt.add(Wt),Re.add(vt);const Fe=[];[-1,1].forEach(V=>{const wt=new re;wt.position.set(V*.015,.132,.342);const Nt=new qe([new P(0,.005,.008),new P(V*.085,.002,.004),new P(V*.168,-.026,-.022),new P(V*.215,.008,-.044)]),Qt=new Ke(Nt,16,.042,10,!1),ie=Qt.attributes.position;for(let ee=0;ee<ie.count;ee++){const de=Math.abs(ie.getX(ee))/.22,$e=1-Ve.clamp(de,0,1)*.52;ie.setY(ee,ie.getY(ee)*$e)}Qt.computeVertexNormals(),wt.add(new j(Qt,h)),Re.add(wt),Fe.push({side:V,pivot:wt})});let Ae=2.6,ue=0,Yt=9,Le=0,oe=0,Ce=0,Xe=0;const cn=new j(new ke(.305,.082,12,24),h);cn.rotation.x=Math.PI/2,cn.position.y=.445,Re.add(cn);const $i=new qe([new P(0,.485,0),new P(-.08,.8,-.04),new P(-.28,1,-.1),new P(-.46,.86,-.12)]);Re.add(new j(new Ke($i,18,.14,12,!1),a));const we=new j(new Hn(.295,.56,18),a);we.position.set(-.04,.725,-.02),we.rotation.z=.2,Re.add(we);const yn=new j(new fe(.115,14,12),h);yn.position.set(-.48,.82,-.12),Re.add(yn),_t.add(D(lt,{type:"santa",name:"圣诞老人",hoverLabel:"点击和圣诞老人打招呼"}));const hn=mt({scale:.98,name:"雪铃小鹿",id:"deer-left",isRudolph:!1,pawOffset:1.8});hn.position.set(-3.4,Oi(-3.4,5.2),5.2),hn.rotation.y=.62,n.add(hn);const tn=mt({scale:1,name:"星光驯鹿",id:"deer-right",isRudolph:!1,pawOffset:3.6});tn.position.set(10.4,Oi(10.4,2.6),2.6),tn.rotation.y=Math.PI+.45,n.add(tn);const un=2.8,hr=-1.2;[{x:.75,z:2.25,w:1,h:.9,d:1,box:"#f6f2e8",rib:"#d6a43e",glow:.14},{x:-.65,z:2.35,w:.82,h:.7,d:.82,box:"#c42b37",rib:"#f5d47a",glow:.1},{x:1.75,z:1.65,w:.88,h:.66,d:.8,box:"#d93848",rib:"#fff3d6",glow:.1},{x:-1.65,z:1.7,w:.74,h:.84,d:.74,box:"#f2e8d4",rib:"#be2633",glow:.12},{x:.12,z:2.85,w:.64,h:.54,d:.64,box:"#be2633",rib:"#f4cb67",glow:.1},{x:2.4,z:.55,w:.76,h:.6,d:.76,box:"#e8c474",rib:"#a8222c",glow:.12},{x:-2.25,z:.65,w:.7,h:.62,d:.7,box:"#c8323e",rib:"#f9f2e1",glow:.1},{x:1.4,z:-2,w:.84,h:.74,d:.84,box:"#f4efe3",rib:"#c8323e",glow:.12},{x:-1.3,z:-2.1,w:.8,h:.68,d:.8,box:"#b92632",rib:"#f4cb67",glow:.1},{x:.1,z:-2.5,w:.88,h:.78,d:.88,box:"#236e50",rib:"#f5d47a",glow:.08},{x:2.7,z:-1.1,w:.6,h:.5,d:.6,box:"#cf3642",rib:"#f7d881",glow:.1},{x:-2.55,z:-.95,w:.66,h:.56,d:.66,box:"#f6eedc",rib:"#be2633",glow:.12}].forEach((V,wt)=>{const Nt=H(V.w,V.h,V.d,V.box,V.rib,V.glow),Qt=V.x+un,ie=V.z+hr,ee=Oi(Qt,ie);Nt.position.set(Qt,ee,ie),Nt.rotation.y=wt*.78%(Math.PI*2),n.add(Nt);const de=Math.atan2(V.z,V.x);r.push({mesh:Nt,basePos:new P(Qt,ee,ie),galaxyOffset:new P(Math.cos(de)*(1.2+wt%3*.75),.55+wt%4*.48,Math.sin(de)*(1.2+wt%3*.75)),baseRotY:Nt.rotation.y,phase:wt*.9})});const fc=new ic,ta=new rt,Fn=new P,pc=["圣诞老人朝你挥手：“你的想念已经装进红雪橇啦！”","圣诞老人抖了抖礼物袋：“今晚第一份惊喜与好运送给你！”","圣诞老人笑着点点头：“祝你圣诞快乐，平安喜乐！”"];let mc=0;function sd(V,wt,Nt,Qt){const ie=Qt.getBoundingClientRect();ta.x=(V-ie.left)/ie.width*2-1,ta.y=-((wt-ie.top)/ie.height)*2+1,fc.setFromCamera(ta,Nt);const ee=fc.intersectObjects(o,!1);return ee.length>0&&ee[0].object.userData.interactive?{meta:ee[0].object.userData.interactive,point:ee[0].point.clone()}:null}function rd(V,wt){if(!V)return null;if(V.type==="santa"){Ot=2.8,lt.getWorldPosition(Fn),Fn.y+=1.65,F(Fn,40,["#ffe48f","#ff6470","#ffffff","#ffd166"]);const Nt=pc[mc%pc.length];return mc++,{sound:"santa",message:Nt}}return V.type==="reindeer"&&V.record?(V.record.actionTimer=2.4,V.record.group.getWorldPosition(Fn),Fn.y+=1.5,F(Fn,32,["#ff5e6c","#ffe48f","#ffffff","#94f2e8"]),{sound:"bells",message:V.record.isRudolph?"领头驯鹿鲁道夫欢快跃起踏雪，红鼻子闪耀起暖红光芒！":`${V.record.name}摇响了金色铃铛，开心地踏雪向你行礼！`}):V.type==="sleigh"?(Mt=2.4,s.forEach(Nt=>{Nt.actionTimer=Math.max(Nt.actionTimer,1.8)}),it.getWorldPosition(Fn),Fn.y+=1.3,F(Fn,38,["#ffe48f","#ff6b78","#7cf5e0","#ffffff"]),{sound:"bells",message:"红金雪橇轻轻摇晃，三只驯鹿齐声摇响圣诞铃铛！"}):(wt&&F(wt,20),null)}function od(){Ot=2.8,Mt=2.4,s.forEach(V=>{V.actionTimer=2.4}),lt.getWorldPosition(Fn),Fn.y+=1.7,F(Fn,42,["#ffe48f","#ff6470","#ffffff","#7cf5e0"])}let ea=0;function gc(V,wt,Nt,Qt){Nt&&(at-=wt*Qt);const ie=Ct+Math.cos(at)*Z,ee=bt+Math.sin(at)*Z,de=Oi(ie,ee);if(_t.position.set(ie,de,ee),_t.rotation.y=Math.PI/2-at,Nt&&(ea+=wt,ea>.16)){ea=0;const $e=_t.localToWorld(new P(-2.6,.25,(Math.random()-.5)*1.2));F($e,2,["#ffe8a3","#d9ecff","#fff8dc"])}}gc(0,0,!1,0);function ad(){_t.updateMatrixWorld(!0);const V=new P;return _t.getWorldPosition(V),{position:V,rotationY:_t.rotation.y}}function ld(V,wt,Nt,Qt={}){const ie=Qt.paradeActive!==!1,ee=typeof Qt.paradeSpeed=="number"?Qt.paradeSpeed:.32;gc(V,wt,ie,ee);for(const gt of s){let Gt=0;if(gt.actionTimer>0&&(gt.actionTimer=Math.max(0,gt.actionTimer-wt),Gt=Math.sin(gt.actionTimer/2.4*Math.PI)),gt.isRudolph&&ie){const ye=V*(5.2+ee*7.5),De=Math.abs(Math.sin(ye))*.14,fn=Gt*Math.abs(Math.sin(V*10.5))*.34;gt.bodyRig.position.y=De+fn,gt.bodyRig.rotation.z=Math.sin(ye)*.045+Gt*Math.sin(V*10.5)*.08;const kn=Math.sin(ye)*.44+Gt*Math.sin(V*13)*.35;gt.legPivots.fl.rotation.z=kn,gt.legPivots.br.rotation.z=kn*.85,gt.legPivots.fr.rotation.z=-kn,gt.legPivots.bl.rotation.z=-kn*.85,gt.headPivot.rotation.z=Math.sin(ye)*.09+Gt*Math.sin(V*12)*.18,gt.headPivot.rotation.y=Math.sin(V*1.1)*.16}else{const ye=(V+gt.pawOffset)%5.5,De=ye<1.5?Math.sin(ye/1.5*Math.PI):0,fn=Math.sin(V*2.4+gt.phase)*.032,kn=Gt*Math.abs(Math.sin(V*10.5))*.36;gt.bodyRig.position.y=fn+kn,gt.bodyRig.rotation.z=De*.055+Gt*Math.sin(V*10.5)*.1;const cd=Math.sin(V*1.45+gt.phase)*.14-De*.16,hd=Math.sin(V*.85+gt.phase*1.3)*.24;gt.headPivot.rotation.z=cd+Gt*Math.sin(V*12)*.2,gt.headPivot.rotation.y=hd+Gt*Math.sin(V*6)*.26;const ud=De*Math.sin(V*9)*.42,Zr=Gt*Math.sin(V*13)*.54;gt.legPivots.fl.rotation.z=ud+Zr,gt.legPivots.fr.rotation.z=-Zr*.88,gt.legPivots.bl.rotation.z=-Zr*.58,gt.legPivots.br.rotation.z=Zr*.58}gt.tailPivot.rotation.y=Math.sin(V*(4.2+Gt*14)+gt.phase)*(.24+Gt*.48);for(const ye of gt.earPivots)ye.pivot.rotation.x=Math.sin(V*(3.2+Gt*14)+gt.phase)*(.1+Gt*.28)*ye.side;if(gt.deerEyelids){const ye=(V+gt.phase*1.3)%4.3,De=ye<.18?Math.sin(ye/.18*Math.PI):0;for(const fn of gt.deerEyelids)fn.mesh.rotation.x=fn.side*(-.68+De*.74)}const Pe=gt.isRudolph?.95+Math.sin(V*3.2)*.2:.48;gt.noseMat.emissiveIntensity=Pe+Gt*1.1,gt.noseLight&&(gt.noseLight.intensity=(gt.isRudolph?.65:.2)+Gt*1)}const de=V%5.2,$e=de<1.8?Math.sin(de/1.8*Math.PI):0;if(Ot>0){Ot=Math.max(0,Ot-wt);const gt=Math.sin(Ot/2.8*Math.PI);xt.position.y=Math.abs(Math.sin(V*9.5))*.2*gt,xt.rotation.z=Math.sin(V*7)*.06*gt,Re.rotation.x=Math.sin(V*9)*.12*gt,Re.rotation.y=Math.sin(V*5)*.2*gt,$t.rotation.z=gt*(2.25+Math.sin(V*14)*.38),$t.rotation.x=-gt*.2,ut.rotation.z=-gt*.28}else xt.position.y=Math.abs(Math.sin(V*2.2))*.045,xt.rotation.z=Math.sin(V*1.2)*.035,Re.rotation.x=Math.sin(V*1.6)*.07,Re.rotation.y=Math.sin(V*.9)*.2,$t.rotation.z=$e*(1.85+Math.sin(V*10.5)*.3),$t.rotation.x=-$e*.16,ut.rotation.z=Math.sin(V*1.2)*.05;const je=Qt.santaExpression||"auto";Ae-=wt,Ae<=0&&(ue=1,Ae=2.9+(Math.sin(V*3.7)*.5+.5)*2.1),ue>0&&(ue=Math.max(0,ue-wt*5.6));const dn=Math.sin(ue*Math.PI);je==="auto"?(Yt-=wt,Yt<=0&&Ot<=0&&Nt<.25&&(Le=1,Yt=9.5+(Math.cos(V*1.9)*.5+.5)*4.5),Le>0&&(Le=Math.max(0,Le-wt*1.1))):Le=0;const ui=Ot>0?Math.sin(Ot/2.8*Math.PI):0,Cn=je==="auto"?Ve.smoothstep(Nt,.22,.72):0,Pn=je==="laugh"?1:je==="auto"?Math.max(ui,$e*.42):0,Oe=je==="wonder"?1:Cn,On=je==="wink"?1:je==="auto"?Math.sin(Le*Math.PI):0,Bn=1-Math.exp(-8.5*wt);oe+=(Pn-oe)*Bn,Ce+=(Oe-Ce)*Bn,Xe+=(On-Xe)*Bn;const on=(.55+.45*Math.sin(V*13.5))*oe,ii=Math.sin(V*1.1)*.14*(1-Ce*.6),$r=-Ce*.24+Math.sin(V*.7)*.05;for(const gt of Yr){gt.pupilRig.rotation.y=ii,gt.pupilRig.rotation.x=$r;const Gt=gt.side>0,Pe=Gt?Xe*.96:0,ye=Ce*.34,De=Math.max(dn,Pe);gt.lidTopPivot.rotation.x=-.82-ye+De*1.02+oe*.12;const fn=oe*.46+(Gt?Xe*.36:Xe*.12)+.08;gt.lidBotPivot.rotation.x=.74-fn+Ce*.18}for(const gt of qr){const Gt=gt.side<0?Xe*.036:-Xe*.018,Pe=Ce*.044,ye=on*.022;gt.pivot.position.y=gt.baseY+Gt+Pe+ye,gt.pivot.rotation.z=gt.side*(-.08+oe*.14-Ce*.18+(gt.side<0?Xe*.22:-Xe*.14))}_s.emissiveIntensity=.08+oe*.22+Xe*.08;for(const gt of Xr)gt.mesh.position.y=gt.baseY+oe*.018+on*.008;ni.position.y=.24-on*.012+Ce*.008,ni.rotation.z=Math.sin(V*6.5)*.03*oe;const jr=Math.max(on*.95,Ce*.85);if(jr>.08){Wt.visible=!0,jt.visible=!1;const gt=Ce>oe?.74:.92+on*.22,Gt=Math.max(.18,jr*(Ce>oe?1.05:.95));Wt.scale.set(gt,Gt,1)}else Wt.visible=!1,jt.visible=!0,jt.scale.set(1+Xe*.14,1+Xe*.1,1),jt.rotation.z=Math.PI+Xe*.18;for(const gt of Fe)gt.pivot.rotation.z=gt.side*(on*.16+Xe*.06-Ce*.08),gt.pivot.position.y=.132+on*.012;if($.rotation.x=on*.08+Ce*.05,$.position.y=.07-on*.012,Mt>0){Mt=Math.max(0,Mt-wt);const gt=Math.sin(Mt/2.4*Math.PI);it.rotation.z=Math.sin(V*9.5)*.065*gt,kt.forEach((Gt,Pe)=>{Gt.mesh.position.y=Gt.baseY+Math.abs(Math.sin(V*10+Pe))*.2*gt}),dt.intensity=1.45+gt*1.4}else it.rotation.z=Math.sin(V*1.4)*.008,dt.intensity=1.4+Math.sin(V*5.8)*.14;let ur=!1;for(let gt=0;gt<L;gt++)x[gt]>0&&(x[gt]-=wt,_[gt].y-=4.2*wt,S[gt*3]+=_[gt].x*wt,S[gt*3+1]+=_[gt].y*wt,S[gt*3+2]+=_[gt].z*wt,x[gt]<=0&&(S[gt*3+1]=-999),ur=!0);ur&&(I.attributes.position.needsUpdate=!0);const Yn=Ve.smoothstep(Nt,.08,.95);r.forEach(gt=>{const Gt=Math.sin(V*1.4+gt.phase)*.18*Yn;gt.mesh.position.set(gt.basePos.x+gt.galaxyOffset.x*Yn,gt.basePos.y+gt.galaxyOffset.y*Yn+Gt,gt.basePos.z+gt.galaxyOffset.z*Yn),gt.mesh.rotation.x=Math.sin(V*.9+gt.phase)*.12*Yn,gt.mesh.rotation.y=gt.baseRotY+V*.22*Yn})}return{group:n,pickInteractiveAt:sd,triggerInteraction:rd,celebrateAll:od,emitSparkles:F,getCaravanWorldState:ad,update:ld}}const _i=.55,si=8.95,Us=3.55,yr=14e3,To=1e4;function Xv(i,t,{isMobile:e=!1}={}){const n=new re;n.position.set(2.8,0,-1.2),i.add(n);const s=new Hi("#f2b45e",2.4,14,1.7);s.position.set(0,1.8,1.2),n.add(s);let r=0,o=0,a=1;const l=new j(new _n(.32,.52,1.55,14),new he({color:"#452817",roughness:.94}));l.position.y=.65,l.castShadow=!0,n.add(l);const c=new Hi("#f5c06b",2.2,16,1.6);c.position.set(0,4.4,.9),n.add(c);const h=new Hi("#fae098",1.3,12,1.7);h.position.set(0,_i+si+.4,.3),n.add(h);const u=e?540:960,d=new In(1.45,1.85,2,3),f=d.attributes.position;for(let k=0;k<f.count;k++){const ct=f.getX(k),Et=f.getY(k),Lt=Math.max(0,Et+.925),Ht=-.26*Math.pow(Lt/1.85,1.8)-.08*(ct*ct);f.setY(k,Lt),f.setZ(k,Ht)}d.rotateX(Math.PI*.48),d.computeVertexNormals();const g=new he({map:t.pineBough,alphaTest:.34,side:Jn,roughness:.84,metalness:.04,transparent:!0,opacity:1}),v=new Vo(d,g,u);v.castShadow=!0,v.receiveShadow=!0;const m=[],p=new Qe,A=new qt;for(let k=0;k<u;k++){const ct=Math.pow(k/u,.82),Et=_i+.16+ct*(si-.2),Lt=Us*(1-ct*.93),Ht=k*2.3999632297,N=k%3===0?.38:k%3===1?.64:.84,ft=Lt*N,q=Math.cos(Ht)*ft,nt=Math.sin(Ht)*ft,ut=(.48+(1-ct)*.96)*(.85+k*19%10*.035),yt=.54+(1-ct)*.84,Tt=.14+ct*.28+(k%5-2)*.06,Zt=(k%7-3)*.11;m.push({x:q,y:Et,z:nt,angle:Ht,scaleXZ:ut,scaleY:yt,pitch:Tt,roll:Zt,t:ct}),p.position.set(q,Et,nt),p.rotation.set(Tt,-Ht+Math.PI/2,Zt),p.scale.set(ut,yt,ut),p.updateMatrix(),v.setMatrixAt(k,p.matrix);const ne=N>.7?.96:N>.5?.78:.56;A.setRGB(.88*ne,1*ne,.9*ne),v.setColorAt(k,A)}v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),n.add(v);const w=new he({color:"#0e2b18",roughness:.94,transparent:!0,opacity:.95}),y=new j(new Hn(Us*.58,si*.92,16),w);y.position.y=_i+si*.46,n.add(y);const D=240,L=new fe(.052,8,8),S=new he({color:"#ffeeba",emissive:"#e8b34c",emissiveIntensity:1.15,roughness:.2}),T=new Vo(L,S,D),x=[];for(let k=0;k<D;k++){const ct=Math.pow((k+.5)/D,.85),Et=_i+.25+ct*(si-.35),Lt=k*2.39996*1.37,Ht=Us*(1-ct*.93)*(.88+k%4*.055),N=Math.cos(Lt)*Ht,ft=Math.sin(Lt)*Ht;x.push({x:N,y:Et,z:ft,phase:k*.77}),p.position.set(N,Et,ft),p.rotation.set(0,0,0),p.scale.setScalar(1),p.updateMatrix(),T.setMatrixAt(k,p.matrix)}T.instanceMatrix.needsUpdate=!0,n.add(T);const _=new Float32Array(yr*3),b=new Float32Array(yr*3),I=new Float32Array(yr*3);for(let k=0;k<yr;k++){const ct=Math.pow(Math.random(),.78),Et=_i+ct*si,Lt=Us*(1-ct*.95),Ht=Math.random()<.72?.78+Math.random()*.26:Math.sqrt(Math.random())*.85,N=Lt*Ht,ft=Math.random()*Math.PI*2;_[k*3]=Math.cos(ft)*N,_[k*3+1]=Et,_[k*3+2]=Math.sin(ft)*N;const q=4,nt=k%q,ut=Math.pow(Math.random(),.62)*14.5+.9,yt=nt/q*Math.PI*2+ut*.44,Tt=(Math.random()-.5)*(1.4+ut*.26),Zt=yt+Tt*.34,ne=(Math.random()-.5)*(2.6+1/(1+ut*.14)*3.8);b[k*3]=Math.cos(Zt)*ut+(Math.random()-.5)*1.4,b[k*3+1]=ne,b[k*3+2]=Math.sin(Zt)*ut+(Math.random()-.5)*1.4,I[k*3]=Math.random()*Math.PI*2,I[k*3+1]=.46+Math.pow(Math.random(),2.1)*1.85,I[k*3+2]=Math.random()}const U=new Ue;U.setAttribute("position",new He(_,3)),U.setAttribute("aGalaxyPos",new He(b,3)),U.setAttribute("aSeed",new He(I,3)),U.setDrawRange(0,8e3);const F={uTime:{value:0},uMorph:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uSpread:{value:1},uFlatten:{value:1},uOrbitTilt:{value:Ve.degToRad(24)},uLateralTilt:{value:Ve.degToRad(23)},uThickness:{value:1},uDepthTravel:{value:1},uBrightness:{value:1},uLitForeground:{value:1},uFusionGlow:{value:1.4},uFallTurns:{value:1.2},uSpinTurns:{value:2.2},uHueShift:{value:1},uStarIntensity:{value:1.4}},W=new nn({transparent:!0,depthWrite:!1,blending:Bi,uniforms:F,vertexShader:`
      attribute vec3 aGalaxyPos;
      attribute vec3 aSeed;

      uniform float uTime;
      uniform float uMorph;
      uniform float uPixelRatio;
      uniform float uSpread;
      uniform float uFlatten;
      uniform float uOrbitTilt;
      uniform float uLateralTilt;
      uniform float uThickness;
      uniform float uDepthTravel;
      uniform float uBrightness;
      uniform float uLitForeground;
      uniform float uFusionGlow;
      uniform float uFallTurns;
      uniform float uSpinTurns;
      uniform float uHueShift;
      uniform float uStarIntensity;

      varying vec3 vColor;
      varying float vAlpha;
      varying float vSpark;

      mat2 rot2(float a) {
        float s = sin(a);
        float c = cos(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        float delay = fract(aSeed.x * 1.37) * 0.22;
        float m = smoothstep(delay, 1.0 - (0.22 - delay), uMorph);
        float ease = m * m * (3.0 - 2.0 * m);
        float midPeak = sin(ease * 3.14159265);

        vec3 g = aGalaxyPos;
        g.xz *= uSpread;
        g.y *= uThickness / max(0.35, uFlatten);
        g.z *= uDepthTravel;

        float galaxySpin = uTime * (0.09 + 0.04 * aSeed.y * 0.35);
        g.xz = rot2(galaxySpin) * g.xz;
        g.yz = rot2(uOrbitTilt) * g.yz;
        g.xy = rot2(uLateralTilt) * g.xy;
        g.y += 5.2;

        vec3 pos = mix(position, g, ease);
        float swirlAngle = midPeak * (uFallTurns * 2.2 + uSpinTurns * 1.1) * (0.45 + 0.55 * aSeed.z);
        pos.xz = rot2(swirlAngle) * pos.xz;
        pos.y += midPeak * sin(aSeed.x + uTime * 2.0) * 0.75;

        pos.x += sin(uTime * 1.2 + aSeed.x) * 0.025 * (1.0 - ease);
        pos.z += cos(uTime * 1.1 + aSeed.x) * 0.025 * (1.0 - ease);

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float dist = max(1.0, -mvPosition.z);
        float twinkle = 0.65 + 0.35 * sin(uTime * (2.2 + aSeed.y * 1.8) + aSeed.x * 5.0);
        float sizeScale = mix(0.74, 1.28, ease) * (1.0 + midPeak * 0.35 * uFusionGlow * 0.5);
        gl_PointSize = clamp((aSeed.y * 68.0 * sizeScale * twinkle * uPixelRatio) / dist, 1.2, 26.0);

        vec3 warmGold = vec3(1.0, 0.87, 0.52);
        vec3 champagne = vec3(1.0, 0.96, 0.84);
        vec3 iceStar = vec3(0.76, 0.91, 1.0);
        vec3 pineGlow = vec3(0.45, 0.88, 0.56);

        vec3 treeCol = aSeed.z < 0.52 ? warmGold : (aSeed.z < 0.82 ? champagne : pineGlow);
        vec3 galaxyCol = aSeed.z < 0.58 ? champagne : (aSeed.z < 0.86 ? warmGold : iceStar);

        float coolMix = clamp((uHueShift - 1.0) * 0.65, -0.5, 0.65);
        galaxyCol = mix(galaxyCol, coolMix > 0.0 ? iceStar : vec3(1.0, 0.72, 0.42), abs(coolMix));

        vec3 baseCol = mix(treeCol, galaxyCol, ease);
        float flare = 1.0 + midPeak * 0.32 * uFusionGlow;
        float fgBoost = mix(0.68, 0.92, uLitForeground);

        vColor = baseCol * flare * uBrightness * fgBoost * (0.58 + 0.24 * uStarIntensity);
        vAlpha = (0.42 + 0.38 * twinkle) * mix(0.55, 0.72, ease);
        vSpark = aSeed.y;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      varying float vSpark;

      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;

        float core = exp(-d * d * 28.0);
        float halo = pow(max(0.0, 1.0 - d * 2.0), 2.3) * 0.52;
        float crossSpike = 0.0;
        if (vSpark > 1.1) {
          float sx = exp(-abs(uv.y) * 32.0) * exp(-abs(uv.x) * 6.5);
          float sy = exp(-abs(uv.x) * 32.0) * exp(-abs(uv.y) * 6.5);
          crossSpike = (sx + sy) * 0.52;
        }
        float intensity = core + halo + crossSpike;
        gl_FragColor = vec4(vColor * intensity, clamp(intensity * vAlpha, 0.0, 1.0));
      }
    `}),H=new Ws(U,W);H.frustumCulled=!1,n.add(H);const X=new Float32Array(To*3),G=new Float32Array(To*3);for(let k=0;k<To;k++){const ct=10+Math.pow(Math.random(),.72)*44,Et=Math.random()*Math.PI*2,Lt=(Math.random()-.5)*24+9.5;X[k*3]=Math.cos(Et)*ct,X[k*3+1]=Math.max(.6,Lt),X[k*3+2]=Math.sin(Et)*ct,G[k*3]=Math.random()*Math.PI*2,G[k*3+1]=.45+Math.pow(Math.random(),2.2)*1.45,G[k*3+2]=Math.random()}const et=new Ue;et.setAttribute("position",new He(X,3)),et.setAttribute("aSeed",new He(G,3)),et.setDrawRange(0,5e3);const ht={uTime:{value:0},uMorph:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uStarIntensity:{value:1.4},uBrightness:{value:1}},mt=new nn({transparent:!0,depthWrite:!1,blending:Bi,uniforms:ht,vertexShader:`
      attribute vec3 aSeed;
      uniform float uTime;
      uniform float uMorph;
      uniform float uPixelRatio;
      uniform float uStarIntensity;
      uniform float uBrightness;
      varying float vAlpha;
      varying vec3 vColor;

      void main() {
        vec3 p = position;
        float angle = uTime * 0.025;
        float s = sin(angle);
        float c = cos(angle);
        p.xz = mat2(c, -s, s, c) * p.xz;

        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float dist = max(1.0, -mvPosition.z);

        float tw = 0.5 + 0.5 * sin(uTime * (1.4 + aSeed.y * 1.5) + aSeed.x * 6.0);
        gl_PointSize = clamp((aSeed.y * 58.0 * uPixelRatio) / dist, 1.0, 14.0);

        vColor = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.89, 0.72), aSeed.z);
        vAlpha = tw * (0.2 + 0.42 * uMorph) * clamp(uStarIntensity * 0.55, 0.12, 0.95) * uBrightness;
      }
    `,fragmentShader:`
      varying float vAlpha;
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float g = pow(max(0.0, 1.0 - d * 2.0), 2.1);
        gl_FragColor = vec4(vColor, g * vAlpha);
      }
    `}),Ct=new Ws(et,mt);Ct.frustumCulled=!1,n.add(Ct);const bt=new re;n.add(bt);const Z=[],at=7.5,_t=300;for(let k=0;k<=_t;k++){const ct=k/_t,Et=ct*at*Math.PI*2,Lt=(Us+.36)*(1-ct*.965),Ht=_i+.08+ct*(si+.05);Z.push(new P(Math.cos(Et)*Lt,Ht,Math.sin(Et)*Lt))}const it=new qe(Z),Mt=new he({color:"#ffe9a8",emissive:"#e0a944",emissiveIntensity:1.05,roughness:.2,metalness:.45,transparent:!0,opacity:.82});bt.add(new j(new Ke(it,280,.017,6,!1),Mt));const Vt=240,Ft=new Float32Array(Vt*3),Kt=new Float32Array(Vt);for(let k=0;k<Vt;k++)Kt[k]=k/Vt;const ot=360,st=new Float32Array(ot*3),R=new P;for(let k=0;k<ot;k++)it.getPointAt(k/ot,R),st[k*3]=R.x,st[k*3+1]=R.y,st[k*3+2]=R.z;const Dt=new Ue;Dt.setAttribute("position",new He(Ft,3));const pt=new jo({color:"#fff5c8",map:t?.smokePuff||null,size:.28,transparent:!0,opacity:.92,blending:Bi,depthWrite:!1});bt.add(new Ws(Dt,pt));function Pt(){const k=new cs,ct=.72,Et=.3;for(let Ht=0;Ht<10;Ht++){const N=Ht%2===0?ct:Et,ft=Ht*Math.PI/5+Math.PI/2,q=Math.cos(ft)*N,nt=Math.sin(ft)*N;Ht===0?k.moveTo(q,nt):k.lineTo(q,nt)}k.closePath();const Lt=new tr(k,{depth:.16,bevelEnabled:!0,bevelThickness:.08,bevelSize:.06,bevelSegments:3});return Lt.center(),new j(Lt,new he({color:"#ffecaa",emissive:"#e6b144",emissiveIntensity:1.15,roughness:.22,metalness:.62}))}const dt=Pt();dt.position.set(0,_i+si+.42,0),dt.userData.interactiveStar=!0,n.add(dt);let kt=0;const tt=[],C=new fe(.21,20,16),M=new _n(.055,.065,.08,10),O=new ln({color:"#cc1b2c",emissive:"#3d0409",emissiveIntensity:.32,roughness:.12,metalness:.55,clearcoat:1,clearcoatRoughness:.06}),J=new ln({color:"#f5c75c",emissive:"#6e4506",emissiveIntensity:.35,roughness:.14,metalness:.9,clearcoat:.9,clearcoatRoughness:.08}),K=new he({color:"#e5bc5b",metalness:.9,roughness:.25}),Y=new ln({color:"#cf2433",emissive:"#3d060c",emissiveIntensity:.25,roughness:.36,metalness:.18,sheen:.7,sheenColor:new qt("#ff8894")});function Rt(k){const ct=new re,Et=new j(C,k?O:J);ct.add(Et);const Lt=new j(M,K);return Lt.position.y=.21,ct.add(Lt),ct}function St(){const k=new re,ct=new ke(.15,.044,10,18),Et=new j(ct,Y);Et.position.set(-.13,.04,0),Et.rotation.set(.2,.3,.35),k.add(Et);const Lt=new j(ct,Y);Lt.position.set(.13,.04,0),Lt.rotation.set(.2,-.3,-.35),k.add(Lt),k.add(new j(new fe(.065,10,10),Y));const Ht=new ze(.068,.26,.02),N=new j(Ht,Y);N.position.set(-.075,-.15,0),N.rotation.z=.24,k.add(N);const ft=new j(Ht,Y);return ft.position.set(.075,-.15,0),ft.rotation.z=-.24,k.add(ft),k}const At=66;for(let k=0;k<At;k++){const ct=k%4===0,Et=ct?St():Rt(k%2===0),Lt=.06+k/At*.86,Ht=k*2.3999632,N=Us*(1-Lt*.91)+.22,ft=new P(Math.cos(Ht)*N,_i+Lt*si,Math.sin(Ht)*N),q=4.6+k%7*1.45,nt=Ht*1.4,ut=new P(Math.cos(nt)*q,1.6+Lt*8.4+Math.sin(k*1.7)*1.3,Math.sin(nt)*q),yt=ct?1.12:.72+k%4*.18;Et.scale.setScalar(yt),Et.position.copy(ft),ct&&Et.lookAt(ft.x*2,ft.y,ft.z*2),n.add(Et),tt.push({mesh:Et,treePos:ft,galaxyPos:ut,angle:Ht,baseScale:yt,isBow:ct,phase:k*.63})}function Jt(k){o=k.mode==="galaxy"?1:0,U.setDrawRange(0,Math.min(yr,Math.max(500,Math.floor(k.treeDensity)))),et.setDrawRange(0,Math.min(To,Math.max(0,Math.floor(k.bgDensity)))),F.uSpread.value=k.spread,F.uFlatten.value=k.flatten,F.uOrbitTilt.value=Ve.degToRad(k.orbitTilt),F.uLateralTilt.value=Ve.degToRad(k.lateralTilt),F.uThickness.value=k.thickness,F.uDepthTravel.value=k.depthTravel,F.uBrightness.value=k.galaxyBrightness,F.uLitForeground.value=k.litForeground?1:0,F.uFusionGlow.value=k.fusionGlow,F.uFallTurns.value=k.fallTurns,F.uSpinTurns.value=k.spinTurns,F.uHueShift.value=k.hueShift,F.uStarIntensity.value=k.starIntensity,ht.uStarIntensity.value=k.starIntensity,ht.uBrightness.value=k.galaxyBrightness,bt.scale.y=k.ribbonHeight,dt.position.y=_i+si*k.ribbonHeight+.42,h.position.y=dt.position.y}let lt=-1,xt=0;function Ot(k,ct,Et){xt++;const Lt=Math.max(.45,Et.morphDuration||1.65),Ht=ct/Lt;if(r<o){a=1;const Tt=r<.2?1.45:1;r=Math.min(o,r+Ht*Tt)}else if(r>o){a=-1;const Tt=r>.8?1.45:1;r=Math.max(o,r-Ht*Tt)}F.uTime.value=k,F.uMorph.value=r,ht.uTime.value=k,ht.uMorph.value=r;const N=1-Ve.smoothstep(r,.04,.56);if(v.visible=N>.01,T.visible=N>.02,y.visible=N>.01,l.visible=N>.02,v.visible&&Math.abs(N-lt)>2e-4){lt=N,g.opacity=N,w.opacity=N*.95;const Tt=(1-N)*1.4*a;for(let Zt=0;Zt<u;Zt++){const ne=m[Zt],$t=Math.max(.001,N),Ne=1+(1-N)*.55,We=ne.angle+Tt,Wn=Math.hypot(ne.x,ne.z)*Ne;p.position.set(Math.cos(We)*Wn,ne.y+(1-N)*.45,Math.sin(We)*Wn),p.rotation.set(ne.pitch,-We+Math.PI/2,ne.roll),p.scale.set(ne.scaleXZ*$t,ne.scaleY*$t,ne.scaleXZ*$t),p.updateMatrix(),v.setMatrixAt(Zt,p.matrix)}v.instanceMatrix.needsUpdate=!0}if(T.visible&&(!e||xt%3===1||Math.abs(N-lt)>.001)){for(let Tt=0;Tt<D;Tt++){const Zt=x[Tt],ne=(.55+.55*Math.sin(k*3.1+Zt.phase))*N;p.position.set(Zt.x,Zt.y,Zt.z),p.rotation.set(0,0,0),p.scale.setScalar(Math.max(.001,ne)),p.updateMatrix(),T.setMatrixAt(Tt,p.matrix)}T.instanceMatrix.needsUpdate=!0}if(bt.rotation.y=k*(.16+r*.14),!e||xt%2===1){const Tt=Dt.attributes.position;for(let Zt=0;Zt<Vt;Zt++){const ne=(Kt[Zt]+k*.045)%1,$t=Math.floor(ne*ot)%ot*3;Tt.setXYZ(Zt,st[$t],st[$t+1],st[$t+2])}Tt.needsUpdate=!0}Mt.emissiveIntensity=.95+Math.sin(k*2.4)*.18+(Et.litForeground?.16:0),kt=Math.max(0,kt-ct);const ft=kt>0?Math.sin(kt/1.8*Math.PI):0;dt.rotation.y=k*(.65+ft*3.8),dt.scale.setScalar(1+Math.sin(k*3)*.05+ft*.3),dt.material.emissiveIntensity=1.15+ft*.95,c.intensity=(Et.litForeground?2.2:1.3)+ft*1.4+Math.sin(k*2.2)*.22;const q=r*r*(3-2*r),nt=k*.16*q,ut=Math.cos(nt),yt=Math.sin(nt);for(const Tt of tt){const Zt=Tt.galaxyPos.x*Et.spread,ne=Tt.galaxyPos.z*Et.spread*Et.depthTravel,$t=Zt*ut-ne*yt,Ne=Zt*yt+ne*ut,We=Tt.galaxyPos.y+Math.sin(k*1.25+Tt.phase)*.32;Tt.mesh.position.set(Ve.lerp(Tt.treePos.x,$t,q),Ve.lerp(Tt.treePos.y,We,q),Ve.lerp(Tt.treePos.z,Ne,q)),q>.01&&(Tt.mesh.rotation.y=Tt.angle+k*.55*q)}}return{root:n,crownStar:dt,triggerStarWish:()=>{kt=1.8},applyState:Jt,update:Ot,getMorphProgress:()=>r,setPixelRatio:k=>{F.uPixelRatio.value=k,ht.uPixelRatio.value=k}}}const Yv=.55,qv=8.95,$v=3.55,jv="winter-reverie-photos-v1",Xi="photos",lc="saved-gallery";function cc(){return new Promise((i,t)=>{if(!window.indexedDB)return t(new Error("No IndexedDB"));const e=indexedDB.open(jv,1);e.onupgradeneeded=()=>{e.result.objectStoreNames.contains(Xi)||e.result.createObjectStore(Xi)},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)})}async function Zv(i){try{const t=await cc();await new Promise((e,n)=>{const s=t.transaction(Xi,"readwrite");s.objectStore(Xi).put(i,lc),s.oncomplete=e,s.onerror=()=>n(s.error)}),t.close()}catch{}}async function Kv(){try{const i=await cc(),t=await new Promise((e,n)=>{const r=i.transaction(Xi,"readonly").objectStore(Xi).get(lc);r.onsuccess=()=>e(r.result||null),r.onerror=()=>n(r.error)});return i.close(),Array.isArray(t)&&t.length>0?t:null}catch{return null}}async function Jv(){try{const i=await cc();await new Promise((t,e)=>{const n=i.transaction(Xi,"readwrite");n.objectStore(Xi).delete(lc),n.oncomplete=t,n.onerror=()=>e(n.error)}),i.close()}catch{}}function Qv(i,t){const n=document.createElement("canvas");n.width=768,n.height=768;const s=n.getContext("2d");if(s.scale(768/512,768/512),i===0){const o=s.createLinearGradient(0,0,0,512);o.addColorStop(0,"#5a616e"),o.addColorStop(1,"#313844"),s.fillStyle=o,s.fillRect(0,0,512,512),s.fillStyle="#e7e9ed",s.beginPath(),s.ellipse(256,390,170,145,0,0,Math.PI*2),s.fill(),s.fillStyle="#d4d8df",s.beginPath(),s.moveTo(130,210),s.lineTo(155,115),s.lineTo(222,175),s.closePath(),s.fill(),s.beginPath(),s.moveTo(382,210),s.lineTo(357,115),s.lineTo(290,175),s.closePath(),s.fill(),s.fillStyle="#d8b4b8",s.beginPath(),s.moveTo(148,194),s.lineTo(162,136),s.lineTo(204,176),s.closePath(),s.fill(),s.beginPath(),s.moveTo(364,194),s.lineTo(350,136),s.lineTo(308,176),s.closePath(),s.fill();const a=s.createRadialGradient(240,235,20,256,265,165);a.addColorStop(0,"#ffffff"),a.addColorStop(.75,"#e2e5ea"),a.addColorStop(1,"#b8bec9"),s.fillStyle=a,s.beginPath(),s.ellipse(256,268,148,126,0,0,Math.PI*2),s.fill(),[206,306].forEach(l=>{s.fillStyle="#24292e",s.beginPath(),s.ellipse(l,240,22,24,0,0,Math.PI*2),s.fill(),s.fillStyle="#ffffff",s.beginPath(),s.arc(l-7,231,7,0,Math.PI*2),s.arc(l+6,247,3.5,0,Math.PI*2),s.fill()}),s.fillStyle="#3b3335",s.beginPath(),s.moveTo(246,268),s.lineTo(266,268),s.lineTo(256,279),s.closePath(),s.fill(),s.strokeStyle="#5c585c",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.arc(243,286,13,.1,Math.PI-.15),s.stroke(),s.beginPath(),s.arc(269,286,13,.15,Math.PI-.1),s.stroke(),s.strokeStyle="rgba(255,255,255,0.85)",s.lineWidth=2.5,[-1,1].forEach(l=>{for(let c=-1;c<=1;c++)s.beginPath(),s.moveTo(256+l*62,278+c*10),s.lineTo(256+l*136,272+c*18),s.stroke()}),s.strokeStyle="#ffe58f",s.lineWidth=3,s.beginPath(),s.moveTo(256,0),s.lineTo(256,142),s.stroke(),s.fillStyle="#ffd666",s.beginPath(),s.arc(256,152,18,0,Math.PI*2),s.fill()}else if(i===1){const o=s.createLinearGradient(0,0,0,512);o.addColorStop(0,"#07172b"),o.addColorStop(.55,"#123e54"),o.addColorStop(1,"#1e4a66"),s.fillStyle=o,s.fillRect(0,0,512,512);const a=s.createLinearGradient(40,60,460,240);a.addColorStop(0,"rgba(64,255,196,0.0)"),a.addColorStop(.5,"rgba(64,255,196,0.55)"),a.addColorStop(1,"rgba(120,180,255,0.0)"),s.fillStyle=a,s.beginPath(),s.moveTo(0,180),s.bezierCurveTo(150,70,320,230,512,95),s.lineTo(512,240),s.bezierCurveTo(320,310,160,180,0,280),s.closePath(),s.fill(),s.fillStyle="#e6f0fb",s.beginPath(),s.moveTo(0,360),s.quadraticCurveTo(250,300,512,370),s.lineTo(512,512),s.lineTo(0,512),s.closePath(),s.fill(),s.fillStyle="#5c3422",s.fillRect(190,286,132,86),s.fillStyle="#ffcf70",s.fillRect(212,310,34,34),s.fillRect(266,310,34,34),s.fillStyle="#f8fbff",s.beginPath(),s.moveTo(166,290),s.lineTo(256,214),s.lineTo(346,290),s.closePath(),s.fill()}else if(i===2){const o=s.createLinearGradient(0,0,0,512);o.addColorStop(0,"#0a122e"),o.addColorStop(1,"#263f73"),s.fillStyle=o,s.fillRect(0,0,512,512),s.fillStyle="#ffebb0",s.beginPath(),s.arc(330,150,56,0,Math.PI*2),s.fill(),s.fillStyle="#13214a",s.beginPath(),s.arc(352,136,50,0,Math.PI*2),s.fill(),s.fillStyle="#0e2230";for(let a=0;a<9;a++){const l=35+a*56,c=110+a%3*48;s.beginPath(),s.moveTo(l,450-c),s.lineTo(l-42,460),s.lineTo(l+42,460),s.closePath(),s.fill()}s.fillStyle="#edf4ff",s.fillRect(0,440,512,72)}else if(i===3){const o=s.createRadialGradient(256,230,30,256,256,320);o.addColorStop(0,"#6e3425"),o.addColorStop(1,"#241114"),s.fillStyle=o,s.fillRect(0,0,512,512),s.fillStyle="#c43138",s.beginPath(),s.roundRect(156,224,192,174,24),s.fill(),s.strokeStyle="#c43138",s.lineWidth=22,s.beginPath(),s.arc(356,304,42,-Math.PI/2,Math.PI/2),s.stroke(),s.fillStyle="#fff9f0",s.beginPath(),s.ellipse(252,224,92,34,0,0,Math.PI*2),s.fill(),s.beginPath(),s.arc(218,206,24,0,Math.PI*2),s.arc(262,198,28,0,Math.PI*2),s.arc(298,210,20,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(255, 244, 224, 0.55)",s.lineWidth=7,s.lineCap="round",[210,256,300].forEach((a,l)=>{s.beginPath(),s.moveTo(a,165),s.bezierCurveTo(a-20,125,a+22,95,a-6+l*4,58),s.stroke()})}else if(i===4){const o=s.createLinearGradient(0,0,0,512);o.addColorStop(0,"#13263e"),o.addColorStop(1,"#091424"),s.fillStyle=o,s.fillRect(0,0,512,512),s.strokeStyle="#246945",s.lineWidth=44,s.beginPath(),s.arc(256,256,124,0,Math.PI*2),s.stroke();for(let a=0;a<16;a++){const l=a/16*Math.PI*2;s.fillStyle=a%2===0?"#e63946":"#ffe082",s.beginPath(),s.arc(256+Math.cos(l)*124,256+Math.sin(l)*124,11,0,Math.PI*2),s.fill()}s.fillStyle="#cf2635",s.beginPath(),s.ellipse(222,130,34,20,-.35,0,Math.PI*2),s.ellipse(290,130,34,20,.35,0,Math.PI*2),s.fill()}else{const o=s.createLinearGradient(0,0,0,512);o.addColorStop(0,"#0a1430"),o.addColorStop(1,"#264470"),s.fillStyle=o,s.fillRect(0,0,512,512),s.strokeStyle="#ffe082",s.lineWidth=6,s.beginPath();for(let a=0;a<160;a++){const l=a/160,c=420-l*300,h=(1-l)*130,u=256+Math.cos(l*28)*h;a===0?s.moveTo(u,c):s.lineTo(u,c)}s.stroke(),s.fillStyle="#fff3b8",s.beginPath(),s.arc(256,108,22,0,Math.PI*2),s.fill()}s.fillStyle="rgba(255, 255, 255, 0.72)";for(let o=0;o<36;o++){const a=o*137.5%512,l=(o*89.3+i*41)%512;s.beginPath(),s.arc(a,l,2+o%3,0,Math.PI*2),s.fill()}const r=new Zn(n);return r.colorSpace=bn,r.anisotropy=t,r.needsUpdate=!0,r}function Ao(i,t){const n=document.createElement("canvas");n.width=1024,n.height=1024;const s=n.getContext("2d"),r=i.naturalWidth||i.width,o=i.naturalHeight||i.height,a=Math.min(r,o),l=(r-a)/2,c=(o-a)/2;s.drawImage(i,l,c,a,a,0,0,1024,1024);const h=new Zn(n);h.colorSpace=bn,h.anisotropy=t,h.needsUpdate=!0;const u=document.createElement("canvas");u.width=768,u.height=768,u.getContext("2d").drawImage(n,0,0,768,768);const d=u.toDataURL("image/jpeg",.86);return{texture:h,dataUrl:d}}function Co(i){return new Promise((t,e)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=e,n.src=i})}const tx=["雪夜小猫","极光木屋","松林明月","冬日热可可","圣诞花环","星河圣诞树"];function ex(i,t,e={},n=8){const s=new re;s.position.set(2.8,0,-1.2),i.add(s);const r=[],o=[];let a=-1,l=[];const c=new ln({color:"#dfb354",emissive:"#4d3306",emissiveIntensity:.25,roughness:.22,metalness:.9,clearcoat:.75,clearcoatRoughness:.1}),h=new he({color:"#f9e39e",metalness:.92,roughness:.18}),u=new he({color:"#3b2817",roughness:.8}),d=new ln({color:"#c82636",emissive:"#450810",emissiveIntensity:.26,roughness:.34,metalness:.18,sheen:.75,sheenColor:new qt("#ff8e96")});function f(et,ht,mt,Ct){const bt=new re,Z=1.28,at=1.28,_t=.09,it=new j(new ze(Z,at,_t),c);bt.add(it);const Mt=new j(new ze(Z*.89,at*.89,_t+.014),h);bt.add(Mt);const Vt=new bi({map:et,color:"#d0d0d0"}),Ft=new j(new In(Z*.84,at*.84),Vt);Ft.position.z=_t/2+.012,Ft.userData.photoIndex=ht,bt.add(Ft);const Kt=new j(new In(Z*.86,at*.86),u);Kt.rotation.y=Math.PI,Kt.position.z=-_t/2-.01,bt.add(Kt);const ot=new re;ot.position.set(0,at/2+.055,.03);const st=new ke(.11,.032,10,18),R=new j(st,d);R.position.set(-.095,.04,0),R.rotation.z=.38,ot.add(R);const Dt=new j(st,d);Dt.position.set(.095,.04,0),Dt.rotation.z=-.38,ot.add(Dt),ot.add(new j(new fe(.05,10,10),d));const pt=new ze(.048,.2,.02),Pt=new j(pt,d);Pt.position.set(-.058,-.095,.02),Pt.rotation.z=.28,ot.add(Pt);const dt=new j(pt,d);dt.position.set(.058,-.095,.02),dt.rotation.z=-.28,ot.add(dt),bt.add(ot);const kt=(ht+.5)/Math.max(1,mt),tt=.22+kt*.62,C=ht*2.39996+.6,M=$v*(1-tt*.88)+.54,O=new P(Math.cos(C)*M,Yv+tt*qv,Math.sin(C)*M),J=5.4+ht%3*2.1,K=new P(Math.cos(C)*J,2.6+kt*6.4,Math.sin(C)*J);return bt.position.copy(O),it.userData.photoIndex=ht,Mt.userData.photoIndex=ht,s.add(bt),o.push(Ft,it,Mt),{group:bt,photoMat:Vt,texture:et,label:Ct,treePos:O,galaxyPos:K,angle:C,phase:ht*1.15,focusAmount:0}}function g(){for(const et of r)s.remove(et.group),et.photoMat.dispose(),et.texture.dispose();r.length=0,o.length=0,a=-1,e.onPreviewChange?.(-1,0,"")}function v(et){g(),et.forEach((ht,mt)=>{r.push(f(ht.texture,mt,et.length,ht.label))}),e.onCountChange?.(r.length)}function m(){l=[];const et=tx.map((ht,mt)=>({texture:Qv(mt,n),label:ht}));v(et)}async function p(){const et=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"||/^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|100\.)/.test(window.location.hostname);if(window.location.protocol.startsWith("http")&&et)try{const mt=await fetch("/api/photos",{cache:"no-store"});if(mt.ok&&mt.headers.get("content-type")?.includes("application/json")){const Ct=await mt.json();if(Array.isArray(Ct)&&Ct.length>0){const bt=[];for(const Z of Ct.slice(0,24))try{const at=await Co(Z.url),{texture:_t,dataUrl:it}=Ao(at,n);bt.push({texture:_t,label:Z.name,dataUrl:it})}catch{}if(bt.length>0){l=bt.map(({label:Z,dataUrl:at})=>({label:Z,dataUrl:at})),v(bt),e.onAutoLoaded?.(`已自动加载 photos 文件夹中的 ${bt.length} 张照片`);return}}}}catch{}const ht=await Kv();if(ht){const mt=[];for(const Ct of ht.slice(0,24))try{const bt=await Co(Ct.dataUrl),{texture:Z}=Ao(bt,n);mt.push({texture:Z,label:Ct.label})}catch{}mt.length>0&&(l=ht.slice(0,24),v(mt),e.onAutoLoaded?.(`已恢复上次保存的 ${mt.length} 张个人照片`))}}async function A(et,{append:ht=!1}={}){const mt=Array.from(et||[]).filter(bt=>bt.type.startsWith("image/"));if(!mt.length)return 0;const Ct=[];for(const bt of mt.slice(0,24)){const Z=URL.createObjectURL(bt);try{const at=await Co(Z),_t=bt.name.replace(/\.[^.]+$/,"").slice(0,24)||"冬日记忆",{texture:it,dataUrl:Mt}=Ao(at,n);Ct.push({texture:it,label:_t,dataUrl:Mt})}catch{}finally{URL.revokeObjectURL(Z)}}if(!Ct.length)return 0;if(ht&&l.length>0){const bt=[...l,...Ct.map(({label:at,dataUrl:_t})=>({label:at,dataUrl:_t}))].slice(-24),Z=[];for(const at of bt){const _t=await Co(at.dataUrl),{texture:it}=Ao(_t,n);Z.push({texture:it,label:at.label})}Ct.forEach(at=>at.texture.dispose()),l=bt,v(Z)}else l=Ct.map(({label:bt,dataUrl:Z})=>({label:bt,dataUrl:Z})),v(Ct);return await Zv(l),Ct.length}async function w(){await Jv(),m()}function y(et){if(r.length!==0){if(et<0){a=-1,e.onPreviewChange?.(-1,r.length,"");return}a=(et%r.length+r.length)%r.length,e.onPreviewChange?.(a,r.length,r[a].label)}}function D(){r.length!==0&&y(a<0?0:a+1)}function L(){r.length!==0&&y(a<0?r.length-1:a-1)}function S(){a!==-1&&y(-1)}const T=new ic,x=new rt;function _(et,ht,mt){const Ct=mt.getBoundingClientRect();x.x=(et-Ct.left)/Ct.width*2-1,x.y=-((ht-Ct.top)/Ct.height)*2+1,T.setFromCamera(x,t);const bt=T.intersectObjects(o,!1);return bt.length>0&&typeof bt[0].object.userData.photoIndex=="number"?bt[0].object.userData.photoIndex:-1}const b=new P,I=new P,U=new P,F=new P,W=new Wi,H=new Me,X=new P(0,1,0);function G(et,ht,mt,Ct){const bt=mt*mt*(3-2*mt),Z=et*.14*bt,at=Math.cos(Z),_t=Math.sin(Z);t.getWorldDirection(b),I.copy(t.position).addScaledVector(b,6.2),U.copy(I),s.worldToLocal(U);for(let it=0;it<r.length;it++){const Mt=r[it],Vt=it===a,Ft=Vt?1:0;Mt.focusAmount+=(Ft-Mt.focusAmount)*Math.min(1,ht*8.5);const Kt=Mt.galaxyPos.x*Ct.spread,ot=Mt.galaxyPos.z*Ct.spread*Ct.depthTravel,st=Kt*at-ot*_t,R=Kt*_t+ot*at,Dt=Mt.galaxyPos.y+Math.sin(et*1.1+Mt.phase)*.25;F.set(Ve.lerp(Mt.treePos.x,st,bt),Ve.lerp(Mt.treePos.y,Dt,bt),Ve.lerp(Mt.treePos.z,R,bt));const pt=Mt.focusAmount*Mt.focusAmount*(3-2*Mt.focusAmount);Mt.group.position.lerpVectors(F,U,pt);const Pt=Ve.lerp(.68,.96,bt),dt=Ve.lerp(Pt,2.38,pt);Mt.group.scale.setScalar(dt);const kt=s.worldToLocal(t.position.clone());H.lookAt(kt,Mt.group.position,X),W.setFromRotationMatrix(H),Mt.group.quaternion.slerp(W,Math.min(1,ht*(Vt?12:4.5)))}}return m(),p(),{group:s,loadUserPhotos:A,resetToDefaultPhotos:w,focusPhoto:y,nextPhoto:D,prevPhoto:L,closePreview:S,pickAtClientPoint:_,getActiveIndex:()=>a,getCount:()=>r.length,update:G}}const Vu={id:"jingle",label:"铃儿响叮当",bpm:132,notes:[[76,1,[60,64,67],!0],[76,1,null,!1],[76,2,[60,64,67],!0],[76,1,[60,64,67],!0],[76,1,null,!1],[76,2,[60,64,67],!0],[76,1,[60,64,67],!0],[79,1,null,!1],[72,1.5,[60,64,67],!0],[74,.5,null,!1],[76,3.5,[60,64,67],!0],[null,.5,null,!1],[77,1,[60,65,69],!0],[77,1,null,!1],[77,1.5,[60,65,69],!0],[77,.5,null,!1],[77,1,[60,64,67],!0],[76,1,null,!1],[76,1,[60,64,67],!0],[76,.5,null,!1],[76,.5,null,!1],[76,1,[62,66,69],!0],[74,1,null,!1],[74,1,[62,67,71],!0],[76,1,null,!1],[74,2,[62,67,71],!0],[79,2,[62,67,71],!0],[76,1,[60,64,67],!0],[76,1,null,!1],[76,2,[60,64,67],!0],[76,1,[60,64,67],!0],[76,1,null,!1],[76,2,[60,64,67],!0],[76,1,[60,64,67],!0],[79,1,null,!1],[72,1.5,[60,64,67],!0],[74,.5,null,!1],[76,3.5,[60,64,67],!0],[null,.5,null,!1],[77,1,[60,65,69],!0],[77,1,null,!1],[77,1.5,[60,65,69],!0],[77,.5,null,!1],[77,1,[60,64,67],!0],[76,1,null,!1],[76,1,[60,64,67],!0],[76,.5,null,!1],[76,.5,null,!1],[79,1,[62,67,71],!0],[79,1,null,!1],[77,1,[62,67,71],!0],[74,1,null,!1],[72,3.5,[60,64,67],!0],[null,1,null,!1]]},Wu={id:"wish",label:"祝你圣诞快乐",bpm:126,notes:[[72,1,null,!1],[77,1,[60,65,69],!0],[77,.5,null,!1],[79,.5,null,!1],[77,.5,null,!1],[76,.5,null,!1],[74,1,[58,62,65],!0],[74,1,null,!1],[74,1,null,!1],[79,1,[60,64,67],!0],[79,.5,null,!1],[81,.5,null,!1],[79,.5,null,!1],[77,.5,null,!1],[76,1,[60,64,67],!0],[72,1,null,!1],[72,1,null,!1],[81,1,[60,65,69],!0],[81,.5,null,!1],[82,.5,null,!1],[81,.5,null,!1],[79,.5,null,!1],[77,1,[58,62,65],!0],[74,1,null,!1],[72,.5,null,!1],[72,.5,null,!1],[74,1,[58,62,65],!0],[79,1,[60,64,67],!1],[76,1,null,!1],[77,2.5,[60,65,69],!0],[null,.5,null,!1],[72,1,null,!1],[77,1,[60,65,69],!0],[77,1,null,!1],[77,1,null,!1],[76,2,[60,64,67],!0],[76,1,null,!1],[77,1,[58,62,65],!0],[76,1,null,!1],[74,1,null,!1],[72,2,[60,64,67],!0],[79,1,null,!1],[81,1,[60,65,69],!0],[79,1,null,!1],[77,1,null,!1],[84,1,[60,64,67],!0],[72,1,null,!1],[72,.5,null,!1],[72,.5,null,!1],[74,1,[58,62,65],!0],[79,1,[60,64,67],!1],[76,1,null,!1],[77,3,[60,65,69],!0],[null,1,null,!1]]},Xu={id:"silent",label:"平安夜",bpm:86,notes:[[79,1.5,[60,64,67],!1],[81,.5,null,!1],[79,1,null,!1],[76,3,[60,64,67],!1],[79,1.5,[60,64,67],!1],[81,.5,null,!1],[79,1,null,!1],[76,3,[60,64,67],!1],[86,2,[59,62,67],!1],[86,1,null,!1],[83,3,[59,62,67],!1],[84,2,[60,64,67],!1],[84,1,null,!1],[79,3,[60,64,67],!1],[81,2,[60,65,69],!1],[81,1,null,!1],[84,1.5,[60,65,69],!1],[83,.5,null,!1],[81,1,null,!1],[79,1.5,[60,64,67],!1],[81,.5,null,!1],[79,1,null,!1],[76,3,[60,64,67],!1],[81,2,[60,65,69],!1],[81,1,null,!1],[84,1.5,[60,65,69],!1],[83,.5,null,!1],[81,1,null,!1],[79,1.5,[60,64,67],!1],[81,.5,null,!1],[79,1,null,!1],[76,3,[60,64,67],!1],[86,2,[59,62,67],!1],[86,1,null,!1],[89,1.5,[59,62,67],!1],[86,.5,null,!1],[83,1,null,!1],[84,3,[60,64,67],!1],[88,3,[60,64,67],!1],[84,1.5,[60,64,67],!1],[79,.5,null,!1],[76,1,null,!1],[79,1.5,[59,62,67],!1],[77,.5,null,!1],[74,1,null,!1],[72,4.5,[60,64,67],!1],[null,1,null,!1]]},kr={medley:{id:"medley",label:"圣诞联奏"},jingle:{id:"jingle",label:"铃儿响叮当"},wish:{id:"wish",label:"祝你圣诞快乐"},silent:{id:"silent",label:"平安夜"}},Fa=[Vu,Wu,Xu];class nx{constructor(){this.ctx=null,this.masterGain=null,this.reverbSend=null,this.playing=!1,this.timer=null,this.trackMode="medley",this.medleyIdx=0,this.step=0,this.volume=.72,this.customAudio=null,this.customUrl=null,this.customName=""}ensureCtx(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.volume,this.masterGain.connect(this.ctx.destination);const e=this.ctx.createDelay(.6);e.delayTime.value=.24;const n=this.ctx.createDelay(.6);n.delayTime.value=.37;const s=this.ctx.createGain();s.gain.value=.32;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=2600;const o=this.ctx.createGain();o.gain.value=.35,this.reverbSend=this.ctx.createGain(),this.reverbSend.gain.value=.65,this.reverbSend.connect(e),e.connect(r),r.connect(n),n.connect(s),s.connect(e),e.connect(o),n.connect(o),o.connect(this.masterGain)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.05),this.customAudio&&(this.customAudio.volume=this.volume)}setTrack(t){kr[t]&&(this.trackMode=t,this.step=0,this.medleyIdx=0,this.customAudio&&(this.customAudio.pause(),this.customAudio=null,this.customName=""),this.playing&&(clearTimeout(this.timer),this.timer=null,this.scheduleNext()))}getActiveTrackObject(){return this.trackMode==="jingle"?Vu:this.trackMode==="wish"?Wu:this.trackMode==="silent"?Xu:Fa[this.medleyIdx%Fa.length]}playTone(t,e=.08,n=1.6,s="celesta"){const r=this.ensureCtx();if(!r)return;const o=r.currentTime,a=440*Math.pow(2,(t-69)/12),l=r.createGain();l.gain.setValueAtTime(1e-4,o);const c=s==="pad"?.14:.012;l.gain.linearRampToValueAtTime(e,o+c),l.gain.exponentialRampToValueAtTime(e*(s==="pad"?.45:.24),o+n*.42),l.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(this.masterGain),this.reverbSend&&l.connect(this.reverbSend);const h=r.createOscillator();h.type=s==="piano"?"triangle":"sine",h.frequency.setValueAtTime(a,o),h.connect(l);const u=r.createOscillator(),d=r.createGain();if(u.type="sine",u.frequency.setValueAtTime(a*2,o),d.gain.setValueAtTime(s==="celesta"?.26:.12,o),d.gain.exponentialRampToValueAtTime(5e-4,o+n*.5),u.connect(d),d.connect(l),s==="celesta"){const f=r.createOscillator(),g=r.createGain();f.type="sine",f.frequency.setValueAtTime(a*3.01,o),g.gain.setValueAtTime(.06,o),g.gain.exponentialRampToValueAtTime(5e-4,o+.18),f.connect(g),g.connect(l),f.start(o),f.stop(o+.22)}h.start(o),u.start(o),h.stop(o+n+.04),u.stop(o+n*.55)}playSoftSleighPulse(){const t=this.ensureCtx();if(!t)return;const e=t.currentTime;[3520,4430,5280].forEach(n=>{const s=t.createOscillator(),r=t.createGain();s.type="sine",s.frequency.setValueAtTime(n+Math.random()*40,e),r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.009,e+.005),r.gain.exponentialRampToValueAtTime(1e-4,e+.16),s.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+.18)})}playChime(t=[74,77,81,86]){t.forEach((e,n)=>{setTimeout(()=>this.playTone(e,.055,1.1,"celesta"),n*55)})}playSleighBells(){if(!this.ensureCtx())return;const e=[88,93,95,98,100];for(let n=0;n<7;n++){const s=n*44+Math.random()*14,r=e[n%e.length];setTimeout(()=>{this.playTone(r,.042,.5,"celesta"),this.playTone(r+7,.025,.3,"celesta")},s)}}playSantaCheer(){[72,76,79,84,88].forEach((e,n)=>{setTimeout(()=>this.playTone(e,.06,1.15,n<3?"piano":"celesta"),n*62)})}scheduleNext(){if(!this.playing||this.customAudio)return;const t=this.getActiveTrackObject(),e=60/t.bpm*1e3;this.step>=t.notes.length&&(this.step=0,this.trackMode==="medley"&&(this.medleyIdx=(this.medleyIdx+1)%Fa.length));const n=this.getActiveTrackObject(),[s,r,o,a]=n.notes[this.step];this.step++;const l=Math.max(.55,r*e/1e3*1.45);s!==null&&(this.playTone(s,.095,l,"celesta"),this.playTone(s-12,.036,l*1.1,"piano")),o&&o.forEach((c,h)=>{this.playTone(c,h===0?.042:.028,Math.max(1.4,l*1.5),h===0?"piano":"pad")}),a&&this.playSoftSleighPulse(),this.timer=setTimeout(()=>this.scheduleNext(),r*e)}loadCustomAudio(t){return t?(this.customAudio&&this.customAudio.pause(),this.customUrl&&URL.revokeObjectURL(this.customUrl),this.customUrl=URL.createObjectURL(t),this.customAudio=new Audio(this.customUrl),this.customAudio.loop=!0,this.customAudio.volume=this.volume,this.customName=t.name.replace(/\.[^.]+$/,""),this.timer&&(clearTimeout(this.timer),this.timer=null),this.playing=!0,this.customAudio.play().catch(()=>{}),this.customName):""}toggle(){return this.playing?(this.stop(),!1):(this.start(),!0)}start(){this.playing||(this.playing=!0,this.customAudio?this.customAudio.play().catch(()=>{}):(this.ensureCtx(),this.scheduleNext()))}stop(){this.playing=!1,this.timer&&(clearTimeout(this.timer),this.timer=null),this.customAudio&&this.customAudio.pause()}}const ix="modulepreload",sx=function(i,t){return new URL(i,t).href},Uh={},rx=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=o(e.map(h=>{if(h=sx(h,n),h in Uh)return;Uh[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const m=a[v];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const g=document.createElement("link");if(g.rel=u?"stylesheet":ix,u||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),u)return new Promise((v,m)=>{g.addEventListener("load",v),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},ox=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];function ax(i){const t=i?.name||"",e=String(i?.message||"");return window.location.protocol==="file:"?"单文件直接打开受浏览器安全限制无法调用摄像头，请双击桌面「双击启动-完整版（支持手势）.bat」打开":t==="NotAllowedError"||t==="PermissionDeniedError"||/denied|permission/i.test(e)?"摄像头权限被阻止：请点浏览器地址栏左侧图标把「相机」设为「允许」后刷新，或改打开 http://localhost:5173/":t==="NotFoundError"||t==="DevicesNotFoundError"?"未检测到可用摄像头，请检查电脑摄像头是否开启或接入":t==="NotReadableError"||t==="TrackStartError"?"摄像头正被其他软件（会议/直播/相机等）占用，请关闭后重试":e||"摄像头手势初始化失败，请在 Edge / Chrome 打开 http://localhost:5173/"}class lx{constructor({videoEl:t,canvasEl:e,statusEl:n,legendEl:s,pipEl:r,waitHintEl:o,fillLightEl:a,fillBtnEl:l,switchBtnEl:c,onPromptPermission:h,onGesture:u,onRotateVelocity:d,onStateChange:f}){this.videoEl=t,this.canvasEl=e,this.ctx=e?e.getContext("2d"):null,this.statusEl=n,this.legendEl=s||null,this.pipEl=r,this.waitHintEl=o||null,this.fillLightEl=a||null,this.fillBtnEl=l||null,this.switchBtnEl=c||null,this.onPromptPermission=h||null,this.onGesture=u,this.onRotateVelocity=d,this.onStateChange=f,this.procW=320,this.procH=240,this.worker=null,this.workerReady=!1,this.workerBusy=!1,this.assetBundle=null,this.loadAbortController=null,this.landmarker=null,this.procCanvas=null,this.procCtx=null,this.active=!1,this.starting=!1,this.stream=null,this.rafId=null,this.lastSendAt=0,this.lastTimestampMs=0,this.lastTriggerTime=0,this.lastTriggeredGesture="",this.stableGesture="",this.stableFrames=0,this.prevPalmX=null,this.prevPalmTime=0,this.lowLightGain=!1,this.lastAvgLuma=128,this.lastVisualFilter="",this.lastStatusText="",this.lastLegendText="",this.fillLightOn=!1,this.videoDevices=[],this.deviceIdx=0}setStatusText(t){this.statusEl&&t!==this.lastStatusText&&(this.lastStatusText=t,this.statusEl.textContent=t)}setLegendText(t){this.legendEl&&t!==this.lastLegendText&&(this.lastLegendText=t,this.legendEl.textContent=t)}setWaitHint(t,e="",n=""){if(!this.waitHintEl)return;if(!t){this.waitHintEl.classList.add("hidden");return}const s=this.waitHintEl.querySelector(".gesture-wait-badge"),r=this.waitHintEl.querySelector(".gesture-wait-text");s&&e&&(s.textContent=e),r&&n&&(r.innerHTML=n),this.waitHintEl.classList.remove("hidden")}setFillLight(t){this.fillLightOn=!!t,this.fillLightEl&&this.fillLightEl.classList.toggle("hidden",!this.fillLightOn),this.fillBtnEl&&(this.fillBtnEl.classList.toggle("active",this.fillLightOn),this.fillBtnEl.textContent=this.fillLightOn?"关补光":"补光")}toggleFillLight(){return this.setFillLight(!this.fillLightOn),this.fillLightOn}async refreshDevices(t){if(navigator.mediaDevices?.enumerateDevices)try{const e=await navigator.mediaDevices.enumerateDevices();if(this.videoDevices=e.filter(n=>n.kind==="videoinput"),t){const n=this.videoDevices.findIndex(s=>s.deviceId===t);n>=0&&(this.deviceIdx=n)}this.switchBtnEl&&this.switchBtnEl.classList.toggle("hidden",this.videoDevices.length<=1)}catch{}}async switchCamera(){if(!this.active||this.videoDevices.length<=1)return"";this.deviceIdx=(this.deviceIdx+1)%this.videoDevices.length;const t=this.videoDevices[this.deviceIdx],e=await navigator.mediaDevices.getUserMedia({video:{deviceId:{exact:t.deviceId},width:{ideal:640},height:{ideal:480}},audio:!1});return this.stream&&this.stream.getTracks().forEach(n=>n.stop()),this.stream=e,this.videoEl.srcObject=e,await this.videoEl.play(),this.worker?.postMessage({type:"reset"}),t.label||`摄像头 ${this.deviceIdx+1}`}getMediaPipeBaseUrl(){const t=new URL("./",window.location.href).href;return new URL("mediapipe/",t).href}detectWasmSimd(){try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))}catch{return!1}}async openAssetCache(){if(typeof caches>"u")return null;try{return await caches.open("winter-reverie-mp-v1")}catch{return null}}async fetchWithStallWatchdog(t,{signal:e,stallMs:n=18e3,onChunk:s}={}){const r=new AbortController,o=()=>r.abort();e?.addEventListener("abort",o,{once:!0});let a=null;const l=()=>{clearTimeout(a),a=setTimeout(()=>r.abort(new Error("STALL_TIMEOUT")),n)};try{l();const c=await fetch(t,{signal:r.signal,mode:"cors"});if(!c.ok)throw new Error(`HTTP ${c.status}`);const h=Number(c.headers.get("content-length")||0);if(!c.body||typeof c.body.getReader!="function"){const m=await c.arrayBuffer();return s?.(m.byteLength,h||m.byteLength),new Uint8Array(m)}const u=c.body.getReader(),d=[];let f=0;for(;;){l();const{done:m,value:p}=await u.read();if(m)break;p&&p.byteLength&&(d.push(p),f+=p.byteLength,s?.(f,h))}const g=new Uint8Array(f);let v=0;for(const m of d)g.set(m,v),v+=m.byteLength;return g}finally{clearTimeout(a),e?.removeEventListener("abort",o)}}async fetchCachedOrMirrors({cache:t,cacheKey:e,urls:n,mime:s,signal:r,onChunk:o}){if(t)try{const l=await t.match(e);if(l&&l.ok){const c=new Uint8Array(await l.arrayBuffer());if(c.byteLength>1024)return o?.(c.byteLength,c.byteLength,!0),c}}catch{}let a=null;for(const l of n){if(r?.aborted)throw new Error("CANCELLED");try{const c=await this.fetchWithStallWatchdog(l,{signal:r,stallMs:18e3,onChunk:(h,u)=>o?.(h,u,!1)});if(c.byteLength<1024)throw new Error("EMPTY_ASSET");if(t)try{await t.put(e,new Response(c.slice().buffer,{headers:{"Content-Type":s}}))}catch{}return c}catch(c){if(r?.aborted)throw new Error("CANCELLED");a=c}}throw a||new Error("ALL_MIRRORS_FAILED")}async raceFastestMirrorIndex(t,e){if(t.length<=1)return 0;const n=new AbortController,s=()=>n.abort();e?.addEventListener("abort",s,{once:!0});const r=setTimeout(()=>n.abort(),7e3);try{const o=await Promise.any(t.map((a,l)=>fetch(a,{method:"GET",mode:"cors",signal:n.signal}).then(async c=>{if(!c.ok)throw new Error(`HTTP ${c.status}`);const h=new Uint8Array(await c.arrayBuffer());if(h.byteLength<1024)throw new Error("SHORT");return{idx:l,bytes:h}})));return n.abort(),o}catch{return{idx:0,bytes:null}}finally{clearTimeout(r),e?.removeEventListener("abort",s)}}async prepareMediaPipeAssets(t){if(this.assetBundle)return this.assetBundle;const e=this.getMediaPipeBaseUrl(),n=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"||/^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|100\.)/.test(window.location.hostname),s=this.detectWasmSimd(),r=s?"vision_wasm_internal.js":"vision_wasm_nosimd_internal.js",o=s?"vision_wasm_internal.wasm":"vision_wasm_nosimd_internal.wasm",a="0.10.35",l="cui-bijia/christmas-tree@main",c=n?null:await this.openAssetCache(),h=`https://winter-reverie.cache/mp-${a}/${r}`,u=`https://winter-reverie.cache/mp-${a}/${o}`,d=`https://winter-reverie.cache/mp-${a}/hand_landmarker.task`;let f=!1;if(c)try{const[x,_,b]=await Promise.all([c.match(h),c.match(u),c.match(d)]);f=!!(x&&_&&b)}catch{f=!1}const g=(x,_,b)=>{const I=Math.max(2,Math.min(100,Math.round(x)));this.setWaitHint(!0,_,`${b}<div class="gesture-progress-track"><div class="gesture-progress-fill" style="width:${I}%"></div></div>`),this.setStatusText(_.includes("%")?_:`${_}…`)};f?g(85,"本地缓存秒开中","已从设备缓存读取手部模型，正在启动…"):n?g(25,"加载本地手势模型","正在从本机加载离线手部识别引擎…"):g(5,"优选最快线路","正在为当前网络自动匹配最快国内加速节点…");let v=[`${e}wasm/`],m=[`${e}hand_landmarker.task`],p=null;if(!n){const x=[`https://fastly.jsdelivr.net/npm/@mediapipe/tasks-vision@${a}/wasm/`,`https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@${a}/wasm/`,`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${a}/wasm/`,`${e}wasm/`],_=[`https://fastly.jsdelivr.net/gh/${l}/mediapipe/hand_landmarker.task`,`https://gcore.jsdelivr.net/gh/${l}/mediapipe/hand_landmarker.task`,`https://cdn.jsdelivr.net/gh/${l}/mediapipe/hand_landmarker.task`,`${e}hand_landmarker.task`];if(f)v=x,m=_;else{const b=await this.raceFastestMirrorIndex(x.map(U=>`${U}${r}`),t),I=b?.idx??0;p=b?.bytes||null,v=[x[I],...x.filter((U,F)=>F!==I)],m=[_[I],..._.filter((U,F)=>F!==I)]}}let A=p;if(A&&c)try{await c.put(h,new Response(A.slice().buffer,{headers:{"Content-Type":"text/javascript"}}))}catch{}if(A||(A=await this.fetchCachedOrMirrors({cache:c,cacheKey:h,urls:v.map(x=>`${x}${r}`),mime:"text/javascript",signal:t})),t?.aborted)throw new Error("CANCELLED");const w={wasmLoaded:0,wasmExpected:10.64*1024*1024,modelLoaded:0,modelExpected:7.46*1024*1024,startedAt:performance.now(),lastPaint:0},y=(x=!1)=>{if(f)return;const _=performance.now();if(!x&&_-w.lastPaint<160)return;w.lastPaint=_;const b=w.wasmLoaded+w.modelLoaded,I=Math.max(b,w.wasmExpected+w.modelExpected),U=Math.min(96,8+b/I*88),F=Math.max(.3,(_-w.startedAt)/1e3),W=7.8/18.1,H=(b/(1024*1024)*W).toFixed(1),X="7.8",G=Math.round(b*W/1024/F),et=G>=1024?`${(G/1024).toFixed(1)} MB/s`:`${G} KB/s`;g(U,`加载手部模型 ${Math.round(U)}%`,`首次需缓存约 ${X} MB，之后秒开<br><strong>${H} / ${X} MB</strong> · <strong>${et}</strong>`)},[D,L]=await Promise.all([this.fetchCachedOrMirrors({cache:c,cacheKey:u,urls:v.map(x=>`${x}${o}`),mime:"application/wasm",signal:t,onChunk:x=>{w.wasmLoaded=x,y(!1)}}),this.fetchCachedOrMirrors({cache:c,cacheKey:d,urls:m,mime:"application/octet-stream",signal:t,onChunk:x=>{w.modelLoaded=x,y(!1)}})]);if(t?.aborted)throw new Error("CANCELLED");g(98,"初始化手势引擎","模型已就绪，正在唤醒识别线程…");const S=URL.createObjectURL(new Blob([A],{type:"text/javascript"})),T=URL.createObjectURL(new Blob([D],{type:"application/wasm"}));return this.assetBundle={wasmLoaderPath:S,wasmBinaryPath:T,modelBytes:L},this.assetBundle}async initWorkerEngine(t){return this.workerReady&&this.worker?!0:window.location.protocol.startsWith("http")&&typeof Worker<"u"&&typeof OffscreenCanvas<"u"&&typeof createImageBitmap<"u"?new Promise(n=>{try{const s=this.getMediaPipeBaseUrl(),r=new Worker(`${s}hand-worker.js`),o=setTimeout(()=>{r.terminate(),n(!1)},25e3);r.onerror=()=>{clearTimeout(o),r.terminate(),n(!1)},r.onmessage=l=>{const c=l.data;c&&(c.type==="ready"?(clearTimeout(o),this.worker=r,this.workerReady=!0,this.workerBusy=!1,r.onmessage=h=>this.handleWorkerResult(h.data),n(!0)):c.type==="error"&&(clearTimeout(o),r.terminate(),n(!1)))};const a=t.modelBytes.slice().buffer;r.postMessage({type:"init",baseUrl:s,wasmLoaderPath:t.wasmLoaderPath,wasmBinaryPath:t.wasmBinaryPath,modelBuffer:a},[a])}catch{n(!1)}}):!1}async initFallbackLandmarker(t){if(this.landmarker)return this.landmarker;this.setWaitHint(!0,"兼容模式启动","正在切换主线程手势引擎，请稍候 1 秒…");const e=await rx(()=>import("./vision_bundle-C1nIabOL.js"),[],import.meta.url),n=t?{wasmLoaderPath:t.wasmLoaderPath,wasmBinaryPath:t.wasmBinaryPath}:await e.FilesetResolver.forVisionTasks(window.location.protocol.startsWith("http")?`${this.getMediaPipeBaseUrl()}wasm`:"https://fastly.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm"),s=t?{modelAssetBuffer:t.modelBytes.slice(),delegate:"CPU"}:{modelAssetPath:window.location.protocol.startsWith("http")?`${this.getMediaPipeBaseUrl()}hand_landmarker.task`:"https://fastly.jsdelivr.net/gh/cui-bijia/christmas-tree@main/mediapipe/hand_landmarker.task",delegate:"CPU"};return this.landmarker=await e.HandLandmarker.createFromOptions(n,{baseOptions:s,runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.12,minHandPresenceConfidence:.15,minTrackingConfidence:.12}),this.procCanvas||(this.procCanvas=document.createElement("canvas"),this.procCanvas.width=this.procW,this.procCanvas.height=this.procH,this.procCtx=this.procCanvas.getContext("2d",{willReadFrequently:!0})),this.landmarker}async start(){if(this.active)return!0;if(this.starting)return this.onPromptPermission?.(),!1;this.starting=!0,this.pipEl.classList.remove("hidden"),this.setWaitHint(!0,"等待浏览器授权","请先点左上角弹窗里的<br><strong>「访问网站时允许」</strong>"),this.setStatusText("请先点左上角「访问网站时允许」"),this.onPromptPermission?.();try{if(window.location.protocol==="file:")throw new Error("FILE_PROTOCOL");if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("当前环境不支持摄像头接口，请用 Chrome / Edge 打开 http://localhost:5173/");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user"},audio:!1});const e=this.stream.getVideoTracks()[0]?.getSettings?.()||{};await this.refreshDevices(e.deviceId),this.videoEl.srcObject=this.stream,await this.videoEl.play(),await new Promise(o=>{if(this.videoEl.videoWidth>0)return o();const a=()=>{this.videoEl.removeEventListener("loadeddata",a),o()};this.videoEl.addEventListener("loadeddata",a),setTimeout(o,1400)});const n=this.videoEl.videoWidth||640,s=this.videoEl.videoHeight||480;this.procW=320,this.procH=Math.round(s/n*this.procW)||240,this.canvasEl&&(this.canvasEl.width=this.procW,this.canvasEl.height=this.procH),this.loadAbortController?.abort(),this.loadAbortController=new AbortController;const r=this.loadAbortController.signal;if(!this.workerReady&&!this.landmarker){let o=null;try{o=await this.prepareMediaPipeAssets(r)}catch(l){if(r.aborted||l?.message==="CANCELLED")return!1;throw new Error("手部 AI 模型拉取超时，请检查网络或切换 5G/Wi-Fi 后重试（不影响正常触控玩圣诞树）")}if(!this.starting||r.aborted)return!1;const a=await this.initWorkerEngine(o);if(!this.starting||r.aborted)return!1;a?this.worker.postMessage({type:"reset"}):await this.initFallbackLandmarker(o)}else this.workerReady&&this.worker&&this.worker.postMessage({type:"reset"});return!this.starting||r.aborted?!1:(this.setWaitHint(!1),this.active=!0,this.starting=!1,this.workerBusy=!1,this.prevPalmX=null,this.prevPalmTime=0,this.stableGesture="",this.stableFrames=0,this.lastSendAt=0,this.lowLightGain=!1,this.setStatusText("已就绪 · 距镜头30-50cm举手"),this.onStateChange?.(!0),this.loop(),!0)}catch(t){this.starting=!1;const e=ax(t);throw this.stop(),new Error(e)}}stop(){this.active=!1,this.starting=!1,this.workerBusy=!1,this.loadAbortController?.abort(),this.loadAbortController=null,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.ctx&&this.canvasEl&&this.ctx.clearRect(0,0,this.canvasEl.width,this.canvasEl.height),this.onRotateVelocity?.(0),this.setFillLight(!1),this.videoEl.style.filter="",this.lastVisualFilter="",this.videoEl.srcObject=null,this.setWaitHint(!1),this.pipEl.classList.add("hidden"),this.onStateChange?.(!1)}drawSkeleton(t,e="rgba(243, 200, 107, 0.92)"){if(!this.ctx||!this.canvasEl)return;const n=this.canvasEl.width,s=this.canvasEl.height;if(this.ctx.clearRect(0,0,n,s),!t)return;const r=a=>({x:(1-t[a].x)*n,y:t[a].y*s});this.ctx.strokeStyle=e,this.ctx.lineWidth=2.4,this.ctx.beginPath();for(const[a,l]of ox){const c=r(a),h=r(l);this.ctx.moveTo(c.x,c.y),this.ctx.lineTo(h.x,h.y)}this.ctx.stroke();const o=new Set([4,8,12,16,20]);for(let a=0;a<t.length;a++){const l=r(a);this.ctx.fillStyle=o.has(a)?"#ffffff":e,this.ctx.beginPath(),this.ctx.arc(l.x,l.y,o.has(a)?4.4:2.8,0,Math.PI*2),this.ctx.fill()}}classify(t,e){const n=this.procW/Math.max(1,this.procH),s=e&&e.length===21?e:t.map(m=>({x:m.x*n,y:m.y,z:m.z||0})),r=(m,p)=>Math.hypot(s[m].x-s[p].x,s[m].y-s[p].y,(s[m].z||0)-(s[p].z||0)),o=(m,p,A)=>{const w=s[p].x-s[m].x,y=s[p].y-s[m].y,D=(s[p].z||0)-(s[m].z||0),L=s[A].x-s[p].x,S=s[A].y-s[p].y,T=(s[A].z||0)-(s[p].z||0),x=Math.hypot(w,y,D)||1e-5,_=Math.hypot(L,S,T)||1e-5,b=(w*L+y*S+D*T)/(x*_),I=r(A,0)>r(p,0)*1.06;return b>.32&&I},a=o(5,6,8),l=o(9,10,12),c=o(13,14,16),h=o(17,18,20),d=[a,l,c,h].filter(Boolean).length,f=Math.max(.04,r(0,9));if(r(4,8)/f<.45&&(l||c||h))return{id:"pinch",label:"● 捏合 · 预览照片",color:"#7cf5e0"};if(a&&l&&!c&&!h)return{id:"peace",label:"● V手势 · 切换照片/视角",color:"#9ee6ff"};if(d>=4)return{id:"palm",label:`● 张掌 (${d}指) · 散开星河`,color:"#ffe38d"};const v=(r(8,0)+r(12,0)+r(16,0)+r(20,0))/4;return d===0||d<=1&&v<f*1.28?{id:"fist",label:"● 握拳 · 聚合圣诞树",color:"#ff8a94"}:{id:"move",label:`● 追踪中 (${d}指) · 平移旋转`,color:"#f3c86b"}}handleWorkerResult(t){if(this.workerBusy=!1,!this.active||!t||t.type!=="result")return;const e=performance.now();this.lastAvgLuma=t.avgLuma??this.lastAvgLuma,this.lowLightGain=!!t.lowLightGain;const n=this.lowLightGain&&t.visualGain>1.05?`brightness(${t.visualGain.toFixed(2)}) contrast(1.18)`:"";n!==this.lastVisualFilter&&(this.lastVisualFilter=n,this.videoEl.style.filter=n),this.lowLightGain?this.setLegendText(this.lastAvgLuma<52&&!this.fillLightOn?`环境较暗(亮度${this.lastAvgLuma}) · 建议点上方「补光」并露出整只手`:`亮度 ${this.lastAvgLuma} · 距镜头 30~50cm 伸展全掌识别最稳`):this.setLegendText("距镜头 30~50cm 露出整手 · 张掌/握拳/捏合/V字"),this.processDetections(t.landmarks,t.worldLandmarks,e)}processDetections(t,e,n){if(t&&t.length===21){const s=this.classify(t,e);this.drawSkeleton(t,s.color),this.setStatusText(s.label);const r=t[9].x;if(this.prevPalmX!==null&&this.prevPalmTime>0){const o=Math.max(.02,Math.min(.18,(n-this.prevPalmTime)/1e3)),a=r-this.prevPalmX;if(Math.abs(a)>.002&&Math.abs(a)<.2){const l=Math.max(-3.6,Math.min(3.6,-a/o*3.4));this.onRotateVelocity?.(l)}else this.onRotateVelocity?.(0)}this.prevPalmX=r,this.prevPalmTime=n,s.id===this.stableGesture?this.stableFrames++:(this.stableGesture=s.id,this.stableFrames=1),s.id!=="move"&&this.stableFrames>=2&&(s.id!==this.lastTriggeredGesture||n-this.lastTriggerTime>1050)&&n-this.lastTriggerTime>380&&(this.lastTriggerTime=n,this.lastTriggeredGesture=s.id,this.onGesture?.(s.id))}else this.drawSkeleton(null),this.prevPalmX=null,this.prevPalmTime=0,this.stableFrames=0,this.onRotateVelocity?.(0),this.lowLightGain&&this.lastAvgLuma<52&&!this.fillLightOn?this.setStatusText(`光线过暗(${this.lastAvgLuma}) · 请点右侧「补光」`):this.lowLightGain?this.setStatusText("暗光增强中 · 距镜头30-50cm伸展全掌"):this.setStatusText("未检测到手掌 · 请露出完整手掌")}loop(){if(!this.active)return;const t=performance.now();if(this.videoEl.readyState>=2&&this.videoEl.videoWidth>0&&this.videoEl.videoHeight>0){if(this.workerReady&&this.worker)!this.workerBusy&&t-this.lastSendAt>=32&&(this.workerBusy=!0,this.lastSendAt=t,createImageBitmap(this.videoEl).then(e=>{if(!this.active||!this.worker){e.close(),this.workerBusy=!1;return}this.worker.postMessage({type:"frame",bitmap:e,ts:t,w:this.procW,h:this.procH},[e])}).catch(()=>{this.workerBusy=!1}));else if(this.landmarker&&t-this.lastSendAt>=65){this.lastSendAt=t,this.procCtx.drawImage(this.videoEl,0,0,this.procW,this.procH),this.lastTimestampMs=Math.max(this.lastTimestampMs+1,Math.floor(t));try{const e=this.landmarker.detectForVideo(this.procCanvas,this.lastTimestampMs);this.processDetections(e.landmarks?.[0]||null,e.worldLandmarks?.[0]||null,t)}catch{}}}this.rafId=requestAnimationFrame(()=>this.loop())}}function cx(i,t){i.innerHTML=`
    <div class="guide-backdrop" role="dialog" aria-modal="true" aria-labelledby="guide-modal-title">
      <div class="guide-card">
        <div class="guide-eyebrow">WINTER REVERIE</div>
        <h2 id="guide-modal-title" class="guide-title">控制面板指南</h2>

        <div class="guide-grid">
          <div class="guide-tile">
            <div class="guide-tile-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2.5L14.5 8h4.2l-3.5 3.6 3.5 4.4H5.3l3.5-4.4L5.3 8h4.2L12 2.5z"></path>
                <path d="M12 16v5.5M9 21.5h6"></path>
              </svg>
            </div>
            <div>
              <h3 class="guide-tile-title">旋转与聚合</h3>
              <p class="guide-tile-desc">拖动画面旋转圣诞树<br/>Space 聚合 · Z 星河散开</p>
            </div>
          </div>

          <div class="guide-tile">
            <div class="guide-tile-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"></path>
                <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"></path>
              </svg>
            </div>
            <div>
              <h3 class="guide-tile-title">取景与天气</h3>
              <p class="guide-tile-desc">切换主景、雪谷、山巅、木屋与雪林<br/>调节时段与风雪强度</p>
            </div>
          </div>

          <div class="guide-tile">
            <div class="guide-tile-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4.5" width="18" height="15" rx="2.2"></rect>
                <circle cx="8.8" cy="10" r="1.6"></circle>
                <path d="M21 15.8l-4.8-4.3-6.4 6-2.7-2.4L3 18.2"></path>
              </svg>
            </div>
            <div>
              <h3 class="guide-tile-title">照片与细节</h3>
              <p class="guide-tile-desc">直接拖入本地照片自动保存<br/>点击金框居中放大预览</p>
            </div>
          </div>

          <div class="guide-tile">
            <div class="guide-tile-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 11V6a1.5 1.5 0 00-3 0v4"></path>
                <path d="M15 10V4.5a1.5 1.5 0 00-3 0V10"></path>
                <path d="M12 10V5.5a1.5 1.5 0 00-3 0V12"></path>
                <path d="M9 12V8.5a1.5 1.5 0 00-3 0V15a6 6 0 0012 0v-4a1.5 1.5 0 00-3 0"></path>
              </svg>
            </div>
            <div>
              <h3 class="guide-tile-title">摄像头手势</h3>
              <p class="guide-tile-desc">张掌散开 · 握拳聚合<br/>捏合抓照片 · V 字切换</p>
            </div>
          </div>
        </div>

        <p class="guide-footnote">星雪轻落处 · 愿思念所至</p>
        <button id="guide-continue-btn" type="button" class="guide-cta">继 续</button>
      </div>
    </div>
  `;const e=i.querySelector(".guide-backdrop"),n=i.querySelector("#guide-continue-btn");let s=!1;function r(){s||(s=!0,window.removeEventListener("keydown",o),e.classList.add("closing"),setTimeout(()=>{i.innerHTML=""},340),t?.())}function o(a){(a.key==="Enter"||a.key==="Escape")&&(a.preventDefault(),r())}n.addEventListener("click",r),e.addEventListener("click",a=>{a.target===e&&r()}),window.addEventListener("keydown",o),n.focus()}const hx='<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a1.5 1.5 0 00-3 0v4M15 10V4.5a1.5 1.5 0 00-3 0V10M12 10V5.5a1.5 1.5 0 00-3 0V12M9 12V8.5a1.5 1.5 0 00-3 0V15a6 6 0 0012 0v-4a1.5 1.5 0 00-3 0"></path></svg>',ux='<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>',dx='<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.2"></rect><circle cx="8.8" cy="10" r="1.5"></circle><path d="M21 15.8l-4.8-4.3-6.4 6-2.7-2.4L3 18.2"></path></svg>',Nh='<svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"></path></svg>';function Ye({key:i,label:t,min:e,max:n,step:s,value:r,format:o}){return`
    <label class="slider-row">
      <div class="slider-meta">
        <span>${t}</span>
        <span class="slider-val" data-val-for="${i}">${o(r)}</span>
      </div>
      <input
        class="studio-range"
        type="range"
        data-slider="${i}"
        min="${e}"
        max="${n}"
        step="${s}"
        value="${r}"
      />
    </label>
  `}const Be={paradeSpeed:i=>`${Number(i).toFixed(2)}x`,windForce:i=>Number(i).toFixed(2),snowCount:i=>String(Math.round(i)),snowSize:i=>Number(i).toFixed(2),snowSpeed:i=>`${Number(i).toFixed(2)}x`,starIntensity:i=>Number(i).toFixed(1),treeDensity:i=>String(Math.round(i)),bgDensity:i=>String(Math.round(i)),galaxyBrightness:i=>`${Number(i).toFixed(2)}x`,spread:i=>`${Number(i).toFixed(2)}x`,flatten:i=>`${Number(i).toFixed(2)}x`,orbitTilt:i=>`${Math.round(i)}°`,lateralTilt:i=>`${Math.round(i)}°`,thickness:i=>`${Number(i).toFixed(2)}x`,depthTravel:i=>`${Number(i).toFixed(2)}x`,morphDuration:i=>`${Number(i).toFixed(1)} s`,fusionGlow:i=>`${Number(i).toFixed(2)}x`,fallTurns:i=>`${Number(i).toFixed(2)} 圈`,spinTurns:i=>`${Number(i).toFixed(2)} 圈`,hueShift:i=>`${Number(i).toFixed(2)}x`,ribbonHeight:i=>`${Number(i).toFixed(2)}x`};function fx(i,t,e){const n=t.get(),s=Object.values(Yi).map(c=>`<button type="button" class="studio-btn ${n.cameraPreset===c.id?"active":""}" data-camera="${c.id}">${c.label}</button>`).join(""),r=Object.values(Gi).map(c=>`<button type="button" class="studio-btn ${n.timeOfDay===c.id?"active":""}" data-time="${c.id}">${c.label}</button>`).join(""),o=Object.values(Lh).map(c=>`<button type="button" class="studio-btn ${n.weather===c.id?"active":""}" data-weather="${c.id}">${c.label}</button>`).join(""),a=Object.values(kr).map(c=>`<button type="button" class="studio-btn ${n.musicTrack===c.id?"active":""}" data-track="${c.id}">${c.label}</button>`).join(""),l=Object.values(ac).map(c=>`<button type="button" class="studio-btn ${n.santaExpression===c.id?"active":""}" data-expr="${c.id}">${c.label}</button>`).join("");i.innerHTML=`
    <div class="mobile-drawer-handle">
      <div class="drawer-pill-bar" aria-hidden="true"></div>
      <button type="button" id="btn-drawer-close" class="drawer-close-btn">完成</button>
    </div>
    <div class="panel-scroll">
      <header class="panel-header">
        <p class="panel-eyebrow">WINTER REVERIE · STUDIO</p>
        <h1 class="panel-title">圣诞快乐劳伦斯先生</h1>
        <p class="panel-subtitle">雪落、灯光与微风，每一次驻足，都是一段冬日画卷。</p>
      </header>

      <!-- 01 Camera, Multi-Angle & Santa Parade -->
      <section class="panel-section" aria-label="多视角与巡游">
        <h2 class="section-heading">01 · 多视角与雪橇巡游</h2>
        <div class="pill-grid-2">${s}</div>
        <div class="pill-grid-2">
          <button type="button" id="btn-toggle-parade" class="studio-btn ${n.paradeActive?"studio-btn-gold active":""}">
            ${n.paradeActive?"巡游中 · 绕树转圈":"已暂停绕树巡游"}
          </button>
          <button type="button" id="btn-toggle-tour" class="studio-btn ${n.autoTour?"active":""}">
            ${n.autoTour?"停止自动巡览":"多视角自动巡览"}
          </button>
        </div>
        ${Ye({key:"paradeSpeed",label:"雪橇绕树速度",min:.08,max:.85,step:.02,value:n.paradeSpeed,format:Be.paradeSpeed})}
        <div class="slider-meta" style="margin-top:2px;"><span>圣诞老人面部表情（点「圣诞老人表情」可近看）</span></div>
        <div class="pill-grid-3">${l}</div>
        <label class="check-row">
          <input type="checkbox" id="chk-pointer" ${n.pointerEnabled?"checked":""} />
          <span>鼠标 / 触摸交互（支持超近微距缩放）</span>
        </label>
        <p class="section-sub">滚轮/双指捏合可超近看面部表情细节；数字键 1-9 秒切视角，点击角色均可互动。</p>
      </section>

      <!-- 02 Time & Weather -->
      <section class="panel-section" aria-label="时段与天气">
        <h2 class="section-heading">02 · 时段与天气</h2>
        <p class="section-sub">拂晓、正午与黄昏可自由切换，夜晚点亮极光与漫天星尘。</p>
        <div class="pill-grid-4">${r}</div>
        <div id="telemetry-readout" class="telemetry-line">${Gi[n.timeOfDay].telemetry}</div>

        <div class="pill-grid-3">${o}</div>
        ${Ye({key:"windForce",label:"风力",min:0,max:2,step:.05,value:n.windForce,format:Be.windForce})}
        ${Ye({key:"snowCount",label:"雪花数量",min:0,max:3e3,step:50,value:n.snowCount,format:Be.snowCount})}
        ${Ye({key:"snowSize",label:"雪花大小",min:.14,max:.6,step:.01,value:n.snowSize,format:Be.snowSize})}
        ${Ye({key:"snowSpeed",label:"下落速度",min:.2,max:2.5,step:.05,value:n.snowSpeed,format:Be.snowSpeed})}
        ${Ye({key:"starIntensity",label:"星光强度",min:.2,max:2.4,step:.1,value:n.starIntensity,format:Be.starIntensity})}
      </section>

      <!-- 03 Tree Morph, Persistent Photos & Music -->
      <section class="panel-section" aria-label="圣诞树与星河">
        <h2 class="section-heading">03 · 圣诞树与星河</h2>
        <div class="pill-grid-2">
          <button type="button" class="studio-btn ${n.mode==="assembled"?"active":""}" data-mode="assembled">聚合 (SPACE)</button>
          <button type="button" class="studio-btn ${n.mode==="galaxy"?"active":""}" data-mode="galaxy">星河 (Z)</button>
        </div>

        <div class="pill-grid-2">
          <button type="button" id="btn-load-photos" class="studio-btn studio-btn-gold btn-inline">${dx}<span id="photo-btn-label">替换照片 (${n.photoCount})</span></button>
          <button type="button" id="btn-append-photos" class="studio-btn">追加照片</button>
        </div>
        <div class="pill-grid-2">
          <button type="button" id="btn-preview-photo" class="studio-btn">预览照片墙</button>
          <button type="button" id="btn-reset-photos" class="studio-btn">恢复默认插画</button>
        </div>

        <div class="pill-grid-2">
          <button type="button" id="btn-toggle-music" class="studio-btn btn-inline ${n.musicPlaying?"active":""}">${ux}<span id="music-btn-label">${n.musicPlaying?"暂停圣诞音乐":"播放圣诞音乐"}</span></button>
          <button type="button" id="btn-load-audio" class="studio-btn">导入本地 MP3</button>
        </div>
        <div class="pill-grid-2">${a}</div>

        <button type="button" id="btn-celebrate-all" class="studio-btn studio-btn-gold studio-btn-block btn-inline">
          ${Nh}<span>圣诞老人与驯鹿互动欢呼</span>
        </button>

        ${Ye({key:"treeDensity",label:"矩阵密度 (树)",min:1500,max:14e3,step:250,value:n.treeDensity,format:Be.treeDensity})}
        ${Ye({key:"bgDensity",label:"星尘密度 (背景)",min:0,max:1e4,step:250,value:n.bgDensity,format:Be.bgDensity})}
        ${Ye({key:"galaxyBrightness",label:"星河亮度",min:.4,max:2,step:.05,value:n.galaxyBrightness,format:Be.galaxyBrightness})}

        <button type="button" id="btn-lit-fg" class="studio-btn studio-btn-block btn-inline ${n.litForeground?"studio-btn-gold active":""}">
          ${Nh}<span id="lit-fg-label">${n.litForeground?"已点亮树与星空前景":"点亮树与星空前景"}</span>
        </button>
      </section>

      <!-- 04 Galaxy 3D Space -->
      <section class="panel-section" aria-label="星河三维空间">
        <h2 class="section-heading">星河 · 三维空间</h2>
        ${Ye({key:"spread",label:"散开范围",min:.5,max:2,step:.05,value:n.spread,format:Be.spread})}
        ${Ye({key:"flatten",label:"扁平倾斜",min:.4,max:2.2,step:.05,value:n.flatten,format:Be.flatten})}
        ${Ye({key:"orbitTilt",label:"轨道倾斜",min:-45,max:60,step:1,value:n.orbitTilt,format:Be.orbitTilt})}
        ${Ye({key:"lateralTilt",label:"横向倾斜",min:-45,max:45,step:1,value:n.lateralTilt,format:Be.lateralTilt})}
        ${Ye({key:"thickness",label:"上下厚度",min:.3,max:2.2,step:.05,value:n.thickness,format:Be.thickness})}
        ${Ye({key:"depthTravel",label:"纵向穿行深度",min:.5,max:2,step:.05,value:n.depthTravel,format:Be.depthTravel})}
        <button type="button" id="btn-reset-space" class="studio-btn studio-btn-block">恢复当前默认空间参数</button>
      </section>

      <!-- 05 Formation Animation & Fusion -->
      <section class="panel-section" aria-label="成型动画与星空融合">
        <h2 class="section-heading">成型动画 · 星空融合</h2>
        ${Ye({key:"morphDuration",label:"成型时长",min:.8,max:6,step:.2,value:n.morphDuration,format:Be.morphDuration})}
        ${Ye({key:"fusionGlow",label:"融合流光",min:.4,max:2.6,step:.05,value:n.fusionGlow,format:Be.fusionGlow})}
        ${Ye({key:"fallTurns",label:"星尘回落圈数",min:.2,max:3,step:.1,value:n.fallTurns,format:Be.fallTurns})}
        ${Ye({key:"spinTurns",label:"全景紧致旋转圈数",min:.5,max:4.5,step:.1,value:n.spinTurns,format:Be.spinTurns})}
        ${Ye({key:"hueShift",label:"光色彩度调节",min:.4,max:2,step:.05,value:n.hueShift,format:Be.hueShift})}
        ${Ye({key:"ribbonHeight",label:"环绕星带高度",min:.75,max:1.25,step:.02,value:n.ribbonHeight,format:Be.ribbonHeight})}
      </section>
    </div>

    <footer class="panel-footer">
      <button type="button" id="btn-toggle-gesture" class="studio-btn studio-btn-gold studio-btn-block btn-inline">
        ${hx}<span id="gesture-btn-label">开启摄像头手势</span>
      </button>
      <div class="pill-grid-2">
        <button type="button" id="btn-reset-view" class="studio-btn">重置视角</button>
        <button type="button" id="btn-collapse-panel" class="studio-btn">收起面板 (H)</button>
      </div>
      <button type="button" id="btn-mobile-qr" class="studio-btn studio-btn-block desktop-only">
        手机端扫码直连（同 Wi-Fi）
      </button>
    </footer>
  `,i.querySelectorAll("[data-camera]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.camera;t.set({cameraPreset:h}),e.onCameraPreset(h)})}),i.querySelector("#chk-pointer").addEventListener("change",c=>{t.set({pointerEnabled:c.target.checked})}),i.querySelector("#btn-toggle-parade").addEventListener("click",()=>{const c=!t.get().paradeActive;t.set({paradeActive:c}),e.onToast?.(c?"圣诞老人已驾雪橇绕圣诞树巡游":"已暂停雪橇绕树巡游，方便微距静览")}),i.querySelector("#btn-toggle-tour").addEventListener("click",()=>{const c=!t.get().autoTour;t.set({autoTour:c}),e.onToast?.(c?"已开启多视角自动巡览（拖动画面可随时接管）":"已停止多视角自动巡览")}),i.querySelectorAll("[data-time]").forEach(c=>{c.addEventListener("click",()=>t.set({timeOfDay:c.dataset.time}))}),i.querySelectorAll("[data-weather]").forEach(c=>{c.addEventListener("click",()=>{const h=Lh[c.dataset.weather];h&&t.set({weather:h.id,windForce:h.windForce,snowCount:h.snowCount,snowSize:h.snowSize,snowSpeed:h.snowSpeed})})}),i.querySelectorAll("[data-mode]").forEach(c=>{c.addEventListener("click",()=>{t.set({mode:c.dataset.mode}),e.onModeSwitch?.(c.dataset.mode)})}),i.querySelectorAll("[data-slider]").forEach(c=>{c.addEventListener("input",()=>{const h=c.dataset.slider;t.set({[h]:parseFloat(c.value)})})}),i.querySelector("#btn-load-photos").addEventListener("click",()=>e.onLoadPhotos()),i.querySelector("#btn-append-photos").addEventListener("click",()=>e.onAppendPhotos()),i.querySelector("#btn-preview-photo").addEventListener("click",()=>e.onPreviewPhotos()),i.querySelector("#btn-reset-photos").addEventListener("click",()=>e.onResetPhotos()),i.querySelector("#btn-toggle-music").addEventListener("click",()=>e.onToggleMusic()),i.querySelector("#btn-load-audio").addEventListener("click",()=>e.onLoadAudio()),i.querySelector("#btn-celebrate-all").addEventListener("click",()=>e.onCelebrateAll?.()),i.querySelectorAll("[data-track]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.track;t.set({musicTrack:h,musicPlaying:!0}),e.onSelectTrack?.(h)})}),i.querySelector("#btn-lit-fg").addEventListener("click",()=>{t.set({litForeground:!t.get().litForeground})}),i.querySelector("#btn-reset-space").addEventListener("click",()=>{t.set({...Hu}),e.onToast?.("已恢复默认星河三维空间参数")}),i.querySelectorAll("[data-expr]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.expr;t.set({santaExpression:h}),e.onSantaExpression?.(h)})}),i.querySelector("#btn-drawer-close")?.addEventListener("click",()=>{t.set({panelCollapsed:!0})}),i.querySelector("#btn-mobile-qr")?.addEventListener("click",()=>{e.onOpenMobileQr?.()}),i.querySelector("#btn-toggle-gesture").addEventListener("click",()=>e.onToggleGesture()),i.querySelector("#btn-reset-view").addEventListener("click",()=>e.onResetView()),i.querySelector("#btn-collapse-panel").addEventListener("click",()=>{t.set({panelCollapsed:!0})}),t.subscribe((c,h)=>{if("cameraPreset"in h&&i.querySelectorAll("[data-camera]").forEach(u=>{u.classList.toggle("active",u.dataset.camera===c.cameraPreset)}),"pointerEnabled"in h&&(i.querySelector("#chk-pointer").checked=c.pointerEnabled),"paradeActive"in h){const u=i.querySelector("#btn-toggle-parade");u.textContent=c.paradeActive?"巡游中 · 绕树转圈":"已暂停绕树巡游",u.classList.toggle("studio-btn-gold",c.paradeActive),u.classList.toggle("active",c.paradeActive)}if("autoTour"in h){const u=i.querySelector("#btn-toggle-tour");u.textContent=c.autoTour?"停止自动巡览":"多视角自动巡览",u.classList.toggle("active",c.autoTour)}if("timeOfDay"in h&&(i.querySelectorAll("[data-time]").forEach(u=>{u.classList.toggle("active",u.dataset.time===c.timeOfDay)}),i.querySelector("#telemetry-readout").textContent=Gi[c.timeOfDay].telemetry),"weather"in h&&i.querySelectorAll("[data-weather]").forEach(u=>{u.classList.toggle("active",u.dataset.weather===c.weather)}),"mode"in h&&i.querySelectorAll("[data-mode]").forEach(u=>{u.classList.toggle("active",u.dataset.mode===c.mode)}),"photoCount"in h&&(i.querySelector("#photo-btn-label").textContent=`替换照片 (${c.photoCount})`),"musicPlaying"in h){const u=i.querySelector("#btn-toggle-music");i.querySelector("#music-btn-label").textContent=c.musicPlaying?"暂停圣诞音乐":"播放圣诞音乐",u.classList.toggle("active",c.musicPlaying)}if("musicTrack"in h&&i.querySelectorAll("[data-track]").forEach(u=>{u.classList.toggle("active",u.dataset.track===c.musicTrack)}),"litForeground"in h){const u=i.querySelector("#btn-lit-fg");i.querySelector("#lit-fg-label").textContent=c.litForeground?"已点亮树与星空前景":"点亮树与星空前景",u.classList.toggle("studio-btn-gold",c.litForeground),u.classList.toggle("active",c.litForeground)}if("gestureEnabled"in h){const u=i.querySelector("#btn-toggle-gesture");i.querySelector("#gesture-btn-label").textContent=c.gestureEnabled?"关闭摄像头手势":"开启摄像头手势",u.classList.toggle("active",c.gestureEnabled)}"panelCollapsed"in h&&i.classList.toggle("collapsed",c.panelCollapsed),"santaExpression"in h&&i.querySelectorAll("[data-expr]").forEach(u=>{u.classList.toggle("active",u.dataset.expr===c.santaExpression)});for(const u of Object.keys(h))if(u in Be){const d=i.querySelector(`[data-slider="${u}"]`),f=i.querySelector(`[data-val-for="${u}"]`);d&&Number(d.value)!==c[u]&&(d.value=String(c[u])),f&&(f.textContent=Be[u](c[u]))}})}const px=document.getElementById("canvas-root"),Yu=document.getElementById("studio-panel"),qu=document.getElementById("panel-reopen-btn"),$u=document.getElementById("guide-modal-root"),ju=document.getElementById("photo-file-input"),Zu=document.getElementById("photo-append-input"),Ku=document.getElementById("audio-file-input"),Fh=document.getElementById("photo-preview-bar"),mx=document.getElementById("photo-preview-caption"),Oa=document.getElementById("toast-banner"),is=document.getElementById("hover-tooltip"),hc=document.getElementById("drop-overlay"),gx=document.getElementById("dock-cam-label"),Oh=document.getElementById("mobile-cam-label"),Rl=document.getElementById("mobile-drawer-backdrop"),Bh=document.getElementById("m-mode-label"),kh=document.getElementById("m-music-label"),Ll=document.getElementById("m-btn-mode"),Dl=document.getElementById("m-btn-music"),Xs=document.getElementById("mobile-qr-modal"),zh=document.getElementById("qr-svg-box"),_x=document.getElementById("qr-url-text"),vx=document.getElementById("qr-tip-text"),xx=document.getElementById("greeting-overlay"),yx=document.getElementById("greeting-line1"),Mx=document.getElementById("greeting-line2"),te=new Iv,ge=new nx;let Hh=null;function se(i,t=2800){Oa.textContent=i,Oa.classList.add("visible"),clearTimeout(Hh),Hh=setTimeout(()=>{Oa.classList.remove("visible")},t)}const Nn=new Su;Nn.fog=new jl(Gi.night.fogColor,Gi.night.fogDensity);function Ju(i,t){const e=i/Math.max(1,t);return e<.72?60:e<.95?54:46}const Tn=Sr,Je=new Dn(Ju(window.innerWidth,window.innerHeight),window.innerWidth/window.innerHeight,.1,320);Je.position.set(...Yi.main.position);const Te=new av({antialias:!Tn,powerPreference:"high-performance"}),Sx=Tn?1.15:1.5;let Mi=Math.min(window.devicePixelRatio||1,Sx);Te.setPixelRatio(Mi);Te.setSize(window.innerWidth,window.innerHeight);Te.toneMapping=Bl;Te.toneMappingExposure=Gi.night.exposure+(Tn?.06:0);Te.shadowMap.enabled=!Tn;Te.shadowMap.autoUpdate=!1;Te.shadowMap.type=$h;px.appendChild(Te.domElement);function wx(i){const t=new Su,e=new j(new fe(40,24,16),new bi({color:"#102140",side:vn}));t.add(e);const n=new bi({color:"#ffcf78"});[[10,8,12],[-12,6,8],[0,14,-10]].forEach(([a,l,c])=>{const h=new j(new In(5,5),n);h.position.set(a,l,c),h.lookAt(0,0,0),t.add(h)});const s=new j(new In(14,6),new bi({color:"#388e9c"}));s.position.set(0,16,-14),s.lookAt(0,0,0),t.add(s);const r=new Cl(i),o=r.fromScene(t,.04);return r.dispose(),o.texture}Nn.environment=wx(Te);Nn.environmentIntensity=.32;let Kn=null,nr=null;if(!Tn){const i=new Vn(Math.floor(window.innerWidth*Mi),Math.floor(window.innerHeight*Mi),{type:li,samples:2});Kn=new Av(Te,i),Kn.setPixelRatio(Mi),Kn.setSize(window.innerWidth,window.innerHeight),Kn.addPass(new Cv(Nn,Je)),nr=new er(new rt(Math.max(1,Math.floor(window.innerWidth*.5)),Math.max(1,Math.floor(window.innerHeight*.5))),.22,.38,.96),Kn.addPass(nr),Kn.addPass(new Lv)}const Ie=new cv(Je,Te.domElement);Ie.target.set(...Yi.main.target);Ie.enableDamping=!0;Ie.dampingFactor=.055;Ie.enablePan=!0;Ie.panSpeed=.85;Ie.zoomSpeed=1.15;Ie.maxPolarAngle=Math.PI*.495;Ie.minDistance=1.15;Ie.maxDistance=68;Ie.update();const Il=new xp("#96beee","#283d5e",.55);Nn.add(Il);const En=new Sp("#b9d8ff",.85);En.position.set(-18,26,18);En.castShadow=!Tn;En.shadow.mapSize.set(1024,1024);En.shadow.camera.near=2;En.shadow.camera.far=75;En.shadow.camera.left=-22;En.shadow.camera.right=22;En.shadow.camera.top=22;En.shadow.camera.bottom=-22;En.shadow.bias=-5e-4;En.shadow.normalBias=.025;Nn.add(En);const Qu=Math.min(Tn?4:16,Te.capabilities.getMaxAnisotropy()||4),uc=Gv(Qu),zr=Vv(Nn,uc,{isMobile:Tn}),Gn=Wv(Nn,uc,{isMobile:Tn}),ir=Xv(Nn,uc,{isMobile:Tn}),me=ex(Nn,Je,{onCountChange:i=>te.set({photoCount:i}),onAutoLoaded:i=>se(i),onPreviewChange:(i,t,e)=>{i<0?Fh.classList.add("hidden"):(mx.textContent=`${e} · ${i+1} / ${t}`,Fh.classList.remove("hidden"))}},Qu);let wn=null,br=null,ss=null,Er=null,Po=0;function td(i){const t=Yi[i];if(!t)return null;if(t.tracking==="caravan"){const e=Gn.getCaravanWorldState(),n=new Me().makeRotationY(e.rotationY),s=new P(...t.offset).applyMatrix4(n),r=new P(...t.targetOffset).applyMatrix4(n);return{pos:e.position.clone().add(s),target:e.position.clone().add(r),caravanPos:e.position.clone(),caravanRotY:e.rotationY}}return{pos:new P(...t.position),target:new P(...t.target),caravanPos:null,caravanRotY:null}}function hs(i){const t=Yi[i];if(!t)return;const e=td(i);e&&(br=t.tracking==="caravan"?i:null,ss=e.caravanPos,Er=e.caravanRotY,gx.textContent=t.label,Oh&&(Oh.textContent=t.label),wn={presetId:i,startPos:Je.position.clone(),startTarget:Ie.target.clone(),endPos:e.pos,endTarget:e.target,startTime:performance.now(),durationMs:950})}function Yo(i){wn=null;const t=Je.position.clone().sub(Ie.target),e=t.length(),n=Ve.clamp(e*i,Ie.minDistance,Ie.maxDistance);t.setLength(n),Je.position.copy(Ie.target).add(t)}Ie.addEventListener("start",()=>{wn=null,te.get().autoTour&&te.set({autoTour:!1})});function ed(i){const t=Gi[i.timeOfDay]||Gi.night;Nn.fog.color.set(t.fogColor),Nn.fog.density=t.fogDensity,Il.color.set(t.ambientColor),Il.intensity=t.ambientIntensity,En.color.set(t.sunColor),En.intensity=t.sunIntensity,En.position.set(...t.sunPos),Te.toneMappingExposure=t.exposure+(Tn?.06:0),Ie.enabled=i.pointerEnabled,nr&&(nr.strength=Ve.clamp(.16+i.starIntensity*.08+(i.litForeground?.04:-.04),.1,.34)),zr.applyState(i,t),ir.applyState(i)}function dc(i){const t=window.innerWidth<=768;if(Yu.classList.toggle("collapsed",i.panelCollapsed),qu.classList.toggle("hidden",!i.panelCollapsed),Rl&&Rl.classList.toggle("hidden",!t||i.panelCollapsed),Bh&&Ll){const e=i.mode==="galaxy";Bh.textContent=e?"聚合":"星河",Ll.classList.toggle("active",e)}kh&&Dl&&(kh.textContent=i.musicPlaying?"暂停":"音乐",Dl.classList.toggle("active",i.musicPlaying))}ed(te.get());dc(te.get());te.subscribe((i,t)=>{ed(i),("panelCollapsed"in t||"mode"in t||"musicPlaying"in t)&&dc(i)});const ei=Object.keys(Yi);let Ul=0,Ro=0;const Ys=new lx({videoEl:document.getElementById("gesture-video"),canvasEl:document.getElementById("gesture-canvas"),statusEl:document.getElementById("gesture-status"),legendEl:document.getElementById("gesture-legend"),pipEl:document.getElementById("gesture-pip"),waitHintEl:document.getElementById("gesture-wait-hint"),fillLightEl:document.getElementById("gesture-fill-light"),fillBtnEl:document.getElementById("gesture-fill-btn"),switchBtnEl:document.getElementById("gesture-switch-btn"),onPromptPermission:()=>{se("请先点击浏览器左上角弹窗中的「访问网站时允许」才能开启手势",8500)},onStateChange:i=>te.set({gestureEnabled:i}),onRotateVelocity:i=>{Ul=i,Math.abs(i)>.08&&(wn=null)},onGesture:i=>{i==="palm"?te.get().mode!=="galaxy"?(te.set({mode:"galaxy"}),ge.playChime([72,76,79,84]),se("张掌手势 · 星河已散开")):(Gn.celebrateAll(),se("已处于星河模式 · 握拳可聚合成圣诞树")):i==="fist"?te.get().mode!=="assembled"?(me.closePreview(),te.set({mode:"assembled"}),ge.playChime([84,79,76,72]),se("握拳手势 · 圣诞树聚合")):se("已聚合成圣诞树 · 张开手掌可散开成星河"):i==="pinch"?me.getActiveIndex()<0?(me.focusPhoto(0),ge.playChime([79,84]),se("捏合手势 · 预览金框照片")):(me.closePreview(),se("捏合手势 · 已放回照片")):i==="peace"&&(me.getActiveIndex()>=0?(me.nextPhoto(),ge.playChime([81,86]),se("V手势 · 切换下一张照片")):sr(1))}});document.getElementById("gesture-fill-btn").addEventListener("click",()=>{const i=Ys.toggleFillLight();se(i?"已开启柔和屏幕补光 · 请把完整手掌举到屏幕光前 30-50cm 处":"已关闭屏幕补光")});document.getElementById("gesture-switch-btn").addEventListener("click",async()=>{try{const i=await Ys.switchCamera();i&&se(`已切换摄像头：${i}`)}catch{se("切换摄像头失败，请确认设备未被其他程序占用")}});document.getElementById("gesture-stop-btn").addEventListener("click",()=>{Ys.stop(),se("已关闭摄像头手势")});fx(Yu,te,{onCameraPreset:i=>{me.closePreview(),hs(i)},onModeSwitch:i=>{ge.playChime(i==="galaxy"?[72,76,79,84]:[84,79,76,72]),se(i==="galaxy"?"星河散开 (Z)":"圣诞树聚合 (SPACE)")},onLoadPhotos:()=>ju.click(),onAppendPhotos:()=>Zu.click(),onPreviewPhotos:()=>{me.getActiveIndex()>=0?me.nextPhoto():(me.focusPhoto(0),ge.playChime([79,84]))},onResetPhotos:async()=>{await me.resetToDefaultPhotos(),se("已恢复默认 6 张冬日插画")},onToggleMusic:()=>{const i=ge.toggle();te.set({musicPlaying:i});const t=ge.customName||kr[te.get().musicTrack]?.label||"圣诞传统音乐";se(i?`正在播放：${t}`:"已暂停背景音乐")},onSelectTrack:i=>{ge.setTrack(i),ge.start();const t=kr[i]?.label||"圣诞传统音乐";se(`切换传统圣诞曲目：${t}`)},onCelebrateAll:()=>{Gn.celebrateAll(),ge.playSleighBells(),ge.playSantaCheer(),se("圣诞老人开怀大笑并挥手致意，三只驯鹿齐声摇响铃铛！")},onSantaExpression:i=>{const t=ac[i]?.label||i;i==="laugh"&&ge.playSantaCheer(),te.get().cameraPreset!=="santaFace"&&te.get().cameraPreset!=="sleighDetail"?(te.set({cameraPreset:"santaFace"}),hs("santaFace"),se(`已拉近至圣诞老人面部特写 · 当前表情：${t}`)):se(`圣诞老人表情已切换：${t}`)},onOpenMobileQr:()=>Ex(),onLoadAudio:()=>Ku.click(),onToggleGesture:async()=>{if(Ys.active){Ys.stop(),se("已关闭摄像头手势");return}try{await Ys.start()&&se("摄像头手势已就绪：张掌散开 / 握拳聚合 / 捏合看照片 / V字切换")}catch(i){se(i?.message||"摄像头手势启动失败，请在 Chrome / Edge 打开并允许摄像头权限",5600)}},onResetView:()=>{me.closePreview(),te.set({cameraPreset:"main"}),hs("main"),se("已重置到圣诞主景视角")},onToast:se});cx($u,()=>{ge.setTrack(te.get().musicTrack),ge.start(),te.set({musicPlaying:!0}),Gn.celebrateAll(),se("正在播放传统圣诞音乐《铃儿响叮当》联奏 · 点击圣诞老人或驯鹿可互动")});qu.addEventListener("click",()=>te.set({panelCollapsed:!1}));function sr(i){me.closePreview();const t=ei.indexOf(te.get().cameraPreset),e=ei[(t+i+ei.length)%ei.length];te.set({cameraPreset:e}),hs(e),se(`已切换视角：${Yi[e].label}`)}document.getElementById("dock-prev-cam").addEventListener("click",()=>sr(-1));document.getElementById("dock-next-cam").addEventListener("click",()=>sr(1));document.getElementById("dock-zoom-in").addEventListener("click",()=>Yo(.76));document.getElementById("dock-zoom-out").addEventListener("click",()=>Yo(1.3));document.getElementById("mobile-cam-pill")?.addEventListener("click",()=>sr(1));Rl?.addEventListener("click",()=>te.set({panelCollapsed:!0}));Ll?.addEventListener("click",()=>{const i=te.get().mode==="galaxy"?"assembled":"galaxy";i==="assembled"&&me.closePreview(),te.set({mode:i}),ge.playChime(i==="galaxy"?[72,76,79,84]:[84,79,76,72]),se(i==="galaxy"?"已散开成 3D 漫天星河":"已聚合成圣诞树")});document.getElementById("m-btn-santa")?.addEventListener("click",()=>{if(me.closePreview(),te.get().cameraPreset==="santaFace"){const t=["laugh","wink","wonder","warm","auto"],e=t.indexOf(te.get().santaExpression),n=t[(e+1)%t.length];te.set({santaExpression:n}),n==="laugh"&&ge.playSantaCheer(),se(`圣诞老人切换表情：${ac[n].label}`)}else te.set({cameraPreset:"santaFace",santaExpression:"laugh"}),hs("santaFace"),ge.playSantaCheer(),se("圣诞老人面部特写 · 再点一次可切换表情")});document.getElementById("m-btn-cheer")?.addEventListener("click",()=>{Gn.celebrateAll(),ge.playSleighBells(),ge.playSantaCheer(),se("圣诞老人开怀挥手，驯鹿摇响雪橇铃！")});Dl?.addEventListener("click",()=>{const i=ge.toggle();te.set({musicPlaying:i});const t=ge.customName||kr[te.get().musicTrack]?.label||"圣诞传统音乐";se(i?`正在播放：${t}`:"已暂停背景音乐")});document.getElementById("m-btn-panel")?.addEventListener("click",()=>{te.set({panelCollapsed:!te.get().panelCollapsed})});let Nl=window.location.origin+"/";function bx(i){try{const t=cr(0,"M");return t.addData(i),t.make(),t.createSvgTag({cellSize:5,margin:2,scalable:!0})}catch{return"<span>二维码生成失败</span>"}}async function Ex(){if(!Xs)return;Xs.classList.remove("hidden"),zh.textContent="正在获取局域网地址…";let i=window.location.href,t="手机与电脑连同一个 Wi-Fi（或手机开热点给电脑连），直接用微信/系统相机扫码即可全屏触控体验！也可直接把桌面「圣诞树-直接打开版.html」发到手机用浏览器离线打开。";const e=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"||/^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|100\.)/.test(window.location.hostname);if(window.location.protocol.startsWith("http")&&e)try{const n=await fetch("/api/lan",{cache:"no-store"});if(n.ok&&n.headers.get("content-type")?.includes("application/json")){const s=await n.json();s?.url&&(i=s.url)}}catch{}else window.location.protocol.startsWith("http")?t="当前已是公网 HTTPS 网址！发给朋友或直接用微信 / 手机相机扫码即可免下载打开，电脑与手机端均支持完整功能与摄像头手势！":t="当前为单文件离线打开模式：可直接把此 HTML 文件发送到手机，用 Safari / Edge / Chrome 打开即可完整体验手机端触控版！";Nl=i,_x.textContent=i,vx.textContent=t,zh.innerHTML=bx(i)}document.getElementById("qr-close-btn")?.addEventListener("click",()=>Xs?.classList.add("hidden"));Xs?.addEventListener("click",i=>{i.target===Xs&&Xs.classList.add("hidden")});document.getElementById("qr-copy-btn")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(Nl),se("已复制手机端访问地址")}catch{se(`请手动复制：${Nl}`)}});document.getElementById("btn-prev-photo").addEventListener("click",()=>{me.prevPhoto(),ge.playChime([77,81])});document.getElementById("btn-next-photo").addEventListener("click",()=>{me.nextPhoto(),ge.playChime([79,84])});document.getElementById("btn-close-photo").addEventListener("click",()=>me.closePreview());ju.addEventListener("change",async i=>{const t=await me.loadUserPhotos(i.target.files,{append:!1});i.target.value="",t>0&&(ge.playChime([74,79,83,86]),se(`已导入并保存 ${t} 张照片，刷新页面也会自动保留`))});Zu.addEventListener("change",async i=>{const t=await me.loadUserPhotos(i.target.files,{append:!0});i.target.value="",t>0&&(ge.playChime([74,79,83,86]),se(`已追加 ${t} 张照片并自动保存`))});let Rr=0;window.addEventListener("dragenter",i=>{i.dataTransfer?.types?.includes("Files")&&(i.preventDefault(),Rr++,hc.classList.remove("hidden"))});window.addEventListener("dragover",i=>{i.dataTransfer?.types?.includes("Files")&&i.preventDefault()});window.addEventListener("dragleave",()=>{Rr=Math.max(0,Rr-1),Rr===0&&hc.classList.add("hidden")});window.addEventListener("drop",async i=>{i.preventDefault(),Rr=0,hc.classList.add("hidden");const t=i.dataTransfer?.files;if(!t||!t.length)return;const e=await me.loadUserPhotos(t,{append:!0});e>0&&(ge.playChime([74,79,83,86]),se(`已将拖入的 ${e} 张照片挂上圣诞树并自动保存`))});Ku.addEventListener("change",i=>{const t=i.target.files?.[0];if(i.target.value="",t){const e=ge.loadCustomAudio(t);te.set({musicPlaying:!0}),se(`已载入并播放：${e}`)}});xx.addEventListener("dblclick",()=>{const i=`${te.get().greetingLine1} | ${te.get().greetingLine2}`,t=window.prompt("自定义右上角祝福语（用 | 分隔两行）：",i);if(t&&t.trim()){const e=t.split("|").map(r=>r.trim()),n=e[0]||"Merry",s=e[1]??"";yx.textContent=n,Mx.textContent=s,te.set({greetingLine1:n,greetingLine2:s})}});const Gh=new ic,Ba=new rt,Tx=[ir.crownStar,...zr.cabinHitMeshes];function nd(i,t){const e=Te.domElement.getBoundingClientRect();Ba.x=(i-e.left)/e.width*2-1,Ba.y=-((t-e.top)/e.height)*2+1,Gh.setFromCamera(Ba,Je);const n=Gh.intersectObjects(Tx,!1);return n.length>0?{object:n[0].object,point:n[0].point.clone()}:null}let ks=null;Te.domElement.addEventListener("pointerdown",i=>{ks={x:i.clientX,y:i.clientY}});let Vh=0;Te.domElement.addEventListener("pointermove",i=>{if(Tn||i.pointerType==="touch"||!te.get().pointerEnabled||ks){is.classList.add("hidden");return}const t=performance.now();if(t-Vh<50)return;Vh=t;let e="";if(me.pickAtClientPoint(i.clientX,i.clientY,Te.domElement)>=0)e="点击放大预览金色相框照片";else{const n=Gn.pickInteractiveAt(i.clientX,i.clientY,Je,Te.domElement);if(n?.meta)e=n.meta.hoverLabel||`点击与 ${n.meta.name} 互动`;else{const s=nd(i.clientX,i.clientY);s?.object?.userData?.interactiveStar?e="点击点亮伯利恒之星":s?.object?.userData?.interactiveCabin&&(e="点击为原木小屋壁炉加柴")}}Te.domElement.style.cursor=e?"pointer":"grab",e?(is.textContent=e,is.style.left=`${i.clientX}px`,is.style.top=`${i.clientY}px`,is.classList.remove("hidden")):is.classList.add("hidden")});Te.domElement.addEventListener("pointerleave",()=>{is.classList.add("hidden")});Te.domElement.addEventListener("pointerup",i=>{if(!ks||!te.get().pointerEnabled)return;const t=Math.hypot(i.clientX-ks.x,i.clientY-ks.y);if(ks=null,t>6)return;const e=me.pickAtClientPoint(i.clientX,i.clientY,Te.domElement);if(e>=0){me.getActiveIndex()===e?me.nextPhoto():me.focusPhoto(e),ge.playChime([79,84]);return}if(me.getActiveIndex()>=0){me.closePreview();return}const n=Gn.pickInteractiveAt(i.clientX,i.clientY,Je,Te.domElement);if(n){const r=Gn.triggerInteraction(n.meta,n.point);r&&(r.sound==="santa"?ge.playSantaCheer():r.sound==="bells"&&ge.playSleighBells(),se(r.message));return}const s=nd(i.clientX,i.clientY);s&&(s.object.userData.interactiveStar?(ir.triggerStarWish(),Gn.emitSparkles(s.point,36,["#fff6c4","#ffd166","#ffffff","#7cf5e0"]),ge.playChime([72,76,79,84,88]),se("伯利恒之星被点亮，冬夜心愿已随星光洒满山谷")):s.object.userData.interactiveCabin&&(zr.triggerCabinWarmth(),Gn.emitSparkles(s.point,24,["#ffcf70","#ff944d","#fff4cc"]),ge.playChime([69,74,77,81]),se("原木小屋的壁炉加了新柴，暖光照亮了整片雪坡")))});window.addEventListener("keydown",i=>{if(!(i.target&&(i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA"))&&!($u.children.length>0)){if(i.code==="Space")i.preventDefault(),me.closePreview(),te.set({mode:"assembled"}),ge.playChime([84,79,76,72]),se("圣诞树聚合 (SPACE)");else if(i.key==="z"||i.key==="Z")i.preventDefault(),te.set({mode:"galaxy"}),ge.playChime([72,76,79,84]),se("星河散开 (Z)");else if(i.key==="Escape")me.closePreview();else if(i.key==="h"||i.key==="H")te.set({panelCollapsed:!te.get().panelCollapsed});else if(i.key==="ArrowRight"&&me.getActiveIndex()>=0)me.nextPhoto();else if(i.key==="ArrowLeft"&&me.getActiveIndex()>=0)me.prevPhoto();else if(i.key==="[")sr(-1);else if(i.key==="]")sr(1);else if(i.key==="="||i.key==="+")Yo(.78);else if(i.key==="-")Yo(1.28);else if(i.key>="1"&&i.key<="9"){const t=Number(i.key)-1;ei[t]&&(me.closePreview(),te.set({cameraPreset:ei[t]}),hs(ei[t]),se(`已切换视角：${Yi[ei[t]].label}`))}}});function Fl(i){Mi=i;const t=window.innerWidth,e=window.innerHeight;Te.setPixelRatio(i),Te.setSize(t,e),Kn&&nr&&(Kn.setPixelRatio(i),Kn.setSize(t,e),nr.setSize(Math.max(1,Math.floor(t*.5)),Math.max(1,Math.floor(e*.5)))),zr.setPixelRatio(i),ir.setPixelRatio(i)}window.addEventListener("resize",()=>{const i=window.innerWidth,t=window.innerHeight,e=Tn||i<=768?1.15:1.5,n=Math.min(window.devicePixelRatio||1,e);Je.aspect=i/t,Je.fov=Ju(i,t),Je.updateProjectionMatrix(),Fl(n),dc(te.get())});const Wh=new Iu,Xh=new P(0,1,0),ka=new P,Lo=new P;let Yh=0,Do=0,Io=0;function id(){requestAnimationFrame(id);const i=Wh.getDelta(),t=Math.min(i,.05),e=Wh.elapsedTime,n=te.get();if(Yh++,Do+=i,Io++,Io>=45&&Do>.4){const o=Io/Do,a=Tn?.85:1,l=Math.min(window.devicePixelRatio||1,Tn?1.15:1.5);o<46&&Mi>a+.04?Fl(Math.max(a,Number((Mi-.1).toFixed(2)))):o>57&&Mi<l-.04&&Fl(Math.min(l,Number((Mi+.08).toFixed(2)))),Do=0,Io=0}zr.update(e,t,n),ir.update(e,t,n);const s=ir.getMorphProgress();if(Gn.update(e,t,s,n),n.autoTour){if(Po+=t,Po>6.8){Po=0;const o=ei.indexOf(n.cameraPreset),a=ei[(o+1)%ei.length];te.set({cameraPreset:a}),hs(a)}}else Po=0;if(wn){const o=Math.min(1,(performance.now()-wn.startTime)/wn.durationMs),a=o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2;if(br===wn.presetId){const l=td(br);l&&(wn.endPos.copy(l.pos),wn.endTarget.copy(l.target),ss=l.caravanPos,Er=l.caravanRotY)}Je.position.lerpVectors(wn.startPos,wn.endPos,a),Ie.target.lerpVectors(wn.startTarget,wn.endTarget,a),o>=1&&(wn=null)}else if(br){const o=Gn.getCaravanWorldState();if(ss&&(ka.subVectors(o.position,ss),Je.position.add(ka),Ie.target.add(ka),br==="santaFace"&&Er!==null)){let a=o.rotationY-Er;a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2),Math.abs(a)>1e-5&&(Lo.subVectors(Je.position,Ie.target).applyAxisAngle(Xh,a),Je.position.copy(Ie.target).add(Lo))}ss?ss.copy(o.position):ss=o.position.clone(),Er=o.rotationY}const r=1-Math.exp(-12*t);Ro+=(Ul-Ro)*r,Math.abs(Ro)>.004&&(Lo.subVectors(Je.position,Ie.target).applyAxisAngle(Xh,Ro*t),Je.position.copy(Ie.target).add(Lo)),Ul*=Math.exp(-4.5*t),Ie.update(),me.update(e,t,s,n),Te.shadowMap.enabled&&(Yh&1)===1&&(Te.shadowMap.needsUpdate=!0),Kn?Kn.render():Te.render(Nn,Je)}id();
