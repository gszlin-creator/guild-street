(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const La="170",Md=0,vl=1,Sd=2,jc=1,yd=2,Tn=3,qn=0,zt=1,Rn=2,Wn=0,Xi=1,Ao=2,xl=3,Ml=4,bd=5,ci=100,Ed=101,wd=102,Td=103,Ad=104,Rd=200,Cd=201,Pd=202,Ld=203,Ro=204,Co=205,Dd=206,Id=207,Ud=208,Nd=209,kd=210,Fd=211,Od=212,Bd=213,zd=214,Po=0,Lo=1,Do=2,Yi=3,Io=4,Uo=5,No=6,ko=7,Zc=0,Hd=1,Gd=2,Xn=0,Vd=1,Wd=2,Xd=3,Da=4,$d=5,qd=6,Yd=7,Jc=300,Ki=301,ji=302,Fo=303,Oo=304,Rs=306,Bo=1e3,rn=1001,zo=1002,Wt=1003,Kd=1004,zr=1005,hn=1006,Os=1007,hi=1008,pn=1009,Qc=1010,eu=1011,Rr=1012,Ia=1013,pi=1014,fn=1015,Dr=1016,Ua=1017,Na=1018,Zi=1020,tu=35902,nu=1021,iu=1022,sn=1023,ru=1024,su=1025,$i=1026,Ji=1027,ka=1028,Fa=1029,ou=1030,Oa=1031,Ba=1033,gs=33776,_s=33777,vs=33778,xs=33779,Ho=35840,Go=35841,Vo=35842,Wo=35843,Xo=36196,$o=37492,qo=37496,Yo=37808,Ko=37809,jo=37810,Zo=37811,Jo=37812,Qo=37813,ea=37814,ta=37815,na=37816,ia=37817,ra=37818,sa=37819,oa=37820,aa=37821,Ms=36492,la=36494,ca=36495,au=36283,ua=36284,da=36285,ha=36286,jd=3200,Zd=3201,lu=0,Jd=1,Gn="",Lt="srgb",nr="srgb-linear",Cs="linear",it="srgb",bi=7680,Sl=519,Qd=512,eh=513,th=514,cu=515,nh=516,ih=517,rh=518,sh=519,yl=35044,fa="300 es",Cn=2e3,Es=2001;class ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bs=Math.PI/180,pa=180/Math.PI;function Ir(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function Ot(n,e,t){return Math.max(e,Math.min(t,n))}function oh(n,e){return(n%e+e)%e}function zs(n,e,t){return(1-t)*n+t*e}function ur(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,i,r,s,o,a,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],_=r[0],m=r[3],f=r[6],E=r[1],b=r[4],S=r[7],P=r[2],A=r[5],T=r[8];return s[0]=o*_+a*E+l*P,s[3]=o*m+a*b+l*A,s[6]=o*f+a*S+l*T,s[1]=c*_+u*E+h*P,s[4]=c*m+u*b+h*A,s[7]=c*f+u*S+h*T,s[2]=d*_+p*E+g*P,s[5]=d*m+p*b+g*A,s[8]=d*f+p*S+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,p=c*s-o*l,g=t*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hs.makeScale(e,t)),this}rotate(e){return this.premultiply(Hs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hs=new Fe;function uu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ws(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ah(){const n=ws("canvas");return n.style.display="block",n}const bl={};function wr(n){n in bl||(bl[n]=!0,console.warn(n))}function lh(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function ch(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function uh(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ke={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===it&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===it&&(n.r=qi(n.r),n.g=qi(n.g),n.b=qi(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gn?Cs:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ln(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const El=[.64,.33,.3,.6,.15,.06],wl=[.2126,.7152,.0722],Tl=[.3127,.329],Al=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[nr]:{primaries:El,whitePoint:Tl,transfer:Cs,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:wl,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:El,whitePoint:Tl,transfer:it,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:wl,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}});let Ei;class dh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ei===void 0&&(Ei=ws("canvas")),Ei.width=e.width,Ei.height=e.height;const i=Ei.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ws("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ln(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ln(t[i]/255)*255):t[i]=Ln(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hh=0;class du{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Gs(r[o].image)):s.push(Gs(r[o]))}else s=Gs(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Gs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fh=0;class It extends ir{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,i=rn,r=rn,s=hn,o=hi,a=sn,l=pn,c=It.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=Ir(),this.name="",this.source=new du(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bo:e.x=e.x-Math.floor(e.x);break;case rn:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bo:e.y=e.y-Math.floor(e.y);break;case rn:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Jc;It.DEFAULT_ANISOTROPY=1;class rt{constructor(e=0,t=0,i=0,r=1){rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,S=(p+1)/2,P=(f+1)/2,A=(u+d)/4,T=(h+_)/4,D=(g+m)/4;return b>S&&b>P?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=A/i,s=T/i):S>P?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=A/r,s=D/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=T/s,r=D/s),this.set(i,r,s,t),this}let E=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(h-_)/E,this.z=(d-u)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ph extends ir{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new It(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new du(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends ph{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class hu extends It{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mh extends It{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ur{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const d=s[o+0],p=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==p||u!==g){let m=1-a;const f=l*d+c*p+u*g+h*_,E=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const P=Math.sqrt(b),A=Math.atan2(P,f*E);m=Math.sin(m*A)/P,a=Math.sin(a*A)/P}const S=a*E;if(l=l*m+d*S,c=c*m+p*S,u=u*m+g*S,h=h*m+_*S,m===1-a){const P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-a*p,e[t+2]=c*g+u*p+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vs.copy(this).projectOnVector(e),this.sub(Vs)}reflect(e){return this.sub(Vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vs=new k,Cl=new Ur;class vi{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qt):Qt.fromBufferAttribute(s,o),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hr.copy(i.boundingBox)),Hr.applyMatrix4(e.matrixWorld),this.union(Hr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Gr.subVectors(this.max,dr),wi.subVectors(e.a,dr),Ti.subVectors(e.b,dr),Ai.subVectors(e.c,dr),Nn.subVectors(Ti,wi),kn.subVectors(Ai,Ti),ei.subVectors(wi,Ai);let t=[0,-Nn.z,Nn.y,0,-kn.z,kn.y,0,-ei.z,ei.y,Nn.z,0,-Nn.x,kn.z,0,-kn.x,ei.z,0,-ei.x,-Nn.y,Nn.x,0,-kn.y,kn.x,0,-ei.y,ei.x,0];return!Ws(t,wi,Ti,Ai,Gr)||(t=[1,0,0,0,1,0,0,0,1],!Ws(t,wi,Ti,Ai,Gr))?!1:(Vr.crossVectors(Nn,kn),t=[Vr.x,Vr.y,Vr.z],Ws(t,wi,Ti,Ai,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Mn=[new k,new k,new k,new k,new k,new k,new k,new k],Qt=new k,Hr=new vi,wi=new k,Ti=new k,Ai=new k,Nn=new k,kn=new k,ei=new k,dr=new k,Gr=new k,Vr=new k,ti=new k;function Ws(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ti.fromArray(n,s);const a=r.x*Math.abs(ti.x)+r.y*Math.abs(ti.y)+r.z*Math.abs(ti.z),l=e.dot(ti),c=t.dot(ti),u=i.dot(ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const gh=new vi,hr=new k,Xs=new k;class rr{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):gh.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(hr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Xs)),this.expandByPoint(hr.copy(e.center).sub(Xs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new k,$s=new k,Wr=new k,Fn=new k,qs=new k,Xr=new k,Ys=new k;class za{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$s.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Fn.copy(this.origin).sub($s);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Wr),a=Fn.dot(this.direction),l=-Fn.dot(Wr),c=Fn.lengthSq(),u=Math.abs(1-o*o);let h,d,p,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy($s).addScaledVector(Wr,d),p}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const i=Sn.dot(this.direction),r=Sn.dot(Sn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,i,r,s){qs.subVectors(t,e),Xr.subVectors(i,e),Ys.crossVectors(qs,Xr);let o=this.direction.dot(Ys),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fn.subVectors(this.origin,e);const l=a*this.direction.dot(Xr.crossVectors(Fn,Xr));if(l<0)return null;const c=a*this.direction.dot(qs.cross(Fn));if(c<0||l+c>o)return null;const u=-a*Fn.dot(Ys);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,i,r,s,o,a,l,c,u,h,d,p,g,_,m){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,d,p,g,_,m)}set(e,t,i,r,s,o,a,l,c,u,h,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ri.setFromMatrixColumn(e,0).length(),s=1/Ri.setFromMatrixColumn(e,1).length(),o=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,g=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_h,e,vh)}lookAt(e,t,i){const r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),On.crossVectors(i,Gt),On.lengthSq()===0&&(Math.abs(i.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),On.crossVectors(i,Gt)),On.normalize(),$r.crossVectors(Gt,On),r[0]=On.x,r[4]=$r.x,r[8]=Gt.x,r[1]=On.y,r[5]=$r.y,r[9]=Gt.y,r[2]=On.z,r[6]=$r.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],E=i[3],b=i[7],S=i[11],P=i[15],A=r[0],T=r[4],D=r[8],y=r[12],x=r[1],C=r[5],K=r[9],V=r[13],J=r[2],q=r[6],Y=r[10],j=r[14],W=r[3],oe=r[7],ue=r[11],Me=r[15];return s[0]=o*A+a*x+l*J+c*W,s[4]=o*T+a*C+l*q+c*oe,s[8]=o*D+a*K+l*Y+c*ue,s[12]=o*y+a*V+l*j+c*Me,s[1]=u*A+h*x+d*J+p*W,s[5]=u*T+h*C+d*q+p*oe,s[9]=u*D+h*K+d*Y+p*ue,s[13]=u*y+h*V+d*j+p*Me,s[2]=g*A+_*x+m*J+f*W,s[6]=g*T+_*C+m*q+f*oe,s[10]=g*D+_*K+m*Y+f*ue,s[14]=g*y+_*V+m*j+f*Me,s[3]=E*A+b*x+S*J+P*W,s[7]=E*T+b*C+S*q+P*oe,s[11]=E*D+b*K+S*Y+P*ue,s[15]=E*y+b*V+S*j+P*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*l*h-r*c*h-s*a*d+i*c*d+r*a*p-i*l*p)+_*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+t*c*h-t*a*p-s*o*h+i*o*p+s*a*u-i*c*u)+f*(-r*a*u-t*l*h+t*a*d+r*o*h-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],E=h*m*c-_*d*c+_*l*p-a*m*p-h*l*f+a*d*f,b=g*d*c-u*m*c-g*l*p+o*m*p+u*l*f-o*d*f,S=u*_*c-g*h*c+g*a*p-o*_*p-u*a*f+o*h*f,P=g*h*l-u*_*l-g*a*d+o*_*d+u*a*m-o*h*m,A=t*E+i*b+r*S+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=E*T,e[1]=(_*d*s-h*m*s-_*r*p+i*m*p+h*r*f-i*d*f)*T,e[2]=(a*m*s-_*l*s+_*r*c-i*m*c-a*r*f+i*l*f)*T,e[3]=(h*l*s-a*d*s-h*r*c+i*d*c+a*r*p-i*l*p)*T,e[4]=b*T,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*f+t*d*f)*T,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*f-t*l*f)*T,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*T,e[8]=S*T,e[9]=(g*h*s-u*_*s-g*i*p+t*_*p+u*i*f-t*h*f)*T,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*f+t*a*f)*T,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*p-t*a*p)*T,e[12]=P*T,e[13]=(u*_*r-g*h*r+g*i*d-t*_*d-u*i*m+t*h*m)*T,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*m-t*a*m)*T,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*d+t*a*d)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,p=s*u,g=s*h,_=o*u,m=o*h,f=a*h,E=l*c,b=l*u,S=l*h,P=i.x,A=i.y,T=i.z;return r[0]=(1-(_+f))*P,r[1]=(p+S)*P,r[2]=(g-b)*P,r[3]=0,r[4]=(p-S)*A,r[5]=(1-(d+f))*A,r[6]=(m+E)*A,r[7]=0,r[8]=(g+b)*T,r[9]=(m-E)*T,r[10]=(1-(d+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ri.set(r[0],r[1],r[2]).length();const o=Ri.set(r[4],r[5],r[6]).length(),a=Ri.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],en.copy(this);const c=1/s,u=1/o,h=1/a;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=u,en.elements[5]*=u,en.elements[6]*=u,en.elements[8]*=h,en.elements[9]*=h,en.elements[10]*=h,t.setFromRotationMatrix(en),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Cn){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let p,g;if(a===Cn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Es)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Cn){const l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(o-s),d=(t+e)*c,p=(i+r)*u;let g,_;if(a===Cn)g=(o+s)*h,_=-2*h;else if(a===Es)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ri=new k,en=new st,_h=new k(0,0,0),vh=new k(1,1,1),On=new k,$r=new k,Gt=new k,Pl=new st,Ll=new Ur;class mn{constructor(e=0,t=0,i=0,r=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Ha{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xh=0;const Dl=new k,Ci=new Ur,yn=new st,qr=new k,fr=new k,Mh=new k,Sh=new Ur,Il=new k(1,0,0),Ul=new k(0,1,0),Nl=new k(0,0,1),kl={type:"added"},yh={type:"removed"},Pi={type:"childadded",child:null},Ks={type:"childremoved",child:null};class Mt extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new k,t=new mn,i=new Ur,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new Fe}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(Il,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Nl,e)}translateOnAxis(e,t){return Dl.copy(e).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Il,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Nl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qr.copy(e):qr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(fr,qr,this.up):yn.lookAt(qr,fr,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),Ci.setFromRotationMatrix(yn),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yh),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kl),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Mh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Sh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Mt.DEFAULT_UP=new k(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new k,bn=new k,js=new k,En=new k,Li=new k,Di=new k,Fl=new k,Zs=new k,Js=new k,Qs=new k,eo=new rt,to=new rt,no=new rt;class nn{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),tn.subVectors(e,t),r.cross(tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){tn.subVectors(r,t),bn.subVectors(i,t),js.subVectors(e,t);const o=tn.dot(tn),a=tn.dot(bn),l=tn.dot(js),c=bn.dot(bn),u=bn.dot(js),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(o,En.y),l.addScaledVector(a,En.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return eo.setScalar(0),to.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(e,t),to.fromBufferAttribute(e,i),no.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(eo,s.x),o.addScaledVector(to,s.y),o.addScaledVector(no,s.z),o}static isFrontFacing(e,t,i,r){return tn.subVectors(i,t),bn.subVectors(e,t),tn.cross(bn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),tn.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return nn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Li.subVectors(r,i),Di.subVectors(s,i),Zs.subVectors(e,i);const l=Li.dot(Zs),c=Di.dot(Zs);if(l<=0&&c<=0)return t.copy(i);Js.subVectors(e,r);const u=Li.dot(Js),h=Di.dot(Js);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Li,o);Qs.subVectors(e,s);const p=Li.dot(Qs),g=Di.dot(Qs);if(g>=0&&p<=g)return t.copy(s);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Di,a);const m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Fl.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(Fl,a);const f=1/(m+_+d);return o=_*f,a=d*f,t.copy(i).addScaledVector(Li,o).addScaledVector(Di,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function io(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Oe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ke.workingColorSpace){if(e=oh(e,1),t=Ot(t,0,1),i=Ot(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=io(o,s,e+1/3),this.g=io(o,s,e),this.b=io(o,s,e-1/3)}return Ke.toWorkingColorSpace(this,r),this}setStyle(e,t=Lt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const i=fu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Ke.fromWorkingColorSpace(Pt.copy(this),e),Math.round(Ot(Pt.r*255,0,255))*65536+Math.round(Ot(Pt.g*255,0,255))*256+Math.round(Ot(Pt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Pt.copy(this),t);const i=Pt.r,r=Pt.g,s=Pt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Lt){Ke.fromWorkingColorSpace(Pt.copy(this),e);const t=Pt.r,i=Pt.g,r=Pt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Yr);const i=zs(Bn.h,Yr.h,t),r=zs(Bn.s,Yr.s,t),s=zs(Bn.l,Yr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pt=new Oe;Oe.NAMES=fu;let bh=0;class sr extends ir{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Ir(),this.name="",this.blending=Xi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ro,this.blendDst=Co,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ro&&(i.blendSrc=this.blendSrc),this.blendDst!==Co&&(i.blendDst=this.blendDst),this.blendEquation!==ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ps extends sr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new k,Kr=new Qe;class wt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yl,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ur(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yl&&(e.usage=this.usage),e}}class pu extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class mu extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class fi extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Eh=0;const qt=new st,ro=new Mt,Ii=new k,Vt=new vi,pr=new vi,Et=new k;class ln extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uu(e)?mu:pu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,i){return qt.makeTranslation(e,t,i),this.applyMatrix4(qt),this}scale(e,t,i){return qt.makeScale(e,t,i),this.applyMatrix4(qt),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fi(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Vt.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(Vt.min,pr.min),Vt.expandByPoint(Et),Et.addVectors(Vt.max,pr.max),Vt.expandByPoint(Et)):(Vt.expandByPoint(pr.min),Vt.expandByPoint(pr.max))}Vt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Et));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Et.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(e,c),Et.add(Ii)),r=Math.max(r,i.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new k,l[D]=new k;const c=new k,u=new k,h=new k,d=new Qe,p=new Qe,g=new Qe,_=new k,m=new k;function f(D,y,x){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,x),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,x),u.sub(c),h.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),a[D].add(_),a[y].add(_),a[x].add(_),l[D].add(m),l[y].add(m),l[x].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,y=E.length;D<y;++D){const x=E[D],C=x.start,K=x.count;for(let V=C,J=C+K;V<J;V+=3)f(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const b=new k,S=new k,P=new k,A=new k;function T(D){P.fromBufferAttribute(r,D),A.copy(P);const y=a[D];b.copy(y),b.sub(P.multiplyScalar(P.dot(y))).normalize(),S.crossVectors(A,y);const C=S.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,C)}for(let D=0,y=E.length;D<y;++D){const x=E[D],C=x.start,K=x.count;for(let V=C,J=C+K;V<J;V+=3)T(e.getX(V+0)),T(e.getX(V+1)),T(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new wt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ln,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ol=new st,ni=new za,jr=new rr,Bl=new k,Zr=new k,Jr=new k,Qr=new k,so=new k,es=new k,zl=new k,ts=new k;class Tt extends Mt{constructor(e=new ln,t=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){es.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(so.fromBufferAttribute(h,e),o?es.addScaledVector(so,u):es.addScaledVector(so.sub(t),u))}t.add(es)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(s),ni.copy(e.ray).recast(e.near),!(jr.containsPoint(ni.origin)===!1&&(ni.intersectSphere(jr,Bl)===null||ni.origin.distanceToSquared(Bl)>(e.far-e.near)**2))&&(Ol.copy(s).invert(),ni.copy(e.ray).applyMatrix4(Ol),!(i.boundingBox!==null&&ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,P=b;S<P;S+=3){const A=a.getX(S),T=a.getX(S+1),D=a.getX(S+2);r=ns(this,f,e,i,c,u,h,A,T,D),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const E=a.getX(m),b=a.getX(m+1),S=a.getX(m+2);r=ns(this,o,e,i,c,u,h,E,b,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,P=b;S<P;S+=3){const A=S,T=S+1,D=S+2;r=ns(this,f,e,i,c,u,h,A,T,D),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const E=m,b=m+1,S=m+2;r=ns(this,o,e,i,c,u,h,E,b,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function wh(n,e,t,i,r,s,o,a){let l;if(e.side===zt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===qn,a),l===null)return null;ts.copy(a),ts.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ts);return c<t.near||c>t.far?null:{distance:c,point:ts.clone(),object:n}}function ns(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Zr),n.getVertexPosition(l,Jr),n.getVertexPosition(c,Qr);const u=wh(n,e,t,i,Zr,Jr,Qr,zl);if(u){const h=new k;nn.getBarycoord(zl,Zr,Jr,Qr,h),r&&(u.uv=nn.getInterpolatedAttribute(r,a,l,c,h,new Qe)),s&&(u.uv1=nn.getInterpolatedAttribute(s,a,l,c,h,new Qe)),o&&(u.normal=nn.getInterpolatedAttribute(o,a,l,c,h,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new k,materialIndex:0};nn.getNormal(Zr,Jr,Qr,d.normal),u.face=d,u.barycoord=h}return u}class jn extends ln{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new fi(c,3)),this.setAttribute("normal",new fi(u,3)),this.setAttribute("uv",new fi(h,2));function g(_,m,f,E,b,S,P,A,T,D,y){const x=S/T,C=P/D,K=S/2,V=P/2,J=A/2,q=T+1,Y=D+1;let j=0,W=0;const oe=new k;for(let ue=0;ue<Y;ue++){const Me=ue*C-V;for(let F=0;F<q;F++){const le=F*x-K;oe[_]=le*E,oe[m]=Me*b,oe[f]=J,c.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[f]=A>0?1:-1,u.push(oe.x,oe.y,oe.z),h.push(F/T),h.push(1-ue/D),j+=1}}for(let ue=0;ue<D;ue++)for(let Me=0;Me<T;Me++){const F=d+Me+q*ue,le=d+Me+q*(ue+1),z=d+(Me+1)+q*(ue+1),$=d+(Me+1)+q*ue;l.push(F,le,$),l.push(le,z,$),W+=6}a.addGroup(p,W,y),p+=W,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ut(n){const e={};for(let t=0;t<n.length;t++){const i=Qi(n[t]);for(const r in i)e[r]=i[r]}return e}function Th(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const Ah={clone:Qi,merge:Ut};var Rh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ch=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends sr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rh,this.fragmentShader=Ch,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=Th(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class _u extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Cn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zn=new k,Hl=new Qe,Gl=new Qe;class Bt extends _u{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,Hl,Gl),t.subVectors(Gl,Hl)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ui=-90,Ni=1;class Ph extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bt(Ui,Ni,e,t);r.layers=this.layers,this.add(r);const s=new Bt(Ui,Ni,e,t);s.layers=this.layers,this.add(s);const o=new Bt(Ui,Ni,e,t);o.layers=this.layers,this.add(o);const a=new Bt(Ui,Ni,e,t);a.layers=this.layers,this.add(a);const l=new Bt(Ui,Ni,e,t);l.layers=this.layers,this.add(l);const c=new Bt(Ui,Ni,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class vu extends It{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ki,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Lh extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jn(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zt,blending:Wn});s.uniforms.tEquirect.value=t;const o=new Tt(r,s),a=t.minFilter;return t.minFilter===hi&&(t.minFilter=hn),new Ph(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const oo=new k,Dh=new k,Ih=new Fe;class Hn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=oo.subVectors(i,t).cross(Dh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(oo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ih.getNormalMatrix(e),r=this.coplanarPoint(oo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new rr,is=new k;class Ga{constructor(e=new Hn,t=new Hn,i=new Hn,r=new Hn,s=new Hn,o=new Hn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Cn){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],p=r[8],g=r[9],_=r[10],m=r[11],f=r[12],E=r[13],b=r[14],S=r[15];if(i[0].setComponents(l-s,d-c,m-p,S-f).normalize(),i[1].setComponents(l+s,d+c,m+p,S+f).normalize(),i[2].setComponents(l+o,d+u,m+g,S+E).normalize(),i[3].setComponents(l-o,d-u,m-g,S-E).normalize(),i[4].setComponents(l-a,d-h,m-_,S-b).normalize(),t===Cn)i[5].setComponents(l+a,d+h,m+_,S+b).normalize();else if(t===Es)i[5].setComponents(a,h,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(is.x=r.normal.x>0?e.max.x:e.min.x,is.y=r.normal.y>0?e.max.y:e.min.y,is.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(is)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function xu(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Uh(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){const g=h[d],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class xi extends ln{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){const E=f*d-o;for(let b=0;b<c;b++){const S=b*h-s;g.push(S,-E,0),_.push(0,0,1),m.push(b/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<a;E++){const b=E+c*f,S=E+c*(f+1),P=E+1+c*(f+1),A=E+1+c*f;p.push(b,S,A),p.push(S,P,A)}this.setIndex(p),this.setAttribute("position",new fi(g,3)),this.setAttribute("normal",new fi(_,3)),this.setAttribute("uv",new fi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.width,e.height,e.widthSegments,e.heightSegments)}}var Nh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kh=`#ifdef USE_ALPHAHASH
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
#endif`,Fh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hh=`#ifdef USE_AOMAP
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
#endif`,Gh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vh=`#ifdef USE_BATCHING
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
#endif`,Wh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$h=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yh=`#ifdef USE_IRIDESCENCE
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
#endif`,Kh=`#ifdef USE_BUMPMAP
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
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Uf=`struct PhysicalMaterial {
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
}`,Nf=`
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`#ifdef USE_MORPHTARGETS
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Gp=`#if DEPTH_PACKING == 3200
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
}`,Vp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,am=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Nh,alphahash_pars_fragment:kh,alphamap_fragment:Fh,alphamap_pars_fragment:Oh,alphatest_fragment:Bh,alphatest_pars_fragment:zh,aomap_fragment:Hh,aomap_pars_fragment:Gh,batching_pars_vertex:Vh,batching_vertex:Wh,begin_vertex:Xh,beginnormal_vertex:$h,bsdfs:qh,iridescence_fragment:Yh,bumpmap_pars_fragment:Kh,clipping_planes_fragment:jh,clipping_planes_pars_fragment:Zh,clipping_planes_pars_vertex:Jh,clipping_planes_vertex:Qh,color_fragment:ef,color_pars_fragment:tf,color_pars_vertex:nf,color_vertex:rf,common:sf,cube_uv_reflection_fragment:of,defaultnormal_vertex:af,displacementmap_pars_vertex:lf,displacementmap_vertex:cf,emissivemap_fragment:uf,emissivemap_pars_fragment:df,colorspace_fragment:hf,colorspace_pars_fragment:ff,envmap_fragment:pf,envmap_common_pars_fragment:mf,envmap_pars_fragment:gf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:Rf,envmap_vertex:vf,fog_vertex:xf,fog_pars_vertex:Mf,fog_fragment:Sf,fog_pars_fragment:yf,gradientmap_pars_fragment:bf,lightmap_pars_fragment:Ef,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Af,lights_toon_fragment:Cf,lights_toon_pars_fragment:Pf,lights_phong_fragment:Lf,lights_phong_pars_fragment:Df,lights_physical_fragment:If,lights_physical_pars_fragment:Uf,lights_fragment_begin:Nf,lights_fragment_maps:kf,lights_fragment_end:Ff,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:Hf,map_fragment:Gf,map_pars_fragment:Vf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:qf,morphinstance_vertex:Yf,morphcolor_vertex:Kf,morphnormal_vertex:jf,morphtarget_pars_vertex:Zf,morphtarget_vertex:Jf,normal_fragment_begin:Qf,normal_fragment_maps:ep,normal_pars_fragment:tp,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:ap,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:up,premultiplied_alpha_fragment:dp,project_vertex:hp,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:vp,shadowmap_vertex:xp,shadowmask_pars_fragment:Mp,skinbase_vertex:Sp,skinning_pars_vertex:yp,skinning_vertex:bp,skinnormal_vertex:Ep,specularmap_fragment:wp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Rp,transmission_fragment:Cp,transmission_pars_fragment:Pp,uv_pars_fragment:Lp,uv_pars_vertex:Dp,uv_vertex:Ip,worldpos_vertex:Up,background_vert:Np,background_frag:kp,backgroundCube_vert:Fp,backgroundCube_frag:Op,cube_vert:Bp,cube_frag:zp,depth_vert:Hp,depth_frag:Gp,distanceRGBA_vert:Vp,distanceRGBA_frag:Wp,equirect_vert:Xp,equirect_frag:$p,linedashed_vert:qp,linedashed_frag:Yp,meshbasic_vert:Kp,meshbasic_frag:jp,meshlambert_vert:Zp,meshlambert_frag:Jp,meshmatcap_vert:Qp,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:rm,meshphysical_vert:sm,meshphysical_frag:om,meshtoon_vert:am,meshtoon_frag:lm,points_vert:cm,points_frag:um,shadow_vert:dm,shadow_frag:hm,sprite_vert:fm,sprite_frag:pm},ae={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},dn={basic:{uniforms:Ut([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ut([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ut([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ut([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ut([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ut([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ut([ae.points,ae.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ut([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ut([ae.common,ae.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ut([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ut([ae.sprite,ae.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ut([ae.common,ae.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ut([ae.lights,ae.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};dn.physical={uniforms:Ut([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const rs={r:0,b:0,g:0},ri=new mn,mm=new st;function gm(n,e,t,i,r,s,o){const a=new Oe(0);let l=s===!0?0:1,c,u,h=null,d=0,p=null;function g(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?t:e).get(b)),b}function _(E){let b=!1;const S=g(E);S===null?f(a,l):S&&S.isColor&&(f(S,1),b=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,b){const S=g(b);S&&(S.isCubeTexture||S.mapping===Rs)?(u===void 0&&(u=new Tt(new jn(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Qi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ri.copy(b.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(ri)),u.material.toneMapped=Ke.getTransfer(S.colorSpace)!==it,(h!==S||d!==S.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,p=n.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Tt(new xi(2,2),new Dn({name:"BackgroundMaterial",uniforms:Qi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(S.colorSpace)!==it,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,b){E.getRGB(rs,gu(n)),i.buffers.color.setClear(rs.r,rs.g,rs.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),l=b,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(a,l)},render:_,addToRenderList:m}}function _m(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(x,C,K,V,J){let q=!1;const Y=h(V,K,C);s!==Y&&(s=Y,c(s.object)),q=p(x,V,K,J),q&&g(x,V,K,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(x,C,K,V),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,C,K){const V=K.wireframe===!0;let J=i[x.id];J===void 0&&(J={},i[x.id]=J);let q=J[C.id];q===void 0&&(q={},J[C.id]=q);let Y=q[V];return Y===void 0&&(Y=d(l()),q[V]=Y),Y}function d(x){const C=[],K=[],V=[];for(let J=0;J<t;J++)C[J]=0,K[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:K,attributeDivisors:V,object:x,attributes:{},index:null}}function p(x,C,K,V){const J=s.attributes,q=C.attributes;let Y=0;const j=K.getAttributes();for(const W in j)if(j[W].location>=0){const ue=J[W];let Me=q[W];if(Me===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(Me=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(Me=x.instanceColor)),ue===void 0||ue.attribute!==Me||Me&&ue.data!==Me.data)return!0;Y++}return s.attributesNum!==Y||s.index!==V}function g(x,C,K,V){const J={},q=C.attributes;let Y=0;const j=K.getAttributes();for(const W in j)if(j[W].location>=0){let ue=q[W];ue===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(ue=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(ue=x.instanceColor));const Me={};Me.attribute=ue,ue&&ue.data&&(Me.data=ue.data),J[W]=Me,Y++}s.attributes=J,s.attributesNum=Y,s.index=V}function _(){const x=s.newAttributes;for(let C=0,K=x.length;C<K;C++)x[C]=0}function m(x){f(x,0)}function f(x,C){const K=s.newAttributes,V=s.enabledAttributes,J=s.attributeDivisors;K[x]=1,V[x]===0&&(n.enableVertexAttribArray(x),V[x]=1),J[x]!==C&&(n.vertexAttribDivisor(x,C),J[x]=C)}function E(){const x=s.newAttributes,C=s.enabledAttributes;for(let K=0,V=C.length;K<V;K++)C[K]!==x[K]&&(n.disableVertexAttribArray(K),C[K]=0)}function b(x,C,K,V,J,q,Y){Y===!0?n.vertexAttribIPointer(x,C,K,J,q):n.vertexAttribPointer(x,C,K,V,J,q)}function S(x,C,K,V){_();const J=V.attributes,q=K.getAttributes(),Y=C.defaultAttributeValues;for(const j in q){const W=q[j];if(W.location>=0){let oe=J[j];if(oe===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor)),oe!==void 0){const ue=oe.normalized,Me=oe.itemSize,F=e.get(oe);if(F===void 0)continue;const le=F.buffer,z=F.type,$=F.bytesPerElement,he=z===n.INT||z===n.UNSIGNED_INT||oe.gpuType===Ia;if(oe.isInterleavedBufferAttribute){const re=oe.data,me=re.stride,Te=oe.offset;if(re.isInstancedInterleavedBuffer){for(let He=0;He<W.locationSize;He++)f(W.location+He,re.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let He=0;He<W.locationSize;He++)m(W.location+He);n.bindBuffer(n.ARRAY_BUFFER,le);for(let He=0;He<W.locationSize;He++)b(W.location+He,Me/W.locationSize,z,ue,me*$,(Te+Me/W.locationSize*He)*$,he)}else{if(oe.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)f(W.location+re,oe.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let re=0;re<W.locationSize;re++)m(W.location+re);n.bindBuffer(n.ARRAY_BUFFER,le);for(let re=0;re<W.locationSize;re++)b(W.location+re,Me/W.locationSize,z,ue,Me*$,Me/W.locationSize*re*$,he)}}else if(Y!==void 0){const ue=Y[j];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(W.location,ue);break;case 3:n.vertexAttrib3fv(W.location,ue);break;case 4:n.vertexAttrib4fv(W.location,ue);break;default:n.vertexAttrib1fv(W.location,ue)}}}}E()}function P(){D();for(const x in i){const C=i[x];for(const K in C){const V=C[K];for(const J in V)u(V[J].object),delete V[J];delete C[K]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;const C=i[x.id];for(const K in C){const V=C[K];for(const J in V)u(V[J].object),delete V[J];delete C[K]}delete i[x.id]}function T(x){for(const C in i){const K=i[C];if(K[x.id]===void 0)continue;const V=K[x.id];for(const J in V)u(V[J].object),delete V[J];delete K[x.id]}}function D(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function vm(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function l(c,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xm(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==sn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const D=T===Dr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==pn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fn&&!D)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:P,maxSamples:A}}function Mm(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Hn,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||r;return r=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const E=s?0:i,b=E*4;let S=f.clippingState||null;l.value=S,S=u(g,d,b,p);for(let P=0;P!==b;++P)S[P]=t[P];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,S=p;b!==_;++b,S+=4)o.copy(h[b]).applyMatrix4(E,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Sm(n){let e=new WeakMap;function t(o,a){return a===Fo?o.mapping=Ki:a===Oo&&(o.mapping=ji),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fo||a===Oo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Lh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Va extends _u{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Vi=4,Vl=[.125,.215,.35,.446,.526,.582],ui=20,ao=new Va,Wl=new Oe;let lo=null,co=0,uo=0,ho=!1;const li=(1+Math.sqrt(5))/2,ki=1/li,Xl=[new k(-li,ki,0),new k(li,ki,0),new k(-ki,0,li),new k(ki,0,li),new k(0,li,-ki),new k(0,li,ki),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class $l{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lo,co,uo),this._renderer.xr.enabled=ho,e.scissorTest=!1,ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Dr,format:sn,colorSpace:nr,depthBuffer:!1},r=ql(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ym(s)),this._blurMaterial=bm(s,e,t)}return r}_compileMaterial(e){const t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,ao)}_sceneToCubeUV(e,t,i,r){const a=new Bt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Wl),u.toneMapping=Xn,u.autoClear=!1;const p=new Ps({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),g=new Tt(new jn,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Wl),_=!0);for(let f=0;f<6;f++){const E=f%3;E===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):E===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const b=this._cubeSize;ss(r,E*b,f>2?b:0,b,b),u.setRenderTarget(r),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ki||e.mapping===ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ss(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ao)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Xl[(r-s-1)%Xl.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Tt(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ui-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):ui;m>ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const f=[];let E=0;for(let T=0;T<ui;++T){const D=T/_,y=Math.exp(-D*D/2);f.push(y),T===0?E+=y:T<m&&(E+=2*y)}for(let T=0;T<f.length;T++)f[T]=f[T]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const S=this._sizeLods[r],P=3*S*(r>b-Vi?r-b+Vi:0),A=4*(this._cubeSize-S);ss(t,P,A,3*S,2*S),l.setRenderTarget(t),l.render(h,ao)}}function ym(n){const e=[],t=[],i=[];let r=n;const s=n-Vi+1+Vl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Vi?l=Vl[o-n+Vi-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,m=2,f=1,E=new Float32Array(_*g*p),b=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let A=0;A<p;A++){const T=A%3*2/3-1,D=A>2?0:-1,y=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];E.set(y,_*g*A),b.set(d,m*g*A);const x=[A,A,A,A,A,A];S.set(x,f*g*A)}const P=new ln;P.setAttribute("position",new wt(E,_)),P.setAttribute("uv",new wt(b,m)),P.setAttribute("faceIndex",new wt(S,f)),e.push(P),r>Vi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ql(n,e,t){const i=new Yn(n,e,t);return i.texture.mapping=Rs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ss(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function bm(n,e,t){const i=new Float32Array(ui),r=new k(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wa(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Yl(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wa(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Kl(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Wa(){return`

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
	`}function Em(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fo||l===Oo,u=l===Ki||l===ji;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $l(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new $l(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function wm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Tm(n,e,t,i){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(h){const d=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const E=p.array;_=p.version;for(let b=0,S=E.length;b<S;b+=3){const P=E[b+0],A=E[b+1],T=E[b+2];d.push(P,A,A,T,T,P)}}else if(g!==void 0){const E=g.array;_=g.version;for(let b=0,S=E.length/3-1;b<S;b+=3){const P=b+0,A=b+1,T=b+2;d.push(P,A,A,T,T,P)}}else return;const m=new(uu(d)?mu:pu)(d,1);m.version=_;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){const d=s.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Am(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,_,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*_[E];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Rm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Cm(n,e,t){const i=new WeakMap,r=new rt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let x=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var p=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let P=a.attributes.position.count*S,A=1;P>e.maxTextureSize&&(A=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const T=new Float32Array(P*A*4*h),D=new hu(T,P,A,h);D.type=fn,D.needsUpdate=!0;const y=S*4;for(let C=0;C<h;C++){const K=f[C],V=E[C],J=b[C],q=P*A*4*C;for(let Y=0;Y<K.count;Y++){const j=Y*y;g===!0&&(r.fromBufferAttribute(K,Y),T[q+j+0]=r.x,T[q+j+1]=r.y,T[q+j+2]=r.z,T[q+j+3]=0),_===!0&&(r.fromBufferAttribute(V,Y),T[q+j+4]=r.x,T[q+j+5]=r.y,T[q+j+6]=r.z,T[q+j+7]=0),m===!0&&(r.fromBufferAttribute(J,Y),T[q+j+8]=r.x,T[q+j+9]=r.y,T[q+j+10]=r.z,T[q+j+11]=J.itemSize===4?r.w:1)}}d={count:h,texture:D,size:new Qe(P,A)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Pm(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Mu extends It{constructor(e,t,i,r,s,o,a,l,c,u=$i){if(u!==$i&&u!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===$i&&(i=pi),i===void 0&&u===Ji&&(i=Zi),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Su=new It,jl=new Mu(1,1),yu=new hu,bu=new mh,Eu=new vu,Zl=[],Jl=[],Ql=new Float32Array(16),ec=new Float32Array(9),tc=new Float32Array(4);function or(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Zl[r];if(s===void 0&&(s=new Float32Array(r),Zl[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ls(n,e){let t=Jl[e];t===void 0&&(t=new Int32Array(e),Jl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Lm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function Im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function Um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function Nm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,i))return;tc.set(i),n.uniformMatrix2fv(this.addr,!1,tc),bt(t,i)}}function km(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,i))return;ec.set(i),n.uniformMatrix3fv(this.addr,!1,ec),bt(t,i)}}function Fm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(yt(t,i))return;Ql.set(i),n.uniformMatrix4fv(this.addr,!1,Ql),bt(t,i)}}function Om(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function Hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function Gm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function Wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function Xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function $m(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(jl.compareFunction=cu,s=jl):s=Su,t.setTexture2D(e||s,r)}function qm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||bu,r)}function Ym(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Eu,r)}function Km(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||yu,r)}function jm(n){switch(n){case 5126:return Lm;case 35664:return Dm;case 35665:return Im;case 35666:return Um;case 35674:return Nm;case 35675:return km;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Vm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Km}}function Zm(n,e){n.uniform1fv(this.addr,e)}function Jm(n,e){const t=or(e,this.size,2);n.uniform2fv(this.addr,t)}function Qm(n,e){const t=or(e,this.size,3);n.uniform3fv(this.addr,t)}function eg(n,e){const t=or(e,this.size,4);n.uniform4fv(this.addr,t)}function tg(n,e){const t=or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ng(n,e){const t=or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ig(n,e){const t=or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rg(n,e){n.uniform1iv(this.addr,e)}function sg(n,e){n.uniform2iv(this.addr,e)}function og(n,e){n.uniform3iv(this.addr,e)}function ag(n,e){n.uniform4iv(this.addr,e)}function lg(n,e){n.uniform1uiv(this.addr,e)}function cg(n,e){n.uniform2uiv(this.addr,e)}function ug(n,e){n.uniform3uiv(this.addr,e)}function dg(n,e){n.uniform4uiv(this.addr,e)}function hg(n,e,t){const i=this.cache,r=e.length,s=Ls(t,r);yt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Su,s[o])}function fg(n,e,t){const i=this.cache,r=e.length,s=Ls(t,r);yt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||bu,s[o])}function pg(n,e,t){const i=this.cache,r=e.length,s=Ls(t,r);yt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Eu,s[o])}function mg(n,e,t){const i=this.cache,r=e.length,s=Ls(t,r);yt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yu,s[o])}function gg(n){switch(n){case 5126:return Zm;case 35664:return Jm;case 35665:return Qm;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return rg;case 35667:case 35671:return sg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return lg;case 36294:return cg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}class _g{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jm(t.type)}}class vg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}}class xg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function nc(n,e){n.seq.push(e),n.map[e.id]=e}function Mg(n,e,t){const i=n.name,r=i.length;for(fo.lastIndex=0;;){const s=fo.exec(i),o=fo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){nc(t,c===void 0?new _g(a,n,e):new vg(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new xg(a),nc(t,h)),t=h}}}class Ss{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Mg(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function ic(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Sg=37297;let yg=0;function bg(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const rc=new Fe;function Eg(n){Ke._getMatrix(rc,Ke.workingColorSpace,n);const e=`mat3( ${rc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case Cs:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+bg(n.getShaderSource(e),o)}else return r}function wg(n,e){const t=Eg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tg(n,e){let t;switch(e){case Vd:t="Linear";break;case Wd:t="Reinhard";break;case Xd:t="Cineon";break;case Da:t="ACESFilmic";break;case qd:t="AgX";break;case Yd:t="Neutral";break;case $d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const os=new k;function Ag(){Ke.getLuminanceCoefficients(os);const n=os.x.toFixed(4),e=os.y.toFixed(4),t=os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function Cg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Pg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Tr(n){return n!==""}function oc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ac(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ma(n){return n.replace(Lg,Ig)}const Dg=new Map;function Ig(n,e){let t=ze[e];if(t===void 0){const i=Dg.get(e);if(i!==void 0)t=ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ma(t)}const Ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(n){return n.replace(Ug,Ng)}function Ng(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function kg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===yd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function Fg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ki:case ji:e="ENVMAP_TYPE_CUBE";break;case Rs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Og(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ji:e="ENVMAP_MODE_REFRACTION";break}return e}function Bg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zc:e="ENVMAP_BLENDING_MULTIPLY";break;case Hd:e="ENVMAP_BLENDING_MIX";break;case Gd:e="ENVMAP_BLENDING_ADD";break}return e}function zg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Hg(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=kg(t),c=Fg(t),u=Og(t),h=Bg(t),d=zg(t),p=Rg(t),g=Cg(s),_=r.createProgram();let m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tr).join(`
`),f.length>0&&(f+=`
`)):(m=[cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),f=[cc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Xn?Tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,wg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),o=ma(o),o=oc(o,t),o=ac(o,t),a=ma(a),a=oc(a,t),a=ac(a,t),o=lc(o),a=lc(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===fa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=E+m+o,S=E+f+a,P=ic(r,r.VERTEX_SHADER,b),A=ic(r,r.FRAGMENT_SHADER,S);r.attachShader(_,P),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(C){if(n.debug.checkShaderErrors){const K=r.getProgramInfoLog(_).trim(),V=r.getShaderInfoLog(P).trim(),J=r.getShaderInfoLog(A).trim();let q=!0,Y=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,P,A);else{const j=sc(r,P,"vertex"),W=sc(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+K+`
`+j+`
`+W)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(V===""||J==="")&&(Y=!1);Y&&(C.diagnostics={runnable:q,programLog:K,vertexShader:{log:V,prefix:m},fragmentShader:{log:J,prefix:f}})}r.deleteShader(P),r.deleteShader(A),D=new Ss(r,_),y=Pg(r,_)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,Sg)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let Gg=0;class Vg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Wg(e),t.set(e,i)),i}}class Wg{constructor(e){this.id=Gg++,this.code=e,this.usedTimes=0}}function Xg(n,e,t,i,r,s,o){const a=new Ha,l=new Vg,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,C,K,V){const J=K.fog,q=V.geometry,Y=y.isMeshStandardMaterial?K.environment:null,j=(y.isMeshStandardMaterial?t:e).get(y.envMap||Y),W=j&&j.mapping===Rs?j.image.height:null,oe=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=ue!==void 0?ue.length:0;let F=0;q.morphAttributes.position!==void 0&&(F=1),q.morphAttributes.normal!==void 0&&(F=2),q.morphAttributes.color!==void 0&&(F=3);let le,z,$,he;if(oe){const nt=dn[oe];le=nt.vertexShader,z=nt.fragmentShader}else le=y.vertexShader,z=y.fragmentShader,l.update(y),$=l.getVertexShaderID(y),he=l.getFragmentShaderID(y);const re=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Te=V.isInstancedMesh===!0,He=V.isBatchedMesh===!0,pt=!!y.map,qe=!!y.matcap,_t=!!j,N=!!y.aoMap,Xt=!!y.lightMap,We=!!y.bumpMap,Xe=!!y.normalMap,Ce=!!y.displacementMap,dt=!!y.emissiveMap,Ae=!!y.metalnessMap,w=!!y.roughnessMap,v=y.anisotropy>0,O=y.clearcoat>0,Q=y.dispersion>0,te=y.iridescence>0,Z=y.sheen>0,Ee=y.transmission>0,de=v&&!!y.anisotropyMap,_e=O&&!!y.clearcoatMap,Ye=O&&!!y.clearcoatNormalMap,ne=O&&!!y.clearcoatRoughnessMap,ve=te&&!!y.iridescenceMap,Pe=te&&!!y.iridescenceThicknessMap,Le=Z&&!!y.sheenColorMap,xe=Z&&!!y.sheenRoughnessMap,$e=!!y.specularMap,Be=!!y.specularColorMap,at=!!y.specularIntensityMap,L=Ee&&!!y.transmissionMap,ce=Ee&&!!y.thicknessMap,X=!!y.gradientMap,ee=!!y.alphaMap,ge=y.alphaTest>0,fe=!!y.alphaHash,Ne=!!y.extensions;let mt=Xn;y.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(mt=n.toneMapping);const Rt={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:le,fragmentShader:z,defines:y.defines,customVertexShaderID:$,customFragmentShaderID:he,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:He,batchingColor:He&&V._colorsTexture!==null,instancing:Te,instancingColor:Te&&V.instanceColor!==null,instancingMorph:Te&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:nr,alphaToCoverage:!!y.alphaToCoverage,map:pt,matcap:qe,envMap:_t,envMapMode:_t&&j.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:Xt,bumpMap:We,normalMap:Xe,displacementMap:d&&Ce,emissiveMap:dt,normalMapObjectSpace:Xe&&y.normalMapType===Jd,normalMapTangentSpace:Xe&&y.normalMapType===lu,metalnessMap:Ae,roughnessMap:w,anisotropy:v,anisotropyMap:de,clearcoat:O,clearcoatMap:_e,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ne,dispersion:Q,iridescence:te,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:Z,sheenColorMap:Le,sheenRoughnessMap:xe,specularMap:$e,specularColorMap:Be,specularIntensityMap:at,transmission:Ee,transmissionMap:L,thicknessMap:ce,gradientMap:X,opaque:y.transparent===!1&&y.blending===Xi&&y.alphaToCoverage===!1,alphaMap:ee,alphaTest:ge,alphaHash:fe,combine:y.combine,mapUv:pt&&_(y.map.channel),aoMapUv:N&&_(y.aoMap.channel),lightMapUv:Xt&&_(y.lightMap.channel),bumpMapUv:We&&_(y.bumpMap.channel),normalMapUv:Xe&&_(y.normalMap.channel),displacementMapUv:Ce&&_(y.displacementMap.channel),emissiveMapUv:dt&&_(y.emissiveMap.channel),metalnessMapUv:Ae&&_(y.metalnessMap.channel),roughnessMapUv:w&&_(y.roughnessMap.channel),anisotropyMapUv:de&&_(y.anisotropyMap.channel),clearcoatMapUv:_e&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(y.sheenRoughnessMap.channel),specularMapUv:$e&&_(y.specularMap.channel),specularColorMapUv:Be&&_(y.specularColorMap.channel),specularIntensityMapUv:at&&_(y.specularIntensityMap.channel),transmissionMapUv:L&&_(y.transmissionMap.channel),thicknessMapUv:ce&&_(y.thicknessMap.channel),alphaMapUv:ee&&_(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Xe||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(pt||ee),fog:!!J,useFog:y.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:me,skinning:V.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:F,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:pt&&y.map.isVideoTexture===!0&&Ke.getTransfer(y.map.colorSpace)===it,decodeVideoTextureEmissive:dt&&y.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(y.emissiveMap.colorSpace)===it,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Rn,flipSided:y.side===zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ne&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&y.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function f(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)x.push(C),x.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(E(x,y),b(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function E(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function b(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){const x=g[y.type];let C;if(x){const K=dn[x];C=Ah.clone(K.uniforms)}else C=y.uniforms;return C}function P(y,x){let C;for(let K=0,V=u.length;K<V;K++){const J=u[K];if(J.cacheKey===x){C=J,++C.usedTimes;break}}return C===void 0&&(C=new Hg(n,x,y,s),u.push(C)),C}function A(y){if(--y.usedTimes===0){const x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function T(y){l.remove(y)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:P,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:D}}function $g(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function uc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dc(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,p,g,_,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(h,d,p,g,_,m){const f=o(h,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||qg),i.length>1&&i.sort(d||uc),r.length>1&&r.sort(d||uc)}function u(){for(let h=e,d=n.length;h<d;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Yg(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new dc,n.set(i,[o])):r>=s.length?(o=new dc,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Kg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Oe};break;case"SpotLight":t={position:new k,direction:new k,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function jg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Zg=0;function Jg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qg(n){const e=new Kg,t=jg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const r=new k,s=new st,o=new st;function a(c){let u=0,h=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,E=0,b=0,S=0,P=0,A=0,T=0;c.sort(Jg);for(let y=0,x=c.length;y<x;y++){const C=c[y],K=C.color,V=C.intensity,J=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=K.r*V,h+=K.g*V,d+=K.b*V;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(C.sh.coefficients[Y],V);T++}else if(C.isDirectionalLight){const Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=C.shadow.matrix,E++}i.directional[p]=Y,p++}else if(C.isSpotLight){const Y=e.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(K).multiplyScalar(V),Y.distance=J,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,i.spot[_]=Y;const j=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,j.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[_]=j.matrix,C.castShadow){const W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=q,S++}_++}else if(C.isRectAreaLight){const Y=e.get(C);Y.color.copy(K).multiplyScalar(V),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=Y,m++}else if(C.isPointLight){const Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const j=C.shadow,W=t.get(C);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=C.shadow.matrix,b++}i.point[g]=Y,g++}else if(C.isHemisphereLight){const Y=e.get(C);Y.skyColor.copy(C.color).multiplyScalar(V),Y.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[f]=Y,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==E||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==P||D.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=E,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=P,D.numLightProbes=T,i.version=Zg++)}function l(c,u){let h=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const b=c[f];if(b.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),h++}else if(b.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const S=i.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function hc(n){const e=new Qg(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function e0(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new hc(n),e.set(r,[a])):s>=o.length?(a=new hc(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class t0 extends sr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n0 extends sr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r0=`uniform sampler2D shadow_pass;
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
}`;function s0(n,e,t){let i=new Ga;const r=new Qe,s=new Qe,o=new rt,a=new t0({depthPacking:Zd}),l=new n0,c={},u=t.maxTextureSize,h={[qn]:zt,[zt]:qn,[Rn]:Rn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:i0,fragmentShader:r0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ln;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let f=this.type;this.render=function(A,T,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),x=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),K=n.state;K.setBlending(Wn),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const V=f!==Tn&&this.type===Tn,J=f===Tn&&this.type!==Tn;for(let q=0,Y=A.length;q<Y;q++){const j=A[q],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const oe=W.getFrameExtents();if(r.multiply(oe),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/oe.x),r.x=s.x*oe.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/oe.y),r.y=s.y*oe.y,W.mapSize.y=s.y)),W.map===null||V===!0||J===!0){const Me=this.type!==Tn?{minFilter:Wt,magFilter:Wt}:{};W.map!==null&&W.map.dispose(),W.map=new Yn(r.x,r.y,Me),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ue=W.getViewportCount();for(let Me=0;Me<ue;Me++){const F=W.getViewport(Me);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),K.viewport(o),W.updateMatrices(j,Me),i=W.getFrustum(),S(T,D,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Tn&&E(W,D),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(y,x,C)};function E(A,T){const D=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,D,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,D,p,_,null)}function b(A,T,D,y){let x=null;const C=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)x=C;else if(x=D.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const K=x.uuid,V=T.uuid;let J=c[K];J===void 0&&(J={},c[K]=J);let q=J[V];q===void 0&&(q=x.clone(),J[V]=q,T.addEventListener("dispose",P)),x=q}if(x.visible=T.visible,x.wireframe=T.wireframe,y===Tn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const K=n.properties.get(x);K.light=D}return x}function S(A,T,D,y,x){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===Tn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const V=e.update(A),J=A.material;if(Array.isArray(J)){const q=V.groups;for(let Y=0,j=q.length;Y<j;Y++){const W=q[Y],oe=J[W.materialIndex];if(oe&&oe.visible){const ue=b(A,oe,y,x);A.onBeforeShadow(n,A,T,D,V,ue,W),n.renderBufferDirect(D,null,V,ue,A,W),A.onAfterShadow(n,A,T,D,V,ue,W)}}}else if(J.visible){const q=b(A,J,y,x);A.onBeforeShadow(n,A,T,D,V,q,null),n.renderBufferDirect(D,null,V,q,A,null),A.onAfterShadow(n,A,T,D,V,q,null)}}const K=A.children;for(let V=0,J=K.length;V<J;V++)S(K[V],T,D,y,x)}function P(A){A.target.removeEventListener("dispose",P);for(const D in c){const y=c[D],x=A.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const o0={[Po]:Lo,[Do]:No,[Io]:ko,[Yi]:Uo,[Lo]:Po,[No]:Do,[ko]:Io,[Uo]:Yi};function a0(n,e){function t(){let L=!1;const ce=new rt;let X=null;const ee=new rt(0,0,0,0);return{setMask:function(ge){X!==ge&&!L&&(n.colorMask(ge,ge,ge,ge),X=ge)},setLocked:function(ge){L=ge},setClear:function(ge,fe,Ne,mt,Rt){Rt===!0&&(ge*=mt,fe*=mt,Ne*=mt),ce.set(ge,fe,Ne,mt),ee.equals(ce)===!1&&(n.clearColor(ge,fe,Ne,mt),ee.copy(ce))},reset:function(){L=!1,X=null,ee.set(-1,0,0,0)}}}function i(){let L=!1,ce=!1,X=null,ee=null,ge=null;return{setReversed:function(fe){if(ce!==fe){const Ne=e.get("EXT_clip_control");ce?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const mt=ge;ge=null,this.setClear(mt)}ce=fe},getReversed:function(){return ce},setTest:function(fe){fe?re(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(fe){X!==fe&&!L&&(n.depthMask(fe),X=fe)},setFunc:function(fe){if(ce&&(fe=o0[fe]),ee!==fe){switch(fe){case Po:n.depthFunc(n.NEVER);break;case Lo:n.depthFunc(n.ALWAYS);break;case Do:n.depthFunc(n.LESS);break;case Yi:n.depthFunc(n.LEQUAL);break;case Io:n.depthFunc(n.EQUAL);break;case Uo:n.depthFunc(n.GEQUAL);break;case No:n.depthFunc(n.GREATER);break;case ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=fe}},setLocked:function(fe){L=fe},setClear:function(fe){ge!==fe&&(ce&&(fe=1-fe),n.clearDepth(fe),ge=fe)},reset:function(){L=!1,X=null,ee=null,ge=null,ce=!1}}}function r(){let L=!1,ce=null,X=null,ee=null,ge=null,fe=null,Ne=null,mt=null,Rt=null;return{setTest:function(nt){L||(nt?re(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(nt){ce!==nt&&!L&&(n.stencilMask(nt),ce=nt)},setFunc:function(nt,Zt,vn){(X!==nt||ee!==Zt||ge!==vn)&&(n.stencilFunc(nt,Zt,vn),X=nt,ee=Zt,ge=vn)},setOp:function(nt,Zt,vn){(fe!==nt||Ne!==Zt||mt!==vn)&&(n.stencilOp(nt,Zt,vn),fe=nt,Ne=Zt,mt=vn)},setLocked:function(nt){L=nt},setClear:function(nt){Rt!==nt&&(n.clearStencil(nt),Rt=nt)},reset:function(){L=!1,ce=null,X=null,ee=null,ge=null,fe=null,Ne=null,mt=null,Rt=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,b=null,S=null,P=null,A=null,T=new Oe(0,0,0),D=0,y=!1,x=null,C=null,K=null,V=null,J=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,j=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=j>=2);let oe=null,ue={};const Me=n.getParameter(n.SCISSOR_BOX),F=n.getParameter(n.VIEWPORT),le=new rt().fromArray(Me),z=new rt().fromArray(F);function $(L,ce,X,ee){const ge=new Uint8Array(4),fe=n.createTexture();n.bindTexture(L,fe),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<X;Ne++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ce+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return fe}const he={};he[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(n.DEPTH_TEST),o.setFunc(Yi),We(!1),Xe(vl),re(n.CULL_FACE),N(Wn);function re(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function me(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Te(L,ce){return h[L]!==ce?(n.bindFramebuffer(L,ce),h[L]=ce,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ce),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function He(L,ce){let X=p,ee=!1;if(L){X=d.get(ce),X===void 0&&(X=[],d.set(ce,X));const ge=L.textures;if(X.length!==ge.length||X[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Ne=ge.length;fe<Ne;fe++)X[fe]=n.COLOR_ATTACHMENT0+fe;X.length=ge.length,ee=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ee=!0);ee&&n.drawBuffers(X)}function pt(L){return g!==L?(n.useProgram(L),g=L,!0):!1}const qe={[ci]:n.FUNC_ADD,[Ed]:n.FUNC_SUBTRACT,[wd]:n.FUNC_REVERSE_SUBTRACT};qe[Td]=n.MIN,qe[Ad]=n.MAX;const _t={[Rd]:n.ZERO,[Cd]:n.ONE,[Pd]:n.SRC_COLOR,[Ro]:n.SRC_ALPHA,[kd]:n.SRC_ALPHA_SATURATE,[Ud]:n.DST_COLOR,[Dd]:n.DST_ALPHA,[Ld]:n.ONE_MINUS_SRC_COLOR,[Co]:n.ONE_MINUS_SRC_ALPHA,[Nd]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Fd]:n.CONSTANT_COLOR,[Od]:n.ONE_MINUS_CONSTANT_COLOR,[Bd]:n.CONSTANT_ALPHA,[zd]:n.ONE_MINUS_CONSTANT_ALPHA};function N(L,ce,X,ee,ge,fe,Ne,mt,Rt,nt){if(L===Wn){_===!0&&(me(n.BLEND),_=!1);return}if(_===!1&&(re(n.BLEND),_=!0),L!==bd){if(L!==m||nt!==y){if((f!==ci||S!==ci)&&(n.blendEquation(n.FUNC_ADD),f=ci,S=ci),nt)switch(L){case Xi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFunc(n.ONE,n.ONE);break;case xl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ml:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ao:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case xl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ml:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,b=null,P=null,A=null,T.set(0,0,0),D=0,m=L,y=nt}return}ge=ge||ce,fe=fe||X,Ne=Ne||ee,(ce!==f||ge!==S)&&(n.blendEquationSeparate(qe[ce],qe[ge]),f=ce,S=ge),(X!==E||ee!==b||fe!==P||Ne!==A)&&(n.blendFuncSeparate(_t[X],_t[ee],_t[fe],_t[Ne]),E=X,b=ee,P=fe,A=Ne),(mt.equals(T)===!1||Rt!==D)&&(n.blendColor(mt.r,mt.g,mt.b,Rt),T.copy(mt),D=Rt),m=L,y=!1}function Xt(L,ce){L.side===Rn?me(n.CULL_FACE):re(n.CULL_FACE);let X=L.side===zt;ce&&(X=!X),We(X),L.blending===Xi&&L.transparent===!1?N(Wn):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const ee=L.stencilWrite;a.setTest(ee),ee&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(L){x!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),x=L)}function Xe(L){L!==Md?(re(n.CULL_FACE),L!==C&&(L===vl?n.cullFace(n.BACK):L===Sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),C=L}function Ce(L){L!==K&&(Y&&n.lineWidth(L),K=L)}function dt(L,ce,X){L?(re(n.POLYGON_OFFSET_FILL),(V!==ce||J!==X)&&(n.polygonOffset(ce,X),V=ce,J=X)):me(n.POLYGON_OFFSET_FILL)}function Ae(L){L?re(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function w(L){L===void 0&&(L=n.TEXTURE0+q-1),oe!==L&&(n.activeTexture(L),oe=L)}function v(L,ce,X){X===void 0&&(oe===null?X=n.TEXTURE0+q-1:X=oe);let ee=ue[X];ee===void 0&&(ee={type:void 0,texture:void 0},ue[X]=ee),(ee.type!==L||ee.texture!==ce)&&(oe!==X&&(n.activeTexture(X),oe=X),n.bindTexture(L,ce||he[L]),ee.type=L,ee.texture=ce)}function O(){const L=ue[oe];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ye(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(L){le.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),le.copy(L))}function xe(L){z.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),z.copy(L))}function $e(L,ce){let X=c.get(ce);X===void 0&&(X=new WeakMap,c.set(ce,X));let ee=X.get(L);ee===void 0&&(ee=n.getUniformBlockIndex(ce,L.name),X.set(L,ee))}function Be(L,ce){const ee=c.get(ce).get(L);l.get(ce)!==ee&&(n.uniformBlockBinding(ce,ee,L.__bindingPointIndex),l.set(ce,ee))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,ue={},h={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,E=null,b=null,S=null,P=null,A=null,T=new Oe(0,0,0),D=0,y=!1,x=null,C=null,K=null,V=null,J=null,le.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:me,bindFramebuffer:Te,drawBuffers:He,useProgram:pt,setBlending:N,setMaterial:Xt,setFlipSided:We,setCullFace:Xe,setLineWidth:Ce,setPolygonOffset:dt,setScissorTest:Ae,activeTexture:w,bindTexture:v,unbindTexture:O,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:ve,texImage3D:Pe,updateUBOMapping:$e,uniformBlockBinding:Be,texStorage2D:Ye,texStorage3D:ne,texSubImage2D:Z,texSubImage3D:Ee,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Le,viewport:xe,reset:at}}function fc(n,e,t,i){const r=l0(i);switch(t){case nu:return n*e;case ru:return n*e;case su:return n*e*2;case ka:return n*e/r.components*r.byteLength;case Fa:return n*e/r.components*r.byteLength;case ou:return n*e*2/r.components*r.byteLength;case Oa:return n*e*2/r.components*r.byteLength;case iu:return n*e*3/r.components*r.byteLength;case sn:return n*e*4/r.components*r.byteLength;case Ba:return n*e*4/r.components*r.byteLength;case gs:case _s:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vs:case xs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:case Wo:return Math.max(n,16)*Math.max(e,8)/4;case Ho:case Vo:return Math.max(n,8)*Math.max(e,8)/2;case Xo:case $o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ea:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ta:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case na:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ia:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ra:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case sa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case aa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ms:case la:case ca:return Math.ceil(n/4)*Math.ceil(e/4)*16;case au:case ua:return Math.ceil(n/4)*Math.ceil(e/4)*8;case da:case ha:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l0(n){switch(n){case pn:case Qc:return{byteLength:1,components:1};case Rr:case eu:case Dr:return{byteLength:2,components:1};case Ua:case Na:return{byteLength:2,components:4};case pi:case Ia:case fn:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function c0(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return p?new OffscreenCanvas(w,v):ws("canvas")}function _(w,v,O){let Q=1;const te=Ae(w);if((te.width>O||te.height>O)&&(Q=O/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Z=Math.floor(Q*te.width),Ee=Math.floor(Q*te.height);h===void 0&&(h=g(Z,Ee));const de=v?g(Z,Ee):h;return de.width=Z,de.height=Ee,de.getContext("2d").drawImage(w,0,0,Z,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+Ee+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){n.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,v,O,Q,te=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Z=v;if(v===n.RED&&(O===n.FLOAT&&(Z=n.R32F),O===n.HALF_FLOAT&&(Z=n.R16F),O===n.UNSIGNED_BYTE&&(Z=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.R8UI),O===n.UNSIGNED_SHORT&&(Z=n.R16UI),O===n.UNSIGNED_INT&&(Z=n.R32UI),O===n.BYTE&&(Z=n.R8I),O===n.SHORT&&(Z=n.R16I),O===n.INT&&(Z=n.R32I)),v===n.RG&&(O===n.FLOAT&&(Z=n.RG32F),O===n.HALF_FLOAT&&(Z=n.RG16F),O===n.UNSIGNED_BYTE&&(Z=n.RG8)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RG8UI),O===n.UNSIGNED_SHORT&&(Z=n.RG16UI),O===n.UNSIGNED_INT&&(Z=n.RG32UI),O===n.BYTE&&(Z=n.RG8I),O===n.SHORT&&(Z=n.RG16I),O===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),O===n.UNSIGNED_INT&&(Z=n.RGB32UI),O===n.BYTE&&(Z=n.RGB8I),O===n.SHORT&&(Z=n.RGB16I),O===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),O===n.UNSIGNED_INT&&(Z=n.RGBA32UI),O===n.BYTE&&(Z=n.RGBA8I),O===n.SHORT&&(Z=n.RGBA16I),O===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),v===n.RGBA){const Ee=te?Cs:Ke.getTransfer(Q);O===n.FLOAT&&(Z=n.RGBA32F),O===n.HALF_FLOAT&&(Z=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Z=Ee===it?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function S(w,v){let O;return w?v===null||v===pi||v===Zi?O=n.DEPTH24_STENCIL8:v===fn?O=n.DEPTH32F_STENCIL8:v===Rr&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===pi||v===Zi?O=n.DEPTH_COMPONENT24:v===fn?O=n.DEPTH_COMPONENT32F:v===Rr&&(O=n.DEPTH_COMPONENT16),O}function P(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Wt&&w.minFilter!==hn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function A(w){const v=w.target;v.removeEventListener("dispose",A),D(v),v.isVideoTexture&&u.delete(v)}function T(w){const v=w.target;v.removeEventListener("dispose",T),x(v)}function D(w){const v=i.get(w);if(v.__webglInit===void 0)return;const O=w.source,Q=d.get(O);if(Q){const te=Q[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&y(w),Object.keys(Q).length===0&&d.delete(O)}i.remove(w)}function y(w){const v=i.get(w);n.deleteTexture(v.__webglTexture);const O=w.source,Q=d.get(O);delete Q[v.__cacheKey],o.memory.textures--}function x(w){const v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let te=0;te<v.__webglFramebuffer[Q].length;te++)n.deleteFramebuffer(v.__webglFramebuffer[Q][te]);else n.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)n.deleteFramebuffer(v.__webglFramebuffer[Q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const O=w.textures;for(let Q=0,te=O.length;Q<te;Q++){const Z=i.get(O[Q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(O[Q])}i.remove(w)}let C=0;function K(){C=0}function V(){const w=C;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),C+=1,w}function J(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function q(w,v){const O=i.get(w);if(w.isVideoTexture&&Ce(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){const Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(O,w,v);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function Y(w,v){const O=i.get(w);if(w.version>0&&O.__version!==w.version){z(O,w,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function j(w,v){const O=i.get(w);if(w.version>0&&O.__version!==w.version){z(O,w,v);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function W(w,v){const O=i.get(w);if(w.version>0&&O.__version!==w.version){$(O,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}const oe={[Bo]:n.REPEAT,[rn]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},ue={[Wt]:n.NEAREST,[Kd]:n.NEAREST_MIPMAP_NEAREST,[zr]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[Os]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},Me={[Qd]:n.NEVER,[sh]:n.ALWAYS,[eh]:n.LESS,[cu]:n.LEQUAL,[th]:n.EQUAL,[rh]:n.GEQUAL,[nh]:n.GREATER,[ih]:n.NOTEQUAL};function F(w,v){if(v.type===fn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===hn||v.magFilter===Os||v.magFilter===zr||v.magFilter===hi||v.minFilter===hn||v.minFilter===Os||v.minFilter===zr||v.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,oe[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,oe[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,oe[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ue[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ue[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Wt||v.minFilter!==zr&&v.minFilter!==hi||v.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function le(w,v){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",A));const Q=v.source;let te=d.get(Q);te===void 0&&(te={},d.set(Q,te));const Z=J(v);if(Z!==w.__cacheKey){te[Z]===void 0&&(te[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),te[Z].usedTimes++;const Ee=te[w.__cacheKey];Ee!==void 0&&(te[w.__cacheKey].usedTimes--,Ee.usedTimes===0&&y(v)),w.__cacheKey=Z,w.__webglTexture=te[Z].texture}return O}function z(w,v,O){let Q=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=n.TEXTURE_3D);const te=le(w,v),Z=v.source;t.bindTexture(Q,w.__webglTexture,n.TEXTURE0+O);const Ee=i.get(Z);if(Z.version!==Ee.__version||te===!0){t.activeTexture(n.TEXTURE0+O);const de=Ke.getPrimaries(Ke.workingColorSpace),_e=v.colorSpace===Gn?null:Ke.getPrimaries(v.colorSpace),Ye=v.colorSpace===Gn||de===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ne=_(v.image,!1,r.maxTextureSize);ne=dt(v,ne);const ve=s.convert(v.format,v.colorSpace),Pe=s.convert(v.type);let Le=b(v.internalFormat,ve,Pe,v.colorSpace,v.isVideoTexture);F(Q,v);let xe;const $e=v.mipmaps,Be=v.isVideoTexture!==!0,at=Ee.__version===void 0||te===!0,L=Z.dataReady,ce=P(v,ne);if(v.isDepthTexture)Le=S(v.format===Ji,v.type),at&&(Be?t.texStorage2D(n.TEXTURE_2D,1,Le,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Le,ne.width,ne.height,0,ve,Pe,null));else if(v.isDataTexture)if($e.length>0){Be&&at&&t.texStorage2D(n.TEXTURE_2D,ce,Le,$e[0].width,$e[0].height);for(let X=0,ee=$e.length;X<ee;X++)xe=$e[X],Be?L&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,xe.width,xe.height,ve,Pe,xe.data):t.texImage2D(n.TEXTURE_2D,X,Le,xe.width,xe.height,0,ve,Pe,xe.data);v.generateMipmaps=!1}else Be?(at&&t.texStorage2D(n.TEXTURE_2D,ce,Le,ne.width,ne.height),L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ve,Pe,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Le,ne.width,ne.height,0,ve,Pe,ne.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Be&&at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Le,$e[0].width,$e[0].height,ne.depth);for(let X=0,ee=$e.length;X<ee;X++)if(xe=$e[X],v.format!==sn)if(ve!==null)if(Be){if(L)if(v.layerUpdates.size>0){const ge=fc(xe.width,xe.height,v.format,v.type);for(const fe of v.layerUpdates){const Ne=xe.data.subarray(fe*ge/xe.data.BYTES_PER_ELEMENT,(fe+1)*ge/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,fe,xe.width,xe.height,1,ve,Ne)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xe.width,xe.height,ne.depth,ve,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Le,xe.width,xe.height,ne.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,xe.width,xe.height,ne.depth,ve,Pe,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Le,xe.width,xe.height,ne.depth,0,ve,Pe,xe.data)}else{Be&&at&&t.texStorage2D(n.TEXTURE_2D,ce,Le,$e[0].width,$e[0].height);for(let X=0,ee=$e.length;X<ee;X++)xe=$e[X],v.format!==sn?ve!==null?Be?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Le,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?L&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,xe.width,xe.height,ve,Pe,xe.data):t.texImage2D(n.TEXTURE_2D,X,Le,xe.width,xe.height,0,ve,Pe,xe.data)}else if(v.isDataArrayTexture)if(Be){if(at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Le,ne.width,ne.height,ne.depth),L)if(v.layerUpdates.size>0){const X=fc(ne.width,ne.height,v.format,v.type);for(const ee of v.layerUpdates){const ge=ne.data.subarray(ee*X/ne.data.BYTES_PER_ELEMENT,(ee+1)*X/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ne.width,ne.height,1,ve,Pe,ge)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,Pe,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,ne.width,ne.height,ne.depth,0,ve,Pe,ne.data);else if(v.isData3DTexture)Be?(at&&t.texStorage3D(n.TEXTURE_3D,ce,Le,ne.width,ne.height,ne.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,Pe,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Le,ne.width,ne.height,ne.depth,0,ve,Pe,ne.data);else if(v.isFramebufferTexture){if(at)if(Be)t.texStorage2D(n.TEXTURE_2D,ce,Le,ne.width,ne.height);else{let X=ne.width,ee=ne.height;for(let ge=0;ge<ce;ge++)t.texImage2D(n.TEXTURE_2D,ge,Le,X,ee,0,ve,Pe,null),X>>=1,ee>>=1}}else if($e.length>0){if(Be&&at){const X=Ae($e[0]);t.texStorage2D(n.TEXTURE_2D,ce,Le,X.width,X.height)}for(let X=0,ee=$e.length;X<ee;X++)xe=$e[X],Be?L&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ve,Pe,xe):t.texImage2D(n.TEXTURE_2D,X,Le,ve,Pe,xe);v.generateMipmaps=!1}else if(Be){if(at){const X=Ae(ne);t.texStorage2D(n.TEXTURE_2D,ce,Le,X.width,X.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Pe,ne)}else t.texImage2D(n.TEXTURE_2D,0,Le,ve,Pe,ne);m(v)&&f(Q),Ee.__version=Z.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function $(w,v,O){if(v.image.length!==6)return;const Q=le(w,v),te=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+O);const Z=i.get(te);if(te.version!==Z.__version||Q===!0){t.activeTexture(n.TEXTURE0+O);const Ee=Ke.getPrimaries(Ke.workingColorSpace),de=v.colorSpace===Gn?null:Ke.getPrimaries(v.colorSpace),_e=v.colorSpace===Gn||Ee===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Ye=v.isCompressedTexture||v.image[0].isCompressedTexture,ne=v.image[0]&&v.image[0].isDataTexture,ve=[];for(let ee=0;ee<6;ee++)!Ye&&!ne?ve[ee]=_(v.image[ee],!0,r.maxCubemapSize):ve[ee]=ne?v.image[ee].image:v.image[ee],ve[ee]=dt(v,ve[ee]);const Pe=ve[0],Le=s.convert(v.format,v.colorSpace),xe=s.convert(v.type),$e=b(v.internalFormat,Le,xe,v.colorSpace),Be=v.isVideoTexture!==!0,at=Z.__version===void 0||Q===!0,L=te.dataReady;let ce=P(v,Pe);F(n.TEXTURE_CUBE_MAP,v);let X;if(Ye){Be&&at&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,$e,Pe.width,Pe.height);for(let ee=0;ee<6;ee++){X=ve[ee].mipmaps;for(let ge=0;ge<X.length;ge++){const fe=X[ge];v.format!==sn?Le!==null?Be?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,fe.width,fe.height,Le,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,$e,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,0,0,fe.width,fe.height,Le,xe,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge,$e,fe.width,fe.height,0,Le,xe,fe.data)}}}else{if(X=v.mipmaps,Be&&at){X.length>0&&ce++;const ee=Ae(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,$e,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ne){Be?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ve[ee].width,ve[ee].height,Le,xe,ve[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$e,ve[ee].width,ve[ee].height,0,Le,xe,ve[ee].data);for(let ge=0;ge<X.length;ge++){const Ne=X[ge].image[ee].image;Be?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,Ne.width,Ne.height,Le,xe,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,$e,Ne.width,Ne.height,0,Le,xe,Ne.data)}}else{Be?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Le,xe,ve[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,$e,Le,xe,ve[ee]);for(let ge=0;ge<X.length;ge++){const fe=X[ge];Be?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,0,0,Le,xe,fe.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ge+1,$e,Le,xe,fe.image[ee])}}}m(v)&&f(n.TEXTURE_CUBE_MAP),Z.__version=te.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function he(w,v,O,Q,te,Z){const Ee=s.convert(O.format,O.colorSpace),de=s.convert(O.type),_e=b(O.internalFormat,Ee,de,O.colorSpace),Ye=i.get(v),ne=i.get(O);if(ne.__renderTarget=v,!Ye.__hasExternalTextures){const ve=Math.max(1,v.width>>Z),Pe=Math.max(1,v.height>>Z);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,_e,ve,Pe,v.depth,0,Ee,de,null):t.texImage2D(te,Z,_e,ve,Pe,0,Ee,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Xe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,te,ne.__webglTexture,0,We(v)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,te,ne.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(w,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){const Q=v.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,Z=S(v.stencilBuffer,te),Ee=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=We(v);Xe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,Z,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Z,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Z,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,w)}else{const Q=v.textures;for(let te=0;te<Q.length;te++){const Z=Q[te],Ee=s.convert(Z.format,Z.colorSpace),de=s.convert(Z.type),_e=b(Z.internalFormat,Ee,de,Z.colorSpace),Ye=We(v);O&&Xe(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,_e,v.width,v.height):Xe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye,_e,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,_e,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(v.depthTexture);Q.__renderTarget=v,(!Q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);const te=Q.__webglTexture,Z=We(v);if(v.depthTexture.format===$i)Xe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(v.depthTexture.format===Ji)Xe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Te(w){const v=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const Q=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){const te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=Q}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");me(v.__webglFramebuffer,w)}else if(O){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=n.createRenderbuffer(),re(v.__webglDepthbuffer[Q],w,!1);else{const te=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),re(v.__webglDepthbuffer,w,!1);else{const Q=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(w,v,O){const Q=i.get(w);v!==void 0&&he(Q.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Te(w)}function pt(w){const v=w.texture,O=i.get(w),Q=i.get(v);w.addEventListener("dispose",T);const te=w.textures,Z=w.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=v.version,o.memory.textures++),Z){O.__webglFramebuffer=[];for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[de]=[];for(let _e=0;_e<v.mipmaps.length;_e++)O.__webglFramebuffer[de][_e]=n.createFramebuffer()}else O.__webglFramebuffer[de]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)O.__webglFramebuffer[de]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let de=0,_e=te.length;de<_e;de++){const Ye=i.get(te[de]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Xe(w)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<te.length;de++){const _e=te[de];O.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[de]);const Ye=s.convert(_e.format,_e.colorSpace),ne=s.convert(_e.type),ve=b(_e.internalFormat,Ye,ne,_e.colorSpace,w.isXRRenderTarget===!0),Pe=We(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,ve,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,O.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),re(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),F(n.TEXTURE_CUBE_MAP,v);for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0)for(let _e=0;_e<v.mipmaps.length;_e++)he(O.__webglFramebuffer[de][_e],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else he(O.__webglFramebuffer[de],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(v)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,_e=te.length;de<_e;de++){const Ye=te[de],ne=i.get(Ye);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),F(n.TEXTURE_2D,Ye),he(O.__webglFramebuffer,w,Ye,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),m(Ye)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,Q.__webglTexture),F(de,v),v.mipmaps&&v.mipmaps.length>0)for(let _e=0;_e<v.mipmaps.length;_e++)he(O.__webglFramebuffer[_e],w,v,n.COLOR_ATTACHMENT0,de,_e);else he(O.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,de,0);m(v)&&f(de),t.unbindTexture()}w.depthBuffer&&Te(w)}function qe(w){const v=w.textures;for(let O=0,Q=v.length;O<Q;O++){const te=v[O];if(m(te)){const Z=E(w),Ee=i.get(te).__webglTexture;t.bindTexture(Z,Ee),f(Z),t.unbindTexture()}}}const _t=[],N=[];function Xt(w){if(w.samples>0){if(Xe(w)===!1){const v=w.textures,O=w.width,Q=w.height;let te=n.COLOR_BUFFER_BIT;const Z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(w),de=v.length>1;if(de)for(let _e=0;_e<v.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let _e=0;_e<v.length;_e++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const Ye=i.get(v[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,O,Q,0,0,O,Q,te,n.NEAREST),l===!0&&(_t.length=0,N.length=0,_t.push(n.COLOR_ATTACHMENT0+_e),w.depthBuffer&&w.resolveDepthBuffer===!1&&(_t.push(Z),N.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<v.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const Ye=i.get(v[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function We(w){return Math.min(r.maxSamples,w.samples)}function Xe(w){const v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ce(w){const v=o.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function dt(w,v){const O=w.colorSpace,Q=w.format,te=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==nr&&O!==Gn&&(Ke.getTransfer(O)===it?(Q!==sn||te!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function Ae(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=K,this.setTexture2D=q,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=He,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Xe}function u0(n,e){function t(i,r=Gn){let s;const o=Ke.getTransfer(r);if(i===pn)return n.UNSIGNED_BYTE;if(i===Ua)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Na)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qc)return n.BYTE;if(i===eu)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===Ia)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===fn)return n.FLOAT;if(i===Dr)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===sn)return n.RGBA;if(i===ru)return n.LUMINANCE;if(i===su)return n.LUMINANCE_ALPHA;if(i===$i)return n.DEPTH_COMPONENT;if(i===Ji)return n.DEPTH_STENCIL;if(i===ka)return n.RED;if(i===Fa)return n.RED_INTEGER;if(i===ou)return n.RG;if(i===Oa)return n.RG_INTEGER;if(i===Ba)return n.RGBA_INTEGER;if(i===gs||i===_s||i===vs||i===xs)if(o===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===gs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===gs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_s)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Go||i===Vo||i===Wo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ho)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Go)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===$o||i===qo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xo||i===$o)return o===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===qo)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yo||i===Ko||i===jo||i===Zo||i===Jo||i===Qo||i===ea||i===ta||i===na||i===ia||i===ra||i===sa||i===oa||i===aa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Yo)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ko)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jo)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zo)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jo)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ta)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===na)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ia)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ra)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sa)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oa)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===aa)return o===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ms||i===la||i===ca)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ms)return o===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===la)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ca)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===au||i===ua||i===da||i===ha)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ms)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ua)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ha)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class d0 extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class At extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const h0={type:"move"};class po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const f0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p0=`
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

}`;class m0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new It,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Dn({vertexShader:f0,fragmentShader:p0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g0 extends ir{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null;const _=new m0,m=t.getContextAttributes();let f=null,E=null;const b=[],S=[],P=new Qe;let A=null;const T=new Bt;T.viewport=new rt;const D=new Bt;D.viewport=new rt;const y=[T,D],x=new d0;let C=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=b[z];return $===void 0&&($=new po,b[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=b[z];return $===void 0&&($=new po,b[z]=$),$.getGripSpace()},this.getHand=function(z){let $=b[z];return $===void 0&&($=new po,b[z]=$),$.getHandSpace()};function V(z){const $=S.indexOf(z.inputSource);if($===-1)return;const he=b[$];he!==void 0&&(he.update(z.inputSource,z.frame,c||o),he.dispatchEvent({type:z.type,data:z.inputSource}))}function J(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",q);for(let z=0;z<b.length;z++){const $=S[z];$!==null&&(S[z]=null,b[z].disconnect($))}C=null,K=null,_.reset(),e.setRenderTarget(f),p=null,d=null,h=null,r=null,E=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",J),r.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){const $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Yn(p.framebufferWidth,p.framebufferHeight,{format:sn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let $=null,he=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=m.stencil?Ji:$i,he=m.stencil?Zi:pi);const me={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Yn(d.textureWidth,d.textureHeight,{format:sn,type:pn,depthTexture:new Mu(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(z){for(let $=0;$<z.removed.length;$++){const he=z.removed[$],re=S.indexOf(he);re>=0&&(S[re]=null,b[re].disconnect(he))}for(let $=0;$<z.added.length;$++){const he=z.added[$];let re=S.indexOf(he);if(re===-1){for(let Te=0;Te<b.length;Te++)if(Te>=S.length){S.push(he),re=Te;break}else if(S[Te]===null){S[Te]=he,re=Te;break}if(re===-1)break}const me=b[re];me&&me.connect(he)}}const Y=new k,j=new k;function W(z,$,he){Y.setFromMatrixPosition($.matrixWorld),j.setFromMatrixPosition(he.matrixWorld);const re=Y.distanceTo(j),me=$.projectionMatrix.elements,Te=he.projectionMatrix.elements,He=me[14]/(me[10]-1),pt=me[14]/(me[10]+1),qe=(me[9]+1)/me[5],_t=(me[9]-1)/me[5],N=(me[8]-1)/me[0],Xt=(Te[8]+1)/Te[0],We=He*N,Xe=He*Xt,Ce=re/(-N+Xt),dt=Ce*-N;if($.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(dt),z.translateZ(Ce),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),me[10]===-1)z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Ae=He+Ce,w=pt+Ce,v=We-dt,O=Xe+(re-dt),Q=qe*pt/w*Ae,te=_t*pt/w*Ae;z.projectionMatrix.makePerspective(v,O,Q,te,Ae,w),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function oe(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let $=z.near,he=z.far;_.texture!==null&&(_.depthNear>0&&($=_.depthNear),_.depthFar>0&&(he=_.depthFar)),x.near=D.near=T.near=$,x.far=D.far=T.far=he,(C!==x.near||K!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,K=x.far),T.layers.mask=z.layers.mask|2,D.layers.mask=z.layers.mask|4,x.layers.mask=T.layers.mask|D.layers.mask;const re=z.parent,me=x.cameras;oe(x,re);for(let Te=0;Te<me.length;Te++)oe(me[Te],re);me.length===2?W(x,T,D):x.projectionMatrix.copy(T.projectionMatrix),ue(z,x,re)};function ue(z,$,he){he===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(he.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=pa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let Me=null;function F(z,$){if(u=$.getViewerPose(c||o),g=$,u!==null){const he=u.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let re=!1;he.length!==x.cameras.length&&(x.cameras.length=0,re=!0);for(let Te=0;Te<he.length;Te++){const He=he[Te];let pt=null;if(p!==null)pt=p.getViewport(He);else{const _t=h.getViewSubImage(d,He);pt=_t.viewport,Te===0&&(e.setRenderTargetTextures(E,_t.colorTexture,d.ignoreDepthValues?void 0:_t.depthStencilTexture),e.setRenderTarget(E))}let qe=y[Te];qe===void 0&&(qe=new Bt,qe.layers.enable(Te),qe.viewport=new rt,y[Te]=qe),qe.matrix.fromArray(He.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(He.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(pt.x,pt.y,pt.width,pt.height),Te===0&&(x.matrix.copy(qe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),re===!0&&x.cameras.push(qe)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")){const Te=h.getDepthInformation(he[0]);Te&&Te.isValid&&Te.texture&&_.init(e,Te,r.renderState)}}for(let he=0;he<b.length;he++){const re=S[he],me=b[he];re!==null&&me!==void 0&&me.update(re,$,c||o)}Me&&Me(z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const le=new xu;le.setAnimationLoop(F),this.setAnimationLoop=function(z){Me=z},this.dispose=function(){}}}const si=new mn,_0=new st;function v0(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,gu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,E,b,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,E,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=e.get(f),b=E.envMap,S=E.envMapRotation;b&&(m.envMap.value=b,si.copy(S),si.x*=-1,si.y*=-1,si.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(_0.makeRotationFromEuler(si)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function x0(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,b){const S=b.program;i.uniformBlockBinding(E,S)}function c(E,b){let S=r[E.id];S===void 0&&(g(E),S=u(E),r[E.id]=S,E.addEventListener("dispose",m));const P=b.program;i.updateUBOMapping(E,P);const A=e.render.frame;s[E.id]!==A&&(d(E),s[E.id]=A)}function u(E){const b=h();E.__bindingPointIndex=b;const S=n.createBuffer(),P=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const b=r[E.id],S=E.uniforms,P=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,T=S.length;A<T;A++){const D=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,x=D.length;y<x;y++){const C=D[y];if(p(C,A,y,P)===!0){const K=C.__offset,V=Array.isArray(C.value)?C.value:[C.value];let J=0;for(let q=0;q<V.length;q++){const Y=V[q],j=_(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,K+J,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,J),J+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,K,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,b,S,P){const A=E.value,T=b+"_"+S;if(P[T]===void 0)return typeof A=="number"||typeof A=="boolean"?P[T]=A:P[T]=A.clone(),!0;{const D=P[T];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return P[T]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(E){const b=E.uniforms;let S=0;const P=16;for(let T=0,D=b.length;T<D;T++){const y=Array.isArray(b[T])?b[T]:[b[T]];for(let x=0,C=y.length;x<C;x++){const K=y[x],V=Array.isArray(K.value)?K.value:[K.value];for(let J=0,q=V.length;J<q;J++){const Y=V[J],j=_(Y),W=S%P,oe=W%j.boundary,ue=W+oe;S+=oe,ue!==0&&P-ue<j.storage&&(S+=P-ue),K.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=S,S+=j.storage}}}const A=S%P;return A>0&&(S+=P-A),E.__size=S,E.__cache={},this}function _(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function m(E){const b=E.target;b.removeEventListener("dispose",m);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(const E in r)n.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}class wu{constructor(e={}){const{canvas:t=ah(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=Xn,this.toneMappingExposure=1;const S=this;let P=!1,A=0,T=0,D=null,y=-1,x=null;const C=new rt,K=new rt;let V=null;const J=new Oe(0);let q=0,Y=t.width,j=t.height,W=1,oe=null,ue=null;const Me=new rt(0,0,Y,j),F=new rt(0,0,Y,j);let le=!1;const z=new Ga;let $=!1,he=!1;const re=new st,me=new st,Te=new k,He=new rt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function _t(){return D===null?W:1}let N=i;function Xt(M,I){return t.getContext(M,I)}try{const M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${La}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",fe,!1),N===null){const I="webgl2";if(N=Xt(I,M),N===null)throw Xt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let We,Xe,Ce,dt,Ae,w,v,O,Q,te,Z,Ee,de,_e,Ye,ne,ve,Pe,Le,xe,$e,Be,at,L;function ce(){We=new wm(N),We.init(),Be=new u0(N,We),Xe=new xm(N,We,e,Be),Ce=new a0(N,We),Xe.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),dt=new Rm(N),Ae=new $g,w=new c0(N,We,Ce,Ae,Xe,Be,dt),v=new Sm(S),O=new Em(S),Q=new Uh(N),at=new _m(N,Q),te=new Tm(N,Q,dt,at),Z=new Pm(N,te,Q,dt),Le=new Cm(N,Xe,w),ne=new Mm(Ae),Ee=new Xg(S,v,O,We,Xe,at,ne),de=new v0(S,Ae),_e=new Yg,Ye=new e0(We),Pe=new gm(S,v,O,Ce,Z,p,l),ve=new s0(S,Z,Xe),L=new x0(N,dt,Xe,Ce),xe=new vm(N,We,dt),$e=new Am(N,We,dt),dt.programs=Ee.programs,S.capabilities=Xe,S.extensions=We,S.properties=Ae,S.renderLists=_e,S.shadowMap=ve,S.state=Ce,S.info=dt}ce();const X=new g0(S,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const M=We.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=We.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(Y,j,!1))},this.getSize=function(M){return M.set(Y,j)},this.setSize=function(M,I,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=M,j=I,t.width=Math.floor(M*W),t.height=Math.floor(I*W),H===!0&&(t.style.width=M+"px",t.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(Y*W,j*W).floor()},this.setDrawingBufferSize=function(M,I,H){Y=M,j=I,W=H,t.width=Math.floor(M*H),t.height=Math.floor(I*H),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(Me)},this.setViewport=function(M,I,H,G){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,I,H,G),Ce.viewport(C.copy(Me).multiplyScalar(W).round())},this.getScissor=function(M){return M.copy(F)},this.setScissor=function(M,I,H,G){M.isVector4?F.set(M.x,M.y,M.z,M.w):F.set(M,I,H,G),Ce.scissor(K.copy(F).multiplyScalar(W).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(M){Ce.setScissorTest(le=M)},this.setOpaqueSort=function(M){oe=M},this.setTransparentSort=function(M){ue=M},this.getClearColor=function(M){return M.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(M=!0,I=!0,H=!0){let G=0;if(M){let U=!1;if(D!==null){const ie=D.texture.format;U=ie===Ba||ie===Oa||ie===Fa}if(U){const ie=D.texture.type,pe=ie===pn||ie===pi||ie===Rr||ie===Zi||ie===Ua||ie===Na,Se=Pe.getClearColor(),ye=Pe.getClearAlpha(),De=Se.r,ke=Se.g,be=Se.b;pe?(g[0]=De,g[1]=ke,g[2]=be,g[3]=ye,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=De,_[1]=ke,_[2]=be,_[3]=ye,N.clearBufferiv(N.COLOR,0,_))}else G|=N.COLOR_BUFFER_BIT}I&&(G|=N.DEPTH_BUFFER_BIT),H&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),_e.dispose(),Ye.dispose(),Ae.dispose(),v.dispose(),O.dispose(),Z.dispose(),at.dispose(),L.dispose(),Ee.dispose(),X.dispose(),X.removeEventListener("sessionstart",ul),X.removeEventListener("sessionend",dl),Qn.stop()};function ee(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const M=dt.autoReset,I=ve.enabled,H=ve.autoUpdate,G=ve.needsUpdate,U=ve.type;ce(),dt.autoReset=M,ve.enabled=I,ve.autoUpdate=H,ve.needsUpdate=G,ve.type=U}function fe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ne(M){const I=M.target;I.removeEventListener("dispose",Ne),mt(I)}function mt(M){Rt(M),Ae.remove(M)}function Rt(M){const I=Ae.get(M).programs;I!==void 0&&(I.forEach(function(H){Ee.releaseProgram(H)}),M.isShaderMaterial&&Ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,H,G,U,ie){I===null&&(I=pt);const pe=U.isMesh&&U.matrixWorld.determinant()<0,Se=_d(M,I,H,G,U);Ce.setMaterial(G,pe);let ye=H.index,De=1;if(G.wireframe===!0){if(ye=te.getWireframeAttribute(H),ye===void 0)return;De=2}const ke=H.drawRange,be=H.attributes.position;let Ze=ke.start*De,lt=(ke.start+ke.count)*De;ie!==null&&(Ze=Math.max(Ze,ie.start*De),lt=Math.min(lt,(ie.start+ie.count)*De)),ye!==null?(Ze=Math.max(Ze,0),lt=Math.min(lt,ye.count)):be!=null&&(Ze=Math.max(Ze,0),lt=Math.min(lt,be.count));const ht=lt-Ze;if(ht<0||ht===1/0)return;at.setup(U,G,Se,H,ye);let kt,et=xe;if(ye!==null&&(kt=Q.get(ye),et=$e,et.setIndex(kt)),U.isMesh)G.wireframe===!0?(Ce.setLineWidth(G.wireframeLinewidth*_t()),et.setMode(N.LINES)):et.setMode(N.TRIANGLES);else if(U.isLine){let we=G.linewidth;we===void 0&&(we=1),Ce.setLineWidth(we*_t()),U.isLineSegments?et.setMode(N.LINES):U.isLineLoop?et.setMode(N.LINE_LOOP):et.setMode(N.LINE_STRIP)}else U.isPoints?et.setMode(N.POINTS):U.isSprite&&et.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)et.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))et.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const we=U._multiDrawStarts,xn=U._multiDrawCounts,tt=U._multiDrawCount,Jt=ye?Q.get(ye).bytesPerElement:1,yi=Ae.get(G).currentProgram.getUniforms();for(let Ht=0;Ht<tt;Ht++)yi.setValue(N,"_gl_DrawID",Ht),et.render(we[Ht]/Jt,xn[Ht])}else if(U.isInstancedMesh)et.renderInstances(Ze,ht,U.count);else if(H.isInstancedBufferGeometry){const we=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,xn=Math.min(H.instanceCount,we);et.renderInstances(Ze,ht,xn)}else et.render(Ze,ht)};function nt(M,I,H){M.transparent===!0&&M.side===Rn&&M.forceSinglePass===!1?(M.side=zt,M.needsUpdate=!0,Br(M,I,H),M.side=qn,M.needsUpdate=!0,Br(M,I,H),M.side=Rn):Br(M,I,H)}this.compile=function(M,I,H=null){H===null&&(H=M),f=Ye.get(H),f.init(I),b.push(f),H.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),M!==H&&M.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();const G=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ie=U.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){const Se=ie[pe];nt(Se,H,U),G.add(Se)}else nt(ie,H,U),G.add(ie)}),b.pop(),f=null,G},this.compileAsync=function(M,I,H=null){const G=this.compile(M,I,H);return new Promise(U=>{function ie(){if(G.forEach(function(pe){Ae.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){U(M);return}setTimeout(ie,10)}We.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Zt=null;function vn(M){Zt&&Zt(M)}function ul(){Qn.stop()}function dl(){Qn.start()}const Qn=new xu;Qn.setAnimationLoop(vn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(M){Zt=M,X.setAnimationLoop(M),M===null?Qn.stop():Qn.start()},X.addEventListener("sessionstart",ul),X.addEventListener("sessionend",dl),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(I),I=X.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,I,D),f=Ye.get(M,b.length),f.init(I),b.push(f),me.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),z.setFromProjectionMatrix(me),he=this.localClippingEnabled,$=ne.init(this.clippingPlanes,he),m=_e.get(M,E.length),m.init(),E.push(m),X.enabled===!0&&X.isPresenting===!0){const ie=S.xr.getDepthSensingMesh();ie!==null&&Fs(ie,I,-1/0,S.sortObjects)}Fs(M,I,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(oe,ue),qe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,qe&&Pe.addToRenderList(m,M),this.info.render.frame++,$===!0&&ne.beginShadows();const H=f.state.shadowsArray;ve.render(H,M,I),$===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,U=m.transmissive;if(f.setupLights(),I.isArrayCamera){const ie=I.cameras;if(U.length>0)for(let pe=0,Se=ie.length;pe<Se;pe++){const ye=ie[pe];fl(G,U,M,ye)}qe&&Pe.render(M);for(let pe=0,Se=ie.length;pe<Se;pe++){const ye=ie[pe];hl(m,M,ye,ye.viewport)}}else U.length>0&&fl(G,U,M,I),qe&&Pe.render(M),hl(m,M,I);D!==null&&(w.updateMultisampleRenderTarget(D),w.updateRenderTargetMipmap(D)),M.isScene===!0&&M.onAfterRender(S,M,I),at.resetDefaultState(),y=-1,x=null,b.pop(),b.length>0?(f=b[b.length-1],$===!0&&ne.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function Fs(M,I,H,G){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||z.intersectsSprite(M)){G&&He.setFromMatrixPosition(M.matrixWorld).applyMatrix4(me);const pe=Z.update(M),Se=M.material;Se.visible&&m.push(M,pe,Se,H,He.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||z.intersectsObject(M))){const pe=Z.update(M),Se=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),He.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),He.copy(pe.boundingSphere.center)),He.applyMatrix4(M.matrixWorld).applyMatrix4(me)),Array.isArray(Se)){const ye=pe.groups;for(let De=0,ke=ye.length;De<ke;De++){const be=ye[De],Ze=Se[be.materialIndex];Ze&&Ze.visible&&m.push(M,pe,Ze,H,He.z,be)}}else Se.visible&&m.push(M,pe,Se,H,He.z,null)}}const ie=M.children;for(let pe=0,Se=ie.length;pe<Se;pe++)Fs(ie[pe],I,H,G)}function hl(M,I,H,G){const U=M.opaque,ie=M.transmissive,pe=M.transparent;f.setupLightsView(H),$===!0&&ne.setGlobalState(S.clippingPlanes,H),G&&Ce.viewport(C.copy(G)),U.length>0&&Or(U,I,H),ie.length>0&&Or(ie,I,H),pe.length>0&&Or(pe,I,H),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function fl(M,I,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new Yn(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Dr:pn,minFilter:hi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const ie=f.state.transmissionRenderTarget[G.id],pe=G.viewport||C;ie.setSize(pe.z,pe.w);const Se=S.getRenderTarget();S.setRenderTarget(ie),S.getClearColor(J),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),qe&&Pe.render(H);const ye=S.toneMapping;S.toneMapping=Xn;const De=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),$===!0&&ne.setGlobalState(S.clippingPlanes,G),Or(M,H,G),w.updateMultisampleRenderTarget(ie),w.updateRenderTargetMipmap(ie),We.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let be=0,Ze=I.length;be<Ze;be++){const lt=I[be],ht=lt.object,kt=lt.geometry,et=lt.material,we=lt.group;if(et.side===Rn&&ht.layers.test(G.layers)){const xn=et.side;et.side=zt,et.needsUpdate=!0,pl(ht,H,G,kt,et,we),et.side=xn,et.needsUpdate=!0,ke=!0}}ke===!0&&(w.updateMultisampleRenderTarget(ie),w.updateRenderTargetMipmap(ie))}S.setRenderTarget(Se),S.setClearColor(J,q),De!==void 0&&(G.viewport=De),S.toneMapping=ye}function Or(M,I,H){const G=I.isScene===!0?I.overrideMaterial:null;for(let U=0,ie=M.length;U<ie;U++){const pe=M[U],Se=pe.object,ye=pe.geometry,De=G===null?pe.material:G,ke=pe.group;Se.layers.test(H.layers)&&pl(Se,I,H,ye,De,ke)}}function pl(M,I,H,G,U,ie){M.onBeforeRender(S,I,H,G,U,ie),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(S,I,H,G,M,ie),U.transparent===!0&&U.side===Rn&&U.forceSinglePass===!1?(U.side=zt,U.needsUpdate=!0,S.renderBufferDirect(H,I,G,U,M,ie),U.side=qn,U.needsUpdate=!0,S.renderBufferDirect(H,I,G,U,M,ie),U.side=Rn):S.renderBufferDirect(H,I,G,U,M,ie),M.onAfterRender(S,I,H,G,U,ie)}function Br(M,I,H){I.isScene!==!0&&(I=pt);const G=Ae.get(M),U=f.state.lights,ie=f.state.shadowsArray,pe=U.state.version,Se=Ee.getParameters(M,U.state,ie,I,H),ye=Ee.getProgramCacheKey(Se);let De=G.programs;G.environment=M.isMeshStandardMaterial?I.environment:null,G.fog=I.fog,G.envMap=(M.isMeshStandardMaterial?O:v).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",Ne),De=new Map,G.programs=De);let ke=De.get(ye);if(ke!==void 0){if(G.currentProgram===ke&&G.lightsStateVersion===pe)return gl(M,Se),ke}else Se.uniforms=Ee.getUniforms(M),M.onBeforeCompile(Se,S),ke=Ee.acquireProgram(Se,ye),De.set(ye,ke),G.uniforms=Se.uniforms;const be=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(be.clippingPlanes=ne.uniform),gl(M,Se),G.needsLights=xd(M),G.lightsStateVersion=pe,G.needsLights&&(be.ambientLightColor.value=U.state.ambient,be.lightProbe.value=U.state.probe,be.directionalLights.value=U.state.directional,be.directionalLightShadows.value=U.state.directionalShadow,be.spotLights.value=U.state.spot,be.spotLightShadows.value=U.state.spotShadow,be.rectAreaLights.value=U.state.rectArea,be.ltc_1.value=U.state.rectAreaLTC1,be.ltc_2.value=U.state.rectAreaLTC2,be.pointLights.value=U.state.point,be.pointLightShadows.value=U.state.pointShadow,be.hemisphereLights.value=U.state.hemi,be.directionalShadowMap.value=U.state.directionalShadowMap,be.directionalShadowMatrix.value=U.state.directionalShadowMatrix,be.spotShadowMap.value=U.state.spotShadowMap,be.spotLightMatrix.value=U.state.spotLightMatrix,be.spotLightMap.value=U.state.spotLightMap,be.pointShadowMap.value=U.state.pointShadowMap,be.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=ke,G.uniformsList=null,ke}function ml(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=Ss.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function gl(M,I){const H=Ae.get(M);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function _d(M,I,H,G,U){I.isScene!==!0&&(I=pt),w.resetTextureUnits();const ie=I.fog,pe=G.isMeshStandardMaterial?I.environment:null,Se=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:nr,ye=(G.isMeshStandardMaterial?O:v).get(G.envMap||pe),De=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ke=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),be=!!H.morphAttributes.position,Ze=!!H.morphAttributes.normal,lt=!!H.morphAttributes.color;let ht=Xn;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ht=S.toneMapping);const kt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=kt!==void 0?kt.length:0,we=Ae.get(G),xn=f.state.lights;if($===!0&&(he===!0||M!==x)){const $t=M===x&&G.id===y;ne.setState(G,M,$t)}let tt=!1;G.version===we.__version?(we.needsLights&&we.lightsStateVersion!==xn.state.version||we.outputColorSpace!==Se||U.isBatchedMesh&&we.batching===!1||!U.isBatchedMesh&&we.batching===!0||U.isBatchedMesh&&we.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&we.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&we.instancing===!1||!U.isInstancedMesh&&we.instancing===!0||U.isSkinnedMesh&&we.skinning===!1||!U.isSkinnedMesh&&we.skinning===!0||U.isInstancedMesh&&we.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&we.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&we.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&we.instancingMorph===!1&&U.morphTexture!==null||we.envMap!==ye||G.fog===!0&&we.fog!==ie||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ne.numPlanes||we.numIntersection!==ne.numIntersection)||we.vertexAlphas!==De||we.vertexTangents!==ke||we.morphTargets!==be||we.morphNormals!==Ze||we.morphColors!==lt||we.toneMapping!==ht||we.morphTargetsCount!==et)&&(tt=!0):(tt=!0,we.__version=G.version);let Jt=we.currentProgram;tt===!0&&(Jt=Br(G,I,U));let yi=!1,Ht=!1,lr=!1;const ft=Jt.getUniforms(),cn=we.uniforms;if(Ce.useProgram(Jt.program)&&(yi=!0,Ht=!0,lr=!0),G.id!==y&&(y=G.id,Ht=!0),yi||x!==M){Ce.buffers.depth.getReversed()?(re.copy(M.projectionMatrix),ch(re),uh(re),ft.setValue(N,"projectionMatrix",re)):ft.setValue(N,"projectionMatrix",M.projectionMatrix),ft.setValue(N,"viewMatrix",M.matrixWorldInverse);const In=ft.map.cameraPosition;In!==void 0&&In.setValue(N,Te.setFromMatrixPosition(M.matrixWorld)),Xe.logarithmicDepthBuffer&&ft.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ft.setValue(N,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,Ht=!0,lr=!0)}if(U.isSkinnedMesh){ft.setOptional(N,U,"bindMatrix"),ft.setOptional(N,U,"bindMatrixInverse");const $t=U.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),ft.setValue(N,"boneTexture",$t.boneTexture,w))}U.isBatchedMesh&&(ft.setOptional(N,U,"batchingTexture"),ft.setValue(N,"batchingTexture",U._matricesTexture,w),ft.setOptional(N,U,"batchingIdTexture"),ft.setValue(N,"batchingIdTexture",U._indirectTexture,w),ft.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&ft.setValue(N,"batchingColorTexture",U._colorsTexture,w));const cr=H.morphAttributes;if((cr.position!==void 0||cr.normal!==void 0||cr.color!==void 0)&&Le.update(U,H,Jt),(Ht||we.receiveShadow!==U.receiveShadow)&&(we.receiveShadow=U.receiveShadow,ft.setValue(N,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(cn.envMap.value=ye,cn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&I.environment!==null&&(cn.envMapIntensity.value=I.environmentIntensity),Ht&&(ft.setValue(N,"toneMappingExposure",S.toneMappingExposure),we.needsLights&&vd(cn,lr),ie&&G.fog===!0&&de.refreshFogUniforms(cn,ie),de.refreshMaterialUniforms(cn,G,W,j,f.state.transmissionRenderTarget[M.id]),Ss.upload(N,ml(we),cn,w)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ss.upload(N,ml(we),cn,w),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ft.setValue(N,"center",U.center),ft.setValue(N,"modelViewMatrix",U.modelViewMatrix),ft.setValue(N,"normalMatrix",U.normalMatrix),ft.setValue(N,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const $t=G.uniformsGroups;for(let In=0,Un=$t.length;In<Un;In++){const _l=$t[In];L.update(_l,Jt),L.bind(_l,Jt)}}return Jt}function vd(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function xd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(M,I,H){Ae.get(M.texture).__webglTexture=I,Ae.get(M.depthTexture).__webglTexture=H;const G=Ae.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){const H=Ae.get(M);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,H=0){D=M,A=I,T=H;let G=!0,U=null,ie=!1,pe=!1;if(M){const ye=Ae.get(M);if(ye.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(N.FRAMEBUFFER,null),G=!1;else if(ye.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(ye.__hasExternalTextures)w.rebindTextures(M,Ae.get(M.texture).__webglTexture,Ae.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const be=M.depthTexture;if(ye.__boundDepthTexture!==be){if(be!==null&&Ae.has(be)&&(M.width!==be.image.width||M.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}const De=M.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(pe=!0);const ke=Ae.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ke[I])?U=ke[I][H]:U=ke[I],ie=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?U=Ae.get(M).__webglMultisampledFramebuffer:Array.isArray(ke)?U=ke[H]:U=ke,C.copy(M.viewport),K.copy(M.scissor),V=M.scissorTest}else C.copy(Me).multiplyScalar(W).floor(),K.copy(F).multiplyScalar(W).floor(),V=le;if(Ce.bindFramebuffer(N.FRAMEBUFFER,U)&&G&&Ce.drawBuffers(M,U),Ce.viewport(C),Ce.scissor(K),Ce.setScissorTest(V),ie){const ye=Ae.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,ye.__webglTexture,H)}else if(pe){const ye=Ae.get(M.texture),De=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ye.__webglTexture,H||0,De)}y=-1},this.readRenderTargetPixels=function(M,I,H,G,U,ie,pe){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ae.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){Ce.bindFramebuffer(N.FRAMEBUFFER,Se);try{const ye=M.texture,De=ye.format,ke=ye.type;if(!Xe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-G&&H>=0&&H<=M.height-U&&N.readPixels(I,H,G,U,Be.convert(De),Be.convert(ke),ie)}finally{const ye=D!==null?Ae.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(N.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(M,I,H,G,U,ie,pe){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ae.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){const ye=M.texture,De=ye.format,ke=ye.type;if(!Xe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-G&&H>=0&&H<=M.height-U){Ce.bindFramebuffer(N.FRAMEBUFFER,Se);const be=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,be),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),N.readPixels(I,H,G,U,Be.convert(De),Be.convert(ke),0);const Ze=D!==null?Ae.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(N.FRAMEBUFFER,Ze);const lt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await lh(N,lt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,be),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie),N.deleteBuffer(be),N.deleteSync(lt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,H=0){M.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);const G=Math.pow(2,-H),U=Math.floor(M.image.width*G),ie=Math.floor(M.image.height*G),pe=I!==null?I.x:0,Se=I!==null?I.y:0;w.setTexture2D(M,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,pe,Se,U,ie),Ce.unbindTexture()},this.copyTextureToTexture=function(M,I,H=null,G=null,U=0){M.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],I=arguments[2],U=arguments[3]||0,H=null);let ie,pe,Se,ye,De,ke,be,Ze,lt;const ht=M.isCompressedTexture?M.mipmaps[U]:M.image;H!==null?(ie=H.max.x-H.min.x,pe=H.max.y-H.min.y,Se=H.isBox3?H.max.z-H.min.z:1,ye=H.min.x,De=H.min.y,ke=H.isBox3?H.min.z:0):(ie=ht.width,pe=ht.height,Se=ht.depth||1,ye=0,De=0,ke=0),G!==null?(be=G.x,Ze=G.y,lt=G.z):(be=0,Ze=0,lt=0);const kt=Be.convert(I.format),et=Be.convert(I.type);let we;I.isData3DTexture?(w.setTexture3D(I,0),we=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(w.setTexture2DArray(I,0),we=N.TEXTURE_2D_ARRAY):(w.setTexture2D(I,0),we=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const xn=N.getParameter(N.UNPACK_ROW_LENGTH),tt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Jt=N.getParameter(N.UNPACK_SKIP_PIXELS),yi=N.getParameter(N.UNPACK_SKIP_ROWS),Ht=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ye),N.pixelStorei(N.UNPACK_SKIP_ROWS,De),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ke);const lr=M.isDataArrayTexture||M.isData3DTexture,ft=I.isDataArrayTexture||I.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const cn=Ae.get(M),cr=Ae.get(I),$t=Ae.get(cn.__renderTarget),In=Ae.get(cr.__renderTarget);Ce.bindFramebuffer(N.READ_FRAMEBUFFER,$t.__webglFramebuffer),Ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Un=0;Un<Se;Un++)lr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(M).__webglTexture,U,ke+Un),M.isDepthTexture?(ft&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.get(I).__webglTexture,U,lt+Un),N.blitFramebuffer(ye,De,ie,pe,be,Ze,ie,pe,N.DEPTH_BUFFER_BIT,N.NEAREST)):ft?N.copyTexSubImage3D(we,U,be,Ze,lt+Un,ye,De,ie,pe):N.copyTexSubImage2D(we,U,be,Ze,lt+Un,ye,De,ie,pe);Ce.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ft?M.isDataTexture||M.isData3DTexture?N.texSubImage3D(we,U,be,Ze,lt,ie,pe,Se,kt,et,ht.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(we,U,be,Ze,lt,ie,pe,Se,kt,ht.data):N.texSubImage3D(we,U,be,Ze,lt,ie,pe,Se,kt,et,ht):M.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,be,Ze,ie,pe,kt,et,ht.data):M.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,be,Ze,ht.width,ht.height,kt,ht.data):N.texSubImage2D(N.TEXTURE_2D,U,be,Ze,ie,pe,kt,et,ht);N.pixelStorei(N.UNPACK_ROW_LENGTH,xn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Jt),N.pixelStorei(N.UNPACK_SKIP_ROWS,yi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ht),U===0&&I.generateMipmaps&&N.generateMipmap(we),Ce.unbindTexture()},this.copyTextureToTexture3D=function(M,I,H=null,G=null,U=0){return M.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,M=arguments[2],I=arguments[3],U=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,H,G,U)},this.initRenderTarget=function(M){Ae.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),Ce.unbindTexture()},this.resetState=function(){A=0,T=0,D=null,Ce.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class Xa{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new Xa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $a extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class M0 extends It{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Wt,u=Wt,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pc extends wt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fi=new st,mc=new st,as=[],gc=new vi,S0=new st,mr=new Tt,gr=new rr;class qa extends Tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,S0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fi),gc.copy(e.boundingBox).applyMatrix4(Fi),this.boundingBox.union(gc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fi),gr.copy(e.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(i),e.ray.intersectsSphere(gr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Fi),mc.multiplyMatrices(i,Fi),mr.matrixWorld=mc,mr.raycast(e,as);for(let o=0,a=as.length;o<a;o++){const l=as[o];l.instanceId=s,l.object=this,t.push(l)}as.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new M0(new Float32Array(r*this.count),r,this.count,ka,fn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ya extends sr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _c=new st,ga=new za,ls=new rr,cs=new k;class Tu extends Mt{constructor(e=new ln,t=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ls.copy(i.boundingSphere),ls.applyMatrix4(r),ls.radius+=s,e.ray.intersectsSphere(ls)===!1)return;_c.copy(r).invert(),ga.copy(e.ray).applyMatrix4(_c);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);cs.fromBufferAttribute(h,m),vc(cs,m,l,r,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,_=p;g<_;g++)cs.fromBufferAttribute(h,g),vc(cs,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function vc(n,e,t,i,r,s,o){const a=ga.distanceSqToPoint(n);if(a<t){const l=new k;ga.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class y0 extends It{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nr extends sr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ka extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Au extends Ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const mo=new st,xc=new k,Mc=new k;class Ru{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(xc),Mc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mc),t.updateMatrixWorld(),mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Sc=new st,_r=new k,go=new k;class b0 extends Ru{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),_r.setFromMatrixPosition(e.matrixWorld),i.position.copy(_r),go.copy(i.position),go.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(go),i.updateMatrixWorld(),r.makeTranslation(-_r.x,-_r.y,-_r.z),Sc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc)}}class _a extends Ka{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new b0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class E0 extends Ru{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cu extends Ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new E0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const yc=new st;class w0{constructor(e,t,i=0,r=1/0){this.ray=new za(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yc),this}intersectObject(e,t=!0,i=[]){return va(e,this,i,t),i.sort(bc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)va(e[r],this,i,t);return i.sort(bc),i}}function bc(n,e){return n.distance-e.distance}function va(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)va(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:La}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=La);const T0=["spring","summer","autumn","winter"],A0={spring:{name:"Spring",note:"Recruits come cheaper, and the street smells like wet stone and yeast."},summer:{name:"Summer",note:"A small market festival. Buyers pay a little more and stay later."},autumn:{name:"Autumn",note:"Harvest week. Meals are cheaper and the larder fills faster."},winter:{name:"Winter",note:"The tavern is busy. The Cellars are slick and pay the risk."}},R0={clear:{name:"Clear",note:"A hard, bright sky. Couriers make good time."},cloudy:{name:"Cloudy",note:"Low cloud on the old roofs. Nothing unkind."},rain:{name:"Rain",note:"Couriers slow down. The tavern does better trade."},fog:{name:"Fog",note:"The gate is a rumour until you are standing in it."},snow:{name:"Snow",note:"Supply runs drag. Chimneys earn their keep."},storm:{name:"Storm",note:"Nobody hurries a cart in this. The tavern is full."}},C0={spring:{clear:4,cloudy:3,rain:3,fog:1,snow:0,storm:0},summer:{clear:5,cloudy:2,rain:2,fog:0,snow:0,storm:1},autumn:{clear:2,cloudy:3,rain:3,fog:2,snow:0,storm:1},winter:{clear:1,cloudy:3,rain:0,fog:1,snow:4,storm:1}},Dt={dayMs:7200*1e3,seasonDays:12,dawnHour:5,startHour:16.75,offlineCapMs:480*60*1e3,offlineIgnoreMs:180*1e3},Re={floorMs:15e4,bossFloorMs:2e5,understreetMs:18e4,marchMs:2e4,returnMs:25e3,flareMs:5e4,courierFastMs:8e3,courierSlowMs:7e4,upgradeMs:45e3,restMs:9e4,recruitMs:720*1e3,foodEveryMs:9e4,runnerCost:12,rescueCost:36,mercCost:22,healerGold:8,scoutCost:6,recruitCost:36,startGold:12,tavernGoldPerDay:4,foodCapBase:6,heroCap:12,maxLevel:12,maxGuildLevel:4,ledgerCap:80,partyCapBase:1};function Pu(n,e){const t=4+n;return e?t:Math.max(2,Math.ceil(t*.4))}function xa(n){return 70+(n-1)*48}function P0(n){return[0,24,60,120][n]??999}const se={nightThreat:1.2,nightLoot:1.12,nightIncome:1.35,snowDelve:1.1,winterThreat:1.08,summerSell:1.1,autumnFood:1.35,autumnMealCost:.75,springRecruit:.85,springRecruitTime:.75,winterIncome:1.25,nudgeUp:.15,reachGap:.35,forgeMarketSell:1.08,hearthRest:.85,copeFloor:.55,retreatKeep:.55,retreatMinGold:2,noFoodPower:.84,hungryMorale:6,masteryEvery:5,masteryLoot:.05,craftMasteryOre:1,rainCourier:1.45,snowCourier:1.7,stormCourier:1.85,fogCourier:1.15,cloudyCourier:1.05,rainIncome:1.25,snowIncome:1.35,stormIncome:1.4,fogThreat:1.1,stormThreat:1.12,rainThreat:1.05,marketLevelSell:.06,swiftCourier:.85,ropeRescue:.8,guildRescue:.9,burrowRescue:.75,foodHealMorale:8,potionHeal:.4,gearPower:6,mercPower:8,scoutLoot:.1,pushInjury:.2,pushLoot:.4,trustHp:.2,trustFloors:2,leaveHaul:.3,retreatHaul:.45,supportLeave:.15,runnerSupplies:3,cartSupplies:1,runnerLoot:.12,cartLoot:.05,loyalInjury:.72,gloryBoss:1.15,glorySkip:.82,greedyLoot:1.22,tinkererThreat:.88,ratwiseLoot:1.12,packratExtra:.35,lockearSpeed:1.1,limpSpeed:1.12};function er(n){return(n%Dt.dayMs+Dt.dayMs)%Dt.dayMs/Dt.dayMs*24}function on(n){const e=n-Dt.dawnHour/24*Dt.dayMs;return Math.floor(e/Dt.dayMs)}function ja(n){return Math.floor(on(n)/Dt.seasonDays)}function an(n){const e=ja(n);return T0[(e%4+4)%4]}function Ds(n){const e=er(n);return e>=18||e<Dt.dawnHour}function L0(n,e){const t=er(n);let i=e-t;return i<.02&&(i+=24),i/24*Dt.dayMs}function D0(n){const e=er(n),t=Math.floor(e),i=Math.floor((e-t)*60);return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}const Pn=.16,I0=new jn(1,1,1),Ec=new Map,vr=new Mt,wc=new Oe;function je(n,e,t,i,r,s,o,a,l={}){r<=0||s<=0||o<=0||n.push({x:e,y:t,z:i,w:r,h:s,d:o,color:a,roughness:.82,metalness:.02,...l})}function Lu(n){const e=`${n.color}|${n.emissive??0}|${n.intensity??1}|${n.roughness??.82}|${n.metalness??.02}`,t=Ec.get(e);if(t)return t;const i=new Nr({color:n.color,roughness:n.roughness??.82,metalness:n.metalness??.02,emissive:n.emissive??0,emissiveIntensity:n.emissive?n.intensity??1:0});return Ec.set(e,i),i}function Ma(n,e=Pn){const t=new Map;for(const r of n){const s=`${r.emissive??0}|${r.intensity??1}|${r.roughness??.82}|${r.metalness??.02}`,o=t.get(s);o?o.push(r):t.set(s,[r])}const i=new At;for(const r of t.values()){const s=r[0],o=Lu({...s,color:16777215}),a=new qa(I0,o,r.length);r.forEach((l,c)=>{vr.position.set((l.x+l.w/2)*e,(l.y+l.h/2)*e,(l.z+l.d/2)*e),vr.scale.set(l.w*e,l.h*e,l.d*e),vr.rotation.set(0,0,0),vr.updateMatrix(),a.setMatrixAt(c,vr.matrix),wc.setHex(l.color),a.setColorAt(c,wc)}),a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.frustumCulled=!1,i.add(a)}return i}const Za=["guild","tavern","alchemist","forge","market","shrine","gate"],Cr={guild:{id:"guild",name:"Guild hall",blurb:"A leaky hall, a lantern, and the book where the street keeps its names.",maxLevel:3,gold:[0,0,45,100],materials:[{},{},{},{ore:3}]},tavern:{id:"tavern",name:"Tavern",blurb:"Meals, a few stools, and the only reliable income when the Cellars are quiet.",maxLevel:3,gold:[0,0,36,80],materials:[{},{},{},{mushroom:2}]},alchemist:{id:"alchemist",name:"Alchemist",blurb:"A plot for a brewer from the marshes. The ground is still sour.",maxLevel:3,gold:[0,90,140,200],materials:[{},{slime:6},{},{}],locked:!0,lockNote:"A brewer comes once the rusted crown is in the hall and the market has been raised."},forge:{id:"forge",name:"Forge",blurb:"Turns cellar ore and salvaged leather into blades and coats.",maxLevel:3,gold:[0,32,84,140],materials:[{},{ore:2},{ore:4},{ore:4,hinge:2}]},market:{id:"market",name:"Market",blurb:"Sells what the Cellars cough up. Prices can be nudged, never must be.",maxLevel:3,gold:[0,0,48,110],materials:[{},{},{},{}]},shrine:{id:"shrine",name:"Old shrine",blurb:"A locked plot where the stone still hums if you put a hand on it.",maxLevel:2,gold:[0,80,140],materials:[{},{hinge:3},{}],locked:!0,lockNote:"The stone answers when three living heroes are in the book and one of them has reached level 4."},gate:{id:"gate",name:"Cellar gate",blurb:"The stair down into the Drowned Cellars. Parties leave from here.",maxLevel:1,gold:[0,0],materials:[{},{}]}},U0=[{a:"guild",b:"tavern",name:"Shared hearth",detail:"Heroes rest a little faster between these two doors."},{a:"forge",b:"market",name:"Trade heat",detail:"The market pays a little more while the forge is lit."}],Nt=[8024680,6972250,9208952,6182992,9866884],Ja=[15391940,15984594,14535082,16248802,13811360],Sa=[6962212,5910552,8014382,4859924,9065524],N0=[9191476,8008744,10112058,6958116,10769984],k0=[4090428,5143624,3103282],F0=[4863012,4008476,5914672],O0=12044500,B0=16738850,kr={guild:{w:22,d:14,h:26},tavern:{w:22,d:14,h:28},alchemist:{w:18,d:12,h:24},forge:{w:18,d:12,h:24},market:{w:18,d:12,h:16},shrine:{w:16,d:12,h:24},gate:{w:18,d:16,h:20}},Ge=(()=>{const n=[];let e=0;for(const t of Za){const i=kr[t].w*Pn+.2;n.push({id:t,x:e,w:i}),e+=i+.7}return n})(),Pr=Ge[Ge.length-1].x+Ge[Ge.length-1].w+8;function z0(n,e,t,i){const r=Math.abs(Math.sin(e*12.9898+t*78.233+i*37.719)*43758.5453),s=r-Math.floor(r);return n[Math.floor(s*n.length)%n.length]}function ot(n,e,t,i,r,s,o,a,l={},c=1){const u=c*.84,h=Math.max(1,Math.round(r/c)),d=Math.max(1,Math.round(s/c)),p=Math.max(1,Math.round(o/c));for(let g=0;g<d;g++){const _=g%2===0?0:c*.45;for(let m=0;m<h;m++)for(let f=0;f<p;f++){const E=e+m*c+_;E>e+r-u*.45||je(n,E,t+g*c,i+f*c,u,u*.9,u,z0(a,E,g,f),l)}}}function St(n,e,t,i,r,s,o){je(n,e,t,i,r,s,o,4859926,{roughness:.7})}function us(n,e,t,i,r){St(n,e,t,i,2,2.4,.4),je(n,e+.35,t+.35,i+.25,1.3,1.7,.25,r?16769712:O0,r?{emissive:16762218,intensity:2.5,roughness:.3}:{roughness:.18,metalness:.08})}function Ts(n,e,t,i,r){St(n,t,i,r,.4,1.6,.4),je(n,t-.15,i+1.5,r-.15,.7,.8,.7,16773572,{emissive:16756816,intensity:2.8,roughness:.25}),e.push({x:t+.2,y:i+1.9,z:r+.2,color:16756832,intensity:5,distance:7})}function Qa(n,e,t,i,r){ot(n,e,t,i,2.2,r,2.2,Nt),je(n,e-.2,t+r,i-.2,2.6,.4,2.6,5130306)}function Is(n,e,t,i,r,s,o){let a=0;for(;r-a>3&&s-a>3&&a<8;)ot(n,e+a*.45-.4,t+a*.45,i+a*.35-.3,r-a*.9+.8,.55,s-a*.7+.6,a%2?N0:[7221288,9060404,5908512]),a+=1;o&&je(n,e+1,t+a*.45,i+1,Math.max(2,r-3),.4,Math.max(2,s-3),16054267,{roughness:.95})}function ya(n,e,t,i){ot(n,e,t,i,1.2,3.5,.6,k0),je(n,e+.2,t+3.2,i,.8,.8,.5,4028992)}function Du(n,e,t,i){St(n,e,t,i,.45,5,.5),St(n,e+3.1,t,i,.45,5,.5),St(n,e,t+4.6,i,3.6,.45,.5),je(n,e+.7,t+4.2,i,.7,.45,.45,5916212),je(n,e+2.2,t+4.2,i,.7,.45,.45,5916212),je(n,e+.5,t,i+.1,2.6,4.2,.15,3810326)}function H0(n,e,t,i,r){ot(n,0,0,i-.7,e,4,.7,Nt,{},.5),ot(n,0,0,0,.7,4,i,Nt),ot(n,e-.7,0,0,.7,4,i,Nt),ot(n,0,4,i-.7,e,t-4,.7,r,{},.5),ot(n,0,4,0,.7,t-4,i,r),ot(n,e-.7,4,0,.7,t-4,i,r);for(const s of[.2,e*.33,e*.66,e-.8])St(n,s,4,i-.15,.45,t-4,.4);for(const s of[4,t*.62,t-1])St(n,0,s,i-.1,e,.38,.38)}function el(n,e,t){ot(n,1,0,t+.2,1.3,1.5,1.3,Sa),je(n,1.15,1.4,t+.35,1,.3,1,6964784),ot(n,e-2.6,0,t+.4,1.4,1.1,1.4,[6968128,5916212,8020040])}function G0(n){const e=kr[n],t=[];ot(t,0,0,0,e.w,.6,e.d,F0),ot(t,1,.4,1,e.w-2,.5,4,[2761752,3812384]);const i=e.w*.5;return St(t,i,.6,e.d-2,.4,5,.4),je(t,i-1.6,4.6,e.d-2.1,3.6,2.2,.25,15193e3),St(t,i-1.7,4.4,e.d-2.15,3.8,.2,.3),St(t,i-1.7,6.6,e.d-2.15,3.8,.2,.3),{stamps:t,lamps:[]}}function V0(n){const e=kr[n],t=[];for(const[i,r]of[[0,0],[e.w-.4,0],[0,e.d-.4],[e.w-.4,e.d-.4]])St(t,i,0,r,.35,e.h*.7,.35);return St(t,0,e.h*.35,e.d-.3,e.w,.3,.3),St(t,0,e.h*.6,e.d-.3,e.w,.3,.3),{stamps:t,lamps:[]}}function tl(n,e,t,i,r,s,o){const a=[],l=12+t*6;return H0(a,n,l,e,o),Du(a,n*.5-1.8,.4,e-.05),us(a,2,5.5,e-.1,i),us(a,n-4.5,5.5,e-.1,i),t>=2&&(us(a,2,10.5,e-.1,i),us(a,n-4.5,10.5,e-.1,i)),Is(a,0,l,0,n,e,r),Qa(a,n-4,l,2,t>=2?5:3.5),Ts(a,s,n*.5-2.6,3.2,e+.2),ya(a,.2,1,e-.2),ya(a,n-1.6,2,e-.3),el(a,n,e),a}function W0(n,e,t){const i=[],r=tl(22,14,n>=3?3:n,e,t,i,n>=3?Nt:Ja);return n>=2&&ot(r,18,8,12,1,6,.4,[9252912,10697784]),{stamps:r,lamps:i}}function X0(n,e,t){const i=[],r=tl(22,14,n,e,t,i,Ja);if(St(r,3.2,7.2,14.2,.3,.3,1.4),je(r,2.2,6.2,15.2,3.4,2.1,.18,3810840),n>=2)for(let s=0;s<8;s++)je(r,4+s*1.1,4.2,14.3,1,.35,2.4,s%2?9252912:15786700);return{stamps:r,lamps:i}}function $0(n,e,t){const i=[],r=tl(18,12,n,e,t,i,[14207140,13351058,15128244]);return je(r,13,3,12.2,.6,1.4,.5,2910792,{emissive:1923640,intensity:.8,roughness:.2}),je(r,14.2,2.6,12.2,.6,1.8,.5,3836504,{emissive:3800986,intensity:.7,roughness:.2}),n>=3&&je(r,7,16,5,2,2,2,9425064,{emissive:4652976,intensity:1.1,roughness:.2}),{stamps:r,lamps:i}}function q0(n,e,t){const i=[],r=[],s=7+n*3;return ot(i,0,0,11.2,18,s,.8,Nt,{},.5),ot(i,0,0,0,.8,s,12,Nt),ot(i,17.2,0,0,.8,s,12,Nt),je(i,5.5,1.5,11.2,6,4.5,.4,1709588),je(i,6.4,2,11.5,4.2,3.2,.3,B0,{emissive:16730640,intensity:e?3.2:2.4,roughness:.4}),r.push({x:8.5,y:4,z:12,color:16738858,intensity:12,distance:9}),Qa(i,12,s,2,6+n),n>=2&&Is(i,0,s,0,12,12,t),je(i,2,1.2,12,1.6,.8,1.2,3817028,{metalness:.5,roughness:.35}),el(i,18,12),{stamps:i,lamps:r}}function Y0(n,e,t){const i=[],r=[];ot(i,0,0,0,18,2,10,Sa),ot(i,1,2,2,16,3,6,Ja),St(i,.4,2,8,.4,6,.4),St(i,17.2,2,8,.4,6,.4);const s=n>=3?16:12;for(let o=0;o<s;o++)je(i,1+o,6.2,7,.95,.4,4,o%2?9252912:15984336);return t&&je(i,1,6.6,7,s,.25,4,16251903,{roughness:1}),je(i,3,3,8.2,.5,1.4,.45,2910792,{roughness:.2,emissive:1325096,intensity:e?.9:.35}),je(i,4.2,3,8.2,.5,1.6,.45,9056312,{roughness:.25}),je(i,5.4,2.8,8.2,.5,1.8,.45,2382392,{roughness:.2}),ot(i,12,2,5,2.2,2,2.2,Sa),Ts(i,r,1.2,2.2,9),n>=2&&el(i,18,10),{stamps:i,lamps:r}}function K0(n,e,t){const i=[],r=[],s=n>=2?16:11;return ot(i,1,0,10,14,s,.8,Nt,{},.5),ot(i,1,0,1,.8,s,10,Nt),ot(i,14.2,0,1,.8,s,10,Nt),Du(i,6,.4,10.2),je(i,7.4,3.2,11.2,.8,1.4,.3,16769704,{emissive:16756816,intensity:e?2.2:1.2}),r.push({x:7.8,y:4,z:11.5,color:16760960,intensity:4,distance:6}),Is(i,1,s,1,14,10,t),ya(i,1.2,1,9),n>=2&&Qa(i,6,s,4,5),{stamps:i,lamps:r}}function j0(n,e){const t=[],i=[];ot(t,0,0,2,5,12,8,Nt),ot(t,13,0,2,5,12,8,Nt),ot(t,4,10,2,10,2.2,8,Nt),St(t,6,1,9,.35,8,.35),St(t,11.6,1,9,.35,8,.35),St(t,6,5,9,6,.3,.3);for(let r=0;r<7;r++)ot(t,4,-r*.7,11+r*1.5,10,.6,1.6,r%2?Nt:[9077368,7235422]);return je(t,4,-4.6,21,10,.4,2,1710102),Is(t,1,12,2,16,8,e),Ts(t,i,1.2,6,9),Ts(t,i,16,6,9),n&&je(t,8,8,9.2,1.4,.6,.3,16769712,{emissive:16756832,intensity:1.6}),{stamps:t,lamps:i}}function Z0(n,e,t,i){return e<=0?G0(n):n==="guild"?W0(e,t,i):n==="tavern"?X0(e,t,i):n==="alchemist"?$0(e,t,i):n==="forge"?q0(e,t,i):n==="market"?Y0(e,t,i):n==="shrine"?K0(e,t,i):j0(t,i)}function ct(n,e){const t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}const B={lookKey:"guild-street-look",clear:1317932,exposureBase:1.22,pixelRatioCap:1.35,lightMoteCount:28,fullMoteCount:90,lampCount:4,fullLampKeep:4,lightLampKeep:2,nightStart:18.4,nightEnd:5.6,duskStart:16.5,duskEnd:20,dawnEnd:8,camera:{near:.1,far:240,hFovDeg:34,minAspect:.45,spanWide:15,spanMid:12,spanPhone:10.5,aspectWide:1.05,aspectMid:.8,pitchDeg:38,lookY:1.55,lookZ:4.2,nudge:.35,damping:.9,stopSpeed:8e-4,dragSlop:8,wheelScale:.35,pixelDist:11,minPad:1.2,maxPad:1.4,hitPad:.3,fallbackX:4,maxDt:48,defaultDt:16},fill:{color:16760960,night:14,day:6,y:2.4,z:4.2,distance:18,decay:2},sun:{dayX:-6,duskX:10,nightY:6,dayY:14,z:8},fog:{boot:1713203,bootDensity:.038,fog:.055,storm:.04,night:.022,day:.012},exposure:{night:1.25,dusk:1.32,day:1.35},hemi:{bootSky:14017268,bootGround:5914676,boot:.85,night:.7,dusk:.72,day:.45,ground:9069128},sunBoot:{color:16773340,power:1.7},lampBoot:{color:16756832,distance:8,decay:2},colors:{nightTop:2372686,duskTop:7229042,dawnTop:15774858,dayTop:8894431,nightHorizon:4873336,duskHorizon:15905930,dawnHorizon:16306864,dayHorizon:16175780,rainNightTop:1054752,rainDayTop:6056568,rainNightHorizon:1712684,rainDayHorizon:9082016,nightSun:12044516,warmSun:16761994,daySun:16774884,winterSun:14017780,autumnSun:16769216,nightHemi:9086152,duskHemi:14140592,dayHemi:16774111,sunNight:.5,sunDusk:1.25,sunDay:2.6,stormDim:.35,rainDim:.55},hero:{homeX:.8,homeSpread:.48,homeZ:5.1,homeZStep:.45,gateZ:5.3,marchDrop:.78,returnDrop:.22,dropDepth:1.3,walkRate:.01,idleRate:.0025,lineGap:.18,faceIdle:.2},town:{z:4.7,zStep:.4,speed:85e-5,minX:1.2,endPad:7,step:.009,spacing:4.5,origin:2},sign:{x:.7,y:1.55,z:2.7,width:2.05,height:.72},authoredLamp:{xScale:.32,y:1.7,z:2.7,color:16756832,intensity:7,distance:8},scaffold:{min:.2,span:.8},post:{fullBloom:1,lightBloom:.4,taps:10,ring:.628318,nearRadius:.008,wideRadius:.02,nearThreshold:.38,wideThreshold:.5,wideWeight:.65,bloomGain:.22,focusY:.42,focusInner:.08,focusOuter:.34,blurStart:.02,blurSpread:.14,uvClamp:.001,vignetteFar:.95,vignetteNear:.38,vignetteX:1.05,vignetteY:1.2,vignetteFloor:.62},motes:{rainColor:12044508,snowColor:16054267,emberColor:16756832,rainSize:.09,snowSize:.08,emberSize:.055,rainOpacity:.75,emberOpacity:.8,rainFall:.01,snowFall:.0015,snowDrift:2e-4,rainDrift:.0012,emberRise:.0018,dustRise:35e-5,dustDrift:15e-5,emberShare:.45},ground:{slab:2367260,curb:3946546,gutter:1709844,cobbleA:8024940,cobbleB:6577751,wet:5134692,snow:15199990,tuftAutumn:12876346,tuftSpring:4160058,tuftSummer:5081664,tuftWinter:14673903,slabRough:.96,curbRough:.92,gutterRough:.75,cobbleRough:.58,wetRough:.2,cobbleMetal:.04,wetMetal:.24},city:{layers:[{z:-7.5,wall:3819612,roof:2765634,lag:.1,scale:6.2,seed:1},{z:-16,wall:2766922,roof:1845302,lag:.26,scale:4.6,seed:2},{z:-28,wall:1713202,roof:1185824,lag:.44,scale:3.2,seed:3}],window:3810324,windowGlow:16757082,windowGlowStrength:1.8,star:16183782,starSize:.14,starOpacity:.8,starCount:70,placeholderTop:1714240,placeholderHorizon:12886138},portrait:{exposure:1.15,fov:30,width:320,height:420,hemiSky:12965096,hemiGround:3811874,hemi:.7,sun:16769216,sunPower:1.7,lamp:16756832,lampPower:8,lampDistance:8,lampDecay:2}},xr=new Mt,Iu=new jn(1,1,1);function J0(n,e){const t=new At,r=B.city.layers.map(a=>{const l=Q0(n,a.z,a.wall,a.roof,e,a.seed,a.scale);return t.add(l),{group:l,lag:a.lag}}),s=t_(),o=n_(n);return o.visible=e,s.add(o),t.add(s),{root:t,layers:r,sky:s,stars:o}}function Q0(n,e,t,i,r,s,o){const a=[],l=[],c=[],u=[];let h=-36,d=0;for(;h<n+36;){const g=1.8+ct(d,s)*3.6,_=ct(d,s+4)>.94,m=(1.6+ct(d,s+1)*o)*(_?1.65:1),f=1.5+ct(d,s+2)*1.6;a.push([h+g/2,m/2,e,g,m,f]);const E=g*(.5+ct(d,s+6)*.35),b=.3+ct(d,s+7)*.7;if(l.push([h+g/2,m+b/2,e,E,b,f*.72]),ct(d,s+8)>.6&&c.push([h+g*.72,m+b+.4,e-f*.1,.26,.85,.26]),r&&ct(d,s+11)>.55){const S=1+Math.floor(ct(d,s+12)*2);for(let P=0;P<S;P++){const A=h+.4+ct(d*3+P,s)*(g-.8),T=.7+ct(d*5+P,s+2)*Math.max(.4,m-1.4);u.push([A,T,e+f*.5+.04,.18,.28,.05])}}h+=g+.2+ct(d,s+3)*1.8,d+=1}const p=new At;return p.add(_o(a,t)),p.add(_o(l,i)),c.length&&p.add(_o(c,i)),u.length&&p.add(e_(u)),p}function _o(n,e){const t=new qa(Iu,new Nr({color:e,roughness:1,metalness:0}),n.length);return Uu(t,n),t}function e_(n){const e=new qa(Iu,new Nr({color:B.city.window,emissive:new Oe(B.city.windowGlow),emissiveIntensity:B.city.windowGlowStrength,roughness:.45}),n.length);return Uu(e,n),e}function Uu(n,e){e.forEach((t,i)=>{xr.position.set(t[0],t[1],t[2]),xr.scale.set(t[3],t[4],t[5]),xr.rotation.set(0,0,0),xr.updateMatrix(),n.setMatrixAt(i,xr.matrix)}),n.instanceMatrix.needsUpdate=!0,n.frustumCulled=!1}function t_(){const n=new xi(280,100),e=new wt(new Float32Array(12),3),t=new Oe(B.city.placeholderTop),i=new Oe(B.city.placeholderHorizon);for(let s=0;s<2;s++)e.setXYZ(s,t.r,t.g,t.b);for(let s=2;s<4;s++)e.setXYZ(s,i.r,i.g,i.b);n.setAttribute("color",e);const r=new Tt(n,new Ps({vertexColors:!0,fog:!1,depthWrite:!1}));return r.position.set(0,18,-48),r.frustumCulled=!1,r.renderOrder=-2,r}function n_(n){const e=B.city.starCount,t=new Float32Array(e*3);for(let r=0;r<e;r++)t[r*3]=-50+ct(r,21)*(n+100),t[r*3+1]=6+ct(r,22)*36,t[r*3+2]=-1;const i=new ln;return i.setAttribute("position",new wt(t,3)),new Tu(i,new Ya({color:B.city.star,size:B.city.starSize,transparent:!0,opacity:B.city.starOpacity,depthWrite:!1,sizeAttenuation:!0}))}function i_(n,e,t){const i=n.geometry.getAttribute("color"),r=new Oe(e),s=new Oe(t);for(let o=0;o<2;o++)i.setXYZ(o,r.r,r.g,r.b);for(let o=2;o<4;o++)i.setXYZ(o,s.r,s.g,s.b);i.needsUpdate=!0}class r_{constructor(e,t,i){this.canvas=e,this.camera=t,this.onSelect=i;const r=Ge.find(o=>o.id==="guild"),s=Ge.find(o=>o.id==="tavern");this.cam=r&&s?(r.x+s.x+s.w)*.5:B.camera.fallbackX,e.style.touchAction="none",e.addEventListener("pointerdown",this.down),e.addEventListener("pointermove",this.move),e.addEventListener("wheel",this.wheel,{passive:!1}),window.addEventListener("pointerup",this.up),window.addEventListener("pointercancel",this.up)}cam;velocity=0;dragging=!1;moved=!1;lastX=0;downX=0;downY=0;cssW=1;cssH=1;raycaster=new w0;pointer=new Qe;ground=new Hn(new k(0,1,0),0);hit=new k;destroy(){this.canvas.removeEventListener("pointerdown",this.down),this.canvas.removeEventListener("pointermove",this.move),this.canvas.removeEventListener("wheel",this.wheel),window.removeEventListener("pointerup",this.up),window.removeEventListener("pointercancel",this.up)}tick(){this.dragging||(this.cam+=this.velocity,this.velocity*=B.camera.damping,Math.abs(this.velocity)<B.camera.stopSpeed&&(this.velocity=0),this.clamp())}nudge(e){this.velocity+=e*B.camera.nudge}focus(e){const t=Ge.find(i=>i.id===e);t&&(this.cam=t.x+t.w*.5,this.velocity=0,this.clamp())}aim(){const e=B.camera,t=Math.max(e.minAspect,this.camera.aspect||1),i=e.hFovDeg*Math.PI/180,r=2*Math.atan(Math.tan(i/2)/t);this.camera.fov=r*180/Math.PI;const o=(t>e.aspectWide?e.spanWide:t>e.aspectMid?e.spanMid:e.spanPhone)/2/Math.tan(i/2),a=e.pitchDeg*Math.PI/180;this.camera.position.set(this.cam,e.lookY+Math.sin(a)*o,e.lookZ+Math.cos(a)*o),this.camera.lookAt(this.cam,e.lookY,e.lookZ),this.camera.updateProjectionMatrix()}clamp(){const e=Ge[0].x+B.camera.minPad,t=Ge[Ge.length-1].x+B.camera.maxPad;this.cam<e&&(this.cam=e,this.velocity=0),this.cam>t&&(this.cam=t,this.velocity=0)}down=e=>{this.dragging=!0,this.moved=!1,this.velocity=0,this.lastX=e.clientX,this.downX=e.clientX,this.downY=e.clientY,this.canvas.setPointerCapture?.(e.pointerId)};move=e=>{if(!this.dragging)return;const t=e.clientX-this.lastX;(Math.abs(e.clientX-this.downX)>B.camera.dragSlop||Math.abs(e.clientY-this.downY)>B.camera.dragSlop)&&(this.moved=!0);const i=this.worldPerPixel()*t;this.cam-=i,this.velocity=-i,this.lastX=e.clientX,this.clamp()};up=e=>{if(!this.dragging||(this.dragging=!1,this.moved))return;const t=this.canvas.getBoundingClientRect();if(this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.ground,this.hit))return;const i=B.camera.hitPad,r=Ge.find(s=>this.hit.x>=s.x-i&&this.hit.x<=s.x+s.w+i);r&&this.onSelect(r.id)};wheel=e=>{e.preventDefault();const t=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;this.velocity+=t*this.worldPerPixel()*B.camera.wheelScale};worldPerPixel(){const e=B.camera.pixelDist,t=this.camera.fov*Math.PI/180;return 2*Math.tan(t/2)*e*Math.max(.4,this.camera.aspect)/Math.max(1,this.cssW)}}function s_(n,e,t){const i=[],r=Ge.find(l=>l.id==="gate"),s=Math.ceil(Pr/Pn)+8,o=B.ground;je(i,-120,-.9,-80,s+280,.9,520,o.slab,{roughness:o.slabRough,metalness:0}),je(i,-20,0,108,s+40,2.6,2.2,o.curb,{roughness:o.curbRough}),je(i,-20,.04,104,s+40,.4,2.4,o.gutter,{roughness:o.gutterRough});for(let l=-8;l<s;l+=2.7)for(let c=12;c<108;c+=2.7){const u=l*Pn;if(r&&u>r.x+.3&&u<r.x+r.w-.2&&c>18&&c<40)continue;const h=ct(Math.round(l),Math.round(c)),d=e?o.snow:n?o.wet:h>.5?o.cobbleA:o.cobbleB;je(i,l,0,c,2.35,.62,2.35,d,{roughness:n?o.wetRough:o.cobbleRough,metalness:n?o.wetMetal:o.cobbleMetal})}const a=t==="autumn"?o.tuftAutumn:t==="spring"?o.tuftSpring:t==="summer"?o.tuftSummer:o.tuftWinter;for(let l=0;l<6;l++){const c=Math.floor(ct(l,3)*s);je(i,c,1,12,1,1,1,a,{roughness:1})}return i}function o_(n){const e=new Xa(B.fog.boot,B.fog.bootDensity);n.fog=e;const t=new Au(B.hemi.bootSky,B.hemi.bootGround,B.hemi.boot),i=new Cu(B.sunBoot.color,B.sunBoot.power);i.position.set(B.sun.dayX,B.sun.dayY,B.sun.z);const r=new _a(B.fill.color,B.fill.day,B.fill.distance,B.fill.decay);n.add(t,i,r);const s=[];for(let o=0;o<B.lampCount;o++){const a=new _a(B.lampBoot.color,0,B.lampBoot.distance,B.lampBoot.decay);s.push(a),n.add(a)}return{sun:i,hemi:t,fill:r,lamps:s,fog:e}}function a_(n){return n<B.nightEnd||n>=B.nightStart}function l_(n,e,t,i,r,s,o,a,l){const c=i>=B.duskStart&&i<B.duskEnd,u=i>=B.nightEnd&&i<B.dawnEnd,h=B.colors;let d=o?h.nightTop:c?h.duskTop:u?h.dawnTop:h.dayTop,p=o?h.nightHorizon:c?h.duskHorizon:u?h.dawnHorizon:h.dayHorizon,g=o?h.nightSun:c||u?h.warmSun:h.daySun,_=o?h.sunNight:c?h.sunDusk:h.sunDay;(s==="rain"||s==="storm"||s==="fog")&&(d=o?h.rainNightTop:h.rainDayTop,p=o?h.rainNightHorizon:h.rainDayHorizon,_*=s==="storm"?h.stormDim:h.rainDim),r==="winter"&&!o&&(g=h.winterSun),r==="autumn"&&!o&&!c&&(g=h.autumnSun),n.fog.color.setHex(p),a&&(i_(a.sky,d,p),a.stars.visible=o&&s!=="rain"&&s!=="storm"),t.background=new Oe(d),n.fog.density=s==="fog"?B.fog.fog:s==="storm"?B.fog.storm:o?B.fog.night:B.fog.day,n.hemi.color.setHex(o?h.nightHemi:c?h.duskHemi:h.dayHemi),n.hemi.groundColor.setHex(B.hemi.ground),n.hemi.intensity=o?B.hemi.night:c?B.hemi.dusk:B.hemi.day,n.sun.color.setHex(g),n.sun.intensity=_,e.toneMappingExposure=o?B.exposure.night:c?B.exposure.dusk:B.exposure.day,n.sun.position.set(c?B.sun.duskX:B.sun.dayX,o?B.sun.nightY:B.sun.dayY,B.sun.z),n.fill.intensity=o?B.fill.night:B.fill.day,n.fill.position.set(l,B.fill.y,B.fill.z)}const c_=[.42,.62,.82,1];function u_(n,e){const t=new DataView(n),i=p=>String.fromCharCode(t.getUint8(p),t.getUint8(p+1),t.getUint8(p+2),t.getUint8(p+3));if(i(0)!=="VOX ")throw new Error("Not a MagicaVoxel file");let r=8;const s=m_();let o=[0,0,0];const a=[],l=p=>{for(;r+12<=p;){const g=i(r),_=t.getInt32(r+4,!0),m=t.getInt32(r+8,!0),f=r+12,E=f+_,b=E+m;if(g==="SIZE")o=[t.getInt32(f,!0),t.getInt32(f+4,!0),t.getInt32(f+8,!0)];else if(g==="XYZI"){const S=t.getInt32(f,!0);for(let P=0;P<S;P++){const A=f+4+P*4;a.push({x:t.getUint8(A),y:t.getUint8(A+1),z:t.getUint8(A+2),i:t.getUint8(A+3)})}}else if(g==="RGBA")for(let S=0;S<255;S++){const P=f+S*4,A=S+1;s[A*4]=t.getUint8(P),s[A*4+1]=t.getUint8(P+1),s[A*4+2]=t.getUint8(P+2),s[A*4+3]=t.getUint8(P+3)}else if(m>0){const S=r;r=E,l(b),r=S}r=b}};l(n.byteLength);const[c,u,h]=[o[0],o[2],o[1]],d=new Uint8Array(c*u*h);for(const p of a){if(p.i===0)continue;const g=p.z,_=p.y;p.x>=c||g>=u||_>=h||(d[p.x+g*c+_*c*u]=p.i)}return{size:[c,u,h],grid:d,palette:s,emissive:new Set(e?.emissive??[])}}function d_(n){const e=[],t=[],i=[],r=[],s=[],o=[],a=[],l=[],[c,u,h]=n.size,d=[c,u,h],p=(g,_,m)=>g<0||_<0||m<0||g>=c||_>=u||m>=h?0:n.grid[g+_*c+m*c*u];for(let g=0;g<3;g++){const _=(g+1)%3,m=(g+2)%3,f=d[_],E=d[m];for(let b=0;b<=d[g];b++){const S=new Int16Array(f*E);for(let P=0;P<E;P++)for(let A=0;A<f;A++){const T=Tc(g,A,P,b-1,p),D=Tc(g,A,P,b,p);T!==0&&D===0?S[A+P*f]=T:D!==0&&T===0&&(S[A+P*f]=-D)}for(let P=0;P<E;P++)for(let A=0;A<f;){const T=S[A+P*f];if(T===0){A+=1;continue}let D=1;for(;A+D<f&&S[A+D+P*f]===T;)D+=1;let y=1;e:for(;P+y<E;y++)for(let x=0;x<D;x++)if(S[A+x+(P+y)*f]!==T)break e;for(let x=0;x<y;x++)for(let C=0;C<D;C++)S[A+C+(P+x)*f]=0;h_(g,_,m,A,P,b,D,y,T,n,p,e,t,i,r,s,o,a,l),A+=D}}}return{solid:Ac(e,t,i,r),glow:Ac(s,o,a,l)}}function Tc(n,e,t,i,r){const s=[0,0,0];return s[n]=i,s[(n+1)%3]=e,s[(n+2)%3]=t,r(s[0],s[1],s[2])}function h_(n,e,t,i,r,s,o,a,l,c,u,h,d,p,g,_,m,f,E){const b=Math.abs(l),S=c.emissive.has(b),P=l>0?1:-1,A=[0,0,0];A[n]=P;const T=P>0?[[i,r],[i+o,r],[i+o,r+a],[i,r+a]]:[[i,r],[i,r+a],[i+o,r+a],[i+o,r]],D=[],y=[];for(const[q,Y]of T){const j=[0,0,0];j[n]=s,j[e]=q,j[t]=Y,D.push(j[0],j[1],j[2]);const W=S?3:f_(j[0],j[1],j[2],n,P,q,Y,i,r,u),oe=c.palette[b*4]/255,ue=c.palette[b*4+1]/255,Me=c.palette[b*4+2]/255,F=c_[W];y.push(oe*F,ue*F,Me*F)}const x=S?_:h,C=S?m:d,K=S?f:p,V=S?E:g,J=x.length/3;x.push(...D);for(let q=0;q<4;q++)C.push(A[0],A[1],A[2]);K.push(...y),V.push(J,J+1,J+2,J,J+2,J+3)}function f_(n,e,t,i,r,s,o,a,l,c){const u=(i+1)%3,h=(i+2)%3,d=s===a?-1:1,p=o===l?-1:1,g=[n,e,t],_=[n,e,t],m=[n,e,t];g[i]+=r>0?0:-1,_[i]+=r>0?0:-1,m[i]+=r>0?0:-1,g[i]=r>0?n:n-1,_[i]=g[i],m[i]=g[i],g[u]+=d,_[h]+=p,m[u]+=d,m[h]+=p;const f=c(g[0],g[1],g[2])!==0,E=c(_[0],_[1],_[2])!==0,b=c(m[0],m[1],m[2])!==0;return f&&E?0:3-(Number(f)+Number(E)+Number(b))}function Ac(n,e,t,i){return{positions:Float32Array.from(n),normals:Float32Array.from(e),colors:Float32Array.from(t),indices:Uint32Array.from(i)}}function p_(n,e){const{solid:t,glow:i}=d_(n),r=new At;if(r.scale.setScalar(e),t.positions.length){const s=new Tt(Rc(t),new Nr({vertexColors:!0,roughness:.68,metalness:.03}));r.add(s)}if(i.positions.length){const s=new Tt(Rc(i),new Ps({vertexColors:!0,toneMapped:!1}));r.add(s)}return r}function Rc(n){const e=new ln;return e.setAttribute("position",new wt(n.positions,3)),e.setAttribute("normal",new wt(n.normals,3)),e.setAttribute("color",new wt(n.colors,3)),e.setIndex(new wt(n.indices,1)),e}function m_(){const n=new Uint8Array(1024);for(let e=1;e<256;e++){const t=e*37&255,i=e*67&255,r=e*97&255;n[e*4]=t,n[e*4+1]=i,n[e*4+2]=r,n[e*4+3]=255}return n}const g_={tavern:{1:"buildings/tavern-1.vox"}},__={goblin:"heroes/goblin.vox"},Cc={chipped:[{file:"gear/knife.vox",socket:"handR"}],knife:[{file:"gear/knife.vox",socket:"handR"}],blade:[{file:"gear/knife.vox",socket:"handR"}],crownblade:[{file:"gear/knife.vox",socket:"handR"}],leathers:[{file:"gear/shield.vox",socket:"handL"}],mail:[{file:"gear/helmet.vox",socket:"head"},{file:"gear/shield.vox",socket:"handL"}]},ba=new Map,As=new Map;let Nu=0;function ku(){return Nu}function Mr(n){return ba.has(n)?As.has(n)?As.get(n)?"ready":"missing":"loading":"idle"}function Ea(n){if(ba.has(n))return;const e=x_(n);ba.set(n,e),e.then(t=>{As.set(n,t),Nu+=1,window.dispatchEvent(new Event("guild-models"))})}function wa(n){const e=As.get(n);return e===void 0?(Ea(n),null):e===null?null:{group:e.object(),meta:e.meta,size:e.size}}function v_(n){const e=[],t=n.weapon?Cc[n.weapon]:void 0,i=n.armour?Cc[n.armour]:void 0;return t&&e.push(...t),i&&e.push(...i),e}async function x_(n){const t=`./models/${n}`;try{const i=await fetch(t);if(!i.ok)return null;const r=await i.arrayBuffer();let s={};try{const a=await fetch(t.replace(/\.vox$/,".json"));a.ok&&(s=await a.json())}catch{s={}}const o=u_(r,s);return{meta:s,size:o.size,object:()=>p_(o,1)}}catch{return null}}function M_(n){const e=new Float32Array(n*3);for(let r=0;r<n;r++)e[r*3]=ct(r,9)*20,e[r*3+1]=ct(r,10)*4,e[r*3+2]=1+ct(r,11)*4;const t=new ln;t.setAttribute("position",new wt(e,3));const i=new Tu(t,new Ya({color:B.motes.emberColor,size:B.motes.emberSize,transparent:!0,opacity:B.motes.emberOpacity,depthWrite:!1,blending:Ao,sizeAttenuation:!0}));return i.frustumCulled=!1,{points:i,positions:e}}function S_(n,e,t,i,r){const{positions:s}=n,o=s.length/3,a=e.weather==="rain"||e.weather==="storm",l=e.weather==="snow",c=Ge.find(p=>p.id==="forge"),u=!!(c&&(e.buildings.forge.level>0||e.buildings.forge.upgradingTo>0)),h=n.points.material,d=B.motes;h.color.setHex(a?d.rainColor:l?d.snowColor:d.emberColor),h.size=a?d.rainSize:l?d.snowSize:d.emberSize,h.opacity=a?d.rainOpacity:d.emberOpacity;for(let p=0;p<o;p++){const g=!a&&!l&&p<o*d.emberShare;let _=s[p*3],m=s[p*3+1],f=s[p*3+2];a||l?(m-=t*(l?d.snowFall:d.rainFall),_+=t*(l?d.snowDrift:d.rainDrift),m<0&&(m=6+ct(p,1)*3,_=r-6+ct(p,2)*12,f=1+ct(p,4)*5)):g&&u&&c?(m+=t*d.emberRise,_+=Math.sin(m*4+p)*.004,m>4.5&&(m=1.2,_=c.x+c.w*.5+(ct(p,5)-.5)*1.2,f=2.2)):(m+=t*d.dustRise,_+=t*d.dustDrift,(m>5||_>r+8)&&(m=.4+ct(p,6)*3,_=r-5+ct(p,7)*10,f=1+ct(p,8)*4)),!i&&g&&!u&&(m=-2),s[p*3]=_,s[p*3+1]=m,s[p*3+2]=f}n.points.geometry.attributes.position.needsUpdate=!0}function y_(n,e,t,i){const r=new Map,s=[];for(const o of Ge){const a=e.buildings[o.id],l=a.upgradingTo>0,c=l?a.upgradingTo:a.level,u=Z0(o.id,c,t,i),h=new At;h.position.x=o.x;const d=b_(o.id,c);h.add(d??Ma(u.stamps));const p=Ma(V0(o.id).stamps);if(p.position.x=o.x,p.visible=l,n.add(h,p),r.set(o.id,{model:h,scaffold:p}),d){const g=B.authoredLamp;s.push({x:o.x+kr[o.id].w*Pn*g.xScale,y:g.y,z:g.z,color:g.color,intensity:g.intensity,distance:g.distance})}else for(const g of u.lamps)s.push({x:o.x+g.x*Pn,y:g.y*Pn,z:g.z*Pn,color:g.color,intensity:g.intensity,distance:g.distance});o.id==="tavern"&&c>0&&n.add(E_(e.innName,o.x))}return{roots:r,lamps:s}}function Pc(n,e){for(const t of Ge){const i=n.get(t.id);if(!i)continue;const r=e.buildings[t.id];if(r.upgradingTo>0){const s=Math.max(0,r.upgradeDoneAt-e.timeMs),o=1-Math.min(1,s/Re.upgradeMs);i.model.scale.y=B.scaffold.min+B.scaffold.span*o,i.scaffold.visible=!0}else i.model.scale.y=1,i.scaffold.visible=!1}}function b_(n,e){const t=g_[n]?.[e];if(!t)return null;const i=wa(t);return i?(i.group.scale.setScalar(kr[n].w*Pn/i.size[0]),i.group):null}function E_(n,e){const t=document.createElement("canvas");t.width=512,t.height=256;const i=t.getContext("2d");if(i){i.fillStyle="#3a2618",i.fillRect(0,0,512,256),i.strokeStyle="#e0c48a",i.lineWidth=14,i.strokeRect(16,16,480,224),i.fillStyle="#f6edd8",i.font='600 64px "Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',i.textAlign="center",i.textBaseline="middle";const a=n.length>18?`${n.slice(0,17)}…`:n;i.fillText(a,256,136)}const r=new y0(t);r.colorSpace=Lt;const s=B.sign,o=new Tt(new xi(s.width,s.height),new Nr({map:r,roughness:.62}));return o.position.set(e+s.x,s.y,s.z),o}class w_{constructor(e,t){this.renderer=e,this.look=t,this.target=new Yn(2,2,{type:pn,samples:0,depthBuffer:!0,stencilBuffer:!1}),this.target.texture.colorSpace=Lt,this.target.texture.wrapS=rn,this.target.texture.wrapT=rn,this.material=T_();const i=new Tt(new xi(2,2),this.material);i.frustumCulled=!1,this.postScene.add(i),this.apply()}target;postScene=new $a;postCam=new Va(-1,1,1,-1,0,1);material;look;active=!0;checked=!1;note="on · tilt-shift and bloom";setLook(e){this.look=e,this.apply()}resize(e,t){try{this.target.setSize(Math.max(2,e),Math.max(2,t)),this.target.texture.wrapS=rn,this.target.texture.wrapT=rn,this.checked=!1,this.active=!0,this.note=this.look==="full"?"on · tilt-shift and bloom":"on · bloom only"}catch{this.active=!1,this.note="off · render target failed, scene drawn direct"}this.apply()}report(){return`${this.look==="full"?"Detail":"Simple"} · ${this.note}`}render(e,t){if(!this.active){this.renderer.setRenderTarget(null),this.renderer.render(e,t);return}if(this.renderer.setRenderTarget(this.target),this.renderer.render(e,t),!this.confirm()){this.renderer.setRenderTarget(null),this.renderer.render(e,t);return}this.renderer.setRenderTarget(null),this.material.uniforms.tDiffuse.value=this.target.texture,this.renderer.render(this.postScene,this.postCam)}dispose(){this.target.dispose()}confirm(){if(this.checked)return this.active;this.checked=!0;const e=this.renderer.getContext(),t=e.checkFramebufferStatus(e.FRAMEBUFFER);return t===e.FRAMEBUFFER_COMPLETE?!0:(this.active=!1,this.note=`off · framebuffer ${t}, scene drawn direct`,this.apply(),!1)}apply(){this.material.uniforms.dof.value=this.look==="full"&&this.active?1:0,this.material.uniforms.bloom.value=this.active?this.look==="full"?B.post.fullBloom:B.post.lightBloom:0}}function T_(){return new Dn({glslVersion:fa,uniforms:{tDiffuse:{value:null},bloom:{value:B.post.fullBloom},dof:{value:1}},vertexShader:`
      out vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      uniform sampler2D tDiffuse;
      uniform float bloom;
      uniform float dof;
      in vec2 vUv;
      out vec4 fragColor;
      vec3 sampleAt(vec2 uv) {
        return texture(tDiffuse, clamp(uv, vec2(${B.post.uvClamp}), vec2(${1-B.post.uvClamp}))).rgb;
      }
      void main() {
        vec3 base = sampleAt(vUv);
        vec3 glow = vec3(0.0);
        for (int i = 0; i < ${B.post.taps}; i++) {
          float a = float(i) * ${B.post.ring};
          vec2 dir = vec2(cos(a), sin(a));
          vec3 near = sampleAt(vUv + dir * ${B.post.nearRadius});
          vec3 wide = sampleAt(vUv + dir * ${B.post.wideRadius});
          glow += max(near - vec3(${B.post.nearThreshold}), 0.0);
          glow += max(wide - vec3(${B.post.wideThreshold}), 0.0) * ${B.post.wideWeight};
        }
        glow *= bloom * ${B.post.bloomGain};
        float along = abs(vUv.y - ${B.post.focusY});
        float amount = smoothstep(${B.post.focusInner}, ${B.post.focusOuter}, along) * dof;
        vec3 soft = base;
        if (amount > ${B.post.blurStart}) {
          float spread = ${B.post.blurSpread} * amount;
          soft = sampleAt(vUv) * 0.18;
          soft += sampleAt(vUv + vec2(0.0, spread)) * 0.14;
          soft += sampleAt(vUv + vec2(0.0, -spread)) * 0.14;
          soft += sampleAt(vUv + vec2(0.0, spread * 1.8)) * 0.1;
          soft += sampleAt(vUv + vec2(0.0, -spread * 1.8)) * 0.1;
          soft += sampleAt(vUv + vec2(spread * 0.7, spread * 0.45)) * 0.09;
          soft += sampleAt(vUv + vec2(-spread * 0.7, -spread * 0.45)) * 0.09;
          soft += sampleAt(vUv + vec2(spread, 0.0)) * 0.08;
          soft += sampleAt(vUv + vec2(-spread, 0.0)) * 0.08;
        }
        vec3 color = mix(base, soft, amount) + glow;
        float vig = smoothstep(${B.post.vignetteFar}, ${B.post.vignetteNear}, length((vUv - 0.5) * vec2(${B.post.vignetteX}, ${B.post.vignetteY})));
        color *= mix(${B.post.vignetteFloor}, 1.0, vig);
        fragColor = vec4(color, 1.0);
      }
    `,depthTest:!1,depthWrite:!1,toneMapped:!1})}function A_(n,e){const t=new wu({canvas:n,antialias:e,alpha:!1,powerPreference:"high-performance",stencil:!1});return t.outputColorSpace=Lt,t.toneMapping=Da,t.toneMappingExposure=B.exposureBase,t.setClearColor(B.clear,1),t}const An=.13,R_=new jn(1,1,1);function Ue(n,e,t,i,r,s,o,a,l={}){const c=new Tt(R_,Lu({color:a,roughness:l.roughness??.72,metalness:l.metalness??.02,emissive:l.emissive,intensity:l.intensity}));return c.scale.set(r*An,s*An,o*An),c.position.set((e+r/2)*An,(t+s/2)*An,(i+o/2)*An),n.add(c),c}function Oi(n,e,t,i){const r=new At;return r.position.set(e*An,t*An,i*An),n.add(r),r}function C_(n,e){return e==="goblin"?6964784:n==="striker"?9059634:n==="warden"?2899298:4020800}function P_(n){return n==="blade"||n==="crownblade"?"sword":n==="knife"||n==="chipped"?"knife":null}function nl(n){const e=new At,t=new At;e.add(t);const i=D_(n.species,n.seed),r=n.town?6968132:C_(n.classId,n.species),o=n.species==="burrowkin"||n.species==="stonebound"?4.2:3.4,a=-o/2,l=Oi(t,a+.7,3.2,0),c=Oi(t,a+o-1.5,3.2,0);Ue(l,-.55,-3.1,-.55,1.1,3.1,1.1,3811874),Ue(c,-.55,-3.1,-.55,1.1,3.1,1.1,3811874),Ue(l,-.65,-3.5,-.7,1.3,.7,1.6,2365456),Ue(c,-.65,-3.5,-.7,1.3,.7,1.6,2365456),Ue(t,a,3,-1.1,o,3.2,2.2,r),Ue(t,a+.3,3.1,1.05,o-.6,1.6,.25,Fu(r));const u=Oi(t,a,5.6,0),h=Oi(t,a+o,5.6,0);Ue(u,-1.15,-2.6,-.55,1.15,2.6,1.1,i),Ue(h,0,-2.6,-.55,1.15,2.6,1.1,i);const d=o+2.2,p=-d/2;Ue(t,p,6.3,-1.7,d,4.6,3.4,i),I_(t,n.species,p,d,i),U_(t,n.species,p,d,i);const g=Oi(t,0,10.6,0),_=Oi(t,0,5.2,-1.3);n.town?n.species==="goblin"&&Ou(g):N_(n,g,u,h,_,r);const m=new At;_.add(m),Ue(m,-.8,0,-1.1,1.6,1.5,1.3,6965804),Ue(m,-.7,1.3,-.9,1.4,.3,1,12886362,{metalness:.45,roughness:.4}),m.visible=!1,e.scale.setScalar(1.7);const f=new At;for(f.name="proc";t.children.length;)f.add(t.children[0]);return t.add(f),L_(n,t,f,e),{root:e,setStep(E,b){const S=b?Math.sin(E):Math.sin(E*.35)*.2;l.rotation.x=S*.7,c.rotation.x=-S*.7,u.rotation.x=-S*.5,h.rotation.x=S*.5,t.position.y=Math.abs(S)*.04},setCarry(E){m.visible=E}}}function L_(n,e,t,i){if(n.town)return;const r=__[n.species];if(!r)return;const s=()=>{if(Mr(r)==="idle"&&Ea(r),Mr(r)==="loading")return!1;if(Mr(r)==="missing")return!0;const o=v_(n);for(const u of o)if(Mr(u.file)==="idle"&&Ea(u.file),Mr(u.file)==="loading")return!1;const a=wa(r);if(!a)return!0;t.visible=!1,i.scale.setScalar(1);const l=e.getObjectByName("authored");l&&e.remove(l);const c=2.15/a.size[1];a.group.scale.setScalar(c),a.group.position.set(-a.size[0]*c*.5,0,-a.size[2]*c*.5),a.group.name="authored";for(const u of o){const h=wa(u.file),d=a.meta.sockets?.[u.socket];if(!h||!d)continue;const p=h.meta.origin??[0,0,0],g=h.meta.rotation??[0,0,0];h.group.position.set(-p[0],-p[2],-p[1]);const _=new At;_.position.set(d[0],d[2],d[1]),_.rotation.set(g[0],g[1],g[2]),_.add(h.group),a.group.add(_)}return e.add(a.group),!0};if(!s()){const o=()=>{s()&&window.removeEventListener("guild-models",o)};window.addEventListener("guild-models",o)}}function Fu(n){const e=Math.max(0,(n>>16&255)-28),t=Math.max(0,(n>>8&255)-24),i=Math.max(0,(n&255)-20);return e<<16|t<<8|i}function D_(n,e){return n==="goblin"?7252042+e%3*266240:n==="burrowkin"?9069124:n==="corvi"?2895414:n==="mirefolk"?7248456:n==="stonebound"?9277848:13803642+e%4*262656}function I_(n,e,t,i,r){const s=e==="corvi"?15778378:1709070,o=8.15,a=1.55;Ue(n,t+i*.22,o,a,.7,.7,.25,s),Ue(n,t+i*.62,o,a,.7,.7,.25,s),Ue(n,t+i*.32,o+.35,a+.12,.22,.22,.12,16052196),Ue(n,t+i*.72,o+.35,a+.12,.22,.22,.12,16052196),Ue(n,t+i*.38,o-.7,a,i*.24,.22,.18,Fu(r))}function U_(n,e,t,i,r){if(e==="goblin"){const s=Ue(n,t-1.3,7.6,.2,1.5,2.2,.45,r),o=Ue(n,t+i-.2,7.6,.2,1.5,2.2,.45,r);s.rotation.z=.7,o.rotation.z=-.7}else e==="human"?Ue(n,t+.3,10.2,-1.5,i-.6,1.3,3,3810328):e==="burrowkin"?(Ue(n,t+.4,8.4,-.4,i-.8,1.1,1.2,15919836),Ue(n,t-.4,8.6,.1,1.1,1.2,1,r),Ue(n,t+i-.7,8.6,.1,1.1,1.2,1,r),Ue(n,t+i*.35,7.5,1.5,1.6,.7,1.1,4863016)):e==="corvi"?(Ue(n,t+i*.35,7.6,1.6,1.3,.7,1.6,14721104),Ue(n,t-.6,6.4,-.6,.5,2.4,2.4,1842726),Ue(n,t+i,6.4,-.6,.5,2.4,2.4,1842726)):e==="mirefolk"?Ue(n,t+.5,7.2,1.2,i-1,1.2,.4,13030554):(Ue(n,t+1,7.4,.4,1.1,.5,.4,10150088,{emissive:8257504,intensity:.5}),Ue(n,t+1,6.6,-1.4,1.2,1.1,.4,4876864))}function Ou(n){Ue(n,-3.1,-1.2,-2,6.2,1.5,4.2,5913128,{roughness:.75}),Ue(n,-3.3,-2.6,-2.1,.7,2.2,3.6,4861980),Ue(n,2.6,-2.6,-2.1,.7,2.2,3.6,4861980),Ue(n,-2.6,-3.4,-2,5.2,2.4,.35,5913128,{roughness:.8})}function N_(n,e,t,i,r,s){(n.species==="goblin"||n.armour==="leathers"||n.classId==="scout")&&n.armour!=="mail"&&Ou(e),n.armour==="mail"&&(Ue(e,-2.6,-1.1,-1.8,5.2,1.5,3.8,2764340),Ue(e,-2.4,-.9,-1.6,4.8,1.3,3.4,11581118,{metalness:.65,roughness:.28}),Ue(t,-2.4,-4.2,-.7,.35,2.6,1.8,1711136),Ue(t,-2.2,-4,-.5,2.2,2.4,.45,10134188,{metalness:.55,roughness:.32}));const a=P_(n.weapon);if(a){const l=a==="sword"?4.2:2.6;Ue(i,.15,-3.4,-.15,.7,.7,.5,2365456),Ue(i,.3,-3.3-l,-.05,.28,l,.18,1711136),Ue(i,.38,-3.2-l,.02,.16,l-.2,.1,n.weapon==="crownblade"?15786672:15001838,{metalness:.75,roughness:.2,emissive:n.weapon==="crownblade"?12886362:0,intensity:.35})}(n.classId==="scout"||n.armour)&&(Ue(r,-.9,-.4,-1.3,.3,2.2,1.3,2365456),Ue(r,-.7,-.2,-1.1,1.6,2,1.1,6964784,{roughness:.8})),(n.armour||n.species==="goblin")&&(Ue(r,-1.6,.4,.15,3.2,3.2,.2,2365456),Ue(r,-1.45,.55,.28,2.9,2.9,.18,s,{roughness:.82}))}function k_(n,e,t,i){const r=Ge.find(a=>a.id==="tavern")??Ge[0],s=Ge.find(a=>a.id==="gate")??Ge[Ge.length-1],o=new Set;for(const a of t.heroes){if(a.status==="dead"||a.status==="retired")continue;o.add(a.id);const l=`${a.species}:${a.weapon??""}:${a.armour??""}:${a.classId}`;let c=e.get(a.id);if(!c||c.key!==l){c&&n.remove(c.figure.root);const h=nl({species:a.species,seed:a.seed,weapon:a.weapon,armour:a.armour,classId:a.classId});n.add(h.root),c={figure:h,key:l,phase:a.seed},e.set(a.id,c)}const u=F_(a,t,r,s);c.figure.root.visible=!u.hidden,c.figure.root.position.set(u.x,u.y,u.z),c.figure.root.rotation.y=u.face,c.phase+=i*(u.moving?B.hero.walkRate:B.hero.idleRate),c.figure.setStep(c.phase,u.moving),c.figure.setCarry(u.carry)}for(const[a,l]of e)o.has(a)||(n.remove(l.figure.root),e.delete(a))}function F_(n,e,t,i){const r=e.parties.find(m=>m.heroIds.includes(n.id)),s=r?Math.max(0,r.heroIds.indexOf(n.id)):e.heroes.indexOf(n),o=B.hero,a=t.x+o.homeX+s%4*o.homeSpread,l=o.homeZ+s%2*o.homeZStep,c=i.x+i.w*.5;if(!r||n.status!=="away")return{x:a,y:0,z:l,face:o.faceIdle,moving:!1,carry:!1,hidden:!1};const u=r.phase!=="returning",h=r.phase==="marching"?r.travelled:r.phase==="returning"?1-r.travelled:1,d=a+(c-a)*h+s*o.lineGap,p=l+(o.gateZ-l)*h;let g=0;r.phase==="marching"&&r.travelled>o.marchDrop&&(g=-((r.travelled-o.marchDrop)/o.returnDrop)*o.dropDepth),r.phase==="returning"&&r.travelled<o.returnDrop&&(g=-(1-r.travelled/o.returnDrop)*o.dropDepth);const _=r.phase==="returning"&&(r.gold>0||r.loot.length>0);return{x:d,y:g,z:p,face:u?Math.PI/2:-Math.PI/2,moving:r.phase!=="delving",carry:_,hidden:r.phase==="delving"}}const O_=["human","burrowkin","mirefolk","corvi"];function B_(){const n=[],e=[],t=B.town;return O_.forEach((i,r)=>{const s=nl({species:i,seed:r+2,weapon:null,armour:null,classId:"scout",town:!0});e.push(s.root),n.push({figure:s,x:t.origin+r*t.spacing,z:t.z+r%2*t.zStep,dir:r%2===0?1:-1,phase:r})}),{towns:n,roots:e}}function z_(n,e){const t=B.town,i=Pr-t.endPad;for(const r of n)r.x+=r.dir*e*t.speed,(r.x<t.minX||r.x>i)&&(r.dir*=-1),r.phase+=e*t.step,r.figure.root.position.set(r.x,0,r.z),r.figure.root.rotation.y=r.dir>0?Math.PI/2:-Math.PI/2,r.figure.setStep(r.phase,!0),r.figure.setCarry(!1)}class H_{renderer;scene=new $a;camera;view;lights;post;world=new At;actors=new At;motes;roots=new Map;heroActors=new Map;towns;builtKey="";city=null;cityKey="";cssW=0;cssH=0;lastNow=0;fpsFrames=0;fpsStamp=0;constructor(e,t){const i=G_();this.renderer=A_(e,i==="full"),this.camera=new Bt(36,1,B.camera.near,B.camera.far),this.scene.add(this.world,this.actors),this.lights=o_(this.scene),this.post=new w_(this.renderer,i),this.motes=M_(i==="full"?B.fullMoteCount:B.lightMoteCount),this.scene.add(this.motes.points);const r=B_();this.towns=r.towns;for(const s of r.roots)this.actors.add(s);this.view=new r_(e,this.camera,t),this.resize()}destroy(){this.view.destroy(),this.post.dispose(),this.renderer.dispose()}setLook(e){try{localStorage.setItem(B.lookKey,e)}catch{}this.post.setLook(e),this.cssW=0,this.resize()}lookMode(){return this.post.look}postReport(){return this.post.report()}resize(){const e=this.renderer.domElement.getBoundingClientRect(),t=Math.max(1,e.width),i=Math.max(1,e.height),r=this.post.look==="light"?1:Math.min(B.pixelRatioCap,window.devicePixelRatio||1);this.renderer.setPixelRatio(r),this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.view.cssW=t,this.view.cssH=i,this.view.aim(),this.cssW=t,this.cssH=i,this.post.resize(Math.floor(t*r),Math.floor(i*r))}focus(e){this.view.focus(e)}nudge(e){this.view.nudge(e)}frame(e,t){const i=this.lastNow?Math.min(B.camera.maxDt,t-this.lastNow):B.camera.defaultDt;this.lastNow=t,this.view.tick();const r=this.renderer.domElement.getBoundingClientRect();(Math.abs(r.width-this.cssW)>1||Math.abs(r.height-this.cssH)>1)&&this.resize();const s=er(e.timeMs),o=an(e.timeMs),a=a_(s);if(this.ensureWorld(e,a,o),this.syncCity(a),k_(this.actors,this.heroActors,e,i),z_(this.towns,i),l_(this.lights,this.renderer,this.scene,s,o,e.weather,a,this.city,this.view.cam),S_(this.motes,e,i,a,this.view.cam),this.view.aim(),this.city){for(const l of this.city.layers)l.group.position.x=this.view.cam*l.lag;this.city.sky.position.x=this.view.cam}this.post.render(this.scene,this.camera),this.noteFps(t)}ensureWorld(e,t,i){const r=e.weather==="rain"||e.weather==="storm",s=e.weather==="snow",a=`${Ge.map(d=>{const p=e.buildings[d.id];return`${d.id}:${p.level}:${p.upgradingTo}`}).join(",")}|${t?1:0}|${i}|${r?1:0}|${s?1:0}|${e.innName}|${ku()}`;if(a===this.builtKey){Pc(this.roots,e);return}this.builtKey=a,this.world.clear(),this.world.add(Ma(s_(r||t,s,i)));const l=i==="winter"||s,c=y_(this.world,e,t,l);this.roots=c.roots;const u=this.post.look==="full"?B.fullLampKeep:B.lightLampKeep,h=[...c.lamps].sort((d,p)=>p.intensity-d.intensity);this.lights.lamps.forEach((d,p)=>{const g=h[p];if(!g||p>=u){d.intensity=0;return}d.color.setHex(g.color),d.position.set(g.x,g.y,g.z),d.intensity=g.intensity,d.distance=g.distance}),Pc(this.roots,e)}syncCity(e){const t=`${e?1:0}|${this.post.look}|${Math.round(Pr)}`;if(t===this.cityKey&&this.city)return;this.cityKey=t,this.city&&this.scene.remove(this.city.root);const i=J0(Pr,e&&this.post.look==="full");if(this.post.look!=="full")for(const r of i.layers)r.group.visible=!1;this.scene.add(i.root),this.city=i}noteFps(e){if(this.fpsFrames+=1,this.fpsStamp||(this.fpsStamp=e),e-this.fpsStamp<500)return;const t=Math.round(this.fpsFrames*1e3/(e-this.fpsStamp));this.renderer.domElement.dataset.fps=String(t),this.fpsFrames=0,this.fpsStamp=e}}function G_(){try{const n=localStorage.getItem(B.lookKey);if(n==="full"||n==="light")return n}catch{}return"full"}function Bi(n){return new Promise((e,t)=>{const i=new Image;i.onload=()=>e(i),i.onerror=()=>t(new Error(`sprite ${n}`)),i.src=n})}function V_(n){const e=document.createElement("canvas");e.width=n.width*3,e.height=n.height;const t=e.getContext("2d");if(!t)return e;t.imageSmoothingEnabled=!1;for(let a=0;a<3;a++)t.drawImage(n,a*n.width,0);const i=document.createElement("canvas");i.width=Math.max(2,Math.round(e.width/4)),i.height=Math.max(2,Math.round(e.height/4));const r=i.getContext("2d"),s=document.createElement("canvas");s.width=e.width,s.height=e.height;const o=s.getContext("2d");return!r||!o?e:(r.imageSmoothingEnabled=!0,o.imageSmoothingEnabled=!0,r.drawImage(e,0,0,i.width,i.height),o.drawImage(i,0,0,s.width,s.height),r.drawImage(s,0,0,i.width,i.height),o.drawImage(i,0,0,s.width,s.height),s)}function vo(n){const t=document.createElement("canvas");t.width=48,t.height=48;const i=t.getContext("2d");if(!i)return t;const r=48/2,s=i.createRadialGradient(r,r,0,r,r,r);return s.addColorStop(0,`rgba(${n[0]}, ${n[1]}, ${n[2]}, 0.95)`),s.addColorStop(.35,`rgba(${n[0]}, ${n[1]}, ${n[2]}, 0.35)`),s.addColorStop(1,`rgba(${n[0]}, ${n[1]}, ${n[2]}, 0)`),i.fillStyle=s,i.fillRect(0,0,48,48),t}async function W_(n){const e=`${n}sprites/`,i=await(await fetch(`${e}manifest.json`)).json(),r=Object.keys(i.buildings),s=await Promise.all(r.map(async g=>{const _=i.buildings[g];if(!_)return[g,null,null];const m=await Bi(`${e}${_.file}`),f=await Bi(`${e}${_.file.replace(".png",".n.png")}`);return[g,m,f]})),o=Object.keys(i.parts??{}),a=await Promise.all(o.map(async g=>{const _=i.parts[g];if(!_)return[g,null,null];const m=await Bi(`${e}${_.file}`),f=await Bi(`${e}${_.file.replace(".png",".n.png")}`);return[g,m,f]})),l=await Bi(`${e}${i.city.file}`),c=await Bi(`${e}${i.ground.file}`),u={},h={};for(const[g,_,m]of s)_&&(u[g]=_),m&&(h[g]=m);const d={},p={};for(const[g,_,m]of a)_&&(d[g]=_),m&&(p[g]=m);return{manifest:i,buildings:u,normals:h,parts:d,partNormals:p,city:V_(l),ground:c,glows:{warm:vo([255,186,92]),fire:vo([255,120,40]),green:vo([90,230,120])}}}function X_(){const n=document.createElement("canvas");n.width=6,n.height=16;const e=n.getContext("2d");return e&&(e.fillStyle="#8a5a32",e.fillRect(2,10,2,6),e.fillStyle="#d7dde6",e.fillRect(2,1,2,10),e.fillStyle="#f4f7fb",e.fillRect(2,1,1,8)),n}function $_(){const n=document.createElement("canvas");n.width=12,n.height=14;const e=n.getContext("2d");return e&&(e.fillStyle="#6a3a28",e.fillRect(2,1,8,10),e.fillRect(3,11,6,2),e.fillStyle="#c4a15a",e.fillRect(5,3,2,6),e.fillStyle="#8d3030",e.fillRect(3,4,6,2)),n}function q_(){const n=document.createElement("canvas");n.width=16,n.height=10;const e=n.getContext("2d");return e&&(e.fillStyle="#3a424c",e.fillRect(2,3,12,5),e.fillRect(3,1,10,3),e.fillStyle="#9aa4b0",e.fillRect(3,2,8,2),e.fillStyle="#1c222a",e.fillRect(4,6,7,2)),n}function Y_(){const n=document.createElement("canvas");n.width=24,n.height=8;const e=n.getContext("2d");return e&&(e.fillStyle="rgba(0,0,0,0.45)",e.beginPath(),e.ellipse(12,4,11,3,0,0,Math.PI*2),e.fill()),n}function K_(){return{lamp:j_(),barrel:Z_(),crate:J_(),sign:Q_()}}function j_(){const n=document.createElement("canvas");n.width=14,n.height=48;const e=n.getContext("2d");return e&&(e.fillStyle="#2a241c",e.fillRect(6,10,2,38),e.fillStyle="#3a3428",e.fillRect(4,44,6,3),e.fillStyle="#6a5438",e.fillRect(3,6,8,6),e.fillStyle="#ffb060",e.fillRect(4,7,6,4)),n}function Z_(){const n=document.createElement("canvas");n.width=16,n.height=18;const e=n.getContext("2d");return e&&(e.fillStyle="#6a4630",e.fillRect(2,2,12,14),e.fillStyle="#3a2818",e.fillRect(2,5,12,2),e.fillRect(2,11,12,2)),n}function J_(){const n=document.createElement("canvas");n.width=16,n.height=14;const e=n.getContext("2d");return e&&(e.fillStyle="#8a6844",e.fillRect(1,2,14,11),e.fillStyle="#5a4030",e.fillRect(1,2,14,2),e.fillRect(7,2,2,11)),n}function Q_(){const n=document.createElement("canvas");n.width=18,n.height=28;const e=n.getContext("2d");return e&&(e.fillStyle="#3a2a1c",e.fillRect(8,10,2,18),e.fillStyle="#e6d3a8",e.fillRect(1,1,16,10),e.fillStyle="#3a2818",e.fillRect(3,3,10,2),e.fillRect(3,7,7,2)),n}function Lc(n){return`#${n.toString(16).padStart(6,"0")}`}function ev(n,e){const t=n<B.nightEnd||n>=B.nightStart,i=n>=B.duskStart&&n<B.duskEnd,r=n>=B.nightEnd&&n<B.dawnEnd,s=B.colors;let o=t?s.nightTop:i?s.duskTop:r?s.dawnTop:s.dayTop,a=t?s.nightHorizon:i?s.duskHorizon:r?s.dawnHorizon:s.dayHorizon;(e==="rain"||e==="storm"||e==="fog")&&(o=t?s.rainNightTop:s.rainDayTop,a=t?s.rainNightHorizon:s.rainDayHorizon);const l=t?1:i||r?.7:.34,c=t?1:i||r?.45:.22,u=t?"#66789e":i||r?"#e2c2ae":"#fff6ea",h=e==="fog"?.32:e==="storm"?.24:e==="rain"?.14:t?.08:.03,d=t?.04:i||r?.1:.42;return{top:Lc(o),horizon:Lc(a),grade:u,gradeAlpha:c,glow:l,fogAlpha:h,cityWash:d}}const tv=`#version 300 es
layout(location=0) in vec2 aPos;
uniform vec4 uRect;
uniform vec2 uView;
uniform float uRot;
uniform vec2 uPivot;
uniform float uFlip;
out vec2 vUv;
out vec2 vScreen;
void main() {
  vec2 local = (aPos - uPivot) * uRect.zw;
  float c = cos(uRot);
  float s = sin(uRot);
  local = vec2(c * local.x - s * local.y, s * local.x + c * local.y);
  vec2 screen = local + uPivot * uRect.zw + uRect.xy;
  vScreen = screen;
  float u = uFlip > 0.5 ? 1.0 - aPos.x : aPos.x;
  vUv = vec2(u, aPos.y);
  vec2 clip = vec2(screen.x / uView.x * 2.0 - 1.0, 1.0 - screen.y / uView.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
}`,nv=`#version 300 es
precision mediump float;
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform vec3 uTint;
uniform float uAlpha;
uniform int uMode;
uniform vec3 uAmbient;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform int uLightCount;
uniform vec3 uLightPos[4];
uniform vec3 uLightColor[4];
uniform float uLightRadius[4];
uniform float uFade;
in vec2 vUv;
in vec2 vScreen;
out vec4 fragColor;
void main() {
  vec4 albedo = texture(uAlbedo, vUv);
  if (albedo.a < 0.08) discard;
  vec3 color = albedo.rgb * uTint;
  if (uMode == 1) {
    color *= uAmbient + uSunColor * 0.35;
  } else if (uMode == 0 || uMode == 3) {
    vec3 N = texture(uNormal, vUv).rgb * 2.0 - 1.0;
    if (uMode == 3) N = vec3(0.0, 0.15, 1.0);
    if (length(N) < 0.2) N = vec3(0.0, 0.0, 1.0);
    N = normalize(N);
    float ndl = clamp(dot(N, normalize(uSunDir)) * 0.55 + 0.62, 0.2, 1.0);
    vec3 lit = uAmbient + uSunColor * ndl;
    for (int i = 0; i < 4; i++) {
      if (i >= uLightCount) break;
      vec2 delta = uLightPos[i].xy - vScreen;
      float dist = length(delta);
      float reach = uLightRadius[i];
      float att = clamp(1.0 - dist / reach, 0.0, 1.0);
      att *= att;
      vec3 L = normalize(vec3(delta, uLightPos[i].z));
      float lambert = clamp(dot(N, L), 0.0, 1.0);
      lit += uLightColor[i] * lambert * att;
      if (uMode == 3 && abs(delta.x) < reach * 0.35) {
        float streak = smoothstep(reach * 0.35, 0.0, abs(delta.x));
        lit += uLightColor[i] * streak * att * 1.4;
      }
    }
    color *= lit;
  }
  float fade = uMode == 2 ? smoothstep(0.05, 0.95, 1.0 - vUv.y) : 1.0;
  fragColor = vec4(color, albedo.a * uAlpha * fade * uFade);
}`,iv=`#version 300 es
precision mediump float;
uniform sampler2D uScene;
uniform vec2 uSize;
uniform float uBlur;
in vec2 vUv;
out vec4 fragColor;
vec3 tap(vec2 uv) {
  vec2 snapped = (floor(uv * uSize) + 0.5) / uSize;
  return texture(uScene, clamp(snapped, vec2(0.0), vec2(1.0))).rgb;
}
void main() {
  vec2 snapped = (floor(vUv * uSize) + 0.5) / uSize;
  vec3 base = texture(uScene, clamp(snapped, vec2(0.0), vec2(1.0))).rgb;
  float along = abs(vUv.y - 0.46);
  float amount = smoothstep(0.18, 0.42, along) * uBlur;
  vec3 soft = base;
  if (amount > 0.02) {
    vec2 step = vec2(0.0, 2.0) / uSize;
    soft = base * 0.4;
    soft += tap(vUv + step) * 0.2;
    soft += tap(vUv - step) * 0.2;
    soft += tap(vUv + step * 2.0) * 0.1;
    soft += tap(vUv - step * 2.0) * 0.1;
  }
  fragColor = vec4(mix(base, soft, amount), 1.0);
}`,rv=`#version 300 es
layout(location=0) in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos;
  gl_Position = vec4(aPos * 2.0 - 1.0, 0.0, 1.0);
}`;class sv{gl;program;post;quad;target;sceneTex;textures=new Map;flat;viewW=2;viewH=2;scale=1;cssW=2;cssH=2;constructor(e){const t=e.getContext("webgl2",{alpha:!1,antialias:!1,premultipliedAlpha:!1});if(!t)throw new Error("webgl2");this.gl=t,this.program=Dc(t,tv,nv),this.post=Dc(t,rv,iv),this.quad=t.createBuffer()??(()=>{throw new Error("buffer")})(),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,0,1,1,0,1]),t.STATIC_DRAW),this.sceneTex=t.createTexture()??(()=>{throw new Error("tex")})(),this.target=t.createFramebuffer()??(()=>{throw new Error("fb")})(),this.flat=this.makeFlat(),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA)}resize(e,t,i){this.cssW=Math.max(2,Math.round(e)),this.cssH=Math.max(2,Math.round(t)),this.scale=i,this.viewW=this.cssW,this.viewH=this.cssH;const r=this.gl;r.bindTexture(r.TEXTURE_2D,this.sceneTex),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,this.cssW,this.cssH,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.bindFramebuffer(r.FRAMEBUFFER,this.target),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,this.sceneTex,0)}begin(e){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.target),t.viewport(0,0,this.cssW,this.cssH),t.clearColor(e[0],e[1],e[2],1),t.clear(t.COLOR_BUFFER_BIT),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA)}draw(e,t){const i=this.gl;i.blendFunc(e.additive?i.ONE:i.SRC_ALPHA,e.additive?i.ONE:i.ONE_MINUS_SRC_ALPHA),i.useProgram(this.program),i.bindBuffer(i.ARRAY_BUFFER,this.quad),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);const r=this.texture(e.albedo,e.mode===2,e.fresh===!0),s=e.normal?this.texture(e.normal,!1,!1):this.flat;i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,r),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,s);const o=(e.lights??[]).slice(0,4);Sr(i,this.program,"uAlbedo",0),Sr(i,this.program,"uNormal",1),xo(i,this.program,"uView",this.viewW,this.viewH),ov(i,this.program,"uRect",e.x,e.y,e.w,e.h),zi(i,this.program,"uRot",e.rot??0),xo(i,this.program,"uPivot",e.pivotX??0,e.pivotY??0),zi(i,this.program,"uFlip",e.flip?1:0),zi(i,this.program,"uAlpha",e.alpha??1),zi(i,this.program,"uFade",1);const a=e.tint??[1,1,1];Hi(i,this.program,"uTint",a[0],a[1],a[2]),Sr(i,this.program,"uMode",e.mode??0),Hi(i,this.program,"uAmbient",t.ambient[0],t.ambient[1],t.ambient[2]),Hi(i,this.program,"uSunDir",t.dir[0],t.dir[1],t.dir[2]),Hi(i,this.program,"uSunColor",t.color[0],t.color[1],t.color[2]),Sr(i,this.program,"uLightCount",o.length);for(let l=0;l<4;l++){const c=o[l];Hi(i,this.program,`uLightPos[${l}]`,c?.x??0,c?.y??0,c?.z??28),Hi(i,this.program,`uLightColor[${l}]`,c?.r??0,c?.g??0,c?.b??0),zi(i,this.program,`uLightRadius[${l}]`,c?.radius??1)}i.drawArrays(i.TRIANGLES,0,6)}present(e){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,this.cssW*this.scale,this.cssH*this.scale),t.disable(t.BLEND),t.useProgram(this.post),t.bindBuffer(t.ARRAY_BUFFER,this.quad),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.sceneTex),Sr(t,this.post,"uScene",0),xo(t,this.post,"uSize",this.cssW,this.cssH),zi(t,this.post,"uBlur",e?1:0),t.drawArrays(t.TRIANGLES,0,6),t.enable(t.BLEND)}destroy(){const e=this.gl;e.deleteProgram(this.program),e.deleteProgram(this.post),e.deleteBuffer(this.quad),e.deleteFramebuffer(this.target),e.deleteTexture(this.sceneTex),e.deleteTexture(this.flat);for(const t of this.textures.values())e.deleteTexture(t);this.textures.clear()}texture(e,t,i){const r=this.gl,s=this.textures.get(e);if(s&&!i)return s;const o=s??r.createTexture();if(!o)throw new Error("tex");if(r.bindTexture(r.TEXTURE_2D,o),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e),!s){const a=t?r.LINEAR:r.NEAREST;r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,a),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,a),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),this.textures.set(e,o)}return o}makeFlat(){const e=this.gl,t=e.createTexture();if(!t)throw new Error("flat");return e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([128,128,255,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),t}}function Dc(n,e,t){const i=(s,o)=>{const a=n.createShader(s);if(!a)throw new Error("shader");if(n.shaderSource(a,o),n.compileShader(a),!n.getShaderParameter(a,n.COMPILE_STATUS))throw new Error(n.getShaderInfoLog(a)??"shader");return a},r=n.createProgram();if(!r)throw new Error("program");if(n.attachShader(r,i(n.VERTEX_SHADER,e)),n.attachShader(r,i(n.FRAGMENT_SHADER,t)),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw new Error(n.getProgramInfoLog(r)??"link");return r}function zi(n,e,t,i){n.uniform1f(n.getUniformLocation(e,t),i)}function Sr(n,e,t,i){n.uniform1i(n.getUniformLocation(e,t),i)}function xo(n,e,t,i,r){n.uniform2f(n.getUniformLocation(e,t),i,r)}function Hi(n,e,t,i,r,s){n.uniform3f(n.getUniformLocation(e,t),i,r,s)}function ov(n,e,t,i,r,s,o){n.uniform4f(n.getUniformLocation(e,t),i,r,s,o)}function av(n,e){const t=Ge.find(p=>p.id==="tavern")??Ge[0],i=Ge.find(p=>p.id==="gate")??Ge[Ge.length-1],r=e.parties.find(p=>p.heroIds.includes(n.id)),s=r?Math.max(0,r.heroIds.indexOf(n.id)):e.heroes.indexOf(n),o=B.hero,a=t.x+o.homeX+s%4*o.homeSpread,l=i.x+i.w*.5;if(!r||n.status!=="away")return{x:a,y:0,faceRight:!0,moving:!1,hidden:!1};const c=r.phase!=="returning",u=r.phase==="marching"?r.travelled:r.phase==="returning"?1-r.travelled:1,h=a+(l-a)*u+s*o.lineGap;let d=0;return r.phase==="marching"&&r.travelled>o.marchDrop&&(d=-((r.travelled-o.marchDrop)/o.returnDrop)*o.dropDepth),r.phase==="returning"&&r.travelled<o.returnDrop&&(d=-(1-r.travelled/o.returnDrop)*o.dropDepth),{x:h,y:d,faceRight:c,moving:r.phase!=="delving",hidden:r.phase==="delving"}}const lv=22;function cv(n,e,t){const i=e==="walk",r=e==="attack",s=i||r?Math.sin(n):0,o=i?Math.abs(Math.sin(n*2))*1.6:Math.sin(n*.4)*.7,a=i?1-Math.abs(Math.sin(n*2))*.06:1,l=!i&&Math.sin(n*.17)>.93?.4:0,c=t?1:-1,u=-17-o,h=u-Math.round(lv*a)+4,d=(i?-s*.22:l)*c,p=[Gi("armFar",-2*c,h,(i?-s*.8:Math.sin(n*.3)*.06)*c,.5,.08),Gi("legFar",-1*c,u+1,(i?-s*.5:0)*c,.55,0),Gi("torso",0,u,(i?s*.04:0)*c,.5,1),Gi("legNear",2*c,u+1,(i?s*.5:.04)*c,.45,0),Gi("armNear",3*c,h+1,(r?-1.2+Math.sin(n*2)*.35:i?s*.8:-Math.sin(n*.3)*.05)*c,.4,.08),Gi(r?"headGrin":"head",d*3,h+2,d,.55,1)],g=p.find(f=>f.part==="armNear"),_=p.find(f=>f.part==="armFar"),m=p.find(f=>f.part==="head"||f.part==="headGrin");return g&&(g.socket="handR",p.push(Mo("knife",g.x+3*c,g.y+14,g.rot,"handR"))),_&&(_.socket="handL",p.push(Mo("shield",_.x-1*c,_.y+12,0,"handL"))),m&&(m.socket="head",p.push(Mo("helmet",m.x,m.y-4,0,"head"))),p}function Gi(n,e,t,i,r,s){return{part:n,x:Math.round(e),y:Math.round(t),rot:i,pivotX:r,pivotY:s}}function Mo(n,e,t,i,r){return{part:n,x:Math.round(e),y:Math.round(t),rot:i,pivotX:.5,pivotY:.1,socket:r}}const uv={S:["111","100","111","001","111"],A:["010","101","111","101","101"],L:["100","100","100","100","111"],E:["111","100","110","100","111"]};function dv(){const n=document.createElement("canvas");n.width=34,n.height=46;const e=n.getContext("2d");return e&&(e.imageSmoothingEnabled=!1,e.fillStyle="#5a4030",e.fillRect(15,18,4,28),e.fillStyle="#e6d3a8",e.fillRect(2,2,30,18),e.fillStyle="#3a2818","SALE".split("").forEach((i,r)=>{(uv[i]??[]).forEach((o,a)=>{o.split("").forEach((l,c)=>{l==="1"&&e.fillRect(4+r*7+c,5+a,1,1)})})})),n}const Us=Tv("#ffffff"),yr=dv(),di=document.createElement("canvas");di.width=4;di.height=64;const hv=[[.85,.72,.55],[.62,.74,.9],[.7,.86,.62],[.9,.82,.7]];function fv(n,e,t,i,r,s,o,a,l,c,u){const{width:h,height:d,cam:p,pixels:g,now:_}=u,m=d>h*1.05,f=Math.round(m?d*.46:d*.7),E=m?2:1,b=ar(i),S=bv(e,r,t,p,g,h,f,E,_);n.begin(Nc(t.top)),pv(n,t,h,d,b),mv(n,e,p,g,h,f,E),gv(n,p,g,h,f,E,b);for(const P of Ge)_v(n,e,r,P.id,P.x,P.w,p,g,h,f,E,b,S);vv(n,e,p,g,h,d,f,b,S);for(const P of s){if(P.spot.hidden)continue;const A=mi(P.spot.x,p,1,g,h);Uc(n,l.shadow,A,f-0,28*E),Ic(n,e,l,A,f,P.phase*.012,Ev(P),P.spot.faceRight,1,P.tint,P.weapon,P.armour,b,S)}for(const P of o){const A=mi(P.x,p,1,g,h),T=P.lane===0?1:.86,D=f-(P.lane===0?0:14);Uc(n,l.shadow,A,D,22*T),Ic(n,e,l,A,D,P.phase*.008,"walk",P.dir>0,T,hv[P.tint]??[1,1,1],null,null,b,S)}xv(n,c,p,g,h,f,b),Mv(n,e,S,t),Sv(n,a,p,g,h,f),yv(n,r.weather,u.now,h,d),t.fogAlpha>.02&&n.draw({albedo:Us,x:0,y:f-30,w:h,h:d-f+30,mode:4,alpha:t.fogAlpha,tint:Nc(t.horizon)},b),n.present(u.full)}function pv(n,e,t,i,r){const s=di.getContext("2d");if(s){const o=s.createLinearGradient(0,0,0,di.height);o.addColorStop(0,e.top),o.addColorStop(1,e.horizon),s.fillStyle=o,s.fillRect(0,0,di.width,di.height)}n.draw({albedo:di,x:0,y:0,w:t,h:i,mode:4,fresh:!0},r)}function mv(n,e,t,i,r,s,o){const a=Math.round(28*o),l=Math.round(a*(e.city.width/Math.max(1,e.city.height))*1.6),c=Math.round(s-96*o-a*.25),u=-t*i*.16;let h=Math.round(u%l);h>0&&(h-=l);const d=ar(12);for(let p=h;p<r+l;p+=l)n.draw({albedo:e.city,x:p,y:c,w:l,h:a,mode:2,alpha:.72},d)}function gv(n,e,t,i,r,s,o){const a=r-Math.round(108*s);for(let l=0;l<18;l++){const c=l*2.4-4,u=mi(c,e,.42,t,i),h=18+l%4*8,d=16+l%5*7;u>i+20||u+h<-20||n.draw({albedo:Us,x:Math.round(u),y:a-d,w:h,h:d,mode:1,tint:[.1,.13,.18],alpha:.85},o)}}function _v(n,e,t,i,r,s,o,a,l,c,u,h,d){const p=e.buildings[i],g=t.buildings[i],_=mi(r+s*.5,o,.9,a,l);if(!p){g.level<=0&&g.upgradingTo<=0&&n.draw({albedo:yr,x:Math.round(_-yr.width/2),y:c-yr.height,w:yr.width,h:yr.height,mode:4},h);return}const m=Math.round(p.width*u),f=Math.round(p.height*u),E=Math.round(_-m/2),b=c-f,S=il(d,_,b+f*.5);n.draw({albedo:p,normal:e.normals[i]??null,x:E,y:b,w:m,h:f,mode:0,lights:S},h)}function vv(n,e,t,i,r,s,o,a,l){let u=o-6;const h=e.ground.width;let d=-(t*i%h);d>0&&(d-=h);for(let p=0;p<9&&u<s;p++){const g=Math.round(8+p*8),_=il(l,r/2,u+g/2);for(let m=d;m<r;m+=h)n.draw({albedo:e.ground,x:Math.round(m),y:u,w:h,h:g,mode:3,lights:_},a);u+=g}}function Ic(n,e,t,i,r,s,o,a,l,c,u,h,d,p){const g=u==="knife"||u==="chipped"||u==="blade"||u==="crownblade",_=h==="mail"||h==="leathers",m=h==="mail",f=il(p,i,r-20);for(const E of cv(s,o,a)){if(E.part==="knife"&&!g||E.part==="shield"&&!_||E.part==="helmet"&&!m)continue;const b=wv(e,t,E.part),S=e.partNormals[E.part]??null;if(!b)continue;const P=Math.round(b.width*l),A=Math.round(b.height*l),T=Math.round(i+E.x*l-E.pivotX*P),D=Math.round(r+E.y*l-E.pivotY*A);n.draw({albedo:b,normal:S,x:T,y:D,w:P,h:A,rot:E.rot,pivotX:E.pivotX,pivotY:E.pivotY,flip:!a,tint:E.part==="knife"||E.part==="shield"||E.part==="helmet"?[1,1,1]:c,lights:f},d)}}function Uc(n,e,t,i,r){n.draw({albedo:e,x:Math.round(t-r/2),y:i-3,w:r,h:Math.round(r*.28),mode:4,alpha:.45},ar(12))}function xv(n,e,t,i,r,s,o){const a=[{image:e.lamp,world:1.2},{image:e.barrel,world:4.4},{image:e.crate,world:4.9},{image:e.sign,world:7.2},{image:e.lamp,world:11.5},{image:e.barrel,world:15.2}];for(const l of a){const c=mi(l.world,t,1.2,i,r),u=l.image.height+6;n.draw({albedo:l.image,x:Math.round(c),y:s-u,w:l.image.width+2,h:u,mode:1,tint:[.45,.4,.36],alpha:.92},o)}}function Mv(n,e,t,i){for(const r of t){const s=r.b>r.r?e.glows.green:r.r>.8&&r.g<.55?e.glows.fire:e.glows.warm,o=Math.max(12,Math.min(26,r.radius*.28));n.draw({albedo:s,x:r.x-o/2,y:r.y-o/2,w:o,h:o,mode:4,alpha:.22+i.glow*.28,additive:!0},ar(12))}}function Sv(n,e,t,i,r,s){for(const o of e){const a=mi(o.x,t,1,i,r);n.draw({albedo:Us,x:Math.round(a),y:Math.round(s-o.y),w:2,h:2,mode:4,tint:[1,.62,.28],additive:!0},ar(12))}}function yv(n,e,t,i,r){if(e!=="rain"&&e!=="storm"&&e!=="snow")return;const s=Math.floor(t/16),o=e==="storm"?26:16;for(let a=0;a<o;a++){const l=(a*53+s*(e==="snow"?1:7))%i,c=(a*97+s*(e==="snow"?2:11))%r;n.draw({albedo:Us,x:l,y:c,w:e==="snow"?2:1,h:e==="snow"?2:5,mode:4,alpha:.35,tint:e==="snow"?[.94,.96,1]:[.75,.82,.9]},ar(12))}}function bv(n,e,t,i,r,s,o,a,l){const c=[],u=.78+.22*Math.sin(l/70);for(const h of Ge){const d=n.manifest.buildings[h.id],p=n.buildings[h.id];if(!d||!p||e.buildings[h.id].level<=0&&h.id!=="guild"&&h.id!=="tavern"&&h.id!=="forge"&&h.id!=="market"&&h.id!=="gate")continue;const g=p.width*a,_=p.height*a,m=mi(h.x+h.w*.5,i,.9,r,s)-g/2,f=o-_;for(const E of d.glows){if(h.id==="guild"&&E.kind==="green")continue;const b=E.kind==="fire"&&h.id==="forge"?u:1,S=E.kind==="green"?[.35,1,.5]:E.kind==="fire"?[1,.45,.12]:[1,.72,.35];c.push({x:m+E.u*g,y:f+E.v*_,z:22,r:S[0]*b*(.45+t.glow*.7),g:S[1]*b*(.45+t.glow*.7),b:S[2]*b*(.45+t.glow*.7),radius:Math.min(72,E.r*a*1.5)})}}return c.sort((h,d)=>d.radius-h.radius).slice(0,10)}function il(n,e,t){return[...n].sort((i,r)=>(i.x-e)**2+(i.y-t)**2-((r.x-e)**2+(r.y-t)**2)).slice(0,4)}function mi(n,e,t,i,r){return r/2+(n-e*t)*i}function Ev(n){return n.spot.moving&&n.spot.y<-.2?"attack":n.spot.moving?"walk":"idle"}function wv(n,e,t){return t==="knife"?e.knife:t==="shield"?e.shield:t==="helmet"?e.helmet:n.parts[t]??null}function ar(n){const e=n<5.6||n>=18.4,t=n>=16.5&&n<20,i=n>=5.6&&n<8;return e?{ambient:[.28,.3,.4],dir:[-.25,.72,.55],color:[.35,.42,.62]}:t||i?{ambient:[.72,.58,.5],dir:[.6,.45,.5],color:[1.05,.62,.32]}:{ambient:[.82,.8,.74],dir:[.3,.82,.4],color:[1.05,.98,.86]}}function Nc(n){const e=Number.parseInt(n.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255]}function Tv(n){const e=document.createElement("canvas");e.width=4,e.height=4;const t=e.getContext("2d");return t&&(t.fillStyle=n,t.fillRect(0,0,4,4)),e}class Av{constructor(e,t){this.canvas=e,this.onTap=t;const i=Ge.find(s=>s.id==="guild"),r=Ge.find(s=>s.id==="tavern");this.cam=i&&r?(i.x+r.x+r.w)*.5:B.camera.fallbackX,e.style.touchAction="none",e.addEventListener("pointerdown",this.down),e.addEventListener("pointermove",this.move),e.addEventListener("wheel",this.wheel,{passive:!1}),window.addEventListener("pointerup",this.up),window.addEventListener("pointercancel",this.up)}cam;cssW=1;cssH=1;velocity=0;dragging=!1;moved=!1;lastX=0;downX=0;downY=0;destroy(){this.canvas.removeEventListener("pointerdown",this.down),this.canvas.removeEventListener("pointermove",this.move),this.canvas.removeEventListener("wheel",this.wheel),window.removeEventListener("pointerup",this.up),window.removeEventListener("pointercancel",this.up)}tick(){this.dragging||(this.cam+=this.velocity,this.velocity*=B.camera.damping,Math.abs(this.velocity)<B.camera.stopSpeed&&(this.velocity=0),this.clamp())}nudge(e){this.velocity+=e*B.camera.nudge}focus(e){const t=Ge.find(i=>i.id===e);t&&(this.cam=t.x+t.w*.5,this.velocity=0,this.clamp())}worldPerPixel(){return this.span()/Math.max(1,this.cssW)}span(){const e=B.camera,t=this.cssW/Math.max(1,this.cssH);return t>e.aspectWide?e.spanWide:t>e.aspectMid?e.spanMid:e.spanPhone}clamp(){const e=Ge[0].x+B.camera.minPad,t=Ge[Ge.length-1].x+B.camera.maxPad;this.cam<e&&(this.cam=e,this.velocity=0),this.cam>t&&(this.cam=t,this.velocity=0)}down=e=>{this.dragging=!0,this.moved=!1,this.velocity=0,this.lastX=e.clientX,this.downX=e.clientX,this.downY=e.clientY,this.canvas.setPointerCapture?.(e.pointerId)};move=e=>{if(!this.dragging)return;const t=e.clientX-this.lastX;(Math.abs(e.clientX-this.downX)>B.camera.dragSlop||Math.abs(e.clientY-this.downY)>B.camera.dragSlop)&&(this.moved=!0);const i=this.worldPerPixel()*t;this.cam-=i,this.velocity=-i,this.lastX=e.clientX,this.clamp()};up=e=>{if(!this.dragging||(this.dragging=!1,this.moved))return;const t=this.canvas.getBoundingClientRect();this.onTap(e.clientX-t.left,e.clientY-t.top)};wheel=e=>{e.preventDefault();const t=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;this.velocity+=t*this.worldPerPixel()*B.camera.wheelScale}}class Rv{constructor(e,t){this.canvas=e,this.onSelect=t,this.look=Lv(),this.canvas.style.imageRendering="pixelated",this.scroll=new Av(e,(r,s)=>this.tap(r,s)),this.walkers=Cv(),this.embers=Pv();let i=null;try{i=new sv(e)}catch{i=null}this.batch=i,this.boot(),this.resize()}scroll;batch;gear={knife:X_(),shield:$_(),helmet:q_(),shadow:Y_()};props=K_();look;art=null;alive=!0;frameMs=0;cssW=0;cssH=0;scale=1;lastNow=0;fpsFrames=0;fpsStamp=0;phases=new Map;walkers;embers;destroy(){this.alive=!1,this.scroll.destroy(),this.batch?.destroy()}setLook(e){try{localStorage.setItem(B.lookKey,e)}catch{}this.look=e,this.cssW=0,this.resize()}lookMode(){return this.look}postReport(){return`2D · ${this.look==="full"?"Detail":"Simple"} · ${this.frameMs.toFixed(1)}ms`}resize(){const e=this.canvas.getBoundingClientRect(),t=Math.max(1,e.width),i=Math.max(1,e.height);this.scale=Math.max(1,Math.min(3,Math.round(window.devicePixelRatio||1))),this.canvas.width=Math.round(t*this.scale),this.canvas.height=Math.round(i*this.scale),this.cssW=t,this.cssH=i,this.scroll.cssW=t,this.scroll.cssH=i,this.batch?.resize(t,i,this.scale)}focus(e){this.scroll.focus(e)}nudge(e){this.scroll.nudge(e)}frame(e,t){const i=this.lastNow?Math.min(B.camera.maxDt,t-this.lastNow):B.camera.defaultDt;this.lastNow=t,this.scroll.tick();const r=this.canvas.getBoundingClientRect();(Math.abs(r.width-this.cssW)>1||Math.abs(r.height-this.cssH)>1)&&this.resize(),this.stepWalkers(i),this.stepEmbers(i);const s=performance.now();this.batch&&this.art&&fv(this.batch,this.art,ev(er(e.timeMs),e.weather),er(e.timeMs),e,this.heroList(e,i),this.walkers,this.embers,this.gear,this.props,{width:this.cssW,height:this.cssH,cam:this.scroll.cam,pixels:1/this.scroll.worldPerPixel(),now:t,full:this.look==="full"}),this.frameMs=performance.now()-s,this.noteFps(t)}async boot(){try{const e=await W_("./");this.alive&&(this.art=e)}catch{}}tap(e,t){if(t<this.cssH*.18)return;const i=this.scroll.cam*.9+(e-this.cssW/2)*this.scroll.worldPerPixel(),r=B.camera.hitPad,s=Ge.find(o=>i>=o.x-r&&i<=o.x+o.w+r);s&&this.onSelect(s.id)}heroList(e,t){if(new URLSearchParams(location.search).get("strip")==="1")return[0,1,2,3].map(s=>({spot:{x:1.2+s*1.5,y:0,faceRight:!0,moving:!0,hidden:!1},phase:s*131,weapon:null,armour:null,tint:[1,1,1]}));const i=new Set,r=[];for(const s of e.heroes){if(s.status==="dead"||s.status==="retired")continue;i.add(s.id);const o=av(s,e),a=(this.phases.get(s.id)??s.seed)+t*(o.moving?1:.25);this.phases.set(s.id,a),r.push({spot:o,phase:a,weapon:s.weapon,armour:s.armour,tint:[1,1,1]})}for(const s of this.phases.keys())i.has(s)||this.phases.delete(s);return r}stepWalkers(e){const t=B.town,i=Pr-t.endPad;for(const r of this.walkers)r.x+=r.dir*e*t.speed,(r.x<t.minX||r.x>i)&&(r.dir*=-1),r.phase+=e}stepEmbers(e){const t=Ge.find(r=>r.id==="forge"),i=t?t.x+t.w*.5:0;for(const r of this.embers)r.y+=e*.02,r.life-=e,!(r.life>0)&&(r.life=600+r.x*1e3%800,r.y=18+r.life%20,r.x=i+(r.life*17%100-50)/80)}noteFps(e){if(this.fpsFrames+=1,this.fpsStamp||(this.fpsStamp=e),e-this.fpsStamp<500)return;const t=Math.round(this.fpsFrames*1e3/(e-this.fpsStamp));this.canvas.dataset.fps=String(t),this.fpsFrames=0,this.fpsStamp=e}}function Cv(){const n=B.town;return[0,1,2,3].map(e=>({x:n.origin+e*n.spacing,dir:e%2===0?1:-1,phase:e*40,tint:e,lane:e%2}))}function Pv(){return Array.from({length:14},(n,e)=>({x:e,y:20+e*3,life:200+e*80}))}function Lv(){try{const n=localStorage.getItem(B.lookKey);if(n==="full"||n==="light")return n}catch{}return"full"}const Je={ore:{id:"ore",name:"Cellar ore",blurb:"Cold iron still wet from the stacks.",kind:"material",sell:3,buy:0,strike:0,guard:0},leather:{id:"leather",name:"Rat leather",blurb:"The tanner pretends not to know the source.",kind:"loot",sell:5,buy:0,strike:0,guard:0},slime:{id:"slime",name:"Slime jelly",blurb:"It wobbles, and it stains a bench green.",kind:"loot",sell:4,buy:0,strike:0,guard:0},hinge:{id:"hinge",name:"Old hinge",blurb:"From a door that opened onto a street nobody mapped.",kind:"loot",sell:6,buy:0,strike:0,guard:0},mushroom:{id:"mushroom",name:"Damp mushroom",blurb:"Edible, if the tavern is honest about it.",kind:"food",sell:3,buy:0,strike:0,guard:0},meal:{id:"meal",name:"Barley meal",blurb:"Thick, warm, and the reason people come in from the rain.",kind:"food",sell:2,buy:4,strike:0,guard:0},tonic:{id:"tonic",name:"Bitter tonic",blurb:"A marsh recipe. It works, and it tastes like it.",kind:"potion",sell:3,buy:6,strike:0,guard:0},oil:{id:"oil",name:"Lamp oil",blurb:"The difference between a stair and a guess.",kind:"supply",sell:2,buy:3,strike:0,guard:0},chipped:{id:"chipped",name:"Chipped knife",blurb:"The only blade that stayed when the old guild left.",kind:"weapon",sell:0,buy:0,strike:2,guard:0},knife:{id:"knife",name:"Iron knife",blurb:"Plain work from the new forge.",kind:"weapon",sell:14,buy:0,strike:4,guard:0},leathers:{id:"leathers",name:"Patched leathers",blurb:"Rat leather, double-stitched and still a bit proud.",kind:"armour",sell:12,buy:0,strike:0,guard:3},blade:{id:"blade",name:"Stout blade",blurb:"Heavy enough that a hothead will love it.",kind:"weapon",sell:26,buy:0,strike:7,guard:0},mail:{id:"mail",name:"Cellar mail",blurb:"Rings that remember being a hinge.",kind:"armour",sell:24,buy:0,strike:0,guard:6},crownblade:{id:"crownblade",name:"Crown-bit blade",blurb:"A notch in the steel from something that wore a crown.",kind:"weapon",sell:40,buy:0,strike:10,guard:0},crown:{id:"crown",name:"Rusted crown",blurb:"Stamped with a street that is not on any map of Kesh.",kind:"relic",sell:0,buy:0,strike:0,guard:0}},Bu=Object.keys(Je),zu=[{id:"knife",item:"knife",forge:1,cost:{ore:2}},{id:"leathers",item:"leathers",forge:1,cost:{leather:2,ore:1}},{id:"blade",item:"blade",forge:2,cost:{ore:4,hinge:1}},{id:"mail",item:"mail",forge:2,cost:{leather:3,ore:2}},{id:"crownblade",item:"crownblade",forge:3,cost:{ore:4,hinge:2,slime:1}}];function Hu(){const n={};for(const e of Bu)n[e]=0;return n}const gi={scout:{id:"scout",name:"Scout",strike:7,guard:5,heart:20,grit:12,abilities:["Evade","Scout","Strike"],about:"First through a door, and often the one who comes back to tell of it."},striker:{id:"striker",name:"Striker",strike:9,guard:4,heart:18,grit:10,abilities:["Strike","Cleave","Push"],about:"Makes a short fight shorter, and a long fight expensive."},warden:{id:"warden",name:"Warden",strike:6,guard:8,heart:24,grit:11,abilities:["Guard","Anchor","Rally"],about:"Stands in the wet and lets the others work."}},Dv=Object.keys(gi),Gu=["","Caretaker","Keeper","Street Warden","Guildmaster"],gn={blurb:"Flooded tunnels under the old warehouses. Giant rats, slimes, and smugglers’ traps. Something down there still wears a crown.",floors:[{n:1,name:"The Wet Stairs",threat:13,gold:[2,4],note:"Rats, and steps that lie about being solid.",drops:[{id:"leather",qty:1,p:.9},{id:"ore",qty:2,p:.75},{id:"mushroom",qty:1,p:.45}]},{n:2,name:"Slime Vaults",threat:20,gold:[2,5],note:"Old casks that are no longer casks.",drops:[{id:"slime",qty:1,p:.85},{id:"ore",qty:1,p:.6},{id:"leather",qty:1,p:.4}]},{n:3,name:"Smuggler Traps",threat:26,gold:[3,5],note:"Wires at ankle height, and a hinge for every door.",drops:[{id:"hinge",qty:1,p:.6},{id:"ore",qty:2,p:.5},{id:"slime",qty:1,p:.35}]},{n:4,name:"The Drowned Stacks",threat:32,gold:[4,7],note:"Crates from a city that is not on the map.",drops:[{id:"hinge",qty:1,p:.65},{id:"leather",qty:2,p:.5},{id:"oil",qty:1,p:.4}]},{n:5,name:"The Cellar King",threat:44,gold:[8,14],boss:!0,note:"A bloated rat-thing in a rusted crown.",drops:[{id:"crown",qty:1,p:1},{id:"ore",qty:3,p:.85},{id:"hinge",qty:1,p:.5}]},{n:6,name:"The Understreet",threat:62,gold:[6,10],note:"A road the crown remembers, under the king’s stair.",drops:[{id:"ore",qty:2,p:.7},{id:"hinge",qty:1,p:.45},{id:"oil",qty:1,p:.4}]},{n:7,name:"The Broken Vault",threat:74,gold:[8,12],note:"Doors that open onto streets Kesh built over.",drops:[{id:"ore",qty:2,p:.65},{id:"slime",qty:1,p:.4},{id:"hinge",qty:1,p:.5}]},{n:8,name:"The Old Gate",threat:88,gold:[12,18],note:"The last arch before the city that fell.",drops:[{id:"ore",qty:3,p:.7},{id:"hinge",qty:2,p:.45}]}]};function Vu(n){return gn.floors[Math.min(Math.max(n,1),gn.floors.length)-1]}const Iv={goblin:["{name} patched the roof and did not ask what the job paid. Nobody else had stayed.","{name} was sleeping by the cold forge when you arrived, knife under one hand."],human:["{name} came up the street with a careful pack and a name that fits on a ledger line.","{name} has family in the market and a habit of counting doors."],burrowkin:["{name} talks about meals the way other people talk about weather, and will not leave a friend on a stair.","{name} arrived dusty, cheerful, and already asking where the kitchen was."],corvi:["{name} knows three rumours about you and will trade a fourth for anything shiny.","{name} perches more than sits, and notices coins before faces."],mirefolk:["{name} speaks softly, blinks slowly, and trusts a tonic more than a speech.","{name} smells faintly of marsh tea and does not mind the damp."],stonebound:["{name} answers a question after everyone else has finished a second one. Townsfolk shorten the name.","{name} remembers a street that Kesh built over, and is patient about being believed."]},Ns={bold:{supply:["The lamp can wait. If you send anything, send something with an edge.","We’re going down another flight. Oil would be polite. A blade would be better."],extraction:["It’s uglier than I told you. I’m not leaving yet, but I’m saying it out loud.","Tell me to come home or tell me to finish it. Don’t tell me to be careful."],support:["If there’s a named thing on the next stair, I want another pair of hands.","A scout’s word would do. A hired arm would do better."],retreat:["Even bold has a floor it will not buy.","That was enough stair for one night."],cope:["We’ll make do. It will just be louder.","Fine. We go on with what we carried in."],home:["Back. Bruised, and not sorry.","The street looks offensively dry. I like it."]},cautious:{supply:["The oil is low and the stairs are slick. I would rather not learn what that means.","Send a meal or a tonic before the lamp starts to gutter."],extraction:["This is the part where sensible people turn around.","I can see the next landing. I do not like it."],support:["If we are going on, I want someone who has seen the next room.","A healer’s bottle would change my mind. Cheaply, I hope."],retreat:["The lamp was guttering, and that was enough of a sign.","I said I would stop, and I have stopped."],cope:["We’ll ration it. The run gets shorter, not braver.","No cart, then. We keep a wall at our backs."],home:["Home. I counted everyone twice.","Dry socks first. Stories after."]},greedy:{supply:["There’s a glint under the slime. I can reach it if the lamp holds.","Send oil. There is a chest pretending to be a rock."],extraction:["I am not dying for a chest. I am also not leaving it politely.","Say the word and we stuff our pockets on the way up."],support:["Hire me a pair of eyes. I think the good pile is past the trap.","A mercenary can carry. I’ll decide what is worth carrying."],retreat:["The next chest was not worth the teeth on it.","I have enough. Enough is a kind of courage."],cope:["We’ll take the easy pockets and leave the argument.","Less loot, then. I will complain the whole way home."],home:["I didn’t drop anything. Check if you like.","The market will pretend it isn’t interested. It is."]},loyal:{supply:["We’re sharing one tonic between too many hands.","If the cart can carry a meal, someone back here needs it more than I do."],extraction:["I’m not coming up while anyone is still on the lower step.","Get us out together, or don’t bother sorting us."],support:["Send help for the slowest of us, not the loudest.","A healer would let me stop counting breaths."],retreat:["We left as a group. That was the whole point.","No one stays behind to be brave alone."],cope:["We’ll share what’s left and keep the pace honest.","No rescue, then. We look after our own and we shorten the route."],home:["All of us. That’s the report.","Put the kettle on. I’ll sit where I can see the door."]},glory:{supply:["Keep the extra bread. If you send anything, send word of the crowned thing.","Supplies are for people who plan to wander. I plan to arrive."],extraction:["Don’t pull me off a stair I haven’t finished.","If it’s the King down there, I want the credit and the way out planned."],support:["This is the floor with a name. Send me an edge.","A scouting report before the throne room. I dislike surprises that aren’t mine."],retreat:["The story works better if I live to tell it.","That was not the stair worth a ballad."],cope:["We skip the side rooms and we still get the ending. A thinner ending.","No help, then. I’ll make it look intended."],home:["Put it in the book that I came back.","The King can wait one night. I can’t."]},hothead:{supply:["Someone ate the last meal on the stair. Send another before I start a vote.","I don’t need a lecture. I need oil and a sharper knife."],extraction:["I’m fine. The wall I hit is less fine.","If you send a rescue, tell them to keep up."],support:["Send a mercenary who doesn’t talk much.","I will start the fight. Someone else can finish the thinking."],retreat:["I’m leaving because the floor gave up, not because I did.","This is a tactical stomp back up the stairs."],cope:["We go on. Angrier, and a bit poorer.","No supplies. I’ll use enthusiasm. It has limits."],home:["Don’t start. I already know what I look like.","Tell the tavern I’m not sorry. Tell the cook I am hungry."]},tinkerer:{supply:["I need a hinge, or oil, or a very long stick. Food is a distant third.","There’s a wire I can shame if the lamp lasts another minute."],extraction:["The trap is cleverer than the rats. That’s not a comfort.","I can open this, or we can leave it closed and alive."],support:["A scout’s sketch of the next landing would save me an hour.","If you send a healer, send them with steady hands."],retreat:["I do not like a mechanism I haven’t heard the end of.","We turned back. The lock can keep its secret."],cope:["I’ll go slower and touch less. The pockets will notice.","No extra parts, then. I still have string."],home:["I brought a hinge and all my fingers.","The interesting door is still down there. That’s a promise, not a threat."]},sunny:{supply:["Still smiling, still damp. A meal would keep it that way.","We’re all right. A tonic would make us righter."],extraction:["It’s got a bit real down here. I can joke, or we can leave. Both is allowed.","Nobody is panicking. I would like that to remain true."],support:["A friendly face with a bandage would do more than a speech.","If you hire help, hire someone who laughs. The echo is grim."],retreat:["We left while everyone could still laugh about it.","Tomorrow’s stair will still be there. That’s the cheerful view."],cope:["We’ll share, we’ll sing badly, and we’ll take the smaller purse.","No cart. The company’s still good."],home:["Kettle. Stools. Us. In that order.","I told them it would be fine. Don’t make me a liar at supper."]}},gt={bold:{id:"bold",name:"Bold",dungeon:"Pushes deeper and comes home bruised more often.",request:"Calls for extraction late.",retreat:.9,loot:1,injury:1.3,speed:1.05,risk:.8,protect:0,morale:0},cautious:{id:"cautious",name:"Cautious",dungeon:"Turns back early. Rarely the one who is hurt.",request:"Asks for supplies before the lamp fails.",retreat:.42,loot:.92,injury:.55,speed:.94,risk:.15,protect:.05,morale:0},greedy:{id:"greedy",name:"Greedy",dungeon:"Finds extra loot and extra traps.",request:"Will mention a chest before a wound.",retreat:.72,loot:1.05,injury:1.12,speed:1,risk:.45,protect:0,morale:-2},loyal:{id:"loyal",name:"Loyal",dungeon:"Shields the rest of the party.",request:"Will not leave while someone is still down the stair.",retreat:.7,loot:.96,injury:.8,speed:1,risk:.4,protect:.35,morale:2},glory:{id:"glory",name:"Glory-hound",dungeon:"Hurries toward the boss and skips side rooms.",request:"Asks for support before a named fight.",retreat:.78,loot:.88,injury:1.12,speed:1.08,risk:.7,protect:0,morale:0},hothead:{id:"hothead",name:"Hothead",dungeon:"Hits hard, starts arguments, takes the ugly risks.",request:"Rarely asks until things are already loud.",retreat:.86,loot:1,injury:1.35,speed:1.1,risk:.9,protect:-.05,morale:-4},tinkerer:{id:"tinkerer",name:"Tinkerer",dungeon:"Disarms traps and moves slowly.",request:"Asks for odd bits: hinges, oil, wire.",retreat:.58,loot:1.06,injury:.7,speed:.84,risk:.3,protect:0,morale:0},sunny:{id:"sunny",name:"Sunny",dungeon:"Keeps the party’s spirits up on wet stairs.",request:"Asks for meals more than for blades.",retreat:.6,loot:1,injury:.88,speed:1,risk:.35,protect:.1,morale:8}},Uv=Object.keys(gt),Ta={ratwise:{id:"ratwise",name:"Rat-wise",text:"Reads vermin the way others read weather. A little more loot in the Cellars."},packrat:{id:"packrat",name:"Pack-rat",text:"Pockets an extra trinket, and sometimes the trap it sat on."},lockear:{id:"lockear",name:"Lock-ear",text:"Hears mechanisms in the walls. Fewer nasty surprises, a slower step."},kinguard:{id:"kinguard",name:"Kin-guard",text:"Steps in front of a friend without making a speech about it."},brightkettle:{id:"brightkettle",name:"Bright kettle",text:"Keeps the party talking. Morale sags more slowly."},shinyeye:{id:"shinyeye",name:"Shiny-eye",text:"Notices glints. Sometimes wanders toward them."},crownbitter:{id:"crownbitter",name:"Crown-bitter",text:"Has seen the thing in the crown, and does not joke about it."},doorfirst:{id:"doorfirst",name:"Door-first",text:"Is through the doorway before the plan is finished."}},_i={limp:{id:"limp",name:"Limping",text:"The wet stairs took a knee. The march home takes longer.",strike:0,grit:-1},cough:{id:"cough",name:"Damp cough",text:"The lungs remember the cellars.",strike:0,grit:-2},grip:{id:"grip",name:"Shaky grip",text:"A bite through the glove. The blade sits a little wrong.",strike:-1,grit:0},ear:{id:"ear",name:"Torn ear",text:"It healed crooked. They hear rats early, and bells late.",strike:-1,grit:0}},Nv=Object.keys(_i);function rl(n,e,t,i){if(e<=0)return 0;n.purse+=e;const r=Math.floor(n.purse+1e-6);return r<=0?0:(n.purse-=r,n.gold+=r,n.stats.goldEarned+=r,n.today.gold+=r,i==="tavern"&&(n.today.tavern+=r),t&&i!=="sell"&&(t.gold+=r,i==="tavern"&&(t.tavern+=r)),r)}function $n(n,e){const t=Math.ceil(e);return t<=0?!0:n.gold<t?!1:(n.gold-=t,!0)}function vt(n,e){return n.stock[e]??0}function Kn(n,e,t,i){t<=0||(n.stock[e]=vt(n,e)+t,i&&(i.items[e]=(i.items[e]??0)+t),e==="crown"&&(n.loreCrown=!0))}function _n(n,e,t){return vt(n,e)<t?!1:(n.stock[e]-=t,!0)}function Wu(n){const e=["crownblade","blade","mail","knife","leathers"];for(const t of e)if(vt(n,t)>0&&(Je[t].kind==="weapon"||Je[t].kind==="armour"))return t;return null}const tr={goblin:{id:"goblin",name:"Goblin",plural:"Goblins",about:"The town’s underdogs. Scrappy in tight tunnels, and loyal once the street is kind.",weight:20},human:{id:"human",name:"Human",plural:"Humans",about:"Traders and settlers. The most common faces on the street.",weight:30},burrowkin:{id:"burrowkin",name:"Burrowkin",plural:"Burrowkin",about:"Badger-like miners. Blunt, fond of meals, and slow to leave anyone behind.",weight:16},corvi:{id:"corvi",name:"Corvi",plural:"Corvi",about:"Crow-feathered scouts. Terrible gossips, and they notice anything that shines.",weight:14},mirefolk:{id:"mirefolk",name:"Mirefolk",plural:"Mirefolk",about:"Frog-like folk from the marshes. Calm, odd, and easy around potions.",weight:12},stonebound:{id:"stonebound",name:"Stonebound",plural:"Stonebound",about:"Living stone, centuries slow. Some of them remember the city under Kesh.",weight:8}},kc=Object.keys(tr),ds={onset:["Sn","R","Gr","Z","Kr","Bl","Sk","Gn","Cr","Dr","Fr","Gl","Thr","Spl"],vowel:["i","a","u","e","o"],coda:["k","t","z","n","b","g","zz","nk","p","rk"],end:["ik","nar","ak","it","uk","niz","lik"]},br={givenA:["Al","Mar","Bren","Ed","Hal","Jos","Lil","Ned","Pet","Sel","Tor","Wyn","Cas","Finn","Hes","Od","Merr","Stan","Kael","Bram"],givenB:["dric","en","a","ric","eth","an","ie","or","yn","iel","ow","e"],surA:["Fen","Hol","Marsh","Har","Vos","Kel","Ash","Dun","Reed","Pell","Lark","Whit","Croft","Bale"],surB:["n","t","ow","th","s","wick","ley","er","low",""]},hs={firstA:["Bram","Moss","Cob","Fern","Rud","Hazel","Dapple","Wren","Clay","Nettle","Barley","Pebble","Odge"],firstB:["ble","by","kin","wick",""],famA:["Deep","Tunnel","Root","Clay","Mud","Stone","Brier","Oak","Fern","Honey"],famB:["dig","barrow","well","paw","holt","bank","den","snout","burrow","comb"]},fs={a:["Kess","Tav","Vek","Skev","Caw","Rikk","Skra","Kra","Vrix","Takk","Ska","Krik"],b:["k","rik","r","ek","ik",""]},So={a:["Ploo","Oo","Lu","Mu","Bi","Gloo","Nee","Ya","Ruu","Wo","Moo","Loo"],b:["mi","mba","lumba","lo","ni","ba","mu","la","mbi"]},yo={a:["Grath","Mor","Khel","Dun","Tor","Vel","Orth","Bhel","Amar"],b:["moreon","unn","athor","enmor","dul","orath","amun","esor","thul"]},Fc={a:["Lantern","Second","Mud","Quiet","Amber","Last","Copper","Thistle","Low","Kind","Wet","Little"],b:["Watch","Kettle","Crown","Stair","Errand","Lamp","Pocket","Bell","Hearth","Cart","Door"]};function Zn(n){n.rng=n.rng+1831565813|0;let e=Math.imul(n.rng^n.rng>>>15,1|n.rng);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}function Ve(n,e){return e[Math.floor(Zn(n)*e.length)]}function jt(n,e){return Zn(n)<e}function Xu(n,e,t){return e+Math.floor(Zn(n)*(t-e+1))}function Yt(n){const t=n.toLowerCase().replace(/[^a-z]/g,"").replace(/([a-z])\1\1+/g,"$1$1");return t?t.charAt(0).toUpperCase()+t.slice(1):"Nameless"}function kv(n){for(let e=0;e<12;e++){let t=Ve(n,ds.onset)+Ve(n,ds.vowel)+Ve(n,ds.coda);if(Zn(n)<.72&&(t+=Ve(n,ds.end)),t=Yt(t),t.length>=3&&t.length<=9)return t}return"Snik"}function Fv(n){const e=Yt(Ve(n,br.givenA)+Ve(n,br.givenB));let t=Yt(Ve(n,br.surA)+Ve(n,br.surB));return t.length<3&&(t=Yt(Ve(n,br.surA))),{name:`${e} ${t}`,shortName:e}}function Ov(n){const e=jt(n,.45)?Yt(Ve(n,["Bram","Cob","Fern","Moss","Rud","Hazel"])+Ve(n,hs.firstB)):Yt(Ve(n,hs.firstA)),t=Yt(Ve(n,hs.famA)+Ve(n,hs.famB)),i=e.length>=3?e:"Bramble";return{name:`${i} ${t}`,shortName:i}}function Bv(n){let e=Ve(n,fs.a)+Ve(n,fs.b);return e.length>8&&(e=Ve(n,fs.a)),e.length<4&&(e=`${Ve(n,fs.a)}k`),Yt(e).slice(0,8)}function zv(n){const e=["Ploo","Oo","Gloo","Nee","Ruu","Moo","Loo"];let t=Yt((jt(n,.7)?Ve(n,e):Ve(n,So.a))+Ve(n,So.b));return/[aeiou]{2}/i.test(t)||(t=Yt(Ve(n,e)+Ve(n,So.b))),t.length>=4?t:`${t}mi`}function Hv(n){let e=Ve(n,yo.a)+Ve(n,yo.b);e.length<9&&(e+=Ve(n,yo.b));const t=Yt(e),i=Yt(t.slice(0,5));return{name:t,shortName:i.length>=3?i:t.slice(0,4)}}function Oc(n){return`${Ve(n,Fc.a)} ${Ve(n,Fc.b)}`}function $u(n,e){return n.seq+=1,`${e}${n.seq}`}function Gv(n){const e=kc.reduce((i,r)=>i+tr[r].weight,0);let t=Zn(n)*e;for(const i of kc)if(t-=tr[i].weight,t<=0)return i;return"human"}function Bc(n,e){if(e==="goblin"){const t=kv(n);return{name:t,shortName:t}}if(e==="human")return Fv(n);if(e==="burrowkin")return Ov(n);if(e==="corvi"){const t=Bv(n);return{name:t,shortName:t}}if(e==="mirefolk"){const t=zv(n);return{name:t,shortName:t}}return Hv(n)}function Vv(n,e){return[...n.heroes,...n.recruits].some(t=>t.name===e)}function ys(n,e){const t=e?.species??Gv(n);let i=Bc(n,t);for(let u=0;u<6&&Vv(n,i.name);u++)i=Bc(n,t);const r=e?.classId??Ve(n,Dv),s=e?.archetype??Ve(n,Uv),o=gi[r],a=gt[s],l=Ve(n,Iv[t]).replaceAll("{name}",i.name);return{id:$u(n,"h"),name:i.name,shortName:i.shortName,species:t,archetype:s,classId:r,level:1,xp:0,strike:o.strike,guard:o.guard,heart:o.heart,hp:o.heart,grit:o.grit,morale:Math.max(20,Math.min(100,68+a.morale)),quirks:[],injuries:[],history:[],voice:l,weapon:e?.starter?"chipped":null,armour:null,status:"home",restUntil:0,record:{clears:0,retreats:0,firstDoor:0},seed:Xu(n,1,999983)}}function Wv(n){n.level+=1,n.classId==="striker"?n.strike+=2:n.classId==="warden"?n.guard+=2:(n.strike+=1,n.guard+=1),n.heart+=2,n.hp+=2,n.level%2===0&&(n.grit+=1)}function bs(n,e){n.history.includes(e)||(n.history.push(e),n.history.length>6&&n.history.shift())}function Jn(n,e){return n.heroes.find(t=>t.id===e)}function sl(n,e,t=0){return{offline:n,ms:e,startedAt:t,days:0,gold:0,copeTally:{supply:0,extraction:0,support:0},tavern:0,items:{},levels:[],coped:[],copedExtra:0,injuries:[],deaths:[],moments:[],homes:[],sleeps:0,flareSpawned:!1}}function Xv(n){return n.status==="home"||n.status==="away"}function qu(n,e){const t=C0[e],i=Object.entries(t),r=i.reduce((o,[,a])=>o+a,0);let s=Zn(n)*r;for(const[o,a]of i)if(s-=a,s<=0&&a>0)return o;return"clear"}function $v(n){return n==="rain"?se.rainCourier:n==="snow"?se.snowCourier:n==="storm"?se.stormCourier:n==="fog"?se.fogCourier:n==="cloudy"?se.cloudyCourier:1}function qv(n){return n==="rain"?se.rainIncome:n==="snow"?se.snowIncome:n==="storm"?se.stormIncome:1}function Yv(n){return n==="fog"?se.fogThreat:n==="storm"?se.stormThreat:n==="rain"?se.rainThreat:1}function Yu(n){return n.buildings.guild.level>=1&&n.buildings.tavern.level>=1}function Ku(n){return n.buildings.forge.level>=1&&n.buildings.market.level>=1}function Kv(n){return U0.filter(e=>e.a==="guild"?Yu(n):e.a==="forge"?Ku(n):n.buildings[e.a].level>=1&&n.buildings[e.b].level>=1).map(e=>({name:e.name,detail:e.detail}))}function ol(n,e){const t=Je[e];if(!t.sell)return 0;let i=t.sell;const r=n.buildings.market.level;i*=1+se.marketLevelSell*Math.max(0,r-1),an(n.timeMs)==="summer"&&(i*=se.summerSell),Ku(n)&&(i*=se.forgeMarketSell),i*=1+n.legacy.gold;let s=Math.max(1,Math.round(i));if(n.marketNudgeDay===on(n.timeMs)&&n.marketMod){const o=Math.round(s*(1+n.marketMod));s=n.marketMod>0?Math.max(s+1,o):Math.max(1,Math.min(s-1,o))}return s}function ju(n,e){const t=Je[e];if(!t.buy)return 0;let i=t.buy;return e==="meal"&&an(n.timeMs)==="autumn"&&(i*=se.autumnMealCost),Math.max(1,Math.round(i))}function Zu(n,e){const t={...e.cost};return n.stats.crafts>=se.masteryEvery&&t.ore&&(t.ore=Math.max(1,t.ore-se.craftMasteryOre)),t}function Ju(n,e){return e.heroIds.map(t=>Jn(n,t)).filter(t=>!!(t&&t.status!=="retired"))}function Mi(n,e){return Ju(n,e).filter(t=>t.status!=="dead")}function Aa(n,e){return n.some(t=>t.archetype===e)}function Qu(n,e){return n.some(t=>t.quirks.includes(e))}function jv(n){const e=gt[n.archetype];let t=n.strike,i=n.guard;n.weapon&&(t+=Je[n.weapon].strike),n.armour&&(i+=Je[n.armour].guard);for(const s of n.injuries)t+=_i[s].strike,i+=Math.min(0,_i[s].grit);const r=.84+n.morale/100*.26;return Math.max(1,(t*1.15+i*.8+n.level*1.3)*r*(.92+e.loot*.08))}function Zv(n){if(!n.length)return 0;const e=n.reduce((r,s)=>r+s.level,0)/n.length,t=n.reduce((r,s)=>{const o=s.weapon?s.weapon==="chipped"?.15:.5:0,a=s.armour?.4:0;return r+o+a},0)/n.length,i=n.reduce((r,s)=>r+s.morale,0)/n.length/100;return e+t+(i-.65)*.9}function Jv(n,e){const t=Mi(n,e);if(!t.length)return 0;let i=t.reduce((r,s)=>r+jv(s),0);return i+=e.mods.power,Aa(t,"glory")&&e.floor>=5&&(i*=se.gloryBoss),Aa(t,"sunny")&&(i*=1.04),e.supplies.food<=0&&(i*=se.noFoodPower),i}function Qv(n,e,t){let r=gn.floors[t-1].threat;Ds(n.timeMs)&&(r*=se.nightThreat),r*=Yv(n.weather),an(n.timeMs)==="winter"&&(r*=se.winterThreat);const s=Mi(n,e);(Aa(s,"tinkerer")||Qu(s,"lockear"))&&(r*=se.tinkererThreat);const o=Math.max(0,t-Zv(s));return r*=1+o*se.reachGap,r}function ex(n,e){let i=gn.floors[Math.min(gn.floors.length,Math.max(1,e.floor))-1].boss?Re.bossFloorMs:e.floor>5?Re.understreetMs:Re.floorMs;const r=Mi(n,e),s=r.length?r.reduce((o,a)=>o+gt[a.archetype].speed,0)/r.length:1;return i/=Math.max(.45,s),n.weather==="snow"&&(i*=se.snowDelve),r.some(o=>o.injuries.includes("limp"))&&(i*=se.limpSpeed),Qu(r,"lockear")&&(i*=se.lockearSpeed),i}function tx(n){if(!n.length)return .5;let e=0;for(const t of n){let i=gt[t.archetype].retreat;t.archetype==="loyal"&&n.some(r=>r.id!==t.id&&r.hp<r.heart*.55)&&(i+=.18),e+=i}return e/n.length}function ed(n,e,t){return!(n.safeMode||e.shield>0||t&&!e.bold)}function nx(n,e){return!n.safeMode&&e.shield<=0}function ix(n,e){const t=Math.max(1,n.buildings.tavern.level);let i=Re.restMs/(.7+t*.3);return Yu(n)&&(i*=se.hearthRest),i*=Math.max(.7,1-n.legacy.rest),e||(i*=1.65),i}function rx(n){const e=Math.max(1,n.buildings.tavern.level);let t=Re.foodEveryMs/e;return an(n.timeMs)==="autumn"&&(t/=se.autumnFood),t}function zc(n){return Re.foodCapBase+Math.max(0,n.buildings.tavern.level-1)*4}function sx(n){const e=Math.max(1,n.buildings.tavern.level);let t=Re.tavernGoldPerDay*(.65+e*.4);return Ds(n.timeMs)&&(t*=se.nightIncome),t*=qv(n.weather),an(n.timeMs)==="winter"&&(t*=se.winterIncome),t*=1+n.legacy.gold,t/Dt.dayMs}function ox(n){let e=Re.recruitMs;return an(n.timeMs)==="spring"&&(e*=se.springRecruitTime),e}function td(n){let e=Re.recruitCost;return an(n.timeMs)==="spring"&&(e*=se.springRecruit),Math.round(e)}function nd(n){return n.guild.level>=2&&n.stats.supplyRuns>=3}function id(n){return n.guild.level>=3&&n.stats.extractions>=2}function ax(n,e){let t=e?Re.courierFastMs:Re.courierSlowMs;return t*=$v(n.weather),e&&nd(n)&&(t*=se.swiftCourier),t}function rd(n,e){let t=Re.rescueCost;return Mi(n,e).some(r=>r.species==="burrowkin")&&(t*=se.burrowRescue),id(n)&&(t*=se.ropeRescue),n.guild.level>=3&&(t*=se.guildRescue),Math.max(4,Math.round(t))}function al(n){return n.buildings.guild.level>=2?2:Re.partyCapBase}function lx(n){return Gu[n.guild.level]??"Caretaker"}function sd(n,e){const t=Cr[e],i=n.buildings[e];if(i.upgradingTo||i.level>=t.maxLevel)return null;const r=i.level+1,s=t.materials[r]??{},o=t.gold[r]??0;let a=n.gold>=o;for(const[c,u]of Object.entries(s))vt(n,c)<(u??0)&&(a=!1);const l=Ra(n,e);return{next:r,gold:o,materials:s,locked:l.locked,note:l.locked?l.how:"",affordable:a&&!l.locked}}function Ra(n,e){if(e==="alchemist")return{locked:!(n.loreCrown&&n.buildings.market.level>=2),how:"A brewer comes once the rusted crown is in the hall and the market has been raised to level 2."};if(e==="shrine"){const t=n.heroes.filter(r=>r.status==="home"||r.status==="away");return{locked:!(t.length>=3&&t.some(r=>r.level>=4)),how:"The stone answers when three living heroes are in the book and one of them has reached level 4."}}return{locked:!1,how:""}}function cx(n){const e=n.heroes.filter(t=>t.status==="home"||t.status==="away");if(n.stats.crafts<1)return{kicker:"Next",label:"Forge a weapon or a coat",progress:0,target:1};if(e.length<3)return{kicker:"Next",label:"Hire a third hero",progress:e.length,target:3};if(n.buildings.market.level<2)return{kicker:"Next",label:"Raise the market",progress:n.buildings.market.level,target:2};if(n.buildings.shrine.level<1){const t=!Ra(n,"shrine").locked;return{kicker:"Next",label:t?"Build the old shrine":"Unlock the old shrine",progress:t?0:e.length,target:t?1:3}}if(n.buildings.alchemist.level<1){const t=!Ra(n,"alchemist").locked;return{kicker:"Next",label:t?"Raise the alchemist":"Unlock the alchemist",progress:t?0:n.buildings.market.level,target:t?1:2}}return n.stats.deepest<7?{kicker:"Understreet",label:"Reach floor 7",progress:n.stats.deepest,target:7}:{kicker:"Understreet",label:"The understreet is open",progress:1,target:1}}function ux(n){const e=n.parties.length>0||n.today.runs>0;let t;e?n.buildings.forge.level<1&&!n.buildings.forge.upgradingTo?t={kicker:"Today",label:"Light the forge",progress:0,target:1}:n.today.flares<1?t={kicker:"Today",label:"Answer a flare",progress:0,target:1}:n.today.gold<18?t={kicker:"Today",label:"Earn 18 gold",progress:Math.min(18,n.today.gold),target:18}:t={kicker:"Today",label:"The lantern can rest",progress:1,target:1}:t={kicker:"Today",label:"Send a party into the Cellars",progress:0,target:1};const i=n.season.index%3;let r;i===0?r={kicker:"Season",label:"Hire a hero",progress:Math.min(1,n.season.hired),target:1}:i===1?r={kicker:"Season",label:"Raise a building",progress:Math.min(1,n.season.raised),target:1}:r={kicker:"Season",label:"Clear 6 cellar floors",progress:Math.min(6,n.season.floors),target:6};let s;return n.stats.deepest<3?s={kicker:"Cellars",label:"Reach floor 3",progress:n.stats.deepest,target:3}:n.stats.king?n.loreCrown?s=cx(n):s={kicker:"Cellars",label:"The crown is in the hall",progress:0,target:1}:s={kicker:"Cellars",label:"Defeat the Cellar King",progress:0,target:1},{today:t,season:r,dungeon:s}}function ut(n,e,t,i,r){if(!(e?.offline??!1)||r?.offlineToo){const o=n.ledger[0];o&&o.text===t&&o.tag===i?(o.count=(o.count??1)+1,o.at=n.timeMs):n.ledger.unshift({id:`l${++n.seq}`,at:n.timeMs,day:on(n.timeMs),text:t,tag:i,count:1}),n.ledger.length>Re.ledgerCap&&(n.ledger.length=Re.ledgerCap),n.rev++}r?.moment&&e&&e.moments.length<6&&!e.moments.includes(t)&&e.moments.push(t)}function dx(n,e){return n==="supply"?e===1?"Coped with 1 thin-supply flare. Haul −30%.":`Coped with ${e} thin-supply flares. Haul −30% each.`:n==="extraction"?e===1?"Coped with 1 extraction call. Haul −30%.":`Coped with ${e} extraction calls. Haul −30% each.`:e===1?"Coped with 1 support call. Haul −15%.":`Coped with ${e} support calls. Haul −15% each.`}function hx(n,e){n.copeTally[e]+=1,n.coped=["supply","extraction","support"].filter(t=>n.copeTally[t]>0).map(t=>dx(t,n.copeTally[t]))}function Si(n){if(n.onboard!=="name"){if(n.onboard==="bell"&&n.flags.bellDismissed){n.flags.forgeStarted?(n.onboard="done",n.safeMode=!1):n.flags.returnedOnce?n.onboard="forge":n.onboard="return";return}if(n.flags.forgeStarted){n.onboard="done",n.safeMode=!1;return}n.flags.returnedOnce&&(n.onboard==="flare"||n.onboard==="send"||n.onboard==="meet")&&(n.onboard="return")}}function fx(n){return n.flags.returnedOnce&&n.flags.flareAnswered&&!n.flags.bellDismissed&&n.onboard!=="name"}function Lr(n){const e=n.filter(i=>i.status!=="dead"),t=e.length?e:n;return t.length?t.length===1?t[0].shortName:t.length===2?`${t[0].shortName} and ${t[1].shortName}`:`${t[0].shortName}'s party`:"The party"}function Hc(n,e,t){if(t<=0)return;const i=n.loot.find(r=>r.id===e);i?i.qty+=t:n.loot.push({id:e,qty:t})}function od(n,e){n.gold=Math.max(0,Math.round(n.gold*e));for(const t of n.loot)Je[t.id].kind!=="relic"&&(e>=.5||(t.qty=Math.floor(t.qty*e)));n.loot=n.loot.filter(t=>t.qty>0)}function px(n,e){e.courier&&(Kn(n,e.courier.item,1),e.courier=null)}function Kt(n,e,t,i){e.notice=t,ut(n,i,t,"flare",{offlineToo:!!i?.offline})}function Ca(n,e){const t=n.gold;n.gold=Math.max(0,Math.round(n.gold*(1-e)));for(const i of n.loot)Je[i.id].kind!=="relic"&&(i.qty=Math.max(0,Math.floor(i.qty*(1-e))));return n.loot=n.loot.filter(i=>i.qty>0),t-n.gold}function Vn(n,e,t){e.phase!=="returning"&&(px(n,e),e.phase="returning",e.travelled=0,e.progress=0,e.flare=null,e.why=t,n.rev++)}function mx(n){return n.loot.length?` and ${n.loot.map(t=>`${t.qty} ${Je[t.id].name.toLowerCase()}`).join(", ")}`:""}function gx(n,e,t){rl(n,e.gold,t,"loot");const i=e.loot.some(a=>a.id==="crown")&&!n.loreCrown;for(const a of e.loot)Kn(n,a.id,a.qty,t);const r=e.heroIds.map(a=>Jn(n,a)).filter(a=>!!a),s=vt(n,"meal")>0&&r.some(a=>a.status!=="dead");s&&_n(n,"meal",1);for(const a of r)a.status==="dead"||a.status==="retired"||(a.status="home",a.restUntil=n.timeMs+ix(n,s),s?a.morale=Math.min(100,a.morale+8):a.morale=Math.max(0,a.morale-8),a.voice=Ve(n,Ns[a.archetype].home),a.record.clears>=5&&bs(a,"Knows the Cellars better than the street."),a.record.firstDoor>=3&&bs(a,"Often first through the door."),a.record.retreats>=3&&bs(a,"Turned back three times, and gave a reason each time."));n.stats.runs+=1,n.today.runs+=1,n.flags.returnedOnce=!0,i&&ut(n,t,"The rusted crown is stamped with a street that is not on any map of Kesh. The cellars were a city, once.","moment",{offlineToo:!0,moment:!0});const o=`${e.name} came home with ${e.gold} gold${mx(e)}.`;t.homes.push(o),ut(n,t,o,"loot",{offlineToo:!0}),n.parties=n.parties.filter(a=>a.id!==e.id),Si(n),n.rev++}function _x(n,e){return e==="food"?vt(n,"meal")>0?"meal":vt(n,"mushroom")>0?"mushroom":null:e==="potion"?vt(n,"tonic")>0?"tonic":null:Wu(n)}function ad(n,e){const t=e.hadFlare;if(e.hadFlare=!1,e.nextFlareAt=-1,e.planned=null,e.tutorial&&e.floor===1){e.nextFlareAt=.32,e.planned="supply";return}if(e.tutorial&&e.floor===2&&!n.flags.firstExtractionDone){e.nextFlareAt=.4,e.planned="extraction";return}const i=Mi(n,e);let r=t?.14:.32;(e.supplies.food<=0||e.supplies.potions<=0)&&(r+=.22),e.floor>=5&&(r+=.4),i.some(s=>s.archetype==="glory")&&e.floor>=4&&(r+=.25),jt(n,Math.min(.85,r))&&(e.nextFlareAt=.26+Zn(n)*.36)}function vx(n,e,t){return e.supplies.food<=0?"food":e.supplies.potions<=0?"potion":t.some(i=>i.archetype==="tinkerer")||jt(n,.34)?"gear":jt(n,.55)?"food":"potion"}function xx(n,e,t){const i=t.reduce((s,o)=>s+o.hp/Math.max(1,o.heart),0)/t.length,r=t.some(s=>s.archetype==="glory");return e.floor>=5||r&&e.floor>=4&&jt(n,.65)?"support":i<.45||e.floor>=4&&jt(n,.5)?"extraction":"supply"}function Mx(n,e){return e==="supply"?[...n].sort((t,i)=>gt[t.archetype].retreat-gt[i.archetype].retreat)[0]:e==="support"?n.find(t=>t.archetype==="glory")??n[0]:[...n].sort((t,i)=>gt[i.archetype].risk-gt[t.archetype].risk)[0]}function ll(n,e){if(e==="potion"){const t=vt(n,"tonic");return{id:t>0?"tonic":null,label:"a bitter tonic",stock:t}}if(e==="gear"){const t=Wu(n);return{id:t,label:t?Je[t].name.toLowerCase():"spare gear",stock:t?vt(n,t):0}}return vt(n,"meal")>0?{id:"meal",label:"a barley meal",stock:vt(n,"meal")}:vt(n,"mushroom")>0?{id:"mushroom",label:"a damp mushroom",stock:vt(n,"mushroom")}:{id:null,label:"a barley meal",stock:0}}function Sx(n,e,t,i){return t==="supply"?`${e.shortName}: send ${i} if the stockroom has it. A cart is free and slow. A runner costs ${Re.runnerCost} gold and usually gets here.`:t==="support"?`${e.shortName}: the next room has a name. A hired arm, a healer, or a scout’s report would change the odds.`:Ve(n,Ns[e.archetype].extraction)}function yx(n,e){return e==="food"?n.standing.food:e==="potion"?n.standing.potion:n.standing.gear}function ld(n,e){n.stats.flaresAnswered+=1,n.today.flares+=1,n.guild.xp+=4,e||(n.flags.flareAnswered=!0,n.standing.unlocked=!0)}function cl(n,e,t){t.shield&&(e.shield=Math.max(e.shield,1),n.flags.firstExtractionDone=!0)}function cd(n,e,t){const i=Mi(n,e);if(!i.length)return;const r=e.planned??xx(n,e,i),s=Mx(i,r),o=r==="supply"?e.tutorial&&e.floor===1?"food":vx(n,e,i):"food",a=ll(n,o),l=Sx(n,s,r,a.label),c={kind:r,want:o,heroId:s.id,bark:l,reason:r==="supply"?`They asked for ${a.label}.`:r==="extraction"?"They are cornered.":"The next room has a name.",expiresAt:n.timeMs+Re.flareMs,floor:e.floor,shield:r==="extraction"&&!n.flags.firstExtractionDone,tutorial:!!(e.tutorial&&e.floor===1&&r==="supply"),ask:a.label};e.hadFlare=!0,e.planned=null,e.nextFlareAt=-1,!(r==="supply"&&!c.tutorial&&n.standing.unlocked&&yx(n,c.want)&&_x(n,c.want)&&ud(n,e,c,!1,t,!0).ok)&&(e.flare=c,s.voice=l,t.flareSpawned=!0,ut(n,t,`${s.shortName} sent a flare from ${Vu(e.floor).name}. ${c.reason}`,"flare"))}function ud(n,e,t,i,r,s){const o=ll(n,t.want);if(!o.id)return{ok:!1,error:`No ${o.label} in the stockroom.`};if(i&&n.gold<Re.runnerCost)return{ok:!1,error:`A runner costs ${Re.runnerCost} gold.`};if(!_n(n,o.id,1))return{ok:!1,error:`No ${o.label} in the stockroom.`};if(i&&!$n(n,Re.runnerCost))return _n(n,o.id,-1),{ok:!1,error:"Not enough gold."};e.courier={arrivesAt:n.timeMs+ax(n,i),leftAt:n.timeMs,fast:i,kind:t.want,item:o.id},e.flare=null,n.stats.supplyRuns+=1,ld(n,s);const a=i?`Runner sent with ${o.label} (−${Re.runnerCost}g). Fast. Haul is safer if they arrive in time.`:s?`Standing order: a cart left with ${o.label} (free, slow).`:`Cart sent with ${o.label} (free, slow). It may miss them if the weather turns.`;return Kt(n,e,a,r),Si(n),n.rev++,{ok:!0}}function Pa(n,e,t){const i=e.flare;if(!i)return;const r=Jn(n,i.heroId),s=r?Ve(n,Ns[r.archetype].cope):"They made do.";r&&(r.voice=s),e.flare=null,n.stats.flaresCoped+=1,cl(n,e,i);const o=r?.shortName??e.name;if(i.kind==="extraction"&&t.offline&&!e.bold){const h=Ca(e,se.retreatHaul),d=`${o} came up while you were away, rather than press the dark. Lost ${h}g.`;Kt(n,e,d,t),Vn(n,e,"You were away, so they turned back.");return}const a=i.kind==="support"?se.supportLeave:se.leaveHaul,l=Ca(e,a),c=Math.round(a*100),u=i.kind==="supply"?`Left it: lost ${l}g, ${c}% of the haul.`:i.kind==="extraction"?`Left it: they are staying. Lost ${l}g, ${c}% of the haul.`:`Left the support call: no gold spent. Lost ${l}g, ${c}% of the haul.`;hx(t,i.kind),Kt(n,e,u,t),n.rev++}function wn(n,e,t,i){const r=n.parties.find(a=>a.id===e);if(!r?.flare)return{ok:!1,error:"That flare has already gone out."};const s=r.flare,o=Mi(n,r);return t.kind==="cope"?(Pa(n,r,sl(!1,0)),{ok:!0}):t.kind==="supply"?s.kind!=="supply"?{ok:!1,error:"They did not ask for supplies."}:ud(n,r,s,t.fast,null,!1):t.kind==="rescue"||t.kind==="retreat"||t.kind==="push"?s.kind!=="extraction"?{ok:!1,error:"They are not asking to come up."}:bx(n,r,s,t.kind,o):s.kind!=="support"?{ok:!1,error:"They did not ask for support."}:Ex(n,r,s,t.kind,o)}function bx(n,e,t,i,r){const s=i==="rescue"?rd(n,e):0;if(i==="rescue"&&n.gold<s)return{ok:!1,error:`A rescue costs ${s} gold.`};if(i==="rescue"&&$n(n,s),cl(n,e,t),e.flare=null,n.stats.flaresAnswered+=1,n.today.flares+=1,n.stats.extractions+=1,n.guild.xp+=5,n.flags.flareAnswered=!0,n.standing.unlocked=!0,i==="rescue"){for(const o of r)o.hp=Math.min(o.heart,o.hp+Math.round(o.heart*.3));Kt(n,e,`Rescue: −${s}g, haul kept, +30% HP. They are coming home.`,null),Vn(n,e,"A rescue brought them up.")}else if(i==="retreat"){const o=Ca(e,se.retreatHaul);for(const a of r)a.record.retreats+=1;Kt(n,e,`Retreat: no gold spent, lost ${o}g (${Math.round(se.retreatHaul*100)}% of the haul). They are coming home safe.`,null),Vn(n,e,"You ordered the retreat.")}else{const o=[...r].sort((c,u)=>c.hp/c.heart-u.hp/u.heart)[0],a=Math.max(1,Math.round(o.heart*se.trustHp));t.shield||(o.hp=Math.max(1,o.hp-a)),e.bruises.push({heroId:o.id,left:se.trustFloors,pct:se.trustHp}),e.mods.loot+=se.pushLoot,e.mods.injury+=t.shield?0:se.pushInjury;const l=t.shield?`${o.shortName} is shaken, not hurt`:`${o.shortName} hurt (−${Math.round(se.trustHp*100)}% HP for ${se.trustFloors} floors)`;Kt(n,e,`Trusted them: ${l}, +${Math.round(se.pushLoot*100)}% loot.`,null)}return Si(n),n.rev++,{ok:!0}}function Ex(n,e,t,i,r){if(i==="merc"&&n.gold<Re.mercCost)return{ok:!1,error:`A mercenary costs ${Re.mercCost} gold.`};if(i==="healer"&&vt(n,"tonic")<1)return{ok:!1,error:"No tonic to send."};if(i==="healer"&&n.gold<Re.healerGold)return{ok:!1,error:`The healer’s fee is ${Re.healerGold} gold.`};if(i==="scout"&&n.gold<Re.scoutCost)return{ok:!1,error:`A report costs ${Re.scoutCost} gold.`};if(i==="merc")$n(n,Re.mercCost),e.mods.power+=se.mercPower,Kt(n,e,`Mercenary: −${Re.mercCost}g, +${se.mercPower} power this floor. No extra loot.`,null);else if(i==="healer"){$n(n,Re.healerGold),_n(n,"tonic",1);for(const s of r)s.hp=Math.min(s.heart,s.hp+Math.round(s.heart*se.potionHeal));Kt(n,e,`Healer: −${Re.healerGold}g and a bitter tonic, +${Math.round(se.potionHeal*100)}% HP.`,null)}else $n(n,Re.scoutCost),e.mods.loot+=se.scoutLoot,e.mods.injury-=.1,Kt(n,e,`Scout report: −${Re.scoutCost}g, +${Math.round(se.scoutLoot*100)}% loot, fewer traps this floor.`,null);return e.flare=null,cl(n,e,t),ld(n,!1),Si(n),n.rev++,{ok:!0}}function Ar(n,e,t){const i=n.timeMs,r=sl(t.offline,Math.max(0,e),i);let s=r.ms;for(;s>0;){const o=Math.min(1e3,s),a=on(n.timeMs);n.timeMs+=o,wx(n,r),Tx(n,o,r);for(const l of[...n.parties])n.parties.includes(l)&&Ax(n,l,o,r);on(n.timeMs)>a&&Ux(n,r),s-=o}return r.days=Math.max(0,on(n.timeMs)-on(i)),r}function wx(n,e){for(const t of Za){const i=n.buildings[t];!i.upgradingTo||n.timeMs<i.upgradeDoneAt||(i.level=i.upgradingTo,i.upgradingTo=0,i.upgradeDoneAt=0,n.stats.upgrades+=1,n.season.raised+=1,n.guild.xp+=10,ut(n,e,`${Cr[t].name} is finished. The street looks different.`,"street",{offlineToo:!0,moment:!0}),t==="forge"&&(n.flags.forgeStarted=!0),Si(n))}}function Tx(n,e,t){rl(n,sx(n)*e,t,"tavern"),n.foodAcc+=e;const i=rx(n);for(;n.foodAcc>=i&&vt(n,"meal")<zc(n);)n.foodAcc-=i,Kn(n,"meal",1);vt(n,"meal")>=zc(n)&&(n.foodAcc=Math.min(n.foodAcc,i));for(const s of n.heroes)s.status==="home"&&s.restUntil>0&&n.timeMs>=s.restUntil&&(s.hp=s.heart,s.morale=Math.min(100,s.morale+12),s.restUntil=0,n.rev++);n.recruitAcc+=e;const r=n.heroes.filter(Xv).length;n.recruitAcc>=ox(n)&&n.recruits.length<2&&r<Re.heroCap&&(n.recruitAcc=0,n.recruits.push(ys(n)),n.rev++)}function Ax(n,e,t,i){if(e.courier&&n.timeMs>=e.courier.arrivesAt&&Rx(n,e,i),e.phase==="marching"){e.travelled+=t/Re.marchMs,e.travelled>=1&&(e.phase="delving",e.floor=1,e.progress=0,e.travelled=0,n.stats.deepest=Math.max(n.stats.deepest,1),ad(n,e),n.rev++);return}if(e.phase==="returning"){e.travelled+=t/Re.returnMs,e.travelled>=1&&gx(n,e,i);return}e.progress+=t/ex(n,e),e.flare&&n.timeMs>=e.flare.expiresAt&&Pa(n,e,i),e.phase==="delving"&&(!e.flare&&e.nextFlareAt>=0&&e.progress>=e.nextFlareAt&&cd(n,e,i),e.flare&&e.progress>=1&&Pa(n,e,i),e.phase==="delving"&&e.progress>=1&&Cx(n,e,i))}function Rx(n,e,t){const i=e.courier;if(!i)return;e.courier=null;const r=Je[i.item].name.toLowerCase();if(e.phase!=="delving"){Kn(n,i.item,1),Kt(n,e,`${i.fast?"Runner":"Cart"} missed them. ${r} came back. Haul unchanged.`,t);return}const s=e.heroIds.map(a=>Jn(n,a)).filter(a=>!!(a&&a.status!=="dead")),o=i.fast?se.runnerSupplies:se.cartSupplies;if(i.kind==="food"?e.supplies.food+=o:i.kind==="potion"?e.supplies.potions+=o:(e.supplies.gear+=o,e.mods.power+=i.fast?se.gearPower:Math.ceil(se.gearPower/2)),i.fast){e.cope=Math.max(0,e.cope-.3),e.mods.loot+=se.runnerLoot;for(const a of s)a.morale=Math.min(100,a.morale+se.foodHealMorale);Kt(n,e,`Runner arrived: +${o} supplies, haul safe (+${Math.round(se.runnerLoot*100)}% loot).`,t)}else e.mods.loot+=se.cartLoot,Kt(n,e,`Cart arrived: +${o} ${r}. Haul +${Math.round(se.cartLoot*100)}%.`,t)}function Cx(n,e,t){const i=Vu(e.floor),r=e.heroIds.map(d=>Jn(n,d)).filter(d=>!!(d&&d.status!=="dead"));if(!r.length){Vn(n,e,"No one was left to hold the lamp.");return}Lx(e,r);const s=Jv(n,e),o=Qv(n,e,e.floor),a=s*(.9+Zn(n)*.22)/Math.max(1,o),c=Math.min(1.3,Math.max(0,1-a))>tx(r)&&!(e.bold&&a<.62),u=t.offline;if(a>=1&&!c||a>=.78&&!c){if(a<1&&bo(n,e,r,i.name,a,t,u,!1),Dx(n,e,r,i,t),e.shield>0&&(e.shield-=1),Px(e,r),i.n===5&&!n.stats.king){n.stats.king=!0;const d=`${Lr(r)} brought down the Cellar King.`;ut(n,t,d,"moment",{offlineToo:!0,moment:!0}),Vn(n,e,"The Cellar King is quiet.");return}if(i.n>=gn.floors.length){ut(n,t,`${Lr(r)} turned back at the bottom of the understreet.`,"loot",{offlineToo:!0}),Vn(n,e,"The understreet has an end.");return}e.floor+=1,e.progress=0,e.mods.power=Math.floor(e.mods.power*.45),n.stats.deepest=Math.max(n.stats.deepest,e.floor),ad(n,e),n.rev++;return}if(a<.5&&!c){const d=ed(n,e,u);if(bo(n,e,r,i.name,a,t,u,d)){od(e,.7),Vn(n,e,"The party came home short one lantern.");return}const g=u&&!e.bold?"You were away, and this was not a bold run, so they turned back.":"They were pulled back before the Cellars could keep them.";Gc(n,e,r,i.name,t,g);return}bo(n,e,r,i.name,a,t,u,!1);const h=[...r].sort((d,p)=>gt[d.archetype].retreat-gt[p.archetype].retreat)[0];Gc(n,e,r,i.name,t,`${h.shortName} called the turn.`)}function Px(n,e){for(const t of n.bruises??[])if(t.left-=1,t.left<=0){const i=e.find(r=>r.id===t.heroId);i&&i.status!=="dead"&&(i.hp=Math.min(i.heart,i.hp+Math.round(i.heart*t.pct)))}n.bruises=(n.bruises??[]).filter(t=>t.left>0)}function Lx(n,e){if(!(n.supplies.potions<=0)&&e.some(t=>t.hp<t.heart*.5)){n.supplies.potions-=1;for(const t of e)t.hp=Math.min(t.heart,t.hp+Math.round(t.heart*.28))}}function Dx(n,e,t,i,r){let s=t.reduce((a,l)=>a+gt[l.archetype].loot,0)/t.length;t.some(a=>a.archetype==="greedy")&&(s*=se.greedyLoot),t.some(a=>a.archetype==="glory")&&!i.boss&&(s*=se.glorySkip),Ds(n.timeMs)&&(s*=se.nightLoot),s*=1+se.masteryLoot*Math.floor(n.stats.floors/se.masteryEvery),s*=1+e.mods.loot,s*=Math.max(se.copeFloor,1-e.cope),t.some(a=>a.quirks.includes("ratwise"))&&(s*=se.ratwiseLoot),e.gold+=Math.max(1,Math.round(Xu(n,i.gold[0],i.gold[1])*s));for(const a of i.drops){if(a.id==="crown"&&n.loreCrown)continue;let l=a.p;t.some(c=>c.archetype==="greedy")&&(l=Math.min(.98,l*1.15)),jt(n,l)&&Hc(e,a.id,a.qty)}if(t.some(a=>a.archetype==="greedy"||a.quirks.includes("packrat"))&&jt(n,se.packratExtra)&&Hc(e,"leather",1),e.supplies.food>0)e.supplies.food-=1;else for(const a of t)a.morale=Math.max(0,a.morale-se.hungryMorale);const o=[...t].sort((a,l)=>gt[l.archetype].risk-gt[a.archetype].risk)[0];o.record.firstDoor+=1;for(const a of t)a.record.clears+=1,a.xp+=Pu(i.n,!0),Ix(n,a,i.n,i.boss??!1,r);n.stats.floors+=1,n.season.floors+=1,n.stats.deepest=Math.max(n.stats.deepest,i.n),ut(n,r,`${Lr(t)} cleared ${i.name}.`,"loot")}function Gc(n,e,t,i,r,s){od(e,se.retreatKeep),e.gold<se.retreatMinGold&&(e.gold=se.retreatMinGold);for(const l of t)l.status!=="dead"&&(l.record.retreats+=1,l.xp+=Pu(e.floor,!1),l.record.retreats===3&&bs(l,"Turned back three times, and gave a reason each time."));const o=[...t].sort((l,c)=>gt[l.archetype].retreat-gt[c.archetype].retreat)[0],a=Ve(n,Ns[o.archetype].retreat);o.voice=a,ut(n,r,`${Lr(t)} turned back at ${i}. ${a}`,"loot",{moment:!0,offlineToo:!0}),e.shield>0&&(e.shield-=1),Vn(n,e,s)}function bo(n,e,t,i,r,s,o,a){if(r>=1.05)return!1;const l=[...t].sort((d,p)=>d.hp/d.heart-p.hp/p.heart)[0],c=gt[l.archetype];let u=Math.max(1,Math.round(l.heart*.16*c.injury*Math.max(.4,1+e.mods.injury)));if(r<.7&&(u=Math.round(u*1.45)),r<.4&&(u=Math.round(l.heart*.62*c.injury)),t.some(d=>d.id!==l.id&&(d.archetype==="loyal"||d.quirks.includes("kinguard")))&&(u=Math.max(1,Math.round(u*se.loyalInjury))),l.hp-u<=0&&r<.55&&a&&ed(n,e,o)){l.hp=0,l.status="dead",n.legacy.plaques.push({name:l.name,note:`Lost in the Drowned Cellars, on ${i}.`});const d=`The Cellars kept ${l.name}. The guild lantern burns for them tonight.`;return s.deaths.push(d),ut(n,s,d,"harm",{offlineToo:!0,moment:!0}),!0}if(l.hp=Math.max(1,l.hp-u),nx(n,e)&&l.injuries.length<2&&l.hp<l.heart*.48&&r<.95&&jt(n,.22*c.injury)){const d=Nv.filter(p=>!l.injuries.includes(p));if(d.length){const p=Ve(n,d);l.injuries.push(p);const g=`${l.name} came away with a lasting hurt: ${_i[p].name}.`;s.injuries.push(g),ut(n,s,`${g} ${_i[p].text}`,"harm",{offlineToo:!0})}}return!1}function Ix(n,e,t,i,r){const s=(o,a)=>{e.quirks.includes(o)||e.quirks.length>=2||jt(n,a)&&(e.quirks.push(o),ut(n,r,`${e.shortName} has a new quirk: ${Ta[o].name}.`,"moment",{moment:!0}))};t===1&&s("ratwise",.2),e.archetype==="greedy"&&s("packrat",.15),e.archetype==="tinkerer"&&s("lockear",.2),e.archetype==="loyal"&&s("kinguard",.15),e.archetype==="sunny"&&s("brightkettle",.15),e.species==="corvi"&&s("shinyeye",.12),i&&s("crownbitter",.85),e.record.firstDoor>=3&&s("doorfirst",.4)}function Ux(n,e){e.sleeps+=1;for(const r of n.heroes){if(r.status==="dead"||r.status==="retired")continue;const s=[];for(;r.level<Re.maxLevel&&r.xp>=xa(r.level);)r.xp-=xa(r.level),Wv(r),s.push(`${gi[r.classId].name} ${r.level}`);if(s.length){const o=`${r.name} reached ${s.join(", ")} while the guild slept.`;e.levels.push(o),n.pendingLevels.push(o),ut(n,e,o,"level",{offlineToo:!0})}}for(;n.guild.level<Re.maxGuildLevel&&n.guild.xp>=P0(n.guild.level);){n.guild.level+=1;const r=`The guild slept, and you woke as ${Gu[n.guild.level]}.`;e.levels.push(r),ut(n,e,r,"level",{offlineToo:!0})}const t=[];nd(n)&&t.push("swift"),id(n)&&t.push("rope");for(const r of t)if(!n.guild.skills.includes(r)){const s=r==="swift"?"Swift Errand: runners you pay for are a little faster.":"Rope and Lantern: rescues cost less.";e.levels.push(s),ut(n,e,s,"level",{offlineToo:!0})}n.guild.skills=t;const i=ja(n.timeMs);if(i!==n.season.index&&(n.season={hired:0,raised:0,floors:0,index:i},ut(n,e,`${A0[an(n.timeMs)].name} came in over the roofs.`,"sleep",{offlineToo:!0,moment:!0})),n.weather=qu(n,an(n.timeMs)),!e.offline){const r=R0[n.weather];ut(n,e,`Dawn. ${r.name}. ${r.note}`,"sleep"),n.today.tavern>0&&ut(n,e,`The tavern took in ${n.today.tavern} gold.`,"street")}n.today={gold:0,tavern:0,flares:0,runs:0,day:on(n.timeMs)},n.rev++}function Nx(n,e){const t=e.replace(/\s+/g," ").replace(/[^\p{L}\p{N} '&-]/gu,"").trim().slice(0,28);return t.length<2?{ok:!1,error:"Give the inn at least two letters."}:(n.innName=t,n.onboard==="name"&&(n.onboard="meet"),ut(n,null,`You hung a new sign: ${t}.`,"street"),n.rev++,{ok:!0})}function Vc(n){n.onboard==="meet"&&(n.onboard="send",n.rev++)}function Wc(n,e){n.flags.bellDismissed=!0,n.flags.notifyFlares=e,Si(n),ut(n,null,e?"The lantern will remember that you want to be rung. This prototype only stores the choice.":"The lantern stays quiet. You can still read every flare on the board.","street"),n.rev++}function kx(n,e,t){if(n.onboard==="name")return{ok:!1,error:"Hang the sign first."};const i=[...new Set(e)];if(i.length<1||i.length>4)return{ok:!1,error:"A party is one to four heroes."};if(n.parties.length>=al(n))return{ok:!1,error:"The hall cannot field another party until the guild is raised."};const r=[];for(const c of i){const u=Jn(n,c);if(!u||u.status!=="home")return{ok:!1,error:"Someone in that party is not at home."};r.push(u)}const s=Math.min(2,vt(n,"meal")),o=Math.min(1,vt(n,"tonic"));s&&_n(n,"meal",s),o&&_n(n,"tonic",o);for(const c of r)c.status="away",c.restUntil=0;const a=!n.flags.returnedOnce&&!n.parties.some(c=>c.tutorial),l={id:$u(n,"p"),name:Ox(n,r.map(c=>c.id)),heroIds:r.map(c=>c.id),bold:t&&!n.safeMode,tutorial:a,phase:"marching",floor:1,progress:0,travelled:0,supplies:{food:s,potions:o,gear:0},loot:[],gold:0,flare:null,nextFlareAt:-1,planned:null,hadFlare:!1,courier:null,mods:{power:0,loot:0,injury:0},cope:0,shield:0,why:"",notice:null,bruises:[]};return n.parties.push(l),(n.onboard==="meet"||n.onboard==="send")&&(n.onboard="flare"),ut(n,null,`${l.name} left for the Drowned Cellars: ${Lr(r)}.`,"moment"),n.rev++,{ok:!0}}function Fx(n){return[...n].sort().join("|")}function Ox(n,e){const t=Fx(e),i=n.rosterNames[t];if(i)return i;const r=new Set([...n.parties.map(o=>o.name),...Object.values(n.rosterNames)]);let s=Oc(n);for(let o=0;o<8&&r.has(s);o++)s=Oc(n);return n.rosterNames[t]=s,s}function Bx(n,e){const t=sd(n,e);if(!t)return{ok:!1,error:"That building is as tall as it gets."};if(t.locked)return{ok:!1,error:t.note||"That plot is locked."};if(n.gold<t.gold)return{ok:!1,error:"Not enough gold."};for(const[r,s]of Object.entries(t.materials))if(vt(n,r)<(s??0))return{ok:!1,error:"Short on materials."};$n(n,t.gold);for(const[r,s]of Object.entries(t.materials))_n(n,r,s??0);const i=n.buildings[e];return i.upgradingTo=t.next,i.upgradeDoneAt=n.timeMs+Re.upgradeMs,e==="forge"&&(n.flags.forgeStarted=!0),ut(n,null,`Scaffolding went up on the ${Cr[e].name.toLowerCase()}.`,"street"),Si(n),n.rev++,{ok:!0}}function zx(n,e){const t=zu.find(r=>r.id===e);if(!t)return{ok:!1,error:"No such recipe."};if(n.buildings.forge.level<t.forge)return{ok:!1,error:"The forge is not hot enough for that."};const i=Zu(n,t);for(const[r,s]of Object.entries(i))if(vt(n,r)<(s??0))return{ok:!1,error:"Short on materials."};for(const[r,s]of Object.entries(i))_n(n,r,s??0);return Kn(n,t.item,1),n.stats.crafts+=1,n.guild.xp+=2,ut(n,null,`The forge turned out a ${Je[t.item].name.toLowerCase()}.`,"street"),n.rev++,{ok:!0}}function dd(n,e,t){const i=ol(n,e);if(!i)return{ok:!1,error:"The market will not buy that."};const r=Math.max(1,Math.floor(t));return _n(n,e,r)?(rl(n,i*r,null,"sell"),n.rev++,{ok:!0}):{ok:!1,error:"Not enough in the stockroom."}}function Hx(n,e,t){const i=ju(n,e);if(!i)return{ok:!1,error:"The market does not stock that."};const r=Math.max(1,Math.floor(t)),s=i*r;return $n(n,s)?(Kn(n,e,r),n.rev++,{ok:!0}):{ok:!1,error:"Not enough gold."}}function Gx(n){const e=on(n.timeMs);if(n.marketNudgeDay===e)return{ok:!1,error:"You already had a word with the stall today."};n.marketNudgeDay=e;const t=jt(n,.55);n.marketMod=t?se.nudgeUp:-.1,n.marketFace=t?"pleased":"put-off";const i=Math.round(Math.abs(n.marketMod)*100);return ut(n,null,t?`You mentioned the rats. Buyers are paying ${i}% more until dawn.`:`You mentioned the rats. Buyers walked off. Prices are ${i}% lower until dawn.`,"street"),n.rev++,{ok:!0}}function Vx(n,e){const t=n.parties.find(i=>i.id===e);t&&(t.notice=null,n.rev++)}function Wx(n){n.pendingLevels=[],n.rev++}function Xx(n,e,t){const i=Jn(n,e);if(!i||i.status!=="home")return{ok:!1,error:"They need to be home to change kit."};const r=Je[t];return r.kind!=="weapon"&&r.kind!=="armour"?{ok:!1,error:"That is not something to wear."}:_n(n,t,1)?(r.kind==="weapon"?(i.weapon&&Kn(n,i.weapon,1),i.weapon=t):(i.armour&&Kn(n,i.armour,1),i.armour=t),n.rev++,{ok:!0}):{ok:!1,error:"It is not in the stockroom."}}function $x(n,e){const t=n.recruits.findIndex(s=>s.id===e);if(t<0)return{ok:!1,error:"That recruit has moved on."};if(n.heroes.filter(s=>s.status==="home"||s.status==="away").length>=Re.heroCap)return{ok:!1,error:"The hall is full."};const i=td(n);if(!$n(n,i))return{ok:!1,error:`Hiring costs ${i} gold.`};const[r]=n.recruits.splice(t,1);return n.heroes.push(r),n.stats.hires+=1,n.season.hired+=1,n.guild.xp+=6,ut(n,null,`${r.name} took a stool and a key to the side door.`,"moment"),n.rev++,{ok:!0}}function qx(n,e){const t=Jn(n,e);return!t||t.status!=="home"?{ok:!1,error:"They need to be home."}:t.level<4&&t.injuries.length<2?{ok:!1,error:"Retirement waits on a few levels, or on hurts that will not heal."}:(t.status="retired",t.restUntil=0,n.legacy.plaques.push({name:t.name,note:"Hung up the lantern and took a stool by the fire."}),n.legacy.plaques.length%2===0?n.legacy.gold+=.02:n.legacy.rest+=.03,ut(n,null,`${t.name} retired into the guild hall. The street is a little steadier.`,"moment"),n.rev++,{ok:!0})}function Yx(n,e,t){n.standing.unlocked&&(n.standing[e]=t,n.rev++)}function Kx(n,e){n.gold=Math.max(0,n.gold+e),n.rev++}function jx(n){n.stats.king=!0,n.stats.deepest=Math.max(n.stats.deepest,5),n.loreCrown=!0,n.stock.crown=Math.max(1,n.stock.crown),n.rev++}function Zx(n){n.stock.meal+=4,n.stock.tonic+=3,n.stock.ore+=4,n.stock.leather+=3,n.rev++}function Eo(n,e){return Ar(n,L0(n.timeMs,e),{offline:!1})}function Jx(n,e){const t=Math.max(0,e)*60*60*1e3;return Ar(n,t,{offline:!0})}function Qx(n){const e=n.parties.find(t=>t.phase==="delving")??n.parties[0];return e?(e.phase!=="delving"&&(e.phase="delving",e.floor=Math.max(1,e.floor||1),e.progress=.45),e.flare=null,e.planned=null,e.nextFlareAt=-1,cd(n,e,sl(!1,0)),n.rev++,!!e.flare):!1}function oi(n){return{level:n,upgradingTo:0,upgradeDoneAt:0}}const ai={guild:1,tavern:1,alchemist:0,forge:0,market:1,shrine:0,gate:1};function eM(n){const e=Dt.startHour/24*Dt.dayMs,t={version:1,rng:n>>>0||1,seq:0,rev:1,timeMs:e,innName:"",onboard:"name",safeMode:!0,gold:Re.startGold,purse:0,stock:Hu(),buildings:{guild:oi(ai.guild),tavern:oi(ai.tavern),alchemist:oi(ai.alchemist),forge:oi(ai.forge),market:oi(ai.market),shrine:oi(ai.shrine),gate:oi(ai.gate)},heroes:[],recruits:[],recruitAcc:0,foodAcc:0,parties:[],ledger:[],weather:"clear",standing:{unlocked:!1,food:!1,potion:!1,gear:!1},marketNudgeDay:-1,marketMod:0,marketFace:null,rosterNames:{},pendingLevels:[],loreCrown:!1,guild:{xp:0,level:1,skills:[]},legacy:{rest:0,gold:0,plaques:[]},stats:{goldEarned:0,floors:0,runs:0,deepest:0,king:!1,flaresAnswered:0,flaresCoped:0,extractions:0,supplyRuns:0,hires:0,crafts:0,upgrades:0},today:{gold:0,tavern:0,flares:0,runs:0,day:on(e)},season:{hired:0,raised:0,floors:0,index:ja(e)},flags:{flareAnswered:!1,bellDismissed:!1,firstExtractionDone:!1,forgeStarted:!1,returnedOnce:!1,notifyFlares:!1}};t.stock.meal=4,t.stock.tonic=2,t.stock.ore=1,t.weather=qu(t,an(e)),t.heroes.push(ys(t,{species:"goblin",classId:"scout",starter:!0}));let i=ys(t);for(let r=0;r<4&&i.species==="goblin";r++)i=ys(t);return t.recruits.push(i),t}const hd="guild-street-save-v1";function fd(n,e){return JSON.stringify({version:1,savedAt:e,state:n})}function tM(n,e,t){n.setItem(hd,fd(e,t))}function Xc(n){return n<1500?{ms:0,celebrate:!1,capped:!1}:n<Dt.offlineIgnoreMs?{ms:n,celebrate:!1,capped:!1}:{ms:Math.min(n,Dt.offlineCapMs),celebrate:!0,capped:n>Dt.offlineCapMs}}function nM(n){const e=Hu();for(const t of Bu)e[t]=n.stock?.[t]??0;n.stock=e,n.ledger??=[];for(const t of n.ledger)t.count??=1;n.parties??=[];for(const t of n.parties)t.notice??=null,t.bruises??=[],t.flare&&!t.flare.ask&&(t.flare.ask="a barley meal");return n.rosterNames??={},n.pendingLevels??=[],n.marketMod??=0,n.marketFace==="curious"&&(n.marketFace="pleased"),n.heroes??=[],n.recruits??=[],n.legacy??={rest:0,gold:0,plaques:[]},n.flags??={flareAnswered:!1,bellDismissed:!1,firstExtractionDone:!1,forgeStarted:!1,returnedOnce:!1,notifyFlares:!1},n}function pd(n,e){try{const t=JSON.parse(n);if(!t||t.version!==1||!t.state||typeof t.state.timeMs!="number"||!Array.isArray(t.state.heroes)||!t.state.buildings)return null;const i=nM(t.state),r=typeof t.savedAt=="number"?t.savedAt:e;return{state:i,gapMs:Math.max(0,e-r)}}catch{return null}}function iM(n,e){const t=n.getItem(hd);return t?pd(t,e):null}function R(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function Ie(n,e,t,i=!1){const r=R("button",`btn ${e}`,n);return r.type="button",r.disabled=i,r.addEventListener("click",t),r}function md(n){return Math.max(0,Math.floor(n)).toLocaleString("en-GB")}function $c(n){return`Day ${on(n.timeMs)+1} · ${D0(n.timeMs)}`}function rM(n){const e=n/36e5;return e<1?`${Math.max(1,Math.round(e*60))} min`:`${Math.round(e*10)/10} h`}const qc=new Map;let un=null,Er=null,ps=null;function sM(){if(un&&Er&&ps)return{renderer:un,scene:Er,camera:ps};un=new wu({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});const n=B.portrait;un.setPixelRatio(1),un.setSize(n.width,n.height,!1),un.setClearColor(0,0),un.outputColorSpace=Lt,un.toneMapping=Da,un.toneMappingExposure=n.exposure,Er=new $a,ps=new Bt(n.fov,n.width/n.height,.05,20);const e=new Au(n.hemiSky,n.hemiGround,n.hemi),t=new Cu(n.sun,n.sunPower);t.position.set(-2,4,3);const i=new _a(n.lamp,n.lampPower,n.lampDistance,n.lampDecay);return i.position.set(1.2,1.4,2),Er.add(e,t,i),{renderer:un,scene:Er,camera:ps}}function oM(n,e){const t=`${n.species}:${n.seed%17}:${n.weapon??""}:${n.armour??""}:${n.classId}:${e?"f":"b"}:${ku()}`,i=qc.get(t);if(i)return i;const r=sM(),s=nl({species:n.species,seed:n.seed,weapon:n.weapon,armour:n.armour,classId:n.classId});s.setStep(.4,!1),r.scene.add(s.root),r.camera.position.set(.7,e?1.35:1.7,e?4.8:3.1),r.camera.lookAt(0,e?1.05:1.25,0),r.renderer.render(r.scene,r.camera),r.scene.remove(s.root);const o=document.createElement("canvas");return o.width=B.portrait.width,o.height=B.portrait.height,o.getContext("2d")?.drawImage(r.renderer.domElement,0,0),qc.set(t,o),o}const aM={street:'<path d="M4 22h24M6 22V12h6v10M16 22V8h8v14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 16h2M18 12h2M22 12h2" stroke="currentColor" stroke-width="2"/>',heroes:'<path d="M8 12h16v10H8zM10 12V9h4v3M18 12V8h4v4" fill="currentColor"/>',expeditions:'<path d="M16 4l2 6h6l-5 4 2 6-5-3-5 3 2-6-5-4h6z" fill="currentColor"/>',stock:'<path d="M6 12h20v12H6zM6 12l4-6h12l4 6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 18h4" stroke="currentColor" stroke-width="2"/>',ledger:'<path d="M8 6h14v20H8zM12 10h6M12 14h6M12 18h4" fill="none" stroke="currentColor" stroke-width="2"/>',sun:'<circle cx="16" cy="16" r="5" fill="currentColor"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7 7l3 3M22 22l3 3M7 25l3-3M22 10l3-3" stroke="currentColor"/>',moon:'<path d="M18 6a10 10 0 1 0 8 14 8 8 0 0 1-8-14z" fill="currentColor"/>',rain:'<path d="M8 18h16a6 6 0 0 0-1-12 8 8 0 0 0-15 2 5 5 0 0 0 0 10z" fill="currentColor"/><path d="M12 22v4M18 22v4" stroke="currentColor"/>',snow:'<path d="M16 6v20M8 10l16 12M8 22l16-12" stroke="currentColor" fill="none"/>',cloud:'<path d="M8 20h16a6 6 0 0 0-1-12 8 8 0 0 0-15 2 5 5 0 0 0 0 10z" fill="currentColor"/>',sword:'<path d="M6 26 L14 18 L22 8 L24 6 L26 8 L16 18 L8 26z" fill="currentColor"/>',shield:'<path d="M16 4l8 3v8c0 6-4 10-8 13-4-3-8-7-8-13V7z" fill="currentColor"/>',heart:'<path d="M16 26s-8-5-8-12a5 5 0 0 1 8-3 5 5 0 0 1 8 3c0 7-8 12-8 12z" fill="currentColor"/>',boot:'<path d="M10 6h6v10h6v4H8v-4h2z" fill="currentColor"/>'};function Wi(n,e="mark"){const t=document.createElement("span");return t.className=e,t.innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true">${aM[n]??""}</svg>`,t}function lM(n,e){return Wi(n==="rain"||n==="storm"?"rain":n==="snow"?"snow":n==="fog"||n==="cloudy"?"cloud":e?"moon":"sun")}function cM(n,e,t,i){n.replaceChildren();const r=ux(e);for(const s of[r.today,r.season,r.dungeon]){const o=R("button","goal");o.type="button",o.append(R("span","kicker",s.kicker),R("span","label",s.label),R("span","count",`${s.progress}/${s.target}`)),o.addEventListener("click",()=>{s.kicker==="Today"&&s.label.includes("forge")?(i("forge"),t("street")):s.kicker==="Season"?t("heroes"):t("expeditions")}),n.append(o)}}function uM(n,e){const t=n.scrollTop;n.replaceChildren(),e.error&&n.append(R("p","error",e.error));const i=yM(e);i&&n.append(i);const r=bM(e);r&&n.append(r);const s=EM(e);s&&n.append(s);const o=dM(e);o&&n.append(o),e.tab==="street"?hM(n,e):e.tab==="heroes"?vM(n,e):e.tab==="expeditions"?MM(n,e):e.tab==="stock"?RM(n,e):CM(n,e),n.scrollTop=t}function Fr(n,e){const t=R("div","sheet-head");return t.append(lM(n.weather,Ds(n.timeMs))),t.append(R("h1","",e)),t.append(R("div","gold-inline",md(n.gold))),t.querySelector(".gold-inline")?.setAttribute("data-gold",""),t}function dM(n){const e=n.state,t=e.heroes[0];if(!t||e.onboard==="name"||e.onboard==="done")return null;let i="",r="",s=null;if(e.onboard==="meet"?(i=`${t.name} kept the fire going. Nobody else in Kesh would take the work.`,r="Meet them",s=()=>{n.pickHero(t.id),n.go("heroes")}):e.onboard==="send"?(i=`The Drowned Cellars sit under the street. Send ${t.shortName} out. One hero is enough for a first look. A full party is two to four.`,r="Open the board",s=()=>n.go("expeditions")):e.onboard==="flare"?i=e.parties.some(a=>a.flare)?"A red flare is a choice with a cost. Answer it, or leave it. They cope, and the win is just smaller.":`${t.shortName} is on the stair. A flare will come. The street keeps working while you wait.`:e.onboard==="return"?(i=e.flags.returnedOnce?"Sell what you do not need at the market, then light the forge.":"They come home on their own. Meals and a little coin keep arriving at the tavern.",r=e.flags.returnedOnce?"See the market":"",s=e.flags.returnedOnce?()=>{n.pickBuilding("market"),n.go("street")}:null):e.onboard==="forge"&&(i="The forge is cold. The first tools want a little gold and the ore you already have.",r="Look at the forge",s=()=>{n.pickBuilding("forge"),n.go("street")}),!i)return null;const o=R("div","card");return o.append(R("p","",i)),r&&s&&o.append(Ie(r,"",()=>s?.())),o}function hM(n,e){n.append(Fr(e.state,"STREET"));const t=Cr[e.building],i=R("div","card");i.append(R("h2","",e.building==="guild"&&e.state.innName?e.state.innName:t.name)),i.append(R("p","muted",t.blurb));const r=Kv(e.state).filter(a=>e.building==="guild"||e.building==="tavern"?a.name==="Shared hearth":e.building==="forge"||e.building==="market"?a.name==="Trade heat":!1);for(const a of r)i.append(R("p","dim",`${a.name}. ${a.detail}`));e.building==="guild"?fM(i,e):e.building==="tavern"?pM(i,e):e.building==="forge"?mM(i,e):e.building==="market"?gM(i,e):e.building==="gate"?_M(i,e):i.append(R("p","",t.lockNote??"Locked."));const s=sd(e.state,e.building);if(s){const a=[`${s.gold}g`];for(const[l,c]of Object.entries(s.materials))a.push(`${c} ${Je[l].name}`);i.append(R("p","dim",s.locked?`${s.note} The mark says ${a.join(", ")}.`:`Raise it for ${a.join(", ")}.`)),i.append(Ie(s.locked?"Locked":s.next===1?"Build":"Upgrade","",()=>e.act(Bx(e.state,e.building)),s.locked||!s.affordable))}n.append(i);const o=R("div","stack");for(const a of Za){const l=e.state.buildings[a],c=Cr[a].name,u=l.upgradingTo?"Scaffolding":l.level?`Level ${l.level}`:"Empty plot",h=R("button","list-btn");h.type="button";const d=R("span");d.append(R("strong","",c),R("span","dim",u)),h.append(d),a===e.building&&(h.style.boxShadow="inset 0 0 0 1px #e4a54b"),h.addEventListener("click",()=>e.pickBuilding(a)),o.append(h)}n.append(o)}function fM(n,e){const t=e.state;if(n.append(R("p","",`${lx(t)}. Guild level ${t.guild.level}.`)),t.guild.skills.includes("swift")&&n.append(R("p","dim","Swift Errand: paid runners are a little faster.")),t.guild.skills.includes("rope")&&n.append(R("p","dim","Rope and Lantern: rescues cost less.")),n.append(R("p","dim",`Parties at once: ${t.parties.length}/${al(t)}.`)),t.standing.unlocked){n.append(R("h3","","Standing orders")),n.append(R("p","dim","Routine supply flares can leave on a cart. Extractions still come to you."));for(const i of["food","potion","gear"]){const r=R("label","check"),s=R("input");s.type="checkbox",s.checked=t.standing[i],s.addEventListener("change",()=>Yx(t,i,s.checked)),r.append(s,document.createTextNode(i==="food"?"Send food by cart":i==="potion"?"Send a tonic by cart":"Send spare gear by cart")),n.append(r)}}if(t.legacy.plaques.length){n.append(R("h3","","The wall"));const i=R("ul","history");for(const r of t.legacy.plaques){const s=R("li","",`${r.name}. ${r.note}`);i.append(s)}n.append(i)}}function pM(n,e){const t=e.state,i=t.heroes.filter(r=>r.status==="home"&&r.restUntil>t.timeMs);n.append(R("p","dim",i.length?i.map(r=>`${r.shortName} is eating`).join(". ")+".":"The stools are empty.")),n.append(R("p","dim",`Larder: ${t.stock.meal} meals.`)),t.recruits.length||n.append(R("p","","No one new is waiting."));for(const r of t.recruits){const s=td(t),o=R("div","card");o.append(ks(r,!1,48)),o.append(R("strong","",r.name)),o.append(R("p","dim",`${tr[r.species].name} · ${gt[r.archetype].name} · ${gi[r.classId].name}`)),o.append(R("p","muted",r.voice)),o.append(Ie(`Hire · ${s}g`,"",()=>e.act($x(t,r.id)),t.gold<s)),n.append(o)}}function mM(n,e){const t=e.state;if(t.buildings.forge.level<1&&!t.buildings.forge.upgradingTo){n.append(R("p","","A ring of cold stone. It will make knives and leathers once it is lit."));return}t.buildings.forge.upgradingTo&&t.buildings.forge.level<1&&n.append(R("p","","Scaffolding is up. The first fire is on its way."));for(const i of zu){const r=Zu(t,i),s=Object.entries(r).map(([l,c])=>`${c} ${Je[l].name}`),o=t.buildings.forge.level<i.forge,a=R("div","row");a.append(R("span","",`${Je[i.item].name} · ${s.join(", ")}`)),a.append(Ie("Craft","small",()=>e.act(zx(t,i.id)),o)),n.append(a),o&&n.append(R("p","dim",`Needs forge level ${i.forge}.`))}t.stats.crafts>=5&&n.append(R("p","dim","The smith wastes less ore now."))}function gM(n,e){const t=e.state;if(n.append(R("p","dim","Prices sit where the stall left them. Nudging is optional.")),t.marketFace){const r=Math.round(Math.abs(t.marketMod)*100);n.append(R("p","face",t.marketFace==="pleased"?`The buyer looks pleased. Prices are ${r}% higher until dawn.`:`The buyer walked off. Prices are ${r}% lower until dawn.`))}n.append(Ie("Mention the rats","ghost",()=>e.act(Gx(t)))),n.append(R("h3","","Sell"));const i=Object.keys(Je).filter(r=>Je[r].sell>0&&t.stock[r]>0);i.length||n.append(R("p","muted","Nothing spare to sell."));for(const r of i){const s=R("div","row");s.append(R("span","",`${Je[r].name} × ${t.stock[r]} · ${ol(t,r)}g`)),s.append(Ie("Sell","small",()=>e.act(dd(t,r,1)))),n.append(s)}n.append(R("h3","","Buy"));for(const r of["meal","tonic","oil"]){const s=R("div","row");s.append(R("span","",`${Je[r].name} · ${ju(t,r)}g`)),s.append(Ie("Buy","small",()=>e.act(Hx(t,r,1)))),n.append(s)}}function _M(n,e){n.append(R("p","",gn.blurb));for(const t of gn.floors){const i=e.state.stats.deepest>=t.n;n.append(R("p",i?"":"dim",`${t.n}. ${t.name}. ${t.note}`))}e.state.loreCrown&&n.append(R("p","quote","The rusted crown shows a street that is not on any map of Kesh.")),n.append(Ie("Expedition board","ghost",()=>e.go("expeditions")))}function vM(n,e){n.append(Fr(e.state,"HEROES"));const t=e.state.heroes.find(r=>r.id===e.heroId&&r.status!=="retired");if(t){xM(n,e,t);return}const i=e.state.heroes.filter(r=>r.status!=="retired");i.length||n.append(R("p","muted","The book is empty."));for(const r of i){const s=R("button","list-btn");s.type="button",s.append(ks(r,!1,48));const o=R("span"),a=r.status==="away"?"In the Cellars":r.status==="dead"?"Remembered":r.restUntil>e.state.timeMs?"Resting":"At home";o.append(R("strong","",r.name),R("span","dim",`${gt[r.archetype].name} · ${gi[r.classId].name} ${r.level} · ${a}`)),s.append(o),s.addEventListener("click",()=>e.pickHero(r.id)),n.append(s)}}function xM(n,e,t){const i=R("div","hero-stage");i.append(ks(t,!0,220)),n.append(i);const r=R("div","card"),s=R("div","name-row"),o=R("div");o.append(R("h2","",t.name)),t.shortName!==t.name&&o.append(R("p","dim",`Called ${t.shortName} in the street.`)),o.append(R("div","arch",gt[t.archetype].name.toUpperCase()));const a=R("div");a.append(R("div","",`${gi[t.classId].name} · Level ${t.level}`));const l=xa(t.level),c=R("div","bar"),u=R("span");u.style.width=`${Math.min(100,t.xp/l*100)}%`,c.append(u),a.append(c),s.append(o,a),r.append(s),r.append(R("p","dim",`${tr[t.species].name}. ${tr[t.species].about}`)),r.append(R("p","dim",gt[t.archetype].dungeon));const h=R("div","statgrid"),d=R("div");d.append(ms("sword",t.strike+(t.weapon?Je[t.weapon].strike:0))),d.append(ms("shield",t.guard+(t.armour?Je[t.armour].guard:0))),d.append(ms("heart",t.heart)),d.append(ms("boot",t.grit));const p=R("div","slots");p.append(wo(t.weapon?Je[t.weapon].name:"No blade")),p.append(wo(t.armour?Je[t.armour].name:"No coat")),p.append(wo(e.state.stock.tonic>0?"Bitter tonic":"No tonic")),h.append(d,p),r.append(h);const g=R("div","pills");for(const m of gi[t.classId].abilities)g.append(R("span","pill",m.toUpperCase()));for(const m of t.quirks)g.append(R("span","pill",Ta[m].name.toUpperCase()));r.append(g);for(const m of t.quirks)r.append(R("p","dim",Ta[m].text));for(const m of t.injuries)r.append(R("p","",`${_i[m].name}. ${_i[m].text}`));if(r.append(R("p","quote",`“${t.voice}”`)),t.history.length){const m=R("ul","history");for(const f of t.history)m.append(R("li","",f));r.append(m)}else r.append(R("p","dim","No stories yet. The Cellars will write some."));const _=Object.keys(Je).filter(m=>(Je[m].kind==="weapon"||Je[m].kind==="armour")&&e.state.stock[m]>0);for(const m of _)r.append(Ie(`Equip ${Je[m].name}`,"ghost small",()=>e.act(Xx(e.state,t.id,m)),t.status!=="home"));t.status==="home"&&(t.level>=4||t.injuries.length>=2)&&r.append(Ie("Retire to the hall","ghost",()=>e.act(qx(e.state,t.id)))),t.status==="dead"&&r.append(R("p","","The lantern on the guild wall is theirs now.")),r.append(Ie("Back to the book","ghost",()=>e.pickHero(null))),n.append(r)}function ms(n,e){const t=R("div","stat");return t.append(Wi(n,"mark"),R("span","",String(e))),t}function wo(n){return R("div","slot",n)}function MM(n,e){n.append(Fr(e.state,"EXPEDITIONS")),e.state.parties.length||n.append(R("p","muted","The board is empty. The Cellars are not."));for(const t of e.state.parties)n.append(SM(e,t));AM(n,e)}function SM(n,e){const t=R("div","card party"),i=R("div","portraits"),r=Ju(n.state,e);for(const _ of r)i.append(ks(_,!1,48));const s=R("div");s.append(R("h3","",e.name));const o=gn.floors[Math.min(gn.floors.length,Math.max(1,e.floor))-1],a=e.phase==="marching"?"On the street":e.phase==="returning"?"Coming home":`${o.name} · floor ${e.floor}`;s.append(R("p","muted",a));const l=R("div","bar"),c=R("span");c.dataset.bar=e.id;const u=e.phase==="delving"?e.progress:e.travelled;c.style.width=`${Math.max(0,Math.min(1,u))*100}%`,l.append(c),s.append(l);const h=r.length?Math.round(r.reduce((_,m)=>_+m.hp/m.heart,0)/r.length*100):0,d=e.supplies.food+e.supplies.potions,p=e.loot.reduce((_,m)=>_+m.qty,0),g=R("div","pips");return g.append(R("span","","HP "),R("b","",`${h}`),R("span",""," SUP "),R("b","",`${d}`),R("span",""," L "),R("b","",`${p}`)),s.append(g),e.flare&&s.append(R("p","dim","The choice is pinned at the top of this panel.")),e.notice&&s.append(gd(n,e)),t.append(i,s),t}function yM(n){const e=n.state.parties.filter(i=>i.flare||i.notice);if(!e.length)return null;const t=R("div","flare-pin");for(const i of e)i.flare?t.append(wM(n,i)):i.notice&&t.append(gd(n,i));return t}function gd(n,e){const t=R("div","card result-card");return t.append(R("h3","",e.name)),t.append(R("p","",e.notice??"")),t.append(Ie("Noted","ghost small",()=>{Vx(n.state,e.id),n.act()})),t}function bM(n){if(!n.state.pendingLevels.length)return null;const e=R("div","card level-card");e.append(R("h3","","While the guild slept"));for(const t of n.state.pendingLevels)e.append(R("p","",t));return e.append(Ie("Well earned","small",()=>{Wx(n.state),n.act()})),e}function EM(n){if(!fx(n.state))return null;const e=R("div","card");e.append(R("h3","","The lantern asks")),e.append(R("p","","It can remember that you want to be rung when a party sends a flare. This only stores the answer. You can keep playing either way."));const t=R("div","actions");return t.append(Ie("Ring me","small",()=>n.act(Wc(n.state,!0)))),t.append(Ie("Not now","ghost small",()=>n.act(Wc(n.state,!1)))),e.append(t),e}function wM(n,e,t){const i=e.flare,r=R("div","card flare-live");if(!i)return r;const s=R("div","flare-row"),o=i.kind==="supply"?"NEEDS SUPPLIES":i.kind==="extraction"?"CORNERED":"WANTS SUPPORT";s.append(R("span","flag",o));const a=R("span","dim","");return a.dataset.live=`flare:${e.id}`,s.append(a),r.append(R("h3","",e.name),s),r.append(R("p","bark",`“${i.bark}”`)),r.append(TM(n,e)),r}function TM(n,e){const t=e.flare,i=R("div","stack");if(!t)return i;const r=n.state;if(t.kind==="supply"){const s=ll(r,t.want),o=!!s.id,a=!o&&(r.stock.meal>0||r.stock.tonic>0);i.append(R("p","dim",o?`They asked for ${s.label}. The stockroom has ${s.stock}.`:a?`They asked for ${s.label}. That is not in the stockroom. Other goods are, and they will not do for this call.`:`They asked for ${s.label}. The stockroom does not have it.`));const l=R("div","actions");l.append(Ie("Send a cart · free, slow","",()=>n.act(wn(r,e.id,{kind:"supply",fast:!1})),!o)),l.append(Ie(`Send a runner · ${Re.runnerCost}g, fast`,"",()=>n.act(wn(r,e.id,{kind:"supply",fast:!0})),!o||r.gold<Re.runnerCost)),i.append(l),i.append(R("p","dim","Leave it and the haul drops 30%. The cart can miss in bad weather. The runner usually does not."))}else if(t.kind==="extraction"){const s=rd(r,e);i.append(R("p","dim",t.shield?"This first call cannot take anyone for good. Rescue spends gold and keeps the haul. Retreat is free and loses 45%. Trusting them stays, adds 40% loot, and hurts someone.":"Rescue spends gold and keeps the haul. Retreat is free and loses 45%. Trusting them stays, adds 40% loot, and hurts someone for 2 floors."));const o=R("div","actions");o.append(Ie(`Rescue · ${s}g, safe`,"",()=>n.act(wn(r,e.id,{kind:"rescue"})),r.gold<s)),o.append(Ie("Retreat · free, lose 45%","ghost",()=>n.act(wn(r,e.id,{kind:"retreat"})))),o.append(Ie("Trust them · +40% loot","",()=>n.act(wn(r,e.id,{kind:"push"})))),i.append(o)}else{const s=R("div","actions");i.append(R("p","dim","A mercenary adds power. A healer spends a tonic and mends. A scout is cheap and improves the haul. Leaving it costs 15% of the haul.")),s.append(Ie(`Mercenary · ${Re.mercCost}g, +power`,"",()=>n.act(wn(r,e.id,{kind:"merc"})),r.gold<Re.mercCost)),s.append(Ie(`Healer · ${Re.healerGold}g + tonic`,"",()=>n.act(wn(r,e.id,{kind:"healer"})),r.gold<Re.healerGold||r.stock.tonic<1)),s.append(Ie(`Scout · ${Re.scoutCost}g, +loot`,"ghost",()=>n.act(wn(r,e.id,{kind:"scout"})),r.gold<Re.scoutCost)),i.append(s)}return i.append(Ie("Leave it","ghost",()=>n.act(wn(r,e.id,{kind:"cope"})))),i}function AM(n,e){const t=e.state.heroes.filter(l=>l.status==="home"),i=R("div","card");if(i.append(R("h3","","Send a party")),!t.length){i.append(R("p","muted","Everyone who can walk is already out, resting, or gone.")),n.append(i);return}const r=new Set,s=R("div");for(const l of t){const c=R("label","check"),u=R("input");u.type="checkbox",u.addEventListener("change",()=>{u.checked?r.add(l.id):r.delete(l.id)});const h=l.restUntil>e.state.timeMs?" · still eating":"";c.append(u,document.createTextNode(`${l.name} · ${gt[l.archetype].name}${h}`)),s.append(c)}i.append(s);const o=R("input");o.type="checkbox",o.disabled=e.state.safeMode;const a=R("label","check");a.append(o,document.createTextNode(e.state.safeMode?"Bold runs wait until the forge is lit.":"Bold run: while you are away, they will not turn back from a lethal floor.")),i.append(a),i.append(R("p","dim","One may go. Two to four is a proper party.")),i.append(Ie("Send them","",()=>{const l=kx(e.state,[...r],o.checked);e.act(l)},e.state.parties.length>=al(e.state))),n.append(i)}function RM(n,e){n.append(Fr(e.state,"STOCKROOM"));const t=R("div","card");let i=!1;for(const r of Object.keys(Je)){if(e.state.stock[r]<=0)continue;i=!0;const s=Je[r],o=R("div","row");o.append(R("span","",`${s.name} × ${e.state.stock[r]}`)),s.sell&&o.append(Ie(`Sell ${ol(e.state,r)}g`,"small ghost",()=>e.act(dd(e.state,r,1)))),t.append(o),t.append(R("p","dim",s.blurb))}i||t.append(R("p","muted","The shelves are bare.")),n.append(t)}function CM(n,e){n.append(Fr(e.state,"LEDGER"));const t=R("div","card");e.state.ledger.length||t.append(R("p","muted","Nothing written yet."));for(const o of e.state.ledger.slice(0,40)){const a=o.count>1?` × ${o.count}`:"";t.append(R("p","",`${o.text}${a}`))}const i=R("div","actions");i.append(Ie("Export save","ghost",()=>e.exportSave()));const r=R("input");r.type="file",r.accept="application/json",r.addEventListener("change",()=>{const o=r.files?.[0];o&&e.importSave(o)});const s=Ie("Import save","ghost",()=>r.click());i.append(s,r),r.hidden=!0,t.append(i),n.append(t)}function ks(n,e,t){const i=oM(n,e),r=document.createElement("canvas");return r.width=i.width,r.height=i.height,r.className=e?"full":"bust",r.style.width=`${t}px`,r.style.height="auto",r.getContext("2d")?.drawImage(i,0,0),r}function PM(n,e,t,i){n.replaceChildren();const r=[{id:"street",label:"Street",icon:"street"},{id:"heroes",label:"Heroes",icon:"heroes"},{id:"expeditions",label:"Parties",icon:"expeditions"},{id:"stock",label:"Stock",icon:"stock"},{id:"ledger",label:"Ledger",icon:"ledger"}];for(const s of r){const o=R("button",e===s.id?"tab on":"tab");if(o.type="button",o.append(Wi(s.icon,"mark"),R("span","",s.label)),s.id==="expeditions"&&i?.parties.some(a=>a.flare)){const a=R("span","tab-badge","");a.dataset.flareBadge="",o.append(a)}o.addEventListener("click",()=>t(s.id)),n.append(o)}}function Yc(n){for(const i of document.querySelectorAll("[data-gold]"))i.textContent=md(n.gold);for(const i of n.parties){const r=document.querySelector(`[data-bar="${i.id}"]`);if(r){const o=i.phase==="delving"?i.progress:i.travelled;r.style.width=`${Math.max(0,Math.min(1,o))*100}%`}const s=document.querySelector(`[data-live="flare:${i.id}"]`);if(s&&i.flare){const o=Math.max(0,i.flare.expiresAt-n.timeMs);s.textContent=`${Math.ceil(o/1e3)}s`}}const e=document.querySelector("[data-flare-badge]"),t=n.parties.filter(i=>i.flare).sort((i,r)=>(i.flare?.expiresAt??0)-(r.flare?.expiresAt??0))[0];e&&(e.textContent=t?.flare?`${Math.max(1,Math.ceil((t.flare.expiresAt-n.timeMs)/1e3))}s`:"")}function To(){return new URLSearchParams(location.search).get("r")==="2d"?"2d":"3d"}function LM(n){const e=Date.now(),t=iM(localStorage,e),i={state:t?.state??eM(e%1e9||1),tab:"street",building:"guild",heroId:null,error:"",dev:new URLSearchParams(location.search).has("dev"),devOpen:!1,scale:1,recap:null,capped:!1,toast:"",drawn:-1};if(t){const F=Xc(t.gapMs);if(F.ms>0&&i.state.onboard!=="name"){const le=Ar(i.state,F.ms,{offline:!0});F.celebrate&&(i.recap=le,i.capped=F.capped)}}const r=R("div","app"),s=R("header","goals"),o=R("div","street-pane");let a=R("canvas");const l=R("div","street-hud"),c=R("button","clock");c.type="button";const u=R("div","goldpill","");u.dataset.gold="";const h=R("button","clock look-toggle");h.type="button",h.textContent="Detail";const d=R("button","clock dev-toggle");d.type="button",d.hidden=!0,l.append(c,h,d,u);const p=R("button","pan left");p.type="button",p.textContent="‹",p.setAttribute("aria-label","Scroll the street left");const g=R("button","pan right");g.type="button",g.textContent="›",g.setAttribute("aria-label","Scroll the street right"),o.append(a,l,s,p,g);const _=R("div","sheet"),m=R("div","sheet-scroll");_.append(m);const f=R("nav","tabs"),E=R("div","toast");r.append(o,_,f);const b=R("div"),S=R("div","dev-overlay");n.replaceChildren(r,b,S,E);const P=F=>{i.building=F,i.tab="street",i.error="",T.focus(F),x()};function A(F){const le=R("canvas");a.replaceWith(le),a=le;const z=F==="2d"?new Rv(le,P):new H_(le,P);return h.textContent=z.lookMode()==="full"?"Detail":"Simple",z}let T=A(To());p.addEventListener("click",()=>T.nudge(-1)),g.addEventListener("click",()=>T.nudge(1)),h.addEventListener("click",()=>{const F=T.lookMode()==="full"?"light":"full";T.setLook(F),h.textContent=F==="full"?"Detail":"Simple"});let D=0;c.addEventListener("click",()=>{D+=1,D>=7&&(i.dev=!i.dev,D=0,x())}),window.addEventListener("keydown",F=>{F.key==="`"&&(i.dev=!i.dev,x())});const y=()=>({state:i.state,tab:i.tab,building:i.building,heroId:i.heroId,error:i.error,dev:i.dev,scale:i.scale,go(F){i.tab=F,i.error="",F==="heroes"&&i.state.onboard==="meet"&&Vc(i.state),x()},pickBuilding(F){i.building=F,i.tab="street",T.focus(F),x()},pickHero(F){i.heroId=F,F&&i.state.onboard==="meet"&&Vc(i.state),x()},act(F){i.error=F&&F.ok===!1?F.error??"That did not work.":"",x(),j()},exportSave(){const F=new Blob([fd(i.state,Date.now())],{type:"application/json"}),le=document.createElement("a");le.href=URL.createObjectURL(F),le.download="guild-street-save.json",le.click(),URL.revokeObjectURL(le.href)},importSave(F){F.text().then(le=>{const z=pd(le,Date.now());if(!z){i.error="That file is not a Guild Street save.",x();return}i.state=z.state,i.heroId=null,i.recap=null,j(),x()})},devAction(F){q(F)}});function x(){const F=y();W(),cM(s,i.state,F.go,F.pickBuilding),PM(f,i.tab,F.go,i.state),uM(m,F),Yc(i.state),c.textContent=$c(i.state)+(i.scale===1?"":` · ×${i.scale}`),E.textContent=i.toast,b.replaceChildren();const le=C();le&&b.append(le),S.replaceChildren(),d.hidden=!i.dev,d.textContent=i.devOpen?"Close debug":"Debug",d.onclick=()=>{i.devOpen=!i.devOpen,x()};const z=i.recap!==null||i.state.onboard==="name";i.dev&&i.devOpen&&!z&&S.append(J()),i.drawn=i.state.rev}function C(){return i.state.onboard==="name"?K():i.recap?V(i.recap,i.capped):null}function K(){const F=R("div","modal-root"),le=R("div","modal");le.append(R("h2","","The sign is blank")),le.append(R("p","","You have a guild hall in Kesh, a lantern, and one goblin who stayed. What do you call the inn?"));const z=R("form"),$=R("input");$.name="inn",$.maxLength=28,$.required=!0,$.placeholder="The Last Lantern",$.autocomplete="off";const he=R("p","error",i.error);z.append(R("label","","Inn name"),$,he),z.append(Ie("Hang the sign","",()=>{}));const re=z.querySelector("button");return re&&(re.type="submit"),z.addEventListener("submit",me=>{me.preventDefault();const Te=Nx(i.state,$.value);i.error=Te.ok?"":Te.error??"",Te.ok&&j(),x()}),le.append(z),F.append(le),F}function V(F,le){const z=R("div","modal-root"),$=R("div","modal"),he=F.days===1?"1 day":`${F.days} days`;if($.append(R("h2","","While you were away")),$.append(R("p","muted",`${rM(F.ms)} away, ${he} on the street.${le?" The books stop at eight hours.":""}`)),F.gold>0){const me=F.tavern>0?` ${F.tavern} of it from the tavern.`:"";$.append(R("p","",`The guild took in ${F.gold} gold.${me}`))}const re=Object.entries(F.items).filter(([,me])=>(me??0)>0);if(re.length&&$.append(R("p","",re.map(([me,Te])=>`${Te} ${Je[me].name}`).join(", ")+".")),F.levels.length){const me=R("div","card level-card");me.append(R("h3","","Levels"));for(const Te of F.levels)me.append(R("p","",Te));$.append(me)}for(const me of F.homes)$.append(R("p","",me));for(const me of F.coped)$.append(R("p","",me));F.copedExtra&&$.append(R("p","dim",`And ${F.copedExtra} more flares they handled.`));for(const me of F.injuries)$.append(R("p","",me));for(const me of F.deaths)$.append(R("p","",me));for(const me of F.moments)$.append(R("p","",me));return!F.gold&&!F.levels.length&&!F.homes.length&&!F.coped.length&&!F.deaths.length&&$.append(R("p","","The lantern stayed lit. Nothing urgent reached the book.")),$.append(Ie("Back to the street","",()=>{i.recap=null,x()})),z.append($),z}function J(){const F=R("div","dev");F.append(R("strong","","Debug")),F.append(R("p","dim",T.postReport()));const le=R("div","actions");for(const $ of[1,10,60])le.append(Ie(`×${$}`,i.scale===$?"":"ghost small",()=>{i.scale=$,x()}));F.append(le),F.append(Ie("Skip to night","ghost small",()=>q("night"))),F.append(Ie("Noon","ghost small",()=>q("noon"))),F.append(Ie("End the day","ghost small",()=>q("dawn"))),F.append(Ie("Rain","ghost small",()=>q("rain"))),F.append(Ie("Snow","ghost small",()=>q("snow"))),F.append(Ie("Clear sky","ghost small",()=>q("clear"))),F.append(Ie("Trigger a flare","ghost small",()=>q("flare")));const z=R("div","actions");for(const $ of[1,4,8])z.append(Ie(`${$}h away`,"ghost small",()=>q(`away-${$}`)));return F.append(z),F.append(Ie("Add 40 gold","ghost small",()=>q("gold"))),F.append(Ie("Fill the larder","ghost small",()=>q("stock"))),F.append(Ie("Place the crown","ghost small",()=>q("crown"))),F.append(Ie("Dress the goblin","ghost small",()=>q("dress"))),F.append(Ie(To()==="2d"?"3D street":"2D street","ghost small",()=>{const $=To()==="2d"?"3d":"2d",he=new URLSearchParams(location.search);$==="2d"?he.set("r","2d"):he.delete("r");const re=he.toString();history.replaceState(null,"",re?`${location.pathname}?${re}`:location.pathname),T.destroy(),T=A($),T.resize(),x()})),F}function q(F){if(F==="night")Y(Eo(i.state,20));else if(F==="noon")Y(Eo(i.state,12));else if(F==="dawn")Y(Eo(i.state,5));else if(F==="rain"||F==="snow"||F==="clear")i.state.weather=F;else if(F==="flare")Qx(i.state)||(i.error="No party is out.");else if(F.startsWith("away-")){const le=Number(F.slice(5)),z=Jx(i.state,le);i.recap=z,i.capped=le>=8}else if(F==="gold")Kx(i.state,40);else if(F==="stock")Zx(i.state);else if(F==="crown")jx(i.state);else if(F==="dress"){const le=i.state.heroes.find(z=>z.status!=="dead");le&&(le.weapon="knife",le.armour="mail",i.state.rev++)}j(),x()}function Y(F){i.toast=F.levels[0]||F.homes[0]||F.deaths[0]||"",i.toast&&window.setTimeout(()=>{i.toast="",E.textContent=""},4200)}function j(){tM(localStorage,i.state,Date.now())}function W(){const F=window.innerWidth,le=window.innerHeight,z=F>=700&&F/le>=.78,$=z&&F/le<1.45&&Math.min(F,le)>=640;r.classList.toggle("wide",z),r.classList.toggle("fold",$&&z),T.resize()}let oe=performance.now(),ue=0;function Me(F){const le=Math.min(250,F-oe);if(oe=F,!document.hidden&&i.state.onboard!=="name"){const $=i.state.parties.some(re=>re.flare)?Math.min(i.scale,3):i.scale,he=Ar(i.state,le*$,{offline:!1});(he.levels.length||he.homes.length||he.deaths.length)&&Y(he),i.state.rev!==i.drawn&&x()}T.frame(i.state,F),Yc(i.state),c.textContent=$c(i.state)+(i.scale===1?"":` · ×${i.scale}`),requestAnimationFrame(Me)}document.addEventListener("visibilitychange",()=>{if(document.hidden){ue=Date.now(),j();return}const F=ue?Date.now()-ue:0;if(ue=0,oe=performance.now(),i.state.onboard!=="name"&&F>0){const le=Xc(F);if(le.ms>0){const z=Ar(i.state,le.ms,{offline:!0});le.celebrate&&(i.recap=z,i.capped=le.capped,x())}}j()}),window.addEventListener("resize",()=>{W()}),window.setInterval(j,5e3),window.addEventListener("guild-models",()=>{i.state.onboard!=="name"&&x()}),x(),requestAnimationFrame(Me)}const Kc=document.querySelector("#app");Kc&&LM(Kc);
