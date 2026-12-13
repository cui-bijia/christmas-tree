(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xl="174",ms={ROTATE:0,DOLLY:1,PAN:2},ds={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qu=0,Xl=1,Yu=2,Rh=1,ju=2,Jn=3,ii=0,rn=1,nn=2,pi=0,Ui=1,Se=2,ql=3,Yl=4,$u=5,Ri=100,Zu=101,Ku=102,Ju=103,Qu=104,td=200,ed=201,nd=202,id=203,go=204,vo=205,sd=206,rd=207,ad=208,od=209,ld=210,cd=211,hd=212,ud=213,dd=214,_o=0,xo=1,yo=2,Ms=3,Mo=4,So=5,bo=6,wo=7,Ph=0,fd=1,pd=2,mi=0,md=1,gd=2,vd=3,Lh=4,_d=5,xd=6,yd=7,Dh=300,Ss=301,bs=302,Eo=303,To=304,xa=306,Ao=1e3,Li=1001,Co=1002,xn=1003,Md=1004,fr=1005,Nn=1006,wa=1007,Di=1008,si=1009,Ih=1010,Uh=1011,er=1012,yl=1013,Ni=1014,On=1015,hr=1016,Ml=1017,Sl=1018,ws=1020,Fh=35902,Nh=1021,Oh=1022,Ln=1023,Bh=1024,zh=1025,gs=1026,Es=1027,bl=1028,wl=1029,kh=1030,El=1031,Tl=1033,ta=33776,ea=33777,na=33778,ia=33779,Ro=35840,Po=35841,Lo=35842,Do=35843,Io=36196,Uo=37492,Fo=37496,No=37808,Oo=37809,Bo=37810,zo=37811,ko=37812,Ho=37813,Go=37814,Vo=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,jo=37820,$o=37821,sa=36492,Zo=36494,Ko=36495,Hh=36283,Jo=36284,Qo=36285,tl=36286,Sd=3200,bd=3201,Gh=0,wd=1,fi="",cn="srgb",Ts="srgb-linear",ha="linear",xe="srgb",qi=7680,jl=519,Ed=512,Td=513,Ad=514,Vh=515,Cd=516,Rd=517,Pd=518,Ld=519,el=35044,$l="300 es",ti=2e3,ua=2001;class Vi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zl=1234567;const vs=Math.PI/180,nr=180/Math.PI;function kn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Al(i,t){return(i%t+t)%t}function Dd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Id(i,t,e){return i!==t?(e-i)/(t-i):0}function Ys(i,t,e){return(1-e)*i+e*t}function Ud(i,t,e,n){return Ys(i,t,1-Math.exp(-e*n))}function Fd(i,t=1){return t-Math.abs(Al(i,t*2)-t)}function Nd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Od(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zd(i,t){return i+Math.random()*(t-i)}function kd(i){return i*(.5-Math.random())}function Hd(i){i!==void 0&&(Zl=i);let t=Zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gd(i){return i*vs}function Vd(i){return i*nr}function Wd(i){return(i&i-1)===0&&i!==0}function Xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yd(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Wh={DEG2RAD:vs,RAD2DEG:nr,generateUUID:kn,clamp:Jt,euclideanModulo:Al,mapLinear:Dd,inverseLerp:Id,lerp:Ys,damp:Ud,pingpong:Fd,smoothstep:Nd,smootherstep:Od,randInt:Bd,randFloat:zd,randFloatSpread:kd,seededRandom:Hd,degToRad:Gd,radToDeg:Vd,isPowerOfTwo:Wd,ceilPowerOfTwo:Xd,floorPowerOfTwo:qd,setQuaternionFromProperEuler:Yd,normalize:ve,denormalize:Pn};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,s,r,a,o,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],w=s[1],b=s[4],M=s[7],D=s[2],P=s[5],A=s[8];return r[0]=a*v+o*w+l*D,r[3]=a*m+o*b+l*P,r[6]=a*f+o*M+l*A,r[1]=c*v+h*w+u*D,r[4]=c*m+h*b+u*P,r[7]=c*f+h*M+u*A,r[2]=d*v+p*w+g*D,r[5]=d*m+p*b+g*P,r[8]=d*f+p*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new $t;function Xh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jd(){const i=da("canvas");return i.style.display="block",i}const Kl={};function Ai(i){i in Kl||(Kl[i]=!0,console.warn(i))}function $d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){const i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?ha:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:ha,toXYZ:Jl,fromXYZ:Ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Jl,fromXYZ:Ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}const de=Jd();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class Qd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=da("canvas")),Yi.width=t.width,Yi.height=t.height;const n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=da("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tf=0;class Cl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ta(s[a].image)):r.push(Ta(s[a]))}else r=Ta(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ef=0;class Ke extends Vi{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=Li,s=Li,r=Nn,a=Di,o=Ln,l=si,c=Ke.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=kn(),this.name="",this.source=new Cl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ao:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ao:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Dh;Ke.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(p+1)/2,D=(f+1)/2,P=(h+d)/4,A=(u+v)/4,L=(g+m)/4;return b>M&&b>D?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=P/n,r=A/n):M>D?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=P/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=A/r,s=L/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nf extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends nf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qh extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sf extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*v,w=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const D=Math.sqrt(b),P=Math.atan2(D,f*w);m=Math.sin(m*P)/D,o=Math.sin(o*P)/D}const M=o*w;if(l=l*m+d*M,c=c*m+p*M,h=h*m+g*M,u=u*m+v*M,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Aa.copy(this).projectOnVector(t),this.sub(Aa)}reflect(t){return this.sub(Aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Aa=new C,tc=new ri;class Wi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),mr.subVectors(this.max,Is),ji.subVectors(t.a,Is),$i.subVectors(t.b,Is),Zi.subVectors(t.c,Is),ai.subVectors($i,ji),oi.subVectors(Zi,$i),Mi.subVectors(ji,Zi);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Mi.z,Mi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Mi.z,0,-Mi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Mi.y,Mi.x,0];return!Ca(e,ji,$i,Zi,mr)||(e=[1,0,0,0,1,0,0,0,1],!Ca(e,ji,$i,Zi,mr))?!1:(gr.crossVectors(ai,oi),e=[gr.x,gr.y,gr.z],Ca(e,ji,$i,Zi,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Yn=[new C,new C,new C,new C,new C,new C,new C,new C],Tn=new C,pr=new Wi,ji=new C,$i=new C,Zi=new C,ai=new C,oi=new C,Mi=new C,Is=new C,mr=new C,gr=new C,Si=new C;function Ca(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);const o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const rf=new Wi,Us=new C,Ra=new C;class Xi{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Ra)),this.expandByPoint(Us.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new C,Pa=new C,vr=new C,li=new C,La=new C,_r=new C,Da=new C;class ur{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pa.copy(t).add(e).multiplyScalar(.5),vr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(Pa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(vr),o=li.dot(this.direction),l=-li.dot(vr),c=li.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pa).addScaledVector(vr,d),p}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){La.subVectors(e,t),_r.subVectors(n,t),Da.crossVectors(La,_r);let a=this.direction.dot(Da),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,t);const l=o*this.direction.dot(_r.crossVectors(li,_r));if(l<0)return null;const c=o*this.direction.dot(La.cross(li));if(c<0||l+c>a)return null;const h=-o*li.dot(Da);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,v,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),a=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,of)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),ci.crossVectors(n,pn),ci.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),ci.crossVectors(n,pn)),ci.normalize(),xr.crossVectors(pn,ci),s[0]=ci.x,s[4]=xr.x,s[8]=pn.x,s[1]=ci.y,s[5]=xr.y,s[9]=pn.y,s[2]=ci.z,s[6]=xr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],w=n[3],b=n[7],M=n[11],D=n[15],P=s[0],A=s[4],L=s[8],S=s[12],_=s[1],R=s[5],V=s[9],F=s[13],k=s[2],I=s[6],U=s[10],H=s[14],B=s[3],Z=s[7],K=s[11],ut=s[15];return r[0]=a*P+o*_+l*k+c*B,r[4]=a*A+o*R+l*I+c*Z,r[8]=a*L+o*V+l*U+c*K,r[12]=a*S+o*F+l*H+c*ut,r[1]=h*P+u*_+d*k+p*B,r[5]=h*A+u*R+d*I+p*Z,r[9]=h*L+u*V+d*U+p*K,r[13]=h*S+u*F+d*H+p*ut,r[2]=g*P+v*_+m*k+f*B,r[6]=g*A+v*R+m*I+f*Z,r[10]=g*L+v*V+m*U+f*K,r[14]=g*S+v*F+m*H+f*ut,r[3]=w*P+b*_+M*k+D*B,r[7]=w*A+b*R+M*I+D*Z,r[11]=w*L+b*V+M*U+D*K,r[15]=w*S+b*F+M*H+D*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],w=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,b=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,M=h*v*c-g*u*c+g*o*p-a*v*p-h*o*f+a*u*f,D=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,P=e*w+n*b+s*M+r*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/P;return t[0]=w*A,t[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*A,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*A,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*A,t[4]=b*A,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*A,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*A,t[8]=M*A,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*f-e*u*f)*A,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*f+e*o*f)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*A,t[12]=D*A,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*A,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,m=a*u,f=o*u,w=l*c,b=l*h,M=l*u,D=n.x,P=n.y,A=n.z;return s[0]=(1-(v+f))*D,s[1]=(p+M)*D,s[2]=(g-b)*D,s[3]=0,s[4]=(p-M)*P,s[5]=(1-(d+f))*P,s[6]=(m+w)*P,s[7]=0,s[8]=(g+b)*A,s[9]=(m-w)*A,s[10]=(1-(d+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ki.set(s[0],s[1],s[2]).length();const a=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);const c=1/r,h=1/a,u=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ti){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(o===ti)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ua)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,p=(n+s)*h;let g,v;if(o===ti)g=(a+r)*u,v=-2*u;else if(o===ua)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ki=new C,An=new me,af=new C(0,0,0),of=new C(1,1,1),ci=new C,xr=new C,pn=new C,ec=new me,nc=new ri;class Hn{constructor(t=0,e=0,n=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nc.setFromEuler(this),this.setFromQuaternion(nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Rl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lf=0;const ic=new C,Ji=new ri,$n=new me,yr=new C,Fs=new C,cf=new C,hf=new ri,sc=new C(1,0,0),rc=new C(0,1,0),ac=new C(0,0,1),oc={type:"added"},uf={type:"removed"},Qi={type:"childadded",child:null},Ia={type:"childremoved",child:null};class Fe extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new C,e=new Hn,n=new ri,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new $t}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(sc,t)}rotateY(t){return this.rotateOnAxis(rc,t)}rotateZ(t){return this.rotateOnAxis(ac,t)}translateOnAxis(t,e){return ic.copy(t).applyQuaternion(this.quaternion),this.position.add(ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sc,t)}translateY(t){return this.translateOnAxis(rc,t)}translateZ(t){return this.translateOnAxis(ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Fs,yr,this.up):$n.lookAt(yr,Fs,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix($n),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),Ia.child=t,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new C(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new C,Zn=new C,Ua=new C,Kn=new C,ts=new C,es=new C,lc=new C,Fa=new C,Na=new C,Oa=new C,Ba=new Me,za=new Me,ka=new Me;class _n{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),Zn.subVectors(n,e),Ua.subVectors(t,e);const a=Cn.dot(Cn),o=Cn.dot(Zn),l=Cn.dot(Ua),c=Zn.dot(Zn),h=Zn.dot(Ua),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(t,e),za.fromBufferAttribute(t,n),ka.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ba,r.x),a.addScaledVector(za,r.y),a.addScaledVector(ka,r.z),a}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),Zn.subVectors(t,e),Cn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Cn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ts.subVectors(s,n),es.subVectors(r,n),Fa.subVectors(t,n);const l=ts.dot(Fa),c=es.dot(Fa);if(l<=0&&c<=0)return e.copy(n);Na.subVectors(t,s);const h=ts.dot(Na),u=es.dot(Na);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ts,a);Oa.subVectors(t,r);const p=ts.dot(Oa),g=es.dot(Oa);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(es,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return lc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(lc,o);const f=1/(m+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(ts,a).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Ha(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Al(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ha(a,r,t+1/3),this.g=Ha(a,r,t),this.b=Ha(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const n=Yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return de.fromWorkingColorSpace($e.copy(this),t),Math.round(Jt($e.r*255,0,255))*65536+Math.round(Jt($e.g*255,0,255))*256+Math.round(Jt($e.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace($e.copy(this),e);const n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=cn){de.fromWorkingColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,s=$e.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Mr);const n=Ys(hi.h,Mr.h,e),s=Ys(hi.s,Mr.s,e),r=Ys(hi.l,Mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new ht;ht.NAMES=Yh;let df=0;class vi extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Ui,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=vo,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==vo&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bi extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new C,Sr=new ot;let ff=0;class kt{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ff++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==el&&(t.usage=this.usage),t}}class jh extends kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $h extends kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ce extends kt{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pf=0;const Sn=new me,Ga=new Fe,ns=new C,mn=new Wi,Ns=new Wi,Ge=new C;class _e extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xh(t)?$h:jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Ga.lookAt(t),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(mn.min,Ns.min),mn.expandByPoint(Ge),Ge.addVectors(mn.max,Ns.max),mn.expandByPoint(Ge)):(mn.expandByPoint(Ns.min),mn.expandByPoint(Ns.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(t,c),Ge.add(ns)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new C,l[L]=new C;const c=new C,h=new C,u=new C,d=new ot,p=new ot,g=new ot,v=new C,m=new C;function f(L,S,_){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[L].add(v),o[S].add(v),o[_].add(v),l[L].add(m),l[S].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,S=w.length;L<S;++L){const _=w[L],R=_.start,V=_.count;for(let F=R,k=R+V;F<k;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const b=new C,M=new C,D=new C,P=new C;function A(L){D.fromBufferAttribute(s,L),P.copy(D);const S=o[L];b.copy(S),b.sub(D.multiplyScalar(D.dot(S))).normalize(),M.crossVectors(P,S);const R=M.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,R)}for(let L=0,S=w.length;L<S;++L){const _=w[L],R=_.start,V=_.count;for(let F=R,k=R+V;F<k;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cc=new me,bi=new ur,br=new Xi,hc=new C,wr=new C,Er=new C,Tr=new C,Va=new C,Ar=new C,uc=new C,Cr=new C;class se extends Fe{constructor(t=new _e,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Va.fromBufferAttribute(u,t),a?Ar.addScaledVector(Va,h):Ar.addScaledVector(Va.sub(e),h))}e.add(Ar)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(br.containsPoint(bi.origin)===!1&&(bi.intersectSphere(br,hc)===null||bi.origin.distanceToSquared(hc)>(t.far-t.near)**2))&&(cc.copy(r).invert(),bi.copy(t.ray).applyMatrix4(cc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,D=b;M<D;M+=3){const P=o.getX(M),A=o.getX(M+1),L=o.getX(M+2);s=Rr(this,f,t,n,c,h,u,P,A,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const w=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=Rr(this,a,t,n,c,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,D=b;M<D;M+=3){const P=M,A=M+1,L=M+2;s=Rr(this,f,t,n,c,h,u,P,A,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const w=m,b=m+1,M=m+2;s=Rr(this,a,t,n,c,h,u,w,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function mf(i,t,e,n,s,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ii,o),l===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Cr);return c<e.near||c>e.far?null:{distance:c,point:Cr.clone(),object:i}}function Rr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,wr),i.getVertexPosition(l,Er),i.getVertexPosition(c,Tr);const h=mf(i,t,e,n,wr,Er,Tr,uc);if(h){const u=new C;_n.getBarycoord(uc,wr,Er,Tr,u),s&&(h.uv=_n.getInterpolatedAttribute(s,o,l,c,u,new ot)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new C,materialIndex:0};_n.getNormal(wr,Er,Tr,d.normal),h.face=d,h.barycoord=u}return h}class Ze extends _e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function g(v,m,f,w,b,M,D,P,A,L,S){const _=M/A,R=D/L,V=M/2,F=D/2,k=P/2,I=A+1,U=L+1;let H=0,B=0;const Z=new C;for(let K=0;K<U;K++){const ut=K*R-F;for(let It=0;It<I;It++){const Ft=It*_-V;Z[v]=Ft*w,Z[m]=ut*b,Z[f]=k,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[f]=P>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(It/A),u.push(1-K/L),H+=1}}for(let K=0;K<L;K++)for(let ut=0;ut<A;ut++){const It=d+ut+I*K,Ft=d+ut+I*(K+1),X=d+(ut+1)+I*(K+1),tt=d+(ut+1)+I*K;l.push(It,Ft,tt),l.push(Ft,X,tt),B+=6}o.addGroup(p,B,S),p+=B,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=As(i[e]);for(const s in n)t[s]=n[s]}return t}function gf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const vf={clone:As,merge:en};var _f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ee extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kh extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new C,dc=new ot,fc=new ot;class hn extends Kh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,dc,fc),e.subVectors(fc,dc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const is=-90,ss=1;class yf extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(is,ss,t,e);s.layers=this.layers,this.add(s);const r=new hn(is,ss,t,e);r.layers=this.layers,this.add(r);const a=new hn(is,ss,t,e);a.layers=this.layers,this.add(a);const o=new hn(is,ss,t,e);o.layers=this.layers,this.add(o);const l=new hn(is,ss,t,e);l.layers=this.layers,this.add(l);const c=new hn(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jh extends Ke{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mf extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:pi});r.uniforms.tEquirect.value=e;const a=new se(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Nn),new yf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Be extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sf={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class bf extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new C;class fa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class js extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rs;const Os=new C,as=new C,os=new C,ls=new ot,Bs=new ot,Qh=new me,Pr=new C,zs=new C,Lr=new C,pc=new ot,Xa=new ot,mc=new ot;class ra extends Fe{constructor(t=new js){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wf(e,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new fa(n,3,0,!1)),rs.setAttribute("uv",new fa(n,2,3,!1))}this.geometry=rs,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),Qh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-os.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Dr(Pr.set(-.5,-.5,0),os,a,as,s,r),Dr(zs.set(.5,-.5,0),os,a,as,s,r),Dr(Lr.set(.5,.5,0),os,a,as,s,r),pc.set(0,0),Xa.set(1,0),mc.set(1,1);let o=t.ray.intersectTriangle(Pr,zs,Lr,!1,Os);if(o===null&&(Dr(zs.set(-.5,.5,0),os,a,as,s,r),Xa.set(0,1),o=t.ray.intersectTriangle(Pr,Lr,zs,!1,Os),o===null))return;const l=t.ray.origin.distanceTo(Os);l<t.near||l>t.far||e.push({distance:l,point:Os.clone(),uv:_n.getInterpolation(Os,Pr,zs,Lr,pc,Xa,mc,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Dr(i,t,e,n,s,r){ls.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Bs.x=r*ls.x-s*ls.y,Bs.y=s*ls.x+r*ls.y):Bs.copy(ls),i.copy(t),i.x+=Bs.x,i.y+=Bs.y,i.applyMatrix4(Qh)}class Ef extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=xn,h=xn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gc extends kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const cs=new me,vc=new me,Ir=[],_c=new Wi,Tf=new me,ks=new se,Hs=new Xi;class Af extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),_c.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(_c)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Hs.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),vc.multiplyMatrices(n,cs),ks.matrixWorld=vc,ks.raycast(t,Ir);for(let a=0,o=Ir.length;a<o;a++){const l=Ir[a];l.instanceId=r,l.object=this,e.push(l)}Ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ef(new Float32Array(s*this.count),s,this.count,bl,On));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qa=new C,Cf=new C,Rf=new $t;class di{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=qa.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rf.getNormalMatrix(t),s=this.coplanarPoint(qa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Xi,Ur=new C;class Pl{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,a=new di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],w=s[13],b=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,m-p,M-f).normalize(),n[1].setComponents(l+r,d+c,m+p,M+f).normalize(),n[2].setComponents(l+a,d+h,m+g,M+w).normalize(),n[3].setComponents(l-a,d-h,m-g,M-w).normalize(),n[4].setComponents(l-o,d-u,m-v,M-b).normalize(),e===ti)n[5].setComponents(l+o,d+u,m+v,M+b).normalize();else if(e===ua)n[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ur.x=s.normal.x>0?t.max.x:t.min.x,Ur.y=s.normal.y>0?t.max.y:t.min.y,Ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nl extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const pa=new C,ma=new C,xc=new me,Gs=new ur,Fr=new Xi,Ya=new C,yc=new C;class tu extends Fe{constructor(t=new _e,e=new nl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)pa.fromBufferAttribute(e,s-1),ma.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=pa.distanceTo(ma);t.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,t.ray.intersectsSphere(Fr)===!1)return;xc.copy(s).invert(),Gs.copy(t.ray).applyMatrix4(xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const f=h.getX(v),w=h.getX(v+1),b=Nr(this,t,Gs,l,f,w,v);b&&e.push(b)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),f=Nr(this,t,Gs,l,v,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){const f=Nr(this,t,Gs,l,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){const v=Nr(this,t,Gs,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nr(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(pa.fromBufferAttribute(o,s),ma.fromBufferAttribute(o,r),e.distanceSqToSegment(pa,ma,Ya,yc)>n)return;Ya.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ya);if(!(c<t.near||c>t.far))return{distance:c,point:yc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Mc=new C,Sc=new C;class eu extends tu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Mc.fromBufferAttribute(e,s),Sc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mc.distanceTo(Sc);t.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Pf extends vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bc=new me,il=new ur,Or=new Xi,Br=new C;class Bn extends Fe{constructor(t=new _e,e=new Pf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,t.ray.intersectsSphere(Or)===!1)return;bc.copy(s).invert(),il.copy(t.ray).applyMatrix4(bc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,v=p;g<v;g++){const m=c.getX(g);Br.fromBufferAttribute(u,m),wc(Br,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p;g<v;g++)Br.fromBufferAttribute(u,g),wc(Br,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wc(i,t,e,n,s,r,a){const o=il.distanceSqToPoint(i);if(o<e){const l=new C;il.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ps extends Ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nu extends Ke{constructor(t,e,n,s,r,a,o,l,c,h=gs){if(h!==gs&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gs&&(n=Ni),n===void 0&&h===Es&&(n=ws),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,s=[],r=[],a=[],o=new C,l=new me;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Jt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ll extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lf extends Ll{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Dl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const zr=new C,ja=new Dl,$a=new Dl,Za=new Dl;class Df extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(zr.subVectors(s[0],s[1]).add(s[0]),c=zr);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ja.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),$a.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Za.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),$a.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Za.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ja.calc(l),$a.calc(l),Za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ec(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function If(i,t){const e=1-i;return e*e*t}function Uf(i,t){return 2*(1-i)*i*t}function Ff(i,t){return i*i*t}function $s(i,t,e,n){return If(i,t)+Uf(i,e)+Ff(i,n)}function Nf(i,t){const e=1-i;return e*e*e*t}function Of(i,t){const e=1-i;return 3*e*e*i*t}function Bf(i,t){return 3*(1-i)*i*i*t}function zf(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return Nf(i,t)+Of(i,e)+Bf(i,n)+zf(i,s)}class iu extends Vn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kf extends Vn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y),Zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class su extends Vn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hf extends Vn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ru extends Vn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($s(t,s.x,r.x,a.x),$s(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gf extends Vn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($s(t,s.x,r.x,a.x),$s(t,s.y,r.y,a.y),$s(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class au extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ec(o,l.x,c.x,h.x,u.x),Ec(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var sl=Object.freeze({__proto__:null,ArcCurve:Lf,CatmullRomCurve3:Df,CubicBezierCurve:iu,CubicBezierCurve3:kf,EllipseCurve:Ll,LineCurve:su,LineCurve3:Hf,QuadraticBezierCurve:ru,QuadraticBezierCurve3:Gf,SplineCurve:au});class Vf extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new sl[s.type]().fromJSON(s))}return this}}class Tc extends Vf{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new su(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ru(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new iu(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new au(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Ll(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Il extends _e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const v=[],m=n/2;let f=0;w(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2));function w(){const M=new C,D=new C;let P=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const S=[],_=L/r,R=_*(e-t)+t;for(let V=0;V<=s;V++){const F=V/s,k=F*l+o,I=Math.sin(k),U=Math.cos(k);D.x=R*I,D.y=-_*n+m,D.z=R*U,u.push(D.x,D.y,D.z),M.set(I,A,U).normalize(),d.push(M.x,M.y,M.z),p.push(F,1-_),S.push(g++)}v.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const _=v[S][L],R=v[S+1][L],V=v[S+1][L+1],F=v[S][L+1];(t>0||S!==0)&&(h.push(_,R,F),P+=3),(e>0||S!==r-1)&&(h.push(R,V,F),P+=3)}c.addGroup(f,P,0),f+=P}function b(M){const D=g,P=new ot,A=new C;let L=0;const S=M===!0?t:e,_=M===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;const R=g;for(let V=0;V<=s;V++){const k=V/s*l+o,I=Math.cos(k),U=Math.sin(k);A.x=S*U,A.y=m*_,A.z=S*I,u.push(A.x,A.y,A.z),d.push(0,_,0),P.x=I*.5+.5,P.y=U*.5*_+.5,p.push(P.x,P.y),g++}for(let V=0;V<s;V++){const F=D+V,k=R+V;M===!0?h.push(k,k+1,F):h.push(k+1,k,F),L+=3}c.addGroup(f,L,M===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Il(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const kr=new C,Hr=new C,Ka=new C,Gr=new _n;class Wf extends _e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(vs*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:f}=Gr;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Gr.getNormal(Ka),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){const b=(w+1)%3,M=u[w],D=u[b],P=Gr[h[w]],A=Gr[h[b]],L=`${M}_${D}`,S=`${D}_${M}`;S in d&&d[S]?(Ka.dot(d[S].normal)<=r&&(p.push(P.x,P.y,P.z),p.push(A.x,A.y,A.z)),d[S]=null):L in d||(d[L]={index0:c[w],index1:c[b],normal:Ka.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:m}=d[g];kr.fromBufferAttribute(o,v),Hr.fromBufferAttribute(o,m),p.push(kr.x,kr.y,kr.z),p.push(Hr.x,Hr.y,Hr.z)}this.setAttribute("position",new Ce(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ou extends Tc{constructor(t){super(t),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Tc().fromJSON(s))}return this}}class Xf{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let a=lu(t,0,r,n,!0);const o=[];if(!a||a.next===a.prev)return o;let l,c,h,u,d,p,g;if(s&&(a=Zf(t,e,a,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let v=n;v<r;v+=n)d=t[v],p=t[v+1],d<l&&(l=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return ir(a,o,n,l,c,g,0),o}}function lu(i,t,e,n,s){let r,a;if(s===op(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Ac(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Ac(r,i[r],i[r+1],a);return a&&ya(a,a.next)&&(rr(a),a=a.next),a}function zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ya(e,e.next)||Re(e.prev,e,e.next)===0)){if(rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ir(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ep(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Yf(i,n,s,r):qf(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),rr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jf(zi(i),t,e),ir(i,t,e,n,s,r,2)):a===2&&$f(i,t,e,n,s,r):ir(zi(i),t,e,n,s,r,1);break}}}function qf(i){const t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&fs(s,o,r,l,a,c,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yf(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Re(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=rl(p,g,t,e,n),w=rl(v,m,t,e,n);let b=i.prevZ,M=i.nextZ;for(;b&&b.z>=f&&M&&M.z<=w;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&fs(o,h,l,u,c,d,b.x,b.y)&&Re(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&fs(o,h,l,u,c,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&fs(o,h,l,u,c,d,b.x,b.y)&&Re(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=w;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&fs(o,h,l,u,c,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function jf(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!ya(s,r)&&cu(s,n,n.next,r)&&sr(s,r)&&sr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),rr(n),rr(n.next),n=i=r),n=n.next}while(n!==i);return zi(n)}function $f(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sp(a,o)){let l=hu(a,o);a=zi(a,a.next),l=zi(l,l.next),ir(a,t,e,n,s,r,0),ir(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zf(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=lu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ip(c));for(s.sort(Kf),r=0;r<s.length;r++)e=Jf(s[r],e);return e}function Kf(i,t){return i.x-t.x}function Jf(i,t){const e=Qf(i,t);if(!e)return t;const n=hu(e,i);return zi(n,n.next),zi(e,e.next)}function Qf(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&fs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),sr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&tp(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function tp(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function ep(i,t,e,n){let s=i;do s.z===0&&(s.z=rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,np(s)}function np(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ip(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function sp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rp(i,t)&&(sr(i,t)&&sr(t,i)&&ap(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||ya(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ya(i,t){return i.x===t.x&&i.y===t.y}function cu(i,t,e,n){const s=Wr(Re(i,t,e)),r=Wr(Re(i,t,n)),a=Wr(Re(e,n,i)),o=Wr(Re(e,n,t));return!!(s!==r&&a!==o||s===0&&Vr(i,e,t)||r===0&&Vr(i,n,t)||a===0&&Vr(e,i,n)||o===0&&Vr(e,t,n))}function Vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wr(i){return i>0?1:i<0?-1:0}function rp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sr(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function ap(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hu(i,t){const e=new al(i.i,i.x,i.y),n=new al(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ac(i,t,e,n){const s=new al(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function al(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function op(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ks{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ks.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Cc(t),Rc(n,t);let a=t.length;e.forEach(Cc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Rc(n,e[l]);const o=Xf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Cc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ul extends _e{constructor(t=new ou([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:lp;let b,M=!1,D,P,A,L;f&&(b=f.getSpacedPoints(h),M=!0,d=!1,D=f.computeFrenetFrames(h,!1),P=new C,A=new C,L=new C),d||(m=0,p=0,g=0,v=0);const S=o.extractPoints(c);let _=S.shape;const R=S.holes;if(!Ks.isClockWise(_)){_=_.reverse();for(let it=0,et=R.length;it<et;it++){const T=R[it];Ks.isClockWise(T)&&(R[it]=T.reverse())}}const F=Ks.triangulateShape(_,R),k=_;for(let it=0,et=R.length;it<et;it++){const T=R[it];_=_.concat(T)}function I(it,et,T){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(et,T)}const U=_.length,H=F.length;function B(it,et,T){let Ut,nt,wt;const ct=it.x-et.x,Dt=it.y-et.y,ft=T.x-it.x,E=T.y-it.y,y=ct*ct+Dt*Dt,G=ct*E-Dt*ft;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(y),Q=Math.sqrt(ft*ft+E*E),j=et.x-Dt/$,Rt=et.y+ct/$,gt=T.x-E/Q,Mt=T.y+ft/Q,te=((gt-j)*E-(Mt-Rt)*ft)/(ct*E-Dt*ft);Ut=j+ct*te-it.x,nt=Rt+Dt*te-it.y;const at=Ut*Ut+nt*nt;if(at<=2)return new ot(Ut,nt);wt=Math.sqrt(at/2)}else{let $=!1;ct>Number.EPSILON?ft>Number.EPSILON&&($=!0):ct<-Number.EPSILON?ft<-Number.EPSILON&&($=!0):Math.sign(Dt)===Math.sign(E)&&($=!0),$?(Ut=-Dt,nt=ct,wt=Math.sqrt(y)):(Ut=ct,nt=Dt,wt=Math.sqrt(y/2))}return new ot(Ut/wt,nt/wt)}const Z=[];for(let it=0,et=k.length,T=et-1,Ut=it+1;it<et;it++,T++,Ut++)T===et&&(T=0),Ut===et&&(Ut=0),Z[it]=B(k[it],k[T],k[Ut]);const K=[];let ut,It=Z.concat();for(let it=0,et=R.length;it<et;it++){const T=R[it];ut=[];for(let Ut=0,nt=T.length,wt=nt-1,ct=Ut+1;Ut<nt;Ut++,wt++,ct++)wt===nt&&(wt=0),ct===nt&&(ct=0),ut[Ut]=B(T[Ut],T[wt],T[ct]);K.push(ut),It=It.concat(ut)}for(let it=0;it<m;it++){const et=it/m,T=p*Math.cos(et*Math.PI/2),Ut=g*Math.sin(et*Math.PI/2)+v;for(let nt=0,wt=k.length;nt<wt;nt++){const ct=I(k[nt],Z[nt],Ut);lt(ct.x,ct.y,-T)}for(let nt=0,wt=R.length;nt<wt;nt++){const ct=R[nt];ut=K[nt];for(let Dt=0,ft=ct.length;Dt<ft;Dt++){const E=I(ct[Dt],ut[Dt],Ut);lt(E.x,E.y,-T)}}}const Ft=g+v;for(let it=0;it<U;it++){const et=d?I(_[it],It[it],Ft):_[it];M?(A.copy(D.normals[0]).multiplyScalar(et.x),P.copy(D.binormals[0]).multiplyScalar(et.y),L.copy(b[0]).add(A).add(P),lt(L.x,L.y,L.z)):lt(et.x,et.y,0)}for(let it=1;it<=h;it++)for(let et=0;et<U;et++){const T=d?I(_[et],It[et],Ft):_[et];M?(A.copy(D.normals[it]).multiplyScalar(T.x),P.copy(D.binormals[it]).multiplyScalar(T.y),L.copy(b[it]).add(A).add(P),lt(L.x,L.y,L.z)):lt(T.x,T.y,u/h*it)}for(let it=m-1;it>=0;it--){const et=it/m,T=p*Math.cos(et*Math.PI/2),Ut=g*Math.sin(et*Math.PI/2)+v;for(let nt=0,wt=k.length;nt<wt;nt++){const ct=I(k[nt],Z[nt],Ut);lt(ct.x,ct.y,u+T)}for(let nt=0,wt=R.length;nt<wt;nt++){const ct=R[nt];ut=K[nt];for(let Dt=0,ft=ct.length;Dt<ft;Dt++){const E=I(ct[Dt],ut[Dt],Ut);M?lt(E.x,E.y+b[h-1].y,b[h-1].x+T):lt(E.x,E.y,u+T)}}}X(),tt();function X(){const it=s.length/3;if(d){let et=0,T=U*et;for(let Ut=0;Ut<H;Ut++){const nt=F[Ut];Lt(nt[2]+T,nt[1]+T,nt[0]+T)}et=h+m*2,T=U*et;for(let Ut=0;Ut<H;Ut++){const nt=F[Ut];Lt(nt[0]+T,nt[1]+T,nt[2]+T)}}else{for(let et=0;et<H;et++){const T=F[et];Lt(T[2],T[1],T[0])}for(let et=0;et<H;et++){const T=F[et];Lt(T[0]+U*h,T[1]+U*h,T[2]+U*h)}}n.addGroup(it,s.length/3-it,0)}function tt(){const it=s.length/3;let et=0;dt(k,et),et+=k.length;for(let T=0,Ut=R.length;T<Ut;T++){const nt=R[T];dt(nt,et),et+=nt.length}n.addGroup(it,s.length/3-it,1)}function dt(it,et){let T=it.length;for(;--T>=0;){const Ut=T;let nt=T-1;nt<0&&(nt=it.length-1);for(let wt=0,ct=h+m*2;wt<ct;wt++){const Dt=U*wt,ft=U*(wt+1),E=et+Ut+Dt,y=et+nt+Dt,G=et+nt+ft,$=et+Ut+ft;Qt(E,y,G,$)}}}function lt(it,et,T){l.push(it),l.push(et),l.push(T)}function Lt(it,et,T){Pt(it),Pt(et),Pt(T);const Ut=s.length/3,nt=w.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);ae(nt[0]),ae(nt[1]),ae(nt[2])}function Qt(it,et,T,Ut){Pt(it),Pt(et),Pt(Ut),Pt(et),Pt(T),Pt(Ut);const nt=s.length/3,wt=w.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);ae(wt[0]),ae(wt[1]),ae(wt[3]),ae(wt[1]),ae(wt[2]),ae(wt[3])}function Pt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function ae(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sl[s.type]().fromJSON(s)),new Ul(n,t.options)}}const lp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(d,1-g),new ot(v,1-f)]:[new ot(o,1-l),new ot(h,1-u),new ot(p,1-g),new ot(m,1-f)]}};function cp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class bn extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const w=f*d-a;for(let b=0;b<c;b++){const M=b*u-r;g.push(M,-w,0),v.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){const b=w+c*f,M=w+c*(f+1),D=w+1+c*(f+1),P=w+1+c*f;p.push(b,M,P),p.push(M,D,P)}this.setIndex(p),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Fl extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,p=new C,g=new ot;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let f=0;f<n;f++){const w=f+m,b=w,M=w+n+1,D=w+n+2,P=w+1;o.push(b,M,P),o.push(M,D,P)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Nl extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new C,d=new C,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const w=[],b=f/n;let M=0;f===0&&a===0?M=.5/e:f===n&&l===Math.PI&&(M=-.5/e);for(let D=0;D<=e;D++){const P=D/e;u.x=-t*Math.cos(s+P*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+P*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(P+M,1-b),w.push(c++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){const b=h[f][w+1],M=h[f][w],D=h[f+1][w],P=h[f+1][w+1];(f!==0||a>0)&&p.push(b,M,P),(f!==n-1||l<Math.PI)&&p.push(M,D,P)}this.setIndex(p),this.setAttribute("position",new Ce(g,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ma extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const v=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,w=(s+1)*p+g;a.push(v,m,w),a.push(m,f,w)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ei extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hp extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class up extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ol extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Ja=new me,Pc=new C,Lc=new C;class uu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Dc=new me,Vs=new C,Qa=new C;class dp extends uu{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vs),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc)}}class fp extends Ol{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class du extends Kh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class pp extends uu{constructor(){super(new du(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fu extends Ol{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new pp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class mp extends Ol{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class gp extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class vp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ic(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ic();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ic(){return performance.now()}const Uc=new me;class _p{constructor(t,e,n=0,s=1/0){this.ray=new ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uc),this}intersectObject(t,e=!0,n=[]){return ol(t,this,n,e),n.sort(Fc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ol(t[s],this,n,e);return n.sort(Fc),n}}function Fc(i,t){return i.distance-t.distance}function ol(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)ol(r[a],t,e,!0)}}class Nc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class xp extends Vi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Oc(i,t,e,n){const s=yp(n);switch(e){case Nh:return i*t;case Bh:return i*t;case zh:return i*t*2;case bl:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case kh:return i*t*2/s.components*s.byteLength;case El:return i*t*2/s.components*s.byteLength;case Oh:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case Tl:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:case Do:return Math.max(i,16)*Math.max(t,8)/4;case Ro:case Lo:return Math.max(i,8)*Math.max(t,8)/2;case Io:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sa:case Zo:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hh:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qo:case tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(i){switch(i){case si:case Ih:return{byteLength:1,components:1};case er:case Uh:case hr:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Ni:case yl:case On:return{byteLength:4,components:1};case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xp=`#define PI 3.141592653589793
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
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,ym=`struct PhysicalMaterial {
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
}`,Mm=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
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
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,G0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,j0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Sp,alphahash_pars_fragment:bp,alphamap_fragment:wp,alphamap_pars_fragment:Ep,alphatest_fragment:Tp,alphatest_pars_fragment:Ap,aomap_fragment:Cp,aomap_pars_fragment:Rp,batching_pars_vertex:Pp,batching_vertex:Lp,begin_vertex:Dp,beginnormal_vertex:Ip,bsdfs:Up,iridescence_fragment:Fp,bumpmap_pars_fragment:Np,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:kp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Vp,color_vertex:Wp,common:Xp,cube_uv_reflection_fragment:qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:jp,displacementmap_vertex:$p,emissivemap_fragment:Zp,emissivemap_pars_fragment:Kp,colorspace_fragment:Jp,colorspace_pars_fragment:Qp,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:am,fog_fragment:om,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:dm,lights_pars_begin:fm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:vm,lights_phong_pars_fragment:_m,lights_physical_fragment:xm,lights_physical_pars_fragment:ym,lights_fragment_begin:Mm,lights_fragment_maps:Sm,lights_fragment_end:bm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Am,map_fragment:Cm,map_pars_fragment:Rm,map_particle_fragment:Pm,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:km,normal_pars_fragment:Hm,normal_pars_vertex:Gm,normal_vertex:Vm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:jm,opaque_fragment:$m,packing:Zm,premultiplied_alpha_fragment:Km,project_vertex:Jm,dithering_fragment:Qm,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:v0,uv_pars_vertex:_0,uv_vertex:x0,worldpos_vertex:y0,background_vert:M0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:w0,cube_vert:E0,cube_frag:T0,depth_vert:A0,depth_frag:C0,distanceRGBA_vert:R0,distanceRGBA_frag:P0,equirect_vert:L0,equirect_frag:D0,linedashed_vert:I0,linedashed_frag:U0,meshbasic_vert:F0,meshbasic_frag:N0,meshlambert_vert:O0,meshlambert_frag:B0,meshmatcap_vert:z0,meshmatcap_frag:k0,meshnormal_vert:H0,meshnormal_frag:G0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:j0,points_vert:$0,points_frag:Z0,shadow_vert:K0,shadow_frag:J0,sprite_vert:Q0,sprite_frag:tg},vt={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Un={basic:{uniforms:en([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:en([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ht(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:en([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:en([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:en([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ht(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:en([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:en([vt.points,vt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:en([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:en([vt.common,vt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:en([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:en([vt.sprite,vt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:en([vt.common,vt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:en([vt.lights,vt.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Un.physical={uniforms:en([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Xr={r:0,b:0,g:0},Ei=new Hn,eg=new me;function ng(i,t,e,n,s,r,a){const o=new ht(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1;const D=g(b);D===null?f(o,l):D&&D.isColor&&(f(D,1),M=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){const D=g(M);D&&(D.isCubeTexture||D.mapping===xa)?(h===void 0&&(h=new se(new Ze(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:As(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(M.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(Ei)),h.material.toneMapped=de.getTransfer(D.colorSpace)!==xe,(u!==D||d!==D.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=D,d=D.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new se(new bn(2,2),new Ee({name:"BackgroundMaterial",uniforms:As(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=de.getTransfer(D.colorSpace)!==xe,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||d!==D.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=D,d=D.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,M){b.getRGB(Xr,Zh(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,M,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:v,addToRenderList:m,dispose:w}}function ig(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(_,R,V,F,k){let I=!1;const U=u(F,V,R);r!==U&&(r=U,c(r.object)),I=p(_,F,V,k),I&&g(_,F,V,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(_,R,V,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,R,V){const F=V.wireframe===!0;let k=n[_.id];k===void 0&&(k={},n[_.id]=k);let I=k[R.id];I===void 0&&(I={},k[R.id]=I);let U=I[F];return U===void 0&&(U=d(l()),I[F]=U),U}function d(_){const R=[],V=[],F=[];for(let k=0;k<e;k++)R[k]=0,V[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:V,attributeDivisors:F,object:_,attributes:{},index:null}}function p(_,R,V,F){const k=r.attributes,I=R.attributes;let U=0;const H=V.getAttributes();for(const B in H)if(H[B].location>=0){const K=k[B];let ut=I[B];if(ut===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor)),K===void 0||K.attribute!==ut||ut&&K.data!==ut.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function g(_,R,V,F){const k={},I=R.attributes;let U=0;const H=V.getAttributes();for(const B in H)if(H[B].location>=0){let K=I[B];K===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(K=_.instanceColor));const ut={};ut.attribute=K,K&&K.data&&(ut.data=K.data),k[B]=ut,U++}r.attributes=k,r.attributesNum=U,r.index=F}function v(){const _=r.newAttributes;for(let R=0,V=_.length;R<V;R++)_[R]=0}function m(_){f(_,0)}function f(_,R){const V=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;V[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),k[_]!==R&&(i.vertexAttribDivisor(_,R),k[_]=R)}function w(){const _=r.newAttributes,R=r.enabledAttributes;for(let V=0,F=R.length;V<F;V++)R[V]!==_[V]&&(i.disableVertexAttribArray(V),R[V]=0)}function b(_,R,V,F,k,I,U){U===!0?i.vertexAttribIPointer(_,R,V,k,I):i.vertexAttribPointer(_,R,V,F,k,I)}function M(_,R,V,F){v();const k=F.attributes,I=V.getAttributes(),U=R.defaultAttributeValues;for(const H in I){const B=I[H];if(B.location>=0){let Z=k[H];if(Z===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Z!==void 0){const K=Z.normalized,ut=Z.itemSize,It=t.get(Z);if(It===void 0)continue;const Ft=It.buffer,X=It.type,tt=It.bytesPerElement,dt=X===i.INT||X===i.UNSIGNED_INT||Z.gpuType===yl;if(Z.isInterleavedBufferAttribute){const lt=Z.data,Lt=lt.stride,Qt=Z.offset;if(lt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<B.locationSize;Pt++)f(B.location+Pt,lt.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Pt=0;Pt<B.locationSize;Pt++)m(B.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let Pt=0;Pt<B.locationSize;Pt++)b(B.location+Pt,ut/B.locationSize,X,K,Lt*tt,(Qt+ut/B.locationSize*Pt)*tt,dt)}else{if(Z.isInstancedBufferAttribute){for(let lt=0;lt<B.locationSize;lt++)f(B.location+lt,Z.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let lt=0;lt<B.locationSize;lt++)m(B.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let lt=0;lt<B.locationSize;lt++)b(B.location+lt,ut/B.locationSize,X,K,ut*tt,ut/B.locationSize*lt*tt,dt)}}else if(U!==void 0){const K=U[H];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(B.location,K);break;case 3:i.vertexAttrib3fv(B.location,K);break;case 4:i.vertexAttrib4fv(B.location,K);break;default:i.vertexAttrib1fv(B.location,K)}}}}w()}function D(){L();for(const _ in n){const R=n[_];for(const V in R){const F=R[V];for(const k in F)h(F[k].object),delete F[k];delete R[V]}delete n[_]}}function P(_){if(n[_.id]===void 0)return;const R=n[_.id];for(const V in R){const F=R[V];for(const k in F)h(F[k].object),delete F[k];delete R[V]}delete n[_.id]}function A(_){for(const R in n){const V=n[R];if(V[_.id]===void 0)continue;const F=V[_.id];for(const k in F)h(F[k].object),delete F[k];delete V[_.id]}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function sg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function rg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==si&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==On&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:D,maxSamples:P}}function ag(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new di,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,b=w*4;let M=f.clippingState||null;l.value=M,M=h(g,d,b,p);for(let D=0;D!==b;++D)M[D]=e[D];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,M=p;b!==v;++b,M+=4)a.copy(u[b]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function og(i){let t=new WeakMap;function e(a,o){return o===Eo?a.mapping=Ss:o===To&&(a.mapping=bs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Eo||o===To)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Mf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ps=4,Bc=[.125,.215,.35,.446,.526,.582],Pi=20,to=new du,zc=new ht;let eo=null,no=0,io=0,so=!1;const Ci=(1+Math.sqrt(5))/2,hs=1/Ci,kc=[new C(-Ci,hs,0),new C(Ci,hs,0),new C(-hs,0,Ci),new C(hs,0,Ci),new C(0,Ci,-hs),new C(0,Ci,hs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],lg=new C;class Hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=lg}=r;eo=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eo,no,io),this._renderer.xr.enabled=so,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eo=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:hr,format:Ln,colorSpace:Ts,depthBuffer:!1},s=Gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cg(r)),this._blurMaterial=hg(r,t,e)}return s}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,to)}_sceneToCubeUV(t,e,n,s,r){const l=new hn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(zc),u.toneMapping=mi,u.autoClear=!1;const g=new Bi({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),v=new se(new Ze,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(zc),m=!0);for(let w=0;w<6;w++){const b=w%3;b===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):b===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));const M=this._cubeSize;qr(s,b*M,w>2?M:0,M,M),u.setRenderTarget(s),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ss||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;qr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,to)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kc[(s-r-1)%kc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new se(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Pi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);const f=[];let w=0;for(let A=0;A<Pi;++A){const L=A/v,S=Math.exp(-L*L/2);f.push(S),A===0?w+=S:A<m&&(w+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const M=this._sizeLods[s],D=3*M*(s>b-ps?s-b+ps:0),P=4*(this._cubeSize-M);qr(e,D,P,3*M,2*M),l.setRenderTarget(e),l.render(u,to)}}function cg(i){const t=[],e=[],n=[];let s=i;const r=i-ps+1+Bc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ps?l=Bc[a-i+ps-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,w=new Float32Array(v*g*p),b=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let P=0;P<p;P++){const A=P%3*2/3-1,L=P>2?0:-1,S=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];w.set(S,v*g*P),b.set(d,m*g*P);const _=[P,P,P,P,P,P];M.set(_,f*g*P)}const D=new _e;D.setAttribute("position",new kt(w,v)),D.setAttribute("uv",new kt(b,m)),D.setAttribute("faceIndex",new kt(M,f)),t.push(D),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gc(i,t,e){const n=new Oi(i,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hg(i,t,e){const n=new Float32Array(Pi),s=new C(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Vc(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Wc(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function ug(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Eo||l===To,h=l===Ss||l===bs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Hc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Hc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function dg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ai("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const w=p.array;v=p.version;for(let b=0,M=w.length;b<M;b+=3){const D=w[b+0],P=w[b+1],A=w[b+2];d.push(D,P,P,A,A,D)}}else if(g!==void 0){const w=g.array;v=g.version;for(let b=0,M=w.length/3-1;b<M;b+=3){const D=b+0,P=b+1,A=b+2;d.push(D,P,P,A,A,D)}}else return;const m=new(Xh(d)?$h:jh)(d,1);m.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function pg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*v[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gg(i,t,e){const n=new WeakMap,s=new Me;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let _=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",_)};var p=_;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let D=o.attributes.position.count*M,P=1;D>t.maxTextureSize&&(P=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const A=new Float32Array(D*P*4*u),L=new qh(A,D,P,u);L.type=On,L.needsUpdate=!0;const S=M*4;for(let R=0;R<u;R++){const V=f[R],F=w[R],k=b[R],I=D*P*4*R;for(let U=0;U<V.count;U++){const H=U*S;g===!0&&(s.fromBufferAttribute(V,U),A[I+H+0]=s.x,A[I+H+1]=s.y,A[I+H+2]=s.z,A[I+H+3]=0),v===!0&&(s.fromBufferAttribute(F,U),A[I+H+4]=s.x,A[I+H+5]=s.y,A[I+H+6]=s.z,A[I+H+7]=0),m===!0&&(s.fromBufferAttribute(k,U),A[I+H+8]=s.x,A[I+H+9]=s.y,A[I+H+10]=s.z,A[I+H+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:L,size:new ot(D,P)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const mu=new Ke,Xc=new nu(1,1),gu=new qh,vu=new sf,_u=new Jh,qc=[],Yc=[],jc=new Float32Array(16),$c=new Float32Array(9),Zc=new Float32Array(4);function Ls(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=qc[s];if(r===void 0&&(r=new Float32Array(s),qc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sa(i,t){let e=Yc[t];e===void 0&&(e=new Int32Array(t),Yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;Zc.set(n),i.uniformMatrix2fv(this.addr,!1,Zc),ke(e,n)}}function bg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;$c.set(n),i.uniformMatrix3fv(this.addr,!1,$c),ke(e,n)}}function wg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;jc.set(n),i.uniformMatrix4fv(this.addr,!1,jc),ke(e,n)}}function Eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xc.compareFunction=Vh,r=Xc):r=mu,e.setTexture2D(t||r,s)}function Ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vu,s)}function Fg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_u,s)}function Ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gu,s)}function Og(i){switch(i){case 5126:return _g;case 35664:return xg;case 35665:return yg;case 35666:return Mg;case 35674:return Sg;case 35675:return bg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Bg(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){const e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function kg(i,t){const e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function Hg(i,t){const e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function Gg(i,t){const e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vg(i,t){const e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wg(i,t){const e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xg(i,t){i.uniform1iv(this.addr,t)}function qg(i,t){i.uniform2iv(this.addr,t)}function Yg(i,t){i.uniform3iv(this.addr,t)}function jg(i,t){i.uniform4iv(this.addr,t)}function $g(i,t){i.uniform1uiv(this.addr,t)}function Zg(i,t){i.uniform2uiv(this.addr,t)}function Kg(i,t){i.uniform3uiv(this.addr,t)}function Jg(i,t){i.uniform4uiv(this.addr,t)}function Qg(i,t,e){const n=this.cache,s=t.length,r=Sa(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mu,r[a])}function tv(i,t,e){const n=this.cache,s=t.length,r=Sa(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vu,r[a])}function ev(i,t,e){const n=this.cache,s=t.length,r=Sa(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_u,r[a])}function nv(i,t,e){const n=this.cache,s=t.length,r=Sa(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gu,r[a])}function iv(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Hg;case 35674:return Gg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return jg;case 5125:return $g;case 36294:return Zg;case 36295:return Kg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}class sv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}}class rv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}}class av{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ro=/(\w+)(\])?(\[|\.)?/g;function Kc(i,t){i.seq.push(t),i.map[t.id]=t}function ov(i,t,e){const n=i.name,s=n.length;for(ro.lastIndex=0;;){const r=ro.exec(n),a=ro.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kc(e,c===void 0?new sv(o,i,t):new rv(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new av(o),Kc(e,u)),e=u}}}class aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ov(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Jc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const lv=37297;let cv=0;function hv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Qc=new $t;function uv(i){de._getMatrix(Qc,de.workingColorSpace,i);const t=`mat3( ${Qc.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function th(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hv(i.getShaderSource(t),a)}else return s}function dv(i,t){const e=uv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fv(i,t){let e;switch(t){case md:e="Linear";break;case gd:e="Reinhard";break;case vd:e="Cineon";break;case Lh:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case _d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new C;function pv(){de.getLuminanceCoefficients(Yr);const i=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function gv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ws(i){return i!==""}function eh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(i){return i.replace(_v,yv)}const xv=new Map;function yv(i,t){let e=Kt[t];if(e===void 0){const n=xv.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ll(e)}const Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(i){return i.replace(Mv,Sv)}function Sv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function wv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case bs:t="ENVMAP_TYPE_CUBE";break;case xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ev(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function Tv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ph:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case pd:t="ENVMAP_BLENDING_ADD";break}return t}function Av(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cv(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=bv(e),c=wv(e),h=Ev(e),u=Tv(e),d=Av(e),p=mv(e),g=gv(r),v=s.createProgram();let m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),f.length>0&&(f+=`
`)):(m=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),f=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==mi?fv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,dv("linearToOutputTexel",e.outputColorSpace),pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),a=ll(a),a=eh(a,e),a=nh(a,e),o=ll(o),o=eh(o,e),o=nh(o,e),a=ih(a),o=ih(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=w+m+a,M=w+f+o,D=Jc(s,s.VERTEX_SHADER,b),P=Jc(s,s.FRAGMENT_SHADER,M);s.attachShader(v,D),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(D).trim(),k=s.getShaderInfoLog(P).trim();let I=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,P);else{const H=th(s,D,"vertex"),B=th(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+H+`
`+B)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(F===""||k==="")&&(U=!1);U&&(R.diagnostics={runnable:I,programLog:V,vertexShader:{log:F,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(D),s.deleteShader(P),L=new aa(s,v),S=vv(s,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,lv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=P,this}let Rv=0;class Pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lv(t),e.set(t,n)),n}}class Lv{constructor(t){this.id=Rv++,this.code=t,this.usedTimes=0}}function Dv(i,t,e,n,s,r,a){const o=new Rl,l=new Pv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,_,R,V,F){const k=V.fog,I=F.geometry,U=S.isMeshStandardMaterial?V.environment:null,H=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),B=H&&H.mapping===xa?H.image.height:null,Z=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ut=K!==void 0?K.length:0;let It=0;I.morphAttributes.position!==void 0&&(It=1),I.morphAttributes.normal!==void 0&&(It=2),I.morphAttributes.color!==void 0&&(It=3);let Ft,X,tt,dt;if(Z){const pe=Un[Z];Ft=pe.vertexShader,X=pe.fragmentShader}else Ft=S.vertexShader,X=S.fragmentShader,l.update(S),tt=l.getVertexShaderID(S),dt=l.getFragmentShaderID(S);const lt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Qt=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,ae=!!S.map,it=!!S.matcap,et=!!H,T=!!S.aoMap,Ut=!!S.lightMap,nt=!!S.bumpMap,wt=!!S.normalMap,ct=!!S.displacementMap,Dt=!!S.emissiveMap,ft=!!S.metalnessMap,E=!!S.roughnessMap,y=S.anisotropy>0,G=S.clearcoat>0,$=S.dispersion>0,Q=S.iridescence>0,j=S.sheen>0,Rt=S.transmission>0,gt=y&&!!S.anisotropyMap,Mt=G&&!!S.clearcoatMap,te=G&&!!S.clearcoatNormalMap,at=G&&!!S.clearcoatRoughnessMap,Et=Q&&!!S.iridescenceMap,Bt=Q&&!!S.iridescenceThicknessMap,Ht=j&&!!S.sheenColorMap,St=j&&!!S.sheenRoughnessMap,ee=!!S.specularMap,Wt=!!S.specularColorMap,ge=!!S.specularIntensityMap,O=Rt&&!!S.transmissionMap,pt=Rt&&!!S.thicknessMap,Y=!!S.gradientMap,J=!!S.alphaMap,yt=S.alphaTest>0,xt=!!S.alphaHash,qt=!!S.extensions;let Te=mi;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Te=i.toneMapping);const le={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:Ft,fragmentShader:X,defines:S.defines,customVertexShaderID:tt,customFragmentShaderID:dt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&F.instanceColor!==null,instancingMorph:Qt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ts,alphaToCoverage:!!S.alphaToCoverage,map:ae,matcap:it,envMap:et,envMapMode:et&&H.mapping,envMapCubeUVHeight:B,aoMap:T,lightMap:Ut,bumpMap:nt,normalMap:wt,displacementMap:d&&ct,emissiveMap:Dt,normalMapObjectSpace:wt&&S.normalMapType===wd,normalMapTangentSpace:wt&&S.normalMapType===Gh,metalnessMap:ft,roughnessMap:E,anisotropy:y,anisotropyMap:gt,clearcoat:G,clearcoatMap:Mt,clearcoatNormalMap:te,clearcoatRoughnessMap:at,dispersion:$,iridescence:Q,iridescenceMap:Et,iridescenceThicknessMap:Bt,sheen:j,sheenColorMap:Ht,sheenRoughnessMap:St,specularMap:ee,specularColorMap:Wt,specularIntensityMap:ge,transmission:Rt,transmissionMap:O,thicknessMap:pt,gradientMap:Y,opaque:S.transparent===!1&&S.blending===Ui&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:yt,alphaHash:xt,combine:S.combine,mapUv:ae&&v(S.map.channel),aoMapUv:T&&v(S.aoMap.channel),lightMapUv:Ut&&v(S.lightMap.channel),bumpMapUv:nt&&v(S.bumpMap.channel),normalMapUv:wt&&v(S.normalMap.channel),displacementMapUv:ct&&v(S.displacementMap.channel),emissiveMapUv:Dt&&v(S.emissiveMap.channel),metalnessMapUv:ft&&v(S.metalnessMap.channel),roughnessMapUv:E&&v(S.roughnessMap.channel),anisotropyMapUv:gt&&v(S.anisotropyMap.channel),clearcoatMapUv:Mt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:St&&v(S.sheenRoughnessMap.channel),specularMapUv:ee&&v(S.specularMap.channel),specularColorMapUv:Wt&&v(S.specularColorMap.channel),specularIntensityMapUv:ge&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:pt&&v(S.thicknessMap.channel),alphaMapUv:J&&v(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(wt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(ae||J),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:F.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:It,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:ae&&S.map.isVideoTexture===!0&&de.getTransfer(S.map.colorSpace)===xe,decodeVideoTextureEmissive:Dt&&S.emissiveMap.isVideoTexture===!0&&de.getTransfer(S.emissiveMap.colorSpace)===xe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===nn,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function f(S){const _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)_.push(R),_.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(w(_,S),b(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function w(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function b(S,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const _=g[S.type];let R;if(_){const V=Un[_];R=vf.clone(V.uniforms)}else R=S.uniforms;return R}function D(S,_){let R;for(let V=0,F=h.length;V<F;V++){const k=h[V];if(k.cacheKey===_){R=k,++R.usedTimes;break}}return R===void 0&&(R=new Cv(i,_,S,r),h.push(R)),R}function P(S){if(--S.usedTimes===0){const _=h.indexOf(S);h[_]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:D,releaseProgram:P,releaseShaderCache:A,programs:h,dispose:L}}function Iv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Uv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ah(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,d,p,g,v,m){const f=a(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,v,m){const f=a(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Uv),n.length>1&&n.sort(d||rh),s.length>1&&s.sort(d||rh)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Fv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ah,i.set(n,[a])):s>=r.length?(a=new ah,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new ht};break;case"SpotLight":e={position:new C,direction:new C,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Ov(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Bv=0;function zv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kv(i){const t=new Nv,e=Ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,r=new me,a=new me;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,w=0,b=0,M=0,D=0,P=0,A=0;c.sort(zv);for(let S=0,_=c.length;S<_;S++){const R=c[S],V=R.color,F=R.intensity,k=R.distance,I=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=V.r*F,u+=V.g*F,d+=V.b*F;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],F);A++}else if(R.isDirectionalLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,B=e.get(R);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=U,p++}else if(R.isSpotLight){const U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(V).multiplyScalar(F),U.distance=k,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[v]=U;const H=R.shadow;if(R.map&&(n.spotLightMap[D]=R.map,D++,H.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[v]=H.matrix,R.castShadow){const B=e.get(R);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=I,M++}v++}else if(R.isRectAreaLight){const U=t.get(R);U.color.copy(V).multiplyScalar(F),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=U,m++}else if(R.isPointLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const H=R.shadow,B=e.get(R);B.shadowIntensity=H.intensity,B.shadowBias=H.bias,B.shadowNormalBias=H.normalBias,B.shadowRadius=H.radius,B.shadowMapSize=H.mapSize,B.shadowCameraNear=H.camera.near,B.shadowCameraFar=H.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=U,g++}else if(R.isHemisphereLight){const U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(F),U.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[f]=U,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==M||L.numSpotMaps!==D||L.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+D-P,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=M,L.numSpotMaps=D,L.numLightProbes=A,n.version=Bv++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){const b=c[f];if(b.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function oh(i){const t=new kv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Hv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new oh(i),t.set(s,[o])):r>=a.length?(o=new oh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`;function Wv(i,t,e){let n=new Pl;const s=new ot,r=new ot,a=new Me,o=new hp({depthPacking:bd}),l=new up,c={},h=e.maxTextureSize,u={[ii]:rn,[rn]:ii,[nn]:nn},d=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Gv,fragmentShader:Vv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let f=this.type;this.render=function(P,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const S=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),V=i.state;V.setBlending(pi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const F=f!==Jn&&this.type===Jn,k=f===Jn&&this.type!==Jn;for(let I=0,U=P.length;I<U;I++){const H=P[I],B=H.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Z=B.getFrameExtents();if(s.multiply(Z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y)),B.map===null||F===!0||k===!0){const ut=this.type!==Jn?{minFilter:xn,magFilter:xn}:{};B.map!==null&&B.map.dispose(),B.map=new Oi(s.x,s.y,ut),B.map.texture.name=H.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const K=B.getViewportCount();for(let ut=0;ut<K;ut++){const It=B.getViewport(ut);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),V.viewport(a),B.updateMatrices(H,ut),n=B.getFrustum(),M(A,L,B.camera,H,this.type)}B.isPointLightShadow!==!0&&this.type===Jn&&w(B,L),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,R)};function w(P,A){const L=t.update(v);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Oi(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(A,null,L,d,v,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(A,null,L,p,v,null)}function b(P,A,L,S){let _=null;const R=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(R!==void 0)_=R;else if(_=L.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const V=_.uuid,F=A.uuid;let k=c[V];k===void 0&&(k={},c[V]=k);let I=k[F];I===void 0&&(I=_.clone(),k[F]=I,A.addEventListener("dispose",D)),_=I}if(_.visible=A.visible,_.wireframe=A.wireframe,S===Jn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const V=i.properties.get(_);V.light=L}return _}function M(P,A,L,S,_){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&_===Jn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);const F=t.update(P),k=P.material;if(Array.isArray(k)){const I=F.groups;for(let U=0,H=I.length;U<H;U++){const B=I[U],Z=k[B.materialIndex];if(Z&&Z.visible){const K=b(P,Z,S,_);P.onBeforeShadow(i,P,A,L,F,K,B),i.renderBufferDirect(L,null,F,K,P,B),P.onAfterShadow(i,P,A,L,F,K,B)}}}else if(k.visible){const I=b(P,k,S,_);P.onBeforeShadow(i,P,A,L,F,I,null),i.renderBufferDirect(L,null,F,I,P,null),P.onAfterShadow(i,P,A,L,F,I,null)}}const V=P.children;for(let F=0,k=V.length;F<k;F++)M(V[F],A,L,S,_)}function D(P){P.target.removeEventListener("dispose",D);for(const L in c){const S=c[L],_=P.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}const Xv={[_o]:xo,[yo]:bo,[Mo]:wo,[Ms]:So,[xo]:_o,[bo]:yo,[wo]:Mo,[So]:Ms};function qv(i,t){function e(){let O=!1;const pt=new Me;let Y=null;const J=new Me(0,0,0,0);return{setMask:function(yt){Y!==yt&&!O&&(i.colorMask(yt,yt,yt,yt),Y=yt)},setLocked:function(yt){O=yt},setClear:function(yt,xt,qt,Te,le){le===!0&&(yt*=Te,xt*=Te,qt*=Te),pt.set(yt,xt,qt,Te),J.equals(pt)===!1&&(i.clearColor(yt,xt,qt,Te),J.copy(pt))},reset:function(){O=!1,Y=null,J.set(-1,0,0,0)}}}function n(){let O=!1,pt=!1,Y=null,J=null,yt=null;return{setReversed:function(xt){if(pt!==xt){const qt=t.get("EXT_clip_control");pt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Te=yt;yt=null,this.setClear(Te)}pt=xt},getReversed:function(){return pt},setTest:function(xt){xt?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(xt){Y!==xt&&!O&&(i.depthMask(xt),Y=xt)},setFunc:function(xt){if(pt&&(xt=Xv[xt]),J!==xt){switch(xt){case _o:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case Ms:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=xt}},setLocked:function(xt){O=xt},setClear:function(xt){yt!==xt&&(pt&&(xt=1-xt),i.clearDepth(xt),yt=xt)},reset:function(){O=!1,Y=null,J=null,yt=null,pt=!1}}}function s(){let O=!1,pt=null,Y=null,J=null,yt=null,xt=null,qt=null,Te=null,le=null;return{setTest:function(pe){O||(pe?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(pe){pt!==pe&&!O&&(i.stencilMask(pe),pt=pe)},setFunc:function(pe,st,Yt){(Y!==pe||J!==st||yt!==Yt)&&(i.stencilFunc(pe,st,Yt),Y=pe,J=st,yt=Yt)},setOp:function(pe,st,Yt){(xt!==pe||qt!==st||Te!==Yt)&&(i.stencilOp(pe,st,Yt),xt=pe,qt=st,Te=Yt)},setLocked:function(pe){O=pe},setClear:function(pe){le!==pe&&(i.clearStencil(pe),le=pe)},reset:function(){O=!1,pt=null,Y=null,J=null,yt=null,xt=null,qt=null,Te=null,le=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,b=null,M=null,D=null,P=null,A=new ht(0,0,0),L=0,S=!1,_=null,R=null,V=null,F=null,k=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,H=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=H>=2);let Z=null,K={};const ut=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Ft=new Me().fromArray(ut),X=new Me().fromArray(It);function tt(O,pt,Y,J){const yt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(O,xt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Y;qt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(pt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return xt}const dt={};dt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ms),nt(!1),wt(Xl),lt(i.CULL_FACE),T(pi);function lt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Lt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Qt(O,pt){return u[O]!==pt?(i.bindFramebuffer(O,pt),u[O]=pt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Pt(O,pt){let Y=p,J=!1;if(O){Y=d.get(pt),Y===void 0&&(Y=[],d.set(pt,Y));const yt=O.textures;if(Y.length!==yt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,qt=yt.length;xt<qt;xt++)Y[xt]=i.COLOR_ATTACHMENT0+xt;Y.length=yt.length,J=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,J=!0);J&&i.drawBuffers(Y)}function ae(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const it={[Ri]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};it[Ju]=i.MIN,it[Qu]=i.MAX;const et={[td]:i.ZERO,[ed]:i.ONE,[nd]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[ad]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[vo]:i.ONE_MINUS_SRC_ALPHA,[od]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function T(O,pt,Y,J,yt,xt,qt,Te,le,pe){if(O===pi){v===!0&&(Lt(i.BLEND),v=!1);return}if(v===!1&&(lt(i.BLEND),v=!0),O!==$u){if(O!==m||pe!==S){if((f!==Ri||M!==Ri)&&(i.blendEquation(i.FUNC_ADD),f=Ri,M=Ri),pe)switch(O){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Se:i.blendFunc(i.ONE,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Se:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}w=null,b=null,D=null,P=null,A.set(0,0,0),L=0,m=O,S=pe}return}yt=yt||pt,xt=xt||Y,qt=qt||J,(pt!==f||yt!==M)&&(i.blendEquationSeparate(it[pt],it[yt]),f=pt,M=yt),(Y!==w||J!==b||xt!==D||qt!==P)&&(i.blendFuncSeparate(et[Y],et[J],et[xt],et[qt]),w=Y,b=J,D=xt,P=qt),(Te.equals(A)===!1||le!==L)&&(i.blendColor(Te.r,Te.g,Te.b,le),A.copy(Te),L=le),m=O,S=!1}function Ut(O,pt){O.side===nn?Lt(i.CULL_FACE):lt(i.CULL_FACE);let Y=O.side===rn;pt&&(Y=!Y),nt(Y),O.blending===Ui&&O.transparent===!1?T(pi):T(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const J=O.stencilWrite;o.setTest(J),J&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(O){_!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),_=O)}function wt(O){O!==qu?(lt(i.CULL_FACE),O!==R&&(O===Xl?i.cullFace(i.BACK):O===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),R=O}function ct(O){O!==V&&(U&&i.lineWidth(O),V=O)}function Dt(O,pt,Y){O?(lt(i.POLYGON_OFFSET_FILL),(F!==pt||k!==Y)&&(i.polygonOffset(pt,Y),F=pt,k=Y)):Lt(i.POLYGON_OFFSET_FILL)}function ft(O){O?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function E(O){O===void 0&&(O=i.TEXTURE0+I-1),Z!==O&&(i.activeTexture(O),Z=O)}function y(O,pt,Y){Y===void 0&&(Z===null?Y=i.TEXTURE0+I-1:Y=Z);let J=K[Y];J===void 0&&(J={type:void 0,texture:void 0},K[Y]=J),(J.type!==O||J.texture!==pt)&&(Z!==Y&&(i.activeTexture(Y),Z=Y),i.bindTexture(O,pt||dt[O]),J.type=O,J.texture=pt)}function G(){const O=K[Z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(O){Ft.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ft.copy(O))}function St(O){X.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function ee(O,pt){let Y=c.get(pt);Y===void 0&&(Y=new WeakMap,c.set(pt,Y));let J=Y.get(O);J===void 0&&(J=i.getUniformBlockIndex(pt,O.name),Y.set(O,J))}function Wt(O,pt){const J=c.get(pt).get(O);l.get(pt)!==J&&(i.uniformBlockBinding(pt,J,O.__bindingPointIndex),l.set(pt,J))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,K={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,b=null,M=null,D=null,P=null,A=new ht(0,0,0),L=0,S=!1,_=null,R=null,V=null,F=null,k=null,Ft.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Lt,bindFramebuffer:Qt,drawBuffers:Pt,useProgram:ae,setBlending:T,setMaterial:Ut,setFlipSided:nt,setCullFace:wt,setLineWidth:ct,setPolygonOffset:Dt,setScissorTest:ft,activeTexture:E,bindTexture:y,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:Et,texImage3D:Bt,updateUBOMapping:ee,uniformBlockBinding:Wt,texStorage2D:te,texStorage3D:at,texSubImage2D:j,texSubImage3D:Rt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Mt,scissor:Ht,viewport:St,reset:ge}}function Yv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return p?new OffscreenCanvas(E,y):da("canvas")}function v(E,y,G){let $=1;const Q=ft(E);if((Q.width>G||Q.height>G)&&($=G/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const j=Math.floor($*Q.width),Rt=Math.floor($*Q.height);u===void 0&&(u=g(j,Rt));const gt=y?g(j,Rt):u;return gt.width=j,gt.height=Rt,gt.getContext("2d").drawImage(E,0,0,j,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+j+"x"+Rt+")."),gt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,y,G,$,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=y;if(y===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),y===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),y===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),y===i.RGBA){const Rt=Q?ha:de.getTransfer($);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Rt===xe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(E,y){let G;return E?y===null||y===Ni||y===ws?G=i.DEPTH24_STENCIL8:y===On?G=i.DEPTH32F_STENCIL8:y===er&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ni||y===ws?G=i.DEPTH_COMPONENT24:y===On?G=i.DEPTH_COMPONENT32F:y===er&&(G=i.DEPTH_COMPONENT16),G}function D(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==xn&&E.minFilter!==Nn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function P(E){const y=E.target;y.removeEventListener("dispose",P),L(y),y.isVideoTexture&&h.delete(y)}function A(E){const y=E.target;y.removeEventListener("dispose",A),_(y)}function L(E){const y=n.get(E);if(y.__webglInit===void 0)return;const G=E.source,$=d.get(G);if($){const Q=$[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(E),Object.keys($).length===0&&d.delete(G)}n.remove(E)}function S(E){const y=n.get(E);i.deleteTexture(y.__webglTexture);const G=E.source,$=d.get(G);delete $[y.__cacheKey],a.memory.textures--}function _(E){const y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let Q=0;Q<y.__webglFramebuffer[$].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[$][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=E.textures;for(let $=0,Q=G.length;$<Q;$++){const j=n.get(G[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(E)}let R=0;function V(){R=0}function F(){const E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function k(E){const y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function I(E,y){const G=n.get(E);if(E.isVideoTexture&&ct(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){const $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,E,y);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function U(E,y){const G=n.get(E);if(E.version>0&&G.__version!==E.version){X(G,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function H(E,y){const G=n.get(E);if(E.version>0&&G.__version!==E.version){X(G,E,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function B(E,y){const G=n.get(E);if(E.version>0&&G.__version!==E.version){tt(G,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}const Z={[Ao]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},K={[xn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},ut={[Ed]:i.NEVER,[Ld]:i.ALWAYS,[Td]:i.LESS,[Vh]:i.LEQUAL,[Ad]:i.EQUAL,[Pd]:i.GEQUAL,[Cd]:i.GREATER,[Rd]:i.NOTEQUAL};function It(E,y){if(y.type===On&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Nn||y.magFilter===wa||y.magFilter===fr||y.magFilter===Di||y.minFilter===Nn||y.minFilter===wa||y.minFilter===fr||y.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Z[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Z[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Z[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,K[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,K[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===xn||y.minFilter!==fr&&y.minFilter!==Di||y.type===On&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ft(E,y){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",P));const $=y.source;let Q=d.get($);Q===void 0&&(Q={},d.set($,Q));const j=k(y);if(j!==E.__cacheKey){Q[j]===void 0&&(Q[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[j].usedTimes++;const Rt=Q[E.__cacheKey];Rt!==void 0&&(Q[E.__cacheKey].usedTimes--,Rt.usedTimes===0&&S(y)),E.__cacheKey=j,E.__webglTexture=Q[j].texture}return G}function X(E,y,G){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);const Q=Ft(E,y),j=y.source;e.bindTexture($,E.__webglTexture,i.TEXTURE0+G);const Rt=n.get(j);if(j.version!==Rt.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);const gt=de.getPrimaries(de.workingColorSpace),Mt=y.colorSpace===fi?null:de.getPrimaries(y.colorSpace),te=y.colorSpace===fi||gt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let at=v(y.image,!1,s.maxTextureSize);at=Dt(y,at);const Et=r.convert(y.format,y.colorSpace),Bt=r.convert(y.type);let Ht=b(y.internalFormat,Et,Bt,y.colorSpace,y.isVideoTexture);It($,y);let St;const ee=y.mipmaps,Wt=y.isVideoTexture!==!0,ge=Rt.__version===void 0||Q===!0,O=j.dataReady,pt=D(y,at);if(y.isDepthTexture)Ht=M(y.format===Es,y.type),ge&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Ht,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,Et,Bt,null));else if(y.isDataTexture)if(ee.length>0){Wt&&ge&&e.texStorage2D(i.TEXTURE_2D,pt,Ht,ee[0].width,ee[0].height);for(let Y=0,J=ee.length;Y<J;Y++)St=ee[Y],Wt?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,Et,Bt,St.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,St.width,St.height,0,Et,Bt,St.data);y.generateMipmaps=!1}else Wt?(ge&&e.texStorage2D(i.TEXTURE_2D,pt,Ht,at.width,at.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Et,Bt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,Et,Bt,at.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Wt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ht,ee[0].width,ee[0].height,at.depth);for(let Y=0,J=ee.length;Y<J;Y++)if(St=ee[Y],y.format!==Ln)if(Et!==null)if(Wt){if(O)if(y.layerUpdates.size>0){const yt=Oc(St.width,St.height,y.format,y.type);for(const xt of y.layerUpdates){const qt=St.data.subarray(xt*yt/St.data.BYTES_PER_ELEMENT,(xt+1)*yt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,xt,St.width,St.height,1,Et,qt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,St.width,St.height,at.depth,Et,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,St.width,St.height,at.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,St.width,St.height,at.depth,Et,Bt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,St.width,St.height,at.depth,0,Et,Bt,St.data)}else{Wt&&ge&&e.texStorage2D(i.TEXTURE_2D,pt,Ht,ee[0].width,ee[0].height);for(let Y=0,J=ee.length;Y<J;Y++)St=ee[Y],y.format!==Ln?Et!==null?Wt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,Et,St.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ht,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St.width,St.height,Et,Bt,St.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,St.width,St.height,0,Et,Bt,St.data)}else if(y.isDataArrayTexture)if(Wt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ht,at.width,at.height,at.depth),O)if(y.layerUpdates.size>0){const Y=Oc(at.width,at.height,y.format,y.type);for(const J of y.layerUpdates){const yt=at.data.subarray(J*Y/at.data.BYTES_PER_ELEMENT,(J+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,at.width,at.height,1,Et,Bt,yt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Bt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,at.width,at.height,at.depth,0,Et,Bt,at.data);else if(y.isData3DTexture)Wt?(ge&&e.texStorage3D(i.TEXTURE_3D,pt,Ht,at.width,at.height,at.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Bt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,at.width,at.height,at.depth,0,Et,Bt,at.data);else if(y.isFramebufferTexture){if(ge)if(Wt)e.texStorage2D(i.TEXTURE_2D,pt,Ht,at.width,at.height);else{let Y=at.width,J=at.height;for(let yt=0;yt<pt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Ht,Y,J,0,Et,Bt,null),Y>>=1,J>>=1}}else if(ee.length>0){if(Wt&&ge){const Y=ft(ee[0]);e.texStorage2D(i.TEXTURE_2D,pt,Ht,Y.width,Y.height)}for(let Y=0,J=ee.length;Y<J;Y++)St=ee[Y],Wt?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Et,Bt,St):e.texImage2D(i.TEXTURE_2D,Y,Ht,Et,Bt,St);y.generateMipmaps=!1}else if(Wt){if(ge){const Y=ft(at);e.texStorage2D(i.TEXTURE_2D,pt,Ht,Y.width,Y.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Bt,at)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Et,Bt,at);m(y)&&f($),Rt.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function tt(E,y,G){if(y.image.length!==6)return;const $=Ft(E,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);const j=n.get(Q);if(Q.version!==j.__version||$===!0){e.activeTexture(i.TEXTURE0+G);const Rt=de.getPrimaries(de.workingColorSpace),gt=y.colorSpace===fi?null:de.getPrimaries(y.colorSpace),Mt=y.colorSpace===fi||Rt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const te=y.isCompressedTexture||y.image[0].isCompressedTexture,at=y.image[0]&&y.image[0].isDataTexture,Et=[];for(let J=0;J<6;J++)!te&&!at?Et[J]=v(y.image[J],!0,s.maxCubemapSize):Et[J]=at?y.image[J].image:y.image[J],Et[J]=Dt(y,Et[J]);const Bt=Et[0],Ht=r.convert(y.format,y.colorSpace),St=r.convert(y.type),ee=b(y.internalFormat,Ht,St,y.colorSpace),Wt=y.isVideoTexture!==!0,ge=j.__version===void 0||$===!0,O=Q.dataReady;let pt=D(y,Bt);It(i.TEXTURE_CUBE_MAP,y);let Y;if(te){Wt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,ee,Bt.width,Bt.height);for(let J=0;J<6;J++){Y=Et[J].mipmaps;for(let yt=0;yt<Y.length;yt++){const xt=Y[yt];y.format!==Ln?Ht!==null?Wt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,xt.width,xt.height,Ht,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,ee,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,xt.width,xt.height,Ht,St,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,ee,xt.width,xt.height,0,Ht,St,xt.data)}}}else{if(Y=y.mipmaps,Wt&&ge){Y.length>0&&pt++;const J=ft(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,ee,J.width,J.height)}for(let J=0;J<6;J++)if(at){Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Et[J].width,Et[J].height,Ht,St,Et[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ee,Et[J].width,Et[J].height,0,Ht,St,Et[J].data);for(let yt=0;yt<Y.length;yt++){const qt=Y[yt].image[J].image;Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,qt.width,qt.height,Ht,St,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,ee,qt.width,qt.height,0,Ht,St,qt.data)}}else{Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ht,St,Et[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ee,Ht,St,Et[J]);for(let yt=0;yt<Y.length;yt++){const xt=Y[yt];Wt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,Ht,St,xt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,ee,Ht,St,xt.image[J])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),j.__version=Q.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function dt(E,y,G,$,Q,j){const Rt=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),Mt=b(G.internalFormat,Rt,gt,G.colorSpace),te=n.get(y),at=n.get(G);if(at.__renderTarget=y,!te.__hasExternalTextures){const Et=Math.max(1,y.width>>j),Bt=Math.max(1,y.height>>j);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,j,Mt,Et,Bt,y.depth,0,Rt,gt,null):e.texImage2D(Q,j,Mt,Et,Bt,0,Rt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),wt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Q,at.__webglTexture,0,nt(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Q,at.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(E,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){const $=y.depthTexture,Q=$&&$.isDepthTexture?$.type:null,j=M(y.stencilBuffer,Q),Rt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=nt(y);wt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,j,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,E)}else{const $=y.textures;for(let Q=0;Q<$.length;Q++){const j=$[Q],Rt=r.convert(j.format,j.colorSpace),gt=r.convert(j.type),Mt=b(j.internalFormat,Rt,gt,j.colorSpace),te=nt(y);G&&wt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Mt,y.width,y.height):wt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Mt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),I(y.depthTexture,0);const Q=$.__webglTexture,j=nt(y);if(y.depthTexture.format===gs)wt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===Es)wt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Qt(E){const y=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){const $=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=$}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Lt(y.__webglFramebuffer,E)}else if(G){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),lt(y.__webglDepthbuffer[$],E,!1);else{const Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),lt(y.__webglDepthbuffer,E,!1);else{const $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(E,y,G){const $=n.get(E);y!==void 0&&dt($.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Qt(E)}function ae(E){const y=E.texture,G=n.get(E),$=n.get(y);E.addEventListener("dispose",A);const Q=E.textures,j=E.isWebGLCubeRenderTarget===!0,Rt=Q.length>1;if(Rt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)G.__webglFramebuffer[gt][Mt]=i.createFramebuffer()}else G.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<y.mipmaps.length;gt++)G.__webglFramebuffer[gt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let gt=0,Mt=Q.length;gt<Mt;gt++){const te=n.get(Q[gt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&wt(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<Q.length;gt++){const Mt=Q[gt];G.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);const te=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),Et=b(Mt.internalFormat,te,at,Mt.colorSpace,E.isXRRenderTarget===!0),Bt=nt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),It(i.TEXTURE_CUBE_MAP,y);for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)dt(G.__webglFramebuffer[gt][Mt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Mt);else dt(G.__webglFramebuffer[gt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(y)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let gt=0,Mt=Q.length;gt<Mt;gt++){const te=Q[gt],at=n.get(te);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),It(i.TEXTURE_2D,te),dt(G.__webglFramebuffer,E,te,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,0),m(te)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,$.__webglTexture),It(gt,y),y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)dt(G.__webglFramebuffer[Mt],E,y,i.COLOR_ATTACHMENT0,gt,Mt);else dt(G.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,gt,0);m(y)&&f(gt),e.unbindTexture()}E.depthBuffer&&Qt(E)}function it(E){const y=E.textures;for(let G=0,$=y.length;G<$;G++){const Q=y[G];if(m(Q)){const j=w(E),Rt=n.get(Q).__webglTexture;e.bindTexture(j,Rt),f(j),e.unbindTexture()}}}const et=[],T=[];function Ut(E){if(E.samples>0){if(wt(E)===!1){const y=E.textures,G=E.width,$=E.height;let Q=i.COLOR_BUFFER_BIT;const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(E),gt=y.length>1;if(gt)for(let Mt=0;Mt<y.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Mt=0;Mt<y.length;Mt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);const te=n.get(y[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,Q,i.NEAREST),l===!0&&(et.length=0,T.length=0,et.push(i.COLOR_ATTACHMENT0+Mt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(et.push(j),T.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Mt=0;Mt<y.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);const te=n.get(y[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function nt(E){return Math.min(s.maxSamples,E.samples)}function wt(E){const y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ct(E){const y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Dt(E,y){const G=E.colorSpace,$=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Ts&&G!==fi&&(de.getTransfer(G)===xe?($!==Ln||Q!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function ft(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=V,this.setTexture2D=I,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=B,this.rebindTextures=Pt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=wt}function jv(i,t){function e(n,s=fi){let r;const a=de.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.BYTE;if(n===Uh)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===hr)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===Ln)return i.RGBA;if(n===Bh)return i.LUMINANCE;if(n===zh)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===kh)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Po||n===Lo||n===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Uo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===jo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===No)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ko)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===Zo||n===Ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sa)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Jo||n===Qo||n===tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`;class Kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ee({vertexShader:$v,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jv extends Vi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const v=new Kv,m=e.getContextAttributes();let f=null,w=null;const b=[],M=[],D=new ot;let P=null;const A=new hn;A.viewport=new Me;const L=new hn;L.viewport=new Me;const S=[A,L],_=new gp;let R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=b[X];return tt===void 0&&(tt=new Wa,b[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=b[X];return tt===void 0&&(tt=new Wa,b[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=b[X];return tt===void 0&&(tt=new Wa,b[X]=tt),tt.getHandSpace()};function F(X){const tt=M.indexOf(X.inputSource);if(tt===-1)return;const dt=b[tt];dt!==void 0&&(dt.update(X.inputSource,X.frame,c||a),dt.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",I);for(let X=0;X<b.length;X++){const tt=M[X];tt!==null&&(M[X]=null,b[X].disconnect(tt))}R=null,V=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,lt=null,Lt=null;m.depth&&(Lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=m.stencil?Es:gs,lt=m.stencil?ws:Ni);const Qt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Oi(d.textureWidth,d.textureHeight,{format:Ln,type:si,depthTexture:new nu(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Oi(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:si,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(X){for(let tt=0;tt<X.removed.length;tt++){const dt=X.removed[tt],lt=M.indexOf(dt);lt>=0&&(M[lt]=null,b[lt].disconnect(dt))}for(let tt=0;tt<X.added.length;tt++){const dt=X.added[tt];let lt=M.indexOf(dt);if(lt===-1){for(let Qt=0;Qt<b.length;Qt++)if(Qt>=M.length){M.push(dt),lt=Qt;break}else if(M[Qt]===null){M[Qt]=dt,lt=Qt;break}if(lt===-1)break}const Lt=b[lt];Lt&&Lt.connect(dt)}}const U=new C,H=new C;function B(X,tt,dt){U.setFromMatrixPosition(tt.matrixWorld),H.setFromMatrixPosition(dt.matrixWorld);const lt=U.distanceTo(H),Lt=tt.projectionMatrix.elements,Qt=dt.projectionMatrix.elements,Pt=Lt[14]/(Lt[10]-1),ae=Lt[14]/(Lt[10]+1),it=(Lt[9]+1)/Lt[5],et=(Lt[9]-1)/Lt[5],T=(Lt[8]-1)/Lt[0],Ut=(Qt[8]+1)/Qt[0],nt=Pt*T,wt=Pt*Ut,ct=lt/(-T+Ut),Dt=ct*-T;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Dt),X.translateZ(ct),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Lt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const ft=Pt+ct,E=ae+ct,y=nt-Dt,G=wt+(lt-Dt),$=it*ae/E*ft,Q=et*ae/E*ft;X.projectionMatrix.makePerspective(y,G,$,Q,ft,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Z(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,dt=X.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),_.near=L.near=A.near=tt,_.far=L.far=A.far=dt,(R!==_.near||V!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,V=_.far),A.layers.mask=X.layers.mask|2,L.layers.mask=X.layers.mask|4,_.layers.mask=A.layers.mask|L.layers.mask;const lt=X.parent,Lt=_.cameras;Z(_,lt);for(let Qt=0;Qt<Lt.length;Qt++)Z(Lt[Qt],lt);Lt.length===2?B(_,A,L):_.projectionMatrix.copy(A.projectionMatrix),K(X,_,lt)};function K(X,tt,dt){dt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(dt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ut=null;function It(X,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){const dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let lt=!1;dt.length!==_.cameras.length&&(_.cameras.length=0,lt=!0);for(let Pt=0;Pt<dt.length;Pt++){const ae=dt[Pt];let it=null;if(p!==null)it=p.getViewport(ae);else{const T=u.getViewSubImage(d,ae);it=T.viewport,Pt===0&&(t.setRenderTargetTextures(w,T.colorTexture,d.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(w))}let et=S[Pt];et===void 0&&(et=new hn,et.layers.enable(Pt),et.viewport=new Me,S[Pt]=et),et.matrix.fromArray(ae.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ae.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(it.x,it.y,it.width,it.height),Pt===0&&(_.matrix.copy(et.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),lt===!0&&_.cameras.push(et)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Pt=u.getDepthInformation(dt[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,s.renderState)}}for(let dt=0;dt<b.length;dt++){const lt=M[dt],Lt=b[dt];lt!==null&&Lt!==void 0&&Lt.update(lt,tt,c||a)}ut&&ut(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const Ft=new pu;Ft.setAnimationLoop(It),this.setAnimationLoop=function(X){ut=X},this.dispose=function(){}}}const Ti=new Hn,Qv=new me;function t_(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Zh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,b,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===rn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===rn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const w=t.get(f),b=w.envMap,M=w.envMapRotation;b&&(m.envMap.value=b,Ti.copy(M),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(Ti)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){const M=b.program;n.uniformBlockBinding(w,M)}function c(w,b){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));const D=b.program;n.updateUBOMapping(w,D);const P=t.render.frame;r[w.id]!==P&&(d(w),r[w.id]=P)}function h(w){const b=u();w.__bindingPointIndex=b;const M=i.createBuffer(),D=w.__size,P=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,D,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const b=s[w.id],M=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let P=0,A=M.length;P<A;P++){const L=Array.isArray(M[P])?M[P]:[M[P]];for(let S=0,_=L.length;S<_;S++){const R=L[S];if(p(R,P,S,D)===!0){const V=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let I=0;I<F.length;I++){const U=F[I],H=v(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,V+k,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,M,D){const P=w.value,A=b+"_"+M;if(D[A]===void 0)return typeof P=="number"||typeof P=="boolean"?D[A]=P:D[A]=P.clone(),!0;{const L=D[A];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return D[A]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function g(w){const b=w.uniforms;let M=0;const D=16;for(let A=0,L=b.length;A<L;A++){const S=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,R=S.length;_<R;_++){const V=S[_],F=Array.isArray(V.value)?V.value:[V.value];for(let k=0,I=F.length;k<I;k++){const U=F[k],H=v(U),B=M%D,Z=B%H.boundary,K=B+Z;M+=Z,K!==0&&D-K<H.storage&&(M+=D-K),V.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=H.storage}}}const P=M%D;return P>0&&(M+=D-P),w.__size=M,w.__cache={},this}function v(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){const b=w.target;b.removeEventListener("dispose",m);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(const w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class n_{constructor(t={}){const{canvas:e=jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this.toneMapping=mi,this.toneMappingExposure=1;const M=this;let D=!1,P=0,A=0,L=null,S=-1,_=null;const R=new Me,V=new Me;let F=null;const k=new ht(0);let I=0,U=e.width,H=e.height,B=1,Z=null,K=null;const ut=new Me(0,0,U,H),It=new Me(0,0,U,H);let Ft=!1;const X=new Pl;let tt=!1,dt=!1;this.transmissionResolutionScale=1;const lt=new me,Lt=new me,Qt=new C,Pt=new Me,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function et(){return L===null?B:1}let T=n;function Ut(x,N){return e.getContext(x,N)}try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),T===null){const N="webgl2";if(T=Ut(N,x),T===null)throw Ut(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let nt,wt,ct,Dt,ft,E,y,G,$,Q,j,Rt,gt,Mt,te,at,Et,Bt,Ht,St,ee,Wt,ge,O;function pt(){nt=new dg(T),nt.init(),Wt=new jv(T,nt),wt=new rg(T,nt,t,Wt),ct=new qv(T,nt),wt.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),Dt=new mg(T),ft=new Iv,E=new Yv(T,nt,ct,ft,wt,Wt,Dt),y=new og(M),G=new ug(M),$=new Mp(T),ge=new ig(T,$),Q=new fg(T,$,Dt,ge),j=new vg(T,Q,$,Dt),Ht=new gg(T,wt,E),at=new ag(ft),Rt=new Dv(M,y,G,nt,wt,ge,at),gt=new t_(M,ft),Mt=new Fv,te=new Hv(nt),Bt=new ng(M,y,G,ct,j,p,l),Et=new Wv(M,j,wt),O=new e_(T,Dt,wt,ct),St=new sg(T,nt,Dt),ee=new pg(T,nt,Dt),Dt.programs=Rt.programs,M.capabilities=wt,M.extensions=nt,M.properties=ft,M.renderLists=Mt,M.shadowMap=Et,M.state=ct,M.info=Dt}pt();const Y=new Jv(M,T);this.xr=Y,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const x=nt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=nt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(x){x!==void 0&&(B=x,this.setSize(U,H,!1))},this.getSize=function(x){return x.set(U,H)},this.setSize=function(x,N,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=x,H=N,e.width=Math.floor(x*B),e.height=Math.floor(N*B),W===!0&&(e.style.width=x+"px",e.style.height=N+"px"),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(U*B,H*B).floor()},this.setDrawingBufferSize=function(x,N,W){U=x,H=N,B=W,e.width=Math.floor(x*W),e.height=Math.floor(N*W),this.setViewport(0,0,x,N)},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(ut)},this.setViewport=function(x,N,W,q){x.isVector4?ut.set(x.x,x.y,x.z,x.w):ut.set(x,N,W,q),ct.viewport(R.copy(ut).multiplyScalar(B).round())},this.getScissor=function(x){return x.copy(It)},this.setScissor=function(x,N,W,q){x.isVector4?It.set(x.x,x.y,x.z,x.w):It.set(x,N,W,q),ct.scissor(V.copy(It).multiplyScalar(B).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(x){ct.setScissorTest(Ft=x)},this.setOpaqueSort=function(x){Z=x},this.setTransparentSort=function(x){K=x},this.getClearColor=function(x){return x.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(x=!0,N=!0,W=!0){let q=0;if(x){let z=!1;if(L!==null){const rt=L.texture.format;z=rt===Tl||rt===El||rt===wl}if(z){const rt=L.texture.type,mt=rt===si||rt===Ni||rt===er||rt===ws||rt===Ml||rt===Sl,Tt=Bt.getClearColor(),bt=Bt.getClearAlpha(),Gt=Tt.r,Vt=Tt.g,Nt=Tt.b;mt?(g[0]=Gt,g[1]=Vt,g[2]=Nt,g[3]=bt,T.clearBufferuiv(T.COLOR,0,g)):(v[0]=Gt,v[1]=Vt,v[2]=Nt,v[3]=bt,T.clearBufferiv(T.COLOR,0,v))}else q|=T.COLOR_BUFFER_BIT}N&&(q|=T.DEPTH_BUFFER_BIT),W&&(q|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Bt.dispose(),Mt.dispose(),te.dispose(),ft.dispose(),y.dispose(),G.dispose(),j.dispose(),ge.dispose(),O.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ue),Y.removeEventListener("sessionend",he),ne.stop()};function J(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const x=Dt.autoReset,N=Et.enabled,W=Et.autoUpdate,q=Et.needsUpdate,z=Et.type;pt(),Dt.autoReset=x,Et.enabled=N,Et.autoUpdate=W,Et.needsUpdate=q,Et.type=z}function xt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function qt(x){const N=x.target;N.removeEventListener("dispose",qt),Te(N)}function Te(x){le(x),ft.remove(x)}function le(x){const N=ft.get(x).programs;N!==void 0&&(N.forEach(function(W){Rt.releaseProgram(W)}),x.isShaderMaterial&&Rt.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,W,q,z,rt){N===null&&(N=ae);const mt=z.isMesh&&z.matrixWorld.determinant()<0,Tt=fn(x,N,W,q,z);ct.setMaterial(q,mt);let bt=W.index,Gt=1;if(q.wireframe===!0){if(bt=Q.getWireframeAttribute(W),bt===void 0)return;Gt=2}const Vt=W.drawRange,Nt=W.attributes.position;let re=Vt.start*Gt,zt=(Vt.start+Vt.count)*Gt;rt!==null&&(re=Math.max(re,rt.start*Gt),zt=Math.min(zt,(rt.start+rt.count)*Gt)),bt!==null?(re=Math.max(re,0),zt=Math.min(zt,bt.count)):Nt!=null&&(re=Math.max(re,0),zt=Math.min(zt,Nt.count));const ie=zt-re;if(ie<0||ie===1/0)return;ge.setup(z,q,Tt,W,bt);let be,oe=St;if(bt!==null&&(be=$.get(bt),oe=ee,oe.setIndex(be)),z.isMesh)q.wireframe===!0?(ct.setLineWidth(q.wireframeLinewidth*et()),oe.setMode(T.LINES)):oe.setMode(T.TRIANGLES);else if(z.isLine){let Ot=q.linewidth;Ot===void 0&&(Ot=1),ct.setLineWidth(Ot*et()),z.isLineSegments?oe.setMode(T.LINES):z.isLineLoop?oe.setMode(T.LINE_LOOP):oe.setMode(T.LINE_STRIP)}else z.isPoints?oe.setMode(T.POINTS):z.isSprite&&oe.setMode(T.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ai("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ot=z._multiDrawStarts,De=z._multiDrawCounts,jt=z._multiDrawCount,Ve=bt?$.get(bt).bytesPerElement:1,En=ft.get(q).currentProgram.getUniforms();for(let We=0;We<jt;We++)En.setValue(T,"_gl_DrawID",We),oe.render(Ot[We]/Ve,De[We])}else if(z.isInstancedMesh)oe.renderInstances(re,ie,z.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,Ot);oe.renderInstances(re,ie,De)}else oe.render(re,ie)};function pe(x,N,W){x.transparent===!0&&x.side===nn&&x.forceSinglePass===!1?(x.side=rn,x.needsUpdate=!0,yn(x,N,W),x.side=ii,x.needsUpdate=!0,yn(x,N,W),x.side=nn):yn(x,N,W)}this.compile=function(x,N,W=null){W===null&&(W=x),f=te.get(W),f.init(N),b.push(f),W.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),x!==W&&x.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const q=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const rt=z.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){const Tt=rt[mt];pe(Tt,W,z),q.add(Tt)}else pe(rt,W,z),q.add(rt)}),f=b.pop(),q},this.compileAsync=function(x,N,W=null){const q=this.compile(x,N,W);return new Promise(z=>{function rt(){if(q.forEach(function(mt){ft.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){z(x);return}setTimeout(rt,10)}nt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let st=null;function Yt(x){st&&st(x)}function ue(){ne.stop()}function he(){ne.start()}const ne=new pu;ne.setAnimationLoop(Yt),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(x){st=x,Y.setAnimationLoop(x),x===null?ne.stop():ne.start()},Y.addEventListener("sessionstart",ue),Y.addEventListener("sessionend",he),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,N,L),f=te.get(x,b.length),f.init(N),b.push(f),Lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Lt),dt=this.localClippingEnabled,tt=at.init(this.clippingPlanes,dt),m=Mt.get(x,w.length),m.init(),w.push(m),Y.enabled===!0&&Y.isPresenting===!0){const rt=M.xr.getDepthSensingMesh();rt!==null&&Ae(rt,N,-1/0,M.sortObjects)}Ae(x,N,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Z,K),it=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,it&&Bt.addToRenderList(m,x),this.info.render.frame++,tt===!0&&at.beginShadows();const W=f.state.shadowsArray;Et.render(W,x,N),tt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,z=m.transmissive;if(f.setupLights(),N.isArrayCamera){const rt=N.cameras;if(z.length>0)for(let mt=0,Tt=rt.length;mt<Tt;mt++){const bt=rt[mt];un(q,z,x,bt)}it&&Bt.render(x);for(let mt=0,Tt=rt.length;mt<Tt;mt++){const bt=rt[mt];Le(m,x,bt,bt.viewport)}}else z.length>0&&un(q,z,x,N),it&&Bt.render(x),Le(m,x,N);L!==null&&A===0&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),x.isScene===!0&&x.onAfterRender(M,x,N),ge.resetDefaultState(),S=-1,_=null,b.pop(),b.length>0?(f=b[b.length-1],tt===!0&&at.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ae(x,N,W,q){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)W=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLight)f.pushLight(x),x.castShadow&&f.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||X.intersectsSprite(x)){q&&Pt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Lt);const mt=j.update(x),Tt=x.material;Tt.visible&&m.push(x,mt,Tt,W,Pt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||X.intersectsObject(x))){const mt=j.update(x),Tt=x.material;if(q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Pt.copy(x.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Pt.copy(mt.boundingSphere.center)),Pt.applyMatrix4(x.matrixWorld).applyMatrix4(Lt)),Array.isArray(Tt)){const bt=mt.groups;for(let Gt=0,Vt=bt.length;Gt<Vt;Gt++){const Nt=bt[Gt],re=Tt[Nt.materialIndex];re&&re.visible&&m.push(x,mt,re,W,Pt.z,Nt)}}else Tt.visible&&m.push(x,mt,Tt,W,Pt.z,null)}}const rt=x.children;for(let mt=0,Tt=rt.length;mt<Tt;mt++)Ae(rt[mt],N,W,q)}function Le(x,N,W,q){const z=x.opaque,rt=x.transmissive,mt=x.transparent;f.setupLightsView(W),tt===!0&&at.setGlobalState(M.clippingPlanes,W),q&&ct.viewport(R.copy(q)),z.length>0&&He(z,N,W),rt.length>0&&He(rt,N,W),mt.length>0&&He(mt,N,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function un(x,N,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Oi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?hr:si,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const rt=f.state.transmissionRenderTarget[q.id],mt=q.viewport||R;rt.setSize(mt.z*M.transmissionResolutionScale,mt.w*M.transmissionResolutionScale);const Tt=M.getRenderTarget();M.setRenderTarget(rt),M.getClearColor(k),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear(),it&&Bt.render(W);const bt=M.toneMapping;M.toneMapping=mi;const Gt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),tt===!0&&at.setGlobalState(M.clippingPlanes,q),He(x,W,q),E.updateMultisampleRenderTarget(rt),E.updateRenderTargetMipmap(rt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Nt=0,re=N.length;Nt<re;Nt++){const zt=N[Nt],ie=zt.object,be=zt.geometry,oe=zt.material,Ot=zt.group;if(oe.side===nn&&ie.layers.test(q.layers)){const De=oe.side;oe.side=rn,oe.needsUpdate=!0,Wn(ie,W,q,be,oe,Ot),oe.side=De,oe.needsUpdate=!0,Vt=!0}}Vt===!0&&(E.updateMultisampleRenderTarget(rt),E.updateRenderTargetMipmap(rt))}M.setRenderTarget(Tt),M.setClearColor(k,I),Gt!==void 0&&(q.viewport=Gt),M.toneMapping=bt}function He(x,N,W){const q=N.isScene===!0?N.overrideMaterial:null;for(let z=0,rt=x.length;z<rt;z++){const mt=x[z],Tt=mt.object,bt=mt.geometry,Gt=q===null?mt.material:q,Vt=mt.group;Tt.layers.test(W.layers)&&Wn(Tt,N,W,bt,Gt,Vt)}}function Wn(x,N,W,q,z,rt){x.onBeforeRender(M,N,W,q,z,rt),x.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(M,N,W,q,x,rt),z.transparent===!0&&z.side===nn&&z.forceSinglePass===!1?(z.side=rn,z.needsUpdate=!0,M.renderBufferDirect(W,N,q,z,x,rt),z.side=ii,z.needsUpdate=!0,M.renderBufferDirect(W,N,q,z,x,rt),z.side=nn):M.renderBufferDirect(W,N,q,z,x,rt),x.onAfterRender(M,N,W,q,z,rt)}function yn(x,N,W){N.isScene!==!0&&(N=ae);const q=ft.get(x),z=f.state.lights,rt=f.state.shadowsArray,mt=z.state.version,Tt=Rt.getParameters(x,z.state,rt,N,W),bt=Rt.getProgramCacheKey(Tt);let Gt=q.programs;q.environment=x.isMeshStandardMaterial?N.environment:null,q.fog=N.fog,q.envMap=(x.isMeshStandardMaterial?G:y).get(x.envMap||q.environment),q.envMapRotation=q.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,Gt===void 0&&(x.addEventListener("dispose",qt),Gt=new Map,q.programs=Gt);let Vt=Gt.get(bt);if(Vt!==void 0){if(q.currentProgram===Vt&&q.lightsStateVersion===mt)return dn(x,Tt),Vt}else Tt.uniforms=Rt.getUniforms(x),x.onBeforeCompile(Tt,M),Vt=Rt.acquireProgram(Tt,bt),Gt.set(bt,Vt),q.uniforms=Tt.uniforms;const Nt=q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Nt.clippingPlanes=at.uniform),dn(x,Tt),q.needsLights=_i(x),q.lightsStateVersion=mt,q.needsLights&&(Nt.ambientLightColor.value=z.state.ambient,Nt.lightProbe.value=z.state.probe,Nt.directionalLights.value=z.state.directional,Nt.directionalLightShadows.value=z.state.directionalShadow,Nt.spotLights.value=z.state.spot,Nt.spotLightShadows.value=z.state.spotShadow,Nt.rectAreaLights.value=z.state.rectArea,Nt.ltc_1.value=z.state.rectAreaLTC1,Nt.ltc_2.value=z.state.rectAreaLTC2,Nt.pointLights.value=z.state.point,Nt.pointLightShadows.value=z.state.pointShadow,Nt.hemisphereLights.value=z.state.hemi,Nt.directionalShadowMap.value=z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Nt.spotShadowMap.value=z.state.spotShadowMap,Nt.spotLightMatrix.value=z.state.spotLightMatrix,Nt.spotLightMap.value=z.state.spotLightMap,Nt.pointShadowMap.value=z.state.pointShadowMap,Nt.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Vt,q.uniformsList=null,Vt}function wn(x){if(x.uniformsList===null){const N=x.currentProgram.getUniforms();x.uniformsList=aa.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function dn(x,N){const W=ft.get(x);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function fn(x,N,W,q,z){N.isScene!==!0&&(N=ae),E.resetTextureUnits();const rt=N.fog,mt=q.isMeshStandardMaterial?N.environment:null,Tt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ts,bt=(q.isMeshStandardMaterial?G:y).get(q.envMap||mt),Gt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Vt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,zt=!!W.morphAttributes.color;let ie=mi;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ie=M.toneMapping);const be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oe=be!==void 0?be.length:0,Ot=ft.get(q),De=f.state.lights;if(tt===!0&&(dt===!0||x!==_)){const Je=x===_&&q.id===S;at.setState(q,x,Je)}let jt=!1;q.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==De.state.version||Ot.outputColorSpace!==Tt||z.isBatchedMesh&&Ot.batching===!1||!z.isBatchedMesh&&Ot.batching===!0||z.isBatchedMesh&&Ot.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ot.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ot.instancing===!1||!z.isInstancedMesh&&Ot.instancing===!0||z.isSkinnedMesh&&Ot.skinning===!1||!z.isSkinnedMesh&&Ot.skinning===!0||z.isInstancedMesh&&Ot.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ot.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ot.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ot.instancingMorph===!1&&z.morphTexture!==null||Ot.envMap!==bt||q.fog===!0&&Ot.fog!==rt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==at.numPlanes||Ot.numIntersection!==at.numIntersection)||Ot.vertexAlphas!==Gt||Ot.vertexTangents!==Vt||Ot.morphTargets!==Nt||Ot.morphNormals!==re||Ot.morphColors!==zt||Ot.toneMapping!==ie||Ot.morphTargetsCount!==oe)&&(jt=!0):(jt=!0,Ot.__version=q.version);let Ve=Ot.currentProgram;jt===!0&&(Ve=yn(q,N,z));let En=!1,We=!1,xi=!1;const we=Ve.getUniforms(),Ye=Ot.uniforms;if(ct.useProgram(Ve.program)&&(En=!0,We=!0,xi=!0),q.id!==S&&(S=q.id,We=!0),En||_!==x){ct.buffers.depth.getReversed()?(lt.copy(x.projectionMatrix),Zd(lt),Kd(lt),we.setValue(T,"projectionMatrix",lt)):we.setValue(T,"projectionMatrix",x.projectionMatrix),we.setValue(T,"viewMatrix",x.matrixWorldInverse);const on=we.map.cameraPosition;on!==void 0&&on.setValue(T,Qt.setFromMatrixPosition(x.matrixWorld)),wt.logarithmicDepthBuffer&&we.setValue(T,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&we.setValue(T,"isOrthographic",x.isOrthographicCamera===!0),_!==x&&(_=x,We=!0,xi=!0)}if(z.isSkinnedMesh){we.setOptional(T,z,"bindMatrix"),we.setOptional(T,z,"bindMatrixInverse");const Je=z.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),we.setValue(T,"boneTexture",Je.boneTexture,E))}z.isBatchedMesh&&(we.setOptional(T,z,"batchingTexture"),we.setValue(T,"batchingTexture",z._matricesTexture,E),we.setOptional(T,z,"batchingIdTexture"),we.setValue(T,"batchingIdTexture",z._indirectTexture,E),we.setOptional(T,z,"batchingColorTexture"),z._colorsTexture!==null&&we.setValue(T,"batchingColorTexture",z._colorsTexture,E));const Mn=W.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&Ht.update(z,W,Ve),(We||Ot.receiveShadow!==z.receiveShadow)&&(Ot.receiveShadow=z.receiveShadow,we.setValue(T,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ye.envMap.value=bt,Ye.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&N.environment!==null&&(Ye.envMapIntensity.value=N.environmentIntensity),We&&(we.setValue(T,"toneMappingExposure",M.toneMappingExposure),Ot.needsLights&&Xn(Ye,xi),rt&&q.fog===!0&&gt.refreshFogUniforms(Ye,rt),gt.refreshMaterialUniforms(Ye,q,B,H,f.state.transmissionRenderTarget[x.id]),aa.upload(T,wn(Ot),Ye,E)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(aa.upload(T,wn(Ot),Ye,E),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&we.setValue(T,"center",z.center),we.setValue(T,"modelViewMatrix",z.modelViewMatrix),we.setValue(T,"normalMatrix",z.normalMatrix),we.setValue(T,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Je=q.uniformsGroups;for(let on=0,ba=Je.length;on<ba;on++){const yi=Je[on];O.update(yi,Ve),O.bind(yi,Ve)}}return Ve}function Xn(x,N){x.ambientLightColor.needsUpdate=N,x.lightProbe.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function _i(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(x,N,W){ft.get(x.texture).__webglTexture=N,ft.get(x.depthTexture).__webglTexture=W;const q=ft.get(x);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,N){const W=ft.get(x);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};const qn=T.createFramebuffer();this.setRenderTarget=function(x,N=0,W=0){L=x,P=N,A=W;let q=!0,z=null,rt=!1,mt=!1;if(x){const bt=ft.get(x);if(bt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(T.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)E.setupRenderTarget(x);else if(bt.__hasExternalTextures)E.rebindTextures(x,ft.get(x.texture).__webglTexture,ft.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Nt=x.depthTexture;if(bt.__boundDepthTexture!==Nt){if(Nt!==null&&ft.has(Nt)&&(x.width!==Nt.image.width||x.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(x)}}const Gt=x.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(mt=!0);const Vt=ft.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?z=Vt[N][W]:z=Vt[N],rt=!0):x.samples>0&&E.useMultisampledRTT(x)===!1?z=ft.get(x).__webglMultisampledFramebuffer:Array.isArray(Vt)?z=Vt[W]:z=Vt,R.copy(x.viewport),V.copy(x.scissor),F=x.scissorTest}else R.copy(ut).multiplyScalar(B).floor(),V.copy(It).multiplyScalar(B).floor(),F=Ft;if(W!==0&&(z=qn),ct.bindFramebuffer(T.FRAMEBUFFER,z)&&q&&ct.drawBuffers(x,z),ct.viewport(R),ct.scissor(V),ct.setScissorTest(F),rt){const bt=ft.get(x.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,W)}else if(mt){const bt=ft.get(x.texture),Gt=N;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,bt.__webglTexture,W,Gt)}else if(x!==null&&W!==0){const bt=ft.get(x.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,bt.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(x,N,W,q,z,rt,mt){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=ft.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){ct.bindFramebuffer(T.FRAMEBUFFER,Tt);try{const bt=x.texture,Gt=bt.format,Vt=bt.type;if(!wt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-q&&W>=0&&W<=x.height-z&&T.readPixels(N,W,q,z,Wt.convert(Gt),Wt.convert(Vt),rt)}finally{const bt=L!==null?ft.get(L).__webglFramebuffer:null;ct.bindFramebuffer(T.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(x,N,W,q,z,rt,mt){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=ft.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&mt!==void 0&&(Tt=Tt[mt]),Tt){const bt=x.texture,Gt=bt.format,Vt=bt.type;if(!wt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=x.width-q&&W>=0&&W<=x.height-z){ct.bindFramebuffer(T.FRAMEBUFFER,Tt);const Nt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Nt),T.bufferData(T.PIXEL_PACK_BUFFER,rt.byteLength,T.STREAM_READ),T.readPixels(N,W,q,z,Wt.convert(Gt),Wt.convert(Vt),0);const re=L!==null?ft.get(L).__webglFramebuffer:null;ct.bindFramebuffer(T.FRAMEBUFFER,re);const zt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await $d(T,zt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Nt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,rt),T.deleteBuffer(Nt),T.deleteSync(zt),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,N=null,W=0){x.isTexture!==!0&&(Ai("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,x=arguments[1]);const q=Math.pow(2,-W),z=Math.floor(x.image.width*q),rt=Math.floor(x.image.height*q),mt=N!==null?N.x:0,Tt=N!==null?N.y:0;E.setTexture2D(x,0),T.copyTexSubImage2D(T.TEXTURE_2D,W,0,0,mt,Tt,z,rt),ct.unbindTexture()};const qe=T.createFramebuffer(),Ne=T.createFramebuffer();this.copyTextureToTexture=function(x,N,W=null,q=null,z=0,rt=null){x.isTexture!==!0&&(Ai("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,x=arguments[1],N=arguments[2],rt=arguments[3]||0,W=null),rt===null&&(z!==0?(Ai("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=z,z=0):rt=0);let mt,Tt,bt,Gt,Vt,Nt,re,zt,ie;const be=x.isCompressedTexture?x.mipmaps[rt]:x.image;if(W!==null)mt=W.max.x-W.min.x,Tt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Gt=W.min.x,Vt=W.min.y,Nt=W.isBox3?W.min.z:0;else{const Mn=Math.pow(2,-z);mt=Math.floor(be.width*Mn),Tt=Math.floor(be.height*Mn),x.isDataArrayTexture?bt=be.depth:x.isData3DTexture?bt=Math.floor(be.depth*Mn):bt=1,Gt=0,Vt=0,Nt=0}q!==null?(re=q.x,zt=q.y,ie=q.z):(re=0,zt=0,ie=0);const oe=Wt.convert(N.format),Ot=Wt.convert(N.type);let De;N.isData3DTexture?(E.setTexture3D(N,0),De=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),De=T.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),De=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);const jt=T.getParameter(T.UNPACK_ROW_LENGTH),Ve=T.getParameter(T.UNPACK_IMAGE_HEIGHT),En=T.getParameter(T.UNPACK_SKIP_PIXELS),We=T.getParameter(T.UNPACK_SKIP_ROWS),xi=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,be.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,be.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Gt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Vt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Nt);const we=x.isDataArrayTexture||x.isData3DTexture,Ye=N.isDataArrayTexture||N.isData3DTexture;if(x.isDepthTexture){const Mn=ft.get(x),Je=ft.get(N),on=ft.get(Mn.__renderTarget),ba=ft.get(Je.__renderTarget);ct.bindFramebuffer(T.READ_FRAMEBUFFER,on.__webglFramebuffer),ct.bindFramebuffer(T.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let yi=0;yi<bt;yi++)we&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ft.get(x).__webglTexture,z,Nt+yi),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ft.get(N).__webglTexture,rt,ie+yi)),T.blitFramebuffer(Gt,Vt,mt,Tt,re,zt,mt,Tt,T.DEPTH_BUFFER_BIT,T.NEAREST);ct.bindFramebuffer(T.READ_FRAMEBUFFER,null),ct.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||ft.has(x)){const Mn=ft.get(x),Je=ft.get(N);ct.bindFramebuffer(T.READ_FRAMEBUFFER,qe),ct.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ne);for(let on=0;on<bt;on++)we?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Mn.__webglTexture,z,Nt+on):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Mn.__webglTexture,z),Ye?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Je.__webglTexture,rt,ie+on):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Je.__webglTexture,rt),z!==0?T.blitFramebuffer(Gt,Vt,mt,Tt,re,zt,mt,Tt,T.COLOR_BUFFER_BIT,T.NEAREST):Ye?T.copyTexSubImage3D(De,rt,re,zt,ie+on,Gt,Vt,mt,Tt):T.copyTexSubImage2D(De,rt,re,zt,Gt,Vt,mt,Tt);ct.bindFramebuffer(T.READ_FRAMEBUFFER,null),ct.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Ye?x.isDataTexture||x.isData3DTexture?T.texSubImage3D(De,rt,re,zt,ie,mt,Tt,bt,oe,Ot,be.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(De,rt,re,zt,ie,mt,Tt,bt,oe,be.data):T.texSubImage3D(De,rt,re,zt,ie,mt,Tt,bt,oe,Ot,be):x.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,rt,re,zt,mt,Tt,oe,Ot,be.data):x.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,rt,re,zt,be.width,be.height,oe,be.data):T.texSubImage2D(T.TEXTURE_2D,rt,re,zt,mt,Tt,oe,Ot,be);T.pixelStorei(T.UNPACK_ROW_LENGTH,jt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Ve),T.pixelStorei(T.UNPACK_SKIP_PIXELS,En),T.pixelStorei(T.UNPACK_SKIP_ROWS,We),T.pixelStorei(T.UNPACK_SKIP_IMAGES,xi),rt===0&&N.generateMipmaps&&T.generateMipmap(De),ct.unbindTexture()},this.copyTextureToTexture3D=function(x,N,W=null,q=null,z=0){return x.isTexture!==!0&&(Ai("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,x=arguments[2],N=arguments[3],z=arguments[4]||0),Ai('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,N,W,q,z)},this.initRenderTarget=function(x){ft.get(x).__webglFramebuffer===void 0&&E.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?E.setTextureCube(x,0):x.isData3DTexture?E.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?E.setTexture2DArray(x,0):E.setTexture2D(x,0),ct.unbindTexture()},this.resetState=function(){P=0,A=0,L=null,ct.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const lh={type:"change"},zl={type:"start"},xu={type:"end"},jr=new ur,ch=new di,i_=Math.cos(70*Wh.DEG2RAD),Oe=new C,ln=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ao=1e-6;class s_ extends xp{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:ds.ROTATE,TWO:ds.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new ri,this._lastTargetPosition=new C,this._quat=new ri().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nc,this._sphericalDelta=new Nc,this._scale=1,this._panOffset=new C,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new C,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=a_.bind(this),this._onPointerDown=r_.bind(this),this._onPointerUp=o_.bind(this),this._onContextMenu=p_.bind(this),this._onMouseWheel=h_.bind(this),this._onKeyDown=u_.bind(this),this._onTouchStart=d_.bind(this),this._onTouchMove=f_.bind(this),this._onMouseDown=l_.bind(this),this._onMouseMove=c_.bind(this),this._interceptControlDown=m_.bind(this),this._interceptControlUp=g_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lh),this.update(),this.state=ye.NONE}update(t=null){const e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ln:n>Math.PI&&(n-=ln),s<-Math.PI?s+=ln:s>Math.PI&&(s-=ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Oe.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(jr.origin.copy(this.object.position),jr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jr.direction))<i_?this.object.lookAt(this.target):(ch.setFromNormalAndCoplanarPoint(this.object.up,this.target),jr.intersectPlane(ch,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ao||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ao||this._lastTargetPosition.distanceToSquared(this.target)>ao?(this.dispatchEvent(lh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Oe.copy(s).sub(this.target);let r=Oe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function r_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function a_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function o_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xu),this.state=ye.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function l_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ye.DOLLY;break;case ms.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}break;case ms.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(zl)}function c_(i){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function h_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(i.preventDefault(),this.dispatchEvent(zl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xu))}function u_(i){this.enabled!==!1&&this._handleKeyDown(i)}function d_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ds.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ye.TOUCH_ROTATE;break;case ds.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case ds.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ye.TOUCH_DOLLY_PAN;break;case ds.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(zl)}function f_(i){switch(this._trackPointer(i),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ye.NONE}}function p_(i){this.enabled!==!1&&i.preventDefault()}function m_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function g_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const In=typeof window<"u"&&(window.innerWidth<=768||!!window.matchMedia?.("(pointer: coarse)")?.matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")),_t={frost:{id:"frost",label:"冰霜银金",weights:new C(1,0,0),ribbonPrimary:new ht("#b4e6ff"),ribbonPrimaryEdge:new ht("#65c4ff"),ribbonSecondary:new ht("#ffe5a3"),ribbonSecondaryEdge:new ht("#e0b458"),starColor:new ht("#fff0bc"),starGlow:new ht("#ffcf70"),heartCore:new ht("#e8f6ff"),heartEdge:new ht("#8cd6ff"),ringColor:new ht("#9cd8ff"),orbColor:new ht("#d8f3ff"),giftRibbon:new ht("#ecd088")},rose:{id:"rose",label:"粉金星尘",weights:new C(0,1,0),ribbonPrimary:new ht("#ffd0e5"),ribbonPrimaryEdge:new ht("#ff7bb5"),ribbonSecondary:new ht("#fff0d6"),ribbonSecondaryEdge:new ht("#f7a8be"),starColor:new ht("#ffe3ef"),starGlow:new ht("#ff8ec2"),heartCore:new ht("#fff0f6"),heartEdge:new ht("#ff6eb2"),ringColor:new ht("#ff9ec9"),orbColor:new ht("#ffd8ea"),giftRibbon:new ht("#ff7db8")},holo:{id:"holo",label:"幻彩全息",weights:new C(0,0,1),ribbonPrimary:new ht("#9efff0"),ribbonPrimaryEdge:new ht("#32f0c4"),ribbonSecondary:new ht("#ffc4e5"),ribbonSecondaryEdge:new ht("#ff6db8"),starColor:new ht("#e9fffd"),starGlow:new ht("#6ef7e8"),heartCore:new ht("#e8fffb"),heartEdge:new ht("#42f5cc"),ringColor:new ht("#5ef0d0"),orbColor:new ht("#a6fff0"),giftRibbon:new ht("#6ef5d8")}};function v_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function __(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=256/2,s=256/2,r=e.createRadialGradient(n,s,0,n,s,n);r.addColorStop(0,"rgba(255, 250, 228, 1)"),r.addColorStop(.14,"rgba(255, 234, 172, 0.72)"),r.addColorStop(.38,"rgba(255, 210, 128, 0.2)"),r.addColorStop(1,"rgba(255, 200, 110, 0)"),e.fillStyle=r,e.fillRect(0,0,256,256);const a=[{angle:-Math.PI*.22,len:122,w:1.9,alpha:.92},{angle:Math.PI*.22,len:118,w:1.8,alpha:.88},{angle:Math.PI*.78,len:122,w:1.9,alpha:.92},{angle:-Math.PI*.78,len:118,w:1.8,alpha:.88},{angle:0,len:92,w:1.5,alpha:.76},{angle:Math.PI,len:92,w:1.5,alpha:.76},{angle:-Math.PI*.5,len:86,w:1.5,alpha:.78},{angle:Math.PI*.5,len:74,w:1.3,alpha:.65}];e.save(),e.translate(n,s);for(const l of a){e.save(),e.rotate(l.angle);const c=e.createLinearGradient(0,0,l.len,0);c.addColorStop(0,`rgba(255, 252, 236, ${l.alpha})`),c.addColorStop(.28,`rgba(255, 232, 168, ${l.alpha*.55})`),c.addColorStop(1,"rgba(255, 224, 150, 0)"),e.fillStyle=c,e.beginPath(),e.moveTo(0,-l.w),e.lineTo(l.len,0),e.lineTo(0,l.w),e.closePath(),e.fill(),e.restore()}e.restore();const o=new Ps(t);return o.needsUpdate=!0,o}function x_(){const e=document.createElement("canvas");e.width=256,e.height=64;const n=e.getContext("2d"),s=n.createRadialGradient(256/2,64/2,0,256/2,64/2,256/2);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.18,"rgba(255,210,235,0.85)"),s.addColorStop(.55,"rgba(255,140,195,0.28)"),s.addColorStop(1,"rgba(255,120,180,0)"),n.save(),n.translate(0,64*.34),n.scale(1,.32),n.fillStyle=s,n.fillRect(0,0,256,64),n.restore();const r=new Ps(e);return r.needsUpdate=!0,r}function y_(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=256/2,s=e.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(220, 232, 255, 0.38)"),s.addColorStop(.42,"rgba(130, 165, 215, 0.16)"),s.addColorStop(.76,"rgba(55, 80, 125, 0.05)"),s.addColorStop(1,"rgba(10, 18, 32, 0)"),e.fillStyle=s,e.fillRect(0,0,256,256);const r=new Ps(t);return r.needsUpdate=!0,r}function M_(){const i=new ou,t=5,e=.36,n=.155;for(let r=0;r<t*2;r++){const a=r%2===0?e:n,o=r*Math.PI/t+Math.PI/2,l=Math.cos(o)*a,c=Math.sin(o)*a;r===0?i.moveTo(l,c):i.lineTo(l,c)}i.closePath();const s=new Ul(i,{depth:.08,bevelEnabled:!0,bevelThickness:.045,bevelSize:.032,bevelSegments:2});return s.center(),s}function hh({turns:i=5.8,segments:t=360,yStart:e=.12,yEnd:n=6.38,rBottom:s=2.75,rTop:r=.14,widthBottom:a=.115,widthTop:o=.028,phase:l=0,swayAmp:c=.12,primaryColor:h=_t.frost.ribbonPrimary,edgeColor:u=_t.frost.ribbonPrimaryEdge,pulseSpeed:d=.32,pulseCount:p=3,opacityScale:g=1}){const f=(t+1)*2*2,w=new Float32Array(f*3),b=new Float32Array(f*2),M=[],D=[];for(let R=0;R<=t;R++){const V=R/t,F=l+V*i*Math.PI*2,k=Math.pow(1-V,1.08),I=r+(s-r)*k+Math.sin(V*Math.PI*6+l)*c*k,U=e+(n-e)*Math.pow(V,.96);D.push(new C(Math.cos(F)*I,U,Math.sin(F)*I))}let P=0;for(let R=0;R<2;R++){const V=P;for(let F=0;F<=t;F++){const k=F/t,I=D[F],U=D[Math.max(0,F-1)],H=D[Math.min(t,F+1)],B=new C().subVectors(H,U).normalize(),Z=new C(I.x,0,I.z).normalize();Z.lengthSq()<.001&&Z.set(1,0,0);const K=new C().crossVectors(B,Z).normalize(),ut=R===0?K:Z,It=Math.sin(Math.min(1,k*7)*Math.PI*.5)*Math.sin(Math.min(1,(1-k)*7)*Math.PI*.5),Ft=(o+(a-o)*(1-k))*(.45+.55*It),X=new C().copy(I).addScaledVector(ut,-Ft),tt=new C().copy(I).addScaledVector(ut,Ft);if(w[P*3]=X.x,w[P*3+1]=X.y,w[P*3+2]=X.z,b[P*2]=k,b[P*2+1]=0,P++,w[P*3]=tt.x,w[P*3+1]=tt.y,w[P*3+2]=tt.z,b[P*2]=k,b[P*2+1]=1,P++,F<t){const dt=V+F*2,lt=dt+1,Lt=dt+2,Qt=dt+3;M.push(dt,lt,Lt,lt,Qt,Lt)}}}const A=new _e;A.setAttribute("position",new kt(w,3)),A.setAttribute("uv",new kt(b,2)),A.setIndex(M);const L={uTime:{value:0},uDraw:{value:1},uOpacity:{value:g},uBrightness:{value:1},uColorCore:{value:h.clone()},uColorEdge:{value:u.clone()},uPulseSpeed:{value:d},uPulseCount:{value:p}},S=new Ee({uniforms:L,transparent:!0,depthWrite:!1,side:nn,blending:Se,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uDraw;
      uniform float uOpacity;
      uniform float uBrightness;
      uniform vec3 uColorCore;
      uniform vec3 uColorEdge;
      uniform float uPulseSpeed;
      uniform float uPulseCount;
      varying vec2 vUv;

      void main() {
        float reveal = 1.0 - smoothstep(uDraw - 0.05, uDraw + 0.03, vUv.x);
        if (reveal <= 0.002) discard;

        // Ultra-fast polynomial ribbon profile (zero exp() per pixel -> 3x faster on mobile GPUs!)
        float across = min(1.0, abs(vUv.y - 0.5) * 2.0);
        float inv = 1.0 - across;
        float glow = inv * inv;
        float core = glow * glow * glow;

        float wave = fract(vUv.x * uPulseCount - uTime * uPulseSpeed);
        float comet = smoothstep(0.0, 0.72, wave) * (1.0 - smoothstep(0.72, 1.0, wave));
        comet *= comet;
        float shimmer = 0.80 + 0.20 * sin(vUv.x * 24.0 - uTime * 3.0);

        float headD = max(0.0, 1.0 - abs(vUv.x - uDraw) * 14.0);
        float drawHead = headD * headD * step(uDraw, 0.992) * 1.35;
        float endFade = smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
        vec3 col = mix(uColorEdge, vec3(1.0), core * 0.78);
        col = mix(col, uColorCore, 0.35);

        float alpha = (glow * 0.42 + core * 0.85) * (0.58 + 0.52 * comet) * shimmer * endFade * reveal * uOpacity;
        alpha += drawHead * glow * 0.9 * uOpacity;
        gl_FragColor = vec4(col * (1.05 + 0.48 * comet + drawHead) * uBrightness, min(1.0, alpha));
      }
    `});return{mesh:new se(A,S),uniforms:L}}function S_(){const i=new Be,t=new ei({color:"#1b2d52",roughness:.42,metalness:.18}),e=new ei({color:"#e8edf6",roughness:.48,metalness:.08}),n=new ei({color:"#51658a",roughness:.44,metalness:.16}),s=new ei({color:"#ecd088",emissive:"#6e521e",emissiveIntensity:.25,roughness:.26,metalness:.72}),r=[{pos:[-1.42,0,1.38],size:[.54,.48,.54],rotY:.22,mat:t},{pos:[-1.96,0,1.05],size:[.42,.38,.42],rotY:-.25,mat:e},{pos:[-2.26,0,.56],size:[.46,.42,.42],rotY:.4,mat:t},{pos:[-.36,0,1.72],size:[.64,.32,.46],rotY:.08,mat:e},{pos:[.16,0,1.92],size:[.32,.28,.32],rotY:-.32,mat:n},{pos:[1.14,0,1.52],size:[.62,.44,.52],rotY:-.24,mat:t},{pos:[1.02,0,1.04],size:[.44,.34,.42],rotY:.18,mat:e},{pos:[1.84,0,1.12],size:[.34,.28,.32],rotY:.36,mat:n},{pos:[-1.1,0,-1.42],size:[.52,.38,.48],rotY:.5,mat:e},{pos:[1.26,0,-1.28],size:[.56,.44,.5],rotY:-.45,mat:t}],a=new Ma(.068,.018,8,16);for(const o of r){const[l,c,h]=o.size,u=new Be,d=new se(new Ze(l,c,h),o.mat);d.position.y=c*.5,u.add(d);const p=Math.min(l,h)*.14,g=new se(new Ze(l+.014,c+.014,p),s);g.position.y=c*.5,u.add(g);const v=new se(new Ze(p,c+.014,h+.014),s);v.position.y=c*.5,u.add(v);const m=new se(a,s);m.position.set(-.04,c+.045,0),m.rotation.set(.3,.2,.5),u.add(m);const f=new se(a,s);f.position.set(.04,c+.045,0),f.rotation.set(.3,-.2,-.5),u.add(f),u.position.set(o.pos[0],0,o.pos[2]),u.rotation.y=o.rotY,i.add(u)}return i}function b_(){const i=new Be;i.visible=!1;const t=new ei({color:"#f5eef4",emissive:"#3a2234",emissiveIntensity:.35,roughness:.34,metalness:.12}),e=new ei({color:"#ff80ba",emissive:"#d13d82",emissiveIntensity:.55,roughness:.25,metalness:.55}),n=.62,s=.44,r=.62,a=new se(new Ze(n,s,r),t);a.position.y=s*.5,i.add(a);const o=new se(new Ze(n+.02,s+.01,.1),e);o.position.y=s*.5,i.add(o);const l=new se(new Ze(.1,s+.01,r+.02),e);l.position.y=s*.5,i.add(l);const c=new Be;c.position.set(0,s,-r*.5);const h=new se(new Ze(n+.05,.11,r+.05),t);h.position.set(0,.055,r*.5),c.add(h);const u=new se(new Ze(n+.065,.12,.1),e);u.position.set(0,.055,r*.5),c.add(u);const d=new se(new Ze(.1,.12,r+.065),e);d.position.set(0,.055,r*.5),c.add(d);const p=new Ma(.085,.022,8,16),g=new se(p,e);g.position.set(-.06,.15,r*.5),g.rotation.set(.25,.2,.55),c.add(g);const v=new se(p,e);v.position.set(.06,.15,r*.5),v.rotation.set(.25,-.2,-.55),c.add(v),i.add(c);const m=new js({map:x_(),color:"#ffb2d9",transparent:!0,opacity:0,blending:Se,depthWrite:!1}),f=new ra(m);return f.position.set(0,s+.06,.1),f.scale.set(5.4,1.35,1),i.add(f),{group:i,lidPivot:c,ribbonMat:e,flare:f,flareMat:m}}function w_(i,t){const e=t?240:480,n=new Float32Array(e*3),s=new Float32Array(e),r=new Float32Array(e);for(let h=0;h<e;h++){const u=i()*Math.PI*2,d=i()<.58,p=d?.86+i()*.18:Math.sqrt(i())*.86,g=16*Math.pow(Math.sin(u),3),v=13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u),m=.0295*p,f=(i()-.5)*.22*(1-p*.55);n[h*3]=g*m,n[h*3+1]=(v+2.5)*m,n[h*3+2]=f,s[h]=i()*Math.PI*2,r[h]=d?1:.45}const a=new _e;a.setAttribute("position",new kt(n,3)),a.setAttribute("aSeed",new kt(s,1)),a.setAttribute("aEdge",new kt(r,1));const o={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,t?1.5:2)},uReveal:{value:0},uBrightness:{value:1},uColorCore:{value:_t.rose.heartCore.clone()},uColorEdge:{value:_t.rose.heartEdge.clone()}},l=new Ee({uniforms:o,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute float aSeed;
      attribute float aEdge;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uReveal;
      varying float vEdge;
      varying float vAlpha;

      void main() {
        vEdge = aEdge;
        float e = smoothstep(0.0, 1.0, uReveal);
        vec3 spread = normalize(position + vec3(0.001)) * (1.0 - e) * 1.15;
        vec3 pos = position * (0.35 + 0.65 * e) + spread;
        float beat = 1.0 + 0.055 * sin(uTime * 3.1);
        pos *= beat;

        vAlpha = e * (0.72 + 0.28 * sin(uTime * 3.8 + aSeed * 3.0));
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((mix(22.0, 36.0, aEdge) * uPixelRatio) / max(1.4, -mv.z), 2.5, 34.0);
      }
    `,fragmentShader:`
      uniform float uBrightness;
      uniform vec3 uColorCore;
      uniform vec3 uColorEdge;
      varying float vEdge;
      varying float vAlpha;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 p = gl_PointCoord - 0.5;
        float r = length(p);
        if (r > 0.5) discard;
        float u = 1.0 - r * 2.0;
        float core = u * u * u;
        float ax = max(0.0, 1.0 - abs(p.x) * 10.0);
        float ay = max(0.0, 1.0 - abs(p.y) * 10.0);
        float glint = (ax * ax * (1.0 - abs(p.y) * 2.0) + ay * ay * (1.0 - abs(p.x) * 2.0)) * 0.42 * vEdge;
        vec3 col = mix(uColorEdge, uColorCore, core * 0.78 + (1.0 - vEdge) * 0.22);
        gl_FragColor = vec4(col * uBrightness * 1.55, min(1.0, (core + glint) * vAlpha * 1.25));
      }
    `});return{points:new Bn(a,l),uniforms:o}}function E_({isMobile:i=!1}={}){const t=v_(20261225),e=new Be,n=new Be;e.add(n);const s=6.45,r=2.42,a=i?5600:12e3,o=i?1150:2500,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a*3),u=new Float32Array(a*3),d=new Float32Array(a),p=new Float32Array(a),g=new Float32Array(a),v=new Float32Array(o*2*3),m=new Float32Array(o*2),f=new Float32Array(o*2),w=[],b=16;for(let st=0;st<b;st++){const Yt=.03+st/(b-1)*.93,ue=r*Math.pow(1-Yt,1.06)*(.94+.14*Math.sin(st*2.1)),he=Math.max(4,Math.round(5+(1-Yt)*8)),ne=st*2.39996;for(let Ae=0;Ae<he;Ae++){const Le=ne+Ae/he*Math.PI*2+(t()-.5)*.34,un=ue*(.82+t()*.32),He=(.14+(1-Yt)*.24)*(.7+t()*.55);w.push({yBase:Yt*s,h:Yt,ang:Le,len:un,droop:He})}}for(let st=0;st<o;st++){const Yt=w[Math.floor(t()*w.length)],ue=.12+Math.pow(t(),.72)*.86,he=Yt.len*ue,ne=Yt.yBase-Yt.droop*ue*ue+(t()-.5)*.08,Ae=Math.cos(Yt.ang)*he,Le=Math.sin(Yt.ang)*he,un=Yt.ang+(t()-.5)*1.65,He=(.14+t()*.28)*(.55+.55*(1-Yt.h)),Wn=(t()-.58)*.18,yn=Ae+Math.cos(un)*He,wn=Math.max(.05,ne+Wn),dn=Le+Math.sin(un)*He,fn=st*6;v[fn]=Ae,v[fn+1]=Math.max(.05,ne),v[fn+2]=Le,v[fn+3]=yn,v[fn+4]=wn,v[fn+5]=dn,m[st*2]=Math.min(1,Math.max(0,ne/s)),m[st*2+1]=Math.min(1,Math.max(0,wn/s)),f[st*2]=.25,f[st*2+1]=1}const M=new _e;M.setAttribute("position",new kt(v,3)),M.setAttribute("aHeight",new kt(m,1)),M.setAttribute("aTip",new kt(f,1));const D={uTime:{value:0},uBuild:{value:1},uHideFactor:{value:0},uThemeW:{value:new C(1,0,0)},uBrightness:{value:1}},P=new Ee({uniforms:D,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute float aHeight;
      attribute float aTip;
      uniform float uTime;
      uniform float uBuild;
      uniform float uHideFactor;
      varying float vHeight;
      varying float vTip;
      varying float vReveal;

      void main() {
        vHeight = aHeight;
        vTip = aTip;
        vReveal = (1.0 - smoothstep(uBuild - 0.06, uBuild + 0.04, aHeight)) * (1.0 - smoothstep(0.0, 0.5, uHideFactor));
        vec3 pos = position;
        float sway = sin(uTime * 1.15 + aHeight * 5.0 + pos.x * 1.4) * 0.016 * (1.0 - aHeight * 0.35);
        pos.x += sway;
        pos.z += sway * 0.7;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uThemeW;
      uniform float uBrightness;
      varying float vHeight;
      varying float vTip;
      varying float vReveal;

      void main() {
        if (vReveal <= 0.005) discard;
        vec3 frostCol = mix(vec3(0.54, 0.72, 0.93), vec3(0.94, 0.97, 1.0), vTip * 0.78 + vHeight * 0.16);
        vec3 roseCol = mix(vec3(0.98, 0.56, 0.76), vec3(1.0, 0.93, 0.96), vTip * 0.72 + vHeight * 0.22);

        vec3 holoLow = vec3(1.0, 0.45, 0.72);
        vec3 holoMid = vec3(0.92, 0.98, 1.0);
        vec3 holoTop = vec3(0.18, 0.98, 0.76);
        vec3 holoCol = vHeight < 0.48
          ? mix(holoLow, holoMid, smoothstep(0.0, 0.48, vHeight))
          : mix(holoMid, holoTop, smoothstep(0.48, 1.0, vHeight));

        vec3 col = (frostCol * uThemeW.x + roseCol * uThemeW.y + holoCol * uThemeW.z) * uBrightness;
        float alpha = (0.18 + 0.30 * vTip) * vReveal;
        gl_FragColor = vec4(col, alpha);
      }
    `}),A=new eu(M,P);n.add(A);const L=(1+Math.sqrt(5))/2;for(let st=0;st<a;st++){let Yt,ue,he,ne,Ae;const Le=t();if(Le<.78){const qe=w[Math.floor(t()*w.length)],Ne=Math.pow(t(),.62),x=qe.ang+(t()-.5)*(.28+.52*Ne),N=qe.len*Ne,W=(.08+.22*(1-qe.h))*(.35+.65*Ne);Yt=Math.cos(x)*N+(t()-.5)*W,he=Math.sin(x)*N+(t()-.5)*W,ue=Math.max(.06,qe.yBase-qe.droop*Ne*Ne+(t()-.5)*W*.9),ne=Math.min(1,Math.max(0,ue/s)),Ae=Ne>.76?.85:t()*.65}else if(Le<.93){ne=Math.pow(t(),.92);const Ne=r*Math.pow(1-ne,1.1)*.55*Math.sqrt(t()),x=t()*Math.PI*2;Yt=Math.cos(x)*Ne,he=Math.sin(x)*Ne,ue=.1+ne*(s-.18),Ae=.25+t()*.25}else{ne=t();const qe=r*Math.pow(1-ne,1.05)*(1.02+t()*.22),Ne=t()*Math.PI*2;Yt=Math.cos(Ne)*qe,he=Math.sin(Ne)*qe,ue=.08+ne*s,Ae=.95}l[st*3]=Yt,l[st*3+1]=ue,l[st*3+2]=he,d[st]=ne,p[st]=t()*Math.PI*2,g[st]=Ae;const un=t();let He;un<.62?He=2.02+(t()-.5)*.22:un<.88?He=1.18+(t()-.5)*.35:He=t()<.5?t()*.65:2.25+t()*.45;const Wn=st+.5,yn=Math.acos(1-2*Wn/a),wn=2*Math.PI*Wn/L+(t()-.5)*.14;c[st*3]=He*Math.sin(yn)*Math.cos(wn),c[st*3+1]=3.28+He*Math.cos(yn),c[st*3+2]=He*Math.sin(yn)*Math.sin(wn);const dn=t()*Math.PI*2,fn=1.25+t()*1.25;h[st*3]=Math.cos(dn)*fn,h[st*3+1]=.06+t()*.16,h[st*3+2]=Math.sin(dn)*fn;const Xn=1.4+Math.pow(t(),.55)*5.2,_i=t()*Math.PI*2,qn=Math.acos(2*t()-1);u[st*3]=Xn*Math.sin(qn)*Math.cos(_i)*1.25,u[st*3+1]=3.4+Xn*Math.cos(qn)*.78,u[st*3+2]=Xn*Math.sin(qn)*Math.sin(_i)}const S=new _e;S.setAttribute("position",new kt(l,3)),S.setAttribute("aSpherePos",new kt(c,3)),S.setAttribute("aRingPos",new kt(h,3)),S.setAttribute("aScatterPos",new kt(u,3)),S.setAttribute("aHeight",new kt(d,1)),S.setAttribute("aSeed",new kt(p,1)),S.setAttribute("aClass",new kt(g,1));const _={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,i?1.15:1.5)},uMaxPointSize:{value:i?24:32},uAlphaLift:{value:i?1.14:1},uBuild:{value:1},uRingMix:{value:0},uSphereMix:{value:0},uScatterMix:{value:0},uParticleOpacity:{value:1},uThemeW:{value:new C(1,0,0)},uBrightness:{value:1}},R=new Ee({uniforms:_,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute vec3 aSpherePos;
      attribute vec3 aRingPos;
      attribute vec3 aScatterPos;
      attribute float aHeight;
      attribute float aSeed;
      attribute float aClass;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uMaxPointSize;
      uniform float uBuild;
      uniform float uRingMix;
      uniform float uSphereMix;
      uniform float uScatterMix;
      uniform float uParticleOpacity;

      varying float vHeight;
      varying float vSeed;
      varying float vClass;
      varying float vAlpha;
      varying float vFlash;
      varying float vSphereMix;

      vec3 rotateY(vec3 v, float a) {
        float c = cos(a);
        float s = sin(a);
        return vec3(v.x * c - v.z * s, v.y, v.x * s + v.z * c);
      }

      void main() {
        vHeight = aHeight;
        vSeed = aSeed;
        vClass = aClass;
        vSphereMix = uSphereMix;

        vec3 baseTree = position;
        float breath = sin(uTime * 1.4 + aSeed + aHeight * 4.5) * 0.025;
        baseTree.x += cos(aSeed) * breath;
        baseTree.z += sin(aSeed) * breath;

        // 1. Base Ring morph (Stage 1 Star Drop)
        float ringEase = smoothstep(0.0, 1.0, uRingMix);
        vec3 ringTarget = rotateY(aRingPos, uTime * 0.55 + aSeed * 0.15);
        vec3 pos = mix(baseTree, ringTarget, ringEase);

        // 2. Holographic Sphere morph
        float spEase = smoothstep(0.0, 1.0, uSphereMix);
        float swirl = sin(spEase * 3.14159265) * (1.5 + aHeight * 1.3);
        vec3 spTarget = rotateY(aSpherePos, uTime * 0.25);
        vec3 spCentered = spTarget - vec3(0.0, 3.28, 0.0);
        spCentered *= 1.0 + 0.035 * sin(uTime * 1.8 + aSeed);
        spTarget = spCentered + vec3(0.0, 3.28, 0.0);
        pos = mix(pos, spTarget, spEase);
        if (swirl > 0.001) pos = rotateY(pos, swirl);

        // 3. Cosmic Scatter Cloud morph (noel.js: scatter -> gather -> tree.formFrom(dust))
        float scEase = smoothstep(0.0, 1.0, uScatterMix);
        if (scEase > 0.001) {
          vec3 scPos = rotateY(aScatterPos, uTime * 0.14 + aSeed * 0.08);
          scPos.y += sin(uTime * 1.2 + aSeed) * 0.18;
          float scSwirl = sin(scEase * 3.14159265) * 1.8;
          pos = mix(pos, scPos, scEase);
          pos = rotateY(pos, scSwirl * 0.45);
        }

        float buildMask = 1.0 - smoothstep(uBuild - 0.07, uBuild + 0.05, aHeight);
        float activeVisibility = max(buildMask, max(ringEase * 0.62, max(spEase, scEase)));
        float fd = max(0.0, 1.0 - abs(aHeight - uBuild) * 10.0);
        vFlash = fd * fd * step(uBuild, 0.99) * (1.0 - ringEase) * (1.0 - spEase) * (1.0 - scEase);

        float twinkle = 0.68 + 0.32 * sin(uTime * (2.2 + aClass * 2.4) + aSeed * 3.7);
        vAlpha = activeVisibility * twinkle * uParticleOpacity;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float baseSize = mix(17.0, 32.0, aClass) * (1.0 + vFlash * 0.8) * mix(1.0, 1.58, spEase) * mix(1.0, 1.22, scEase);
        baseSize *= mix(1.0, 0.88, ringEase);
        gl_PointSize = clamp((baseSize * uPixelRatio) / max(1.6, -mvPosition.z), 1.8, uMaxPointSize);
      }
    `,fragmentShader:`
      uniform vec3 uThemeW;
      uniform float uBrightness;
      uniform float uAlphaLift;

      varying float vHeight;
      varying float vSeed;
      varying float vClass;
      varying float vAlpha;
      varying float vFlash;
      varying float vSphereMix;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 p = gl_PointCoord - 0.5;
        float r = length(p);
        if (r > 0.5) discard;

        // Zero-exp fast polynomial sparkle (3x-4x faster on mobile tiled GPUs!)
        float u = 1.0 - r * 2.0;
        float soft = u * u * u;
        float glint = 0.0;
        if (vClass > 0.58) {
          float ax = max(0.0, 1.0 - abs(p.x) * 11.0);
          float ay = max(0.0, 1.0 - abs(p.y) * 11.0);
          glint = (ax * ax * (1.0 - abs(p.y) * 2.0) + ay * ay * (1.0 - abs(p.x) * 2.0)) * 0.62;
        }
        float shape = min(1.0, soft * 0.96 + glint);

        // Theme 0: Frost & Code (silver-white + ice-blue + champagne glints)
        vec3 frostSilver = vec3(0.95, 0.97, 1.0);
        vec3 frostIce = vec3(0.70, 0.88, 1.0);
        vec3 frostGold = vec3(1.0, 0.91, 0.68);
        vec3 fCol = mix(frostIce, frostSilver, 0.62 + 0.38 * sin(vSeed * 2.1));
        if (vClass > 0.80 && fract(vSeed * 4.3) > 0.54) fCol = mix(fCol, frostGold, 0.72);

        // Theme 1: Rose Gold Stardust (noel.js blush-pink + snow-white core + warm champagne-rose shimmer)
        vec3 roseBlush = vec3(1.0, 0.64, 0.82);
        vec3 rosePearl = vec3(1.0, 0.94, 0.97);
        vec3 roseWarm = vec3(1.0, 0.84, 0.78);
        vec3 rCol = mix(roseBlush, rosePearl, 0.42 + 0.52 * sin(vSeed * 2.5 + vHeight * 1.4));
        if (vClass > 0.78 && fract(vSeed * 3.9) > 0.52) rCol = mix(rCol, roseWarm, 0.65);

        // Theme 2: Holo Neon (coral-pink base -> white mid -> emerald-cyan crown)
        vec3 holoPink = vec3(1.0, 0.44, 0.72);
        vec3 holoMid = vec3(0.94, 0.99, 1.0);
        vec3 holoCyan = vec3(0.18, 0.98, 0.78);
        vec3 hTreeCol = vHeight < 0.46
          ? mix(holoPink, holoMid, smoothstep(0.0, 0.46, vHeight))
          : mix(holoMid, holoCyan, smoothstep(0.46, 1.0, vHeight));
        vec3 hSphereCol = mix(holoCyan, vec3(1.0, 0.64, 0.45), step(0.52, fract(vSeed * 3.7)));
        vec3 hCol = mix(hTreeCol, hSphereCol, vSphereMix * 0.72);

        vec3 col = fCol * uThemeW.x + rCol * uThemeW.y + hCol * uThemeW.z;
        col += vec3(0.98, 0.92, 0.88) * vFlash * 0.75;

        float boost = mix(1.0, 1.38, vSphereMix);
        float alpha = shape * vAlpha * (0.64 + 0.36 * vClass) * boost * uAlphaLift;
        gl_FragColor = vec4(col * uBrightness * boost, min(1.0, alpha));
      }
    `}),V=new Bn(S,R);n.add(V);const F=hh({turns:5.8,segments:i?150:320,yStart:.14,yEnd:6.32,rBottom:2.74,rTop:.14,widthBottom:.115,widthTop:.03,phase:.25,swayAmp:.14,primaryColor:_t.frost.ribbonPrimary,edgeColor:_t.frost.ribbonPrimaryEdge,pulseSpeed:.28,pulseCount:3,opacityScale:.96});n.add(F.mesh);const k=hh({turns:5.3,segments:i?130:260,yStart:.28,yEnd:6.18,rBottom:2.52,rTop:.18,widthBottom:.052,widthTop:.016,phase:2.85,swayAmp:.1,primaryColor:_t.frost.ribbonSecondary,edgeColor:_t.frost.ribbonSecondaryEdge,pulseSpeed:.22,pulseCount:2.5,opacityScale:.85});n.add(k.mesh);const I=i?42:66,U=new Nl(1,i?10:14,i?8:10),H=new ei({color:"#ffffff",roughness:.18,metalness:.82,emissive:"#332818",emissiveIntensity:.22}),B=new Af(U,H,I),Z=[],K=new Fe,ut=[new ht("#f0c46c"),new ht("#e5bf74"),new ht("#dce9f7"),new ht("#8ea5cc")],It=[new ht("#ffb8d6"),new ht("#fff1f7"),new ht("#f5c9b0"),new ht("#ff89be")],Ft=[new ht("#64ffe0"),new ht("#ff8ec9"),new ht("#eefcff"),new ht("#ffd98a")];for(let st=0;st<I;st++){const Yt=.09+st/I*.78+(t()-.5)*.03,ue=st*2.39996+(t()-.5)*.22,he=r*Math.pow(1-Yt,1.06)*(.76+t()*.22),ne=Yt*s,Ae=.068+t()*.048,Le=st%ut.length;Z.push({x:Math.cos(ue)*he,y:ne,z:Math.sin(ue)*he,h:Yt,scale:Ae,colorIdx:Le}),K.position.set(Math.cos(ue)*he,ne,Math.sin(ue)*he),K.scale.setScalar(Ae),K.updateMatrix(),B.setMatrixAt(st,K.matrix),B.setColorAt(st,ut[Le])}B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),n.add(B);const X=new Be;X.position.set(0,s+.28,0);const tt=new ei({color:"#fff4cb",emissive:"#ffd573",emissiveIntensity:1.5,roughness:.16,metalness:.6}),dt=new se(M_(),tt);X.add(dt);const lt=__(),Lt=new js({map:lt,color:"#ffe9aa",transparent:!0,opacity:.96,blending:Se,depthWrite:!1}),Qt=new ra(Lt);Qt.scale.set(2.35,2.35,1),X.add(Qt),n.add(X);const Pt=90,ae=new Float32Array(Pt*3),it=new Float32Array(Pt);for(let st=0;st<Pt;st++){const Yt=st/Pt;ae[st*3]=(t()-.5)*.2*Yt,ae[st*3+1]=Yt*2.4,ae[st*3+2]=(t()-.5)*.2*Yt,it[st]=Yt}const et=new _e;et.setAttribute("position",new kt(ae,3)),et.setAttribute("aFrac",new kt(it,1));const T={uOpacity:{value:0},uColor:{value:new ht("#ffe8a8")}},Ut=new Ee({uniforms:T,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute float aFrac;
      varying float vFrac;
      void main() {
        vFrac = aFrac;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((18.0 * (1.0 - aFrac * 0.75)) / max(1.5, -mv.z), 1.5, 16.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 uColor;
      varying float vFrac;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5 || uOpacity <= 0.01) discard;
        float u = 1.0 - d * 2.0;
        float glow = u * u * u * (1.0 - vFrac) * uOpacity;
        gl_FragColor = vec4(uColor, glow);
      }
    `});X.add(new Bn(et,Ut));const nt=w_(t,i);nt.points.position.set(0,s+.34,0),n.add(nt.points);const wt=new js({map:lt,color:"#ff94c8",transparent:!0,opacity:0,blending:Se,depthWrite:!1}),ct=new ra(wt);ct.position.set(0,s+.38,0),ct.scale.set(2.15,2.15,1),n.add(ct);const Dt=b_();e.add(Dt.group);const ft=new Be;ft.visible=!1;const E=new js({map:lt,color:"#ffd8ea",transparent:!0,opacity:.95,blending:Se,depthWrite:!1}),y=new ra(E);y.scale.set(1.65,1.65,1),ft.add(y),e.add(ft);const G=120,$=new Float32Array(G*3),Q=new Float32Array(G);for(let st=0;st<G;st++)Q[st]=st/G;const j=new _e;j.setAttribute("position",new kt($,3)),j.setAttribute("aFrac",new kt(Q,1));const Rt={uOpacity:{value:0},uColor:{value:new ht("#ffd6ea")}},gt=new Ee({uniforms:Rt,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute float aFrac;
      varying float vFrac;
      void main() {
        vFrac = aFrac;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((24.0 * (1.0 - aFrac * 0.72)) / max(1.5, -mv.z), 2.0, 22.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 uColor;
      varying float vFrac;
      void main() {
        if (uOpacity <= 0.01) discard;
        float r = length(gl_PointCoord - 0.5);
        if (r > 0.5) discard;
        float u = 1.0 - r * 2.0;
        float glow = u * u * u * (1.0 - vFrac) * uOpacity;
        gl_FragColor = vec4(uColor, glow);
      }
    `}),Mt=new Bn(j,gt);Mt.visible=!1,e.add(Mt);const te=new Fl(.92,1.05,64);te.rotateX(-Math.PI/2);const at=new Bi({color:"#a8e0ff",transparent:!0,opacity:0,side:nn,blending:Se,depthWrite:!1}),Et=new se(te,at);Et.position.y=.04,n.add(Et);const Bt=S_();e.add(Bt);const Ht=new Bi({map:y_(),color:"#9ec4f0",transparent:!0,opacity:.85,blending:Se,depthWrite:!1}),St=new se(new bn(8.6,8.6),Ht);St.rotation.x=-Math.PI/2,St.position.y=-.01,e.add(St);const ee=i?130:280,Wt=new Float32Array(ee*3),ge=new Float32Array(ee),O=new Float32Array(ee);for(let st=0;st<ee;st++)Wt[st*3]=(t()-.5)*18,Wt[st*3+1]=t()*11.5-1.2,Wt[st*3+2]=(t()-.5)*14,ge[st]=10+Math.pow(t(),1.8)*34,O[st]=t()*Math.PI*2;const pt=new _e;pt.setAttribute("position",new kt(Wt,3)),pt.setAttribute("aSize",new kt(ge,1)),pt.setAttribute("aPhase",new kt(O,1));const Y={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,i?1.5:2)},uOpacity:{value:1}},J=new Ee({uniforms:Y,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute float aSize;
      attribute float aPhase;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vSoft;
      varying float vAlpha;

      void main() {
        vec3 p = position;
        float speed = 0.22 + (aSize / 44.0) * 0.26;
        p.y = mod(p.y - uTime * speed + 1.5, 11.5) - 1.5;
        p.x += sin(uTime * 0.45 + aPhase) * 0.38;
        p.z += cos(uTime * 0.38 + aPhase * 1.3) * 0.25;

        vSoft = smoothstep(10.0, 40.0, aSize);
        vAlpha = mix(0.55, 0.24, vSoft) * (0.72 + 0.28 * sin(uTime * 1.5 + aPhase));

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((aSize * uPixelRatio) / max(1.8, -mv.z), 1.5, 36.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying float vSoft;
      varying float vAlpha;

      void main() {
        if (uOpacity <= 0.01) discard;
        float r = length(gl_PointCoord - 0.5);
        if (r > 0.5) discard;
        float innerEdge = mix(0.18, 0.04, vSoft);
        float disc = 1.0 - smoothstep(innerEdge, 0.5, r);
        vec3 col = mix(vec3(0.86, 0.93, 1.0), vec3(0.74, 0.84, 0.98), vSoft);
        gl_FragColor = vec4(col, disc * vAlpha * uOpacity);
      }
    `}),yt=new Bn(pt,J);e.add(yt);let xt="",qt=-1;const Te=new ht;function le(st,Yt,ue,he,ne){return ne.setRGB(st.r*he.x+Yt.r*he.y+ue.r*he.z,st.g*he.x+Yt.g*he.y+ue.g*he.z,st.b*he.x+Yt.b*he.y+ue.b*he.z),ne}function pe({elapsed:st,dt:Yt,build:ue=1,ringMix:he=0,sphereMix:ne=0,scatterMix:Ae=0,particleOpacity:Le=1,ribbonDraw:un=1,starY:He=s+.28,starOpacity:Wn=1,starTailOpacity:yn=0,heartReveal:wn=0,heroGiftVisible:dn=!1,heroGiftOpen:fn=0,heroGiftFlare:Xn=0,orbVisible:_i=!1,orbProgress:qn=0,orbOpacity:qe=0,shockProgress:Ne=0,themeWeights:x=_t.frost.weights,brightness:N=1,showDecor:W=!0,showSnow:q=!0,autoSpin:z=!0}){z&&(n.rotation.y+=Yt*(ne>.4?.34:.22)),_.uTime.value=st,_.uBuild.value=ue,_.uRingMix.value=he,_.uSphereMix.value=ne,_.uScatterMix.value=Ae,_.uParticleOpacity.value=Le,_.uThemeW.value.copy(x),_.uBrightness.value=N,D.uTime.value=st,D.uBuild.value=ue,D.uHideFactor.value=Math.max(ne,Math.max(Ae,1-Le)),D.uThemeW.value.copy(x),D.uBrightness.value=N;const rt=(1-ne)*(1-he*.9)*(1-Ae)*Le;F.uniforms.uTime.value=st,F.uniforms.uDraw.value=un,F.uniforms.uOpacity.value=.96*rt,F.uniforms.uBrightness.value=N,le(_t.frost.ribbonPrimary,_t.rose.ribbonPrimary,_t.holo.ribbonPrimary,x,F.uniforms.uColorCore.value),le(_t.frost.ribbonPrimaryEdge,_t.rose.ribbonPrimaryEdge,_t.holo.ribbonPrimaryEdge,x,F.uniforms.uColorEdge.value),k.uniforms.uTime.value=st,k.uniforms.uDraw.value=Math.max(0,un*1.06-.06),k.uniforms.uOpacity.value=.85*rt,k.uniforms.uBrightness.value=N,le(_t.frost.ribbonSecondary,_t.rose.ribbonSecondary,_t.holo.ribbonSecondary,x,k.uniforms.uColorCore.value),le(_t.frost.ribbonSecondaryEdge,_t.rose.ribbonSecondaryEdge,_t.holo.ribbonSecondaryEdge,x,k.uniforms.uColorEdge.value);const mt=Wn*(1-Math.min(1,ne*1.35))*(1-Math.min(1,wn*1.15));X.visible=mt>.02,X.position.y=He,dt.rotation.y=Math.sin(st*.85)*.34;const Tt=1+.09*Math.sin(st*2.8);dt.scale.setScalar(mt*(.95+.05*Tt)),Qt.scale.setScalar(2.35*Tt*mt),le(_t.frost.starColor,_t.rose.starColor,_t.holo.starColor,x,tt.color),le(_t.frost.starGlow,_t.rose.starGlow,_t.holo.starGlow,x,tt.emissive),le(_t.frost.starColor,_t.rose.starColor,_t.holo.starGlow,x,Lt.color),Lt.opacity=Math.min(1,.94*mt*N),T.uOpacity.value=yn,le(_t.frost.starColor,_t.rose.starGlow,_t.holo.starGlow,x,T.uColor.value);const bt=wn*(1-Math.min(1,ne*1.35));if(nt.points.visible=bt>.01,nt.uniforms.uTime.value=st,nt.uniforms.uReveal.value=bt,nt.uniforms.uBrightness.value=N,le(_t.frost.heartCore,_t.rose.heartCore,_t.holo.heartCore,x,nt.uniforms.uColorCore.value),le(_t.frost.heartEdge,_t.rose.heartEdge,_t.holo.heartEdge,x,nt.uniforms.uColorEdge.value),ct.visible=bt>.02,ct.visible){wt.opacity=Math.min(.85,bt*.68*N),wt.color.copy(nt.uniforms.uColorEdge.value);const zt=2+.16*Math.sin(st*3.1);ct.scale.set(zt*bt,zt*bt,1)}if(Dt.group.visible=dn,dn){const zt=Math.max(0,Math.min(1,ue*(1-Ae)*Le)),ie=1-zt*.44;Dt.group.scale.setScalar(ie),Dt.group.position.set(0,0,zt*.85),Dt.lidPivot.rotation.x=-fn*(1.95-zt*1.75),le(_t.frost.giftRibbon,_t.rose.giftRibbon,_t.holo.giftRibbon,x,Dt.ribbonMat.color),Dt.ribbonMat.emissive.copy(Dt.ribbonMat.color).multiplyScalar(.55),Dt.flareMat.opacity=Xn*N,le(_t.frost.orbColor,_t.rose.orbColor,_t.holo.orbColor,x,Dt.flareMat.color),Dt.flare.scale.set(4.6+Xn*3,.8+Xn*.75,1)}if(ft.visible=_i&&qe>.01,Mt.visible=_i&&qe>.01,ft.visible){const zt=jt=>{const Ve=jt*Math.PI*5.2,En=.12+Math.sin(jt*Math.PI)*1.65,We=.45+jt*4.35;return[Math.cos(Ve)*En,We,Math.sin(Ve)*En]},[ie,be,oe]=zt(qn);ft.position.set(ie,be,oe),E.opacity=qe*N,le(_t.frost.orbColor,_t.rose.orbColor,_t.holo.orbColor,x,E.color);const Ot=1.15+.65*Math.sin(qn*Math.PI);y.scale.set(Ot,Ot,1);const De=j.attributes.position;for(let jt=0;jt<G;jt++){const Ve=jt/G,En=Math.max(0,qn-Ve*.34),[We,xi,we]=zt(En),Ye=Ve*.16;De.setXYZ(jt,We+Math.sin(jt*1.7+st*4)*Ye,xi+Math.cos(jt*2.1+st*3.5)*Ye,we+Math.sin(jt*2.9-st*4.2)*Ye)}De.needsUpdate=!0,Rt.uOpacity.value=qe*N,le(_t.frost.orbColor,_t.rose.orbColor,_t.holo.orbColor,x,Rt.uColor.value)}Ne>.001&&Ne<.999?(Et.visible=!0,Et.scale.setScalar(.55+Ne*3.1),at.opacity=(1-Ne)*.75*N,le(_t.frost.ringColor,_t.rose.ringColor,_t.holo.ringColor,x,at.color)):Et.visible=!1;const Gt=Math.max(0,(1-ne*1.4)*(1-he)*(1-Ae*1.6))*Le,Vt=Math.round(ue*60)+Math.round(Gt*60)*100;if(B.visible=Gt>.02&&ue>.1,B.visible&&Vt!==qt){qt=Vt;for(let zt=0;zt<I;zt++){const ie=Z[zt],be=Math.max(0,Math.min(1,(ue-ie.h+.05)*6.5)),oe=ie.scale*be*Gt;K.position.set(ie.x,ie.y,ie.z),K.scale.setScalar(Math.max(1e-4,oe)),K.updateMatrix(),B.setMatrixAt(zt,K.matrix)}B.instanceMatrix.needsUpdate=!0}const Nt=`${Math.round(x.x*16)}_${Math.round(x.y*16)}_${Math.round(x.z*16)}`;if(Nt!==xt){xt=Nt;for(let zt=0;zt<I;zt++){const ie=Z[zt].colorIdx;le(ut[ie],It[ie],Ft[ie],x,Te),B.setColorAt(zt,Te)}B.instanceColor&&(B.instanceColor.needsUpdate=!0)}const re=W&&!dn?Math.max(0,(1-ne*1.25)*(1-he*.85)*(1-Ae)):0;if(Bt.visible=re>.03,Bt.position.x=n.position.x,Bt.visible){const zt=n.scale.x||1,ie=(.82+.18*re)*zt;Bt.scale.set(ie,ie*re,ie)}St.position.x=n.position.x,St.visible=W||dn||Le>.15&&ue>.12,le(_t.frost.ringColor,_t.rose.ringColor,_t.holo.ringColor,x,Ht.color),Ht.opacity=St.visible?(.65+.18*(1-ne))*Math.max(W||dn?1:0,ue*Le):0,yt.visible=q,Y.uTime.value=st,Y.uOpacity.value=q?1:0}return{root:e,hologramGroup:n,update:pe,setPixelRatio(st){_.uPixelRatio.value=st,Y.uPixelRatio.value=st,nt.uniforms.uPixelRatio.value=st}}}function T_(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=256/2,s=e.createRadialGradient(n,n,0,n,n,n*.92);s.addColorStop(0,"rgba(210, 238, 255, 0.36)"),s.addColorStop(.55,"rgba(130, 185, 240, 0.16)"),s.addColorStop(1,"rgba(20, 40, 75, 0)"),e.fillStyle=s,e.fillRect(0,0,256,256);const r=new Ps(t);return r.needsUpdate=!0,r}function A_(){const i=new Be;i.visible=!1;const t=7.4,e=8.1,n=7.4,s=e*.5-.28,r=new Ze(t+.36,.62,n+.36),a=new ei({color:"#0c111b",roughness:.38,metalness:.55}),o=new se(r,a);o.position.y=-.6,i.add(o);const l=new se(new bn(t-.12,n-.12),new Bi({map:T_(),transparent:!0,opacity:.82,blending:Se,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.y=-.27,i.add(l);const c=new Ze(t,e,n),h={uColor:{value:new ht("#a4d8ff")}},u=new Ee({uniforms:h,transparent:!0,depthWrite:!1,side:ii,vertexShader:`
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec2 vUv;
      void main() {
        float fresnel = pow(1.0 - max(0.0, abs(dot(vNormal, vViewDir))), 2.6);
        // Subtle beveled edge light catch along cube seams (spec-safe ascending smoothstep!)
        float ex = min(vUv.x, 1.0 - vUv.x);
        float ey = min(vUv.y, 1.0 - vUv.y);
        float rim = (1.0 - smoothstep(0.0, 0.045, min(ex, ey))) * 0.38;
        float topSheen = smoothstep(0.55, 1.0, vUv.y) * 0.045;
        float alpha = clamp(0.035 + fresnel * 0.24 + rim + topSheen, 0.0, 0.45);
        vec3 col = mix(vec3(0.75, 0.88, 1.0), uColor, 0.5) + vec3(0.22) * rim;
        gl_FragColor = vec4(col, alpha);
      }
    `}),d=new se(c,u);d.position.y=s,i.add(d);const p=new eu(new Wf(c),new nl({color:"#bfe6ff",transparent:!0,opacity:.46,blending:Se,depthWrite:!1}));p.position.y=s,i.add(p);const g=Math.hypot(t-.08,n-.08),v=new bn(g,e-.08),m=new Ee({transparent:!0,depthWrite:!1,side:nn,blending:Se,uniforms:{uColor:{value:new ht("#9cd6ff")}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float border = 1.0 - smoothstep(0.0, 0.025, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
        float diagonalGlint = exp(-pow((vUv.x - vUv.y * 0.85 - 0.12) * 5.0, 2.0)) * 0.09;
        float alpha = 0.032 + diagonalGlint + border * 0.22;
        gl_FragColor = vec4(mix(vec3(0.85, 0.94, 1.0), uColor, 0.45), alpha);
      }
    `}),f=new se(v,m);f.position.y=s,f.rotation.y=Math.PI*.25,i.add(f);const w=new se(new bn(.04,e-.06),new Bi({color:"#d8f0ff",transparent:!0,opacity:.28,side:nn,blending:Se,depthWrite:!1}));w.position.set(t*.5-.02,s,0),w.rotation.y=Math.PI*.5,i.add(w);const b=new Be;b.visible=!1;const M=1,D=new _e().setFromPoints([new C(-M,-M,0),new C(M,-M,0),new C(M,M,0),new C(-M,M,0),new C(-M,-M,0)]),P=new tu(D,new nl({color:"#456a96",transparent:!0,opacity:.45}));b.add(P);const A=new ht("#a4d8ff"),L=new ht("#ff9ecf"),S=new ht("#7affdf"),_=new ht;return{group:i,setThemeWeights(R){_.setRGB(A.r*R.x+L.r*R.y+S.r*R.z,A.g*R.x+L.g*R.y+S.g*R.z,A.b*R.x+L.b*R.y+S.b*R.z),h.uColor.value.copy(_),m.uniforms.uColor.value.copy(_),p.material.color.copy(_)}}}function C_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function R_({isMobile:i=!1}={}){const t=C_(77161238),e=new Be;e.rotation.order="ZYX",e.visible=!1;const n=[];function s(I,U,H=.04,B=.7,Z=0){for(let K=0;K<U;K++){const ut=K/Math.max(1,U-1),[It,Ft,X]=I(ut);n.push({x:It+(t()-.5)*H,y:Ft+(t()-.5)*H,z:X+(t()-.5)*H,cls:B,phase:t()*Math.PI*2,legSign:Z})}}function r(I,U,H,B,Z,K,ut,It=.5,Ft=0){for(let X=0;X<ut;X++){const tt=t()*Math.PI*2,dt=Math.acos(2*t()-1),lt=.45+.55*Math.pow(t(),.45);n.push({x:I+Math.sin(dt)*Math.cos(tt)*B*lt,y:U+Math.cos(dt)*Z*lt,z:H+Math.sin(dt)*Math.sin(tt)*K*lt,cls:It,phase:t()*Math.PI*2,legSign:Ft})}}const a=i?.72:1.35,o=I=>Math.max(8,Math.round(I*a));for(const I of[-.34,.34]){s(U=>{const H=-2.55+U*2.05,B=U>.76?Math.pow((U-.76)/.24,2)*.52:0,Z=U<.14?Math.pow((.14-U)/.14,2)*.18:0;return[H,-.34+B+Z,I]},o(64),.025,.95),s(U=>{const H=-2.42+U*1.82,B=.08+Math.pow(1-U,2.2)*.68-Math.sin(U*Math.PI)*.14+Math.pow(U,3)*.34;return[H,B,I*1.05]},o(72),.04,.85);for(const U of[-2.1,-1.5,-.95])s(H=>[U,-.32+H*.38,I],o(10),.02,.6)}r(-1.55,.16,0,.82,.26,.34,o(180),.45),r(-2.08,.52,0,.36,.34,.3,o(110),.78),r(-1.32,.58,0,.28,.34,.26,o(125),.88),r(-1.26,1.02,0,.17,.18,.17,o(65),.96),r(-1.14,.92,0,.14,.15,.14,o(45),.92),s(I=>[-1.28-I*.32,1.18+Math.sin(I*Math.PI*.85)*.22-I*.06,0],o(26),.035,.94),r(-1.6,1.18,0,.07,.07,.07,o(16),1),s(I=>[-1.24+I*.22,.78+I*.48,.22+I*.12],o(22),.03,.9),s(I=>[-1.18+I*.44,.7-Math.sin(I*Math.PI)*.08,-.18],o(20),.03,.8);function l(I,U,H,B){r(I,U+.12,H,.56,.24,.2,o(150),.72),s(Z=>[I+.38+Z*.26,U+.18+Z*.44,H],o(32),.065,.82),r(I+.72,U+.64,H,.2,.12,.11,o(52),.9),r(I+.92,U+.64,H,.055,.055,.055,o(16),1);for(const Z of[-1,1])s(K=>[I+.64-K*.16,U+.74+K*.42,H+Z*(.06+K*.22)],o(22),.02,.96),s(K=>[I+.58+K*.12,U+.92+K*.2,H+Z*(.14+K*.12)],o(12),.02,.96);for(const Z of[-.11,.11])s(K=>[I+.36+K*.38,U+.02-K*.42+Math.sin(K*Math.PI)*.12,H+Z],o(20),.025,.84,1*B),s(K=>[I-.38-K*.42,U+.02-K*.38,H+Z],o(20),.025,.84,-1*B);r(I-.56,U+.22,H,.09,.07,.07,o(14),.9)}l(.72,.26,-.26,1),l(2.15,.5,.24,-1),s(I=>{const U=-.78+I*1.85,H=.64-Math.sin(I*Math.PI)*.18+I*.18,B=-.14-I*.12;return[U,H,B]},o(45),.015,.96),s(I=>{const U=-.78+I*3.3,H=.64-Math.sin(I*Math.PI)*.22+I*.42,B=.04+I*.2;return[U,H,B]},o(60),.015,.96);const c=n.length,h=new Float32Array(c*3),u=new Float32Array(c),d=new Float32Array(c),p=new Float32Array(c);for(let I=0;I<c;I++)h[I*3]=n[I].x,h[I*3+1]=n[I].y,h[I*3+2]=n[I].z,u[I]=n[I].cls,d[I]=n[I].phase,p[I]=n[I].legSign;const g=new _e;g.setAttribute("position",new kt(h,3)),g.setAttribute("aClass",new kt(u,1)),g.setAttribute("aPhase",new kt(d,1)),g.setAttribute("aLeg",new kt(p,1));const v={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,i?1.15:1.5)},uOpacity:{value:1},uDissolve:{value:0},uThemeW:{value:new C(1,0,0)}},m=new Ee({uniforms:v,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute float aClass;
      attribute float aPhase;
      attribute float aLeg;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uOpacity;
      uniform float uDissolve;
      varying float vClass;
      varying float vAlpha;
      varying float vPhase;

      void main() {
        vClass = aClass;
        vPhase = aPhase;
        vec3 p = position;

        // Lively galloping motion on reindeer legs + subtle buoyant flight wave
        if (abs(aLeg) > 0.1) {
          float gallop = sin(uTime * 8.5 + (aLeg > 0.0 ? 0.0 : 2.3));
          p.y += gallop * 0.14;
          p.x += cos(uTime * 8.5 + (aLeg > 0.0 ? 0.0 : 2.3)) * 0.10 * sign(aLeg);
        }

        // Dramatic stardust dissolve stream when sleigh enters the Christmas tree!
        if (uDissolve > 0.001) {
          float d = uDissolve * uDissolve;
          p.x += d * (2.6 + sin(aPhase * 3.0) * 1.8);
          p.y += sin(aPhase * 5.0 + uTime * 3.0) * d * 2.2 - d * 1.4;
          p.z += cos(aPhase * 4.0) * d * 2.4;
        }

        float twinkle = 0.72 + 0.28 * sin(uTime * 5.2 + aPhase * 3.0);
        vAlpha = uOpacity * (1.0 - smoothstep(0.45, 1.0, uDissolve)) * twinkle;

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        // Fine razor-crisp couture contour points (not chunky blobs!)
        float sz = mix(24.0, 44.0, aClass) * (1.0 + uDissolve * 0.45);
        gl_PointSize = clamp((sz * uPixelRatio) / max(1.6, -mv.z), 2.2, 24.0);
      }
    `,fragmentShader:`
      uniform vec3 uThemeW;
      varying float vClass;
      varying float vAlpha;
      varying float vPhase;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 p = gl_PointCoord - 0.5;
        float r = length(p);
        if (r > 0.5) discard;
        float u = 1.0 - r * 2.0;
        float core = u * u * u;
        float soft = u * u * 0.45;
        float ax = max(0.0, 1.0 - abs(p.x) * 9.0);
        float ay = max(0.0, 1.0 - abs(p.y) * 9.0);
        float glint = (ax * ax * (1.0 - abs(p.y) * 2.0) + ay * ay * (1.0 - abs(p.x) * 2.0)) * 0.78 * step(0.68, vClass);

        vec3 fCol = mix(vec3(0.74, 0.88, 1.0), vec3(1.0, 0.97, 0.92), vClass * 0.82);
        vec3 rCol = mix(vec3(1.0, 0.72, 0.88), vec3(1.0, 0.97, 0.99), vClass * 0.78);
        vec3 hCol = mix(vec3(0.38, 1.0, 0.88), vec3(1.0, 0.76, 0.94), step(0.55, fract(vPhase * 2.3)));
        vec3 col = fCol * uThemeW.x + rCol * uThemeW.y + hCol * uThemeW.z;
        gl_FragColor = vec4(col * 1.62, min(1.0, (core + soft + glint) * vAlpha));
      }
    `}),f=new Bn(g,m);e.add(f);const w=i?220:380,b=new Float32Array(w*3),M=new Float32Array(w),D=new Float32Array(w);for(let I=0;I<w;I++){const U=I/w,H=I%2===0?-1:1;b[I*3]=-2.35-U*6.8+(t()-.5)*.25,b[I*3+1]=(H<0?-.32:.26)+Math.sin(U*9)*.22+(t()-.5)*(.1+U*.45),b[I*3+2]=H*.34+(t()-.5)*(.12+U*.55),M[I]=U,D[I]=H}const P=new _e;P.setAttribute("position",new kt(b,3)),P.setAttribute("aFrac",new kt(M,1)),P.setAttribute("aLane",new kt(D,1));const A={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,i?1.15:1.5)},uOpacity:{value:1},uThemeW:{value:new C(1,0,0)}},L=new Ee({uniforms:A,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute float aFrac;
      attribute float aLane;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uOpacity;
      varying float vAlpha;
      varying float vLane;

      void main() {
        vLane = aLane;
        vec3 p = position;
        float flow = fract(aFrac + uTime * 0.55);
        p.x = -2.2 - flow * 7.2;
        p.y += sin(flow * 10.0 - uTime * 4.5 + aLane) * 0.24 * flow;
        p.z += cos(flow * 8.0 + uTime * 3.5) * 0.2 * flow;
        vAlpha = (1.0 - flow) * (1.0 - flow) * uOpacity;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(((46.0 * (1.0 - flow * 0.6)) * uPixelRatio) / max(1.6, -mv.z), 2.5, 28.0);
      }
    `,fragmentShader:`
      uniform vec3 uThemeW;
      varying float vAlpha;
      varying float vLane;

      void main() {
        if (vAlpha <= 0.01) discard;
        float r = length(gl_PointCoord - 0.5);
        if (r > 0.5) discard;
        float u = 1.0 - r * 2.0;
        vec3 fCol = vLane < 0.0 ? vec3(0.58, 0.88, 1.0) : vec3(1.0, 0.88, 0.64);
        vec3 rCol = vLane < 0.0 ? vec3(1.0, 0.64, 0.86) : vec3(1.0, 0.92, 0.84);
        vec3 hCol = vLane < 0.0 ? vec3(0.24, 0.98, 0.84) : vec3(1.0, 0.54, 0.78);
        vec3 col = fCol * uThemeW.x + rCol * uThemeW.y + hCol * uThemeW.z;
        gl_FragColor = vec4(col * 1.48, min(1.0, u * u * vAlpha * 1.1));
      }
    `});e.add(new Bn(P,L));const S={uTime:{value:0},uOpacity:{value:1},uThemeW:{value:new C(1,0,0)}},_=new se(new bn(6.4,1.05),new Ee({uniforms:S,transparent:!0,depthWrite:!1,side:nn,blending:Se,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uOpacity;
        uniform vec3 uThemeW;
        varying vec2 vUv;

        void main() {
          if (uOpacity <= 0.01) discard;
          float x = vUv.x;
          float y = vUv.y;
          // Two razor-bright parallel light rails tilted gently upward toward the lead reindeer
          float line1 = max(0.0, 1.0 - abs(y - (0.58 + (x - 0.5) * 0.14)) * 18.0);
          float line2 = max(0.0, 1.0 - abs(y - (0.34 + (x - 0.5) * 0.14)) * 20.0);
          float beams = (line1 * line1 * line1 + line2 * line2 * line2 * 0.85) * smoothstep(0.0, 0.32, x) * (1.0 - smoothstep(0.9, 1.0, x));

          // Intense moving flare head streaking along the upper rail
          float headX = 0.56 + 0.18 * sin(uTime * 3.0);
          vec2 d = vec2((x - headX) * 2.4, (y - (0.58 + (headX - 0.5) * 0.14)) * 4.2);
          float flare = max(0.0, 1.0 - length(d));
          flare = flare * flare * flare * flare * 1.5;

          float a = (beams * 1.15 + flare) * uOpacity;
          if (a <= 0.004) discard;
          vec3 fCol = vec3(0.84, 0.94, 1.0);
          vec3 rCol = vec3(1.0, 0.80, 0.94);
          vec3 hCol = vec3(0.54, 1.0, 0.96);
          vec3 col = mix(fCol * uThemeW.x + rCol * uThemeW.y + hCol * uThemeW.z, vec3(1.0, 0.99, 0.96), min(1.0, flare));
          gl_FragColor = vec4(col * 1.6, min(1.0, a));
        }
      `}));_.position.set(1.65,-.32,.15),e.add(_);const R=new ri,V=new ri,F=new C(0,0,1),k=new C(0,1,0);return{group:e,update({elapsed:I,x:U=0,y:H=4.2,z:B=1.8,rotY:Z=0,rotZ:K=.06,camQuat:ut=null,scale:It=.92,visible:Ft=!1,opacity:X=1,dissolve:tt=0,themeWeights:dt=_t.frost.weights}){e.visible=Ft&&X>.01&&tt<.99,e.visible&&(e.position.set(U,H,B),ut?(R.setFromAxisAngle(F,K),V.setFromAxisAngle(k,Z),e.quaternion.copy(ut).multiply(R).multiply(V)):e.rotation.set(0,Z,K),e.scale.setScalar(It),v.uTime.value=I,v.uOpacity.value=X,v.uDissolve.value=tt,v.uThemeW.value.copy(dt),A.uTime.value=I,A.uOpacity.value=X*(1-tt*.7),A.uThemeW.value.copy(dt),S.uTime.value=I,S.uOpacity.value=X*(1-tt*.85),S.uThemeW.value.copy(dt))},setPixelRatio(I){v.uPixelRatio.value=I,A.uPixelRatio.value=I}}}const P_="holo_frost_photos_v1",Cs="photos",oo=16;function yu(){return new Promise(i=>{if(typeof indexedDB>"u")return i(null);try{const t=indexedDB.open(P_,1);t.onupgradeneeded=()=>{t.result.objectStoreNames.contains(Cs)||t.result.createObjectStore(Cs,{keyPath:"id",autoIncrement:!0})},t.onsuccess=()=>i(t.result),t.onerror=()=>i(null)}catch{i(null)}})}async function L_(){const i=await yu();return i?new Promise(t=>{try{const n=i.transaction(Cs,"readonly").objectStore(Cs).getAll();n.onsuccess=()=>t(n.result||[]),n.onerror=()=>t([])}catch{t([])}}):[]}async function D_(i){const t=await yu();if(t)return new Promise(e=>{try{const n=t.transaction(Cs,"readwrite"),s=n.objectStore(Cs);s.clear();for(const r of i)s.add({name:r.name,dataUrl:r.dataUrl});n.oncomplete=()=>e(),n.onerror=()=>e()}catch{e()}})}function I_(i,t,e,n,s,r){const a=document.createElement("canvas");a.width=480,a.height=560;const o=a.getContext("2d");o.fillStyle="#f8faff",o.fillRect(0,0,a.width,a.height);const l=28,c=a.width-l*2,h=415,u=o.createLinearGradient(0,l,0,l+h);u.addColorStop(0,e),u.addColorStop(1,n),o.fillStyle=u,o.fillRect(l,l,c,h);for(let d=0;d<42;d++){const p=l+d*97%c,g=l+d*53%(h*.72),v=1+d%3*.9;o.fillStyle=`rgba(255,255,255,${.35+d%5*.14})`,o.beginPath(),o.arc(p,g,v,0,Math.PI*2),o.fill()}if(o.fillStyle="rgba(225, 240, 255, 0.22)",o.beginPath(),o.ellipse(a.width/2,l+h+26,c*.72,110,0,Math.PI,Math.PI*2),o.fill(),o.save(),o.translate(a.width/2,l+h*.52),o.strokeStyle=s,o.fillStyle=s,o.lineWidth=4,r==="star"){o.beginPath();for(let d=0;d<10;d++){const p=d%2===0?64:26,g=d*Math.PI/5-Math.PI/2;d===0?o.moveTo(Math.cos(g)*p,Math.sin(g)*p):o.lineTo(Math.cos(g)*p,Math.sin(g)*p)}o.closePath(),o.fill()}else if(r==="heart")o.beginPath(),o.moveTo(0,32),o.bezierCurveTo(-72,-16,-54,-74,0,-32),o.bezierCurveTo(54,-74,72,-16,0,32),o.fill();else if(r==="tree")o.beginPath(),o.moveTo(0,-78),o.lineTo(54,46),o.lineTo(-54,46),o.closePath(),o.stroke(),o.beginPath(),o.arc(0,-86,10,0,Math.PI*2),o.fill();else for(let d=0;d<6;d++)o.rotate(Math.PI/3),o.beginPath(),o.moveTo(0,-64),o.lineTo(0,64),o.stroke();return o.restore(),o.fillStyle="#243248",o.font="italic 600 28px Georgia, serif",o.textAlign="center",o.fillText(i,a.width/2,l+h+54),o.fillStyle="#6b7d99",o.font='18px "PingFang SC", "Microsoft YaHei", sans-serif',o.fillText(t,a.width/2,l+h+88),a.toDataURL("image/jpeg",.88)}function U_(i,t=""){const e=document.createElement("canvas");e.width=512,e.height=600;const n=e.getContext("2d");n.fillStyle="#fbfdff",n.fillRect(0,0,e.width,e.height);const s=26,r=e.width-s*2,a=456,o=i.naturalWidth||i.width||1,l=i.naturalHeight||i.height||1,c=Math.max(r/o,a/l),h=r/c,u=a/c,d=(o-h)*.5,p=(l-u)*.5;n.drawImage(i,d,p,h,u,s,s,r,a),n.strokeStyle="rgba(20, 34, 58, 0.14)",n.lineWidth=2,n.strokeRect(s,s,r,a),n.fillStyle="#2a3952",n.font='italic 500 24px Georgia, "PingFang SC", serif',n.textAlign="center";const g=(t||"Winter Memory").replace(/\.[^.]+$/,"").slice(0,18);n.fillText(g,e.width/2,s+a+58);const v=new Ps(e);return v.colorSpace=cn,v.needsUpdate=!0,v}function F_(i){return new Promise((t,e)=>{const n=new FileReader;n.onload=()=>{const s=new Image;s.onload=()=>{const a=Math.min(1,720/Math.max(s.width,s.height)),o=document.createElement("canvas");o.width=Math.max(1,Math.round(s.width*a)),o.height=Math.max(1,Math.round(s.height*a)),o.getContext("2d").drawImage(s,0,0,o.width,o.height),t(o.toDataURL("image/jpeg",.84))},s.onerror=e,s.src=n.result},n.onerror=e,n.readAsDataURL(i)})}function N_({camera:i,onPreviewChange:t}={}){const e=new Be;e.visible=!1;const n=new bn(1.18,1.38),s=[];let r=[],a=!1,o=-1,l=!1,c=0;const h=3.2,u=[["Starry Night","星雪轻落 · 愿思念所至","#091834","#1a365f","#ffe399","star"],["Winter Rose","所有惊喜都来自于你","#1d0a1a","#4a1b3c","#ff9ec9","heart"],["Frost Pine","霜白银松 · 顺问冬安","#061529","#163858","#bce6ff","tree"],["First Snow","平安喜乐 · 眉目舒展","#0e1930","#2b3e68","#e8f3ff","snow"],["Warm Wishes","冬日浪漫 · 长伴左右","#1a1026","#3e224d","#ffd6a3","heart"],["Merry Eve","圣诞快乐 · 岁岁年年","#071422","#17384c","#88ffdf","star"]];function d(){for(;e.children.length>0;){const F=e.children.pop();F.material?.map?.dispose?.(),F.material?.dispose?.()}s.length=0}function p(F){d();const k=F.length>0?F:u.map(([U,H,B,Z,K,ut])=>({name:U,dataUrl:I_(U,H,B,Z,K,ut),isBuiltin:!0})),I=k.length;k.forEach((U,H)=>{const B=new Bi({color:"#ffffff",side:nn,transparent:!0,opacity:.96}),Z=new se(n,B),K=H/I*Math.PI*2,ut=H%3,It=3.25+ut*.48,Ft=1.65+ut*1.45+Math.sin(H*1.7)*.28;Z.userData={photoIndex:H,label:U.name||`照片 ${H+1}`},e.add(Z),s.push({mesh:Z,angle:K,radius:It,baseY:Ft,speed:.14+(ut===1?-.03:.02),bobPhase:H*1.1});const X=new Image;X.onload=()=>{if(U.isBuiltin){const tt=new Ps(X);tt.colorSpace=cn,B.map=tt}else B.map=U_(X,U.name);B.needsUpdate=!0},X.src=U.dataUrl})}L_().then(F=>{r=F.slice(0,oo),p(r),r.length>0&&(a=!0,e.visible=!0)});const g=new _p,v=new ot,m=new C,f=new C,w=new C,b=new C,M=new C,D=new C(1.68,1.68,1.68),P=new C(1.48,1.48,1.48),A=new C(1,1,1),L=new C(1.26,1.26,1.26),S=new C(.72,.72,.72);function _(F,k,I){if(!a||s.length===0)return!1;const U=I.getBoundingClientRect();v.x=(F-U.left)/U.width*2-1,v.y=-((k-U.top)/U.height)*2+1,g.setFromCamera(v,i);const H=g.intersectObjects(s.map(B=>B.mesh),!1);if(H.length>0){l=!1;const B=H[0].object.userData.photoIndex;return o=o===B?-1:B,t?.(o,s.length,o>=0?s[o].mesh.userData.label:"",!1),!0}return o>=0||l?(l=!1,o=-1,t?.(-1,s.length,"",!1),!0):!1}async function R(F,k=!0){const I=[...F].filter(H=>H.type.startsWith("image/")).slice(0,oo);if(I.length===0)return 0;const U=[];for(const H of I)try{const B=await F_(H);U.push({name:H.name,dataUrl:B})}catch{}return U.length===0?0:(r=k?[...r,...U].slice(-oo):U,await D_(r),p(r),a=!0,e.visible=!0,o=-1,U.length)}function V(F,k,I=!0,U=0,H=!1){if(e.visible=a&&I&&s.length>0,!e.visible)return;l&&s.length>0&&(c+=k,c>=h&&(c=0,o=(o+1)%s.length,t?.(o,s.length,s[o].mesh.userData.label,!0))),i.updateMatrixWorld(),i.matrixWorld.extractBasis(w,b,M),f.copy(M).negate();const B=H?.86:1,Z=H?L:A,K=H?5.4:4.6,ut=H?P:D;for(let It=0;It<s.length;It++){const Ft=s[It];if(It===o){if(m.copy(i.position).addScaledVector(f,K),H&&U!==0){const X=Math.max(8,i.position.z);m.addScaledVector(w,U*(K/X))}m.addScaledVector(b,Math.sin(F*1.4)*.06),Ft.mesh.position.lerp(m,Math.min(1,k*7)),Ft.mesh.quaternion.slerp(i.quaternion,Math.min(1,k*8)),Ft.mesh.scale.lerp(ut,Math.min(1,k*7))}else{const X=Ft.angle+F*Ft.speed,tt=Ft.radius*B;m.set(U+Math.cos(X)*tt,Ft.baseY+Math.sin(F*1.1+Ft.bobPhase)*.22,Math.sin(X)*tt),Ft.mesh.position.lerp(m,Math.min(1,k*5)),Ft.mesh.lookAt(i.position.x,Ft.mesh.position.y,i.position.z),Ft.mesh.scale.lerp(o>=0?S:Z,Math.min(1,k*6))}}}return{group:e,update:V,importFiles:R,pickAtClientPoint:_,setVisible(F){a=!!F,e.visible=a,a||(o=-1,l=!1,c=0)},isVisible(){return a},toggleVisible(){return this.setVisible(!a),a},startAutoPlay(){return s.length===0?!1:(a=!0,e.visible=!0,l=!0,c=0,o=0,t?.(o,s.length,s[o].mesh.userData.label,!0),!0)},stopAutoPlay(){l=!1,c=0},isAutoPlaying(){return l},cycleFocus(){return a||this.setVisible(!0),s.length===0?-1:(l=!1,c=0,o=(o+1)%s.length,t?.(o,s.length,s[o].mesh.userData.label,!1),o)},clearFocus(){l=!1,c=0,o=-1,t?.(-1,s.length,"",!1)},getUserPhotoCount(){return r.length}}}function O_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function B_(i,t){const s=document.createElement("canvas");s.width=1024,s.height=256;const r=s.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,1024,256),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.font='italic 500 108px "Georgia", "Times New Roman", "Palatino Linotype", serif',r.fillText("Merry Christmas",1024*.5,256*.52);const a=r.getImageData(0,0,1024,256).data,o=[];for(let h=0;h<256;h+=2)for(let u=0;u<1024;u+=2){const d=a[(h*1024+u)*4+3];d>95&&o.push([(u/1024-.5)*6.4,(.5-h/256)*1.6,d/255])}const l=[],c=Math.floor(i*.78);for(let h=0;h<c;h++){const u=o.length>0?o[Math.floor(t()*o.length)]:[0,0,1];l.push({x:u[0]+(t()-.5)*.032,y:u[1]+(t()-.5)*.032,z:(t()-.5)*.24,isHalo:0})}for(let h=c;h<i;h++){const u=t()*Math.PI*2,d=Math.pow(t(),.72)*2.2;l.push({x:Math.cos(u)*d*1.45,y:Math.sin(u)*d*.92,z:(t()-.5)*.9,isHalo:1})}return l}function z_({isMobile:i=!1}={}){const t=O_(20261224),e=new Be;e.visible=!1;const n=i?1600:3400,s=B_(n,t),r=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n),l=new Float32Array(n);for(let L=0;L<n;L++){const S=s[L];r[L*3]=S.x,r[L*3+1]=S.y,r[L*3+2]=S.z;const _=(t()-.5)*9.2,R=(t()-.5)*9.8,V=(t()-.5)*4.6;a[L*3]=_,a[L*3+1]=R,a[L*3+2]=V,o[L]=S.isHalo,l[L]=t()}const c=new _e;c.setAttribute("position",new kt(r,3)),c.setAttribute("aGalPos",new kt(a,3)),c.setAttribute("aHalo",new kt(o,1)),c.setAttribute("aSeed",new kt(l,1));const h={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,i?1.15:1.5)},uLeftX:{value:-4.8},uSplitHalf:{value:4.8},uTextScale:{value:1},uExplode:{value:0},uCondense:{value:0},uOpacity:{value:1},uThemeW:{value:new C(1,0,0)}},u=new Ee({uniforms:h,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute vec3 aGalPos;
      attribute float aHalo;
      attribute float aSeed;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uLeftX;
      uniform float uSplitHalf;
      uniform float uTextScale;
      uniform float uExplode;
      uniform float uCondense;
      uniform float uOpacity;

      varying float vHalo;
      varying float vSeed;
      varying float vAlpha;
      varying float vExplode;

      void main() {
        vHalo = aHalo;
        vSeed = aSeed;
        vExplode = uExplode;

        // Crisp "Merry Christmas" position inside Left Half
        vec3 pText = position * uTextScale;
        pText.x += uLeftX;
        pText.y += 3.25 + sin(uTime * 1.4 + aSeed * 6.28) * (0.02 + aHalo * 0.06);

        // Exploded deep-space diamond galaxy filling Left Half (clamped cleanly left of x = -0.18!)
        float swirl = uTime * (0.06 + aSeed * 0.08);
        vec3 g = aGalPos;
        g.x = g.x * (uSplitHalf / 4.8) + uLeftX + sin(swirl + aSeed * 12.0) * 0.35;
        g.x = min(-0.18, g.x);
        g.y = g.y + 3.25 + cos(swirl * 0.8 + aSeed * 9.0) * 0.25;

        // Smooth radial burst arc during transition
        float e = uExplode * uExplode * (3.0 - 2.0 * uExplode);
        vec3 p = mix(pText, g, e);
        float burst = sin(e * 3.14159265) * 0.85;
        p.z += burst * (aSeed - 0.35) * 2.2;

        // Optional gentle swirl inward when snapping fingers to summon the Sleigh!
        if (uCondense > 0.001) {
          vec3 sleighFocus = vec3(uLeftX - 0.4, 3.55, 0.8);
          p = mix(p, sleighFocus + (p - sleighFocus) * 0.22, uCondense);
        }

        float twinkle = 0.62 + 0.38 * sin(uTime * (3.8 + aSeed * 4.2) + aSeed * 25.0);
        float haloDim = mix(1.0, 0.58 + 0.42 * e, aHalo);
        vAlpha = uOpacity * twinkle * haloDim * (1.0 - smoothstep(0.62, 1.0, uCondense));

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float baseSz = mix(34.0, 22.0, aHalo);
        float galSz = mix(20.0, 38.0, step(0.82, aSeed));
        float sz = mix(baseSz, galSz, e);
        gl_PointSize = clamp((sz * uPixelRatio) / max(1.6, -mv.z), 2.2, 26.0);
      }
    `,fragmentShader:`
      uniform vec3 uThemeW;
      varying float vHalo;
      varying float vSeed;
      varying float vAlpha;
      varying float vExplode;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 p = gl_PointCoord - 0.5;
        float r = length(p);
        if (r > 0.5) discard;
        float u = 1.0 - r * 2.0;
        float core = u * u * u;
        float soft = u * u * 0.65;
        float ax = max(0.0, 1.0 - abs(p.x) * 8.5);
        float ay = max(0.0, 1.0 - abs(p.y) * 8.5);
        float sparkle = (ax * ax * (1.0 - abs(p.y) * 2.0) + ay * ay * (1.0 - abs(p.x) * 2.0)) * 0.82 * step(0.70, vSeed);

        vec3 fCol = mix(vec3(0.72, 0.88, 1.0), vec3(1.0, 1.0, 1.0), 1.0 - vHalo * 0.55);
        vec3 rCol = mix(vec3(1.0, 0.72, 0.90), vec3(1.0, 0.98, 1.0), 1.0 - vHalo * 0.55);
        vec3 hCol = mix(vec3(0.32, 0.98, 0.90), vec3(0.98, 0.88, 1.0), step(0.5, vSeed));
        vec3 col = fCol * uThemeW.x + rCol * uThemeW.y + hCol * uThemeW.z;
        col = mix(col, vec3(0.58, 0.80, 1.0), vExplode * (1.0 - step(0.76, vSeed)) * 0.32);

        gl_FragColor = vec4(col * 1.95, min(1.0, (core + soft + sparkle) * vAlpha));
      }
    `}),d=new Bn(c,u);d.frustumCulled=!1,e.add(d);const p=i?1600:3800,g=new Float32Array(p),v=new Float32Array(p),m=new Float32Array(p),f=new Float32Array(p*3);for(let L=0;L<p;L++)g[L]=L/p,v[L]=L%3-1,m[L]=t();const w=new _e;w.setAttribute("position",new kt(f,3)),w.setAttribute("aT",new kt(g,1)),w.setAttribute("aLane",new kt(v,1)),w.setAttribute("aSeed",new kt(m,1));const b={uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,i?1.15:1.5)},uRightX:{value:4.8},uHead:{value:0},uTail:{value:0},uThemeW:{value:new C(1,0,0)}},M=new Ee({uniforms:b,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
      attribute float aT;
      attribute float aLane;
      attribute float aSeed;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uRightX;
      uniform float uHead;
      uniform float uTail;

      varying float vSeed;
      varying float vAlpha;
      varying float vPool;

      // Smooth cubic Bezier path matching the iconic arched double-crest stardust waterfall!
      vec3 evalWaterfall(float s, float lane, float seed) {
        // Phase A (s in [0, 0.72]): Arches gracefully from Left of center hairline (x = -0.65)
        // OVER the 1px divider (crest around x = +0.55, y = 5.1) -> pours diagonally into Right-Half floor base!
        float baseLeftX = uRightX - 2.35;
        if (s < 0.72) {
          float u = s / 0.72;
          float inv = 1.0 - u;
          vec3 p0 = vec3(-0.78 - lane * 0.16, 3.85 + lane * 0.36, 1.1);
          vec3 p1 = vec3(0.45 + lane * 0.24, 5.45 + lane * 0.42, 1.4);
          vec3 p2 = vec3(baseLeftX * 0.65, 2.55 + lane * 0.22, 0.9);
          vec3 p3 = vec3(baseLeftX, 0.32, 0.55);

          vec3 pos = inv*inv*inv*p0 + 3.0*inv*inv*u*p1 + 3.0*inv*u*u*p2 + u*u*u*p3;
          // Graceful ribbon sheet thickness + delicate sparkle spread
          float spread = 0.22 + sin(u * 3.14159) * 0.24;
          pos.x += (seed - 0.5) * spread * 1.15;
          pos.y += (fract(seed * 7.3) - 0.5) * spread + sin(u * 12.0 - uTime * 5.0 + lane) * 0.08;
          pos.z += (fract(seed * 13.7) - 0.5) * spread * 1.4;
          return pos;
        }
        // Phase B (s in [0.72, 1.0]): Sweeps horizontally across the Right-Half floor into a glowing rotating ring!
        float v = (s - 0.72) / 0.28;
        float ringAng = v * 9.42 + uTime * 0.9 + lane * 0.5 + seed * 1.2;
        float ringR = mix(2.35, 0.25, v * 0.45) + (seed - 0.5) * 0.55;
        float ringY = 0.22 + v * 0.35 + (fract(seed * 5.7) - 0.5) * 0.18;
        return vec3(uRightX - cos(ringAng) * ringR, ringY, sin(ringAng) * ringR * 0.72);
      }

      void main() {
        vSeed = aSeed;
        // Flowing particle stream along the active window [uTail, uHead] (ascending smoothstep!)
        float s = fract(aT - uTime * 0.28);
        float inFront = 1.0 - smoothstep(uHead - 0.06, uHead + 0.04, s);
        float behindTail = smoothstep(uTail - 0.06, uTail + 0.06, s);
        float activeMask = inFront * behindTail;

        vPool = smoothstep(0.68, 0.82, s);

        if (activeMask <= 0.01) {
          vAlpha = 0.0;
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }

        vec3 p = evalWaterfall(s, aLane, aSeed);
        float twinkle = 0.65 + 0.35 * sin(uTime * 7.0 + aSeed * 31.0);
        vAlpha = activeMask * twinkle * (0.85 + 0.45 * vPool);

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float sz = mix(28.0, 52.0, step(0.72, aSeed)) * (1.0 + vPool * 0.38);
        gl_PointSize = clamp((sz * uPixelRatio) / max(1.6, -mv.z), 2.5, 32.0);
      }
    `,fragmentShader:`
      uniform vec3 uThemeW;
      varying float vSeed;
      varying float vAlpha;
      varying float vPool;

      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 p = gl_PointCoord - 0.5;
        float r = length(p);
        if (r > 0.5) discard;
        float u = 1.0 - r * 2.0;
        float glow = u * u * u + u * u * 0.62;

        vec3 fCol = mix(vec3(0.58, 0.85, 1.0), vec3(1.0, 1.0, 1.0), 0.52 + vPool * 0.42);
        vec3 rCol = mix(vec3(1.0, 0.66, 0.88), vec3(1.0, 0.98, 1.0), 0.52 + vPool * 0.42);
        vec3 hCol = mix(vec3(0.28, 1.0, 0.90), vec3(1.0, 0.76, 0.96), step(0.5, vSeed));
        vec3 col = fCol * uThemeW.x + rCol * uThemeW.y + hCol * uThemeW.z;
        gl_FragColor = vec4(col * 1.92, min(1.0, glow * vAlpha));
      }
    `}),D=new Bn(w,M);D.frustumCulled=!1,D.visible=!1,e.add(D);const P={uIntensity:{value:0},uThemeW:{value:new C(1,0,0)}},A=new se(new bn(5.6,2),new Ee({uniforms:P,transparent:!0,depthWrite:!1,blending:Se,vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uIntensity;
        uniform vec3 uThemeW;
        varying vec2 vUv;
        void main() {
          if (uIntensity <= 0.01) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float core = max(0.0, 1.0 - length(vec2(p.x * 1.4, p.y * 1.3)));
          core = core * core * core * core;
          float streak = max(0.0, 1.0 - abs(p.y) * 5.2) * max(0.0, 1.0 - abs(p.x));
          streak = streak * streak;
          float a = (core * 1.25 + streak * 0.95) * uIntensity;
          if (a <= 0.005) discard;

          vec3 fCol = vec3(0.76, 0.92, 1.0);
          vec3 rCol = vec3(1.0, 0.80, 0.94);
          vec3 hCol = vec3(0.54, 1.0, 0.95);
          vec3 col = mix(fCol * uThemeW.x + rCol * uThemeW.y + hCol * uThemeW.z, vec3(1.0), core * 0.72);
          gl_FragColor = vec4(col * 1.65, min(1.0, a));
        }
      `}));return A.visible=!1,e.add(A),{group:e,update({elapsed:L,splitOffset:S=4.8,textScale:_=1,textExplode:R=0,textCondense:V=0,textOpacity:F=1,waterfallHead:k=0,waterfallTail:I=0,impactIntensity:U=0,themeWeights:H=_t.frost.weights,visible:B=!1}){if(e.visible=B,!B)return;d.visible=F>.01&&V<.99,d.visible&&(h.uTime.value=L,h.uLeftX.value=-S,h.uSplitHalf.value=S,h.uTextScale.value=_,h.uExplode.value=R,h.uCondense.value=V,h.uOpacity.value=F,h.uThemeW.value.copy(H));const Z=k>.01&&I<1.05;D.visible=Z,Z&&(b.uTime.value=L,b.uRightX.value=S,b.uHead.value=k,b.uTail.value=I,b.uThemeW.value.copy(H)),A.visible=U>.01,A.visible&&(A.position.set(S-2.25,.34,.85),P.uIntensity.value=U,P.uThemeW.value.copy(H))},setPixelRatio(L){h.uPixelRatio.value=L,b.uPixelRatio.value=L}}}function k_({isMobile:i=!1}={}){const t=new Be;t.visible=!1;const e={uTime:{value:0},uReveal:{value:0},uDualMode:{value:0},uTreeGlowX:{value:0},uThemeW:{value:new C(1,0,0)}},n=[{radius:48,height:56,yCenter:2,renderOrder:-30,layerIdx:0,baseHeight:.435,amp:.145,lineCore:.00105,lineGlow:.0072,rimAura:.032,intensity:.56,phase:.18,revealDelay:0},{radius:38,height:48,yCenter:2,renderOrder:-20,layerIdx:1,baseHeight:.365,amp:.105,lineCore:.00118,lineGlow:.0076,rimAura:.028,intensity:.72,phase:2.12,revealDelay:.14},{radius:29,height:40,yCenter:2,renderOrder:-10,layerIdx:2,baseHeight:.295,amp:.072,lineCore:.0013,lineGlow:.0078,rimAura:.024,intensity:.86,phase:4.05,revealDelay:.26}],s=i?72:128;for(const a of n){const o=new Il(a.radius,a.radius,a.height,s,1,!0),l={uTime:e.uTime,uReveal:e.uReveal,uDualMode:e.uDualMode,uTreeGlowX:e.uTreeGlowX,uThemeW:e.uThemeW,uLayerIdx:{value:a.layerIdx},uBaseH:{value:a.baseHeight},uAmp:{value:a.amp},uLineCore:{value:a.lineCore},uLineGlow:{value:a.lineGlow},uRimAura:{value:a.rimAura},uIntensity:{value:a.intensity},uPhase:{value:a.phase},uRevealDelay:{value:a.revealDelay},uAspectScale:{value:2*Math.PI*a.radius/a.height}},c=new Ee({uniforms:l,side:rn,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ui,vertexShader:`
        varying vec2 vUv;
        varying float vAngle;
        void main() {
          vUv = uv;
          // Angle in [-PI, PI]: 0.0 is dead-center behind the scene (-Z), +PI/2 is RIGHT (+X), -PI/2 is LEFT (-X)
          vAngle = (0.5 - uv.x) * 6.28318530718;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uReveal;
        uniform float uDualMode;
        uniform float uTreeGlowX;
        uniform vec3 uThemeW;
        uniform float uLayerIdx;
        uniform float uBaseH;
        uniform float uAmp;
        uniform float uLineCore;
        uniform float uLineGlow;
        uniform float uRimAura;
        uniform float uIntensity;
        uniform float uPhase;
        uniform float uRevealDelay;
        uniform float uAspectScale;

        varying vec2 vUv;
        varying float vAngle;

        const float INV_TWO_PI = 0.15915494309;

        // True triangular alpine peak facet (sharp angular slopes & crisp summit, seamless over 2*PI for integer freq!)
        float alpineTri(float angle, float freq, float phase, float skew) {
          float t = fract(angle * freq * INV_TWO_PI + phase);
          // Asymmetric mountain face: steeper windward cliff + slightly gentler leeward slope
          float tri = t < skew ? (t / skew) : ((1.0 - t) / (1.0 - skew));
          // Microscopic rounding only at the exact tip so derivative stays silky-clean while reading razor-sharp
          float tip = 1.0 - sqrt((1.0 - tri) * (1.0 - tri) + 0.0022);
          return max(0.0, tip);
        }

        // Sharp craggy rocky ridge noise (integer periodic harmonics -> zero 360° seam)
        float cragWave(float x) {
          float s = sin(x);
          return 1.0 - sqrt(s * s + 0.004);
        }

        // Seamless 2*PI periodic jagged alpine mountain skyline
        float evalMountainHeight(float a) {
          float p = uPhase;
          // Primary triangular alpine massifs (distinct sharp peaks & V-valleys!)
          float m1 = alpineTri(a, 3.0, 0.14 + p * 0.11, 0.44);
          float m2 = alpineTri(a, 5.0, 0.58 + p * 0.17, 0.57) * 0.58;
          float m3 = alpineTri(a, 9.0, 0.31 - p * 0.13, 0.42) * 0.30;
          float m4 = alpineTri(a, 17.0, 0.73 + p * 0.19, 0.54) * 0.13;
          float m5 = cragWave(a * 31.0 + p * 2.4) * 0.048;
          float m6 = cragWave(a * 53.0 - p * 3.1) * 0.022;

          // Broad range envelope so some peaks soar grandly while passes stay calm
          float rangeEnv = 0.52 + 0.48 * alpineTri(a, 2.0, 0.08 + p * 0.09, 0.5);
          float raw = (m1 * 0.72 + m2 + m3 + m4 + m5 + m6) * (0.64 + 0.56 * rangeEnv);

          float h = uBaseH + (raw - 0.56) * uAmp;

          // Compositional framing in front view (-Z):
          if (uDualMode > 0.01) {
            // Left Half (a in [-0.72, -0.04]): serene low distant range tucked cleanly BELOW the Winter Letter & buttons!
            float leftSpan = smoothstep(-0.78, -0.52, a) * (1.0 - smoothstep(-0.10, 0.08, a));
            float letterClearance = -0.105 * (1.0 - uLayerIdx * 0.22) * leftSpan;

            // Far-left poetic accent peak near the outer screen edge (doesn't touch letter text!)
            float dFarL = (a + 0.68) / 0.11;
            float farLeftPeak = (1.0 / (1.0 + dFarL * dFarL)) * 0.055 * (1.0 - uLayerIdx * 0.30);

            // Right Half: dramatic sharp twin alpine summits framing the flanks of the Christmas Tree!
            float dTreeL = (a - 0.11) / 0.105;
            float treeFlankL = (1.0 / (1.0 + dTreeL * dTreeL)) * 0.072 * (1.0 - uLayerIdx * 0.28);

            float dTreeR = (a - 0.56) / 0.12;
            float treeFlankR = (1.0 / (1.0 + dTreeR * dTreeR)) * 0.102 * (1.0 - uLayerIdx * 0.24);

            // Gentle valley saddle directly behind the tree spire (a ~ +0.34) so the star & upper crown soar free!
            float dTreeMid = (a - 0.34) / 0.12;
            float treeSaddle = -(1.0 / (1.0 + dTreeMid * dTreeMid)) * 0.046;

            h += (letterClearance + farLeftPeak + treeFlankL + treeFlankR + treeSaddle) * uDualMode;
          } else {
            // Standard 360° Frost Tree mode: majestic angular summits framing both flanks of the tree
            float dCenter = a / 0.16;
            float centerSaddle = -(1.0 / (1.0 + dCenter * dCenter)) * 0.042;
            float dFlankL = (a + 0.38) / 0.15;
            float dFlankR = (a - 0.38) / 0.15;
            float flanks = (1.0 / (1.0 + dFlankL * dFlankL) + 1.0 / (1.0 + dFlankR * dFlankR)) * 0.074 * (1.0 - uLayerIdx * 0.25);
            h += flanks + centerSaddle;
          }

          return h;
        }

        // Ultra-delicate secondary summit ridge line branching slightly from the highest sharp peaks into pure black
        float evalSummitFacet(float a, float v, float h) {
          float below = h - v;
          if (below <= 0.001 || below > 0.068) return 0.0;
          // Crisp angular snow-ridge facet line ONLY under the tallest summits
          float crestMask = smoothstep(uBaseH + uAmp * 0.12, uBaseH + uAmp * 0.56, h);
          if (crestMask <= 0.01) return 0.0;
          float spur = abs(sin(a * (9.0 + uLayerIdx * 3.0) + below * 22.0 + uPhase * 1.7));
          float vein = pow(max(0.0, 1.0 - spur * 22.0), 3.0);
          float depthFade = (1.0 - smoothstep(0.002, 0.064, below));
          return vein * crestMask * depthFade * depthFade * 0.38;
        }

        void main() {
          float localReveal = clamp((uReveal - uRevealDelay) / max(0.001, 1.0 - uRevealDelay), 0.0, 1.0);
          localReveal = localReveal * localReveal * (3.0 - 2.0 * localReveal);
          if (localReveal <= 0.002) discard;

          // Smooth starlight sketch-in sweep radiating outward from behind the Christmas Tree
          float distFromTree = abs(vAngle - uTreeGlowX);
          distFromTree = min(distFromTree, 6.2831853 - distFromTree);
          float sweepFront = localReveal * 3.35;
          float sweepMask = 1.0 - smoothstep(sweepFront - 0.36, sweepFront + 0.05, distFromTree);
          float sweepSpark =
            (1.0 - smoothstep(0.0, 0.22, abs(distFromTree - sweepFront + 0.10))) *
            (1.0 - smoothstep(0.84, 1.0, localReveal));

          float a = vAngle;
          float h = evalMountainHeight(a);

          // Central-difference slope in world-aspect space -> exact uniform perpendicular contour width!
          float eps = 0.0024;
          float hL = evalMountainHeight(a - eps);
          float hR = evalMountainHeight(a + eps);
          float dhdu = (hR - hL) / (2.0 * eps * INV_TWO_PI);
          float slope = dhdu / uAspectScale;

          float dy = vUv.y - h;
          float perp = dy / sqrt(1.0 + slope * slope);
          float absPerp = abs(perp);

          // 1. Razor-delicate luminous hairline core along the ridge contour
          float uCore = max(0.0, 1.0 - absPerp / uLineCore);
          float coreLine = uCore * uCore * uCore;

          // 2. Refined soft luminous rim glow hugging the contour
          float uGlow = max(0.0, 1.0 - absPerp / uLineGlow);
          float tightGlow = uGlow * uGlow * uGlow * uGlow * 0.56;

          // 3. Subtle moonlight mist aura ONLY just above the summit ridge (pure black sky above!)
          float aboveMask = step(0.0, perp);
          float uAura = max(0.0, 1.0 - max(0.0, perp) / uRimAura);
          float upwardAura = aboveMask * (uAura * uAura * uAura * uAura) * 0.20;

          // 4. Razor-fine inner frost rim kiss just inside the black silhouette
          float belowMask = 1.0 - aboveMask;
          float uInner = max(0.0, 1.0 - max(0.0, -perp) / (uLineGlow * 0.95));
          float innerRim = belowMask * (uInner * uInner * uInner * uInner) * 0.24;

          // 5. Poetic lighting balance:
          // - Higher alpine summits catch crisper moonlit radiance; valleys stay understated & quiet
          // - Slightly soften the line right behind the dense glowing tree ribbons so the tree stays hero!
          // - Slightly soften under the Left-Half Winter Letter in Dual Mode for gallery-grade typography!
          float peakBoost = 0.54 + 0.58 * smoothstep(uBaseH - uAmp * 0.35, uBaseH + uAmp * 0.65, h);
          float behindTreeSoften = 1.0 - 0.34 * (1.0 - smoothstep(0.02, 0.17, distFromTree)) * smoothstep(0.2, 1.2, uLayerIdx);
          float leftQuiet = 1.0 - 0.24 * uDualMode * (1.0 - smoothstep(-0.56, -0.04, a));
          float breathe = 0.90 + 0.10 * sin(a * 4.0 - uTime * 0.42 + uPhase * 2.0);

          float ridgeEnergy = (coreLine * 1.18 + tightGlow + innerRim) * peakBoost * behindTreeSoften * leftQuiet * breathe;
          float spurGlow = evalSummitFacet(a, vUv.y, h) * peakBoost * behindTreeSoften * breathe;

          // 6. Theme-harmonized luminous outline palette (frost / rose / holo)
          vec3 frostRim = mix(vec3(0.42, 0.74, 1.0), vec3(0.93, 0.97, 1.0), min(1.0, coreLine * 0.85 + 0.12));
          vec3 frostAura = vec3(0.28, 0.58, 0.94);

          vec3 roseRim = mix(vec3(1.0, 0.54, 0.78), vec3(1.0, 0.94, 0.97), min(1.0, coreLine * 0.85 + 0.12));
          vec3 roseAura = vec3(0.88, 0.38, 0.66);

          float holoShift = 0.5 + 0.5 * sin(a * 3.0 + uTime * 0.35 + uPhase);
          vec3 holoBase = mix(vec3(0.22, 0.94, 0.84), vec3(0.74, 0.56, 1.0), holoShift);
          vec3 holoRim = mix(holoBase, vec3(0.93, 1.0, 0.99), min(1.0, coreLine * 0.85 + 0.12));
          vec3 holoAura = mix(vec3(0.16, 0.74, 0.70), vec3(0.58, 0.40, 0.90), holoShift);

          vec3 rimCol = frostRim * uThemeW.x + roseRim * uThemeW.y + holoRim * uThemeW.z;
          vec3 auraCol = frostAura * uThemeW.x + roseAura * uThemeW.y + holoAura * uThemeW.z;

          // Pure pitch-black obsidian mountain silhouette body below the ridge (strictly occludes farther layers!)
          float bodyMask = 1.0 - smoothstep(-0.0014, 0.0012, perp);
          vec3 obsidianBlack = vec3(0.002, 0.003, 0.006);

          float lineFactor = (ridgeEnergy + spurGlow + sweepSpark * coreLine * 1.15) * uIntensity * sweepMask;
          float auraFactor = upwardAura * peakBoost * behindTreeSoften * leftQuiet * uIntensity * sweepMask;

          vec3 glowRgb = rimCol * lineFactor + auraCol * auraFactor;
          float bodyAlpha = bodyMask * localReveal;
          float glowAlpha = clamp(lineFactor * 0.98 + auraFactor * 0.85, 0.0, 1.0);

          float outAlpha = max(bodyAlpha, glowAlpha);
          if (outAlpha <= 0.004) discard;

          vec3 finalCol = mix(glowRgb / max(0.001, outAlpha), obsidianBlack + glowRgb, bodyMask);
          finalCol = min(finalCol, vec3(1.85));

          gl_FragColor = vec4(finalCol, outAlpha);
        }
      `}),h=new se(o,c);h.position.y=a.yCenter,h.renderOrder=a.renderOrder,h.frustumCulled=!1,t.add(h)}let r=0;return{group:t,update({elapsed:a=0,dt:o=.016,targetReveal:l=0,dualMode:c=!1,themeWeights:h=_t.frost.weights,instant:u=!1}){if(u)r=l;else{const d=l>r?1.55:3.2;r+=(l-r)*Math.min(1,o*d)}t.visible=r>.004,t.visible&&(e.uTime.value=a,e.uReveal.value=r,e.uDualMode.value=c?1:0,e.uTreeGlowX.value=c?.34:0,e.uThemeW.value.copy(h))},getReveal(){return r}}}function H_(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function G_({isMobile:i=!1}={}){const t=H_(20261225),e=new Be;e.visible=!1;const n={uTime:{value:0},uFreeze:{value:0},uBurst:{value:0},uAspect:{value:window.innerWidth/Math.max(1,window.innerHeight)},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,i?1.15:1.5)},uThemeW:{value:new C(1,0,0)}},s=new bn(2,2),r=new Ee({uniforms:n,transparent:!0,depthTest:!1,depthWrite:!1,blending:Se,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uFreeze;
      uniform float uBurst;
      uniform float uAspect;
      uniform vec3 uThemeW;

      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      vec2 hash22(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.xx + p3.yz) * p3.zy);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm3(vec2 p) {
        float s = 0.0;
        float a = 0.54;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 3; i++) {
          s += a * vnoise(p);
          p = rot * p * 2.05 + vec2(1.7, 3.1);
          a *= 0.5;
        }
        return s;
      }

      // Feathery dendritic window-frost crystals & sharp ice needles
      float frostFern(vec2 p) {
        float n1 = 1.0 - abs(vnoise(p) * 2.0 - 1.0);
        float n2 = 1.0 - abs(vnoise(p * 2.15 + vec2(n1 * 0.95, -n1 * 0.72)) * 2.0 - 1.0);
        float n3 = 1.0 - abs(vnoise(p * 4.45 - vec2(n2 * 0.75, n1 * 0.82)) * 2.0 - 1.0);
        return n1 * n1 * 0.46 + n2 * n2 * n2 * 0.38 + n3 * n3 * n3 * 0.28;
      }

      // Single fast Voronoi crystal facet pass (evaluated ONLY inside the tight inlaid ice crust!)
      vec2 voronoiShard(vec2 x) {
        vec2 n = floor(x);
        vec2 f = fract(x);
        float f1 = 8.0;
        float f2 = 8.0;
        float cid = 0.0;
        for (int j = -1; j <= 1; j++) {
          for (int i = -1; i <= 1; i++) {
            vec2 g = vec2(float(i), float(j));
            vec2 o = hash22(n + g);
            vec2 r = g + o - f;
            float d = dot(r, r);
            if (d < f1) {
              f2 = f1;
              f1 = d;
              cid = o.x;
            } else if (d < f2) {
              f2 = d;
            }
          }
        }
        return vec2(sqrt(f2) - sqrt(f1), cid);
      }

      void main() {
        if (uFreeze <= 0.002) discard;

        // Uniform physical units (short screen dimension = 1.0) -> crisp on desktop AND portrait phones!
        float sx = uAspect >= 1.0 ? uAspect : 1.0;
        float sy = uAspect >= 1.0 ? 1.0 : (1.0 / max(0.25, uAspect));
        vec2 q = vec2(vUv.x * sx, vUv.y * sy);

        float dLeft = q.x;
        float dRight = sx - q.x;
        float dBottom = q.y;
        float dTop = sy - q.y;
        float edgeDist = min(min(dLeft, dRight), min(dBottom, dTop));

        // Early-discard clear center while giving rising mist plumes generous room to curl without hard clipping!
        if (edgeDist > 0.36) discard;

        float cx = min(dLeft, dRight);
        float cy = min(dBottom, dTop);
        float cornerDist = length(vec2(cx, cy));
        float cornerGlow = 1.0 - smoothstep(0.0, 0.32, cornerDist);
        float cornerTight = 1.0 - smoothstep(0.0, 0.21, cornerDist);

        // Continuous clockwise perimeter progress [0, 1) for travelling luminous "溜边" streams
        float perimTotal = 2.0 * (sx + sy);
        float perimDist = 0.0;
        if (dTop <= dBottom && dTop <= dLeft && dTop <= dRight) {
          perimDist = q.x;
        } else if (dRight <= dLeft && dRight <= dBottom && dRight <= dTop) {
          perimDist = sx + (sy - q.y);
        } else if (dBottom <= dTop && dBottom <= dLeft && dBottom <= dRight) {
          perimDist = sx + sy + (sx - q.x);
        } else {
          perimDist = 2.0 * sx + sy + q.y;
        }
        float perimU = perimDist / max(0.001, perimTotal);

        // Dramatic flash-freeze crystallization wave racing out of all 4 corners around the full perimeter
        float freezeCurve = uFreeze * uFreeze * (3.0 - 2.0 * uFreeze);
        float cornerWave = clamp(freezeCurve * 1.44 - (1.0 - cornerGlow) * 0.34, 0.0, 1.0);
        float grow = mix(cornerWave, freezeCurve, 0.42);
        if (grow <= 0.002) discard;

        // Three rich silky travelling "溜边" frost-light pulses gliding around all 4 sides + trigger burst sweep
        float p1 = abs(fract(perimU - uTime * 0.09) - 0.5) * 2.0;
        float sweep1 = pow(max(0.0, 1.0 - p1 * 3.4), 2.6);
        float p2 = abs(fract(perimU + uTime * 0.068 + 0.5) - 0.5) * 2.0;
        float sweep2 = pow(max(0.0, 1.0 - p2 * 3.8), 2.6) * 0.82;
        float p3 = abs(fract(perimU - uTime * 0.045 + 0.25) - 0.5) * 2.0;
        float sweep3 = pow(max(0.0, 1.0 - p3 * 4.5), 3.0) * 0.55;
        float burstSweep = uBurst * (0.65 + 0.85 * pow(max(0.0, 1.0 - abs(fract(perimU - (1.0 - uBurst) * 1.25) - 0.5) * 3.4), 2.0));
        float trimSheen = sweep1 + sweep2 + sweep3 + burstSweep;

        // --- 1. Unmistakable Frozen "溜边" Perimeter Filigree (Crisp Ice Bezel + Sculpted Inner Frost Rim) ---
        float outerLine = (1.0 - smoothstep(0.0, 0.0072, edgeDist)) * grow;
        float outerHalo = 1.0 - smoothstep(0.0, 0.038, edgeDist);
        outerHalo = outerHalo * outerHalo * 0.62 * grow;

        // Delicate crystalline inner pinstripe "溜边" inset ~0.013 with frosty bead shimmer
        float pinNoise = 0.62 + 0.38 * vnoise(q * 32.0 + vec2(1.2, 2.7));
        float innerPin = (1.0 - smoothstep(0.0, 0.0038, abs(edgeDist - 0.0135))) * pinNoise * 0.72 * grow;
        // Soft second frosty trace hugging the inner fringe of the ice rim
        float iceTraceLine = 0.0;

        // --- 2. Rich Feathery Inlaid Ice Crystals, Frost Ferns & Corner Icicle Clusters ("冰封镶边") ---
        float iceFrost = 0.0;
        float iceSparkle = 0.0;
        float iceShardSpec = 0.0;

        if (edgeDist < 0.185) {
          float fern = frostFern(q * 14.2 + vec2(2.3, -1.4));
          float microNeedle = frostFern(q * 30.0 - vec2(4.1, 1.8));
          // Sharp crystalline needles protruding organically inward along the edges
          float icicleSpikes = pow(max(0.0, 1.0 - abs(vnoise(q * 24.0 + vec2(0.8, 3.1)) * 2.0 - 1.0)), 2.2);

          float iceReach = (
            0.018
            + cornerTight * 0.072
            + fern * (0.036 + cornerGlow * 0.068)
            + icicleSpikes * (0.016 + cornerGlow * 0.028)
          ) * grow;

          // Feathered organic ice crust encroaching smoothly from the edges
          float iceEnv = 1.0 - smoothstep(iceReach * 0.18, iceReach + 0.022, edgeDist);
          float fernVeins = pow(max(0.0, fern), 1.45) * 0.92 + pow(max(0.0, microNeedle), 1.85) * 0.66;
          iceFrost = iceEnv * (0.26 + fernVeins * 0.88 + icicleSpikes * 0.34) * (0.78 + cornerTight * 0.62);

          // Luminous frost-edge contour tracing the irregular crystalline boundary ("溜边冰缘")
          float rimEdgeD = abs(edgeDist - iceReach * 0.92);
          iceTraceLine = (1.0 - smoothstep(0.0, 0.0068, rimEdgeD)) * smoothstep(0.008, 0.026, iceReach) * 0.56 * grow;

          // Embedded crystalline ice-prism facets catching bright glacial refraction
          vec2 shard = voronoiShard(q * 31.0 + vec2(1.7, 3.2));
          float facetBevel = pow(max(0.0, 1.0 - smoothstep(0.0, 0.105, shard.x)), 2.1);
          float shardBody = smoothstep(0.48, 0.94, shard.y) * (1.0 - smoothstep(0.0, 0.048 + cornerTight * 0.068, edgeDist));
          iceShardSpec = iceEnv * (facetBevel * 0.54 * (0.52 + trimSheen * 0.95) + shardBody * 0.44);

          // Crisp diamond crystal twinkles winking across the inlaid ice crust
          float wink = sin(uTime * (2.3 + shard.y * 4.8) + shard.y * 41.0);
          iceSparkle = iceEnv * pow(max(0.0, wink), 12.0) * step(0.56, shard.y) * (1.15 + trimSheen * 0.95);
        }

        float trimGlow =
          outerLine * (1.15 + trimSheen * 1.35)
          + outerHalo * (0.78 + trimSheen * 0.85)
          + innerPin * (0.82 + trimSheen * 1.15)
          + iceTraceLine * (0.68 + trimSheen * 0.95);

        // --- 3. Lush, Unmistakable Upward-Rising Cold Mist & Glacial Fog Plumes ("边缘升起雾气") ---
        // Vertically stretched & curled fBM advected steadily upward (-uTime) -> unmistakable billowing dry-ice mist!
        vec2 sway1 = vec2(sin(q.y * 4.2 - uTime * 0.68 + q.x * 1.8) * 0.20, 0.0);
        float vaporA = fbm3(vec2(q.x * 2.8, q.y * 2.1 - uTime * 0.24) + sway1);
        vec2 sway2 = vec2(-cos(q.y * 6.4 - uTime * 1.02 - q.x * 2.6) * 0.15, 0.0);
        float vaporB = fbm3(vec2(q.x * 5.4 + 3.7, q.y * 3.6 - uTime * 0.38) + sway2);

        // High-contrast curling wisps & rising misty tongues
        float cloudMix = vaporA * 0.56 + vaporB * 0.54;
        float wisp = smoothstep(0.22, 0.76, cloudMix);
        float curlingPlume = smoothstep(0.42, 0.82, vaporB) * 0.65;

        // Bottom edge: generous thick cold mist curling and rising visibly up into the lower frame!
        float botReach = 0.22 + vaporA * 0.135 + curlingPlume * 0.05;
        float botRise = pow(max(0.0, 1.0 - smoothstep(0.0, botReach, dBottom)), 1.48);

        // Left & Right edges: swirling cold vapor climbing upward along the icy left & right borders!
        float sideDist = min(dLeft, dRight);
        float lowerBias = 1.0 - vUv.y * 0.36;
        float sideReach = (0.14 + vaporB * 0.095 + vaporA * 0.045) * (0.76 + 0.44 * lowerBias);
        float sideRise = pow(max(0.0, 1.0 - smoothstep(0.0, sideReach, sideDist)), 1.52);

        // Top edge: eerie chilled frost vapor spilling softly down off the upper frozen trim
        float topReach = 0.105 + vaporA * 0.065;
        float topHaze = pow(max(0.0, 1.0 - smoothstep(0.0, topReach, dTop)), 1.55) * 0.76;

        // 4 Corners: lush atmospheric frost fog banks pooling gracefully in every corner
        float cornerPool = pow(max(0.0, 1.0 - smoothstep(0.0, 0.30 + vaporA * 0.075, cornerDist)), 1.45) * 0.96;

        float mistEnv = max(max(botRise, sideRise), max(topHaze, cornerPool));
        // Soft ethereal inner-edge frost veil + rich curling rising plumes
        float mistEnergy = mistEnv * (0.34 + 0.78 * wisp + curlingPlume * 0.55) * (0.78 + uBurst * 0.28) * grow;

        // --- 4. 3-Theme Glacial Palette Harmonization (Frost / Rose / Holo) ---
        vec3 frostIce = vec3(0.54, 0.85, 1.0);
        vec3 frostCore = vec3(0.95, 0.99, 1.0);
        vec3 frostMist = vec3(0.48, 0.78, 1.0);

        vec3 roseIce = vec3(1.0, 0.62, 0.84);
        vec3 roseCore = vec3(1.0, 0.96, 0.99);
        vec3 roseMist = vec3(0.96, 0.62, 0.84);

        float hShift = 0.5 + 0.5 * sin(perimU * 12.56637 + uTime * 0.52);
        vec3 holoIce = mix(vec3(0.24, 0.97, 0.88), vec3(0.76, 0.56, 1.0), hShift);
        vec3 holoCore = vec3(0.94, 1.0, 0.99);
        vec3 holoMist = mix(vec3(0.26, 0.88, 0.86), vec3(0.66, 0.48, 0.96), hShift);

        vec3 iceTint = frostIce * uThemeW.x + roseIce * uThemeW.y + holoIce * uThemeW.z;
        vec3 coreWhite = frostCore * uThemeW.x + roseCore * uThemeW.y + holoCore * uThemeW.z;
        vec3 mistTint = frostMist * uThemeW.x + roseMist * uThemeW.y + holoMist * uThemeW.z;

        // Pure optical additive composition -> rich visible rising glacial mist + bold icy 溜边 + encrusted frost!
        vec3 mistRgb = mix(mistTint, coreWhite, wisp * 0.42) * mistEnergy * 0.92;
        vec3 frostRgb = mix(iceTint, coreWhite, 0.50) * iceFrost * 0.94;
        vec3 shardRgb = mix(iceTint, coreWhite, 0.78) * iceShardSpec * 1.18 + coreWhite * iceSparkle * 1.32;
        vec3 trimRgb = mix(iceTint, coreWhite, min(1.0, 0.55 + trimSheen * 0.45)) * trimGlow * 0.96;

        vec3 totalRgb = mistRgb + frostRgb + shardRgb + trimRgb;
        float luma = max(totalRgb.r, max(totalRgb.g, totalRgb.b));
        if (luma <= 0.004) discard;

        gl_FragColor = vec4(min(totalRgb, vec3(1.95)), 1.0);
      }
    `}),a=new se(s,r);a.frustumCulled=!1,a.renderOrder=998,e.add(a);const o=i?210:420,l=new Float32Array(o*3),c=new Float32Array(o*4);for(let v=0;v<o;v++){const m=t();let f=0,w=0,b=0;m<.4?(b=0,f=(t()-.5)*1.98,w=-.995+t()*.085):m<.64?(b=1,f=-.995+t()*.085,w=-.96+t()*1.88):m<.88?(b=2,f=.995-t()*.085,w=-.96+t()*1.88):(b=3,f=(t()-.5)*1.98,w=.995-t()*.085),l[v*3]=f,l[v*3+1]=w,l[v*3+2]=b,c[v*4]=t(),c[v*4+1]=.075+t()*.14,c[v*4+2]=7.8+Math.pow(t(),1.5)*16.5,c[v*4+3]=t()}const h=new _e;h.setAttribute("position",new kt(l,3)),h.setAttribute("aMeta",new kt(c,4));const u=new Ee({uniforms:n,transparent:!0,depthTest:!1,depthWrite:!1,blending:Se,vertexShader:`
      attribute vec4 aMeta;
      uniform float uTime;
      uniform float uFreeze;
      uniform float uBurst;
      uniform float uPixelRatio;

      varying float vAlpha;
      varying float vSeed;
      varying float vSpin;

      void main() {
        float phase = aMeta.x;
        float speed = aMeta.y;
        float sz = aMeta.z;
        float seed = aMeta.w;
        vSeed = seed;

        float life = fract(phase + uTime * speed);
        float edgeType = position.z;
        vec2 ndc = position.xy;

        float sway = sin(uTime * (1.25 + seed * 1.45) + seed * 24.0) * 0.022;
        if (edgeType < 0.5) {
          ndc.y += life * (0.31 + seed * 0.21);
          ndc.x += sway;
        } else if (edgeType < 1.5) {
          ndc.y += life * (0.28 + seed * 0.16);
          ndc.x += life * (0.085 + seed * 0.075) + sway * 0.5;
        } else if (edgeType < 2.5) {
          ndc.y += life * (0.28 + seed * 0.16);
          ndc.x -= life * (0.085 + seed * 0.075) - sway * 0.5;
        } else {
          ndc.y -= life * (0.11 + seed * 0.075);
          ndc.x += sway * 0.85;
        }

        float fadeIn = smoothstep(0.0, 0.14, life);
        float fadeOut = 1.0 - smoothstep(0.58, 1.0, life);
        float twinkle = 0.62 + 0.38 * sin(uTime * (3.4 + seed * 4.2) + seed * 31.0);
        float freezeCurve = uFreeze * uFreeze * (3.0 - 2.0 * uFreeze);

        vAlpha = fadeIn * fadeOut * twinkle * freezeCurve * (1.05 + uBurst * 0.55);
        vSpin = uTime * (0.60 + seed * 1.35) * (seed > 0.5 ? 1.0 : -1.0) + seed * 6.28318;

        gl_Position = vec4(ndc, 0.0, 1.0);
        gl_PointSize = clamp(sz * uPixelRatio * (0.90 + 0.25 * fadeIn + uBurst * 0.28), 3.2, 28.0);
      }
    `,fragmentShader:`
      uniform vec3 uThemeW;
      varying float vAlpha;
      varying float vSeed;
      varying float vSpin;

      void main() {
        if (vAlpha <= 0.01) discard;

        vec2 p = gl_PointCoord - 0.5;
        float cs = cos(vSpin);
        float sn = sin(vSpin);
        vec2 q = vec2(cs * p.x - sn * p.y, sn * p.x + cs * p.y);

        // Crisp faceted diamond-prism / 6-point tiny ice crystal silhouette
        float diamond = abs(q.x) * 1.65 + abs(q.y) * 1.12;
        float crystalBody = 1.0 - smoothstep(0.16, 0.42, diamond);

        float ax1 = max(0.0, 1.0 - abs(q.x) * 9.8) * max(0.0, 1.0 - abs(q.y) * 2.1);
        float ax2 = max(0.0, 1.0 - abs(q.y) * 9.8) * max(0.0, 1.0 - abs(q.x) * 2.1);
        vec2 q60 = vec2(0.5 * q.x - 0.866 * q.y, 0.866 * q.x + 0.5 * q.y);
        float ax3 = max(0.0, 1.0 - abs(q60.x) * 9.8) * max(0.0, 1.0 - abs(q60.y) * 2.1);
        float star = (ax1 * ax1 + ax2 * ax2 + ax3 * ax3 * step(0.45, vSeed)) * 0.92;

        float r = length(q);
        float core = max(0.0, 1.0 - r * 3.1);
        core = core * core;

        float shape = crystalBody * 0.68 + star + core * 0.76;
        if (shape <= 0.02) discard;

        vec3 fCol = mix(vec3(0.58, 0.88, 1.0), vec3(1.0, 1.0, 1.0), min(1.0, core + 0.36));
        vec3 rCol = mix(vec3(1.0, 0.68, 0.88), vec3(1.0, 0.98, 1.0), min(1.0, core + 0.36));
        vec3 hCol = mix(vec3(0.28, 1.0, 0.92), vec3(0.95, 0.84, 1.0), step(0.5, vSeed));
        vec3 col = fCol * uThemeW.x + rCol * uThemeW.y + hCol * uThemeW.z;

        gl_FragColor = vec4(col * 1.48, min(1.0, shape * vAlpha));
      }
    `}),d=new Bn(h,u);d.frustumCulled=!1,d.renderOrder=999,e.add(d);let p=0,g=0;return{group:e,triggerBurst(){g=1},setPixelRatio(v){n.uPixelRatio.value=v},setAspect(v){n.uAspect.value=Math.max(.25,v)},update({elapsed:v=0,dt:m=.016,targetFreeze:f=0,themeWeights:w=_t.frost.weights,instant:b=!1}){if(b)p=f,g=0;else{const M=f>p?2.15:1.75;p+=(f-p)*Math.min(1,m*M),g>.002&&(g=Math.max(0,g-m*.92))}e.visible=p>.004,e.visible&&(n.uTime.value=v,n.uFreeze.value=p,n.uBurst.value=g,n.uThemeW.value.copy(w))},getFreeze(){return p}}}class V_{constructor(){this.ctx=null,this.master=null,this.delayNode=null,this.playing=!1,this.timer=null,this.step=0,this.sequence=[[67,55],[69,null],[67,60],[64,52],[null,55],[null,60],[67,55],[69,null],[67,60],[64,52],[null,55],[null,60],[74,59],[null,62],[74,55],[71,59],[null,62],[72,60],[null,55],[72,64],[67,52],[null,55],[null,60],[69,57],[69,60],[72,64],[71,59],[69,57],[67,55],[69,60],[67,55],[64,52],[null,55],[74,59],[77,62],[74,59],[71,55],[72,60],[76,64],[72,60],[67,55],[64,52],[67,55],[65,53],[62,50],[60,48],[64,55],[67,60]]}ensureContext(){if(this.ctx)return;const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.22,this.delayNode=this.ctx.createDelay(.6),this.delayNode.delayTime.value=.34;const e=this.ctx.createGain();e.gain.value=.34;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=3400,this.delayNode.connect(n),n.connect(e),e.connect(this.delayNode),n.connect(this.master),this.master.connect(this.ctx.destination)}midiToHz(t){return 440*Math.pow(2,(t-69)/12)}playNote(t,e=.24,n=2.4){if(!this.ctx||!t)return;const s=this.ctx.currentTime,r=this.midiToHz(t),a=this.ctx.createOscillator(),o=this.ctx.createOscillator();a.type="sine",o.type="triangle",a.frequency.setValueAtTime(r,s),o.frequency.setValueAtTime(r*2,s);const l=this.ctx.createGain(),c=this.ctx.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(e,s+.014),l.gain.exponentialRampToValueAtTime(1e-4,s+n),c.gain.setValueAtTime(1e-4,s),c.gain.exponentialRampToValueAtTime(e*.16,s+.009),c.gain.exponentialRampToValueAtTime(1e-4,s+n*.45),a.connect(l),o.connect(c),l.connect(this.master),l.connect(this.delayNode),c.connect(this.master),a.start(s),o.start(s),a.stop(s+n+.05),o.stop(s+n*.5+.05)}tick(){if(!this.playing)return;const[t,e]=this.sequence[this.step%this.sequence.length];t&&this.playNote(t+12,.22,2.5),e&&this.playNote(e,.12,3.2),this.step++}async toggle(){return this.ensureContext(),this.ctx.state==="suspended"&&await this.ctx.resume(),this.playing?(this.playing=!1,clearInterval(this.timer),this.timer=null,!1):(this.playing=!0,this.tick(),this.timer=setInterval(()=>this.tick(),460),!0)}}class W_{constructor({onSnap:t,onLevel:e,onStateChange:n}={}){this.onSnap=t,this.onLevel=e,this.onStateChange=n,this.active=!1,this.starting=!1,this.stream=null,this.audioCtx=null,this.analyser=null,this.freqData=null,this.rafId=null,this.baselineHigh=.03,this.baselineLow=.04,this.lastSnapAt=0,this.prevHigh=0}async start(){if(this.active||this.starting)return!0;if(window.location.protocol==="file:")throw new Error("离线单文件受浏览器安全策略限制无法调用麦克风，请用 HTTPS 链接打开");if(!navigator.mediaDevices?.getUserMedia)throw new Error("当前浏览器不支持麦克风响指监听");this.starting=!0;try{this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1},video:!1});const t=window.AudioContext||window.webkitAudioContext;this.audioCtx=new t,this.audioCtx.state==="suspended"&&await this.audioCtx.resume();const e=this.audioCtx.createMediaStreamSource(this.stream);return this.analyser=this.audioCtx.createAnalyser(),this.analyser.fftSize=1024,this.analyser.smoothingTimeConstant=.12,e.connect(this.analyser),this.freqData=new Uint8Array(this.analyser.frequencyBinCount),this.baselineHigh=.035,this.baselineLow=.04,this.prevHigh=0,this.lastSnapAt=performance.now()-400,this.active=!0,this.starting=!1,this.onStateChange?.(!0),this.loop(),!0}catch(t){this.stop(),this.starting=!1;const e=t?.name||"";throw e==="NotAllowedError"||e==="PermissionDeniedError"?new Error("麦克风权限被阻止：请点击地址栏左侧允许「麦克风」后再试，或直接用摄像头视觉响指"):e==="NotFoundError"||e==="DevicesNotFoundError"?new Error("未检测到麦克风设备，可直接使用摄像头视觉响指或快捷键 Space"):t}}stop(){this.active=!1,this.starting=!1,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.audioCtx&&(this.audioCtx.close().catch(()=>{}),this.audioCtx=null),this.analyser=null,this.freqData=null,this.onLevel?.(0),this.onStateChange?.(!1)}loop(){if(!this.active||!this.analyser||!this.freqData||!this.audioCtx)return;this.analyser.getByteFrequencyData(this.freqData);const t=this.audioCtx.sampleRate/this.analyser.fftSize,e=Math.max(1,Math.floor(80/t)),n=Math.min(this.freqData.length-1,Math.ceil(520/t));let s=0;for(let v=e;v<=n;v++)s+=this.freqData[v];const r=s/Math.max(1,n-e+1)/255,a=Math.max(n+1,Math.floor(1700/t)),o=Math.min(this.freqData.length-1,Math.ceil(6800/t));let l=0,c=0;for(let v=a;v<=o;v++){const m=this.freqData[v]/255;l+=m,m>c&&(c=m)}const h=l/Math.max(1,o-a+1),u=h-this.prevHigh,d=performance.now();this.onLevel?.(Math.min(1,h*3.8));const p=h>Math.max(.11,this.baselineHigh*2.85)&&c>.28&&u>.055&&h>r*1.18;p&&d-this.lastSnapAt>760&&(this.lastSnapAt=d,this.onSnap?.({strength:Math.min(1,c),source:"mic"}));const g=p?.01:.06;this.baselineHigh+=(h-this.baselineHigh)*g,this.baselineLow+=(r-this.baselineLow)*g,this.prevHigh=h,this.rafId=requestAnimationFrame(()=>this.loop())}}const X_=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];function q_(i){const t=i?.name||"",e=String(i?.message||"");return window.location.protocol==="file:"?"离线单文件受浏览器限制无法调用摄像头，请用公网 HTTPS 链接或桌面启动脚本打开":t==="NotAllowedError"||t==="PermissionDeniedError"||/denied|permission/i.test(e)?"摄像头权限被阻止：请点击浏览器地址栏左侧把「相机」设为「允许」后重试":t==="NotFoundError"||t==="DevicesNotFoundError"?"未检测到可用摄像头，请检查设备摄像头连接":t==="NotReadableError"||t==="TrackStartError"?"摄像头正被其他软件占用，请关闭后重试":e||"摄像头手势启动失败，请检查网络或浏览器权限"}class Y_{constructor({videoEl:t,canvasEl:e,statusEl:n,legendEl:s,pipEl:r,waitHintEl:a,fillLightEl:o,fillBtnEl:l,switchBtnEl:c,onGesture:h,onRotateVelocity:u,onStateChange:d}){this.videoEl=t,this.canvasEl=e,this.ctx=e?e.getContext("2d"):null,this.statusEl=n,this.legendEl=s||null,this.pipEl=r,this.waitHintEl=a||null,this.fillLightEl=o||null,this.fillBtnEl=l||null,this.switchBtnEl=c||null,this.onGesture=h,this.onRotateVelocity=u,this.onStateChange=d,this.procW=320,this.procH=240,this.worker=null,this.workerReady=!1,this.workerBusy=!1,this.assetBundle=null,this.resolvedMpBase=null,this.loadAbortController=null,this.active=!1,this.starting=!1,this.stream=null,this.rafId=null,this.lastSendAt=0,this.lastTriggerTime=0,this.lastTriggeredGesture="",this.stableGesture="",this.stableFrames=0,this.snapPrimedAt=0,this.prevThumbMiddle=1,this.lastVisualSnapAt=0,this.prevPalmX=null,this.prevPalmTime=0,this.twoHandStableGesture="",this.twoHandStableFrames=0,this.twoHandLastTriggerAt=0,this.twoHandGraceUntil=0,this.lowLightGain=!1,this.lastAvgLuma=128,this.lastVisualFilter="",this.lastStatusText="",this.lastLegendText="",this.fillLightOn=!1,this.videoDevices=[],this.deviceIdx=0}setStatusText(t){this.statusEl&&t!==this.lastStatusText&&(this.lastStatusText=t,this.statusEl.textContent=t)}setLegendText(t){this.legendEl&&t!==this.lastLegendText&&(this.lastLegendText=t,this.legendEl.textContent=t)}setWaitHint(t,e="",n=""){if(!this.waitHintEl)return;if(!t){this.waitHintEl.classList.add("hidden");return}const s=this.waitHintEl.querySelector(".gesture-wait-badge"),r=this.waitHintEl.querySelector(".gesture-wait-text");s&&e&&(s.textContent=e),r&&n&&(r.innerHTML=n),this.waitHintEl.classList.remove("hidden")}setFillLight(t){this.fillLightOn=!!t,this.fillLightEl?.classList.toggle("hidden",!this.fillLightOn),this.fillBtnEl&&(this.fillBtnEl.classList.toggle("active",this.fillLightOn),this.fillBtnEl.textContent=this.fillLightOn?"关补光":"补光")}toggleFillLight(){return this.setFillLight(!this.fillLightOn),this.fillLightOn}async refreshDevices(t){if(navigator.mediaDevices?.enumerateDevices)try{const e=await navigator.mediaDevices.enumerateDevices();if(this.videoDevices=e.filter(n=>n.kind==="videoinput"),t){const n=this.videoDevices.findIndex(s=>s.deviceId===t);n>=0&&(this.deviceIdx=n)}this.switchBtnEl?.classList.toggle("hidden",this.videoDevices.length<=1)}catch{}}async switchCamera(){if(!this.active||this.videoDevices.length<=1)return"";this.deviceIdx=(this.deviceIdx+1)%this.videoDevices.length;const t=this.videoDevices[this.deviceIdx],e=await navigator.mediaDevices.getUserMedia({video:{deviceId:{exact:t.deviceId},width:{ideal:640},height:{ideal:480}},audio:!1});return this.stream?.getTracks().forEach(n=>n.stop()),this.stream=e,this.videoEl.srcObject=e,await this.videoEl.play(),this.worker?.postMessage({type:"reset"}),t.label||`摄像头 ${this.deviceIdx+1}`}async resolveMediaPipeBase(t){if(this.resolvedMpBase)return this.resolvedMpBase;const e=new URL("./",window.location.href).href,s=/\/holo\/?$/i.test(window.location.pathname)?[new URL("../mediapipe/",e).href,new URL("mediapipe/",e).href]:[new URL("mediapipe/",e).href,new URL("../mediapipe/",e).href];for(const r of s)try{if((await fetch(`${r}hand-worker.js`,{method:"HEAD",signal:t})).ok)return this.resolvedMpBase=r,r}catch{}return this.resolvedMpBase=s[0],this.resolvedMpBase}detectWasmSimd(){try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))}catch{return!1}}async openAssetCache(){if(typeof caches>"u")return null;try{return await caches.open("winter-reverie-mp-v1")}catch{return null}}async fetchWithStallWatchdog(t,{signal:e,stallMs:n=18e3,onChunk:s}={}){const r=new AbortController,a=()=>r.abort();e?.addEventListener("abort",a,{once:!0});let o=null;const l=()=>{clearTimeout(o),o=setTimeout(()=>r.abort(new Error("STALL_TIMEOUT")),n)};try{l();const c=await fetch(t,{signal:r.signal,mode:"cors"});if(!c.ok)throw new Error(`HTTP ${c.status}`);if(!c.body||typeof c.body.getReader!="function"){const v=await c.arrayBuffer();return s?.(v.byteLength),new Uint8Array(v)}const h=c.body.getReader(),u=[];let d=0;for(;;){l();const{done:v,value:m}=await h.read();if(v)break;m?.byteLength&&(u.push(m),d+=m.byteLength,s?.(d))}const p=new Uint8Array(d);let g=0;for(const v of u)p.set(v,g),g+=v.byteLength;return p}finally{clearTimeout(o),e?.removeEventListener("abort",a)}}async fetchCachedOrMirrors({cache:t,cacheKey:e,urls:n,mime:s,signal:r,onChunk:a}){if(t)try{const l=await t.match(e);if(l&&l.ok){const c=new Uint8Array(await l.arrayBuffer());if(c.byteLength>1024)return a?.(c.byteLength),c}}catch{}let o=null;for(const l of n){if(r?.aborted)throw new Error("CANCELLED");try{const c=await this.fetchWithStallWatchdog(l,{signal:r,stallMs:18e3,onChunk:a});if(c.byteLength<1024)throw new Error("EMPTY");if(t)try{await t.put(e,new Response(c.slice().buffer,{headers:{"Content-Type":s}}))}catch{}return c}catch(c){if(r?.aborted)throw new Error("CANCELLED");o=c}}throw o||new Error("ALL_MIRRORS_FAILED")}async raceFastestMirror(t,e){if(t.length<=1)return{idx:0,bytes:null};const n=new AbortController,s=()=>n.abort();e?.addEventListener("abort",s,{once:!0});const r=setTimeout(()=>n.abort(),7e3);try{const a=await Promise.any(t.map((o,l)=>fetch(o,{mode:"cors",signal:n.signal}).then(async c=>{if(!c.ok)throw new Error(`HTTP ${c.status}`);const h=new Uint8Array(await c.arrayBuffer());if(h.byteLength<1024)throw new Error("SHORT");return{idx:l,bytes:h}})));return n.abort(),a}catch{return{idx:0,bytes:null}}finally{clearTimeout(r),e?.removeEventListener("abort",s)}}async prepareAssets(t){if(this.assetBundle)return this.assetBundle;const e=await this.resolveMediaPipeBase(t),n=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"||/^(10\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|100\.)/.test(window.location.hostname),s=this.detectWasmSimd(),r=s?"vision_wasm_internal.js":"vision_wasm_nosimd_internal.js",a=s?"vision_wasm_internal.wasm":"vision_wasm_nosimd_internal.wasm",o="0.10.35",l="cui-bijia/christmas-tree@main",c=n?null:await this.openAssetCache(),h=`https://winter-reverie.cache/mp-${o}/${r}`,u=`https://winter-reverie.cache/mp-${o}/${a}`,d=`https://winter-reverie.cache/mp-${o}/hand_landmarker.task`;let p=!1;if(c)try{const[A,L,S]=await Promise.all([c.match(h),c.match(u),c.match(d)]);p=!!(A&&L&&S)}catch{}const g=(A,L,S)=>{const _=Math.max(2,Math.min(100,Math.round(A)));this.setWaitHint(!0,L,`${S}<div class="gesture-progress-track"><div class="gesture-progress-fill" style="width:${_}%"></div></div>`),this.setStatusText(L.includes("%")?L:`${L}…`)};p?g(85,"本地缓存秒开中","已命中设备缓存，正在秒速唤醒手势线程…"):n?g(25,"加载本地手势模型","正在从本机读取手部识别引擎…"):g(5,"优选最快线路","正在匹配当前网络最快的加速节点…");let v=[`${e}wasm/`],m=[`${e}hand_landmarker.task`],f=null;if(!n){const A=[`https://fastly.jsdelivr.net/npm/@mediapipe/tasks-vision@${o}/wasm/`,`https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@${o}/wasm/`,`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${o}/wasm/`,`${e}wasm/`],L=[`https://fastly.jsdelivr.net/gh/${l}/mediapipe/hand_landmarker.task`,`https://gcore.jsdelivr.net/gh/${l}/mediapipe/hand_landmarker.task`,`https://cdn.jsdelivr.net/gh/${l}/mediapipe/hand_landmarker.task`,`${e}hand_landmarker.task`];if(p)v=A,m=L;else{const S=await this.raceFastestMirror(A.map(R=>`${R}${r}`),t),_=S?.idx??0;f=S?.bytes||null,v=[A[_],...A.filter((R,V)=>V!==_)],m=[L[_],...L.filter((R,V)=>V!==_)]}}let w=f;if(w&&c)try{await c.put(h,new Response(w.slice().buffer,{headers:{"Content-Type":"text/javascript"}}))}catch{}if(w||(w=await this.fetchCachedOrMirrors({cache:c,cacheKey:h,urls:v.map(A=>`${A}${r}`),mime:"text/javascript",signal:t})),t?.aborted)throw new Error("CANCELLED");const b={wasm:0,model:0,startedAt:performance.now(),lastPaint:0},M=()=>{if(p)return;const A=performance.now();if(A-b.lastPaint<160)return;b.lastPaint=A;const L=b.wasm+b.model,S=Math.max(L,18.1*1024*1024),_=Math.min(96,8+L/S*88),R=7.8/18.1,V=(L/(1024*1024)*R).toFixed(1),F=Math.max(.3,(A-b.startedAt)/1e3),k=Math.round(L*R/1024/F),I=k>=1024?`${(k/1024).toFixed(1)} MB/s`:`${k} KB/s`;g(_,`加载手部模型 ${Math.round(_)}%`,`首次需缓存约 7.8 MB，之后秒开<br><strong>${V} / 7.8 MB</strong> · <strong>${I}</strong>`)},[D,P]=await Promise.all([this.fetchCachedOrMirrors({cache:c,cacheKey:u,urls:v.map(A=>`${A}${a}`),mime:"application/wasm",signal:t,onChunk:A=>{b.wasm=A,M()}}),this.fetchCachedOrMirrors({cache:c,cacheKey:d,urls:m,mime:"application/octet-stream",signal:t,onChunk:A=>{b.model=A,M()}})]);if(t?.aborted)throw new Error("CANCELLED");return g(98,"初始化手势引擎","模型已就绪，正在唤醒后台线程…"),this.assetBundle={mpBase:e,wasmLoaderPath:URL.createObjectURL(new Blob([w],{type:"text/javascript"})),wasmBinaryPath:URL.createObjectURL(new Blob([D],{type:"application/wasm"})),modelBytes:P},this.assetBundle}async initWorkerEngine(t){return this.workerReady&&this.worker?!0:!window.location.protocol.startsWith("http")||typeof Worker>"u"||typeof OffscreenCanvas>"u"||typeof createImageBitmap>"u"?!1:new Promise(e=>{try{const n=new Worker(`${t.mpBase}hand-worker.js?v=2`),s=setTimeout(()=>{n.terminate(),e(!1)},25e3);n.onerror=()=>{clearTimeout(s),n.terminate(),e(!1)},n.onmessage=a=>{const o=a.data;o&&(o.type==="ready"?(clearTimeout(s),this.worker=n,this.workerReady=!0,this.workerBusy=!1,n.onmessage=l=>this.handleWorkerResult(l.data),e(!0)):o.type==="error"&&(clearTimeout(s),n.terminate(),e(!1)))};const r=t.modelBytes.slice().buffer;n.postMessage({type:"init",baseUrl:t.mpBase,wasmLoaderPath:t.wasmLoaderPath,wasmBinaryPath:t.wasmBinaryPath,modelBuffer:r,numHands:2},[r])}catch{e(!1)}})}async start(){if(this.active)return!0;if(this.starting)return!1;this.starting=!0,this.pipEl.classList.remove("hidden"),this.setWaitHint(!0,"等待相机授权","请先点浏览器提示里的<br><strong>「允许访问摄像头」</strong>"),this.setStatusText("请先允许摄像头权限");try{if(window.location.protocol==="file:")throw new Error("FILE_PROTOCOL");if(!navigator.mediaDevices?.getUserMedia)throw new Error("当前浏览器不支持摄像头接口");if(this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user"},audio:!1}),!this.starting)return this.stream.getTracks().forEach(r=>r.stop()),this.stream=null,!1;const t=this.stream.getVideoTracks()[0];await this.refreshDevices(t?.getSettings?.()?.deviceId),this.videoEl.srcObject=this.stream,await this.videoEl.play(),await new Promise(r=>{if(this.videoEl.videoWidth>0)return r();const a=()=>{this.videoEl.removeEventListener("loadeddata",a),r()};this.videoEl.addEventListener("loadeddata",a),setTimeout(a,1200)});const e=this.videoEl.videoWidth||640,n=this.videoEl.videoHeight||480;this.procW=320,this.procH=Math.round(n/e*this.procW)||240,this.canvasEl&&(this.canvasEl.width=this.procW,this.canvasEl.height=this.procH),this.loadAbortController?.abort(),this.loadAbortController=new AbortController;const s=this.loadAbortController.signal;if(this.workerReady)this.worker.postMessage({type:"reset"});else{let r;try{r=await this.prepareAssets(s)}catch(o){if(s.aborted||o?.message==="CANCELLED")return!1;throw new Error("手部 AI 模型拉取超时，请切换 5G/Wi-Fi 重试（不影响触控观赏）")}if(!this.starting||s.aborted)return!1;const a=await this.initWorkerEngine(r);if(!this.starting||s.aborted)return!1;if(!a)throw new Error("当前浏览器暂不支持后台手势线程，建议用 Chrome / Edge / Safari 打开")}return this.setWaitHint(!1),this.active=!0,this.starting=!1,this.workerBusy=!1,this.prevPalmX=null,this.prevPalmTime=0,this.stableGesture="",this.stableFrames=0,this.twoHandStableGesture="",this.twoHandStableFrames=0,this.twoHandGraceUntil=0,this.lastSendAt=0,this.setStatusText("已就绪 · 举手即可控制全息树"),this.onStateChange?.(!0),this.loop(),!0}catch(t){this.starting=!1;const e=q_(t);throw this.stop(),new Error(e)}}stop(){this.active=!1,this.starting=!1,this.workerBusy=!1,this.loadAbortController?.abort(),this.loadAbortController=null,this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.stream&&(this.stream.getTracks().forEach(t=>t.stop()),this.stream=null),this.ctx&&this.canvasEl&&this.ctx.clearRect(0,0,this.canvasEl.width,this.canvasEl.height),this.onRotateVelocity?.(0),this.setFillLight(!1),this.videoEl.style.filter="",this.lastVisualFilter="",this.videoEl.srcObject=null,this.setWaitHint(!1),this.pipEl.classList.add("hidden"),this.onStateChange?.(!1)}drawSkeleton(t,e="#bce6ff"){if(!this.ctx||!this.canvasEl)return;const n=this.canvasEl.width,s=this.canvasEl.height;if(this.ctx.clearRect(0,0,n,s),!t)return;const r=Array.isArray(t[0])?t:[t],a=new Set([4,8,12,16,20]);for(let o=0;o<r.length;o++){const l=r[o];if(!l||l.length<21)continue;const c=Array.isArray(e)?e[o]||e[0]:e,h=u=>({x:(1-l[u].x)*n,y:l[u].y*s});this.ctx.strokeStyle=c,this.ctx.lineWidth=2.2,this.ctx.beginPath();for(const[u,d]of X_){const p=h(u),g=h(d);this.ctx.moveTo(p.x,p.y),this.ctx.lineTo(g.x,g.y)}this.ctx.stroke();for(let u=0;u<l.length;u++){const d=h(u);this.ctx.fillStyle=a.has(u)?"#ffffff":c,this.ctx.beginPath(),this.ctx.arc(d.x,d.y,a.has(u)?4.2:2.6,0,Math.PI*2),this.ctx.fill()}}}classify(t,e,{allowSnap:n=!0}={}){const s=this.procW/Math.max(1,this.procH),r=e?.length===21?e:t.map(D=>({x:D.x*s,y:D.y,z:D.z||0})),a=(D,P)=>Math.hypot(r[D].x-r[P].x,r[D].y-r[P].y,(r[D].z||0)-(r[P].z||0)),o=(D,P,A)=>{const L=r[P].x-r[D].x,S=r[P].y-r[D].y,_=(r[P].z||0)-(r[D].z||0),R=r[A].x-r[P].x,V=r[A].y-r[P].y,F=(r[A].z||0)-(r[P].z||0);return(L*R+S*V+_*F)/((Math.hypot(L,S,_)||1e-5)*(Math.hypot(R,V,F)||1e-5))>.32&&a(A,0)>a(P,0)*1.06},l=o(5,6,8),c=o(9,10,12),h=o(13,14,16),u=o(17,18,20),d=[l,c,h,u].filter(Boolean).length,p=Math.max(.04,a(0,9)),g=a(4,8)/p,v=a(4,12)/p,m=a(8,12)/p,f=performance.now();if(n){if(v<.36&&!h&&!u)this.snapPrimedAt=f;else if(this.snapPrimedAt>0&&f-this.snapPrimedAt<320&&v>.74&&v-this.prevThumbMiddle>.24&&f-this.lastVisualSnapAt>1100)return this.snapPrimedAt=0,this.lastVisualSnapAt=f,this.prevThumbMiddle=v,{id:"snap",label:"● 🫰 响指 · 开启麋鹿雪橇动画",color:"#7cf5ff",immediate:!0};this.prevThumbMiddle=v}if(l&&c&&!h&&!u&&m>.26)return{id:"peace",label:"● ✌️ V字 · 开启照片墙顺序播放",color:"#9ee6ff",isOpenLoose:!1,isFistLoose:!1};if(g<.38&&c&&h)return{id:"pinch",label:"● 👌 捏合 · 切下一张照片 / 换色",color:"#ffb8dc",isOpenLoose:!1,isFistLoose:!1};const w=d>=3&&l&&c&&(h||u)&&g>.44;if(d>=3&&l&&c&&(h||u)&&g>.5)return{id:"palm",label:"● ✋ 张掌 · 圣诞树炸裂成星海",color:"#ffe38d",isOpenLoose:!0,isFistLoose:!1};const b=(a(8,0)+a(12,0)+a(16,0)+a(20,0))/4,M=d===0&&b<p*1.24;return d===0&&b<p*1.18?{id:"fist",label:"● ✊ 握拳 · 收拢照片定格圣树",color:"#ff8ea8",isOpenLoose:!1,isFistLoose:!0}:{id:"move",label:"● 👋 挥手 · 旋转圣诞树与星环",color:"#bce6ff",isOpenLoose:w,isFistLoose:M}}handleWorkerResult(t){if(this.workerBusy=!1,!this.active||!t||t.type!=="result")return;const e=performance.now();this.lastAvgLuma=t.avgLuma??this.lastAvgLuma,this.lowLightGain=!!t.lowLightGain;const n=this.lowLightGain&&t.visualGain>1.05?`brightness(${t.visualGain.toFixed(2)}) contrast(1.18)`:"";n!==this.lastVisualFilter&&(this.lastVisualFilter=n,this.videoEl.style.filter=n);const s=Array.isArray(t.hands)&&t.hands.length>0?t.hands.filter(a=>a?.length===21):t.landmarks?.length===21?[t.landmarks]:[],r=Array.isArray(t.worldHands)&&t.worldHands.length>0?t.worldHands:t.worldLandmarks?[t.worldLandmarks]:[];if(s.length>=2){this.twoHandGraceUntil=e+680,this.prevPalmX=null,this.prevPalmTime=0,this.stableFrames=0,this.stableGesture="",this.snapPrimedAt=0,this.onRotateVelocity?.(0);const a=this.classify(s[0],r[0],{allowSnap:!1}),o=this.classify(s[1],r[1],{allowSnap:!1}),l=Math.hypot(s[0][9].x-s[1][9].x,s[0][9].y-s[1][9].y);let c="two_move",h="● 🙌 双手识别中 · 双手张开凝结全屏冰霜雾气",u="#9ee8ff";a.isOpenLoose&&o.isOpenLoose&&l>.14?(c="two_hands_open",h="● 🙌 双手张开 · 全屏凝结冰霜与升腾寒雾！",u="#84f6ff"):a.isFistLoose&&o.isFistLoose&&(c="two_hands_fist",h="● ✊✊ 双手握拳 · 融化退散冰霜雾气结界",u="#ffb4cc"),this.drawSkeleton(s,u),this.setStatusText(h),c===this.twoHandStableGesture?this.twoHandStableFrames++:(this.twoHandStableGesture=c,this.twoHandStableFrames=1),(c==="two_hands_open"||c==="two_hands_fist")&&this.twoHandStableFrames>=2&&e-this.twoHandLastTriggerAt>1400&&(this.twoHandLastTriggerAt=e,this.lastTriggerTime=e,this.lastTriggeredGesture=c,this.onGesture?.(c));return}if(this.twoHandStableGesture="",this.twoHandStableFrames=0,s.length===1){const a=s[0],o=r[0]||null,l=e<this.twoHandGraceUntil,c=this.classify(a,o,{allowSnap:!l});if(this.drawSkeleton(a,l?"#9ee8ff":c.color),this.setStatusText(l?"● ✨ 冰霜手势稳定过渡中…":c.label),l){this.prevPalmX=a[9].x,this.prevPalmTime=e,this.stableFrames=0,this.onRotateVelocity?.(0);return}const h=a[9].x;let u=0;if(this.prevPalmX!==null&&this.prevPalmTime>0){const p=Math.max(.02,Math.min(.18,(e-this.prevPalmTime)/1e3)),g=h-this.prevPalmX;u=Math.abs(g)/p,Math.abs(g)>.0025&&Math.abs(g)<.2?this.onRotateVelocity?.(Math.max(-3.6,Math.min(3.6,-g/p*3.4))):this.onRotateVelocity?.(0)}this.prevPalmX=h,this.prevPalmTime=e;const d=u>.58;d?(this.stableFrames=0,this.stableGesture="move",this.snapPrimedAt=0):c.id===this.stableGesture?this.stableFrames++:(this.stableGesture=c.id,this.stableFrames=1),c.immediate&&!d?(this.lastTriggerTime=e,this.lastTriggeredGesture=c.id,this.stableGesture=c.id,this.stableFrames=3,this.onGesture?.(c.id)):!d&&c.id!=="move"&&this.stableFrames>=3&&(c.id!==this.lastTriggeredGesture||e-this.lastTriggerTime>1600)&&e-this.lastTriggerTime>950&&(this.lastTriggerTime=e,this.lastTriggeredGesture=c.id,this.onGesture?.(c.id))}else this.drawSkeleton(null),this.prevPalmX=null,this.prevPalmTime=0,this.stableFrames=0,this.onRotateVelocity?.(0),this.lowLightGain&&this.lastAvgLuma<52&&!this.fillLightOn?this.setStatusText(`光线较暗(${this.lastAvgLuma}) · 可点「补光」`):this.setStatusText("距镜头 30~50cm 伸展手掌")}loop(){if(!this.active)return;const t=performance.now();this.videoEl.readyState>=2&&this.videoEl.videoWidth>0&&this.workerReady&&this.worker&&!this.workerBusy&&t-this.lastSendAt>=32&&(this.workerBusy=!0,this.lastSendAt=t,createImageBitmap(this.videoEl).then(e=>{if(!this.active||!this.worker){e.close(),this.workerBusy=!1;return}this.worker.postMessage({type:"frame",bitmap:e,ts:t,w:this.procW,h:this.procH},[e])}).catch(()=>{this.workerBusy=!1})),this.rafId=requestAnimationFrame(()=>this.loop())}}const j_=document.getElementById("canvas-root"),uh=document.getElementById("stage-label"),dh=document.getElementById("fps-badge"),$_=document.getElementById("snap-meter"),fh=document.getElementById("snap-meter-bar"),lo=document.getElementById("snap-flash"),Mu=document.getElementById("btn-dual"),ph=document.getElementById("dual-label"),Z_=document.getElementById("btn-sleigh"),Su=document.getElementById("btn-photos"),mh=document.getElementById("photos-label"),bu=document.getElementById("btn-upload-photos"),wu=document.getElementById("photo-input"),kl=document.getElementById("drop-overlay"),Eu=document.getElementById("btn-frost"),gh=document.getElementById("frost-label"),Tu=document.getElementById("btn-snap"),vh=document.getElementById("snap-label"),Au=document.getElementById("btn-gesture"),K_=document.getElementById("gesture-btn-label"),_h=document.getElementById("btn-music"),J_=document.getElementById("music-label"),Cu=document.getElementById("btn-fullscreen"),xh=document.getElementById("fullscreen-label"),Q_=document.getElementById("btn-clean"),ga=document.getElementById("btn-exit-clean"),tx=document.getElementById("dual-dock"),ex=document.getElementById("projector-hud"),cl=document.getElementById("btn-proj-pyramid"),hl=document.getElementById("btn-proj-prism"),yh=document.getElementById("btn-proj-bright"),nx=document.getElementById("btn-proj-exit"),Ru=document.getElementById("proj-tip"),oa=document.getElementById("merry-title"),ul=document.getElementById("noel-code-panel"),Pu=document.getElementById("noel-code-lines"),Rs=document.getElementById("noel-blessing"),dl=document.getElementById("noel-blessing-to"),fl=document.getElementById("noel-blessing-body"),la=document.getElementById("dual-blessing"),Mh=document.getElementById("db-to"),co=document.getElementById("db-lines"),Sh=document.getElementById("db-from"),ix=document.getElementById("btn-edit-blessing"),sx=document.getElementById("btn-share-blessing"),ki=document.getElementById("blessing-modal"),rx=document.getElementById("bm-close"),xs=document.getElementById("bm-to-input"),ar=document.getElementById("bm-body-input"),or=document.getElementById("bm-from-input"),ax=document.getElementById("bm-reset"),ox=document.getElementById("bm-copy-link"),lx=document.getElementById("bm-save"),ho=document.getElementById("toast");let bh=null;function Zt(i,t=2800){ho.textContent=i,ho.classList.add("visible"),clearTimeout(bh),bh=setTimeout(()=>ho.classList.remove("visible"),t)}let wh=null;function Lu(){lo&&(lo.classList.add("pulse"),clearTimeout(wh),wh=setTimeout(()=>lo.classList.remove("pulse"),160))}const Eh=[{ln:1,start:.1,end:.75,raw:"// Christmas Eve"},{ln:2,start:.8,end:1.45,raw:"const tree = new Pine();"},{ln:3,start:1.5,end:1.55,raw:""},{ln:4,start:1.6,end:2.55,raw:"const light = gift.open();"},{ln:5,start:2.75,end:3.75,raw:"await light.spiral();"},{ln:6,start:5,end:6,raw:"const dust = light.scatter();"},{ln:7,start:6.9,end:7.9,raw:"await dust.gather();"},{ln:8,start:8.3,end:8.35,raw:""},{ln:9,start:8.5,end:9.6,raw:"tree.formFrom(dust);"},{ln:10,start:10.6,end:10.65,raw:""},{ln:11,start:10.9,end:12.1,raw:"await dust.trace(ribbon);"},{ln:12,start:12.9,end:14,raw:"tree.tip = heart(dust);"},{ln:13,start:14.5,end:15.6,raw:'write("Merry Christmas");'}];function cx(i){if(!i)return"&nbsp;";const t=i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return t.startsWith("//")?`<span class="n-com">${t}</span>`:t.replace(/(".*?"?)/g,'<span class="n-str">$1</span>').replace(/\b(const|new|await)\b/g,'<span class="n-kw">$1</span>').replace(/\b(Pine|open|spiral|scatter|gather|formFrom|trace|heart|write)\b/g,'<span class="n-fn">$1</span>')}let pl="";function hx(i){let t=-1,e="";const n=[];for(let s=0;s<Eh.length;s++){const r=Eh[s];if(i<r.start)break;const a=r.raw.length===0?1:Math.min(1,(i-r.start)/Math.max(.05,r.end-r.start)),o=Math.round(r.raw.length*a);n.push({ln:r.ln,slice:r.raw.slice(0,o)}),t=s,e+=`${r.ln}:${o}|`}e!==pl&&(pl=e,Pu.innerHTML=n.map((s,r)=>{const a=r===t?'<span class="noel-cursor"></span>':"";return`<div class="noel-line"><span class="noel-ln">${s.ln}</span><span class="noel-txt">${cx(s.slice)}${a}</span></div>`}).join(""))}const Hi=new URLSearchParams(window.location.search),ux=_t[Hi.get("theme")]?Hi.get("theme"):"frost",dx=["frost","dual","cube","projector"].includes(Hi.get("view"))?Hi.get("view"):"frost",At={view:dx,stageMode:"auto",theme:ux,projectorLayout:"pyramid4",projectorBrightness:1.25,clean:!1,frostBorder:!1};document.body.dataset.theme=At.theme;document.body.dataset.view=At.view;const Ct={act:"text",explodeCur:0,explodeTarget:0,treeExplodeCur:0,treeExplodeTarget:0,sleighStartedAt:0,splitOffset:5,textScale:1,treeScale:.92},an=new bf;function Du(i,t){const e=i/Math.max(1,t);return e<.68?52:e<.95?46:40}const sn=new hn(Du(window.innerWidth,window.innerHeight),window.innerWidth/window.innerHeight,.1,120);sn.position.set(0,3.65,14.4);const ce=new n_({antialias:!In,alpha:!0,powerPreference:"high-performance"}),fx=In?1.15:1.5;let zn=Math.min(window.devicePixelRatio||1,fx);ce.setPixelRatio(zn);ce.setSize(window.innerWidth,window.innerHeight);ce.toneMapping=Lh;ce.toneMappingExposure=1.08;ce.setClearColor(0,0);j_.appendChild(ce.domElement);an.add(new mp("#8fb3dc",.68));const Iu=new fu("#fff2d4",1.75);Iu.position.set(5,10,8);an.add(Iu);const Uu=new fu("#78c6ff",1.35);Uu.position.set(-7,6,-6);an.add(Uu);const Js=new fp("#bce2ff",2.4,14,1.8);Js.position.set(0,3.4,1.2);an.add(Js);const Xs=k_({isMobile:In});an.add(Xs.group);const vn=E_({isMobile:In});vn.setPixelRatio(zn);an.add(vn.root);const Hl=A_();an.add(Hl.group);const lr=R_({isMobile:In});lr.setPixelRatio(zn);an.add(lr.group);const cr=z_({isMobile:In});cr.setPixelRatio(zn);an.add(cr.group);const fe=N_({camera:sn,onPreviewChange:(i,t,e,n)=>{i>=0&&Zt(n?`✌️ 照片顺序播放 (${i+1}/${t})：${e} · 握拳收拢 / 捏合手动切图`:`预览照片 ${i+1}/${t}：${e}（点击空白或张掌收回）`,2400)}});an.add(fe.group);const gi=G_({isMobile:In});gi.setPixelRatio(zn);gi.setAspect(window.innerWidth/Math.max(1,window.innerHeight));an.add(gi.group);const Xe=new s_(sn,ce.domElement);Xe.enableDamping=!0;Xe.dampingFactor=.06;Xe.enablePan=!1;Xe.minDistance=4.6;Xe.maxDistance=24;Xe.maxPolarAngle=Math.PI*.56;Xe.minPolarAngle=Math.PI*.12;Xe.target.set(0,2.95,0);Xe.update();const tn=new hn(36,1,.1,80),Gi=document.createElement("div");Gi.style.cssText="position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);border:1px dashed rgba(130,195,255,0.42);pointer-events:none;z-index:8;display:none;border-radius:4px;";document.body.appendChild(Gi);let Rn=null;function ml(i,t){Rn={pos:new C(...i),target:new C(...t),t:0}}Xe.addEventListener("start",()=>{Rn=null});function Fu(){const i=window.innerWidth/Math.max(1,window.innerHeight),t=i<1.1?19.2:16.4,n=2*t*Math.tan(Wh.degToRad(sn.fov*.5))*i;return Ct.splitOffset=Math.max(2.6,Math.min(6.2,n*.25)),Ct.textScale=Math.max(.56,Math.min(1.06,Ct.splitOffset*1.48/6.4)),Ct.treeScale=Math.max(.62,Math.min(.95,Ct.splitOffset/4.8)),t}const Qs={active:!1,startedAt:0};function Gl(){Qs.active=!0,Qs.startedAt=performance.now(),At.view==="projector"&&Gn("frost"),Zt("圣诞老人与双驯鹿正在划过星空！")}const Fi={to:"TO: 亲爱的你",body:`世上本没有圣诞老人，
所有的礼物与惊喜，
都来自于爱你的人。
愿这个冬天，星雪与好运常伴，
祝你眉目舒展，顺问冬安。`,from:"— Merry Christmas · 愿岁岁常欢愉"},Pe={...Fi};let Vl=!1;try{const i=localStorage.getItem("holo_dual_to"),t=localStorage.getItem("holo_dual_body"),e=localStorage.getItem("holo_dual_from");i&&(Pe.to=i),t&&(Pe.body=t),e&&(Pe.from=e)}catch{}const uo=Hi.get("to"),fo=Hi.get("msg"),po=Hi.get("from");(uo||fo||po)&&(Vl=!0,uo&&(Pe.to=uo.slice(0,32)),fo&&(Pe.body=fo.slice(0,240)),po&&(Pe.from=po.slice(0,40)));function Nu(){Mh&&(Mh.textContent=Pe.to),Sh&&(Sh.textContent=Pe.from),co&&(co.textContent="",Pe.body.split(/\r?\n/).map(t=>t.trim()).filter(Boolean).slice(0,7).forEach((t,e)=>{const n=document.createElement("div");n.className="db-line",n.style.setProperty("--i",String(e)),n.textContent=t,co.appendChild(n)}))}function Qn(i){if(!la)return;const t=!!(i&&At.view==="dual");la.classList.toggle("hidden",At.view!=="dual"),la.classList.toggle("revealed",t)}function px(){const i=`${window.location.origin}${window.location.pathname}`,t=new URLSearchParams;return t.set("view","dual"),t.set("theme",At.theme),t.set("to",Pe.to),t.set("msg",Pe.body),t.set("from",Pe.from),`${i}?${t.toString()}`}async function Ou(){const i=px();try{await navigator.clipboard.writeText(i),Zt("✦ 专属冬日祝福链接已复制！发给 TA 打开即可在成树后看到你的专属信件",3800)}catch{window.prompt("复制下面这个专属冬日祝福链接发给朋友：",i)}}function Bu(){ki&&(xs&&(xs.value=Pe.to),ar&&(ar.value=Pe.body),or&&(or.value=Pe.from),ki.classList.remove("hidden"),xs?.focus())}function dr(){ki?.classList.add("hidden")}function zu(){Pe.to=(xs?.value||"").trim()||Fi.to,Pe.body=(ar?.value||"").trim()||Fi.body,Pe.from=(or?.value||"").trim()||Fi.from;try{localStorage.setItem("holo_dual_to",Pe.to),localStorage.setItem("holo_dual_body",Pe.body),localStorage.setItem("holo_dual_from",Pe.from)}catch{}Nu()}Nu();ix?.addEventListener("click",Bu);sx?.addEventListener("click",Ou);la?.addEventListener("dblclick",i=>{i.target.closest("button")||Bu()});rx?.addEventListener("click",dr);ki?.addEventListener("click",i=>{i.target===ki&&dr()});ax?.addEventListener("click",()=>{xs&&(xs.value=Fi.to),ar&&(ar.value=Fi.body),or&&(or.value=Fi.from)});lx?.addEventListener("click",()=>{zu(),dr(),Zt("专属冬日祝福信已保存生效 ✨")});ox?.addEventListener("click",async()=>{zu(),dr(),await Ou()});function Ds(){const i=Ct.act==="tree"?"sleigh":Ct.act;document.querySelectorAll("button[data-dual-act]").forEach(t=>{t.classList.toggle("active",t.dataset.dualAct===i)})}function Dn(i,{silent:t=!1}={}){Ct.act=i,Ds(),i==="text"?(Ct.explodeTarget=0,Ct.treeExplodeTarget=0,fe.setVisible(!1),Fn(),document.body.classList.remove("dual-right-lit"),Qn(!1),t||Zt("第 1 幕：左半屏星尘序幕 · 张开手掌炸裂星海，或直接打响指召雪橇！",3200)):i==="galaxy"?(Ct.explodeTarget=1,Ct.treeExplodeTarget=0,fe.setVisible(!1),Fn(),document.body.classList.remove("dual-right-lit"),Qn(!1),t||Zt("第 2 幕：星海炸裂 · 现在对着屏幕打个响指（啪！）召唤圣诞老人跨缝成树！",3400)):i==="sleigh"?(Ct.explodeTarget=1,Ct.treeExplodeTarget=0,Ct.treeExplodeCur=0,Ct.sleighStartedAt=performance.now(),fe.setVisible(!1),Fn(),document.body.classList.remove("dual-right-lit"),Qn(!1),t||Zt("第 3 幕：圣诞老人双驯鹿雪橇起飞 → 跨缝星河瀑布凝聚圣诞树！",3600)):i==="tree"?(Ct.explodeTarget=1,Ct.treeExplodeTarget=0,fe.setVisible(!1),Fn(),document.body.classList.add("dual-right-lit"),Qn(!0),t||Zt("全息圣树与冬日祝福已浮现 · 张掌可将圣树炸成星渊，比 V 顺序播照片",3e3)):i==="photos"&&(Ct.explodeTarget=1,Ct.treeExplodeTarget=0,fe.setVisible(!0),Fn(),document.body.classList.add("dual-right-lit"),Qn(!0),t||Zt("第 4 幕：3D 记忆照片星环绽放 · 张掌可炸裂圣树成星海，握拳聚回定树",3200))}function mx(){Ct.act==="text"?Dn("galaxy"):Ct.act==="galaxy"?Dn("sleigh"):Ct.act==="sleigh"||Ct.act==="tree"?Dn("photos"):Dn("text")}function ku(i="mic"){Lu();const t=i==="mic"?"麦克风响指":"视觉响指";if(At.view==="dual"){Dn("sleigh",{silent:!0}),Zt(`🫰 啪！（${t}）召唤麋鹿雪橇跨缝飞驰，星河凝聚圣诞树！`,3400);return}Gl(),Zt(`🫰 啪！（${t}）召唤发光圣诞老人与双驯鹿飞跃星空！`,3e3)}function gx(){if(At.view==="projector"&&Gn("frost",{silent:!0}),fe.isVisible()&&fe.isAutoPlaying()){fe.clearFocus(),Zt("✌️ 已暂停照片顺序播放，回到 3D 环绕观赏（再比 V 字继续播放）",2600);return}At.view==="dual"&&(Ct.act="photos",Ct.explodeTarget=1,document.body.classList.add("dual-right-lit"),Qn(!0),Ds()),fe.startAutoPlay(),Fn()}const ys=24,vx=20;let ca=6.8,Hu=performance.now();function Xt(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function _x(i){const t=Xt(1.6,2.35,i),e=Xt(1.65,2.15,i)*(1-Xt(2.3,3.2,i)),n=Xt(2,5,i),s=i>=1.9&&i<=5.4,r=Xt(1.9,2.35,i)*(1-Xt(4.85,5.35,i)),a=Xt(4.95,5.8,i),o=Xt(6.9,9.2,i),l=a*(1-o),c=Xt(4.9,5.5,i),h=i<8.4?1:Xt(8.4,10.8,i),u=i<10.8?0:Xt(10.8,12.9,i),d=i<12.8?0:Xt(12.8,14.4,i),p=i>=14.5;let g="noel.js · 准备开启礼盒";return i>=14.5?g='noel.js · write("Merry Christmas")':i>=12.8?g="noel.js · tree.tip = heart(dust)":i>=10.8?g="noel.js · dust.trace(ribbon)":i>=8.4?g="noel.js · tree.formFrom(dust)":i>=6.9?g="noel.js · dust.gather()":i>=4.9?g="noel.js · light.scatter()":i>=2.6?g="noel.js · light.spiral()":i>=1.6&&(g="noel.js · gift.open()"),{label:g,build:i<8.4?1:h,ringMix:0,sphereMix:0,scatterMix:l,particleOpacity:c,ribbonDraw:u,starY:6.73,starOpacity:0,starTailOpacity:0,heartReveal:d,heroGiftVisible:!0,heroGiftOpen:t,heroGiftFlare:e,orbVisible:s,orbProgress:n,orbOpacity:r,shockProgress:Xt(4.95,6.4,i),showBlessing:p}}function xx(i){const t=At.theme==="rose",e=t?1:0,n=t?0:1,s={scatterMix:0,particleOpacity:1,heroGiftVisible:!1,heroGiftOpen:0,heroGiftFlare:0,orbVisible:!1,orbProgress:0,orbOpacity:0,showBlessing:!1};if(At.stageMode==="tree")return{...s,label:t?"粉金星尘树 · 自由观赏":"霜白圣诞树 · 自由观赏",build:1,ringMix:0,sphereMix:0,ribbonDraw:1,starY:6.73,starOpacity:n,starTailOpacity:0,heartReveal:e,shockProgress:0};if(At.stageMode==="sphere")return{...s,label:"全息粒子球 · 悬空星渊",build:1,ringMix:0,sphereMix:1,ribbonDraw:0,starY:6.73,starOpacity:0,starTailOpacity:0,heartReveal:0,shockProgress:0};const r=(i%ys+ys)%ys;if(r<2.4){const o=Xt(0,2.3,r);return{...s,label:"星落启幕 · 自动循环",build:0,ringMix:1,sphereMix:0,ribbonDraw:0,starY:8.5-o*8.15,starOpacity:1,starTailOpacity:Math.sin(o*Math.PI)*.96,heartReveal:0,shockProgress:0}}if(r<6.4){const o=Xt(2.4,6.1,r);return{...s,label:"流光缠树 · 自动循环",build:o,ringMix:1-Xt(2.4,3.5,r),sphereMix:0,ribbonDraw:o,starY:.35+o*6.38,starOpacity:t?1-Xt(5.4,6.3,r):1,starTailOpacity:(1-o)*.55,heartReveal:t?Xt(5.2,6.3,r):0,shockProgress:Xt(2.4,3.9,r)}}if(r<15.6)return{...s,label:t?"粉金星尘树 · 自动循环":"霜白圣诞树 · 自动循环",build:1,ringMix:0,sphereMix:0,ribbonDraw:1,starY:6.73,starOpacity:n,starTailOpacity:0,heartReveal:e,shockProgress:0};if(r<17.4){const o=Xt(15.6,17.4,r);return{...s,label:"星渊绽放 · 自动循环",build:1,ringMix:0,sphereMix:o,ribbonDraw:1-o,starY:6.73,starOpacity:n*(1-o),starTailOpacity:0,heartReveal:e*(1-o),shockProgress:0}}if(r<22)return{...s,label:"全息粒子球 · 自动循环",build:1,ringMix:0,sphereMix:1,ribbonDraw:0,starY:6.73,starOpacity:0,starTailOpacity:0,heartReveal:0,shockProgress:0};const a=Xt(22,24,r);return{...s,label:"星尘归环 · 自动循环",build:1-a,ringMix:a,sphereMix:1-a,ribbonDraw:0,starY:8.5,starOpacity:0,starTailOpacity:0,heartReveal:0,shockProgress:0}}const Ue=new C().copy(_t[At.theme].weights),Gu=new C().copy(_t[At.theme].weights);let $r="";function Gn(i,{silent:t=!1}={}){At.view=i,document.body.dataset.view=i,document.querySelectorAll("button[data-view]").forEach(r=>{r.classList.toggle("active",r.dataset.view===i)});const e=i==="dual",n=i==="cube",s=i==="projector";if(Mu?.classList.toggle("active",e),ph&&(ph.textContent=e?"退出双面":"双面屏"),tx?.classList.toggle("hidden",!e),Hl.group.visible=n,ex.classList.toggle("hidden",!s),Gi.style.display=s&&At.projectorLayout==="pyramid4"?"block":"none",Xe.enabled=!s&&!e,e){ul.classList.add("hidden"),Rs.classList.add("hidden"),ce.setClearColor(0,0),ce.domElement.style.transform="";const r=Fu();Rn=null,sn.position.set(0,3.25,r),Xe.target.set(0,3.05,0),sn.lookAt(0,3.05,0),Dn("text",{silent:!0}),t||Zt(Vl?`收到一份专属圣诞祝福（${Pe.to}）· 按空格或打响指解锁全息树与冬日信件 ✨`:"已进入无框双面分屏剧场：张掌炸星海 → 打响指（啪！）雪橇跨缝成树并浮现冬日祝福！",4400)}else if(document.body.classList.remove("dual-right-lit"),Qn(!1),vn.hologramGroup.position.set(0,0,0),vn.hologramGroup.scale.setScalar(1),At.stageMode==="noel"&&!s&&(ul.classList.remove("hidden"),Rs.classList.remove("hidden")),s)ce.setClearColor(0,1),document.body.classList.remove("clean-mode"),ga.classList.add("hidden"),ce.domElement.style.transform=At.projectorLayout==="prism45"?"scaleX(-1)":"",Vu(),t||Zt(At.projectorLayout==="pyramid4"?"已开启四面全息金字塔模式：调高亮度并放上透明四棱锥":"已开启 45° 分光棱镜镜像模式：放上玻璃分光魔方即可观看");else if(ce.setClearColor(0,0),ce.domElement.style.transform="",n){const r=window.innerWidth<768?20.5:16.8;ml([r*.42,4.9,r*.92],[0,3.35,0]),t||Zt("已切换 3D 全息玻璃魔方：支持 360° 拖动查看 45° 分光折射")}else{const r=window.innerWidth<768?14.8:14.4;ml([0,window.innerWidth<768?3.25:3.65,r],[0,window.innerWidth<768?2.55:2.95,0])}}function va(i,t=!1){At.theme=i;const e=_t[i]||_t.frost;Gu.copy(e.weights),document.body.dataset.theme=i,document.querySelectorAll("button[data-theme]").forEach(n=>{n.classList.toggle("active",n.dataset.theme===i)}),t||Zt(`已切换「${e.label}」配色`)}function gl(i,{autoRoseForNoel:t=!0}={}){At.view==="dual"&&Gn("frost",{silent:!0}),At.stageMode=i,document.body.dataset.stage=i,document.querySelectorAll("button[data-stage]").forEach(n=>{n.classList.toggle("active",n.dataset.stage===i)});const e=i==="noel";if(ul.classList.toggle("hidden",!e),Rs.classList.toggle("hidden",!e),Rs.classList.remove("revealed"),e){if(At.view==="projector"&&Gn("frost",{silent:!0}),Hu=performance.now(),pl="",Pu.innerHTML="",t&&At.theme==="frost"&&va("rose",!0),At.view==="frost"){const n=window.innerWidth<768?15.2:14.8;ml([0,window.innerWidth<768?3.1:3.55,n],[0,window.innerWidth<768?2.45:3.05,0])}Zt("正在运行 noel.js 代码剧场：双击祝福语可自定义内容")}else i==="auto"&&(ca=0)}function Vu(){const i=Math.min(window.innerWidth,window.innerHeight),t=Math.round(i*.16);Gi.style.width=`${t}px`,Gi.style.height=`${t}px`}document.querySelectorAll("button[data-view]").forEach(i=>i.addEventListener("click",()=>Gn(i.dataset.view)));document.querySelectorAll("button[data-stage]").forEach(i=>i.addEventListener("click",()=>gl(i.dataset.stage)));document.querySelectorAll("button[data-theme]").forEach(i=>i.addEventListener("click",()=>va(i.dataset.theme)));document.querySelectorAll("button[data-dual-act]").forEach(i=>i.addEventListener("click",()=>Dn(i.dataset.dualAct)));Mu?.addEventListener("click",()=>{Gn(At.view==="dual"?"frost":"dual")});Z_?.addEventListener("click",()=>{At.view==="dual"?Dn("sleigh"):Gl()});Cu?.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Zt("可按键盘 F11 进入全屏无边框沉浸展示")}});document.addEventListener("fullscreenchange",()=>{const i=!!document.fullscreenElement;Cu?.classList.toggle("active",i),xh&&(xh.textContent=i?"退出全屏":"全屏")});function Fn(){const i=fe.isVisible();Su?.classList.toggle("active",i),bu?.classList.toggle("hidden",!i),mh&&(mh.textContent=i?"照片开":"照片")}Su?.addEventListener("click",()=>{if(At.view==="dual"){Dn(fe.isVisible()?"tree":"photos");return}const i=fe.toggleVisible();Fn(),Zt(i?"已开启 3D 环绕照片墙：点击任意照片居中放大，或点「+ 导入」/ 拖入本地照片":"已隐藏 3D 环绕照片墙")});bu?.addEventListener("click",()=>wu?.click());wu?.addEventListener("change",async i=>{const t=i.target.files;if(!t?.length)return;const e=await fe.importFiles(t,!0);i.target.value="",At.view==="dual"&&(Ct.act="photos",document.body.classList.add("dual-right-lit"),Ds()),Fn(),e>0&&Zt(`已将 ${e} 张照片挂入 3D 环绕星环（仅保存在本机浏览器）`)});let tr=0;window.addEventListener("dragenter",i=>{i.preventDefault(),tr++,kl?.classList.remove("hidden")});window.addEventListener("dragover",i=>{i.preventDefault()});window.addEventListener("dragleave",()=>{tr=Math.max(0,tr-1),tr===0&&kl?.classList.add("hidden")});window.addEventListener("drop",async i=>{i.preventDefault(),tr=0,kl?.classList.add("hidden");const t=i.dataTransfer?.files;if(!t?.length)return;const e=await fe.importFiles(t,!0);At.view==="dual"&&(Ct.act="photos",document.body.classList.add("dual-right-lit"),Ds()),Fn(),e>0&&Zt(`已拖入 ${e} 张照片进入 3D 环绕星环！`)});let qs=null,Wl=!1,vl=0;ce.domElement.addEventListener("pointerdown",i=>{qs={x:i.clientX,y:i.clientY},vl=i.clientX,Wl=At.view==="dual"});ce.domElement.addEventListener("pointermove",i=>{if(!Wl)return;const t=i.clientX-vl;vl=i.clientX,vn.hologramGroup.rotation.y+=t*.008});ce.domElement.addEventListener("pointerup",i=>{if(Wl=!1,!qs)return;const t=Math.hypot(i.clientX-qs.x,i.clientY-qs.y);qs=null,t<8&&fe.isVisible()&&At.view!=="projector"&&fe.pickAtClientPoint(i.clientX,i.clientY,ce.domElement)});function yx(){Eu?.classList.toggle("active",At.frostBorder),gh&&(gh.textContent=At.frostBorder?"冰霜开":"冰霜")}function _a(i,{source:t="btn",silent:e=!1}={}){const n=!!i,s=At.frostBorder;At.frostBorder=n,yx(),n?(gi.triggerBurst(),Lu(),e||(t==="hands"?Zt(s?"🙌 双手打开 · 边缘冰霜流光与升腾寒雾再次凝结！（双手握拳可融冰）":"🙌 双手打开 · 全屏边缘已镶嵌冰晶、溜边流光与升腾寒雾！（双手握拳可融冰）",3600):Zt("❄️ 全屏边缘冰霜雾气溜边已开启 · 开启摄像头「双手打开」也能隔空召唤！",3400))):!e&&s&&Zt(t==="hands"?"✊✊ 双手握拳 · 屏幕边缘冰霜与寒雾已融化退散":"已融化退散边缘冰霜雾气")}Eu?.addEventListener("click",()=>{At.view==="projector"&&Gn("frost",{silent:!0}),_a(!At.frostBorder,{source:"btn"})});window.addEventListener("keydown",i=>{const t=ki&&!ki.classList.contains("hidden");i.key==="Escape"?t?dr():fe.clearFocus():i.code==="KeyF"&&!i.repeat&&!i.ctrlKey&&!i.metaKey&&!i.altKey&&!t&&!["BUTTON","INPUT","TEXTAREA"].includes(document.activeElement?.tagName)?At.view!=="projector"&&_a(!At.frostBorder,{source:"key"}):i.code==="Space"&&!i.repeat&&!t&&!["BUTTON","INPUT","TEXTAREA"].includes(document.activeElement?.tagName)&&(i.preventDefault(),At.view==="dual"?mx():Gl())});cl.addEventListener("click",()=>{At.projectorLayout="pyramid4",cl.classList.add("active"),hl.classList.remove("active"),Gi.style.display="block",ce.domElement.style.transform="",Ru.textContent="请将手机亮度调至最高，把透明四棱锥尖端朝下对准屏幕正中央虚线框放置，关灯即可看到悬浮 3D 全息圣诞树"});hl.addEventListener("click",()=>{At.projectorLayout="prism45",hl.classList.add("active"),cl.classList.remove("active"),Gi.style.display="none",ce.domElement.style.transform="scaleX(-1)",Ru.textContent="已自动左右镜像翻转：将 45° 半透半反分光玻璃魔方直接放在屏幕画面上方，关灯即可观看悬空全息像"});yh.addEventListener("click",()=>{At.projectorBrightness=At.projectorBrightness>=1.65?1:Number((At.projectorBrightness+.25).toFixed(2)),yh.textContent=`亮度 ${Math.round(At.projectorBrightness*100)}%`});nx.addEventListener("click",()=>Gn("frost"));Q_.addEventListener("click",()=>{At.clean=!0,document.body.classList.add("clean-mode"),ga.classList.remove("hidden")});ga.addEventListener("click",()=>{At.clean=!1,document.body.classList.remove("clean-mode"),ga.classList.add("hidden")});const Mx=new V_;_h.addEventListener("click",async()=>{const i=await Mx.toggle();_h.classList.toggle("active",i),J_.textContent=i?"暂停":"音乐",Zt(i?"已开启空灵八音盒《平安夜》变奏":"已暂停音乐")});const Zr=new W_({onSnap:()=>ku("mic"),onLevel:i=>{fh&&(fh.style.width=`${Math.max(14,Math.min(100,Math.round(i*100)))}%`)},onStateChange:i=>{Tu?.classList.toggle("active",i),vh&&(vh.textContent=i?"响指开":"响指"),$_?.classList.toggle("hidden",!i)}});Tu?.addEventListener("click",async()=>{if(Zr.active||Zr.starting){Zr.stop(),Zt("已关闭麦克风响指监听");return}try{await Zr.start()&&Zt("🫰 响指监听已开启！对着屏幕清脆打一个响指（啪！）立刻召唤圣诞老人跨缝成树！",3800)}catch(i){Zt(i.message||"麦克风响指监听启动失败",4200)}});let Wu=0,us=0;const Ii=new Y_({videoEl:document.getElementById("gesture-video"),canvasEl:document.getElementById("gesture-canvas"),statusEl:document.getElementById("gesture-status"),legendEl:document.getElementById("gesture-legend"),pipEl:document.getElementById("gesture-pip"),waitHintEl:document.getElementById("gesture-wait-hint"),fillLightEl:document.getElementById("gesture-fill-light"),fillBtnEl:document.getElementById("gesture-fill-btn"),switchBtnEl:document.getElementById("gesture-switch-btn"),onGesture:i=>{if(i==="two_hands_open"){At.view==="projector"&&Gn("frost",{silent:!0}),_a(!0,{source:"hands"});return}if(i==="two_hands_fist"){At.frostBorder&&_a(!1,{source:"hands"});return}if(i==="snap"){ku("vision");return}if(i==="peace"){gx();return}if(At.view==="dual"){if(i==="palm")Ct.act==="text"?(Dn("galaxy",{silent:!0}),Zt("✋ 手势「张掌」· 粒子文字炸裂成漫天星海！打响指召麋鹿雪橇",3200)):(Ct.act==="tree"||Ct.act==="photos"||Ct.act==="sleigh"&&performance.now()-Ct.sleighStartedAt>4e3)&&(Ct.act==="sleigh"&&(Ct.act="tree",document.body.classList.add("dual-right-lit"),Qn(!0),Ds()),Ct.treeExplodeTarget=1,fe.isVisible()&&fe.clearFocus(),Zt("✋ 手势「张掌」· 圣诞树瞬间炸裂成漫天星海！（握拳重新聚回圣树）",2800));else if(i==="fist")(Ct.act==="tree"||Ct.act==="photos"||Ct.treeExplodeTarget>.5)&&(Ct.treeExplodeTarget=0,fe.isVisible()?(Dn("tree",{silent:!0}),Zt("✊ 手势「握拳」· 收拢照片，星海重新聚回全息圣树",2400)):Zt("✊ 手势「握拳」· 漫天星海重新聚拢成全息圣树！",2400));else if(i==="pinch")if(fe.isVisible())fe.cycleFocus();else{const t=["frost","rose","holo"];va(t[(t.indexOf(At.theme)+1)%t.length])}return}if(i==="palm")fe.isVisible()&&fe.clearFocus(),gl("sphere"),Zt("✋ 手势「张掌」· 圣诞树炸裂绽放成 3D 全息星渊！（握拳聚回）");else if(i==="fist")fe.isVisible()&&(fe.setVisible(!1),Fn()),gl("tree"),Zt("✊ 手势「握拳」· 漫天星尘聚拢回圣诞树");else if(i==="pinch")if(fe.isVisible())fe.cycleFocus();else{const t=["frost","rose","holo"];va(t[(t.indexOf(At.theme)+1)%t.length])}},onRotateVelocity:i=>{Wu=i},onStateChange:i=>{Au.classList.toggle("active",i),K_.textContent=i?"关手势":"手势"}});Au.addEventListener("click",async()=>{if(Ii.active||Ii.starting){Ii.stop(),Zt("已关闭摄像头手势");return}try{await Ii.start()&&Zt("手势已就绪：🙌双手打开结冰霜雾边 · 🫰响指开雪橇 · ✋张掌炸树 · ✌️比V播照片",4400)}catch(i){Zt(i.message||"摄像头手势启动失败",4200)}});document.getElementById("gesture-stop-btn")?.addEventListener("click",()=>{Ii.stop(),Zt("已关闭摄像头手势")});document.getElementById("gesture-fill-btn")?.addEventListener("click",()=>{const i=Ii.toggleFillLight();Zt(i?"已开启屏幕柔光补光":"已关闭补光")});document.getElementById("gesture-switch-btn")?.addEventListener("click",async()=>{try{const i=await Ii.switchCamera();i&&Zt(`已切换镜头：${i}`)}catch{Zt("切换摄像头失败")}});try{const i=localStorage.getItem("holo_frost_greeting");i&&(oa.textContent=i);const t=localStorage.getItem("holo_noel_to");t&&(dl.textContent=t);const e=localStorage.getItem("holo_noel_body");e&&(fl.textContent=e)}catch{}oa.addEventListener("dblclick",()=>{const i=window.prompt("自定义底部祝福语（留空恢复 Merry Christmas）：",oa.textContent||"Merry Christmas");if(i===null)return;const t=i.trim()||"Merry Christmas";oa.textContent=t;try{localStorage.setItem("holo_frost_greeting",t)}catch{}});Rs.addEventListener("dblclick",()=>{const i=window.prompt("自定义收件人称呼（例如 TO: 亲爱的你）：",dl.textContent||"TO: 亲爱的你");if(i!==null){const e=i.trim()||"TO: 亲爱的你";dl.textContent=e;try{localStorage.setItem("holo_noel_to",e)}catch{}}const t=window.prompt("自定义冬日寄语（用 / 分隔换行）：",(fl.textContent||"").replace(/\n/g," / "));if(t!==null){const e=t.trim().replace(/\s*\/\s*/g,`
`)||`圣诞快乐！
但愿这个冬天，爱与好运同在，
在无法预料的未来里，
我们平安就好。
祝眉目舒展，顺问冬安。`;fl.textContent=e;try{localStorage.setItem("holo_noel_body",e)}catch{}}});function _l(i){zn=i,ce.setPixelRatio(i),ce.setSize(window.innerWidth,window.innerHeight),vn.setPixelRatio(i),lr.setPixelRatio(i),cr.setPixelRatio(i),gi.setPixelRatio(i)}function Sx(){const i=window.innerWidth,t=window.innerHeight;sn.fov=Du(i,t),sn.aspect=i/Math.max(1,t),sn.updateProjectionMatrix(),gi.setAspect(i/Math.max(1,t));const e=Math.min(window.devicePixelRatio||1,In?1.15:1.5);if(_l(e),Vu(),At.view==="dual"){const n=Fu();sn.position.set(0,3.25,n),Xe.target.set(0,3.05,0),sn.lookAt(0,3.05,0)}}window.addEventListener("resize",Sx);function bx(){const i=window.innerWidth,t=window.innerHeight;if(ce.setScissorTest(!1),ce.clear(),ce.setScissorTest(!0),At.projectorLayout==="prism45"){const e=Math.min(i,t)*.86,n=Math.round((i-e)*.5),s=Math.round((t-e)*.5);ce.setViewport(n,s,e,e),ce.setScissor(n,s,e,e),tn.aspect=1,tn.fov=38,tn.position.set(0,3.3,12.2),tn.up.set(0,1,0),tn.lookAt(0,3.3,0),tn.updateProjectionMatrix(),ce.render(an,tn)}else{const e=Math.min(i,t),n=i*.5,s=t*.5,r=e*.08,a=Math.floor(e*.39),o=12.2,l=[{vx:n-a*.5,vy:s-r-a,angle:0,roll:0},{vx:n-a*.5,vy:s+r,angle:Math.PI,roll:Math.PI},{vx:n-r-a,vy:s-a*.5,angle:Math.PI*.5,roll:Math.PI*.5},{vx:n+r,vy:s-a*.5,angle:-Math.PI*.5,roll:-Math.PI*.5}];tn.aspect=1,tn.fov=39,tn.updateProjectionMatrix();for(const c of l){const h=Math.round(c.vx),u=Math.round(c.vy);ce.setViewport(h,u,a,a),ce.setScissor(h,u,a,a),tn.up.set(0,1,0),tn.position.set(Math.sin(c.angle)*o,3.35,Math.cos(c.angle)*o),tn.lookAt(0,3.35,0),c.roll!==0&&tn.rotateZ(c.roll),ce.render(an,tn)}}ce.setScissorTest(!1),ce.setViewport(0,0,i,t)}function wx(i){const t=At.theme==="rose";Ct.explodeCur+=(Ct.explodeTarget-Ct.explodeCur)*Math.min(1,i*3.4),Ct.treeExplodeCur+=(Ct.treeExplodeTarget-Ct.treeExplodeCur)*Math.min(1,i*3.8);const e=Ct.splitOffset;let n="双面剧场 · 序幕星尘",s=0,r=1,a=0,o=0,l=0,c=!1,h=-e,u=3.6,d=1.4,p=.14,g=0,v=1,m=0,f=0,w=0,b=0,M=0,D=6.73,P=0,A=0,L=0,S=0;if(Ct.act==="text")n="双面剧场 · ① 粒子字序幕（张掌炸星海）";else if(Ct.act==="galaxy")n="双面剧场 · ② 星海炸裂（打响指召雪橇！）";else if(Ct.act==="sleigh"){const _=(performance.now()-Ct.sleighStartedAt)/1e3;s=Xt(0,.75,_),r=1-Xt(.45,1.05,_)*.78;const R=Math.max(0,Math.min(1,(_-.15)/2.65));c=_>=.12&&_<=3.05,h=-e*1.82+R*(e*1.82-.35),u=2.85+R*1.55+Math.sin(R*Math.PI)*.45,d=1.45,p=.18-R*.1,v=Xt(.12,.55,_),g=Xt(2.25,2.95,_),a=Xt(2.05,4.35,_)*1.18,o=Xt(3.95,5.55,_)*1.12,l=Xt(3.05,3.55,_)*(1-Xt(4.2,5.3,_)),P=Xt(3.15,4.65,_),f=Xt(3,3.6,_),m=Xt(3.25,5.75,_),w=Xt(3.55,5.85,_),D=.38+m*6.35,b=t?Xt(3.2,3.8,_)*(1-Xt(5.1,5.8,_)):Xt(3.2,4.1,_),M=t?Xt(5,5.9,_):0,_>=3.25&&document.body.classList.add("dual-right-lit"),_>=5.25&&Qn(!0),S=Xt(4.2,5.85,_),_<2.2?n="双面剧场 · ③ 圣诞老人双驯鹿飞驰而来":_<3.6?n="双面剧场 · ③ 星河瀑布跨缝倾泻":_<5.25?n="双面剧场 · ③ 星尘旋涡凝聚全息圣树":n="双面剧场 · ③ 圣树成景 · 冬日祝福浮现",_>=6&&(Ct.act="tree",Ds())}else if(Ct.act==="tree"||Ct.act==="photos"){const _=Ct.treeExplodeCur;r=.24,m=1,f=1,S=1,A=_,L=Math.sin(_*Math.PI)*.48+_*.18,w=Math.max(0,1-_*1.35),b=(t?0:1)*Math.max(0,1-_*1.4),M=(t?1:0)*Math.max(0,1-_*1.4),_>.06&&_<.92&&Ct.treeExplodeTarget>.5&&(P=_),n=_>.35?"双面剧场 · ✋ 圣树已炸裂成星海（握拳聚回）":Ct.act==="photos"?fe.isAutoPlaying()?"双面剧场 · ✌️ 记忆照片顺序播放中":"双面剧场 · ④ 3D 记忆照片星环绽放":"双面剧场 · ③ 全息圣树已凝聚（张掌炸树 / 比V播图）"}return{label:n,split:{textExplode:Ct.explodeCur,textCondense:s,textOpacity:r,waterfallHead:a,waterfallTail:o,impactIntensity:l},sleigh:{visible:c,x:h,y:u,z:d,rotY:0,rotZ:p,scale:Math.max(.64,Math.min(.96,e/5.4)),opacity:v,dissolve:g},tree:{build:m,particleOpacity:f,ribbonDraw:w,starY:D,starOpacity:b,heartReveal:M,shockProgress:P,sphereMix:A,scatterMix:L},mountainReveal:S}}function Ex(){if(!Qs.active)return{visible:!1,treeIgniteWave:null,shock:0};const i=(performance.now()-Qs.startedAt)/1e3;if(i>6.5)return Qs.active=!1,{visible:!1,treeIgniteWave:null,shock:0};const t=Math.min(1,i/4.2),e=-10.5+t*14.2,n=4.65-t*1.1+Math.sin(t*Math.PI*1.5)*.7,s=3.4-Math.sin(t*Math.PI)*1.6,r=Xt(3.1,4.2,i),a=i>=2.6?Xt(2.6,5.6,i):null,o=Xt(3.1,4.6,i);return{visible:i<=4.3,x:e,y:n,z:s,rotY:-.18*t,rotZ:Math.cos(t*Math.PI*1.5)*.1,scale:In?.76:.92,opacity:1,dissolve:r,treeIgniteWave:a,shock:o}}const Tx=new vp;let gn=0,Kr=0,Jr=0,Qr=0,mo=0,Th=!1;const Ah=new ht;function Ch(i){i!==Th&&(Th=i,document.body.classList.toggle("mountains-lit",i))}function Xu(){requestAnimationFrame(Xu);const i=Tx.getDelta(),t=Math.min(i,.05);if(gn+=t,ca+=t,Qr+=i,mo++,Qr>=.45&&(dh&&(dh.textContent=`${Math.round(mo/Qr)} FPS`),Qr=0,mo=0),Kr+=i,Jr++,Jr>=45&&Kr>.4){const d=Jr/Kr,p=In?.85:1,g=Math.min(window.devicePixelRatio||1,In?1.15:1.5);d<48&&zn>p+.04?_l(Math.max(p,Number((zn-.1).toFixed(2)))):d>57&&zn<g-.04&&_l(Math.min(g,Number((zn+.08).toFixed(2)))),Kr=0,Jr=0}Ue.lerp(Gu,Math.min(1,t*4.5)),Hl.setThemeWeights(Ue),Ah.setRGB(_t.frost.ribbonPrimary.r*Ue.x+_t.rose.ribbonPrimary.r*Ue.y+_t.holo.ribbonPrimary.r*Ue.z,_t.frost.ribbonPrimary.g*Ue.x+_t.rose.ribbonPrimary.g*Ue.y+_t.holo.ribbonPrimary.g*Ue.z,_t.frost.ribbonPrimary.b*Ue.x+_t.rose.ribbonPrimary.b*Ue.y+_t.holo.ribbonPrimary.b*Ue.z),Js.color.copy(Ah),us+=(Wu-us)*Math.min(1,t*9),Math.abs(us)>.005&&(vn.hologramGroup.rotation.y+=us*t);const e=At.view==="dual",n=At.view==="frost",s=At.view==="projector";if(e){const d=wx(t);vn.hologramGroup.position.set(Ct.splitOffset,0,0),vn.hologramGroup.scale.setScalar(Ct.treeScale),Js.position.set(Ct.splitOffset,3.4,1.4),cr.update({elapsed:gn,splitOffset:Ct.splitOffset,textScale:Ct.textScale,textExplode:d.split.textExplode,textCondense:d.split.textCondense,textOpacity:d.split.textOpacity,waterfallHead:d.split.waterfallHead,waterfallTail:d.split.waterfallTail,impactIntensity:d.split.impactIntensity,themeWeights:Ue,visible:!0}),Xs.update({elapsed:gn,dt:t,targetReveal:d.mountainReveal,dualMode:!0,themeWeights:Ue}),Ch(Xs.getReveal()>.22),lr.update({elapsed:gn,...d.sleigh,camQuat:null,themeWeights:Ue}),vn.update({elapsed:gn,dt:t,build:d.tree.build,ringMix:0,sphereMix:d.tree.sphereMix,scatterMix:d.tree.scatterMix,particleOpacity:d.tree.particleOpacity,ribbonDraw:d.tree.ribbonDraw,starY:d.tree.starY,starOpacity:d.tree.starOpacity,starTailOpacity:0,heartReveal:d.tree.heartReveal,heroGiftVisible:!1,heroGiftOpen:0,heroGiftFlare:0,orbVisible:!1,orbProgress:0,orbOpacity:0,shockProgress:d.tree.shockProgress,themeWeights:Ue,brightness:1.12,showDecor:!1,showSnow:!0,autoSpin:Math.abs(us)<.08}),fe.update(gn,t,!0,Ct.splitOffset,!0),gi.update({elapsed:gn,dt:t,targetFreeze:At.frostBorder?1:0,themeWeights:Ue}),d.label!==$r&&($r=d.label,uh.textContent=d.label),ce.render(an,sn);return}if(cr.update({elapsed:gn,visible:!1}),vn.hologramGroup.position.set(0,0,0),vn.hologramGroup.scale.setScalar(1),Js.position.set(0,3.4,1.2),Rn){Rn.t=Math.min(1,Rn.t+t*2.2);const d=1-Math.pow(1-Rn.t,3);sn.position.lerp(Rn.pos,d*.14),Xe.target.lerp(Rn.target,d*.14),Rn.t>=1&&(Rn=null)}const r=Ex();lr.update({elapsed:gn,x:r.x,y:r.y,z:r.z,rotY:r.rotY,rotZ:r.rotZ,camQuat:null,scale:r.scale,visible:r.visible,opacity:r.opacity,dissolve:r.dissolve,themeWeights:Ue});let a,o=0;if(At.stageMode==="noel"){const d=Math.min(vx,Math.max(0,(performance.now()-Hu)/1e3));a=_x(d),o=Xt(9.5,11.8,d),hx(d),Rs.classList.toggle("revealed",!!a.showBlessing)}else if(a=xx(ca),At.stageMode==="tree"||At.stageMode==="sphere")o=1;else{const d=(ca%ys+ys)%ys;o=Xt(4.5,6.2,d)*(1-Xt(22,23.4,d))}let l=a.build,c=a.ribbonDraw,h=a.shockProgress;r.treeIgniteWave!==null&&(l=r.treeIgniteWave,c=r.treeIgniteWave,h=Math.max(h,r.shock||0),o=Math.max(o,Xt(.55,1,r.treeIgniteWave))),Xs.update({elapsed:gn,dt:t,targetReveal:n?o:0,dualMode:!1,themeWeights:Ue,instant:s}),Ch(n&&Xs.getReveal()>.22);const u=r.visible?"圣诞老人双驯鹿雪橇飞跃中":a.label;u!==$r&&($r=u,uh.textContent=u),vn.update({elapsed:gn,dt:t,build:l,ringMix:a.ringMix,sphereMix:a.sphereMix,scatterMix:a.scatterMix,particleOpacity:a.particleOpacity,ribbonDraw:c,starY:a.starY,starOpacity:a.starOpacity,starTailOpacity:a.starTailOpacity,heartReveal:a.heartReveal,heroGiftVisible:a.heroGiftVisible&&!s,heroGiftOpen:a.heroGiftOpen,heroGiftFlare:a.heroGiftFlare,orbVisible:a.orbVisible,orbProgress:a.orbProgress,orbOpacity:a.orbOpacity,shockProgress:h,themeWeights:Ue,brightness:s?At.projectorBrightness:1,showDecor:n,showSnow:!s,autoSpin:Math.abs(us)<.08}),fe.update(gn,t,!s,0,!1),gi.update({elapsed:gn,dt:t,targetFreeze:!s&&At.frostBorder?1:0,themeWeights:Ue,instant:s}),s?bx():(Xe.update(),ce.render(an,sn))}At.view==="dual"?Gn("dual",{silent:!Vl}):window.innerWidth<768&&(sn.position.set(0,3.25,14.8),Xe.target.set(0,2.55,0),Xe.update());Xu();
