(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xa="170",ed=0,il=1,td=2,Rc=1,nd=2,wn=3,qn=0,Bt=1,Cn=2,Wn=0,Bi=1,po=2,rl=3,sl=4,id=5,ci=100,rd=101,sd=102,od=103,ad=104,ld=200,cd=201,ud=202,dd=203,mo=204,go=205,hd=206,fd=207,pd=208,md=209,gd=210,_d=211,vd=212,xd=213,Md=214,_o=0,vo=1,xo=2,Gi=3,Mo=4,So=5,yo=6,bo=7,Pc=0,Sd=1,yd=2,Xn=0,bd=1,Ed=2,wd=3,Ma=4,Td=5,Ad=6,Cd=7,Lc=300,Vi=301,Wi=302,Eo=303,wo=304,vs=306,To=1e3,Rn=1001,Ao=1002,Vt=1003,Rd=1004,Rr=1005,dn=1006,Cs=1007,di=1008,fn=1009,Ic=1010,Dc=1011,vr=1012,Sa=1013,fi=1014,hn=1015,Sr=1016,ya=1017,ba=1018,Xi=1020,Uc=35902,Nc=1021,Fc=1022,rn=1023,kc=1024,Oc=1025,zi=1026,$i=1027,Ea=1028,wa=1029,Bc=1030,Ta=1031,Aa=1033,os=33776,as=33777,ls=33778,cs=33779,Co=35840,Ro=35841,Po=35842,Lo=35843,Io=36196,Do=37492,Uo=37496,No=37808,Fo=37809,ko=37810,Oo=37811,Bo=37812,zo=37813,Ho=37814,Go=37815,Vo=37816,Wo=37817,Xo=37818,$o=37819,qo=37820,Yo=37821,us=36492,Ko=36494,jo=36495,zc=36283,Zo=36284,Jo=36285,Qo=36286,Pd=3200,Ld=3201,Hc=0,Id=1,Gn="",Rt="srgb",Ki="srgb-linear",xs="linear",tt="srgb",Si=7680,ol=519,Dd=512,Ud=513,Nd=514,Gc=515,Fd=516,kd=517,Od=518,Bd=519,al=35044,ea="300 es",Pn=2e3,ps=2001;class ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rs=Math.PI/180,ta=180/Math.PI;function yr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function zd(n,e){return(n%e+e)%e}function Ps(n,e,t){return(1-t)*n+t*e}function nr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Fe{constructor(e,t,i,r,s,a,o,l,c){Fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],m=i[5],g=i[8],v=r[0],p=r[3],h=r[6],w=r[1],E=r[4],S=r[7],L=r[2],T=r[5],A=r[8];return s[0]=a*v+o*w+l*L,s[3]=a*p+o*E+l*T,s[6]=a*h+o*S+l*A,s[1]=c*v+u*w+f*L,s[4]=c*p+u*E+f*T,s[7]=c*h+u*S+f*A,s[2]=d*v+m*w+g*L,s[5]=d*p+m*E+g*T,s[8]=d*h+m*S+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*s,m=c*s-a*l,g=t*f+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=f*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ls.makeScale(e,t)),this}rotate(e){return this.premultiply(Ls.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ls.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ls=new Fe;function Vc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ms(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hd(){const n=ms("canvas");return n.style.display="block",n}const ll={};function mr(n){n in ll||(ll[n]=!0,console.warn(n))}function Gd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Vd(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wd(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const qe={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===tt&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(n.r=Hi(n.r),n.g=Hi(n.g),n.b=Hi(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gn?xs:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ln(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const cl=[.64,.33,.3,.6,.15,.06],ul=[.2126,.7152,.0722],dl=[.3127,.329],hl=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[Ki]:{primaries:cl,whitePoint:dl,transfer:xs,toXYZ:hl,fromXYZ:fl,luminanceCoefficients:ul,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:cl,whitePoint:dl,transfer:tt,toXYZ:hl,fromXYZ:fl,luminanceCoefficients:ul,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}});let yi;class Xd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=ms("canvas")),yi.width=e.width,yi.height=e.height;const i=yi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ms("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ln(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ln(t[i]/255)*255):t[i]=Ln(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $d=0;class Wc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Is(r[a].image)):s.push(Is(r[a]))}else s=Is(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Is(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qd=0;class Lt extends ji{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,i=Rn,r=Rn,s=dn,a=di,o=rn,l=fn,c=Lt.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=yr(),this.name="",this.source=new Wc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Lc;Lt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,i=0,r=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],g=l[9],v=l[2],p=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,S=(m+1)/2,L=(h+1)/2,T=(u+d)/4,A=(f+v)/4,P=(g+p)/4;return E>S&&E>L?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=T/i,s=A/i):S>L?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=P/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=A/s,r=P/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(f-v)/w,this.z=(d-u)/w,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yd extends ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Lt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Wc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends Yd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xc extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kd extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class br{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[a+0],m=s[a+1],g=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==d||c!==m||u!==g){let p=1-o;const h=l*d+c*m+u*g+f*v,w=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){const L=Math.sqrt(E),T=Math.atan2(L,h*w);p=Math.sin(p*T)/L,o=Math.sin(o*T)/L}const S=o*w;if(l=l*p+d*S,c=c*p+m*S,u=u*p+g*S,f=f*p+v*S,p===1-o){const L=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=L,c*=L,u*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[a],d=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+u*f+l*m-c*d,e[t+1]=l*g+u*d+c*f-o*m,e[t+2]=c*g+u*m+o*d-l*f,e[t+3]=u*g-o*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(s/2),d=l(i/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"YZX":this._x=d*u*f+c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f-d*m*g;break;case"XZY":this._x=d*u*f-c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>f){const m=2*Math.sqrt(1+i-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-i-f);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,i=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ds.copy(this).projectOnVector(e),this.sub(Ds)}reflect(e){return this.sub(Ds.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ds=new k,pl=new br;class gi{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qt):Qt.fromBufferAttribute(s,a),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),Lr.subVectors(this.max,ir),bi.subVectors(e.a,ir),Ei.subVectors(e.b,ir),wi.subVectors(e.c,ir),Nn.subVectors(Ei,bi),Fn.subVectors(wi,Ei),ei.subVectors(bi,wi);let t=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-ei.z,ei.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,ei.z,0,-ei.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-ei.y,ei.x,0];return!Us(t,bi,Ei,wi,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Us(t,bi,Ei,wi,Lr))?!1:(Ir.crossVectors(Nn,Fn),t=[Ir.x,Ir.y,Ir.z],Us(t,bi,Ei,wi,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new k,new k,new k,new k,new k,new k,new k,new k],Qt=new k,Pr=new gi,bi=new k,Ei=new k,wi=new k,Nn=new k,Fn=new k,ei=new k,ir=new k,Lr=new k,Ir=new k,ti=new k;function Us(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ti.fromArray(n,s);const o=r.x*Math.abs(ti.x)+r.y*Math.abs(ti.y)+r.z*Math.abs(ti.z),l=e.dot(ti),c=t.dot(ti),u=i.dot(ti);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const jd=new gi,rr=new k,Ns=new k;class Zi{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):jd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);const t=rr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(rr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ns.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(Ns)),this.expandByPoint(rr.copy(e.center).sub(Ns))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new k,Fs=new k,Dr=new k,kn=new k,ks=new k,Ur=new k,Os=new k;class Ca{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Fs.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),kn.copy(this.origin).sub(Fs);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Dr),o=kn.dot(this.direction),l=-kn.dot(Dr),c=kn.lengthSq(),u=Math.abs(1-a*a);let f,d,m,g;if(u>0)if(f=a*l-o,d=a*o-l,g=s*u,f>=0)if(d>=-g)if(d<=g){const v=1/u;f*=v,d*=v,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Fs).addScaledVector(Dr,d),m}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);const i=Mn.dot(this.direction),r=Mn.dot(Mn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,i,r,s){ks.subVectors(t,e),Ur.subVectors(i,e),Os.crossVectors(ks,Ur);let a=this.direction.dot(Os),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,e);const l=o*this.direction.dot(Ur.crossVectors(kn,Ur));if(l<0)return null;const c=o*this.direction.dot(ks.cross(kn));if(c<0||l+c>a)return null;const u=-o*kn.dot(Os);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,i,r,s,a,o,l,c,u,f,d,m,g,v,p){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,f,d,m,g,v,p)}set(e,t,i,r,s,a,o,l,c,u,f,d,m,g,v,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ti.setFromMatrixColumn(e,0).length(),s=1/Ti.setFromMatrixColumn(e,1).length(),a=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=a*u,m=a*f,g=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,m=l*f,g=c*u,v=c*f;t[0]=d+v*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,m=l*f,g=c*u,v=c*f;t[0]=d-v*o,t[4]=-a*f,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,m=a*f,g=o*u,v=o*f;t[0]=l*u,t[4]=g*c-m,t[8]=d*c+v,t[1]=l*f,t[5]=v*c+d,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-d*f,t[8]=g*f+m,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*f+g,t[10]=d-v*f}else if(e.order==="XZY"){const d=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+v,t[5]=a*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=o*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zd,e,Jd)}lookAt(e,t,i){const r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),On.crossVectors(i,Ht),On.lengthSq()===0&&(Math.abs(i.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),On.crossVectors(i,Ht)),On.normalize(),Nr.crossVectors(Ht,On),r[0]=On.x,r[4]=Nr.x,r[8]=Ht.x,r[1]=On.y,r[5]=Nr.y,r[9]=Ht.y,r[2]=On.z,r[6]=Nr.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],m=i[13],g=i[2],v=i[6],p=i[10],h=i[14],w=i[3],E=i[7],S=i[11],L=i[15],T=r[0],A=r[4],P=r[8],y=r[12],M=r[1],R=r[5],X=r[9],B=r[13],q=r[2],Y=r[6],$=r[10],j=r[14],G=r[3],ae=r[7],D=r[11],ee=r[15];return s[0]=a*T+o*M+l*q+c*G,s[4]=a*A+o*R+l*Y+c*ae,s[8]=a*P+o*X+l*$+c*D,s[12]=a*y+o*B+l*j+c*ee,s[1]=u*T+f*M+d*q+m*G,s[5]=u*A+f*R+d*Y+m*ae,s[9]=u*P+f*X+d*$+m*D,s[13]=u*y+f*B+d*j+m*ee,s[2]=g*T+v*M+p*q+h*G,s[6]=g*A+v*R+p*Y+h*ae,s[10]=g*P+v*X+p*$+h*D,s[14]=g*y+v*B+p*j+h*ee,s[3]=w*T+E*M+S*q+L*G,s[7]=w*A+E*R+S*Y+L*ae,s[11]=w*P+E*X+S*$+L*D,s[15]=w*y+E*B+S*j+L*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],m=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+s*l*f-r*c*f-s*o*d+i*c*d+r*o*m-i*l*m)+v*(+t*l*m-t*c*d+s*a*d-r*a*m+r*c*u-s*l*u)+p*(+t*c*f-t*o*m-s*a*f+i*a*m+s*o*u-i*c*u)+h*(-r*o*u-t*l*f+t*o*d+r*a*f-i*a*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],m=e[11],g=e[12],v=e[13],p=e[14],h=e[15],w=f*p*c-v*d*c+v*l*m-o*p*m-f*l*h+o*d*h,E=g*d*c-u*p*c-g*l*m+a*p*m+u*l*h-a*d*h,S=u*v*c-g*f*c+g*o*m-a*v*m-u*o*h+a*f*h,L=g*f*l-u*v*l-g*o*d+a*v*d+u*o*p-a*f*p,T=t*w+i*E+r*S+s*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=w*A,e[1]=(v*d*s-f*p*s-v*r*m+i*p*m+f*r*h-i*d*h)*A,e[2]=(o*p*s-v*l*s+v*r*c-i*p*c-o*r*h+i*l*h)*A,e[3]=(f*l*s-o*d*s-f*r*c+i*d*c+o*r*m-i*l*m)*A,e[4]=E*A,e[5]=(u*p*s-g*d*s+g*r*m-t*p*m-u*r*h+t*d*h)*A,e[6]=(g*l*s-a*p*s-g*r*c+t*p*c+a*r*h-t*l*h)*A,e[7]=(a*d*s-u*l*s+u*r*c-t*d*c-a*r*m+t*l*m)*A,e[8]=S*A,e[9]=(g*f*s-u*v*s-g*i*m+t*v*m+u*i*h-t*f*h)*A,e[10]=(a*v*s-g*o*s+g*i*c-t*v*c-a*i*h+t*o*h)*A,e[11]=(u*o*s-a*f*s-u*i*c+t*f*c+a*i*m-t*o*m)*A,e[12]=L*A,e[13]=(u*v*r-g*f*r+g*i*d-t*v*d-u*i*p+t*f*p)*A,e[14]=(g*o*r-a*v*r-g*i*l+t*v*l+a*i*p-t*o*p)*A,e[15]=(a*f*r-u*o*r+u*i*l-t*f*l-a*i*d+t*o*d)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,d=s*c,m=s*u,g=s*f,v=a*u,p=a*f,h=o*f,w=l*c,E=l*u,S=l*f,L=i.x,T=i.y,A=i.z;return r[0]=(1-(v+h))*L,r[1]=(m+S)*L,r[2]=(g-E)*L,r[3]=0,r[4]=(m-S)*T,r[5]=(1-(d+h))*T,r[6]=(p+w)*T,r[7]=0,r[8]=(g+E)*A,r[9]=(p-w)*A,r[10]=(1-(d+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ti.set(r[0],r[1],r[2]).length();const a=Ti.set(r[4],r[5],r[6]).length(),o=Ti.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],en.copy(this);const c=1/s,u=1/a,f=1/o;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=u,en.elements[5]*=u,en.elements[6]*=u,en.elements[8]*=f,en.elements[9]*=f,en.elements[10]*=f,t.setFromRotationMatrix(en),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Pn){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let m,g;if(o===Pn)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ps)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Pn){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(a-s),d=(t+e)*c,m=(i+r)*u;let g,v;if(o===Pn)g=(a+s)*f,v=-2*f;else if(o===ps)g=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ti=new k,en=new it,Zd=new k(0,0,0),Jd=new k(1,1,1),On=new k,Nr=new k,Ht=new k,ml=new it,gl=new br;class pn{constructor(e=0,t=0,i=0,r=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ml,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gl.setFromEuler(this),this.setFromQuaternion(gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class Ra{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qd=0;const _l=new k,Ai=new br,Sn=new it,Fr=new k,sr=new k,eh=new k,th=new br,vl=new k(1,0,0),xl=new k(0,1,0),Ml=new k(0,0,1),Sl={type:"added"},nh={type:"removed"},Ci={type:"childadded",child:null},Bs={type:"childremoved",child:null};class vt extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new k,t=new pn,i=new br,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new Fe}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(vl,e)}rotateY(e){return this.rotateOnAxis(xl,e)}rotateZ(e){return this.rotateOnAxis(Ml,e)}translateOnAxis(e,t){return _l.copy(e).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vl,e)}translateY(e){return this.translateOnAxis(xl,e)}translateZ(e){return this.translateOnAxis(Ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fr.copy(e):Fr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(sr,Fr,this.up):Sn.lookAt(Fr,sr,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),Ai.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,eh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,th,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}vt.DEFAULT_UP=new k(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new k,yn=new k,zs=new k,bn=new k,Ri=new k,Pi=new k,yl=new k,Hs=new k,Gs=new k,Vs=new k,Ws=new nt,Xs=new nt,$s=new nt;class nn{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),tn.subVectors(e,t),r.cross(tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){tn.subVectors(r,t),yn.subVectors(i,t),zs.subVectors(e,t);const a=tn.dot(tn),o=tn.dot(yn),l=tn.dot(zs),c=yn.dot(yn),u=yn.dot(zs),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const d=1/f,m=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ws.setScalar(0),Xs.setScalar(0),$s.setScalar(0),Ws.fromBufferAttribute(e,t),Xs.fromBufferAttribute(e,i),$s.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ws,s.x),a.addScaledVector(Xs,s.y),a.addScaledVector($s,s.z),a}static isFrontFacing(e,t,i,r){return tn.subVectors(i,t),yn.subVectors(e,t),tn.cross(yn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),tn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return nn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return nn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return nn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return nn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return nn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ri.subVectors(r,i),Pi.subVectors(s,i),Hs.subVectors(e,i);const l=Ri.dot(Hs),c=Pi.dot(Hs);if(l<=0&&c<=0)return t.copy(i);Gs.subVectors(e,r);const u=Ri.dot(Gs),f=Pi.dot(Gs);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ri,a);Vs.subVectors(e,s);const m=Ri.dot(Vs),g=Pi.dot(Vs);if(g>=0&&m<=g)return t.copy(s);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Pi,o);const p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return yl.subVectors(s,r),o=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(yl,o);const h=1/(p+v+d);return a=v*h,o=d*h,t.copy(i).addScaledVector(Ri,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},kr={h:0,s:0,l:0};function qs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=qe.workingColorSpace){if(e=zd(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=qs(a,s,e+1/3),this.g=qs(a,s,e),this.b=qs(a,s,e-1/3)}return qe.toWorkingColorSpace(this,r),this}setStyle(e,t=Rt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){const i=$c[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ln(e.r),this.g=Ln(e.g),this.b=Ln(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return qe.fromWorkingColorSpace(Ct.copy(this),e),Math.round(kt(Ct.r*255,0,255))*65536+Math.round(kt(Ct.g*255,0,255))*256+Math.round(kt(Ct.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(Ct.copy(this),t);const i=Ct.r,r=Ct.g,s=Ct.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Rt){qe.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,r=Ct.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(kr);const i=Ps(Bn.h,kr.h,t),r=Ps(Bn.s,kr.s,t),s=Ps(Bn.l,kr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new ke;ke.NAMES=$c;let ih=0;class Ji extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=yr(),this.name="",this.blending=Bi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=go,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mo&&(i.blendSrc=this.blendSrc),this.blendDst!==go&&(i.blendDst=this.blendDst),this.blendEquation!==ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ms extends Ji{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new k,Or=new Ze;class bt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=al,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=nr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==al&&(e.usage=this.usage),e}}class qc extends bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Yc extends bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class hi extends bt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let rh=0;const $t=new it,Ys=new vt,Li=new k,Gt=new gi,or=new gi,yt=new k;class an extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rh++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vc(e)?Yc:qc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,i){return $t.makeTranslation(e,t,i),this.applyMatrix4($t),this}scale(e,t,i){return $t.makeScale(e,t,i),this.applyMatrix4($t),this}lookAt(e){return Ys.lookAt(e),Ys.updateMatrix(),this.applyMatrix4(Ys.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new hi(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];or.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Gt.min,or.min),Gt.expandByPoint(yt),yt.addVectors(Gt.max,or.max),Gt.expandByPoint(yt)):(Gt.expandByPoint(or.min),Gt.expandByPoint(or.max))}Gt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(yt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yt.fromBufferAttribute(o,c),l&&(Li.fromBufferAttribute(e,c),yt.add(Li)),r=Math.max(r,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new k,l[P]=new k;const c=new k,u=new k,f=new k,d=new Ze,m=new Ze,g=new Ze,v=new k,p=new k;function h(P,y,M){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,M),d.fromBufferAttribute(s,P),m.fromBufferAttribute(s,y),g.fromBufferAttribute(s,M),u.sub(c),f.sub(c),m.sub(d),g.sub(d);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(R),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(R),o[P].add(v),o[y].add(v),o[M].add(v),l[P].add(p),l[y].add(p),l[M].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,y=w.length;P<y;++P){const M=w[P],R=M.start,X=M.count;for(let B=R,q=R+X;B<q;B+=3)h(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const E=new k,S=new k,L=new k,T=new k;function A(P){L.fromBufferAttribute(r,P),T.copy(L);const y=o[P];E.copy(y),E.sub(L.multiplyScalar(L.dot(y))).normalize(),S.crossVectors(T,y);const R=S.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,R)}for(let P=0,y=w.length;P<y;++P){const M=w[P],R=M.start,X=M.count;for(let B=R,q=R+X;B<q;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new k,s=new k,a=new k,o=new k,l=new k,c=new k,u=new k,f=new k;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let h=0;h<u;h++)d[g++]=c[m++]}return new bt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const d=c[u],m=e(d,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new it,ni=new Ca,Br=new Zi,El=new k,zr=new k,Hr=new k,Gr=new k,Ks=new k,Vr=new k,wl=new k,Wr=new k;class Et extends vt{constructor(e=new an,t=new Ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Vr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],f=s[l];u!==0&&(Ks.fromBufferAttribute(f,e),a?Vr.addScaledVector(Ks,u):Vr.addScaledVector(Ks.sub(t),u))}t.add(Vr)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(s),ni.copy(e.ray).recast(e.near),!(Br.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Br,El)===null||ni.origin.distanceToSquared(El)>(e.far-e.near)**2))&&(bl.copy(s).invert(),ni.copy(e.ray).applyMatrix4(bl),!(i.boundingBox!==null&&ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],h=a[p.materialIndex],w=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,L=E;S<L;S+=3){const T=o.getX(S),A=o.getX(S+1),P=o.getX(S+2);r=Xr(this,h,e,i,c,u,f,T,A,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const w=o.getX(p),E=o.getX(p+1),S=o.getX(p+2);r=Xr(this,a,e,i,c,u,f,w,E,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],h=a[p.materialIndex],w=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,L=E;S<L;S+=3){const T=S,A=S+1,P=S+2;r=Xr(this,h,e,i,c,u,f,T,A,P),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const w=p,E=p+1,S=p+2;r=Xr(this,a,e,i,c,u,f,w,E,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function sh(n,e,t,i,r,s,a,o){let l;if(e.side===Bt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===qn,o),l===null)return null;Wr.copy(o),Wr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Wr);return c<t.near||c>t.far?null:{distance:c,point:Wr.clone(),object:n}}function Xr(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,zr),n.getVertexPosition(l,Hr),n.getVertexPosition(c,Gr);const u=sh(n,e,t,i,zr,Hr,Gr,wl);if(u){const f=new k;nn.getBarycoord(wl,zr,Hr,Gr,f),r&&(u.uv=nn.getInterpolatedAttribute(r,o,l,c,f,new Ze)),s&&(u.uv1=nn.getInterpolatedAttribute(s,o,l,c,f,new Ze)),a&&(u.normal=nn.getInterpolatedAttribute(a,o,l,c,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new k,materialIndex:0};nn.getNormal(zr,Hr,Gr,d.normal),u.face=d,u.barycoord=f}return u}class jn extends an{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let d=0,m=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new hi(c,3)),this.setAttribute("normal",new hi(u,3)),this.setAttribute("uv",new hi(f,2));function g(v,p,h,w,E,S,L,T,A,P,y){const M=S/A,R=L/P,X=S/2,B=L/2,q=T/2,Y=A+1,$=P+1;let j=0,G=0;const ae=new k;for(let D=0;D<$;D++){const ee=D*R-B;for(let fe=0;fe<Y;fe++){const ve=fe*M-X;ae[v]=ve*w,ae[p]=ee*E,ae[h]=q,c.push(ae.x,ae.y,ae.z),ae[v]=0,ae[p]=0,ae[h]=T>0?1:-1,u.push(ae.x,ae.y,ae.z),f.push(fe/A),f.push(1-D/P),j+=1}}for(let D=0;D<P;D++)for(let ee=0;ee<A;ee++){const fe=d+ee+Y*D,ve=d+ee+Y*(D+1),W=d+(ee+1)+Y*(D+1),te=d+(ee+1)+Y*D;l.push(fe,ve,te),l.push(ve,W,te),G+=6}o.addGroup(m,G,y),m+=G,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function It(n){const e={};for(let t=0;t<n.length;t++){const i=qi(n[t]);for(const r in i)e[r]=i[r]}return e}function oh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const ah={clone:qi,merge:It};var lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ch=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends Ji{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lh,this.fragmentShader=ch,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=oh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class jc extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zn=new k,Tl=new Ze,Al=new Ze;class Ot extends jc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,Tl,Al),t.subVectors(Al,Tl)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ii=-90,Di=1;class uh extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ot(Ii,Di,e,t);r.layers=this.layers,this.add(r);const s=new Ot(Ii,Di,e,t);s.layers=this.layers,this.add(s);const a=new Ot(Ii,Di,e,t);a.layers=this.layers,this.add(a);const o=new Ot(Ii,Di,e,t);o.layers=this.layers,this.add(o);const l=new Ot(Ii,Di,e,t);l.layers=this.layers,this.add(l);const c=new Ot(Ii,Di,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Zc extends Lt{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Vi,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dh extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Zc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jn(5,5,5),s=new In({name:"CubemapFromEquirect",uniforms:qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:Wn});s.uniforms.tEquirect.value=t;const a=new Et(r,s),o=t.minFilter;return t.minFilter===di&&(t.minFilter=dn),new uh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const js=new k,hh=new k,fh=new Fe;class Hn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=js.subVectors(i,t).cross(hh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(js),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||fh.getNormalMatrix(e),r=this.coplanarPoint(js).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new Zi,$r=new k;class Pa{constructor(e=new Hn,t=new Hn,i=new Hn,r=new Hn,s=new Hn,a=new Hn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pn){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],v=r[10],p=r[11],h=r[12],w=r[13],E=r[14],S=r[15];if(i[0].setComponents(l-s,d-c,p-m,S-h).normalize(),i[1].setComponents(l+s,d+c,p+m,S+h).normalize(),i[2].setComponents(l+a,d+u,p+g,S+w).normalize(),i[3].setComponents(l-a,d-u,p-g,S-w).normalize(),i[4].setComponents(l-o,d-f,p-v,S-E).normalize(),t===Pn)i[5].setComponents(l+o,d+f,p+v,S+E).normalize();else if(t===ps)i[5].setComponents(o,f,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if($r.x=r.normal.x>0?e.max.x:e.min.x,$r.y=r.normal.y>0?e.max.y:e.min.y,$r.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jc(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ph(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const v=f[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class _i extends an{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,d=t/l,m=[],g=[],v=[],p=[];for(let h=0;h<u;h++){const w=h*d-a;for(let E=0;E<c;E++){const S=E*f-s;g.push(S,-w,0),v.push(0,0,1),p.push(E/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<o;w++){const E=w+c*h,S=w+c*(h+1),L=w+1+c*(h+1),T=w+1+c*h;m.push(E,S,T),m.push(S,L,T)}this.setIndex(m),this.setAttribute("position",new hi(g,3)),this.setAttribute("normal",new hi(v,3)),this.setAttribute("uv",new hi(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.width,e.height,e.widthSegments,e.heightSegments)}}var mh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gh=`#ifdef USE_ALPHAHASH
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
#endif`,_h=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sh=`#ifdef USE_AOMAP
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
#endif`,yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bh=`#ifdef USE_BATCHING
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
#endif`,Eh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Th=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ah=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ch=`#ifdef USE_IRIDESCENCE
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
#endif`,Rh=`#ifdef USE_BUMPMAP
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
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Oh=`#define PI 3.141592653589793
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
} // validated`,Bh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zh=`vec3 transformedNormal = objectNormal;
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
#endif`,Hh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xh="gl_FragColor = linearToOutputTexel( gl_FragColor );",$h=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kh=`#ifdef USE_ENVMAP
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
#endif`,jh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zh=`#ifdef USE_ENVMAP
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
#endif`,Jh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,af=`uniform bool receiveShadow;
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
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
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
#endif`,pf=`struct PhysicalMaterial {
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
}`,mf=`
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ef=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wf=`#if defined( USE_POINTS_UV )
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
#endif`,Tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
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
#endif`,If=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Of=`#ifdef USE_NORMALMAP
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
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
}`,bp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Dp=`#define MATCAP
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
}`,Up=`#define MATCAP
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
}`,Np=`#define NORMAL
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
}`,Fp=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,Op=`#define PHONG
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
}`,Bp=`#define STANDARD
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
}`,zp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,$p=`uniform vec3 color;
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
}`,qp=`uniform float rotation;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:mh,alphahash_pars_fragment:gh,alphamap_fragment:_h,alphamap_pars_fragment:vh,alphatest_fragment:xh,alphatest_pars_fragment:Mh,aomap_fragment:Sh,aomap_pars_fragment:yh,batching_pars_vertex:bh,batching_vertex:Eh,begin_vertex:wh,beginnormal_vertex:Th,bsdfs:Ah,iridescence_fragment:Ch,bumpmap_pars_fragment:Rh,clipping_planes_fragment:Ph,clipping_planes_pars_fragment:Lh,clipping_planes_pars_vertex:Ih,clipping_planes_vertex:Dh,color_fragment:Uh,color_pars_fragment:Nh,color_pars_vertex:Fh,color_vertex:kh,common:Oh,cube_uv_reflection_fragment:Bh,defaultnormal_vertex:zh,displacementmap_pars_vertex:Hh,displacementmap_vertex:Gh,emissivemap_fragment:Vh,emissivemap_pars_fragment:Wh,colorspace_fragment:Xh,colorspace_pars_fragment:$h,envmap_fragment:qh,envmap_common_pars_fragment:Yh,envmap_pars_fragment:Kh,envmap_pars_vertex:jh,envmap_physical_pars_fragment:lf,envmap_vertex:Zh,fog_vertex:Jh,fog_pars_vertex:Qh,fog_fragment:ef,fog_pars_fragment:tf,gradientmap_pars_fragment:nf,lightmap_pars_fragment:rf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:of,lights_pars_begin:af,lights_toon_fragment:cf,lights_toon_pars_fragment:uf,lights_phong_fragment:df,lights_phong_pars_fragment:hf,lights_physical_fragment:ff,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:_f,logdepthbuf_fragment:vf,logdepthbuf_pars_fragment:xf,logdepthbuf_pars_vertex:Mf,logdepthbuf_vertex:Sf,map_fragment:yf,map_pars_fragment:bf,map_particle_fragment:Ef,map_particle_pars_fragment:wf,metalnessmap_fragment:Tf,metalnessmap_pars_fragment:Af,morphinstance_vertex:Cf,morphcolor_vertex:Rf,morphnormal_vertex:Pf,morphtarget_pars_vertex:Lf,morphtarget_vertex:If,normal_fragment_begin:Df,normal_fragment_maps:Uf,normal_pars_fragment:Nf,normal_pars_vertex:Ff,normal_vertex:kf,normalmap_pars_fragment:Of,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:zf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Gf,opaque_fragment:Vf,packing:Wf,premultiplied_alpha_fragment:Xf,project_vertex:$f,dithering_fragment:qf,dithering_pars_fragment:Yf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:jf,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Jf,shadowmap_vertex:Qf,shadowmask_pars_fragment:ep,skinbase_vertex:tp,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:rp,specularmap_fragment:sp,specularmap_pars_fragment:op,tonemapping_fragment:ap,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:up,uv_pars_fragment:dp,uv_pars_vertex:hp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:_p,backgroundCube_frag:vp,cube_vert:xp,cube_frag:Mp,depth_vert:Sp,depth_frag:yp,distanceRGBA_vert:bp,distanceRGBA_frag:Ep,equirect_vert:wp,equirect_frag:Tp,linedashed_vert:Ap,linedashed_frag:Cp,meshbasic_vert:Rp,meshbasic_frag:Pp,meshlambert_vert:Lp,meshlambert_frag:Ip,meshmatcap_vert:Dp,meshmatcap_frag:Up,meshnormal_vert:Np,meshnormal_frag:Fp,meshphong_vert:kp,meshphong_frag:Op,meshphysical_vert:Bp,meshphysical_frag:zp,meshtoon_vert:Hp,meshtoon_frag:Gp,points_vert:Vp,points_frag:Wp,shadow_vert:Xp,shadow_frag:$p,sprite_vert:qp,sprite_frag:Yp},le={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},un={basic:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ke(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:It([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:It([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:It([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new ke(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:It([le.points,le.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:It([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:It([le.common,le.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:It([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:It([le.sprite,le.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:It([le.common,le.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:It([le.lights,le.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};un.physical={uniforms:It([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const qr={r:0,b:0,g:0},ri=new pn,Kp=new it;function jp(n,e,t,i,r,s,a){const o=new ke(0);let l=s===!0?0:1,c,u,f=null,d=0,m=null;function g(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?t:e).get(E)),E}function v(w){let E=!1;const S=g(w);S===null?h(o,l):S&&S.isColor&&(h(S,1),E=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,E){const S=g(E);S&&(S.isCubeTexture||S.mapping===vs)?(u===void 0&&(u=new Et(new jn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:qi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ri.copy(E.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(ri)),u.material.toneMapped=qe.getTransfer(S.colorSpace)!==tt,(f!==S||d!==S.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=S,d=S.version,m=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Et(new _i(2,2),new In({name:"BackgroundMaterial",uniforms:qi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=qe.getTransfer(S.colorSpace)!==tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,m=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,E){w.getRGB(qr,Kc(n)),i.buffers.color.setClear(qr.r,qr.g,qr.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),l=E,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(o,l)},render:v,addToRenderList:p}}function Zp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(M,R,X,B,q){let Y=!1;const $=f(B,X,R);s!==$&&(s=$,c(s.object)),Y=m(M,B,X,q),Y&&g(M,B,X,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,S(M,R,X,B),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,R,X){const B=X.wireframe===!0;let q=i[M.id];q===void 0&&(q={},i[M.id]=q);let Y=q[R.id];Y===void 0&&(Y={},q[R.id]=Y);let $=Y[B];return $===void 0&&($=d(l()),Y[B]=$),$}function d(M){const R=[],X=[],B=[];for(let q=0;q<t;q++)R[q]=0,X[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:X,attributeDivisors:B,object:M,attributes:{},index:null}}function m(M,R,X,B){const q=s.attributes,Y=R.attributes;let $=0;const j=X.getAttributes();for(const G in j)if(j[G].location>=0){const D=q[G];let ee=Y[G];if(ee===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ee=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ee=M.instanceColor)),D===void 0||D.attribute!==ee||ee&&D.data!==ee.data)return!0;$++}return s.attributesNum!==$||s.index!==B}function g(M,R,X,B){const q={},Y=R.attributes;let $=0;const j=X.getAttributes();for(const G in j)if(j[G].location>=0){let D=Y[G];D===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(D=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(D=M.instanceColor));const ee={};ee.attribute=D,D&&D.data&&(ee.data=D.data),q[G]=ee,$++}s.attributes=q,s.attributesNum=$,s.index=B}function v(){const M=s.newAttributes;for(let R=0,X=M.length;R<X;R++)M[R]=0}function p(M){h(M,0)}function h(M,R){const X=s.newAttributes,B=s.enabledAttributes,q=s.attributeDivisors;X[M]=1,B[M]===0&&(n.enableVertexAttribArray(M),B[M]=1),q[M]!==R&&(n.vertexAttribDivisor(M,R),q[M]=R)}function w(){const M=s.newAttributes,R=s.enabledAttributes;for(let X=0,B=R.length;X<B;X++)R[X]!==M[X]&&(n.disableVertexAttribArray(X),R[X]=0)}function E(M,R,X,B,q,Y,$){$===!0?n.vertexAttribIPointer(M,R,X,q,Y):n.vertexAttribPointer(M,R,X,B,q,Y)}function S(M,R,X,B){v();const q=B.attributes,Y=X.getAttributes(),$=R.defaultAttributeValues;for(const j in Y){const G=Y[j];if(G.location>=0){let ae=q[j];if(ae===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ae!==void 0){const D=ae.normalized,ee=ae.itemSize,fe=e.get(ae);if(fe===void 0)continue;const ve=fe.buffer,W=fe.type,te=fe.bytesPerElement,re=W===n.INT||W===n.UNSIGNED_INT||ae.gpuType===Sa;if(ae.isInterleavedBufferAttribute){const se=ae.data,Ce=se.stride,De=ae.offset;if(se.isInstancedInterleavedBuffer){for(let ze=0;ze<G.locationSize;ze++)h(G.location+ze,se.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ze=0;ze<G.locationSize;ze++)p(G.location+ze);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let ze=0;ze<G.locationSize;ze++)E(G.location+ze,ee/G.locationSize,W,D,Ce*te,(De+ee/G.locationSize*ze)*te,re)}else{if(ae.isInstancedBufferAttribute){for(let se=0;se<G.locationSize;se++)h(G.location+se,ae.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let se=0;se<G.locationSize;se++)p(G.location+se);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let se=0;se<G.locationSize;se++)E(G.location+se,ee/G.locationSize,W,D,ee*te,ee/G.locationSize*se*te,re)}}else if($!==void 0){const D=$[j];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(G.location,D);break;case 3:n.vertexAttrib3fv(G.location,D);break;case 4:n.vertexAttrib4fv(G.location,D);break;default:n.vertexAttrib1fv(G.location,D)}}}}w()}function L(){P();for(const M in i){const R=i[M];for(const X in R){const B=R[X];for(const q in B)u(B[q].object),delete B[q];delete R[X]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const X in R){const B=R[X];for(const q in B)u(B[q].object),delete B[q];delete R[X]}delete i[M.id]}function A(M){for(const R in i){const X=i[R];if(X[M.id]===void 0)continue;const B=X[M.id];for(const q in B)u(B[q].object),delete B[q];delete X[M.id]}}function P(){y(),a=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function Jp(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function l(c,u,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qp(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==rn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==fn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hn&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:S,vertexTextures:L,maxSamples:T}}function em(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Hn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||r;return r=d,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const w=s?0:i,E=w*4;let S=h.clippingState||null;l.value=S,S=u(g,d,E,m);for(let L=0;L!==E;++L)S[L]=t[L];h.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,m,g){const v=f!==null?f.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const h=m+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<h)&&(p=new Float32Array(h));for(let E=0,S=m;E!==v;++E,S+=4)a.copy(f[E]).applyMatrix4(w,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function tm(n){let e=new WeakMap;function t(a,o){return o===Eo?a.mapping=Vi:o===wo&&(a.mapping=Wi),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Eo||o===wo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new dh(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class La extends jc{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ki=4,Cl=[.125,.215,.35,.446,.526,.582],ui=20,Zs=new La,Rl=new ke;let Js=null,Qs=0,eo=0,to=!1;const li=(1+Math.sqrt(5))/2,Ui=1/li,Pl=[new k(-li,Ui,0),new k(li,Ui,0),new k(-Ui,0,li),new k(Ui,0,li),new k(0,li,-Ui),new k(0,li,Ui),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Ll{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Js=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Js,Qs,eo),this._renderer.xr.enabled=to,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Js=this._renderer.getRenderTarget(),Qs=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Sr,format:rn,colorSpace:Ki,depthBuffer:!1},r=Il(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Il(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nm(s)),this._blurMaterial=im(s,e,t)}return r}_compileMaterial(e){const t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,Zs)}_sceneToCubeUV(e,t,i,r){const o=new Ot(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Rl),u.toneMapping=Xn,u.autoClear=!1;const m=new Ms({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),g=new Et(new jn,m);let v=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(Rl),v=!0);for(let h=0;h<6;h++){const w=h%3;w===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):w===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const E=this._cubeSize;Yr(r,w*E,h>2?E:0,E,E),u.setRenderTarget(r),v&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Vi||e.mapping===Wi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Yr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Zs)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Pl[(r-s-1)%Pl.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Et(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*ui-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):ui;p>ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ui}`);const h=[];let w=0;for(let A=0;A<ui;++A){const P=A/v,y=Math.exp(-P*P/2);h.push(y),A===0?w+=y:A<p&&(w+=2*y)}for(let A=0;A<h.length;A++)h[A]=h[A]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;const S=this._sizeLods[r],L=3*S*(r>E-ki?r-E+ki:0),T=4*(this._cubeSize-S);Yr(t,L,T,3*S,2*S),l.setRenderTarget(t),l.render(f,Zs)}}function nm(n){const e=[],t=[],i=[];let r=n;const s=n-ki+1+Cl.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-ki?l=Cl[a-n+ki-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,v=3,p=2,h=1,w=new Float32Array(v*g*m),E=new Float32Array(p*g*m),S=new Float32Array(h*g*m);for(let T=0;T<m;T++){const A=T%3*2/3-1,P=T>2?0:-1,y=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];w.set(y,v*g*T),E.set(d,p*g*T);const M=[T,T,T,T,T,T];S.set(M,h*g*T)}const L=new an;L.setAttribute("position",new bt(w,v)),L.setAttribute("uv",new bt(E,p)),L.setAttribute("faceIndex",new bt(S,h)),e.push(L),r>ki&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Il(n,e,t){const i=new Yn(n,e,t);return i.texture.mapping=vs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function im(n,e,t){const i=new Float32Array(ui),r=new k(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Dl(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Ul(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Ia(){return`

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
	`}function rm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Eo||l===wo,u=l===Vi||l===Wi;if(c||u){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ll(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Ll(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function sm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&mr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function om(n,e,t,i){const r={},s=new WeakMap;function a(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let p=0,h=v.length;p<h;p++)e.remove(v[p])}d.removeEventListener("dispose",a),delete r[d.id];const m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const v=m[g];for(let p=0,h=v.length;p<h;p++)e.update(v[p],n.ARRAY_BUFFER)}}function c(f){const d=[],m=f.index,g=f.attributes.position;let v=0;if(m!==null){const w=m.array;v=m.version;for(let E=0,S=w.length;E<S;E+=3){const L=w[E+0],T=w[E+1],A=w[E+2];d.push(L,T,T,A,A,L)}}else if(g!==void 0){const w=g.array;v=g.version;for(let E=0,S=w.length/3-1;E<S;E+=3){const L=E+0,T=E+1,A=E+2;d.push(L,T,T,A,A,L)}}else return;const p=new(Vc(d)?Yc:qc)(d,1);p.version=v;const h=s.get(f);h&&e.remove(h),s.set(f,p)}function u(f){const d=s.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function am(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){n.drawElements(i,m,s,d*a),t.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*a,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,i,1)}function f(d,m,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)c(d[h]/a,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,v,0,g);let h=0;for(let w=0;w<g;w++)h+=m[w]*v[w];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function lm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cm(n,e,t){const i=new WeakMap,r=new nt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let M=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var m=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),p===!0&&(S=3);let L=o.attributes.position.count*S,T=1;L>e.maxTextureSize&&(T=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const A=new Float32Array(L*T*4*f),P=new Xc(A,L,T,f);P.type=hn,P.needsUpdate=!0;const y=S*4;for(let R=0;R<f;R++){const X=h[R],B=w[R],q=E[R],Y=L*T*4*R;for(let $=0;$<X.count;$++){const j=$*y;g===!0&&(r.fromBufferAttribute(X,$),A[Y+j+0]=r.x,A[Y+j+1]=r.y,A[Y+j+2]=r.z,A[Y+j+3]=0),v===!0&&(r.fromBufferAttribute(B,$),A[Y+j+4]=r.x,A[Y+j+5]=r.y,A[Y+j+6]=r.z,A[Y+j+7]=0),p===!0&&(r.fromBufferAttribute(q,$),A[Y+j+8]=r.x,A[Y+j+9]=r.y,A[Y+j+10]=r.z,A[Y+j+11]=q.itemSize===4?r.w:1)}}d={count:f,texture:P,size:new Ze(L,T)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function um(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class Qc extends Lt{constructor(e,t,i,r,s,a,o,l,c,u=zi){if(u!==zi&&u!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===zi&&(i=fi),i===void 0&&u===$i&&(i=Xi),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const eu=new Lt,Nl=new Qc(1,1),tu=new Xc,nu=new Kd,iu=new Zc,Fl=[],kl=[],Ol=new Float32Array(16),Bl=new Float32Array(9),zl=new Float32Array(4);function Qi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Fl[r];if(s===void 0&&(s=new Float32Array(r),Fl[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function St(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ss(n,e){let t=kl[e];t===void 0&&(t=new Int32Array(e),kl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),St(t,e)}}function fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),St(t,e)}}function pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),St(t,e)}}function mm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;zl.set(i),n.uniformMatrix2fv(this.addr,!1,zl),St(t,i)}}function gm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Bl.set(i),n.uniformMatrix3fv(this.addr,!1,Bl),St(t,i)}}function _m(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(Mt(t,i))return;Ol.set(i),n.uniformMatrix4fv(this.addr,!1,Ol),St(t,i)}}function vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),St(t,e)}}function Mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),St(t,e)}}function Sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),St(t,e)}}function ym(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),St(t,e)}}function Em(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),St(t,e)}}function wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),St(t,e)}}function Tm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Nl.compareFunction=Gc,s=Nl):s=eu,t.setTexture2D(e||s,r)}function Am(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||nu,r)}function Cm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||iu,r)}function Rm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||tu,r)}function Pm(n){switch(n){case 5126:return dm;case 35664:return hm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return _m;case 5124:case 35670:return vm;case 35667:case 35671:return xm;case 35668:case 35672:return Mm;case 35669:case 35673:return Sm;case 5125:return ym;case 36294:return bm;case 36295:return Em;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Rm}}function Lm(n,e){n.uniform1fv(this.addr,e)}function Im(n,e){const t=Qi(e,this.size,2);n.uniform2fv(this.addr,t)}function Dm(n,e){const t=Qi(e,this.size,3);n.uniform3fv(this.addr,t)}function Um(n,e){const t=Qi(e,this.size,4);n.uniform4fv(this.addr,t)}function Nm(n,e){const t=Qi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Fm(n,e){const t=Qi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function km(n,e){const t=Qi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Om(n,e){n.uniform1iv(this.addr,e)}function Bm(n,e){n.uniform2iv(this.addr,e)}function zm(n,e){n.uniform3iv(this.addr,e)}function Hm(n,e){n.uniform4iv(this.addr,e)}function Gm(n,e){n.uniform1uiv(this.addr,e)}function Vm(n,e){n.uniform2uiv(this.addr,e)}function Wm(n,e){n.uniform3uiv(this.addr,e)}function Xm(n,e){n.uniform4uiv(this.addr,e)}function $m(n,e,t){const i=this.cache,r=e.length,s=Ss(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||eu,s[a])}function qm(n,e,t){const i=this.cache,r=e.length,s=Ss(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||nu,s[a])}function Ym(n,e,t){const i=this.cache,r=e.length,s=Ss(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||iu,s[a])}function Km(n,e,t){const i=this.cache,r=e.length,s=Ss(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||tu,s[a])}function jm(n){switch(n){case 5126:return Lm;case 35664:return Im;case 35665:return Dm;case 35666:return Um;case 35674:return Nm;case 35675:return Fm;case 35676:return km;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Vm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Km}}class Zm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pm(t.type)}}class Jm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jm(t.type)}}class Qm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const no=/(\w+)(\])?(\[|\.)?/g;function Hl(n,e){n.seq.push(e),n.map[e.id]=e}function eg(n,e,t){const i=n.name,r=i.length;for(no.lastIndex=0;;){const s=no.exec(i),a=no.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Hl(t,c===void 0?new Zm(o,n,e):new Jm(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Qm(o),Hl(t,f)),t=f}}}class ds{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);eg(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Gl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const tg=37297;let ng=0;function ig(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Vl=new Fe;function rg(n){qe._getMatrix(Vl,qe.workingColorSpace,n);const e=`mat3( ${Vl.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(n)){case xs:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ig(n.getShaderSource(e),a)}else return r}function sg(n,e){const t=rg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function og(n,e){let t;switch(e){case bd:t="Linear";break;case Ed:t="Reinhard";break;case wd:t="Cineon";break;case Ma:t="ACESFilmic";break;case Ad:t="AgX";break;case Cd:t="Neutral";break;case Td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kr=new k;function ag(){qe.getLuminanceCoefficients(Kr);const n=Kr.x.toFixed(4),e=Kr.y.toFixed(4),t=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function cg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ug(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function gr(n){return n!==""}function Xl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $l(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function na(n){return n.replace(dg,fg)}const hg=new Map;function fg(n,e){let t=Be[e];if(t===void 0){const i=hg.get(e);if(i!==void 0)t=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return na(t)}const pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ql(n){return n.replace(pg,mg)}function mg(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function gg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===nd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function _g(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vi:case Wi:e="ENVMAP_TYPE_CUBE";break;case vs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Wi:e="ENVMAP_MODE_REFRACTION";break}return e}function xg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pc:e="ENVMAP_BLENDING_MULTIPLY";break;case Sd:e="ENVMAP_BLENDING_MIX";break;case yd:e="ENVMAP_BLENDING_ADD";break}return e}function Mg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Sg(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=gg(t),c=_g(t),u=vg(t),f=xg(t),d=Mg(t),m=lg(t),g=cg(s),v=r.createProgram();let p,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),h.length>0&&(h+=`
`)):(p=[Yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),h=[Yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?Be.tonemapping_pars_fragment:"",t.toneMapping!==Xn?og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,sg("linearToOutputTexel",t.outputColorSpace),ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),a=na(a),a=Xl(a,t),a=$l(a,t),o=na(o),o=Xl(o,t),o=$l(o,t),a=ql(a),o=ql(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===ea?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ea?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=w+p+a,S=w+h+o,L=Gl(r,r.VERTEX_SHADER,E),T=Gl(r,r.FRAGMENT_SHADER,S);r.attachShader(v,L),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(R){if(n.debug.checkShaderErrors){const X=r.getProgramInfoLog(v).trim(),B=r.getShaderInfoLog(L).trim(),q=r.getShaderInfoLog(T).trim();let Y=!0,$=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,L,T);else{const j=Wl(r,L,"vertex"),G=Wl(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+j+`
`+G)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(B===""||q==="")&&($=!1);$&&(R.diagnostics={runnable:Y,programLog:X,vertexShader:{log:B,prefix:p},fragmentShader:{log:q,prefix:h}})}r.deleteShader(L),r.deleteShader(T),P=new ds(r,v),y=ug(r,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,tg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ng++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=T,this}let yg=0;class bg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Eg(e),t.set(e,i)),i}}class Eg{constructor(e){this.id=yg++,this.code=e,this.usedTimes=0}}function wg(n,e,t,i,r,s,a){const o=new Ra,l=new bg,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,R,X,B){const q=X.fog,Y=B.geometry,$=y.isMeshStandardMaterial?X.environment:null,j=(y.isMeshStandardMaterial?t:e).get(y.envMap||$),G=j&&j.mapping===vs?j.image.height:null,ae=g[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const D=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ee=D!==void 0?D.length:0;let fe=0;Y.morphAttributes.position!==void 0&&(fe=1),Y.morphAttributes.normal!==void 0&&(fe=2),Y.morphAttributes.color!==void 0&&(fe=3);let ve,W,te,re;if(ae){const et=un[ae];ve=et.vertexShader,W=et.fragmentShader}else ve=y.vertexShader,W=y.fragmentShader,l.update(y),te=l.getVertexShaderID(y),re=l.getFragmentShaderID(y);const se=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),De=B.isInstancedMesh===!0,ze=B.isBatchedMesh===!0,dt=!!y.map,Xe=!!y.matcap,pt=!!j,F=!!y.aoMap,Wt=!!y.lightMap,Ge=!!y.bumpMap,Ve=!!y.normalMap,Te=!!y.displacementMap,lt=!!y.emissiveMap,Ee=!!y.metalnessMap,b=!!y.roughnessMap,_=y.anisotropy>0,O=y.clearcoat>0,Z=y.dispersion>0,Q=y.iridescence>0,K=y.sheen>0,ye=y.transmission>0,ue=_&&!!y.anisotropyMap,me=O&&!!y.clearcoatMap,$e=O&&!!y.clearcoatNormalMap,ne=O&&!!y.clearcoatRoughnessMap,ge=Q&&!!y.iridescenceMap,Ae=Q&&!!y.iridescenceThicknessMap,Re=K&&!!y.sheenColorMap,_e=K&&!!y.sheenRoughnessMap,We=!!y.specularMap,Oe=!!y.specularColorMap,st=!!y.specularIntensityMap,I=ye&&!!y.transmissionMap,ce=ye&&!!y.thicknessMap,V=!!y.gradientMap,J=!!y.alphaMap,pe=y.alphaTest>0,de=!!y.alphaHash,Ue=!!y.extensions;let ht=Xn;y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ht=n.toneMapping);const Tt={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:ve,fragmentShader:W,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:ze,batchingColor:ze&&B._colorsTexture!==null,instancing:De,instancingColor:De&&B.instanceColor!==null,instancingMorph:De&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ki,alphaToCoverage:!!y.alphaToCoverage,map:dt,matcap:Xe,envMap:pt,envMapMode:pt&&j.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:Wt,bumpMap:Ge,normalMap:Ve,displacementMap:d&&Te,emissiveMap:lt,normalMapObjectSpace:Ve&&y.normalMapType===Id,normalMapTangentSpace:Ve&&y.normalMapType===Hc,metalnessMap:Ee,roughnessMap:b,anisotropy:_,anisotropyMap:ue,clearcoat:O,clearcoatMap:me,clearcoatNormalMap:$e,clearcoatRoughnessMap:ne,dispersion:Z,iridescence:Q,iridescenceMap:ge,iridescenceThicknessMap:Ae,sheen:K,sheenColorMap:Re,sheenRoughnessMap:_e,specularMap:We,specularColorMap:Oe,specularIntensityMap:st,transmission:ye,transmissionMap:I,thicknessMap:ce,gradientMap:V,opaque:y.transparent===!1&&y.blending===Bi&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:pe,alphaHash:de,combine:y.combine,mapUv:dt&&v(y.map.channel),aoMapUv:F&&v(y.aoMap.channel),lightMapUv:Wt&&v(y.lightMap.channel),bumpMapUv:Ge&&v(y.bumpMap.channel),normalMapUv:Ve&&v(y.normalMap.channel),displacementMapUv:Te&&v(y.displacementMap.channel),emissiveMapUv:lt&&v(y.emissiveMap.channel),metalnessMapUv:Ee&&v(y.metalnessMap.channel),roughnessMapUv:b&&v(y.roughnessMap.channel),anisotropyMapUv:ue&&v(y.anisotropyMap.channel),clearcoatMapUv:me&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:$e&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(y.sheenRoughnessMap.channel),specularMapUv:We&&v(y.specularMap.channel),specularColorMapUv:Oe&&v(y.specularColorMap.channel),specularIntensityMapUv:st&&v(y.specularIntensityMap.channel),transmissionMapUv:I&&v(y.transmissionMap.channel),thicknessMapUv:ce&&v(y.thicknessMap.channel),alphaMapUv:J&&v(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ve||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(dt||J),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:dt&&y.map.isVideoTexture===!0&&qe.getTransfer(y.map.colorSpace)===tt,decodeVideoTextureEmissive:lt&&y.emissiveMap.isVideoTexture===!0&&qe.getTransfer(y.emissiveMap.colorSpace)===tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Cn,flipSided:y.side===Bt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ue&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&y.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function h(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(w(M,y),E(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function w(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function E(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function S(y){const M=g[y.type];let R;if(M){const X=un[M];R=ah.clone(X.uniforms)}else R=y.uniforms;return R}function L(y,M){let R;for(let X=0,B=u.length;X<B;X++){const q=u[X];if(q.cacheKey===M){R=q,++R.usedTimes;break}}return R===void 0&&(R=new Sg(n,M,y,s),u.push(R)),R}function T(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function A(y){l.remove(y)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:P}}function Tg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ag(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Kl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f,d,m,g,v,p){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=v,h.group=p),e++,h}function o(f,d,m,g,v,p){const h=a(f,d,m,g,v,p);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(f,d,m,g,v,p){const h=a(f,d,m,g,v,p);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||Ag),i.length>1&&i.sort(d||Kl),r.length>1&&r.sort(d||Kl)}function u(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Cg(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new jl,n.set(i,[a])):r>=s.length?(a=new jl,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Rg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new ke};break;case"SpotLight":t={position:new k,direction:new k,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Pg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Lg=0;function Ig(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Dg(n){const e=new Rg,t=Pg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const r=new k,s=new it,a=new it;function o(c){let u=0,f=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,g=0,v=0,p=0,h=0,w=0,E=0,S=0,L=0,T=0,A=0;c.sort(Ig);for(let y=0,M=c.length;y<M;y++){const R=c[y],X=R.color,B=R.intensity,q=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=X.r*B,f+=X.g*B,d+=X.b*B;else if(R.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(R.sh.coefficients[$],B);A++}else if(R.isDirectionalLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const j=R.shadow,G=t.get(R);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=R.shadow.matrix,w++}i.directional[m]=$,m++}else if(R.isSpotLight){const $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(X).multiplyScalar(B),$.distance=q,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,i.spot[v]=$;const j=R.shadow;if(R.map&&(i.spotLightMap[L]=R.map,L++,j.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=j.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=Y,S++}v++}else if(R.isRectAreaLight){const $=e.get(R);$.color.copy(X).multiplyScalar(B),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),i.rectArea[p]=$,p++}else if(R.isPointLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){const j=R.shadow,G=t.get(R);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=R.shadow.matrix,E++}i.point[g]=$,g++}else if(R.isHemisphereLight){const $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(B),$.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[h]=$,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==p||P.hemiLength!==h||P.numDirectionalShadows!==w||P.numPointShadows!==E||P.numSpotShadows!==S||P.numSpotMaps!==L||P.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=S+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,P.directionalLength=m,P.pointLength=g,P.spotLength=v,P.rectAreaLength=p,P.hemiLength=h,P.numDirectionalShadows=w,P.numPointShadows=E,P.numSpotShadows=S,P.numSpotMaps=L,P.numLightProbes=A,i.version=Lg++)}function l(c,u){let f=0,d=0,m=0,g=0,v=0;const p=u.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){const E=c[h];if(E.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),f++}else if(E.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),m++}else if(E.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){const S=i.hemi[v];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function Zl(n){const e=new Dg(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Ug(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Zl(n),e.set(r,[o])):s>=a.length?(o=new Zl(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class Ng extends Ji{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fg extends Ji{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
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
}`;function Bg(n,e,t){let i=new Pa;const r=new Ze,s=new Ze,a=new nt,o=new Ng({depthPacking:Ld}),l=new Fg,c={},u=t.maxTextureSize,f={[qn]:Bt,[Bt]:qn,[Cn]:Cn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:kg,fragmentShader:Og}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new an;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Et(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let h=this.type;this.render=function(T,A,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Wn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const B=h!==wn&&this.type===wn,q=h===wn&&this.type!==wn;for(let Y=0,$=T.length;Y<$;Y++){const j=T[Y],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ae=G.getFrameExtents();if(r.multiply(ae),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ae.x),r.x=s.x*ae.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ae.y),r.y=s.y*ae.y,G.mapSize.y=s.y)),G.map===null||B===!0||q===!0){const ee=this.type!==wn?{minFilter:Vt,magFilter:Vt}:{};G.map!==null&&G.map.dispose(),G.map=new Yn(r.x,r.y,ee),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const D=G.getViewportCount();for(let ee=0;ee<D;ee++){const fe=G.getViewport(ee);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),X.viewport(a),G.updateMatrices(j,ee),i=G.getFrustum(),S(A,P,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===wn&&w(G,P),G.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(y,M,R)};function w(T,A){const P=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Yn(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,P,m,v,null)}function E(T,A,P,y){let M=null;const R=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const X=M.uuid,B=A.uuid;let q=c[X];q===void 0&&(q={},c[X]=q);let Y=q[B];Y===void 0&&(Y=M.clone(),q[B]=Y,A.addEventListener("dispose",L)),M=Y}if(M.visible=A.visible,M.wireframe=A.wireframe,y===wn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=n.properties.get(M);X.light=P}return M}function S(T,A,P,y,M){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===wn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const B=e.update(T),q=T.material;if(Array.isArray(q)){const Y=B.groups;for(let $=0,j=Y.length;$<j;$++){const G=Y[$],ae=q[G.materialIndex];if(ae&&ae.visible){const D=E(T,ae,y,M);T.onBeforeShadow(n,T,A,P,B,D,G),n.renderBufferDirect(P,null,B,D,T,G),T.onAfterShadow(n,T,A,P,B,D,G)}}}else if(q.visible){const Y=E(T,q,y,M);T.onBeforeShadow(n,T,A,P,B,Y,null),n.renderBufferDirect(P,null,B,Y,T,null),T.onAfterShadow(n,T,A,P,B,Y,null)}}const X=T.children;for(let B=0,q=X.length;B<q;B++)S(X[B],A,P,y,M)}function L(T){T.target.removeEventListener("dispose",L);for(const P in c){const y=c[P],M=T.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const zg={[_o]:vo,[xo]:yo,[Mo]:bo,[Gi]:So,[vo]:_o,[yo]:xo,[bo]:Mo,[So]:Gi};function Hg(n,e){function t(){let I=!1;const ce=new nt;let V=null;const J=new nt(0,0,0,0);return{setMask:function(pe){V!==pe&&!I&&(n.colorMask(pe,pe,pe,pe),V=pe)},setLocked:function(pe){I=pe},setClear:function(pe,de,Ue,ht,Tt){Tt===!0&&(pe*=ht,de*=ht,Ue*=ht),ce.set(pe,de,Ue,ht),J.equals(ce)===!1&&(n.clearColor(pe,de,Ue,ht),J.copy(ce))},reset:function(){I=!1,V=null,J.set(-1,0,0,0)}}}function i(){let I=!1,ce=!1,V=null,J=null,pe=null;return{setReversed:function(de){if(ce!==de){const Ue=e.get("EXT_clip_control");ce?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);const ht=pe;pe=null,this.setClear(ht)}ce=de},getReversed:function(){return ce},setTest:function(de){de?se(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(de){V!==de&&!I&&(n.depthMask(de),V=de)},setFunc:function(de){if(ce&&(de=zg[de]),J!==de){switch(de){case _o:n.depthFunc(n.NEVER);break;case vo:n.depthFunc(n.ALWAYS);break;case xo:n.depthFunc(n.LESS);break;case Gi:n.depthFunc(n.LEQUAL);break;case Mo:n.depthFunc(n.EQUAL);break;case So:n.depthFunc(n.GEQUAL);break;case yo:n.depthFunc(n.GREATER);break;case bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=de}},setLocked:function(de){I=de},setClear:function(de){pe!==de&&(ce&&(de=1-de),n.clearDepth(de),pe=de)},reset:function(){I=!1,V=null,J=null,pe=null,ce=!1}}}function r(){let I=!1,ce=null,V=null,J=null,pe=null,de=null,Ue=null,ht=null,Tt=null;return{setTest:function(et){I||(et?se(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(et){ce!==et&&!I&&(n.stencilMask(et),ce=et)},setFunc:function(et,Zt,_n){(V!==et||J!==Zt||pe!==_n)&&(n.stencilFunc(et,Zt,_n),V=et,J=Zt,pe=_n)},setOp:function(et,Zt,_n){(de!==et||Ue!==Zt||ht!==_n)&&(n.stencilOp(et,Zt,_n),de=et,Ue=Zt,ht=_n)},setLocked:function(et){I=et},setClear:function(et){Tt!==et&&(n.clearStencil(et),Tt=et)},reset:function(){I=!1,ce=null,V=null,J=null,pe=null,de=null,Ue=null,ht=null,Tt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,h=null,w=null,E=null,S=null,L=null,T=null,A=new ke(0,0,0),P=0,y=!1,M=null,R=null,X=null,B=null,q=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,j=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=j>=2);let ae=null,D={};const ee=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),ve=new nt().fromArray(ee),W=new nt().fromArray(fe);function te(I,ce,V,J){const pe=new Uint8Array(4),de=n.createTexture();n.bindTexture(I,de),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<V;Ue++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ce+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return de}const re={};re[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Gi),Ge(!1),Ve(il),se(n.CULL_FACE),F(Wn);function se(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Ce(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function De(I,ce){return f[I]!==ce?(n.bindFramebuffer(I,ce),f[I]=ce,I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function ze(I,ce){let V=m,J=!1;if(I){V=d.get(ce),V===void 0&&(V=[],d.set(ce,V));const pe=I.textures;if(V.length!==pe.length||V[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ue=pe.length;de<Ue;de++)V[de]=n.COLOR_ATTACHMENT0+de;V.length=pe.length,J=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,J=!0);J&&n.drawBuffers(V)}function dt(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const Xe={[ci]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[sd]:n.FUNC_REVERSE_SUBTRACT};Xe[od]=n.MIN,Xe[ad]=n.MAX;const pt={[ld]:n.ZERO,[cd]:n.ONE,[ud]:n.SRC_COLOR,[mo]:n.SRC_ALPHA,[gd]:n.SRC_ALPHA_SATURATE,[pd]:n.DST_COLOR,[hd]:n.DST_ALPHA,[dd]:n.ONE_MINUS_SRC_COLOR,[go]:n.ONE_MINUS_SRC_ALPHA,[md]:n.ONE_MINUS_DST_COLOR,[fd]:n.ONE_MINUS_DST_ALPHA,[_d]:n.CONSTANT_COLOR,[vd]:n.ONE_MINUS_CONSTANT_COLOR,[xd]:n.CONSTANT_ALPHA,[Md]:n.ONE_MINUS_CONSTANT_ALPHA};function F(I,ce,V,J,pe,de,Ue,ht,Tt,et){if(I===Wn){v===!0&&(Ce(n.BLEND),v=!1);return}if(v===!1&&(se(n.BLEND),v=!0),I!==id){if(I!==p||et!==y){if((h!==ci||S!==ci)&&(n.blendEquation(n.FUNC_ADD),h=ci,S=ci),et)switch(I){case Bi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case po:n.blendFunc(n.ONE,n.ONE);break;case rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Bi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case po:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,E=null,L=null,T=null,A.set(0,0,0),P=0,p=I,y=et}return}pe=pe||ce,de=de||V,Ue=Ue||J,(ce!==h||pe!==S)&&(n.blendEquationSeparate(Xe[ce],Xe[pe]),h=ce,S=pe),(V!==w||J!==E||de!==L||Ue!==T)&&(n.blendFuncSeparate(pt[V],pt[J],pt[de],pt[Ue]),w=V,E=J,L=de,T=Ue),(ht.equals(A)===!1||Tt!==P)&&(n.blendColor(ht.r,ht.g,ht.b,Tt),A.copy(ht),P=Tt),p=I,y=!1}function Wt(I,ce){I.side===Cn?Ce(n.CULL_FACE):se(n.CULL_FACE);let V=I.side===Bt;ce&&(V=!V),Ge(V),I.blending===Bi&&I.transparent===!1?F(Wn):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),lt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(I){M!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),M=I)}function Ve(I){I!==ed?(se(n.CULL_FACE),I!==R&&(I===il?n.cullFace(n.BACK):I===td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),R=I}function Te(I){I!==X&&($&&n.lineWidth(I),X=I)}function lt(I,ce,V){I?(se(n.POLYGON_OFFSET_FILL),(B!==ce||q!==V)&&(n.polygonOffset(ce,V),B=ce,q=V)):Ce(n.POLYGON_OFFSET_FILL)}function Ee(I){I?se(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function b(I){I===void 0&&(I=n.TEXTURE0+Y-1),ae!==I&&(n.activeTexture(I),ae=I)}function _(I,ce,V){V===void 0&&(ae===null?V=n.TEXTURE0+Y-1:V=ae);let J=D[V];J===void 0&&(J={type:void 0,texture:void 0},D[V]=J),(J.type!==I||J.texture!==ce)&&(ae!==V&&(n.activeTexture(V),ae=V),n.bindTexture(I,ce||re[I]),J.type=I,J.texture=ce)}function O(){const I=D[ae];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $e(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ge(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(I){ve.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ve.copy(I))}function _e(I){W.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),W.copy(I))}function We(I,ce){let V=c.get(ce);V===void 0&&(V=new WeakMap,c.set(ce,V));let J=V.get(I);J===void 0&&(J=n.getUniformBlockIndex(ce,I.name),V.set(I,J))}function Oe(I,ce){const J=c.get(ce).get(I);l.get(ce)!==J&&(n.uniformBlockBinding(ce,J,I.__bindingPointIndex),l.set(ce,J))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ae=null,D={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,h=null,w=null,E=null,S=null,L=null,T=null,A=new ke(0,0,0),P=0,y=!1,M=null,R=null,X=null,B=null,q=null,ve.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:Ce,bindFramebuffer:De,drawBuffers:ze,useProgram:dt,setBlending:F,setMaterial:Wt,setFlipSided:Ge,setCullFace:Ve,setLineWidth:Te,setPolygonOffset:lt,setScissorTest:Ee,activeTexture:b,bindTexture:_,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:ge,texImage3D:Ae,updateUBOMapping:We,uniformBlockBinding:Oe,texStorage2D:$e,texStorage3D:ne,texSubImage2D:K,texSubImage3D:ye,compressedTexSubImage2D:ue,compressedTexSubImage3D:me,scissor:Re,viewport:_e,reset:st}}function Jl(n,e,t,i){const r=Gg(i);switch(t){case Nc:return n*e;case kc:return n*e;case Oc:return n*e*2;case Ea:return n*e/r.components*r.byteLength;case wa:return n*e/r.components*r.byteLength;case Bc:return n*e*2/r.components*r.byteLength;case Ta:return n*e*2/r.components*r.byteLength;case Fc:return n*e*3/r.components*r.byteLength;case rn:return n*e*4/r.components*r.byteLength;case Aa:return n*e*4/r.components*r.byteLength;case os:case as:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ls:case cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Lo:return Math.max(n,16)*Math.max(e,8)/4;case Co:case Po:return Math.max(n,8)*Math.max(e,8)/2;case Io:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ko:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Go:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case qo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case us:case Ko:case jo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zc:case Zo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Jo:case Qo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gg(n){switch(n){case fn:case Ic:return{byteLength:1,components:1};case vr:case Dc:case Sr:return{byteLength:2,components:1};case ya:case ba:return{byteLength:2,components:4};case fi:case Sa:case hn:return{byteLength:4,components:1};case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Vg(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return m?new OffscreenCanvas(b,_):ms("canvas")}function v(b,_,O){let Z=1;const Q=Ee(b);if((Q.width>O||Q.height>O)&&(Z=O/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const K=Math.floor(Z*Q.width),ye=Math.floor(Z*Q.height);f===void 0&&(f=g(K,ye));const ue=_?g(K,ye):f;return ue.width=K,ue.height=ye,ue.getContext("2d").drawImage(b,0,0,K,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+ye+")."),ue}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function p(b){return b.generateMipmaps}function h(b){n.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(b,_,O,Z,Q=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let K=_;if(_===n.RED&&(O===n.FLOAT&&(K=n.R32F),O===n.HALF_FLOAT&&(K=n.R16F),O===n.UNSIGNED_BYTE&&(K=n.R8)),_===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.R8UI),O===n.UNSIGNED_SHORT&&(K=n.R16UI),O===n.UNSIGNED_INT&&(K=n.R32UI),O===n.BYTE&&(K=n.R8I),O===n.SHORT&&(K=n.R16I),O===n.INT&&(K=n.R32I)),_===n.RG&&(O===n.FLOAT&&(K=n.RG32F),O===n.HALF_FLOAT&&(K=n.RG16F),O===n.UNSIGNED_BYTE&&(K=n.RG8)),_===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RG8UI),O===n.UNSIGNED_SHORT&&(K=n.RG16UI),O===n.UNSIGNED_INT&&(K=n.RG32UI),O===n.BYTE&&(K=n.RG8I),O===n.SHORT&&(K=n.RG16I),O===n.INT&&(K=n.RG32I)),_===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGB8UI),O===n.UNSIGNED_SHORT&&(K=n.RGB16UI),O===n.UNSIGNED_INT&&(K=n.RGB32UI),O===n.BYTE&&(K=n.RGB8I),O===n.SHORT&&(K=n.RGB16I),O===n.INT&&(K=n.RGB32I)),_===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),O===n.UNSIGNED_INT&&(K=n.RGBA32UI),O===n.BYTE&&(K=n.RGBA8I),O===n.SHORT&&(K=n.RGBA16I),O===n.INT&&(K=n.RGBA32I)),_===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),_===n.RGBA){const ye=Q?xs:qe.getTransfer(Z);O===n.FLOAT&&(K=n.RGBA32F),O===n.HALF_FLOAT&&(K=n.RGBA16F),O===n.UNSIGNED_BYTE&&(K=ye===tt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function S(b,_){let O;return b?_===null||_===fi||_===Xi?O=n.DEPTH24_STENCIL8:_===hn?O=n.DEPTH32F_STENCIL8:_===vr&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===fi||_===Xi?O=n.DEPTH_COMPONENT24:_===hn?O=n.DEPTH_COMPONENT32F:_===vr&&(O=n.DEPTH_COMPONENT16),O}function L(b,_){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==Vt&&b.minFilter!==dn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function T(b){const _=b.target;_.removeEventListener("dispose",T),P(_),_.isVideoTexture&&u.delete(_)}function A(b){const _=b.target;_.removeEventListener("dispose",A),M(_)}function P(b){const _=i.get(b);if(_.__webglInit===void 0)return;const O=b.source,Z=d.get(O);if(Z){const Q=Z[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(b),Object.keys(Z).length===0&&d.delete(O)}i.remove(b)}function y(b){const _=i.get(b);n.deleteTexture(_.__webglTexture);const O=b.source,Z=d.get(O);delete Z[_.__cacheKey],a.memory.textures--}function M(b){const _=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let Q=0;Q<_.__webglFramebuffer[Z].length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Z][Q]);else n.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[Z]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const O=b.textures;for(let Z=0,Q=O.length;Z<Q;Z++){const K=i.get(O[Z]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(O[Z])}i.remove(b)}let R=0;function X(){R=0}function B(){const b=R;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),R+=1,b}function q(b){const _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function Y(b,_){const O=i.get(b);if(b.isVideoTexture&&Te(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){const Z=b.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,b,_);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+_)}function $(b,_){const O=i.get(b);if(b.version>0&&O.__version!==b.version){W(O,b,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+_)}function j(b,_){const O=i.get(b);if(b.version>0&&O.__version!==b.version){W(O,b,_);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+_)}function G(b,_){const O=i.get(b);if(b.version>0&&O.__version!==b.version){te(O,b,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+_)}const ae={[To]:n.REPEAT,[Rn]:n.CLAMP_TO_EDGE,[Ao]:n.MIRRORED_REPEAT},D={[Vt]:n.NEAREST,[Rd]:n.NEAREST_MIPMAP_NEAREST,[Rr]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Cs]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},ee={[Dd]:n.NEVER,[Bd]:n.ALWAYS,[Ud]:n.LESS,[Gc]:n.LEQUAL,[Nd]:n.EQUAL,[Od]:n.GEQUAL,[Fd]:n.GREATER,[kd]:n.NOTEQUAL};function fe(b,_){if(_.type===hn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===dn||_.magFilter===Cs||_.magFilter===Rr||_.magFilter===di||_.minFilter===dn||_.minFilter===Cs||_.minFilter===Rr||_.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,ae[_.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,ae[_.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,ae[_.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,D[_.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,D[_.minFilter]),_.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Vt||_.minFilter!==Rr&&_.minFilter!==di||_.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ve(b,_){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",T));const Z=_.source;let Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));const K=q(_);if(K!==b.__cacheKey){Q[K]===void 0&&(Q[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[K].usedTimes++;const ye=Q[b.__cacheKey];ye!==void 0&&(Q[b.__cacheKey].usedTimes--,ye.usedTimes===0&&y(_)),b.__cacheKey=K,b.__webglTexture=Q[K].texture}return O}function W(b,_,O){let Z=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=n.TEXTURE_3D);const Q=ve(b,_),K=_.source;t.bindTexture(Z,b.__webglTexture,n.TEXTURE0+O);const ye=i.get(K);if(K.version!==ye.__version||Q===!0){t.activeTexture(n.TEXTURE0+O);const ue=qe.getPrimaries(qe.workingColorSpace),me=_.colorSpace===Gn?null:qe.getPrimaries(_.colorSpace),$e=_.colorSpace===Gn||ue===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ne=v(_.image,!1,r.maxTextureSize);ne=lt(_,ne);const ge=s.convert(_.format,_.colorSpace),Ae=s.convert(_.type);let Re=E(_.internalFormat,ge,Ae,_.colorSpace,_.isVideoTexture);fe(Z,_);let _e;const We=_.mipmaps,Oe=_.isVideoTexture!==!0,st=ye.__version===void 0||Q===!0,I=K.dataReady,ce=L(_,ne);if(_.isDepthTexture)Re=S(_.format===$i,_.type),st&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,Re,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Re,ne.width,ne.height,0,ge,Ae,null));else if(_.isDataTexture)if(We.length>0){Oe&&st&&t.texStorage2D(n.TEXTURE_2D,ce,Re,We[0].width,We[0].height);for(let V=0,J=We.length;V<J;V++)_e=We[V],Oe?I&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,_e.width,_e.height,ge,Ae,_e.data):t.texImage2D(n.TEXTURE_2D,V,Re,_e.width,_e.height,0,ge,Ae,_e.data);_.generateMipmaps=!1}else Oe?(st&&t.texStorage2D(n.TEXTURE_2D,ce,Re,ne.width,ne.height),I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ge,Ae,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Re,ne.width,ne.height,0,ge,Ae,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Oe&&st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Re,We[0].width,We[0].height,ne.depth);for(let V=0,J=We.length;V<J;V++)if(_e=We[V],_.format!==rn)if(ge!==null)if(Oe){if(I)if(_.layerUpdates.size>0){const pe=Jl(_e.width,_e.height,_.format,_.type);for(const de of _.layerUpdates){const Ue=_e.data.subarray(de*pe/_e.data.BYTES_PER_ELEMENT,(de+1)*pe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,de,_e.width,_e.height,1,ge,Ue)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,_e.width,_e.height,ne.depth,ge,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Re,_e.width,_e.height,ne.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,_e.width,_e.height,ne.depth,ge,Ae,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,Re,_e.width,_e.height,ne.depth,0,ge,Ae,_e.data)}else{Oe&&st&&t.texStorage2D(n.TEXTURE_2D,ce,Re,We[0].width,We[0].height);for(let V=0,J=We.length;V<J;V++)_e=We[V],_.format!==rn?ge!==null?Oe?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,_e.width,_e.height,ge,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,V,Re,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?I&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,_e.width,_e.height,ge,Ae,_e.data):t.texImage2D(n.TEXTURE_2D,V,Re,_e.width,_e.height,0,ge,Ae,_e.data)}else if(_.isDataArrayTexture)if(Oe){if(st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,Re,ne.width,ne.height,ne.depth),I)if(_.layerUpdates.size>0){const V=Jl(ne.width,ne.height,_.format,_.type);for(const J of _.layerUpdates){const pe=ne.data.subarray(J*V/ne.data.BYTES_PER_ELEMENT,(J+1)*V/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,ge,Ae,pe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ae,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ne.width,ne.height,ne.depth,0,ge,Ae,ne.data);else if(_.isData3DTexture)Oe?(st&&t.texStorage3D(n.TEXTURE_3D,ce,Re,ne.width,ne.height,ne.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ae,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ne.width,ne.height,ne.depth,0,ge,Ae,ne.data);else if(_.isFramebufferTexture){if(st)if(Oe)t.texStorage2D(n.TEXTURE_2D,ce,Re,ne.width,ne.height);else{let V=ne.width,J=ne.height;for(let pe=0;pe<ce;pe++)t.texImage2D(n.TEXTURE_2D,pe,Re,V,J,0,ge,Ae,null),V>>=1,J>>=1}}else if(We.length>0){if(Oe&&st){const V=Ee(We[0]);t.texStorage2D(n.TEXTURE_2D,ce,Re,V.width,V.height)}for(let V=0,J=We.length;V<J;V++)_e=We[V],Oe?I&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,ge,Ae,_e):t.texImage2D(n.TEXTURE_2D,V,Re,ge,Ae,_e);_.generateMipmaps=!1}else if(Oe){if(st){const V=Ee(ne);t.texStorage2D(n.TEXTURE_2D,ce,Re,V.width,V.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ae,ne)}else t.texImage2D(n.TEXTURE_2D,0,Re,ge,Ae,ne);p(_)&&h(Z),ye.__version=K.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function te(b,_,O){if(_.image.length!==6)return;const Z=ve(b,_),Q=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+O);const K=i.get(Q);if(Q.version!==K.__version||Z===!0){t.activeTexture(n.TEXTURE0+O);const ye=qe.getPrimaries(qe.workingColorSpace),ue=_.colorSpace===Gn?null:qe.getPrimaries(_.colorSpace),me=_.colorSpace===Gn||ye===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const $e=_.isCompressedTexture||_.image[0].isCompressedTexture,ne=_.image[0]&&_.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!$e&&!ne?ge[J]=v(_.image[J],!0,r.maxCubemapSize):ge[J]=ne?_.image[J].image:_.image[J],ge[J]=lt(_,ge[J]);const Ae=ge[0],Re=s.convert(_.format,_.colorSpace),_e=s.convert(_.type),We=E(_.internalFormat,Re,_e,_.colorSpace),Oe=_.isVideoTexture!==!0,st=K.__version===void 0||Z===!0,I=Q.dataReady;let ce=L(_,Ae);fe(n.TEXTURE_CUBE_MAP,_);let V;if($e){Oe&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,We,Ae.width,Ae.height);for(let J=0;J<6;J++){V=ge[J].mipmaps;for(let pe=0;pe<V.length;pe++){const de=V[pe];_.format!==rn?Re!==null?Oe?I&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,de.width,de.height,Re,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,We,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,de.width,de.height,Re,_e,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,We,de.width,de.height,0,Re,_e,de.data)}}}else{if(V=_.mipmaps,Oe&&st){V.length>0&&ce++;const J=Ee(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,We,J.width,J.height)}for(let J=0;J<6;J++)if(ne){Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Re,_e,ge[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,ge[J].width,ge[J].height,0,Re,_e,ge[J].data);for(let pe=0;pe<V.length;pe++){const Ue=V[pe].image[J].image;Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Ue.width,Ue.height,Re,_e,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,We,Ue.width,Ue.height,0,Re,_e,Ue.data)}}else{Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Re,_e,ge[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,Re,_e,ge[J]);for(let pe=0;pe<V.length;pe++){const de=V[pe];Oe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Re,_e,de.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,We,Re,_e,de.image[J])}}}p(_)&&h(n.TEXTURE_CUBE_MAP),K.__version=Q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function re(b,_,O,Z,Q,K){const ye=s.convert(O.format,O.colorSpace),ue=s.convert(O.type),me=E(O.internalFormat,ye,ue,O.colorSpace),$e=i.get(_),ne=i.get(O);if(ne.__renderTarget=_,!$e.__hasExternalTextures){const ge=Math.max(1,_.width>>K),Ae=Math.max(1,_.height>>K);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,me,ge,Ae,_.depth,0,ye,ue,null):t.texImage2D(Q,K,me,ge,Ae,0,ye,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),Ve(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,Q,ne.__webglTexture,0,Ge(_)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,Q,ne.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(b,_,O){if(n.bindRenderbuffer(n.RENDERBUFFER,b),_.depthBuffer){const Z=_.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,K=S(_.stencilBuffer,Q),ye=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Ge(_);Ve(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,K,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,K,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,K,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,b)}else{const Z=_.textures;for(let Q=0;Q<Z.length;Q++){const K=Z[Q],ye=s.convert(K.format,K.colorSpace),ue=s.convert(K.type),me=E(K.internalFormat,ye,ue,K.colorSpace),$e=Ge(_);O&&Ve(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,me,_.width,_.height):Ve(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e,me,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,me,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Y(_.depthTexture,0);const Q=Z.__webglTexture,K=Ge(_);if(_.depthTexture.format===zi)Ve(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(_.depthTexture.format===$i)Ve(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function De(b){const _=i.get(b),O=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){const Z=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=Z}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(_.__webglFramebuffer,b)}else if(O){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=n.createRenderbuffer(),se(_.__webglDepthbuffer[Z],b,!1);else{const Q=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,K)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),se(_.__webglDepthbuffer,b,!1);else{const Z=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(b,_,O){const Z=i.get(b);_!==void 0&&re(Z.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&De(b)}function dt(b){const _=b.texture,O=i.get(b),Z=i.get(_);b.addEventListener("dispose",A);const Q=b.textures,K=b.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=_.version,a.memory.textures++),K){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let me=0;me<_.mipmaps.length;me++)O.__webglFramebuffer[ue][me]=n.createFramebuffer()}else O.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<_.mipmaps.length;ue++)O.__webglFramebuffer[ue]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ye)for(let ue=0,me=Q.length;ue<me;ue++){const $e=i.get(Q[ue]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),a.memory.textures++)}if(b.samples>0&&Ve(b)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<Q.length;ue++){const me=Q[ue];O.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);const $e=s.convert(me.format,me.colorSpace),ne=s.convert(me.type),ge=E(me.internalFormat,$e,ne,me.colorSpace,b.isXRRenderTarget===!0),Ae=Ge(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,ge,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),se(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),fe(n.TEXTURE_CUBE_MAP,_);for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0)for(let me=0;me<_.mipmaps.length;me++)re(O.__webglFramebuffer[ue][me],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else re(O.__webglFramebuffer[ue],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(_)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ue=0,me=Q.length;ue<me;ue++){const $e=Q[ue],ne=i.get($e);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),fe(n.TEXTURE_2D,$e),re(O.__webglFramebuffer,b,$e,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),p($e)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ue=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),fe(ue,_),_.mipmaps&&_.mipmaps.length>0)for(let me=0;me<_.mipmaps.length;me++)re(O.__webglFramebuffer[me],b,_,n.COLOR_ATTACHMENT0,ue,me);else re(O.__webglFramebuffer,b,_,n.COLOR_ATTACHMENT0,ue,0);p(_)&&h(ue),t.unbindTexture()}b.depthBuffer&&De(b)}function Xe(b){const _=b.textures;for(let O=0,Z=_.length;O<Z;O++){const Q=_[O];if(p(Q)){const K=w(b),ye=i.get(Q).__webglTexture;t.bindTexture(K,ye),h(K),t.unbindTexture()}}}const pt=[],F=[];function Wt(b){if(b.samples>0){if(Ve(b)===!1){const _=b.textures,O=b.width,Z=b.height;let Q=n.COLOR_BUFFER_BIT;const K=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(b),ue=_.length>1;if(ue)for(let me=0;me<_.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let me=0;me<_.length;me++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);const $e=i.get(_[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,O,Z,0,0,O,Z,Q,n.NEAREST),l===!0&&(pt.length=0,F.length=0,pt.push(n.COLOR_ATTACHMENT0+me),b.depthBuffer&&b.resolveDepthBuffer===!1&&(pt.push(K),F.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let me=0;me<_.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);const $e=i.get(_[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const _=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Ge(b){return Math.min(r.maxSamples,b.samples)}function Ve(b){const _=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Te(b){const _=a.render.frame;u.get(b)!==_&&(u.set(b,_),b.update())}function lt(b,_){const O=b.colorSpace,Z=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Ki&&O!==Gn&&(qe.getTransfer(O)===tt?(Z!==rn||Q!==fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function Ee(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=X,this.setTexture2D=Y,this.setTexture2DArray=$,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=ze,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ve}function Wg(n,e){function t(i,r=Gn){let s;const a=qe.getTransfer(r);if(i===fn)return n.UNSIGNED_BYTE;if(i===ya)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ba)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ic)return n.BYTE;if(i===Dc)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===Sa)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===hn)return n.FLOAT;if(i===Sr)return n.HALF_FLOAT;if(i===Nc)return n.ALPHA;if(i===Fc)return n.RGB;if(i===rn)return n.RGBA;if(i===kc)return n.LUMINANCE;if(i===Oc)return n.LUMINANCE_ALPHA;if(i===zi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===Ea)return n.RED;if(i===wa)return n.RED_INTEGER;if(i===Bc)return n.RG;if(i===Ta)return n.RG_INTEGER;if(i===Aa)return n.RGBA_INTEGER;if(i===os||i===as||i===ls||i===cs)if(a===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===os)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===os)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===as)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Co||i===Ro||i===Po||i===Lo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Co)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ro)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===Do||i===Uo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Io||i===Do)return a===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Uo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===No||i===Fo||i===ko||i===Oo||i===Bo||i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===$o||i===qo||i===Yo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===No)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ko)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ho)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$o)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===us||i===Ko||i===jo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===us)return a===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ko)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===Zo||i===Jo||i===Qo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===us)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Xg extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class wt extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $g={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),h=this._getHandJoint(c,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`;class Kg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Lt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new In({vertexShader:qg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jg extends ji{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,g=null;const v=new Kg,p=t.getContextAttributes();let h=null,w=null;const E=[],S=[],L=new Ze;let T=null;const A=new Ot;A.viewport=new nt;const P=new Ot;P.viewport=new nt;const y=[A,P],M=new Xg;let R=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let te=E[W];return te===void 0&&(te=new io,E[W]=te),te.getTargetRaySpace()},this.getControllerGrip=function(W){let te=E[W];return te===void 0&&(te=new io,E[W]=te),te.getGripSpace()},this.getHand=function(W){let te=E[W];return te===void 0&&(te=new io,E[W]=te),te.getHandSpace()};function B(W){const te=S.indexOf(W.inputSource);if(te===-1)return;const re=E[te];re!==void 0&&(re.update(W.inputSource,W.frame,c||a),re.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",Y);for(let W=0;W<E.length;W++){const te=S[W];te!==null&&(S[W]=null,E[W].disconnect(te))}R=null,X=null,v.reset(),e.setRenderTarget(h),m=null,d=null,f=null,r=null,w=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",q),r.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){const te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Yn(m.framebufferWidth,m.framebufferHeight,{format:rn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let te=null,re=null,se=null;p.depth&&(se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=p.stencil?$i:zi,re=p.stencil?Xi:fi);const Ce={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Yn(d.textureWidth,d.textureHeight,{format:rn,type:fn,depthTexture:new Qc(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(W){for(let te=0;te<W.removed.length;te++){const re=W.removed[te],se=S.indexOf(re);se>=0&&(S[se]=null,E[se].disconnect(re))}for(let te=0;te<W.added.length;te++){const re=W.added[te];let se=S.indexOf(re);if(se===-1){for(let De=0;De<E.length;De++)if(De>=S.length){S.push(re),se=De;break}else if(S[De]===null){S[De]=re,se=De;break}if(se===-1)break}const Ce=E[se];Ce&&Ce.connect(re)}}const $=new k,j=new k;function G(W,te,re){$.setFromMatrixPosition(te.matrixWorld),j.setFromMatrixPosition(re.matrixWorld);const se=$.distanceTo(j),Ce=te.projectionMatrix.elements,De=re.projectionMatrix.elements,ze=Ce[14]/(Ce[10]-1),dt=Ce[14]/(Ce[10]+1),Xe=(Ce[9]+1)/Ce[5],pt=(Ce[9]-1)/Ce[5],F=(Ce[8]-1)/Ce[0],Wt=(De[8]+1)/De[0],Ge=ze*F,Ve=ze*Wt,Te=se/(-F+Wt),lt=Te*-F;if(te.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(lt),W.translateZ(Te),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ce[10]===-1)W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Ee=ze+Te,b=dt+Te,_=Ge-lt,O=Ve+(se-lt),Z=Xe*dt/b*Ee,Q=pt*dt/b*Ee;W.projectionMatrix.makePerspective(_,O,Z,Q,Ee,b),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ae(W,te){te===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(te.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let te=W.near,re=W.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(re=v.depthFar)),M.near=P.near=A.near=te,M.far=P.far=A.far=re,(R!==M.near||X!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,X=M.far),A.layers.mask=W.layers.mask|2,P.layers.mask=W.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;const se=W.parent,Ce=M.cameras;ae(M,se);for(let De=0;De<Ce.length;De++)ae(Ce[De],se);Ce.length===2?G(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),D(W,M,se)};function D(W,te,re){re===null?W.matrix.copy(te.matrixWorld):(W.matrix.copy(re.matrixWorld),W.matrix.invert(),W.matrix.multiply(te.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(te.projectionMatrix),W.projectionMatrixInverse.copy(te.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ta*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ee=null;function fe(W,te){if(u=te.getViewerPose(c||a),g=te,u!==null){const re=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let se=!1;re.length!==M.cameras.length&&(M.cameras.length=0,se=!0);for(let De=0;De<re.length;De++){const ze=re[De];let dt=null;if(m!==null)dt=m.getViewport(ze);else{const pt=f.getViewSubImage(d,ze);dt=pt.viewport,De===0&&(e.setRenderTargetTextures(w,pt.colorTexture,d.ignoreDepthValues?void 0:pt.depthStencilTexture),e.setRenderTarget(w))}let Xe=y[De];Xe===void 0&&(Xe=new Ot,Xe.layers.enable(De),Xe.viewport=new nt,y[De]=Xe),Xe.matrix.fromArray(ze.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(ze.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(dt.x,dt.y,dt.width,dt.height),De===0&&(M.matrix.copy(Xe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),se===!0&&M.cameras.push(Xe)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const De=f.getDepthInformation(re[0]);De&&De.isValid&&De.texture&&v.init(e,De,r.renderState)}}for(let re=0;re<E.length;re++){const se=S[re],Ce=E[re];se!==null&&Ce!==void 0&&Ce.update(se,te,c||a)}ee&&ee(W,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}const ve=new Jc;ve.setAnimationLoop(fe),this.setAnimationLoop=function(W){ee=W},this.dispose=function(){}}}const si=new pn,Zg=new it;function Jg(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,Kc(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,w,E,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),f(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h)):h.isMeshStandardMaterial?(s(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,S)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),v(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,w,E):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Bt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Bt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const w=e.get(h),E=w.envMap,S=w.envMapRotation;E&&(p.envMap.value=E,si.copy(S),si.x*=-1,si.y*=-1,si.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),p.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(si)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,w,E){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*w,p.scale.value=E*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,w){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Bt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){const w=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Qg(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){const S=E.program;i.uniformBlockBinding(w,S)}function c(w,E){let S=r[w.id];S===void 0&&(g(w),S=u(w),r[w.id]=S,w.addEventListener("dispose",p));const L=E.program;i.updateUBOMapping(w,L);const T=e.render.frame;s[w.id]!==T&&(d(w),s[w.id]=T)}function u(w){const E=f();w.__bindingPointIndex=E;const S=n.createBuffer(),L=w.__size,T=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,S),S}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const E=r[w.id],S=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let T=0,A=S.length;T<A;T++){const P=Array.isArray(S[T])?S[T]:[S[T]];for(let y=0,M=P.length;y<M;y++){const R=P[y];if(m(R,T,y,L)===!0){const X=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let q=0;for(let Y=0;Y<B.length;Y++){const $=B[Y],j=v($);typeof $=="number"||typeof $=="boolean"?(R.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,X+q,R.__data)):$.isMatrix3?(R.__data[0]=$.elements[0],R.__data[1]=$.elements[1],R.__data[2]=$.elements[2],R.__data[3]=0,R.__data[4]=$.elements[3],R.__data[5]=$.elements[4],R.__data[6]=$.elements[5],R.__data[7]=0,R.__data[8]=$.elements[6],R.__data[9]=$.elements[7],R.__data[10]=$.elements[8],R.__data[11]=0):($.toArray(R.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,E,S,L){const T=w.value,A=E+"_"+S;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{const P=L[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return L[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(w){const E=w.uniforms;let S=0;const L=16;for(let A=0,P=E.length;A<P;A++){const y=Array.isArray(E[A])?E[A]:[E[A]];for(let M=0,R=y.length;M<R;M++){const X=y[M],B=Array.isArray(X.value)?X.value:[X.value];for(let q=0,Y=B.length;q<Y;q++){const $=B[q],j=v($),G=S%L,ae=G%j.boundary,D=G+ae;S+=ae,D!==0&&L-D<j.storage&&(S+=L-D),X.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=S,S+=j.storage}}}const T=S%L;return T>0&&(S+=L-T),w.__size=S,w.__cache={},this}function v(w){const E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function p(w){const E=w.target;E.removeEventListener("dispose",p);const S=a.indexOf(E.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function h(){for(const w in r)n.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:l,update:c,dispose:h}}class ru{constructor(e={}){const{canvas:t=Hd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,h=null;const w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this.toneMapping=Xn,this.toneMappingExposure=1;const S=this;let L=!1,T=0,A=0,P=null,y=-1,M=null;const R=new nt,X=new nt;let B=null;const q=new ke(0);let Y=0,$=t.width,j=t.height,G=1,ae=null,D=null;const ee=new nt(0,0,$,j),fe=new nt(0,0,$,j);let ve=!1;const W=new Pa;let te=!1,re=!1;const se=new it,Ce=new it,De=new k,ze=new nt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function pt(){return P===null?G:1}let F=i;function Wt(x,U){return t.getContext(x,U)}try{const x={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xa}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",de,!1),F===null){const U="webgl2";if(F=Wt(U,x),F===null)throw Wt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ge,Ve,Te,lt,Ee,b,_,O,Z,Q,K,ye,ue,me,$e,ne,ge,Ae,Re,_e,We,Oe,st,I;function ce(){Ge=new sm(F),Ge.init(),Oe=new Wg(F,Ge),Ve=new Qp(F,Ge,e,Oe),Te=new Hg(F,Ge),Ve.reverseDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),lt=new lm(F),Ee=new Tg,b=new Vg(F,Ge,Te,Ee,Ve,Oe,lt),_=new tm(S),O=new rm(S),Z=new ph(F),st=new Zp(F,Z),Q=new om(F,Z,lt,st),K=new um(F,Q,Z,lt),Re=new cm(F,Ve,b),ne=new em(Ee),ye=new wg(S,_,O,Ge,Ve,st,ne),ue=new Jg(S,Ee),me=new Cg,$e=new Ug(Ge),Ae=new jp(S,_,O,Te,K,m,l),ge=new Bg(S,K,Ve),I=new Qg(F,lt,Ve,Te),_e=new Jp(F,Ge,lt),We=new am(F,Ge,lt),lt.programs=ye.programs,S.capabilities=Ve,S.extensions=Ge,S.properties=Ee,S.renderLists=me,S.shadowMap=ge,S.state=Te,S.info=lt}ce();const V=new jg(S,F);this.xr=V,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const x=Ge.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Ge.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(x){x!==void 0&&(G=x,this.setSize($,j,!1))},this.getSize=function(x){return x.set($,j)},this.setSize=function(x,U,z=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=x,j=U,t.width=Math.floor(x*G),t.height=Math.floor(U*G),z===!0&&(t.style.width=x+"px",t.style.height=U+"px"),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set($*G,j*G).floor()},this.setDrawingBufferSize=function(x,U,z){$=x,j=U,G=z,t.width=Math.floor(x*z),t.height=Math.floor(U*z),this.setViewport(0,0,x,U)},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(ee)},this.setViewport=function(x,U,z,H){x.isVector4?ee.set(x.x,x.y,x.z,x.w):ee.set(x,U,z,H),Te.viewport(R.copy(ee).multiplyScalar(G).round())},this.getScissor=function(x){return x.copy(fe)},this.setScissor=function(x,U,z,H){x.isVector4?fe.set(x.x,x.y,x.z,x.w):fe.set(x,U,z,H),Te.scissor(X.copy(fe).multiplyScalar(G).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(x){Te.setScissorTest(ve=x)},this.setOpaqueSort=function(x){ae=x},this.setTransparentSort=function(x){D=x},this.getClearColor=function(x){return x.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(x=!0,U=!0,z=!0){let H=0;if(x){let N=!1;if(P!==null){const ie=P.texture.format;N=ie===Aa||ie===Ta||ie===wa}if(N){const ie=P.texture.type,he=ie===fn||ie===fi||ie===vr||ie===Xi||ie===ya||ie===ba,xe=Ae.getClearColor(),Me=Ae.getClearAlpha(),Pe=xe.r,Ne=xe.g,Se=xe.b;he?(g[0]=Pe,g[1]=Ne,g[2]=Se,g[3]=Me,F.clearBufferuiv(F.COLOR,0,g)):(v[0]=Pe,v[1]=Ne,v[2]=Se,v[3]=Me,F.clearBufferiv(F.COLOR,0,v))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT),z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),me.dispose(),$e.dispose(),Ee.dispose(),_.dispose(),O.dispose(),K.dispose(),st.dispose(),I.dispose(),ye.dispose(),V.dispose(),V.removeEventListener("sessionstart",Ka),V.removeEventListener("sessionend",ja),Qn.stop()};function J(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const x=lt.autoReset,U=ge.enabled,z=ge.autoUpdate,H=ge.needsUpdate,N=ge.type;ce(),lt.autoReset=x,ge.enabled=U,ge.autoUpdate=z,ge.needsUpdate=H,ge.type=N}function de(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ue(x){const U=x.target;U.removeEventListener("dispose",Ue),ht(U)}function ht(x){Tt(x),Ee.remove(x)}function Tt(x){const U=Ee.get(x).programs;U!==void 0&&(U.forEach(function(z){ye.releaseProgram(z)}),x.isShaderMaterial&&ye.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,z,H,N,ie){U===null&&(U=dt);const he=N.isMesh&&N.matrixWorld.determinant()<0,xe=Zu(x,U,z,H,N);Te.setMaterial(H,he);let Me=z.index,Pe=1;if(H.wireframe===!0){if(Me=Q.getWireframeAttribute(z),Me===void 0)return;Pe=2}const Ne=z.drawRange,Se=z.attributes.position;let Ke=Ne.start*Pe,ot=(Ne.start+Ne.count)*Pe;ie!==null&&(Ke=Math.max(Ke,ie.start*Pe),ot=Math.min(ot,(ie.start+ie.count)*Pe)),Me!==null?(Ke=Math.max(Ke,0),ot=Math.min(ot,Me.count)):Se!=null&&(Ke=Math.max(Ke,0),ot=Math.min(ot,Se.count));const ct=ot-Ke;if(ct<0||ct===1/0)return;st.setup(N,H,xe,z,Me);let Ut,Je=_e;if(Me!==null&&(Ut=Z.get(Me),Je=We,Je.setIndex(Ut)),N.isMesh)H.wireframe===!0?(Te.setLineWidth(H.wireframeLinewidth*pt()),Je.setMode(F.LINES)):Je.setMode(F.TRIANGLES);else if(N.isLine){let be=H.linewidth;be===void 0&&(be=1),Te.setLineWidth(be*pt()),N.isLineSegments?Je.setMode(F.LINES):N.isLineLoop?Je.setMode(F.LINE_LOOP):Je.setMode(F.LINE_STRIP)}else N.isPoints?Je.setMode(F.POINTS):N.isSprite&&Je.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Je.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))Je.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const be=N._multiDrawStarts,vn=N._multiDrawCounts,Qe=N._multiDrawCount,Jt=Me?Z.get(Me).bytesPerElement:1,Mi=Ee.get(H).currentProgram.getUniforms();for(let zt=0;zt<Qe;zt++)Mi.setValue(F,"_gl_DrawID",zt),Je.render(be[zt]/Jt,vn[zt])}else if(N.isInstancedMesh)Je.renderInstances(Ke,ct,N.count);else if(z.isInstancedBufferGeometry){const be=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,vn=Math.min(z.instanceCount,be);Je.renderInstances(Ke,ct,vn)}else Je.render(Ke,ct)};function et(x,U,z){x.transparent===!0&&x.side===Cn&&x.forceSinglePass===!1?(x.side=Bt,x.needsUpdate=!0,Cr(x,U,z),x.side=qn,x.needsUpdate=!0,Cr(x,U,z),x.side=Cn):Cr(x,U,z)}this.compile=function(x,U,z=null){z===null&&(z=x),h=$e.get(z),h.init(U),E.push(h),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),x!==z&&x.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights();const H=new Set;return x.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ie=N.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){const xe=ie[he];et(xe,z,N),H.add(xe)}else et(ie,z,N),H.add(ie)}),E.pop(),h=null,H},this.compileAsync=function(x,U,z=null){const H=this.compile(x,U,z);return new Promise(N=>{function ie(){if(H.forEach(function(he){Ee.get(he).currentProgram.isReady()&&H.delete(he)}),H.size===0){N(x);return}setTimeout(ie,10)}Ge.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Zt=null;function _n(x){Zt&&Zt(x)}function Ka(){Qn.stop()}function ja(){Qn.start()}const Qn=new Jc;Qn.setAnimationLoop(_n),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(x){Zt=x,V.setAnimationLoop(x),x===null?Qn.stop():Qn.start()},V.addEventListener("sessionstart",Ka),V.addEventListener("sessionend",ja),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,U,P),h=$e.get(x,E.length),h.init(U),E.push(h),Ce.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W.setFromProjectionMatrix(Ce),re=this.localClippingEnabled,te=ne.init(this.clippingPlanes,re),p=me.get(x,w.length),p.init(),w.push(p),V.enabled===!0&&V.isPresenting===!0){const ie=S.xr.getDepthSensingMesh();ie!==null&&As(ie,U,-1/0,S.sortObjects)}As(x,U,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(ae,D),Xe=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Xe&&Ae.addToRenderList(p,x),this.info.render.frame++,te===!0&&ne.beginShadows();const z=h.state.shadowsArray;ge.render(z,x,U),te===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=p.opaque,N=p.transmissive;if(h.setupLights(),U.isArrayCamera){const ie=U.cameras;if(N.length>0)for(let he=0,xe=ie.length;he<xe;he++){const Me=ie[he];Ja(H,N,x,Me)}Xe&&Ae.render(x);for(let he=0,xe=ie.length;he<xe;he++){const Me=ie[he];Za(p,x,Me,Me.viewport)}}else N.length>0&&Ja(H,N,x,U),Xe&&Ae.render(x),Za(p,x,U);P!==null&&(b.updateMultisampleRenderTarget(P),b.updateRenderTargetMipmap(P)),x.isScene===!0&&x.onAfterRender(S,x,U),st.resetDefaultState(),y=-1,M=null,E.pop(),E.length>0?(h=E[E.length-1],te===!0&&ne.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function As(x,U,z,H){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)z=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)h.pushLight(x),x.castShadow&&h.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||W.intersectsSprite(x)){H&&ze.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ce);const he=K.update(x),xe=x.material;xe.visible&&p.push(x,he,xe,z,ze.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||W.intersectsObject(x))){const he=K.update(x),xe=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ze.copy(x.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ze.copy(he.boundingSphere.center)),ze.applyMatrix4(x.matrixWorld).applyMatrix4(Ce)),Array.isArray(xe)){const Me=he.groups;for(let Pe=0,Ne=Me.length;Pe<Ne;Pe++){const Se=Me[Pe],Ke=xe[Se.materialIndex];Ke&&Ke.visible&&p.push(x,he,Ke,z,ze.z,Se)}}else xe.visible&&p.push(x,he,xe,z,ze.z,null)}}const ie=x.children;for(let he=0,xe=ie.length;he<xe;he++)As(ie[he],U,z,H)}function Za(x,U,z,H){const N=x.opaque,ie=x.transmissive,he=x.transparent;h.setupLightsView(z),te===!0&&ne.setGlobalState(S.clippingPlanes,z),H&&Te.viewport(R.copy(H)),N.length>0&&Ar(N,U,z),ie.length>0&&Ar(ie,U,z),he.length>0&&Ar(he,U,z),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ja(x,U,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new Yn(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Sr:fn,minFilter:di,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));const ie=h.state.transmissionRenderTarget[H.id],he=H.viewport||R;ie.setSize(he.z,he.w);const xe=S.getRenderTarget();S.setRenderTarget(ie),S.getClearColor(q),Y=S.getClearAlpha(),Y<1&&S.setClearColor(16777215,.5),S.clear(),Xe&&Ae.render(z);const Me=S.toneMapping;S.toneMapping=Xn;const Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),te===!0&&ne.setGlobalState(S.clippingPlanes,H),Ar(x,z,H),b.updateMultisampleRenderTarget(ie),b.updateRenderTargetMipmap(ie),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Se=0,Ke=U.length;Se<Ke;Se++){const ot=U[Se],ct=ot.object,Ut=ot.geometry,Je=ot.material,be=ot.group;if(Je.side===Cn&&ct.layers.test(H.layers)){const vn=Je.side;Je.side=Bt,Je.needsUpdate=!0,Qa(ct,z,H,Ut,Je,be),Je.side=vn,Je.needsUpdate=!0,Ne=!0}}Ne===!0&&(b.updateMultisampleRenderTarget(ie),b.updateRenderTargetMipmap(ie))}S.setRenderTarget(xe),S.setClearColor(q,Y),Pe!==void 0&&(H.viewport=Pe),S.toneMapping=Me}function Ar(x,U,z){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ie=x.length;N<ie;N++){const he=x[N],xe=he.object,Me=he.geometry,Pe=H===null?he.material:H,Ne=he.group;xe.layers.test(z.layers)&&Qa(xe,U,z,Me,Pe,Ne)}}function Qa(x,U,z,H,N,ie){x.onBeforeRender(S,U,z,H,N,ie),x.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),N.onBeforeRender(S,U,z,H,x,ie),N.transparent===!0&&N.side===Cn&&N.forceSinglePass===!1?(N.side=Bt,N.needsUpdate=!0,S.renderBufferDirect(z,U,H,N,x,ie),N.side=qn,N.needsUpdate=!0,S.renderBufferDirect(z,U,H,N,x,ie),N.side=Cn):S.renderBufferDirect(z,U,H,N,x,ie),x.onAfterRender(S,U,z,H,N,ie)}function Cr(x,U,z){U.isScene!==!0&&(U=dt);const H=Ee.get(x),N=h.state.lights,ie=h.state.shadowsArray,he=N.state.version,xe=ye.getParameters(x,N.state,ie,U,z),Me=ye.getProgramCacheKey(xe);let Pe=H.programs;H.environment=x.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(x.isMeshStandardMaterial?O:_).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,Pe===void 0&&(x.addEventListener("dispose",Ue),Pe=new Map,H.programs=Pe);let Ne=Pe.get(Me);if(Ne!==void 0){if(H.currentProgram===Ne&&H.lightsStateVersion===he)return tl(x,xe),Ne}else xe.uniforms=ye.getUniforms(x),x.onBeforeCompile(xe,S),Ne=ye.acquireProgram(xe,Me),Pe.set(Me,Ne),H.uniforms=xe.uniforms;const Se=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Se.clippingPlanes=ne.uniform),tl(x,xe),H.needsLights=Qu(x),H.lightsStateVersion=he,H.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.lightProbe.value=N.state.probe,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.directionalShadowMap.value=N.state.directionalShadowMap,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotShadowMap.value=N.state.spotShadowMap,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMap.value=N.state.pointShadowMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ne,H.uniformsList=null,Ne}function el(x){if(x.uniformsList===null){const U=x.currentProgram.getUniforms();x.uniformsList=ds.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function tl(x,U){const z=Ee.get(x);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Zu(x,U,z,H,N){U.isScene!==!0&&(U=dt),b.resetTextureUnits();const ie=U.fog,he=H.isMeshStandardMaterial?U.environment:null,xe=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ki,Me=(H.isMeshStandardMaterial?O:_).get(H.envMap||he),Pe=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ne=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!z.morphAttributes.position,Ke=!!z.morphAttributes.normal,ot=!!z.morphAttributes.color;let ct=Xn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ct=S.toneMapping);const Ut=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Je=Ut!==void 0?Ut.length:0,be=Ee.get(H),vn=h.state.lights;if(te===!0&&(re===!0||x!==M)){const Xt=x===M&&H.id===y;ne.setState(H,x,Xt)}let Qe=!1;H.version===be.__version?(be.needsLights&&be.lightsStateVersion!==vn.state.version||be.outputColorSpace!==xe||N.isBatchedMesh&&be.batching===!1||!N.isBatchedMesh&&be.batching===!0||N.isBatchedMesh&&be.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&be.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&be.instancing===!1||!N.isInstancedMesh&&be.instancing===!0||N.isSkinnedMesh&&be.skinning===!1||!N.isSkinnedMesh&&be.skinning===!0||N.isInstancedMesh&&be.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&be.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&be.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&be.instancingMorph===!1&&N.morphTexture!==null||be.envMap!==Me||H.fog===!0&&be.fog!==ie||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ne.numPlanes||be.numIntersection!==ne.numIntersection)||be.vertexAlphas!==Pe||be.vertexTangents!==Ne||be.morphTargets!==Se||be.morphNormals!==Ke||be.morphColors!==ot||be.toneMapping!==ct||be.morphTargetsCount!==Je)&&(Qe=!0):(Qe=!0,be.__version=H.version);let Jt=be.currentProgram;Qe===!0&&(Jt=Cr(H,U,N));let Mi=!1,zt=!1,er=!1;const ut=Jt.getUniforms(),ln=be.uniforms;if(Te.useProgram(Jt.program)&&(Mi=!0,zt=!0,er=!0),H.id!==y&&(y=H.id,zt=!0),Mi||M!==x){Te.buffers.depth.getReversed()?(se.copy(x.projectionMatrix),Vd(se),Wd(se),ut.setValue(F,"projectionMatrix",se)):ut.setValue(F,"projectionMatrix",x.projectionMatrix),ut.setValue(F,"viewMatrix",x.matrixWorldInverse);const Dn=ut.map.cameraPosition;Dn!==void 0&&Dn.setValue(F,De.setFromMatrixPosition(x.matrixWorld)),Ve.logarithmicDepthBuffer&&ut.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ut.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,zt=!0,er=!0)}if(N.isSkinnedMesh){ut.setOptional(F,N,"bindMatrix"),ut.setOptional(F,N,"bindMatrixInverse");const Xt=N.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),ut.setValue(F,"boneTexture",Xt.boneTexture,b))}N.isBatchedMesh&&(ut.setOptional(F,N,"batchingTexture"),ut.setValue(F,"batchingTexture",N._matricesTexture,b),ut.setOptional(F,N,"batchingIdTexture"),ut.setValue(F,"batchingIdTexture",N._indirectTexture,b),ut.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&ut.setValue(F,"batchingColorTexture",N._colorsTexture,b));const tr=z.morphAttributes;if((tr.position!==void 0||tr.normal!==void 0||tr.color!==void 0)&&Re.update(N,z,Jt),(zt||be.receiveShadow!==N.receiveShadow)&&(be.receiveShadow=N.receiveShadow,ut.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ln.envMap.value=Me,ln.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(ln.envMapIntensity.value=U.environmentIntensity),zt&&(ut.setValue(F,"toneMappingExposure",S.toneMappingExposure),be.needsLights&&Ju(ln,er),ie&&H.fog===!0&&ue.refreshFogUniforms(ln,ie),ue.refreshMaterialUniforms(ln,H,G,j,h.state.transmissionRenderTarget[x.id]),ds.upload(F,el(be),ln,b)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ds.upload(F,el(be),ln,b),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ut.setValue(F,"center",N.center),ut.setValue(F,"modelViewMatrix",N.modelViewMatrix),ut.setValue(F,"normalMatrix",N.normalMatrix),ut.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Xt=H.uniformsGroups;for(let Dn=0,Un=Xt.length;Dn<Un;Dn++){const nl=Xt[Dn];I.update(nl,Jt),I.bind(nl,Jt)}}return Jt}function Ju(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function Qu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(x,U,z){Ee.get(x.texture).__webglTexture=U,Ee.get(x.depthTexture).__webglTexture=z;const H=Ee.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||Ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,U){const z=Ee.get(x);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(x,U=0,z=0){P=x,T=U,A=z;let H=!0,N=null,ie=!1,he=!1;if(x){const Me=Ee.get(x);if(Me.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(Me.__webglFramebuffer===void 0)b.setupRenderTarget(x);else if(Me.__hasExternalTextures)b.rebindTextures(x,Ee.get(x.texture).__webglTexture,Ee.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Se=x.depthTexture;if(Me.__boundDepthTexture!==Se){if(Se!==null&&Ee.has(Se)&&(x.width!==Se.image.width||x.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(x)}}const Pe=x.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(he=!0);const Ne=Ee.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?N=Ne[U][z]:N=Ne[U],ie=!0):x.samples>0&&b.useMultisampledRTT(x)===!1?N=Ee.get(x).__webglMultisampledFramebuffer:Array.isArray(Ne)?N=Ne[z]:N=Ne,R.copy(x.viewport),X.copy(x.scissor),B=x.scissorTest}else R.copy(ee).multiplyScalar(G).floor(),X.copy(fe).multiplyScalar(G).floor(),B=ve;if(Te.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&Te.drawBuffers(x,N),Te.viewport(R),Te.scissor(X),Te.setScissorTest(B),ie){const Me=Ee.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,z)}else if(he){const Me=Ee.get(x.texture),Pe=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,z||0,Pe)}y=-1},this.readRenderTargetPixels=function(x,U,z,H,N,ie,he){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ee.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){Te.bindFramebuffer(F.FRAMEBUFFER,xe);try{const Me=x.texture,Pe=Me.format,Ne=Me.type;if(!Ve.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-H&&z>=0&&z<=x.height-N&&F.readPixels(U,z,H,N,Oe.convert(Pe),Oe.convert(Ne),ie)}finally{const Me=P!==null?Ee.get(P).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(x,U,z,H,N,ie,he){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ee.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&he!==void 0&&(xe=xe[he]),xe){const Me=x.texture,Pe=Me.format,Ne=Me.type;if(!Ve.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=x.width-H&&z>=0&&z<=x.height-N){Te.bindFramebuffer(F.FRAMEBUFFER,xe);const Se=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.bufferData(F.PIXEL_PACK_BUFFER,ie.byteLength,F.STREAM_READ),F.readPixels(U,z,H,N,Oe.convert(Pe),Oe.convert(Ne),0);const Ke=P!==null?Ee.get(P).__webglFramebuffer:null;Te.bindFramebuffer(F.FRAMEBUFFER,Ke);const ot=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Gd(F,ot,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ie),F.deleteBuffer(Se),F.deleteSync(ot),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,U=null,z=0){x.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,x=arguments[1]);const H=Math.pow(2,-z),N=Math.floor(x.image.width*H),ie=Math.floor(x.image.height*H),he=U!==null?U.x:0,xe=U!==null?U.y:0;b.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,he,xe,N,ie),Te.unbindTexture()},this.copyTextureToTexture=function(x,U,z=null,H=null,N=0){x.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],U=arguments[2],N=arguments[3]||0,z=null);let ie,he,xe,Me,Pe,Ne,Se,Ke,ot;const ct=x.isCompressedTexture?x.mipmaps[N]:x.image;z!==null?(ie=z.max.x-z.min.x,he=z.max.y-z.min.y,xe=z.isBox3?z.max.z-z.min.z:1,Me=z.min.x,Pe=z.min.y,Ne=z.isBox3?z.min.z:0):(ie=ct.width,he=ct.height,xe=ct.depth||1,Me=0,Pe=0,Ne=0),H!==null?(Se=H.x,Ke=H.y,ot=H.z):(Se=0,Ke=0,ot=0);const Ut=Oe.convert(U.format),Je=Oe.convert(U.type);let be;U.isData3DTexture?(b.setTexture3D(U,0),be=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(b.setTexture2DArray(U,0),be=F.TEXTURE_2D_ARRAY):(b.setTexture2D(U,0),be=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const vn=F.getParameter(F.UNPACK_ROW_LENGTH),Qe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Jt=F.getParameter(F.UNPACK_SKIP_PIXELS),Mi=F.getParameter(F.UNPACK_SKIP_ROWS),zt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ct.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ne);const er=x.isDataArrayTexture||x.isData3DTexture,ut=U.isDataArrayTexture||U.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){const ln=Ee.get(x),tr=Ee.get(U),Xt=Ee.get(ln.__renderTarget),Dn=Ee.get(tr.__renderTarget);Te.bindFramebuffer(F.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Un=0;Un<xe;Un++)er&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(x).__webglTexture,N,Ne+Un),x.isDepthTexture?(ut&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,N,ot+Un),F.blitFramebuffer(Me,Pe,ie,he,Se,Ke,ie,he,F.DEPTH_BUFFER_BIT,F.NEAREST)):ut?F.copyTexSubImage3D(be,N,Se,Ke,ot+Un,Me,Pe,ie,he):F.copyTexSubImage2D(be,N,Se,Ke,ot+Un,Me,Pe,ie,he);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ut?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(be,N,Se,Ke,ot,ie,he,xe,Ut,Je,ct.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(be,N,Se,Ke,ot,ie,he,xe,Ut,ct.data):F.texSubImage3D(be,N,Se,Ke,ot,ie,he,xe,Ut,Je,ct):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Se,Ke,ie,he,Ut,Je,ct.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Se,Ke,ct.width,ct.height,Ut,ct.data):F.texSubImage2D(F.TEXTURE_2D,N,Se,Ke,ie,he,Ut,Je,ct);F.pixelStorei(F.UNPACK_ROW_LENGTH,vn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Jt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Mi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt),N===0&&U.generateMipmaps&&F.generateMipmap(be),Te.unbindTexture()},this.copyTextureToTexture3D=function(x,U,z=null,H=null,N=0){return x.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,x=arguments[2],U=arguments[3],N=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,U,z,H,N)},this.initRenderTarget=function(x){Ee.get(x).__webglFramebuffer===void 0&&b.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?b.setTextureCube(x,0):x.isData3DTexture?b.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?b.setTexture2DArray(x,0):b.setTexture2D(x,0),Te.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,Te.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}class Da{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new Da(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ia extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class e0 extends Lt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Vt,u=Vt,f,d){super(null,a,o,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ql extends bt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ni=new it,ec=new it,jr=[],tc=new gi,t0=new it,ar=new Et,lr=new Zi;class Ua extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ql(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,t0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ni),tc.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(tc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ni),lr.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(i),e.ray.intersectsSphere(lr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ni),ec.multiplyMatrices(i,Ni),ar.matrixWorld=ec,ar.raycast(e,jr);for(let a=0,o=jr.length;a<o;a++){const l=jr[a];l.instanceId=s,l.object=this,t.push(l)}jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new e0(new Float32Array(r*this.count),r,this.count,Ea,hn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Na extends Ji{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nc=new it,ra=new Ca,Zr=new Zi,Jr=new k;class su extends vt{constructor(e=new an,t=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(r),Zr.radius+=s,e.ray.intersectsSphere(Zr)===!1)return;nc.copy(r).invert(),ra.copy(e.ray).applyMatrix4(nc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=d,v=m;g<v;g++){const p=c.getX(g);Jr.fromBufferAttribute(f,p),ic(Jr,p,l,r,e,t,this)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=d,v=m;g<v;g++)Jr.fromBufferAttribute(f,g),ic(Jr,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ic(n,e,t,i,r,s,a){const o=ra.distanceSqToPoint(n);if(o<t){const l=new k;ra.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class n0 extends Lt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Er extends Ji{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fa extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ou extends Fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ro=new it,rc=new k,sc=new k;class au{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(rc),sc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sc),t.updateMatrixWorld(),ro.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ro),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const oc=new it,cr=new k,so=new k;class i0 extends au{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),cr.setFromMatrixPosition(e.matrixWorld),i.position.copy(cr),so.copy(i.position),so.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(so),i.updateMatrixWorld(),r.makeTranslation(-cr.x,-cr.y,-cr.z),oc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc)}}class sa extends Fa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new i0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class r0 extends au{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lu extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new r0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ac=new it;class s0{constructor(e,t,i=0,r=1/0){this.ray=new Ca(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ac.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ac),this}intersectObject(e,t=!0,i=[]){return oa(e,this,i,t),i.sort(lc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)oa(e[r],this,i,t);return i.sort(lc),i}}function lc(n,e){return n.distance-e.distance}function oa(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)oa(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xa);const Pt={dayMs:7200*1e3,seasonDays:12,dawnHour:5,startHour:16.75,offlineCapMs:480*60*1e3,offlineIgnoreMs:180*1e3},we={floorMs:15e4,bossFloorMs:2e5,understreetMs:18e4,marchMs:2e4,returnMs:25e3,flareMs:5e4,courierFastMs:8e3,courierSlowMs:7e4,upgradeMs:45e3,restMs:9e4,recruitMs:720*1e3,foodEveryMs:9e4,runnerCost:12,rescueCost:36,mercCost:22,healerGold:8,scoutCost:6,recruitCost:36,startGold:12,tavernGoldPerDay:4,foodCapBase:6,heroCap:12,maxLevel:12,maxGuildLevel:4,ledgerCap:80,partyCapBase:1};function cu(n,e){const t=4+n;return e?t:Math.max(2,Math.ceil(t*.4))}function aa(n){return 70+(n-1)*48}function o0(n){return[0,24,60,120][n]??999}const oe={nightThreat:1.2,nightLoot:1.12,nightIncome:1.35,snowDelve:1.1,winterThreat:1.08,summerSell:1.1,autumnFood:1.35,autumnMealCost:.75,springRecruit:.85,springRecruitTime:.75,winterIncome:1.25,nudgeUp:.15,reachGap:.35,forgeMarketSell:1.08,hearthRest:.85,copeFloor:.55,retreatKeep:.55,retreatMinGold:2,noFoodPower:.84,hungryMorale:6,masteryEvery:5,masteryLoot:.05,craftMasteryOre:1,rainCourier:1.45,snowCourier:1.7,stormCourier:1.85,fogCourier:1.15,cloudyCourier:1.05,rainIncome:1.25,snowIncome:1.35,stormIncome:1.4,fogThreat:1.1,stormThreat:1.12,rainThreat:1.05,marketLevelSell:.06,swiftCourier:.85,ropeRescue:.8,guildRescue:.9,burrowRescue:.75,foodHealMorale:8,potionHeal:.4,gearPower:6,mercPower:8,scoutLoot:.1,pushInjury:.2,pushLoot:.4,trustHp:.2,trustFloors:2,leaveHaul:.3,retreatHaul:.45,supportLeave:.15,runnerSupplies:3,cartSupplies:1,runnerLoot:.12,cartLoot:.05,loyalInjury:.72,gloryBoss:1.15,glorySkip:.82,greedyLoot:1.22,tinkererThreat:.88,ratwiseLoot:1.12,packratExtra:.35,lockearSpeed:1.1,limpSpeed:1.12},a0=["spring","summer","autumn","winter"],l0={spring:{name:"Spring",note:"Recruits come cheaper, and the street smells like wet stone and yeast."},summer:{name:"Summer",note:"A small market festival. Buyers pay a little more and stay later."},autumn:{name:"Autumn",note:"Harvest week. Meals are cheaper and the larder fills faster."},winter:{name:"Winter",note:"The tavern is busy. The Cellars are slick and pay the risk."}},c0={clear:{name:"Clear",note:"A hard, bright sky. Couriers make good time."},cloudy:{name:"Cloudy",note:"Low cloud on the old roofs. Nothing unkind."},rain:{name:"Rain",note:"Couriers slow down. The tavern does better trade."},fog:{name:"Fog",note:"The gate is a rumour until you are standing in it."},snow:{name:"Snow",note:"Supply runs drag. Chimneys earn their keep."},storm:{name:"Storm",note:"Nobody hurries a cart in this. The tavern is full."}},u0={spring:{clear:4,cloudy:3,rain:3,fog:1,snow:0,storm:0},summer:{clear:5,cloudy:2,rain:2,fog:0,snow:0,storm:1},autumn:{clear:2,cloudy:3,rain:3,fog:2,snow:0,storm:1},winter:{clear:1,cloudy:3,rain:0,fog:1,snow:4,storm:1}};function ys(n){return(n%Pt.dayMs+Pt.dayMs)%Pt.dayMs/Pt.dayMs*24}function sn(n){const e=n-Pt.dawnHour/24*Pt.dayMs;return Math.floor(e/Pt.dayMs)}function ka(n){return Math.floor(sn(n)/Pt.seasonDays)}function on(n){const e=ka(n);return a0[(e%4+4)%4]}function bs(n){const e=ys(n);return e>=18||e<Pt.dawnHour}function d0(n,e){const t=ys(n);let i=e-t;return i<.02&&(i+=24),i/24*Pt.dayMs}function h0(n){const e=ys(n),t=Math.floor(e),i=Math.floor((e-t)*60);return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}const Tn=.16,f0=new jn(1,1,1),cc=new Map,ur=new vt,uc=new ke;function Ye(n,e,t,i,r,s,a,o,l={}){r<=0||s<=0||a<=0||n.push({x:e,y:t,z:i,w:r,h:s,d:a,color:o,roughness:.82,metalness:.02,...l})}function uu(n){const e=`${n.color}|${n.emissive??0}|${n.intensity??1}|${n.roughness??.82}|${n.metalness??.02}`,t=cc.get(e);if(t)return t;const i=new Er({color:n.color,roughness:n.roughness??.82,metalness:n.metalness??.02,emissive:n.emissive??0,emissiveIntensity:n.emissive?n.intensity??1:0});return cc.set(e,i),i}function oo(n,e=Tn){const t=new Map;for(const r of n){const s=`${r.emissive??0}|${r.intensity??1}|${r.roughness??.82}|${r.metalness??.02}`,a=t.get(s);a?a.push(r):t.set(s,[r])}const i=new wt;for(const r of t.values()){const s=r[0],a=uu({...s,color:16777215}),o=new Ua(f0,a,r.length);r.forEach((l,c)=>{ur.position.set((l.x+l.w/2)*e,(l.y+l.h/2)*e,(l.z+l.d/2)*e),ur.scale.set(l.w*e,l.h*e,l.d*e),ur.rotation.set(0,0,0),ur.updateMatrix(),o.setMatrixAt(c,ur.matrix),uc.setHex(l.color),o.setColorAt(c,uc)}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.frustumCulled=!1,i.add(o)}return i}const Oa=["guild","tavern","alchemist","forge","market","shrine","gate"],xr={guild:{id:"guild",name:"Guild hall",blurb:"A leaky hall, a lantern, and the book where the street keeps its names.",maxLevel:3,gold:[0,0,45,100],materials:[{},{},{},{ore:3}]},tavern:{id:"tavern",name:"Tavern",blurb:"Meals, a few stools, and the only reliable income when the Cellars are quiet.",maxLevel:3,gold:[0,0,36,80],materials:[{},{},{},{mushroom:2}]},alchemist:{id:"alchemist",name:"Alchemist",blurb:"A plot for a brewer from the marshes. The ground is still sour.",maxLevel:3,gold:[0,90,140,200],materials:[{},{slime:6},{},{}],locked:!0,lockNote:"A brewer comes once the rusted crown is in the hall and the market has been raised."},forge:{id:"forge",name:"Forge",blurb:"Turns cellar ore and salvaged leather into blades and coats.",maxLevel:3,gold:[0,32,84,140],materials:[{},{ore:2},{ore:4},{ore:4,hinge:2}]},market:{id:"market",name:"Market",blurb:"Sells what the Cellars cough up. Prices can be nudged, never must be.",maxLevel:3,gold:[0,0,48,110],materials:[{},{},{},{}]},shrine:{id:"shrine",name:"Old shrine",blurb:"A locked plot where the stone still hums if you put a hand on it.",maxLevel:2,gold:[0,80,140],materials:[{},{hinge:3},{}],locked:!0,lockNote:"The stone answers when three living heroes are in the book and one of them has reached level 4."},gate:{id:"gate",name:"Cellar gate",blurb:"The stair down into the Drowned Cellars. Parties leave from here.",maxLevel:1,gold:[0,0],materials:[{},{}]}},p0=[{a:"guild",b:"tavern",name:"Shared hearth",detail:"Heroes rest a little faster between these two doors."},{a:"forge",b:"market",name:"Trade heat",detail:"The market pays a little more while the forge is lit."}],Dt=[8024680,6972250,9208952,6182992,9866884],Ba=[15391940,15984594,14535082,16248802,13811360],la=[6962212,5910552,8014382,4859924,9065524],m0=[9191476,8008744,10112058,6958116,10769984],g0=[4090428,5143624,3103282],_0=[4863012,4008476,5914672],v0=12044500,x0=16738850,wr={guild:{w:22,d:14,h:26},tavern:{w:22,d:14,h:28},alchemist:{w:18,d:12,h:24},forge:{w:18,d:12,h:24},market:{w:18,d:12,h:16},shrine:{w:16,d:12,h:24},gate:{w:18,d:16,h:20}},mt=(()=>{const n=[];let e=0;for(const t of Oa){const i=wr[t].w*Tn+.2;n.push({id:t,x:e,w:i}),e+=i+.7}return n})(),Qr=mt[mt.length-1].x+mt[mt.length-1].w+8;function M0(n,e,t,i){const r=Math.abs(Math.sin(e*12.9898+t*78.233+i*37.719)*43758.5453),s=r-Math.floor(r);return n[Math.floor(s*n.length)%n.length]}function rt(n,e,t,i,r,s,a,o,l={},c=1){const u=c*.84,f=Math.max(1,Math.round(r/c)),d=Math.max(1,Math.round(s/c)),m=Math.max(1,Math.round(a/c));for(let g=0;g<d;g++){const v=g%2===0?0:c*.45;for(let p=0;p<f;p++)for(let h=0;h<m;h++){const w=e+p*c+v;w>e+r-u*.45||Ye(n,w,t+g*c,i+h*c,u,u*.9,u,M0(o,w,g,h),l)}}}function xt(n,e,t,i,r,s,a){Ye(n,e,t,i,r,s,a,4859926,{roughness:.7})}function es(n,e,t,i,r){xt(n,e,t,i,2,2.4,.4),Ye(n,e+.35,t+.35,i+.25,1.3,1.7,.25,r?16769712:v0,r?{emissive:16762218,intensity:2.5,roughness:.3}:{roughness:.18,metalness:.08})}function gs(n,e,t,i,r){xt(n,t,i,r,.4,1.6,.4),Ye(n,t-.15,i+1.5,r-.15,.7,.8,.7,16773572,{emissive:16756816,intensity:2.8,roughness:.25}),e.push({x:t+.2,y:i+1.9,z:r+.2,color:16756832,intensity:5,distance:7})}function za(n,e,t,i,r){rt(n,e,t,i,2.2,r,2.2,Dt),Ye(n,e-.2,t+r,i-.2,2.6,.4,2.6,5130306)}function Es(n,e,t,i,r,s,a){let o=0;for(;r-o>3&&s-o>3&&o<8;)rt(n,e+o*.45-.4,t+o*.45,i+o*.35-.3,r-o*.9+.8,.55,s-o*.7+.6,o%2?m0:[7221288,9060404,5908512]),o+=1;a&&Ye(n,e+1,t+o*.45,i+1,Math.max(2,r-3),.4,Math.max(2,s-3),16054267,{roughness:.95})}function ca(n,e,t,i){rt(n,e,t,i,1.2,3.5,.6,g0),Ye(n,e+.2,t+3.2,i,.8,.8,.5,4028992)}function du(n,e,t,i){xt(n,e,t,i,.45,5,.5),xt(n,e+3.1,t,i,.45,5,.5),xt(n,e,t+4.6,i,3.6,.45,.5),Ye(n,e+.7,t+4.2,i,.7,.45,.45,5916212),Ye(n,e+2.2,t+4.2,i,.7,.45,.45,5916212),Ye(n,e+.5,t,i+.1,2.6,4.2,.15,3810326)}function S0(n,e,t,i,r){rt(n,0,0,i-.7,e,4,.7,Dt,{},.5),rt(n,0,0,0,.7,4,i,Dt),rt(n,e-.7,0,0,.7,4,i,Dt),rt(n,0,4,i-.7,e,t-4,.7,r,{},.5),rt(n,0,4,0,.7,t-4,i,r),rt(n,e-.7,4,0,.7,t-4,i,r);for(const s of[.2,e*.33,e*.66,e-.8])xt(n,s,4,i-.15,.45,t-4,.4);for(const s of[4,t*.62,t-1])xt(n,0,s,i-.1,e,.38,.38)}function Ha(n,e,t){rt(n,1,0,t+.2,1.3,1.5,1.3,la),Ye(n,1.15,1.4,t+.35,1,.3,1,6964784),rt(n,e-2.6,0,t+.4,1.4,1.1,1.4,[6968128,5916212,8020040])}function y0(n){const e=wr[n],t=[];rt(t,0,0,0,e.w,.6,e.d,_0),rt(t,1,.4,1,e.w-2,.5,4,[2761752,3812384]);const i=e.w*.5;return xt(t,i,.6,e.d-2,.4,5,.4),Ye(t,i-1.6,4.6,e.d-2.1,3.6,2.2,.25,15193e3),xt(t,i-1.7,4.4,e.d-2.15,3.8,.2,.3),xt(t,i-1.7,6.6,e.d-2.15,3.8,.2,.3),{stamps:t,lamps:[]}}function b0(n){const e=wr[n],t=[];for(const[i,r]of[[0,0],[e.w-.4,0],[0,e.d-.4],[e.w-.4,e.d-.4]])xt(t,i,0,r,.35,e.h*.7,.35);return xt(t,0,e.h*.35,e.d-.3,e.w,.3,.3),xt(t,0,e.h*.6,e.d-.3,e.w,.3,.3),{stamps:t,lamps:[]}}function Ga(n,e,t,i,r,s,a){const o=[],l=12+t*6;return S0(o,n,l,e,a),du(o,n*.5-1.8,.4,e-.05),es(o,2,5.5,e-.1,i),es(o,n-4.5,5.5,e-.1,i),t>=2&&(es(o,2,10.5,e-.1,i),es(o,n-4.5,10.5,e-.1,i)),Es(o,0,l,0,n,e,r),za(o,n-4,l,2,t>=2?5:3.5),gs(o,s,n*.5-2.6,3.2,e+.2),ca(o,.2,1,e-.2),ca(o,n-1.6,2,e-.3),Ha(o,n,e),o}function E0(n,e,t){const i=[],r=Ga(22,14,n>=3?3:n,e,t,i,n>=3?Dt:Ba);return n>=2&&rt(r,18,8,12,1,6,.4,[9252912,10697784]),{stamps:r,lamps:i}}function w0(n,e,t){const i=[],r=Ga(22,14,n,e,t,i,Ba);if(xt(r,3.2,7.2,14.2,.3,.3,1.4),Ye(r,2.2,6.2,15.2,3.4,2.1,.18,3810840),n>=2)for(let s=0;s<8;s++)Ye(r,4+s*1.1,4.2,14.3,1,.35,2.4,s%2?9252912:15786700);return{stamps:r,lamps:i}}function T0(n,e,t){const i=[],r=Ga(18,12,n,e,t,i,[14207140,13351058,15128244]);return Ye(r,13,3,12.2,.6,1.4,.5,2910792,{emissive:1923640,intensity:.8,roughness:.2}),Ye(r,14.2,2.6,12.2,.6,1.8,.5,3836504,{emissive:3800986,intensity:.7,roughness:.2}),n>=3&&Ye(r,7,16,5,2,2,2,9425064,{emissive:4652976,intensity:1.1,roughness:.2}),{stamps:r,lamps:i}}function A0(n,e,t){const i=[],r=[],s=7+n*3;return rt(i,0,0,11.2,18,s,.8,Dt,{},.5),rt(i,0,0,0,.8,s,12,Dt),rt(i,17.2,0,0,.8,s,12,Dt),Ye(i,5.5,1.5,11.2,6,4.5,.4,1709588),Ye(i,6.4,2,11.5,4.2,3.2,.3,x0,{emissive:16730640,intensity:e?3.2:2.4,roughness:.4}),r.push({x:8.5,y:4,z:12,color:16738858,intensity:12,distance:9}),za(i,12,s,2,6+n),n>=2&&Es(i,0,s,0,12,12,t),Ye(i,2,1.2,12,1.6,.8,1.2,3817028,{metalness:.5,roughness:.35}),Ha(i,18,12),{stamps:i,lamps:r}}function C0(n,e,t){const i=[],r=[];rt(i,0,0,0,18,2,10,la),rt(i,1,2,2,16,3,6,Ba),xt(i,.4,2,8,.4,6,.4),xt(i,17.2,2,8,.4,6,.4);const s=n>=3?16:12;for(let a=0;a<s;a++)Ye(i,1+a,6.2,7,.95,.4,4,a%2?9252912:15984336);return t&&Ye(i,1,6.6,7,s,.25,4,16251903,{roughness:1}),Ye(i,3,3,8.2,.5,1.4,.45,2910792,{roughness:.2,emissive:1325096,intensity:e?.9:.35}),Ye(i,4.2,3,8.2,.5,1.6,.45,9056312,{roughness:.25}),Ye(i,5.4,2.8,8.2,.5,1.8,.45,2382392,{roughness:.2}),rt(i,12,2,5,2.2,2,2.2,la),gs(i,r,1.2,2.2,9),n>=2&&Ha(i,18,10),{stamps:i,lamps:r}}function R0(n,e,t){const i=[],r=[],s=n>=2?16:11;return rt(i,1,0,10,14,s,.8,Dt,{},.5),rt(i,1,0,1,.8,s,10,Dt),rt(i,14.2,0,1,.8,s,10,Dt),du(i,6,.4,10.2),Ye(i,7.4,3.2,11.2,.8,1.4,.3,16769704,{emissive:16756816,intensity:e?2.2:1.2}),r.push({x:7.8,y:4,z:11.5,color:16760960,intensity:4,distance:6}),Es(i,1,s,1,14,10,t),ca(i,1.2,1,9),n>=2&&za(i,6,s,4,5),{stamps:i,lamps:r}}function P0(n,e){const t=[],i=[];rt(t,0,0,2,5,12,8,Dt),rt(t,13,0,2,5,12,8,Dt),rt(t,4,10,2,10,2.2,8,Dt),xt(t,6,1,9,.35,8,.35),xt(t,11.6,1,9,.35,8,.35),xt(t,6,5,9,6,.3,.3);for(let r=0;r<7;r++)rt(t,4,-r*.7,11+r*1.5,10,.6,1.6,r%2?Dt:[9077368,7235422]);return Ye(t,4,-4.6,21,10,.4,2,1710102),Es(t,1,12,2,16,8,e),gs(t,i,1.2,6,9),gs(t,i,16,6,9),n&&Ye(t,8,8,9.2,1.4,.6,.3,16769712,{emissive:16756832,intensity:1.6}),{stamps:t,lamps:i}}function L0(n,e,t,i){return e<=0?y0(n):n==="guild"?E0(e,t,i):n==="tavern"?w0(e,t,i):n==="alchemist"?T0(e,t,i):n==="forge"?A0(e,t,i):n==="market"?C0(e,t,i):n==="shrine"?R0(e,t,i):P0(t,i)}const I0=[.42,.62,.82,1];function D0(n,e){const t=new DataView(n),i=m=>String.fromCharCode(t.getUint8(m),t.getUint8(m+1),t.getUint8(m+2),t.getUint8(m+3));if(i(0)!=="VOX ")throw new Error("Not a MagicaVoxel file");let r=8;const s=O0();let a=[0,0,0];const o=[],l=m=>{for(;r+12<=m;){const g=i(r),v=t.getInt32(r+4,!0),p=t.getInt32(r+8,!0),h=r+12,w=h+v,E=w+p;if(g==="SIZE")a=[t.getInt32(h,!0),t.getInt32(h+4,!0),t.getInt32(h+8,!0)];else if(g==="XYZI"){const S=t.getInt32(h,!0);for(let L=0;L<S;L++){const T=h+4+L*4;o.push({x:t.getUint8(T),y:t.getUint8(T+1),z:t.getUint8(T+2),i:t.getUint8(T+3)})}}else if(g==="RGBA")for(let S=0;S<255;S++){const L=h+S*4,T=S+1;s[T*4]=t.getUint8(L),s[T*4+1]=t.getUint8(L+1),s[T*4+2]=t.getUint8(L+2),s[T*4+3]=t.getUint8(L+3)}else if(p>0){const S=r;r=w,l(E),r=S}r=E}};l(n.byteLength);const[c,u,f]=[a[0],a[2],a[1]],d=new Uint8Array(c*u*f);for(const m of o){if(m.i===0)continue;const g=m.z,v=m.y;m.x>=c||g>=u||v>=f||(d[m.x+g*c+v*c*u]=m.i)}return{size:[c,u,f],grid:d,palette:s,emissive:new Set(e?.emissive??[])}}function U0(n){const e=[],t=[],i=[],r=[],s=[],a=[],o=[],l=[],[c,u,f]=n.size,d=[c,u,f],m=(g,v,p)=>g<0||v<0||p<0||g>=c||v>=u||p>=f?0:n.grid[g+v*c+p*c*u];for(let g=0;g<3;g++){const v=(g+1)%3,p=(g+2)%3,h=d[v],w=d[p];for(let E=0;E<=d[g];E++){const S=new Int16Array(h*w);for(let L=0;L<w;L++)for(let T=0;T<h;T++){const A=dc(g,T,L,E-1,m),P=dc(g,T,L,E,m);A!==0&&P===0?S[T+L*h]=A:P!==0&&A===0&&(S[T+L*h]=-P)}for(let L=0;L<w;L++)for(let T=0;T<h;){const A=S[T+L*h];if(A===0){T+=1;continue}let P=1;for(;T+P<h&&S[T+P+L*h]===A;)P+=1;let y=1;e:for(;L+y<w;y++)for(let M=0;M<P;M++)if(S[T+M+(L+y)*h]!==A)break e;for(let M=0;M<y;M++)for(let R=0;R<P;R++)S[T+R+(L+M)*h]=0;N0(g,v,p,T,L,E,P,y,A,n,m,e,t,i,r,s,a,o,l),T+=P}}}return{solid:hc(e,t,i,r),glow:hc(s,a,o,l)}}function dc(n,e,t,i,r){const s=[0,0,0];return s[n]=i,s[(n+1)%3]=e,s[(n+2)%3]=t,r(s[0],s[1],s[2])}function N0(n,e,t,i,r,s,a,o,l,c,u,f,d,m,g,v,p,h,w){const E=Math.abs(l),S=c.emissive.has(E),L=l>0?1:-1,T=[0,0,0];T[n]=L;const A=L>0?[[i,r],[i+a,r],[i+a,r+o],[i,r+o]]:[[i,r],[i,r+o],[i+a,r+o],[i+a,r]],P=[],y=[];for(const[Y,$]of A){const j=[0,0,0];j[n]=s,j[e]=Y,j[t]=$,P.push(j[0],j[1],j[2]);const G=S?3:F0(j[0],j[1],j[2],n,L,Y,$,i,r,u),ae=c.palette[E*4]/255,D=c.palette[E*4+1]/255,ee=c.palette[E*4+2]/255,fe=I0[G];y.push(ae*fe,D*fe,ee*fe)}const M=S?v:f,R=S?p:d,X=S?h:m,B=S?w:g,q=M.length/3;M.push(...P);for(let Y=0;Y<4;Y++)R.push(T[0],T[1],T[2]);X.push(...y),B.push(q,q+1,q+2,q,q+2,q+3)}function F0(n,e,t,i,r,s,a,o,l,c){const u=(i+1)%3,f=(i+2)%3,d=s===o?-1:1,m=a===l?-1:1,g=[n,e,t],v=[n,e,t],p=[n,e,t];g[i]+=r>0?0:-1,v[i]+=r>0?0:-1,p[i]+=r>0?0:-1,g[i]=r>0?n:n-1,v[i]=g[i],p[i]=g[i],g[u]+=d,v[f]+=m,p[u]+=d,p[f]+=m;const h=c(g[0],g[1],g[2])!==0,w=c(v[0],v[1],v[2])!==0,E=c(p[0],p[1],p[2])!==0;return h&&w?0:3-(Number(h)+Number(w)+Number(E))}function hc(n,e,t,i){return{positions:Float32Array.from(n),normals:Float32Array.from(e),colors:Float32Array.from(t),indices:Uint32Array.from(i)}}function k0(n,e){const{solid:t,glow:i}=U0(n),r=new wt;if(r.scale.setScalar(e),t.positions.length){const s=new Et(fc(t),new Er({vertexColors:!0,roughness:.68,metalness:.03}));r.add(s)}if(i.positions.length){const s=new Et(fc(i),new Ms({vertexColors:!0,toneMapped:!1}));r.add(s)}return r}function fc(n){const e=new an;return e.setAttribute("position",new bt(n.positions,3)),e.setAttribute("normal",new bt(n.normals,3)),e.setAttribute("color",new bt(n.colors,3)),e.setIndex(new bt(n.indices,1)),e}function O0(){const n=new Uint8Array(1024);for(let e=1;e<256;e++){const t=e*37&255,i=e*67&255,r=e*97&255;n[e*4]=t,n[e*4+1]=i,n[e*4+2]=r,n[e*4+3]=255}return n}const B0={tavern:{1:"buildings/tavern-1.vox"}},z0={goblin:"heroes/goblin.vox"},pc={chipped:[{file:"gear/knife.vox",socket:"handR"}],knife:[{file:"gear/knife.vox",socket:"handR"}],blade:[{file:"gear/knife.vox",socket:"handR"}],crownblade:[{file:"gear/knife.vox",socket:"handR"}],leathers:[{file:"gear/shield.vox",socket:"handL"}],mail:[{file:"gear/helmet.vox",socket:"head"},{file:"gear/shield.vox",socket:"handL"}]},ua=new Map,_s=new Map;let hu=0;function fu(){return hu}function dr(n){return ua.has(n)?_s.has(n)?_s.get(n)?"ready":"missing":"loading":"idle"}function da(n){if(ua.has(n))return;const e=G0(n);ua.set(n,e),e.then(t=>{_s.set(n,t),hu+=1,window.dispatchEvent(new Event("guild-models"))})}function ha(n){const e=_s.get(n);return e===void 0?(da(n),null):e===null?null:{group:e.object(),meta:e.meta,size:e.size}}function H0(n){const e=[],t=n.weapon?pc[n.weapon]:void 0,i=n.armour?pc[n.armour]:void 0;return t&&e.push(...t),i&&e.push(...i),e}async function G0(n){const t=`./models/${n}`;try{const i=await fetch(t);if(!i.ok)return null;const r=await i.arrayBuffer();let s={};try{const o=await fetch(t.replace(/\.vox$/,".json"));o.ok&&(s=await o.json())}catch{s={}}const a=D0(r,s);return{meta:s,size:a.size,object:()=>k0(a,1)}}catch{return null}}const hr=new vt,pu=new jn(1,1,1);function Ft(n,e){const t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function V0(n,e){const t=new wt,r=[{z:-7.5,wall:3819612,roof:2765634,lag:.1,scale:6.2,seed:1},{z:-16,wall:2766922,roof:1845302,lag:.26,scale:4.6,seed:2},{z:-28,wall:1713202,roof:1185824,lag:.44,scale:3.2,seed:3}].map(o=>{const l=W0(n,o.z,o.wall,o.roof,e,o.seed,o.scale);return t.add(l),{group:l,lag:o.lag}}),s=$0(),a=q0(n);return a.visible=e,s.add(a),t.add(s),{root:t,layers:r,sky:s,stars:a}}function W0(n,e,t,i,r,s,a){const o=[],l=[],c=[],u=[];let f=-36,d=0;for(;f<n+36;){const g=1.8+Ft(d,s)*3.6,v=Ft(d,s+4)>.94,p=(1.6+Ft(d,s+1)*a)*(v?1.65:1),h=1.5+Ft(d,s+2)*1.6;o.push([f+g/2,p/2,e,g,p,h]);const w=g*(.5+Ft(d,s+6)*.35),E=.3+Ft(d,s+7)*.7;if(l.push([f+g/2,p+E/2,e,w,E,h*.72]),Ft(d,s+8)>.6&&c.push([f+g*.72,p+E+.4,e-h*.1,.26,.85,.26]),r&&Ft(d,s+11)>.55){const S=1+Math.floor(Ft(d,s+12)*2);for(let L=0;L<S;L++){const T=f+.4+Ft(d*3+L,s)*(g-.8),A=.7+Ft(d*5+L,s+2)*Math.max(.4,p-1.4);u.push([T,A,e+h*.5+.04,.18,.28,.05])}}f+=g+.2+Ft(d,s+3)*1.8,d+=1}const m=new wt;return m.add(ao(o,t)),m.add(ao(l,i)),c.length&&m.add(ao(c,i)),u.length&&m.add(X0(u)),m}function ao(n,e){const t=new Ua(pu,new Er({color:e,roughness:1,metalness:0}),n.length);return mu(t,n),t}function X0(n){const e=new Ua(pu,new Er({color:3810324,emissive:new ke(16757082),emissiveIntensity:1.8,roughness:.45}),n.length);return mu(e,n),e}function mu(n,e){e.forEach((t,i)=>{hr.position.set(t[0],t[1],t[2]),hr.scale.set(t[3],t[4],t[5]),hr.rotation.set(0,0,0),hr.updateMatrix(),n.setMatrixAt(i,hr.matrix)}),n.instanceMatrix.needsUpdate=!0,n.frustumCulled=!1}function $0(){const n=new _i(280,100),e=new bt(new Float32Array(12),3),t=new ke(1714240),i=new ke(12886138);for(let s=0;s<2;s++)e.setXYZ(s,t.r,t.g,t.b);for(let s=2;s<4;s++)e.setXYZ(s,i.r,i.g,i.b);n.setAttribute("color",e);const r=new Et(n,new Ms({vertexColors:!0,fog:!1,depthWrite:!1}));return r.position.set(0,18,-48),r.frustumCulled=!1,r.renderOrder=-2,r}function q0(n){const t=new Float32Array(210);for(let r=0;r<70;r++)t[r*3]=-50+Ft(r,21)*(n+100),t[r*3+1]=6+Ft(r,22)*36,t[r*3+2]=-1;const i=new an;return i.setAttribute("position",new bt(t,3)),new su(i,new Na({color:16183782,size:.14,transparent:!0,opacity:.8,depthWrite:!1,sizeAttenuation:!0}))}function Y0(n,e,t){const i=n.geometry.getAttribute("color"),r=new ke(e),s=new ke(t);for(let a=0;a<2;a++)i.setXYZ(a,r.r,r.g,r.b);for(let a=2;a<4;a++)i.setXYZ(a,s.r,s.g,s.b);i.needsUpdate=!0}const An=.13,K0=new jn(1,1,1);function Le(n,e,t,i,r,s,a,o,l={}){const c=new Et(K0,uu({color:o,roughness:l.roughness??.72,metalness:l.metalness??.02,emissive:l.emissive,intensity:l.intensity}));return c.scale.set(r*An,s*An,a*An),c.position.set((e+r/2)*An,(t+s/2)*An,(i+a/2)*An),n.add(c),c}function Fi(n,e,t,i){const r=new wt;return r.position.set(e*An,t*An,i*An),n.add(r),r}function j0(n,e){return e==="goblin"?6964784:n==="striker"?9059634:n==="warden"?2899298:4020800}function Z0(n){return n==="blade"||n==="crownblade"?"sword":n==="knife"||n==="chipped"?"knife":null}function fa(n){const e=new wt,t=new wt;e.add(t);const i=Q0(n.species,n.seed),r=n.town?6968132:j0(n.classId,n.species),a=n.species==="burrowkin"||n.species==="stonebound"?4.2:3.4,o=-a/2,l=Fi(t,o+.7,3.2,0),c=Fi(t,o+a-1.5,3.2,0);Le(l,-.55,-3.1,-.55,1.1,3.1,1.1,3811874),Le(c,-.55,-3.1,-.55,1.1,3.1,1.1,3811874),Le(l,-.65,-3.5,-.7,1.3,.7,1.6,2365456),Le(c,-.65,-3.5,-.7,1.3,.7,1.6,2365456),Le(t,o,3,-1.1,a,3.2,2.2,r),Le(t,o+.3,3.1,1.05,a-.6,1.6,.25,gu(r));const u=Fi(t,o,5.6,0),f=Fi(t,o+a,5.6,0);Le(u,-1.15,-2.6,-.55,1.15,2.6,1.1,i),Le(f,0,-2.6,-.55,1.15,2.6,1.1,i);const d=a+2.2,m=-d/2;Le(t,m,6.3,-1.7,d,4.6,3.4,i),e_(t,n.species,m,d,i),t_(t,n.species,m,d,i);const g=Fi(t,0,10.6,0),v=Fi(t,0,5.2,-1.3);n.town?n.species==="goblin"&&_u(g):n_(n,g,u,f,v,r);const p=new wt;v.add(p),Le(p,-.8,0,-1.1,1.6,1.5,1.3,6965804),Le(p,-.7,1.3,-.9,1.4,.3,1,12886362,{metalness:.45,roughness:.4}),p.visible=!1,e.scale.setScalar(1.7);const h=new wt;for(h.name="proc";t.children.length;)h.add(t.children[0]);return t.add(h),J0(n,t,h,e),{root:e,setStep(w,E){const S=E?Math.sin(w):Math.sin(w*.35)*.2;l.rotation.x=S*.7,c.rotation.x=-S*.7,u.rotation.x=-S*.5,f.rotation.x=S*.5,t.position.y=Math.abs(S)*.04},setCarry(w){p.visible=w}}}function J0(n,e,t,i){if(n.town)return;const r=z0[n.species];if(!r)return;const s=()=>{if(dr(r)==="idle"&&da(r),dr(r)==="loading")return!1;if(dr(r)==="missing")return!0;const a=H0(n);for(const u of a)if(dr(u.file)==="idle"&&da(u.file),dr(u.file)==="loading")return!1;const o=ha(r);if(!o)return!0;t.visible=!1,i.scale.setScalar(1);const l=e.getObjectByName("authored");l&&e.remove(l);const c=2.15/o.size[1];o.group.scale.setScalar(c),o.group.position.set(-o.size[0]*c*.5,0,-o.size[2]*c*.5),o.group.name="authored";for(const u of a){const f=ha(u.file),d=o.meta.sockets?.[u.socket];if(!f||!d)continue;const m=f.meta.origin??[0,0,0],g=f.meta.rotation??[0,0,0];f.group.position.set(-m[0],-m[2],-m[1]);const v=new wt;v.position.set(d[0],d[2],d[1]),v.rotation.set(g[0],g[1],g[2]),v.add(f.group),o.group.add(v)}return e.add(o.group),!0};if(!s()){const a=()=>{s()&&window.removeEventListener("guild-models",a)};window.addEventListener("guild-models",a)}}function gu(n){const e=Math.max(0,(n>>16&255)-28),t=Math.max(0,(n>>8&255)-24),i=Math.max(0,(n&255)-20);return e<<16|t<<8|i}function Q0(n,e){return n==="goblin"?7252042+e%3*266240:n==="burrowkin"?9069124:n==="corvi"?2895414:n==="mirefolk"?7248456:n==="stonebound"?9277848:13803642+e%4*262656}function e_(n,e,t,i,r){const s=e==="corvi"?15778378:1709070,a=8.15,o=1.55;Le(n,t+i*.22,a,o,.7,.7,.25,s),Le(n,t+i*.62,a,o,.7,.7,.25,s),Le(n,t+i*.32,a+.35,o+.12,.22,.22,.12,16052196),Le(n,t+i*.72,a+.35,o+.12,.22,.22,.12,16052196),Le(n,t+i*.38,a-.7,o,i*.24,.22,.18,gu(r))}function t_(n,e,t,i,r){if(e==="goblin"){const s=Le(n,t-1.3,7.6,.2,1.5,2.2,.45,r),a=Le(n,t+i-.2,7.6,.2,1.5,2.2,.45,r);s.rotation.z=.7,a.rotation.z=-.7}else e==="human"?Le(n,t+.3,10.2,-1.5,i-.6,1.3,3,3810328):e==="burrowkin"?(Le(n,t+.4,8.4,-.4,i-.8,1.1,1.2,15919836),Le(n,t-.4,8.6,.1,1.1,1.2,1,r),Le(n,t+i-.7,8.6,.1,1.1,1.2,1,r),Le(n,t+i*.35,7.5,1.5,1.6,.7,1.1,4863016)):e==="corvi"?(Le(n,t+i*.35,7.6,1.6,1.3,.7,1.6,14721104),Le(n,t-.6,6.4,-.6,.5,2.4,2.4,1842726),Le(n,t+i,6.4,-.6,.5,2.4,2.4,1842726)):e==="mirefolk"?Le(n,t+.5,7.2,1.2,i-1,1.2,.4,13030554):(Le(n,t+1,7.4,.4,1.1,.5,.4,10150088,{emissive:8257504,intensity:.5}),Le(n,t+1,6.6,-1.4,1.2,1.1,.4,4876864))}function _u(n){Le(n,-3.1,-1.2,-2,6.2,1.5,4.2,5913128,{roughness:.75}),Le(n,-3.3,-2.6,-2.1,.7,2.2,3.6,4861980),Le(n,2.6,-2.6,-2.1,.7,2.2,3.6,4861980),Le(n,-2.6,-3.4,-2,5.2,2.4,.35,5913128,{roughness:.8})}function n_(n,e,t,i,r,s){(n.species==="goblin"||n.armour==="leathers"||n.classId==="scout")&&n.armour!=="mail"&&_u(e),n.armour==="mail"&&(Le(e,-2.6,-1.1,-1.8,5.2,1.5,3.8,2764340),Le(e,-2.4,-.9,-1.6,4.8,1.3,3.4,11581118,{metalness:.65,roughness:.28}),Le(t,-2.4,-4.2,-.7,.35,2.6,1.8,1711136),Le(t,-2.2,-4,-.5,2.2,2.4,.45,10134188,{metalness:.55,roughness:.32}));const o=Z0(n.weapon);if(o){const l=o==="sword"?4.2:2.6;Le(i,.15,-3.4,-.15,.7,.7,.5,2365456),Le(i,.3,-3.3-l,-.05,.28,l,.18,1711136),Le(i,.38,-3.2-l,.02,.16,l-.2,.1,n.weapon==="crownblade"?15786672:15001838,{metalness:.75,roughness:.2,emissive:n.weapon==="crownblade"?12886362:0,intensity:.35})}(n.classId==="scout"||n.armour)&&(Le(r,-.9,-.4,-1.3,.3,2.2,1.3,2365456),Le(r,-.7,-.2,-1.1,1.6,2,1.1,6964784,{roughness:.8})),(n.armour||n.species==="goblin")&&(Le(r,-1.6,.4,.15,3.2,3.2,.2,2365456),Le(r,-1.45,.55,.28,2.9,2.9,.18,s,{roughness:.82}))}const vu="guild-street-look";function qt(n,e){const t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function i_(){try{const n=localStorage.getItem(vu);if(n==="full"||n==="light")return n}catch{}return"full"}class r_{canvas;onSelect;renderer;scene=new ia;camera;raycaster=new s0;pointer=new Ze;ground=new Hn(new k(0,1,0),0);hit=new k;world=new wt;actors=new wt;sun;hemi;fill;lamps=[];fog;rt;postScene=new ia;postCam=new La(-1,1,1,-1,0,1);postMat;motes;builtKey="";roots=new Map;heroActors=new Map;towns=[];look;cam=0;velocity=0;dragging=!1;moved=!1;lastX=0;downX=0;downY=0;cssW=0;cssH=0;lastNow=0;fpsFrames=0;fpsStamp=0;city=null;cityKey="";postActive=!0;postChecked=!1;postNote="on · tilt-shift and bloom";constructor(e,t){this.canvas=e,this.onSelect=t,this.look=i_(),this.renderer=new ru({canvas:e,antialias:this.look==="full",alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=Rt,this.renderer.toneMapping=Ma,this.renderer.toneMappingExposure=1.22,this.renderer.setClearColor(1317932,1),this.camera=new Ot(36,1,.1,240),this.fog=new Da(1713203,.038),this.scene.fog=this.fog,this.scene.add(this.world,this.actors),this.hemi=new ou(14017268,5914676,.85),this.sun=new lu(16773340,1.7),this.sun.position.set(-8,14,10),this.fill=new sa(16760960,18,18,2),this.scene.add(this.hemi,this.sun,this.fill);for(let a=0;a<4;a++){const o=new sa(16756832,0,8,2);this.lamps.push(o),this.scene.add(o)}this.rt=new Yn(2,2,{type:fn,samples:0,depthBuffer:!0,stencilBuffer:!1}),this.rt.texture.colorSpace=Rt,this.rt.texture.wrapS=Rn,this.rt.texture.wrapT=Rn,this.postMat=c_();const i=new Et(new _i(2,2),this.postMat);i.frustumCulled=!1,this.postScene.add(i),this.motes=l_(this.look==="full"?90:28),this.scene.add(this.motes.points),this.seedTowns();const r=mt.find(a=>a.id==="guild"),s=mt.find(a=>a.id==="tavern");this.cam=r&&s?(r.x+s.x+s.w)*.5:4,e.style.touchAction="none",e.addEventListener("pointerdown",this.down),e.addEventListener("pointermove",this.move),e.addEventListener("wheel",this.wheel,{passive:!1}),window.addEventListener("pointerup",this.up),window.addEventListener("pointercancel",this.up),this.resize()}destroy(){this.canvas.removeEventListener("pointerdown",this.down),this.canvas.removeEventListener("pointermove",this.move),this.canvas.removeEventListener("wheel",this.wheel),window.removeEventListener("pointerup",this.up),window.removeEventListener("pointercancel",this.up),this.renderer.dispose(),this.rt.dispose()}setLook(e){this.look=e;try{localStorage.setItem(vu,e)}catch{}this.cssW=0,this.applyPostUniforms(),this.resize()}lookMode(){return this.look}postReport(){return`${this.look==="full"?"Detail":"Simple"} · ${this.postNote}`}resize(){const e=this.canvas.getBoundingClientRect(),t=Math.max(1,e.width),i=Math.max(1,e.height),r=this.look==="light"?1:Math.min(1.35,window.devicePixelRatio||1);this.renderer.setPixelRatio(r),this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.aim(),this.cssW=t,this.cssH=i,this.mountTarget(Math.floor(t*r),Math.floor(i*r)),this.clamp()}aim(){const e=Math.max(.45,this.camera.aspect||1),t=34*Math.PI/180,i=2*Math.atan(Math.tan(t/2)/e);this.camera.fov=i*180/Math.PI;const s=(e>1.05?15:e>.8?12:10.5)/2/Math.tan(t/2),a=38*Math.PI/180,o=1.55,l=4.2;this.camera.position.set(this.cam,o+Math.sin(a)*s,l+Math.cos(a)*s),this.camera.lookAt(this.cam,o,l),this.camera.updateProjectionMatrix()}nudge(e){this.velocity+=e*.35}applyPostUniforms(){this.postMat.uniforms.dof.value=this.look==="full"&&this.postActive?1:0,this.postMat.uniforms.bloom.value=this.postActive?this.look==="full"?1:.4:0}mountTarget(e,t){try{this.rt.setSize(Math.max(2,e),Math.max(2,t)),this.postChecked=!1,this.postActive=!0,this.postNote=this.look==="full"?"on · tilt-shift and bloom":"on · bloom only"}catch{this.postActive=!1,this.postNote="off · render target failed, scene drawn direct"}this.applyPostUniforms()}confirmTarget(){if(this.postChecked)return this.postActive;this.postChecked=!0;const e=this.renderer.getContext(),t=e.checkFramebufferStatus(e.FRAMEBUFFER);return t===e.FRAMEBUFFER_COMPLETE?!0:(this.postActive=!1,this.postNote=`off · framebuffer ${t}, scene drawn direct`,this.applyPostUniforms(),!1)}focus(e){const t=mt.find(i=>i.id===e);t&&(this.cam=t.x+t.w*.5,this.velocity=0,this.clamp())}frame(e,t){const i=this.lastNow?Math.min(48,t-this.lastNow):16;this.lastNow=t,this.dragging||(this.cam+=this.velocity,this.velocity*=.9,Math.abs(this.velocity)<8e-4&&(this.velocity=0),this.clamp());const r=this.canvas.getBoundingClientRect();(Math.abs(r.width-this.cssW)>1||Math.abs(r.height-this.cssH)>1)&&this.resize();const s=ys(e.timeMs),a=on(e.timeMs),o=s<5.6||s>=18.4;if(this.ensureWorld(e,o,a),this.syncCity(o),this.layoutActors(e,i),this.sky(s,a,e.weather,o),this.fill.position.set(this.cam,2.4,4.2),this.fill.intensity=o?14:6,this.drift(e,i,o),this.aim(),this.city){for(const l of this.city.layers)l.group.position.x=this.cam*l.lag;this.city.sky.position.x=this.cam}this.postActive?(this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera),this.confirmTarget()?(this.renderer.setRenderTarget(null),this.postMat.uniforms.tDiffuse.value=this.rt.texture,this.renderer.render(this.postScene,this.postCam)):(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera))):(this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)),this.noteFps(t)}noteFps(e){if(this.fpsFrames+=1,this.fpsStamp||(this.fpsStamp=e),e-this.fpsStamp<500)return;const t=Math.round(this.fpsFrames*1e3/(e-this.fpsStamp));this.canvas.dataset.fps=String(t),this.fpsFrames=0,this.fpsStamp=e}clamp(){const e=mt[0].x+1.2,t=mt[mt.length-1].x+1.4;this.cam<e&&(this.cam=e,this.velocity=0),this.cam>t&&(this.cam=t,this.velocity=0)}ensureWorld(e,t,i){const r=e.weather==="rain"||e.weather==="storm",s=e.weather==="snow",o=`${mt.map(d=>{const m=e.buildings[d.id];return`${d.id}:${m.level}:${m.upgradingTo}`}).join(",")}|${t?1:0}|${i}|${r?1:0}|${s?1:0}|${e.innName}|${fu()}`;if(o===this.builtKey){this.raise(e);return}this.builtKey=o,this.world.clear(),this.roots.clear();const l=i==="winter"||s,c=[];this.layStreet(c,r||t,s,i),this.world.add(oo(c));const u=[];for(const d of mt){const m=e.buildings[d.id],g=m.upgradingTo>0,v=g?m.upgradingTo:m.level,p=L0(d.id,v,t,l),h=new wt;h.position.x=d.x;const w=s_(d.id,v),E=w??oo(p.stamps),S=oo(b0(d.id).stamps);if(S.position.x=d.x,S.visible=g,h.add(E),this.world.add(h,S),this.roots.set(d.id,{model:h,scaffold:S}),w)u.push({x:d.x+wr[d.id].w*Tn*.32,y:1.7,z:2.7,color:16756832,intensity:7,distance:8});else for(const L of p.lamps)u.push({x:d.x+L.x*Tn,y:L.y*Tn,z:L.z*Tn,color:L.color,intensity:L.intensity,distance:L.distance});d.id==="tavern"&&v>0&&this.hangSign(e.innName,d.x)}const f=this.look==="full"?4:2;u.sort((d,m)=>m.intensity-d.intensity),this.lamps.forEach((d,m)=>{const g=u[m];if(!g||m>=f){d.intensity=0;return}d.color.setHex(g.color),d.position.set(g.x,g.y,g.z),d.intensity=g.intensity,d.distance=g.distance}),this.raise(e)}syncCity(e){const t=`${e?1:0}|${this.look}|${Math.round(Qr)}`;if(t===this.cityKey&&this.city)return;this.cityKey=t,this.city&&this.scene.remove(this.city.root);const i=V0(Qr,e&&this.look==="full");if(this.look!=="full")for(const r of i.layers)r.group.visible=!1;this.scene.add(i.root),this.city=i}raise(e){for(const t of mt){const i=this.roots.get(t.id);if(!i)continue;const r=e.buildings[t.id];if(r.upgradingTo>0){const s=Math.max(0,r.upgradeDoneAt-e.timeMs),a=1-Math.min(1,s/we.upgradeMs);i.model.scale.y=.2+.8*a,i.scaffold.visible=!0}else i.model.scale.y=1,i.scaffold.visible=!1}}hangSign(e,t){const i=a_(e);i.position.set(t+.7,1.55,2.7),this.world.add(i)}layStreet(e,t,i,r){const s=mt.find(c=>c.id==="gate"),a=Math.ceil(Qr/Tn)+8;Ye(e,-120,-.9,-80,a+280,.9,520,2367260,{roughness:.96,metalness:0}),Ye(e,-20,0,108,a+40,2.6,2.2,3946546,{roughness:.92}),Ye(e,-20,.04,104,a+40,.4,2.4,1709844,{roughness:.75});const o=t;for(let c=-8;c<a;c+=2.7)for(let u=12;u<108;u+=2.7){const f=c*Tn;if(s&&f>s.x+.3&&f<s.x+s.w-.2&&u>18&&u<40)continue;const d=qt(Math.round(c),Math.round(u)),m=i?15199990:t?5134692:d>.5?8024940:6577751;Ye(e,c,0,u,2.35,.62,2.35,m,{roughness:o?.2:.58,metalness:o?.24:.04})}const l=r==="autumn"?12876346:r==="spring"?4160058:r==="summer"?5081664:14673903;for(let c=0;c<6;c++){const u=Math.floor(qt(c,3)*a);Ye(e,u,1,12,1,1,1,l,{roughness:1})}}seedTowns(){["human","burrowkin","mirefolk","corvi"].forEach((t,i)=>{const r=fa({species:t,seed:i+2,weapon:null,armour:null,classId:"scout",town:!0});this.actors.add(r.root),this.towns.push({figure:r,key:t,x:2+i*4.5,z:4.7+i%2*.4,dir:i%2===0?1:-1,phase:i})})}layoutActors(e,t){const i=mt.find(o=>o.id==="tavern")??mt[0],r=mt.find(o=>o.id==="gate")??mt[mt.length-1],s=new Set;for(const o of e.heroes){if(o.status==="dead"||o.status==="retired")continue;s.add(o.id);const l=`${o.species}:${o.weapon??""}:${o.armour??""}:${o.classId}`;let c=this.heroActors.get(o.id);if(!c||c.key!==l){c&&this.actors.remove(c.figure.root);const f=fa({species:o.species,seed:o.seed,weapon:o.weapon,armour:o.armour,classId:o.classId});this.actors.add(f.root),c={figure:f,key:l,x:i.x,z:3.5,dir:1,phase:o.seed},this.heroActors.set(o.id,c)}const u=o_(o,e,i,r);c.figure.root.visible=!u.hidden,c.figure.root.position.set(u.x,u.y,u.z),c.figure.root.rotation.y=u.face,c.phase+=t*(u.moving?.01:.0025),c.figure.setStep(c.phase,u.moving),c.figure.setCarry(u.carry)}for(const[o,l]of this.heroActors)s.has(o)||(this.actors.remove(l.figure.root),this.heroActors.delete(o));const a=Qr-7;for(const o of this.towns)o.x+=o.dir*t*85e-5,(o.x<1.2||o.x>a)&&(o.dir*=-1),o.phase+=t*.009,o.figure.root.position.set(o.x,0,o.z),o.figure.root.rotation.y=o.dir>0?Math.PI/2:-Math.PI/2,o.figure.setStep(o.phase,!0),o.figure.setCarry(!1)}sky(e,t,i,r){const s=e>=16.5&&e<20,a=e>=5&&e<8;let o=r?2372686:s?7229042:a?15774858:8894431,l=r?4873336:s?15905930:a?16306864:16175780,c=r?12044516:s||a?16761994:16774884,u=r?.5:s?1.25:2.6;(i==="rain"||i==="storm"||i==="fog")&&(o=r?1054752:6056568,l=r?1712684:9082016,u*=i==="storm"?.35:.55),t==="winter"&&!r&&(c=14017780),t==="autumn"&&!r&&!s&&(c=16769216),this.scene.background=new ke(o),this.fog.color.setHex(l),this.city&&(Y0(this.city.sky,o,l),this.city.stars.visible=r&&i!=="rain"&&i!=="storm"),this.fog.density=i==="fog"?.055:i==="storm"?.04:r?.022:.012,this.hemi.color.setHex(r?9086152:s?14140592:16774111),this.hemi.groundColor.setHex(9069128),this.hemi.intensity=r?.7:s?.72:.45,this.sun.color.setHex(c),this.sun.intensity=u,this.renderer.toneMappingExposure=r?1.25:s?1.32:1.35,this.sun.position.set(s?10:-6,r?6:14,8)}drift(e,t,i){const r=this.motes.positions,s=r.length/3,a=e.weather==="rain"||e.weather==="storm",o=e.weather==="snow",l=mt.find(f=>f.id==="forge"),c=l&&(e.buildings.forge.level>0||e.buildings.forge.upgradingTo>0),u=this.motes.points.material;u.color.setHex(a?12044508:o?16054267:16756832),u.size=a?.09:o?.08:.055,u.opacity=a?.75:.8;for(let f=0;f<s;f++){const d=!a&&!o&&f<s*.45;let m=r[f*3],g=r[f*3+1],v=r[f*3+2];a||o?(g-=t*(o?.0015:.01),m+=t*(o?2e-4:.0012),g<0&&(g=6+qt(f,1)*3,m=this.cam-6+qt(f,2)*12,v=1+qt(f,4)*5)):d&&c&&l?(g+=t*.0018,m+=Math.sin(g*4+f)*.004,g>4.5&&(g=1.2,m=l.x+l.w*.5+(qt(f,5)-.5)*1.2,v=2.2)):(g+=t*35e-5,m+=t*15e-5,(g>5||m>this.cam+8)&&(g=.4+qt(f,6)*3,m=this.cam-5+qt(f,7)*10,v=1+qt(f,8)*4)),!i&&d&&!c&&(g=-2),r[f*3]=m,r[f*3+1]=g,r[f*3+2]=v}this.motes.points.geometry.attributes.position.needsUpdate=!0}down=e=>{this.dragging=!0,this.moved=!1,this.velocity=0,this.lastX=e.clientX,this.downX=e.clientX,this.downY=e.clientY,this.canvas.setPointerCapture?.(e.pointerId)};move=e=>{if(!this.dragging)return;const t=e.clientX-this.lastX;(Math.abs(e.clientX-this.downX)>8||Math.abs(e.clientY-this.downY)>8)&&(this.moved=!0);const i=this.worldPerPixel()*t;this.cam-=i,this.velocity=-i,this.lastX=e.clientX,this.clamp()};up=e=>{if(!this.dragging||(this.dragging=!1,this.moved))return;const t=this.canvas.getBoundingClientRect();if(this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.ground,this.hit))return;const i=mt.find(r=>this.hit.x>=r.x-.3&&this.hit.x<=r.x+r.w+.3);i&&this.onSelect(i.id)};wheel=e=>{e.preventDefault();const t=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;this.velocity+=t*this.worldPerPixel()*.35};worldPerPixel(){const t=this.camera.fov*Math.PI/180;return 2*Math.tan(t/2)*11*Math.max(.4,this.camera.aspect)/Math.max(1,this.cssW)}}function s_(n,e){const t=B0[n]?.[e];if(!t)return null;const i=ha(t);return i?(i.group.scale.setScalar(wr[n].w*Tn/i.size[0]),i.group):null}function o_(n,e,t,i){const r=e.parties.find(p=>p.heroIds.includes(n.id)),s=r?Math.max(0,r.heroIds.indexOf(n.id)):e.heroes.indexOf(n),a=t.x+.8+s%4*.48,o=5.1+s%2*.45,l=i.x+i.w*.5,c=5.3;if(!r||n.status!=="away")return{x:a,y:0,z:o,face:.2,moving:!1,carry:!1,hidden:!1};const u=r.phase!=="returning",f=r.phase==="marching"?r.travelled:r.phase==="returning"?1-r.travelled:1,d=a+(l-a)*f+s*.18,m=o+(c-o)*f;let g=0;r.phase==="marching"&&r.travelled>.78&&(g=-((r.travelled-.78)/.22)*1.3),r.phase==="returning"&&r.travelled<.22&&(g=-(1-r.travelled/.22)*1.3);const v=r.phase==="returning"&&(r.gold>0||r.loot.length>0);return{x:d,y:g,z:m,face:u?Math.PI/2:-Math.PI/2,moving:r.phase!=="delving",carry:v,hidden:r.phase==="delving"}}function a_(n){const e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d");if(t){t.fillStyle="#3a2618",t.fillRect(0,0,512,256),t.strokeStyle="#e0c48a",t.lineWidth=14,t.strokeRect(16,16,480,224),t.fillStyle="#f6edd8",t.font='600 64px "Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',t.textAlign="center",t.textBaseline="middle";const s=n.length>18?`${n.slice(0,17)}…`:n;t.fillText(s,256,136)}const i=new n0(e);return i.colorSpace=Rt,new Et(new _i(2.05,.72),new Er({map:i,roughness:.62}))}function l_(n){const e=new Float32Array(n*3);for(let r=0;r<n;r++)e[r*3]=qt(r,9)*20,e[r*3+1]=qt(r,10)*4,e[r*3+2]=1+qt(r,11)*4;const t=new an;t.setAttribute("position",new bt(e,3));const i=new su(t,new Na({color:16756832,size:.06,transparent:!0,opacity:.85,depthWrite:!1,blending:po,sizeAttenuation:!0}));return i.frustumCulled=!1,{points:i,positions:e,count:n}}function c_(){return new In({glslVersion:ea,uniforms:{tDiffuse:{value:null},bloom:{value:1},dof:{value:1}},vertexShader:`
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
        return texture(tDiffuse, clamp(uv, vec2(0.001), vec2(0.999))).rgb;
      }
      void main() {
        vec3 base = sampleAt(vUv);
        vec3 glow = vec3(0.0);
        for (int i = 0; i < 10; i++) {
          float a = float(i) * 0.628318;
          vec2 dir = vec2(cos(a), sin(a));
          vec3 near = sampleAt(vUv + dir * 0.008);
          vec3 wide = sampleAt(vUv + dir * 0.02);
          glow += max(near - vec3(0.38), 0.0);
          glow += max(wide - vec3(0.5), 0.0) * 0.65;
        }
        glow *= bloom * 0.22;
        float along = abs(vUv.y - 0.42);
        float amount = smoothstep(0.08, 0.34, along) * dof;
        vec3 soft = base;
        if (amount > 0.02) {
          float spread = 0.14 * amount;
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
        float vig = smoothstep(0.95, 0.38, length((vUv - 0.5) * vec2(1.05, 1.2)));
        color *= mix(0.62, 1.0, vig);
        fragColor = vec4(color, 1.0);
      }
    `,depthTest:!1,depthWrite:!1,toneMapped:!1})}const je={ore:{id:"ore",name:"Cellar ore",blurb:"Cold iron still wet from the stacks.",kind:"material",sell:3,buy:0,strike:0,guard:0},leather:{id:"leather",name:"Rat leather",blurb:"The tanner pretends not to know the source.",kind:"loot",sell:5,buy:0,strike:0,guard:0},slime:{id:"slime",name:"Slime jelly",blurb:"It wobbles, and it stains a bench green.",kind:"loot",sell:4,buy:0,strike:0,guard:0},hinge:{id:"hinge",name:"Old hinge",blurb:"From a door that opened onto a street nobody mapped.",kind:"loot",sell:6,buy:0,strike:0,guard:0},mushroom:{id:"mushroom",name:"Damp mushroom",blurb:"Edible, if the tavern is honest about it.",kind:"food",sell:3,buy:0,strike:0,guard:0},meal:{id:"meal",name:"Barley meal",blurb:"Thick, warm, and the reason people come in from the rain.",kind:"food",sell:2,buy:4,strike:0,guard:0},tonic:{id:"tonic",name:"Bitter tonic",blurb:"A marsh recipe. It works, and it tastes like it.",kind:"potion",sell:3,buy:6,strike:0,guard:0},oil:{id:"oil",name:"Lamp oil",blurb:"The difference between a stair and a guess.",kind:"supply",sell:2,buy:3,strike:0,guard:0},chipped:{id:"chipped",name:"Chipped knife",blurb:"The only blade that stayed when the old guild left.",kind:"weapon",sell:0,buy:0,strike:2,guard:0},knife:{id:"knife",name:"Iron knife",blurb:"Plain work from the new forge.",kind:"weapon",sell:14,buy:0,strike:4,guard:0},leathers:{id:"leathers",name:"Patched leathers",blurb:"Rat leather, double-stitched and still a bit proud.",kind:"armour",sell:12,buy:0,strike:0,guard:3},blade:{id:"blade",name:"Stout blade",blurb:"Heavy enough that a hothead will love it.",kind:"weapon",sell:26,buy:0,strike:7,guard:0},mail:{id:"mail",name:"Cellar mail",blurb:"Rings that remember being a hinge.",kind:"armour",sell:24,buy:0,strike:0,guard:6},crownblade:{id:"crownblade",name:"Crown-bit blade",blurb:"A notch in the steel from something that wore a crown.",kind:"weapon",sell:40,buy:0,strike:10,guard:0},crown:{id:"crown",name:"Rusted crown",blurb:"Stamped with a street that is not on any map of Kesh.",kind:"relic",sell:0,buy:0,strike:0,guard:0}},xu=Object.keys(je),Mu=[{id:"knife",item:"knife",forge:1,cost:{ore:2}},{id:"leathers",item:"leathers",forge:1,cost:{leather:2,ore:1}},{id:"blade",item:"blade",forge:2,cost:{ore:4,hinge:1}},{id:"mail",item:"mail",forge:2,cost:{leather:3,ore:2}},{id:"crownblade",item:"crownblade",forge:3,cost:{ore:4,hinge:2,slime:1}}];function Su(){const n={};for(const e of xu)n[e]=0;return n}const pi={scout:{id:"scout",name:"Scout",strike:7,guard:5,heart:20,grit:12,abilities:["Evade","Scout","Strike"],about:"First through a door, and often the one who comes back to tell of it."},striker:{id:"striker",name:"Striker",strike:9,guard:4,heart:18,grit:10,abilities:["Strike","Cleave","Push"],about:"Makes a short fight shorter, and a long fight expensive."},warden:{id:"warden",name:"Warden",strike:6,guard:8,heart:24,grit:11,abilities:["Guard","Anchor","Rally"],about:"Stands in the wet and lets the others work."}},u_=Object.keys(pi),yu=["","Caretaker","Keeper","Street Warden","Guildmaster"],mn={blurb:"Flooded tunnels under the old warehouses. Giant rats, slimes, and smugglers’ traps. Something down there still wears a crown.",floors:[{n:1,name:"The Wet Stairs",threat:13,gold:[2,4],note:"Rats, and steps that lie about being solid.",drops:[{id:"leather",qty:1,p:.9},{id:"ore",qty:2,p:.75},{id:"mushroom",qty:1,p:.45}]},{n:2,name:"Slime Vaults",threat:20,gold:[2,5],note:"Old casks that are no longer casks.",drops:[{id:"slime",qty:1,p:.85},{id:"ore",qty:1,p:.6},{id:"leather",qty:1,p:.4}]},{n:3,name:"Smuggler Traps",threat:26,gold:[3,5],note:"Wires at ankle height, and a hinge for every door.",drops:[{id:"hinge",qty:1,p:.6},{id:"ore",qty:2,p:.5},{id:"slime",qty:1,p:.35}]},{n:4,name:"The Drowned Stacks",threat:32,gold:[4,7],note:"Crates from a city that is not on the map.",drops:[{id:"hinge",qty:1,p:.65},{id:"leather",qty:2,p:.5},{id:"oil",qty:1,p:.4}]},{n:5,name:"The Cellar King",threat:44,gold:[8,14],boss:!0,note:"A bloated rat-thing in a rusted crown.",drops:[{id:"crown",qty:1,p:1},{id:"ore",qty:3,p:.85},{id:"hinge",qty:1,p:.5}]},{n:6,name:"The Understreet",threat:62,gold:[6,10],note:"A road the crown remembers, under the king’s stair.",drops:[{id:"ore",qty:2,p:.7},{id:"hinge",qty:1,p:.45},{id:"oil",qty:1,p:.4}]},{n:7,name:"The Broken Vault",threat:74,gold:[8,12],note:"Doors that open onto streets Kesh built over.",drops:[{id:"ore",qty:2,p:.65},{id:"slime",qty:1,p:.4},{id:"hinge",qty:1,p:.5}]},{n:8,name:"The Old Gate",threat:88,gold:[12,18],note:"The last arch before the city that fell.",drops:[{id:"ore",qty:3,p:.7},{id:"hinge",qty:2,p:.45}]}]};function bu(n){return mn.floors[Math.min(Math.max(n,1),mn.floors.length)-1]}const d_={goblin:["{name} patched the roof and did not ask what the job paid. Nobody else had stayed.","{name} was sleeping by the cold forge when you arrived, knife under one hand."],human:["{name} came up the street with a careful pack and a name that fits on a ledger line.","{name} has family in the market and a habit of counting doors."],burrowkin:["{name} talks about meals the way other people talk about weather, and will not leave a friend on a stair.","{name} arrived dusty, cheerful, and already asking where the kitchen was."],corvi:["{name} knows three rumours about you and will trade a fourth for anything shiny.","{name} perches more than sits, and notices coins before faces."],mirefolk:["{name} speaks softly, blinks slowly, and trusts a tonic more than a speech.","{name} smells faintly of marsh tea and does not mind the damp."],stonebound:["{name} answers a question after everyone else has finished a second one. Townsfolk shorten the name.","{name} remembers a street that Kesh built over, and is patient about being believed."]},ws={bold:{supply:["The lamp can wait. If you send anything, send something with an edge.","We’re going down another flight. Oil would be polite. A blade would be better."],extraction:["It’s uglier than I told you. I’m not leaving yet, but I’m saying it out loud.","Tell me to come home or tell me to finish it. Don’t tell me to be careful."],support:["If there’s a named thing on the next stair, I want another pair of hands.","A scout’s word would do. A hired arm would do better."],retreat:["Even bold has a floor it will not buy.","That was enough stair for one night."],cope:["We’ll make do. It will just be louder.","Fine. We go on with what we carried in."],home:["Back. Bruised, and not sorry.","The street looks offensively dry. I like it."]},cautious:{supply:["The oil is low and the stairs are slick. I would rather not learn what that means.","Send a meal or a tonic before the lamp starts to gutter."],extraction:["This is the part where sensible people turn around.","I can see the next landing. I do not like it."],support:["If we are going on, I want someone who has seen the next room.","A healer’s bottle would change my mind. Cheaply, I hope."],retreat:["The lamp was guttering, and that was enough of a sign.","I said I would stop, and I have stopped."],cope:["We’ll ration it. The run gets shorter, not braver.","No cart, then. We keep a wall at our backs."],home:["Home. I counted everyone twice.","Dry socks first. Stories after."]},greedy:{supply:["There’s a glint under the slime. I can reach it if the lamp holds.","Send oil. There is a chest pretending to be a rock."],extraction:["I am not dying for a chest. I am also not leaving it politely.","Say the word and we stuff our pockets on the way up."],support:["Hire me a pair of eyes. I think the good pile is past the trap.","A mercenary can carry. I’ll decide what is worth carrying."],retreat:["The next chest was not worth the teeth on it.","I have enough. Enough is a kind of courage."],cope:["We’ll take the easy pockets and leave the argument.","Less loot, then. I will complain the whole way home."],home:["I didn’t drop anything. Check if you like.","The market will pretend it isn’t interested. It is."]},loyal:{supply:["We’re sharing one tonic between too many hands.","If the cart can carry a meal, someone back here needs it more than I do."],extraction:["I’m not coming up while anyone is still on the lower step.","Get us out together, or don’t bother sorting us."],support:["Send help for the slowest of us, not the loudest.","A healer would let me stop counting breaths."],retreat:["We left as a group. That was the whole point.","No one stays behind to be brave alone."],cope:["We’ll share what’s left and keep the pace honest.","No rescue, then. We look after our own and we shorten the route."],home:["All of us. That’s the report.","Put the kettle on. I’ll sit where I can see the door."]},glory:{supply:["Keep the extra bread. If you send anything, send word of the crowned thing.","Supplies are for people who plan to wander. I plan to arrive."],extraction:["Don’t pull me off a stair I haven’t finished.","If it’s the King down there, I want the credit and the way out planned."],support:["This is the floor with a name. Send me an edge.","A scouting report before the throne room. I dislike surprises that aren’t mine."],retreat:["The story works better if I live to tell it.","That was not the stair worth a ballad."],cope:["We skip the side rooms and we still get the ending. A thinner ending.","No help, then. I’ll make it look intended."],home:["Put it in the book that I came back.","The King can wait one night. I can’t."]},hothead:{supply:["Someone ate the last meal on the stair. Send another before I start a vote.","I don’t need a lecture. I need oil and a sharper knife."],extraction:["I’m fine. The wall I hit is less fine.","If you send a rescue, tell them to keep up."],support:["Send a mercenary who doesn’t talk much.","I will start the fight. Someone else can finish the thinking."],retreat:["I’m leaving because the floor gave up, not because I did.","This is a tactical stomp back up the stairs."],cope:["We go on. Angrier, and a bit poorer.","No supplies. I’ll use enthusiasm. It has limits."],home:["Don’t start. I already know what I look like.","Tell the tavern I’m not sorry. Tell the cook I am hungry."]},tinkerer:{supply:["I need a hinge, or oil, or a very long stick. Food is a distant third.","There’s a wire I can shame if the lamp lasts another minute."],extraction:["The trap is cleverer than the rats. That’s not a comfort.","I can open this, or we can leave it closed and alive."],support:["A scout’s sketch of the next landing would save me an hour.","If you send a healer, send them with steady hands."],retreat:["I do not like a mechanism I haven’t heard the end of.","We turned back. The lock can keep its secret."],cope:["I’ll go slower and touch less. The pockets will notice.","No extra parts, then. I still have string."],home:["I brought a hinge and all my fingers.","The interesting door is still down there. That’s a promise, not a threat."]},sunny:{supply:["Still smiling, still damp. A meal would keep it that way.","We’re all right. A tonic would make us righter."],extraction:["It’s got a bit real down here. I can joke, or we can leave. Both is allowed.","Nobody is panicking. I would like that to remain true."],support:["A friendly face with a bandage would do more than a speech.","If you hire help, hire someone who laughs. The echo is grim."],retreat:["We left while everyone could still laugh about it.","Tomorrow’s stair will still be there. That’s the cheerful view."],cope:["We’ll share, we’ll sing badly, and we’ll take the smaller purse.","No cart. The company’s still good."],home:["Kettle. Stools. Us. In that order.","I told them it would be fine. Don’t make me a liar at supper."]}},ft={bold:{id:"bold",name:"Bold",dungeon:"Pushes deeper and comes home bruised more often.",request:"Calls for extraction late.",retreat:.9,loot:1,injury:1.3,speed:1.05,risk:.8,protect:0,morale:0},cautious:{id:"cautious",name:"Cautious",dungeon:"Turns back early. Rarely the one who is hurt.",request:"Asks for supplies before the lamp fails.",retreat:.42,loot:.92,injury:.55,speed:.94,risk:.15,protect:.05,morale:0},greedy:{id:"greedy",name:"Greedy",dungeon:"Finds extra loot and extra traps.",request:"Will mention a chest before a wound.",retreat:.72,loot:1.05,injury:1.12,speed:1,risk:.45,protect:0,morale:-2},loyal:{id:"loyal",name:"Loyal",dungeon:"Shields the rest of the party.",request:"Will not leave while someone is still down the stair.",retreat:.7,loot:.96,injury:.8,speed:1,risk:.4,protect:.35,morale:2},glory:{id:"glory",name:"Glory-hound",dungeon:"Hurries toward the boss and skips side rooms.",request:"Asks for support before a named fight.",retreat:.78,loot:.88,injury:1.12,speed:1.08,risk:.7,protect:0,morale:0},hothead:{id:"hothead",name:"Hothead",dungeon:"Hits hard, starts arguments, takes the ugly risks.",request:"Rarely asks until things are already loud.",retreat:.86,loot:1,injury:1.35,speed:1.1,risk:.9,protect:-.05,morale:-4},tinkerer:{id:"tinkerer",name:"Tinkerer",dungeon:"Disarms traps and moves slowly.",request:"Asks for odd bits: hinges, oil, wire.",retreat:.58,loot:1.06,injury:.7,speed:.84,risk:.3,protect:0,morale:0},sunny:{id:"sunny",name:"Sunny",dungeon:"Keeps the party’s spirits up on wet stairs.",request:"Asks for meals more than for blades.",retreat:.6,loot:1,injury:.88,speed:1,risk:.35,protect:.1,morale:8}},h_=Object.keys(ft),pa={ratwise:{id:"ratwise",name:"Rat-wise",text:"Reads vermin the way others read weather. A little more loot in the Cellars."},packrat:{id:"packrat",name:"Pack-rat",text:"Pockets an extra trinket, and sometimes the trap it sat on."},lockear:{id:"lockear",name:"Lock-ear",text:"Hears mechanisms in the walls. Fewer nasty surprises, a slower step."},kinguard:{id:"kinguard",name:"Kin-guard",text:"Steps in front of a friend without making a speech about it."},brightkettle:{id:"brightkettle",name:"Bright kettle",text:"Keeps the party talking. Morale sags more slowly."},shinyeye:{id:"shinyeye",name:"Shiny-eye",text:"Notices glints. Sometimes wanders toward them."},crownbitter:{id:"crownbitter",name:"Crown-bitter",text:"Has seen the thing in the crown, and does not joke about it."},doorfirst:{id:"doorfirst",name:"Door-first",text:"Is through the doorway before the plan is finished."}},mi={limp:{id:"limp",name:"Limping",text:"The wet stairs took a knee. The march home takes longer.",strike:0,grit:-1},cough:{id:"cough",name:"Damp cough",text:"The lungs remember the cellars.",strike:0,grit:-2},grip:{id:"grip",name:"Shaky grip",text:"A bite through the glove. The blade sits a little wrong.",strike:-1,grit:0},ear:{id:"ear",name:"Torn ear",text:"It healed crooked. They hear rats early, and bells late.",strike:-1,grit:0}},f_=Object.keys(mi);function Va(n,e,t,i){if(e<=0)return 0;n.purse+=e;const r=Math.floor(n.purse+1e-6);return r<=0?0:(n.purse-=r,n.gold+=r,n.stats.goldEarned+=r,n.today.gold+=r,i==="tavern"&&(n.today.tavern+=r),t&&i!=="sell"&&(t.gold+=r,i==="tavern"&&(t.tavern+=r)),r)}function $n(n,e){const t=Math.ceil(e);return t<=0?!0:n.gold<t?!1:(n.gold-=t,!0)}function gt(n,e){return n.stock[e]??0}function Kn(n,e,t,i){t<=0||(n.stock[e]=gt(n,e)+t,i&&(i.items[e]=(i.items[e]??0)+t),e==="crown"&&(n.loreCrown=!0))}function gn(n,e,t){return gt(n,e)<t?!1:(n.stock[e]-=t,!0)}function Eu(n){const e=["crownblade","blade","mail","knife","leathers"];for(const t of e)if(gt(n,t)>0&&(je[t].kind==="weapon"||je[t].kind==="armour"))return t;return null}const Yi={goblin:{id:"goblin",name:"Goblin",plural:"Goblins",about:"The town’s underdogs. Scrappy in tight tunnels, and loyal once the street is kind.",weight:20},human:{id:"human",name:"Human",plural:"Humans",about:"Traders and settlers. The most common faces on the street.",weight:30},burrowkin:{id:"burrowkin",name:"Burrowkin",plural:"Burrowkin",about:"Badger-like miners. Blunt, fond of meals, and slow to leave anyone behind.",weight:16},corvi:{id:"corvi",name:"Corvi",plural:"Corvi",about:"Crow-feathered scouts. Terrible gossips, and they notice anything that shines.",weight:14},mirefolk:{id:"mirefolk",name:"Mirefolk",plural:"Mirefolk",about:"Frog-like folk from the marshes. Calm, odd, and easy around potions.",weight:12},stonebound:{id:"stonebound",name:"Stonebound",plural:"Stonebound",about:"Living stone, centuries slow. Some of them remember the city under Kesh.",weight:8}},mc=Object.keys(Yi),ts={onset:["Sn","R","Gr","Z","Kr","Bl","Sk","Gn","Cr","Dr","Fr","Gl","Thr","Spl"],vowel:["i","a","u","e","o"],coda:["k","t","z","n","b","g","zz","nk","p","rk"],end:["ik","nar","ak","it","uk","niz","lik"]},fr={givenA:["Al","Mar","Bren","Ed","Hal","Jos","Lil","Ned","Pet","Sel","Tor","Wyn","Cas","Finn","Hes","Od","Merr","Stan","Kael","Bram"],givenB:["dric","en","a","ric","eth","an","ie","or","yn","iel","ow","e"],surA:["Fen","Hol","Marsh","Har","Vos","Kel","Ash","Dun","Reed","Pell","Lark","Whit","Croft","Bale"],surB:["n","t","ow","th","s","wick","ley","er","low",""]},ns={firstA:["Bram","Moss","Cob","Fern","Rud","Hazel","Dapple","Wren","Clay","Nettle","Barley","Pebble","Odge"],firstB:["ble","by","kin","wick",""],famA:["Deep","Tunnel","Root","Clay","Mud","Stone","Brier","Oak","Fern","Honey"],famB:["dig","barrow","well","paw","holt","bank","den","snout","burrow","comb"]},is={a:["Kess","Tav","Vek","Skev","Caw","Rikk","Skra","Kra","Vrix","Takk","Ska","Krik"],b:["k","rik","r","ek","ik",""]},lo={a:["Ploo","Oo","Lu","Mu","Bi","Gloo","Nee","Ya","Ruu","Wo","Moo","Loo"],b:["mi","mba","lumba","lo","ni","ba","mu","la","mbi"]},co={a:["Grath","Mor","Khel","Dun","Tor","Vel","Orth","Bhel","Amar"],b:["moreon","unn","athor","enmor","dul","orath","amun","esor","thul"]},gc={a:["Lantern","Second","Mud","Quiet","Amber","Last","Copper","Thistle","Low","Kind","Wet","Little"],b:["Watch","Kettle","Crown","Stair","Errand","Lamp","Pocket","Bell","Hearth","Cart","Door"]};function Zn(n){n.rng=n.rng+1831565813|0;let e=Math.imul(n.rng^n.rng>>>15,1|n.rng);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}function He(n,e){return e[Math.floor(Zn(n)*e.length)]}function jt(n,e){return Zn(n)<e}function wu(n,e,t){return e+Math.floor(Zn(n)*(t-e+1))}function Yt(n){const t=n.toLowerCase().replace(/[^a-z]/g,"").replace(/([a-z])\1\1+/g,"$1$1");return t?t.charAt(0).toUpperCase()+t.slice(1):"Nameless"}function p_(n){for(let e=0;e<12;e++){let t=He(n,ts.onset)+He(n,ts.vowel)+He(n,ts.coda);if(Zn(n)<.72&&(t+=He(n,ts.end)),t=Yt(t),t.length>=3&&t.length<=9)return t}return"Snik"}function m_(n){const e=Yt(He(n,fr.givenA)+He(n,fr.givenB));let t=Yt(He(n,fr.surA)+He(n,fr.surB));return t.length<3&&(t=Yt(He(n,fr.surA))),{name:`${e} ${t}`,shortName:e}}function g_(n){const e=jt(n,.45)?Yt(He(n,["Bram","Cob","Fern","Moss","Rud","Hazel"])+He(n,ns.firstB)):Yt(He(n,ns.firstA)),t=Yt(He(n,ns.famA)+He(n,ns.famB)),i=e.length>=3?e:"Bramble";return{name:`${i} ${t}`,shortName:i}}function __(n){let e=He(n,is.a)+He(n,is.b);return e.length>8&&(e=He(n,is.a)),e.length<4&&(e=`${He(n,is.a)}k`),Yt(e).slice(0,8)}function v_(n){const e=["Ploo","Oo","Gloo","Nee","Ruu","Moo","Loo"];let t=Yt((jt(n,.7)?He(n,e):He(n,lo.a))+He(n,lo.b));return/[aeiou]{2}/i.test(t)||(t=Yt(He(n,e)+He(n,lo.b))),t.length>=4?t:`${t}mi`}function x_(n){let e=He(n,co.a)+He(n,co.b);e.length<9&&(e+=He(n,co.b));const t=Yt(e),i=Yt(t.slice(0,5));return{name:t,shortName:i.length>=3?i:t.slice(0,4)}}function _c(n){return`${He(n,gc.a)} ${He(n,gc.b)}`}function Tu(n,e){return n.seq+=1,`${e}${n.seq}`}function M_(n){const e=mc.reduce((i,r)=>i+Yi[r].weight,0);let t=Zn(n)*e;for(const i of mc)if(t-=Yi[i].weight,t<=0)return i;return"human"}function vc(n,e){if(e==="goblin"){const t=p_(n);return{name:t,shortName:t}}if(e==="human")return m_(n);if(e==="burrowkin")return g_(n);if(e==="corvi"){const t=__(n);return{name:t,shortName:t}}if(e==="mirefolk"){const t=v_(n);return{name:t,shortName:t}}return x_(n)}function S_(n,e){return[...n.heroes,...n.recruits].some(t=>t.name===e)}function hs(n,e){const t=e?.species??M_(n);let i=vc(n,t);for(let u=0;u<6&&S_(n,i.name);u++)i=vc(n,t);const r=e?.classId??He(n,u_),s=e?.archetype??He(n,h_),a=pi[r],o=ft[s],l=He(n,d_[t]).replaceAll("{name}",i.name);return{id:Tu(n,"h"),name:i.name,shortName:i.shortName,species:t,archetype:s,classId:r,level:1,xp:0,strike:a.strike,guard:a.guard,heart:a.heart,hp:a.heart,grit:a.grit,morale:Math.max(20,Math.min(100,68+o.morale)),quirks:[],injuries:[],history:[],voice:l,weapon:e?.starter?"chipped":null,armour:null,status:"home",restUntil:0,record:{clears:0,retreats:0,firstDoor:0},seed:wu(n,1,999983)}}function y_(n){n.level+=1,n.classId==="striker"?n.strike+=2:n.classId==="warden"?n.guard+=2:(n.strike+=1,n.guard+=1),n.heart+=2,n.hp+=2,n.level%2===0&&(n.grit+=1)}function fs(n,e){n.history.includes(e)||(n.history.push(e),n.history.length>6&&n.history.shift())}function Jn(n,e){return n.heroes.find(t=>t.id===e)}function Wa(n,e,t=0){return{offline:n,ms:e,startedAt:t,days:0,gold:0,copeTally:{supply:0,extraction:0,support:0},tavern:0,items:{},levels:[],coped:[],copedExtra:0,injuries:[],deaths:[],moments:[],homes:[],sleeps:0,flareSpawned:!1}}function b_(n){return n.status==="home"||n.status==="away"}function Au(n,e){const t=u0[e],i=Object.entries(t),r=i.reduce((a,[,o])=>a+o,0);let s=Zn(n)*r;for(const[a,o]of i)if(s-=o,s<=0&&o>0)return a;return"clear"}function E_(n){return n==="rain"?oe.rainCourier:n==="snow"?oe.snowCourier:n==="storm"?oe.stormCourier:n==="fog"?oe.fogCourier:n==="cloudy"?oe.cloudyCourier:1}function w_(n){return n==="rain"?oe.rainIncome:n==="snow"?oe.snowIncome:n==="storm"?oe.stormIncome:1}function T_(n){return n==="fog"?oe.fogThreat:n==="storm"?oe.stormThreat:n==="rain"?oe.rainThreat:1}function Cu(n){return n.buildings.guild.level>=1&&n.buildings.tavern.level>=1}function Ru(n){return n.buildings.forge.level>=1&&n.buildings.market.level>=1}function A_(n){return p0.filter(e=>e.a==="guild"?Cu(n):e.a==="forge"?Ru(n):n.buildings[e.a].level>=1&&n.buildings[e.b].level>=1).map(e=>({name:e.name,detail:e.detail}))}function Xa(n,e){const t=je[e];if(!t.sell)return 0;let i=t.sell;const r=n.buildings.market.level;i*=1+oe.marketLevelSell*Math.max(0,r-1),on(n.timeMs)==="summer"&&(i*=oe.summerSell),Ru(n)&&(i*=oe.forgeMarketSell),i*=1+n.legacy.gold;let s=Math.max(1,Math.round(i));if(n.marketNudgeDay===sn(n.timeMs)&&n.marketMod){const a=Math.round(s*(1+n.marketMod));s=n.marketMod>0?Math.max(s+1,a):Math.max(1,Math.min(s-1,a))}return s}function Pu(n,e){const t=je[e];if(!t.buy)return 0;let i=t.buy;return e==="meal"&&on(n.timeMs)==="autumn"&&(i*=oe.autumnMealCost),Math.max(1,Math.round(i))}function Lu(n,e){const t={...e.cost};return n.stats.crafts>=oe.masteryEvery&&t.ore&&(t.ore=Math.max(1,t.ore-oe.craftMasteryOre)),t}function Iu(n,e){return e.heroIds.map(t=>Jn(n,t)).filter(t=>!!(t&&t.status!=="retired"))}function vi(n,e){return Iu(n,e).filter(t=>t.status!=="dead")}function ma(n,e){return n.some(t=>t.archetype===e)}function Du(n,e){return n.some(t=>t.quirks.includes(e))}function C_(n){const e=ft[n.archetype];let t=n.strike,i=n.guard;n.weapon&&(t+=je[n.weapon].strike),n.armour&&(i+=je[n.armour].guard);for(const s of n.injuries)t+=mi[s].strike,i+=Math.min(0,mi[s].grit);const r=.84+n.morale/100*.26;return Math.max(1,(t*1.15+i*.8+n.level*1.3)*r*(.92+e.loot*.08))}function R_(n){if(!n.length)return 0;const e=n.reduce((r,s)=>r+s.level,0)/n.length,t=n.reduce((r,s)=>{const a=s.weapon?s.weapon==="chipped"?.15:.5:0,o=s.armour?.4:0;return r+a+o},0)/n.length,i=n.reduce((r,s)=>r+s.morale,0)/n.length/100;return e+t+(i-.65)*.9}function P_(n,e){const t=vi(n,e);if(!t.length)return 0;let i=t.reduce((r,s)=>r+C_(s),0);return i+=e.mods.power,ma(t,"glory")&&e.floor>=5&&(i*=oe.gloryBoss),ma(t,"sunny")&&(i*=1.04),e.supplies.food<=0&&(i*=oe.noFoodPower),i}function L_(n,e,t){let r=mn.floors[t-1].threat;bs(n.timeMs)&&(r*=oe.nightThreat),r*=T_(n.weather),on(n.timeMs)==="winter"&&(r*=oe.winterThreat);const s=vi(n,e);(ma(s,"tinkerer")||Du(s,"lockear"))&&(r*=oe.tinkererThreat);const a=Math.max(0,t-R_(s));return r*=1+a*oe.reachGap,r}function I_(n,e){let i=mn.floors[Math.min(mn.floors.length,Math.max(1,e.floor))-1].boss?we.bossFloorMs:e.floor>5?we.understreetMs:we.floorMs;const r=vi(n,e),s=r.length?r.reduce((a,o)=>a+ft[o.archetype].speed,0)/r.length:1;return i/=Math.max(.45,s),n.weather==="snow"&&(i*=oe.snowDelve),r.some(a=>a.injuries.includes("limp"))&&(i*=oe.limpSpeed),Du(r,"lockear")&&(i*=oe.lockearSpeed),i}function D_(n){if(!n.length)return .5;let e=0;for(const t of n){let i=ft[t.archetype].retreat;t.archetype==="loyal"&&n.some(r=>r.id!==t.id&&r.hp<r.heart*.55)&&(i+=.18),e+=i}return e/n.length}function Uu(n,e,t){return!(n.safeMode||e.shield>0||t&&!e.bold)}function U_(n,e){return!n.safeMode&&e.shield<=0}function N_(n,e){const t=Math.max(1,n.buildings.tavern.level);let i=we.restMs/(.7+t*.3);return Cu(n)&&(i*=oe.hearthRest),i*=Math.max(.7,1-n.legacy.rest),e||(i*=1.65),i}function F_(n){const e=Math.max(1,n.buildings.tavern.level);let t=we.foodEveryMs/e;return on(n.timeMs)==="autumn"&&(t/=oe.autumnFood),t}function xc(n){return we.foodCapBase+Math.max(0,n.buildings.tavern.level-1)*4}function k_(n){const e=Math.max(1,n.buildings.tavern.level);let t=we.tavernGoldPerDay*(.65+e*.4);return bs(n.timeMs)&&(t*=oe.nightIncome),t*=w_(n.weather),on(n.timeMs)==="winter"&&(t*=oe.winterIncome),t*=1+n.legacy.gold,t/Pt.dayMs}function O_(n){let e=we.recruitMs;return on(n.timeMs)==="spring"&&(e*=oe.springRecruitTime),e}function Nu(n){let e=we.recruitCost;return on(n.timeMs)==="spring"&&(e*=oe.springRecruit),Math.round(e)}function Fu(n){return n.guild.level>=2&&n.stats.supplyRuns>=3}function ku(n){return n.guild.level>=3&&n.stats.extractions>=2}function B_(n,e){let t=e?we.courierFastMs:we.courierSlowMs;return t*=E_(n.weather),e&&Fu(n)&&(t*=oe.swiftCourier),t}function Ou(n,e){let t=we.rescueCost;return vi(n,e).some(r=>r.species==="burrowkin")&&(t*=oe.burrowRescue),ku(n)&&(t*=oe.ropeRescue),n.guild.level>=3&&(t*=oe.guildRescue),Math.max(4,Math.round(t))}function $a(n){return n.buildings.guild.level>=2?2:we.partyCapBase}function z_(n){return yu[n.guild.level]??"Caretaker"}function Bu(n,e){const t=xr[e],i=n.buildings[e];if(i.upgradingTo||i.level>=t.maxLevel)return null;const r=i.level+1,s=t.materials[r]??{},a=t.gold[r]??0;let o=n.gold>=a;for(const[c,u]of Object.entries(s))gt(n,c)<(u??0)&&(o=!1);const l=ga(n,e);return{next:r,gold:a,materials:s,locked:l.locked,note:l.locked?l.how:"",affordable:o&&!l.locked}}function ga(n,e){if(e==="alchemist")return{locked:!(n.loreCrown&&n.buildings.market.level>=2),how:"A brewer comes once the rusted crown is in the hall and the market has been raised to level 2."};if(e==="shrine"){const t=n.heroes.filter(r=>r.status==="home"||r.status==="away");return{locked:!(t.length>=3&&t.some(r=>r.level>=4)),how:"The stone answers when three living heroes are in the book and one of them has reached level 4."}}return{locked:!1,how:""}}function H_(n){const e=n.heroes.filter(t=>t.status==="home"||t.status==="away");if(n.stats.crafts<1)return{kicker:"Next",label:"Forge a weapon or a coat",progress:0,target:1};if(e.length<3)return{kicker:"Next",label:"Hire a third hero",progress:e.length,target:3};if(n.buildings.market.level<2)return{kicker:"Next",label:"Raise the market",progress:n.buildings.market.level,target:2};if(n.buildings.shrine.level<1){const t=!ga(n,"shrine").locked;return{kicker:"Next",label:t?"Build the old shrine":"Unlock the old shrine",progress:t?0:e.length,target:t?1:3}}if(n.buildings.alchemist.level<1){const t=!ga(n,"alchemist").locked;return{kicker:"Next",label:t?"Raise the alchemist":"Unlock the alchemist",progress:t?0:n.buildings.market.level,target:t?1:2}}return n.stats.deepest<7?{kicker:"Understreet",label:"Reach floor 7",progress:n.stats.deepest,target:7}:{kicker:"Understreet",label:"The understreet is open",progress:1,target:1}}function G_(n){const e=n.parties.length>0||n.today.runs>0;let t;e?n.buildings.forge.level<1&&!n.buildings.forge.upgradingTo?t={kicker:"Today",label:"Light the forge",progress:0,target:1}:n.today.flares<1?t={kicker:"Today",label:"Answer a flare",progress:0,target:1}:n.today.gold<18?t={kicker:"Today",label:"Earn 18 gold",progress:Math.min(18,n.today.gold),target:18}:t={kicker:"Today",label:"The lantern can rest",progress:1,target:1}:t={kicker:"Today",label:"Send a party into the Cellars",progress:0,target:1};const i=n.season.index%3;let r;i===0?r={kicker:"Season",label:"Hire a hero",progress:Math.min(1,n.season.hired),target:1}:i===1?r={kicker:"Season",label:"Raise a building",progress:Math.min(1,n.season.raised),target:1}:r={kicker:"Season",label:"Clear 6 cellar floors",progress:Math.min(6,n.season.floors),target:6};let s;return n.stats.deepest<3?s={kicker:"Cellars",label:"Reach floor 3",progress:n.stats.deepest,target:3}:n.stats.king?n.loreCrown?s=H_(n):s={kicker:"Cellars",label:"The crown is in the hall",progress:0,target:1}:s={kicker:"Cellars",label:"Defeat the Cellar King",progress:0,target:1},{today:t,season:r,dungeon:s}}function at(n,e,t,i,r){if(!(e?.offline??!1)||r?.offlineToo){const a=n.ledger[0];a&&a.text===t&&a.tag===i?(a.count=(a.count??1)+1,a.at=n.timeMs):n.ledger.unshift({id:`l${++n.seq}`,at:n.timeMs,day:sn(n.timeMs),text:t,tag:i,count:1}),n.ledger.length>we.ledgerCap&&(n.ledger.length=we.ledgerCap),n.rev++}r?.moment&&e&&e.moments.length<6&&!e.moments.includes(t)&&e.moments.push(t)}function V_(n,e){return n==="supply"?e===1?"Coped with 1 thin-supply flare. Haul −30%.":`Coped with ${e} thin-supply flares. Haul −30% each.`:n==="extraction"?e===1?"Coped with 1 extraction call. Haul −30%.":`Coped with ${e} extraction calls. Haul −30% each.`:e===1?"Coped with 1 support call. Haul −15%.":`Coped with ${e} support calls. Haul −15% each.`}function W_(n,e){n.copeTally[e]+=1,n.coped=["supply","extraction","support"].filter(t=>n.copeTally[t]>0).map(t=>V_(t,n.copeTally[t]))}function xi(n){if(n.onboard!=="name"){if(n.onboard==="bell"&&n.flags.bellDismissed){n.flags.forgeStarted?(n.onboard="done",n.safeMode=!1):n.flags.returnedOnce?n.onboard="forge":n.onboard="return";return}if(n.flags.forgeStarted){n.onboard="done",n.safeMode=!1;return}n.flags.returnedOnce&&(n.onboard==="flare"||n.onboard==="send"||n.onboard==="meet")&&(n.onboard="return")}}function X_(n){return n.flags.returnedOnce&&n.flags.flareAnswered&&!n.flags.bellDismissed&&n.onboard!=="name"}function Mr(n){const e=n.filter(i=>i.status!=="dead"),t=e.length?e:n;return t.length?t.length===1?t[0].shortName:t.length===2?`${t[0].shortName} and ${t[1].shortName}`:`${t[0].shortName}'s party`:"The party"}function Mc(n,e,t){if(t<=0)return;const i=n.loot.find(r=>r.id===e);i?i.qty+=t:n.loot.push({id:e,qty:t})}function zu(n,e){n.gold=Math.max(0,Math.round(n.gold*e));for(const t of n.loot)je[t.id].kind!=="relic"&&(e>=.5||(t.qty=Math.floor(t.qty*e)));n.loot=n.loot.filter(t=>t.qty>0)}function $_(n,e){e.courier&&(Kn(n,e.courier.item,1),e.courier=null)}function Kt(n,e,t,i){e.notice=t,at(n,i,t,"flare",{offlineToo:!!i?.offline})}function _a(n,e){const t=n.gold;n.gold=Math.max(0,Math.round(n.gold*(1-e)));for(const i of n.loot)je[i.id].kind!=="relic"&&(i.qty=Math.max(0,Math.floor(i.qty*(1-e))));return n.loot=n.loot.filter(i=>i.qty>0),t-n.gold}function Vn(n,e,t){e.phase!=="returning"&&($_(n,e),e.phase="returning",e.travelled=0,e.progress=0,e.flare=null,e.why=t,n.rev++)}function q_(n){return n.loot.length?` and ${n.loot.map(t=>`${t.qty} ${je[t.id].name.toLowerCase()}`).join(", ")}`:""}function Y_(n,e,t){Va(n,e.gold,t,"loot");const i=e.loot.some(o=>o.id==="crown")&&!n.loreCrown;for(const o of e.loot)Kn(n,o.id,o.qty,t);const r=e.heroIds.map(o=>Jn(n,o)).filter(o=>!!o),s=gt(n,"meal")>0&&r.some(o=>o.status!=="dead");s&&gn(n,"meal",1);for(const o of r)o.status==="dead"||o.status==="retired"||(o.status="home",o.restUntil=n.timeMs+N_(n,s),s?o.morale=Math.min(100,o.morale+8):o.morale=Math.max(0,o.morale-8),o.voice=He(n,ws[o.archetype].home),o.record.clears>=5&&fs(o,"Knows the Cellars better than the street."),o.record.firstDoor>=3&&fs(o,"Often first through the door."),o.record.retreats>=3&&fs(o,"Turned back three times, and gave a reason each time."));n.stats.runs+=1,n.today.runs+=1,n.flags.returnedOnce=!0,i&&at(n,t,"The rusted crown is stamped with a street that is not on any map of Kesh. The cellars were a city, once.","moment",{offlineToo:!0,moment:!0});const a=`${e.name} came home with ${e.gold} gold${q_(e)}.`;t.homes.push(a),at(n,t,a,"loot",{offlineToo:!0}),n.parties=n.parties.filter(o=>o.id!==e.id),xi(n),n.rev++}function K_(n,e){return e==="food"?gt(n,"meal")>0?"meal":gt(n,"mushroom")>0?"mushroom":null:e==="potion"?gt(n,"tonic")>0?"tonic":null:Eu(n)}function Hu(n,e){const t=e.hadFlare;if(e.hadFlare=!1,e.nextFlareAt=-1,e.planned=null,e.tutorial&&e.floor===1){e.nextFlareAt=.32,e.planned="supply";return}if(e.tutorial&&e.floor===2&&!n.flags.firstExtractionDone){e.nextFlareAt=.4,e.planned="extraction";return}const i=vi(n,e);let r=t?.14:.32;(e.supplies.food<=0||e.supplies.potions<=0)&&(r+=.22),e.floor>=5&&(r+=.4),i.some(s=>s.archetype==="glory")&&e.floor>=4&&(r+=.25),jt(n,Math.min(.85,r))&&(e.nextFlareAt=.26+Zn(n)*.36)}function j_(n,e,t){return e.supplies.food<=0?"food":e.supplies.potions<=0?"potion":t.some(i=>i.archetype==="tinkerer")||jt(n,.34)?"gear":jt(n,.55)?"food":"potion"}function Z_(n,e,t){const i=t.reduce((s,a)=>s+a.hp/Math.max(1,a.heart),0)/t.length,r=t.some(s=>s.archetype==="glory");return e.floor>=5||r&&e.floor>=4&&jt(n,.65)?"support":i<.45||e.floor>=4&&jt(n,.5)?"extraction":"supply"}function J_(n,e){return e==="supply"?[...n].sort((t,i)=>ft[t.archetype].retreat-ft[i.archetype].retreat)[0]:e==="support"?n.find(t=>t.archetype==="glory")??n[0]:[...n].sort((t,i)=>ft[i.archetype].risk-ft[t.archetype].risk)[0]}function qa(n,e){if(e==="potion"){const t=gt(n,"tonic");return{id:t>0?"tonic":null,label:"a bitter tonic",stock:t}}if(e==="gear"){const t=Eu(n);return{id:t,label:t?je[t].name.toLowerCase():"spare gear",stock:t?gt(n,t):0}}return gt(n,"meal")>0?{id:"meal",label:"a barley meal",stock:gt(n,"meal")}:gt(n,"mushroom")>0?{id:"mushroom",label:"a damp mushroom",stock:gt(n,"mushroom")}:{id:null,label:"a barley meal",stock:0}}function Q_(n,e,t,i){return t==="supply"?`${e.shortName}: send ${i} if the stockroom has it. A cart is free and slow. A runner costs ${we.runnerCost} gold and usually gets here.`:t==="support"?`${e.shortName}: the next room has a name. A hired arm, a healer, or a scout’s report would change the odds.`:He(n,ws[e.archetype].extraction)}function ev(n,e){return e==="food"?n.standing.food:e==="potion"?n.standing.potion:n.standing.gear}function Gu(n,e){n.stats.flaresAnswered+=1,n.today.flares+=1,n.guild.xp+=4,e||(n.flags.flareAnswered=!0,n.standing.unlocked=!0)}function Ya(n,e,t){t.shield&&(e.shield=Math.max(e.shield,1),n.flags.firstExtractionDone=!0)}function Vu(n,e,t){const i=vi(n,e);if(!i.length)return;const r=e.planned??Z_(n,e,i),s=J_(i,r),a=r==="supply"?e.tutorial&&e.floor===1?"food":j_(n,e,i):"food",o=qa(n,a),l=Q_(n,s,r,o.label),c={kind:r,want:a,heroId:s.id,bark:l,reason:r==="supply"?`They asked for ${o.label}.`:r==="extraction"?"They are cornered.":"The next room has a name.",expiresAt:n.timeMs+we.flareMs,floor:e.floor,shield:r==="extraction"&&!n.flags.firstExtractionDone,tutorial:!!(e.tutorial&&e.floor===1&&r==="supply"),ask:o.label};e.hadFlare=!0,e.planned=null,e.nextFlareAt=-1,!(r==="supply"&&!c.tutorial&&n.standing.unlocked&&ev(n,c.want)&&K_(n,c.want)&&Wu(n,e,c,!1,t,!0).ok)&&(e.flare=c,s.voice=l,t.flareSpawned=!0,at(n,t,`${s.shortName} sent a flare from ${bu(e.floor).name}. ${c.reason}`,"flare"))}function Wu(n,e,t,i,r,s){const a=qa(n,t.want);if(!a.id)return{ok:!1,error:`No ${a.label} in the stockroom.`};if(i&&n.gold<we.runnerCost)return{ok:!1,error:`A runner costs ${we.runnerCost} gold.`};if(!gn(n,a.id,1))return{ok:!1,error:`No ${a.label} in the stockroom.`};if(i&&!$n(n,we.runnerCost))return gn(n,a.id,-1),{ok:!1,error:"Not enough gold."};e.courier={arrivesAt:n.timeMs+B_(n,i),leftAt:n.timeMs,fast:i,kind:t.want,item:a.id},e.flare=null,n.stats.supplyRuns+=1,Gu(n,s);const o=i?`Runner sent with ${a.label} (−${we.runnerCost}g). Fast. Haul is safer if they arrive in time.`:s?`Standing order: a cart left with ${a.label} (free, slow).`:`Cart sent with ${a.label} (free, slow). It may miss them if the weather turns.`;return Kt(n,e,o,r),xi(n),n.rev++,{ok:!0}}function va(n,e,t){const i=e.flare;if(!i)return;const r=Jn(n,i.heroId),s=r?He(n,ws[r.archetype].cope):"They made do.";r&&(r.voice=s),e.flare=null,n.stats.flaresCoped+=1,Ya(n,e,i);const a=r?.shortName??e.name;if(i.kind==="extraction"&&t.offline&&!e.bold){const f=_a(e,oe.retreatHaul),d=`${a} came up while you were away, rather than press the dark. Lost ${f}g.`;Kt(n,e,d,t),Vn(n,e,"You were away, so they turned back.");return}const o=i.kind==="support"?oe.supportLeave:oe.leaveHaul,l=_a(e,o),c=Math.round(o*100),u=i.kind==="supply"?`Left it: lost ${l}g, ${c}% of the haul.`:i.kind==="extraction"?`Left it: they are staying. Lost ${l}g, ${c}% of the haul.`:`Left the support call: no gold spent. Lost ${l}g, ${c}% of the haul.`;W_(t,i.kind),Kt(n,e,u,t),n.rev++}function En(n,e,t,i){const r=n.parties.find(o=>o.id===e);if(!r?.flare)return{ok:!1,error:"That flare has already gone out."};const s=r.flare,a=vi(n,r);return t.kind==="cope"?(va(n,r,Wa(!1,0)),{ok:!0}):t.kind==="supply"?s.kind!=="supply"?{ok:!1,error:"They did not ask for supplies."}:Wu(n,r,s,t.fast,null,!1):t.kind==="rescue"||t.kind==="retreat"||t.kind==="push"?s.kind!=="extraction"?{ok:!1,error:"They are not asking to come up."}:tv(n,r,s,t.kind,a):s.kind!=="support"?{ok:!1,error:"They did not ask for support."}:nv(n,r,s,t.kind,a)}function tv(n,e,t,i,r){const s=i==="rescue"?Ou(n,e):0;if(i==="rescue"&&n.gold<s)return{ok:!1,error:`A rescue costs ${s} gold.`};if(i==="rescue"&&$n(n,s),Ya(n,e,t),e.flare=null,n.stats.flaresAnswered+=1,n.today.flares+=1,n.stats.extractions+=1,n.guild.xp+=5,n.flags.flareAnswered=!0,n.standing.unlocked=!0,i==="rescue"){for(const a of r)a.hp=Math.min(a.heart,a.hp+Math.round(a.heart*.3));Kt(n,e,`Rescue: −${s}g, haul kept, +30% HP. They are coming home.`,null),Vn(n,e,"A rescue brought them up.")}else if(i==="retreat"){const a=_a(e,oe.retreatHaul);for(const o of r)o.record.retreats+=1;Kt(n,e,`Retreat: no gold spent, lost ${a}g (${Math.round(oe.retreatHaul*100)}% of the haul). They are coming home safe.`,null),Vn(n,e,"You ordered the retreat.")}else{const a=[...r].sort((c,u)=>c.hp/c.heart-u.hp/u.heart)[0],o=Math.max(1,Math.round(a.heart*oe.trustHp));t.shield||(a.hp=Math.max(1,a.hp-o)),e.bruises.push({heroId:a.id,left:oe.trustFloors,pct:oe.trustHp}),e.mods.loot+=oe.pushLoot,e.mods.injury+=t.shield?0:oe.pushInjury;const l=t.shield?`${a.shortName} is shaken, not hurt`:`${a.shortName} hurt (−${Math.round(oe.trustHp*100)}% HP for ${oe.trustFloors} floors)`;Kt(n,e,`Trusted them: ${l}, +${Math.round(oe.pushLoot*100)}% loot.`,null)}return xi(n),n.rev++,{ok:!0}}function nv(n,e,t,i,r){if(i==="merc"&&n.gold<we.mercCost)return{ok:!1,error:`A mercenary costs ${we.mercCost} gold.`};if(i==="healer"&&gt(n,"tonic")<1)return{ok:!1,error:"No tonic to send."};if(i==="healer"&&n.gold<we.healerGold)return{ok:!1,error:`The healer’s fee is ${we.healerGold} gold.`};if(i==="scout"&&n.gold<we.scoutCost)return{ok:!1,error:`A report costs ${we.scoutCost} gold.`};if(i==="merc")$n(n,we.mercCost),e.mods.power+=oe.mercPower,Kt(n,e,`Mercenary: −${we.mercCost}g, +${oe.mercPower} power this floor. No extra loot.`,null);else if(i==="healer"){$n(n,we.healerGold),gn(n,"tonic",1);for(const s of r)s.hp=Math.min(s.heart,s.hp+Math.round(s.heart*oe.potionHeal));Kt(n,e,`Healer: −${we.healerGold}g and a bitter tonic, +${Math.round(oe.potionHeal*100)}% HP.`,null)}else $n(n,we.scoutCost),e.mods.loot+=oe.scoutLoot,e.mods.injury-=.1,Kt(n,e,`Scout report: −${we.scoutCost}g, +${Math.round(oe.scoutLoot*100)}% loot, fewer traps this floor.`,null);return e.flare=null,Ya(n,e,t),Gu(n,!1),xi(n),n.rev++,{ok:!0}}function _r(n,e,t){const i=n.timeMs,r=Wa(t.offline,Math.max(0,e),i);let s=r.ms;for(;s>0;){const a=Math.min(1e3,s),o=sn(n.timeMs);n.timeMs+=a,iv(n,r),rv(n,a,r);for(const l of[...n.parties])n.parties.includes(l)&&sv(n,l,a,r);sn(n.timeMs)>o&&hv(n,r),s-=a}return r.days=Math.max(0,sn(n.timeMs)-sn(i)),r}function iv(n,e){for(const t of Oa){const i=n.buildings[t];!i.upgradingTo||n.timeMs<i.upgradeDoneAt||(i.level=i.upgradingTo,i.upgradingTo=0,i.upgradeDoneAt=0,n.stats.upgrades+=1,n.season.raised+=1,n.guild.xp+=10,at(n,e,`${xr[t].name} is finished. The street looks different.`,"street",{offlineToo:!0,moment:!0}),t==="forge"&&(n.flags.forgeStarted=!0),xi(n))}}function rv(n,e,t){Va(n,k_(n)*e,t,"tavern"),n.foodAcc+=e;const i=F_(n);for(;n.foodAcc>=i&&gt(n,"meal")<xc(n);)n.foodAcc-=i,Kn(n,"meal",1);gt(n,"meal")>=xc(n)&&(n.foodAcc=Math.min(n.foodAcc,i));for(const s of n.heroes)s.status==="home"&&s.restUntil>0&&n.timeMs>=s.restUntil&&(s.hp=s.heart,s.morale=Math.min(100,s.morale+12),s.restUntil=0,n.rev++);n.recruitAcc+=e;const r=n.heroes.filter(b_).length;n.recruitAcc>=O_(n)&&n.recruits.length<2&&r<we.heroCap&&(n.recruitAcc=0,n.recruits.push(hs(n)),n.rev++)}function sv(n,e,t,i){if(e.courier&&n.timeMs>=e.courier.arrivesAt&&ov(n,e,i),e.phase==="marching"){e.travelled+=t/we.marchMs,e.travelled>=1&&(e.phase="delving",e.floor=1,e.progress=0,e.travelled=0,n.stats.deepest=Math.max(n.stats.deepest,1),Hu(n,e),n.rev++);return}if(e.phase==="returning"){e.travelled+=t/we.returnMs,e.travelled>=1&&Y_(n,e,i);return}e.progress+=t/I_(n,e),e.flare&&n.timeMs>=e.flare.expiresAt&&va(n,e,i),e.phase==="delving"&&(!e.flare&&e.nextFlareAt>=0&&e.progress>=e.nextFlareAt&&Vu(n,e,i),e.flare&&e.progress>=1&&va(n,e,i),e.phase==="delving"&&e.progress>=1&&av(n,e,i))}function ov(n,e,t){const i=e.courier;if(!i)return;e.courier=null;const r=je[i.item].name.toLowerCase();if(e.phase!=="delving"){Kn(n,i.item,1),Kt(n,e,`${i.fast?"Runner":"Cart"} missed them. ${r} came back. Haul unchanged.`,t);return}const s=e.heroIds.map(o=>Jn(n,o)).filter(o=>!!(o&&o.status!=="dead")),a=i.fast?oe.runnerSupplies:oe.cartSupplies;if(i.kind==="food"?e.supplies.food+=a:i.kind==="potion"?e.supplies.potions+=a:(e.supplies.gear+=a,e.mods.power+=i.fast?oe.gearPower:Math.ceil(oe.gearPower/2)),i.fast){e.cope=Math.max(0,e.cope-.3),e.mods.loot+=oe.runnerLoot;for(const o of s)o.morale=Math.min(100,o.morale+oe.foodHealMorale);Kt(n,e,`Runner arrived: +${a} supplies, haul safe (+${Math.round(oe.runnerLoot*100)}% loot).`,t)}else e.mods.loot+=oe.cartLoot,Kt(n,e,`Cart arrived: +${a} ${r}. Haul +${Math.round(oe.cartLoot*100)}%.`,t)}function av(n,e,t){const i=bu(e.floor),r=e.heroIds.map(d=>Jn(n,d)).filter(d=>!!(d&&d.status!=="dead"));if(!r.length){Vn(n,e,"No one was left to hold the lamp.");return}cv(e,r);const s=P_(n,e),a=L_(n,e,e.floor),o=s*(.9+Zn(n)*.22)/Math.max(1,a),c=Math.min(1.3,Math.max(0,1-o))>D_(r)&&!(e.bold&&o<.62),u=t.offline;if(o>=1&&!c||o>=.78&&!c){if(o<1&&uo(n,e,r,i.name,o,t,u,!1),uv(n,e,r,i,t),e.shield>0&&(e.shield-=1),lv(e,r),i.n===5&&!n.stats.king){n.stats.king=!0;const d=`${Mr(r)} brought down the Cellar King.`;at(n,t,d,"moment",{offlineToo:!0,moment:!0}),Vn(n,e,"The Cellar King is quiet.");return}if(i.n>=mn.floors.length){at(n,t,`${Mr(r)} turned back at the bottom of the understreet.`,"loot",{offlineToo:!0}),Vn(n,e,"The understreet has an end.");return}e.floor+=1,e.progress=0,e.mods.power=Math.floor(e.mods.power*.45),n.stats.deepest=Math.max(n.stats.deepest,e.floor),Hu(n,e),n.rev++;return}if(o<.5&&!c){const d=Uu(n,e,u);if(uo(n,e,r,i.name,o,t,u,d)){zu(e,.7),Vn(n,e,"The party came home short one lantern.");return}const g=u&&!e.bold?"You were away, and this was not a bold run, so they turned back.":"They were pulled back before the Cellars could keep them.";Sc(n,e,r,i.name,t,g);return}uo(n,e,r,i.name,o,t,u,!1);const f=[...r].sort((d,m)=>ft[d.archetype].retreat-ft[m.archetype].retreat)[0];Sc(n,e,r,i.name,t,`${f.shortName} called the turn.`)}function lv(n,e){for(const t of n.bruises??[])if(t.left-=1,t.left<=0){const i=e.find(r=>r.id===t.heroId);i&&i.status!=="dead"&&(i.hp=Math.min(i.heart,i.hp+Math.round(i.heart*t.pct)))}n.bruises=(n.bruises??[]).filter(t=>t.left>0)}function cv(n,e){if(!(n.supplies.potions<=0)&&e.some(t=>t.hp<t.heart*.5)){n.supplies.potions-=1;for(const t of e)t.hp=Math.min(t.heart,t.hp+Math.round(t.heart*.28))}}function uv(n,e,t,i,r){let s=t.reduce((o,l)=>o+ft[l.archetype].loot,0)/t.length;t.some(o=>o.archetype==="greedy")&&(s*=oe.greedyLoot),t.some(o=>o.archetype==="glory")&&!i.boss&&(s*=oe.glorySkip),bs(n.timeMs)&&(s*=oe.nightLoot),s*=1+oe.masteryLoot*Math.floor(n.stats.floors/oe.masteryEvery),s*=1+e.mods.loot,s*=Math.max(oe.copeFloor,1-e.cope),t.some(o=>o.quirks.includes("ratwise"))&&(s*=oe.ratwiseLoot),e.gold+=Math.max(1,Math.round(wu(n,i.gold[0],i.gold[1])*s));for(const o of i.drops){if(o.id==="crown"&&n.loreCrown)continue;let l=o.p;t.some(c=>c.archetype==="greedy")&&(l=Math.min(.98,l*1.15)),jt(n,l)&&Mc(e,o.id,o.qty)}if(t.some(o=>o.archetype==="greedy"||o.quirks.includes("packrat"))&&jt(n,oe.packratExtra)&&Mc(e,"leather",1),e.supplies.food>0)e.supplies.food-=1;else for(const o of t)o.morale=Math.max(0,o.morale-oe.hungryMorale);const a=[...t].sort((o,l)=>ft[l.archetype].risk-ft[o.archetype].risk)[0];a.record.firstDoor+=1;for(const o of t)o.record.clears+=1,o.xp+=cu(i.n,!0),dv(n,o,i.n,i.boss??!1,r);n.stats.floors+=1,n.season.floors+=1,n.stats.deepest=Math.max(n.stats.deepest,i.n),at(n,r,`${Mr(t)} cleared ${i.name}.`,"loot")}function Sc(n,e,t,i,r,s){zu(e,oe.retreatKeep),e.gold<oe.retreatMinGold&&(e.gold=oe.retreatMinGold);for(const l of t)l.status!=="dead"&&(l.record.retreats+=1,l.xp+=cu(e.floor,!1),l.record.retreats===3&&fs(l,"Turned back three times, and gave a reason each time."));const a=[...t].sort((l,c)=>ft[l.archetype].retreat-ft[c.archetype].retreat)[0],o=He(n,ws[a.archetype].retreat);a.voice=o,at(n,r,`${Mr(t)} turned back at ${i}. ${o}`,"loot",{moment:!0,offlineToo:!0}),e.shield>0&&(e.shield-=1),Vn(n,e,s)}function uo(n,e,t,i,r,s,a,o){if(r>=1.05)return!1;const l=[...t].sort((d,m)=>d.hp/d.heart-m.hp/m.heart)[0],c=ft[l.archetype];let u=Math.max(1,Math.round(l.heart*.16*c.injury*Math.max(.4,1+e.mods.injury)));if(r<.7&&(u=Math.round(u*1.45)),r<.4&&(u=Math.round(l.heart*.62*c.injury)),t.some(d=>d.id!==l.id&&(d.archetype==="loyal"||d.quirks.includes("kinguard")))&&(u=Math.max(1,Math.round(u*oe.loyalInjury))),l.hp-u<=0&&r<.55&&o&&Uu(n,e,a)){l.hp=0,l.status="dead",n.legacy.plaques.push({name:l.name,note:`Lost in the Drowned Cellars, on ${i}.`});const d=`The Cellars kept ${l.name}. The guild lantern burns for them tonight.`;return s.deaths.push(d),at(n,s,d,"harm",{offlineToo:!0,moment:!0}),!0}if(l.hp=Math.max(1,l.hp-u),U_(n,e)&&l.injuries.length<2&&l.hp<l.heart*.48&&r<.95&&jt(n,.22*c.injury)){const d=f_.filter(m=>!l.injuries.includes(m));if(d.length){const m=He(n,d);l.injuries.push(m);const g=`${l.name} came away with a lasting hurt: ${mi[m].name}.`;s.injuries.push(g),at(n,s,`${g} ${mi[m].text}`,"harm",{offlineToo:!0})}}return!1}function dv(n,e,t,i,r){const s=(a,o)=>{e.quirks.includes(a)||e.quirks.length>=2||jt(n,o)&&(e.quirks.push(a),at(n,r,`${e.shortName} has a new quirk: ${pa[a].name}.`,"moment",{moment:!0}))};t===1&&s("ratwise",.2),e.archetype==="greedy"&&s("packrat",.15),e.archetype==="tinkerer"&&s("lockear",.2),e.archetype==="loyal"&&s("kinguard",.15),e.archetype==="sunny"&&s("brightkettle",.15),e.species==="corvi"&&s("shinyeye",.12),i&&s("crownbitter",.85),e.record.firstDoor>=3&&s("doorfirst",.4)}function hv(n,e){e.sleeps+=1;for(const r of n.heroes){if(r.status==="dead"||r.status==="retired")continue;const s=[];for(;r.level<we.maxLevel&&r.xp>=aa(r.level);)r.xp-=aa(r.level),y_(r),s.push(`${pi[r.classId].name} ${r.level}`);if(s.length){const a=`${r.name} reached ${s.join(", ")} while the guild slept.`;e.levels.push(a),n.pendingLevels.push(a),at(n,e,a,"level",{offlineToo:!0})}}for(;n.guild.level<we.maxGuildLevel&&n.guild.xp>=o0(n.guild.level);){n.guild.level+=1;const r=`The guild slept, and you woke as ${yu[n.guild.level]}.`;e.levels.push(r),at(n,e,r,"level",{offlineToo:!0})}const t=[];Fu(n)&&t.push("swift"),ku(n)&&t.push("rope");for(const r of t)if(!n.guild.skills.includes(r)){const s=r==="swift"?"Swift Errand: runners you pay for are a little faster.":"Rope and Lantern: rescues cost less.";e.levels.push(s),at(n,e,s,"level",{offlineToo:!0})}n.guild.skills=t;const i=ka(n.timeMs);if(i!==n.season.index&&(n.season={hired:0,raised:0,floors:0,index:i},at(n,e,`${l0[on(n.timeMs)].name} came in over the roofs.`,"sleep",{offlineToo:!0,moment:!0})),n.weather=Au(n,on(n.timeMs)),!e.offline){const r=c0[n.weather];at(n,e,`Dawn. ${r.name}. ${r.note}`,"sleep"),n.today.tavern>0&&at(n,e,`The tavern took in ${n.today.tavern} gold.`,"street")}n.today={gold:0,tavern:0,flares:0,runs:0,day:sn(n.timeMs)},n.rev++}function fv(n,e){const t=e.replace(/\s+/g," ").replace(/[^\p{L}\p{N} '&-]/gu,"").trim().slice(0,28);return t.length<2?{ok:!1,error:"Give the inn at least two letters."}:(n.innName=t,n.onboard==="name"&&(n.onboard="meet"),at(n,null,`You hung a new sign: ${t}.`,"street"),n.rev++,{ok:!0})}function yc(n){n.onboard==="meet"&&(n.onboard="send",n.rev++)}function bc(n,e){n.flags.bellDismissed=!0,n.flags.notifyFlares=e,xi(n),at(n,null,e?"The lantern will remember that you want to be rung. This prototype only stores the choice.":"The lantern stays quiet. You can still read every flare on the board.","street"),n.rev++}function pv(n,e,t){if(n.onboard==="name")return{ok:!1,error:"Hang the sign first."};const i=[...new Set(e)];if(i.length<1||i.length>4)return{ok:!1,error:"A party is one to four heroes."};if(n.parties.length>=$a(n))return{ok:!1,error:"The hall cannot field another party until the guild is raised."};const r=[];for(const c of i){const u=Jn(n,c);if(!u||u.status!=="home")return{ok:!1,error:"Someone in that party is not at home."};r.push(u)}const s=Math.min(2,gt(n,"meal")),a=Math.min(1,gt(n,"tonic"));s&&gn(n,"meal",s),a&&gn(n,"tonic",a);for(const c of r)c.status="away",c.restUntil=0;const o=!n.flags.returnedOnce&&!n.parties.some(c=>c.tutorial),l={id:Tu(n,"p"),name:gv(n,r.map(c=>c.id)),heroIds:r.map(c=>c.id),bold:t&&!n.safeMode,tutorial:o,phase:"marching",floor:1,progress:0,travelled:0,supplies:{food:s,potions:a,gear:0},loot:[],gold:0,flare:null,nextFlareAt:-1,planned:null,hadFlare:!1,courier:null,mods:{power:0,loot:0,injury:0},cope:0,shield:0,why:"",notice:null,bruises:[]};return n.parties.push(l),(n.onboard==="meet"||n.onboard==="send")&&(n.onboard="flare"),at(n,null,`${l.name} left for the Drowned Cellars: ${Mr(r)}.`,"moment"),n.rev++,{ok:!0}}function mv(n){return[...n].sort().join("|")}function gv(n,e){const t=mv(e),i=n.rosterNames[t];if(i)return i;const r=new Set([...n.parties.map(a=>a.name),...Object.values(n.rosterNames)]);let s=_c(n);for(let a=0;a<8&&r.has(s);a++)s=_c(n);return n.rosterNames[t]=s,s}function _v(n,e){const t=Bu(n,e);if(!t)return{ok:!1,error:"That building is as tall as it gets."};if(t.locked)return{ok:!1,error:t.note||"That plot is locked."};if(n.gold<t.gold)return{ok:!1,error:"Not enough gold."};for(const[r,s]of Object.entries(t.materials))if(gt(n,r)<(s??0))return{ok:!1,error:"Short on materials."};$n(n,t.gold);for(const[r,s]of Object.entries(t.materials))gn(n,r,s??0);const i=n.buildings[e];return i.upgradingTo=t.next,i.upgradeDoneAt=n.timeMs+we.upgradeMs,e==="forge"&&(n.flags.forgeStarted=!0),at(n,null,`Scaffolding went up on the ${xr[e].name.toLowerCase()}.`,"street"),xi(n),n.rev++,{ok:!0}}function vv(n,e){const t=Mu.find(r=>r.id===e);if(!t)return{ok:!1,error:"No such recipe."};if(n.buildings.forge.level<t.forge)return{ok:!1,error:"The forge is not hot enough for that."};const i=Lu(n,t);for(const[r,s]of Object.entries(i))if(gt(n,r)<(s??0))return{ok:!1,error:"Short on materials."};for(const[r,s]of Object.entries(i))gn(n,r,s??0);return Kn(n,t.item,1),n.stats.crafts+=1,n.guild.xp+=2,at(n,null,`The forge turned out a ${je[t.item].name.toLowerCase()}.`,"street"),n.rev++,{ok:!0}}function Xu(n,e,t){const i=Xa(n,e);if(!i)return{ok:!1,error:"The market will not buy that."};const r=Math.max(1,Math.floor(t));return gn(n,e,r)?(Va(n,i*r,null,"sell"),n.rev++,{ok:!0}):{ok:!1,error:"Not enough in the stockroom."}}function xv(n,e,t){const i=Pu(n,e);if(!i)return{ok:!1,error:"The market does not stock that."};const r=Math.max(1,Math.floor(t)),s=i*r;return $n(n,s)?(Kn(n,e,r),n.rev++,{ok:!0}):{ok:!1,error:"Not enough gold."}}function Mv(n){const e=sn(n.timeMs);if(n.marketNudgeDay===e)return{ok:!1,error:"You already had a word with the stall today."};n.marketNudgeDay=e;const t=jt(n,.55);n.marketMod=t?oe.nudgeUp:-.1,n.marketFace=t?"pleased":"put-off";const i=Math.round(Math.abs(n.marketMod)*100);return at(n,null,t?`You mentioned the rats. Buyers are paying ${i}% more until dawn.`:`You mentioned the rats. Buyers walked off. Prices are ${i}% lower until dawn.`,"street"),n.rev++,{ok:!0}}function Sv(n,e){const t=n.parties.find(i=>i.id===e);t&&(t.notice=null,n.rev++)}function yv(n){n.pendingLevels=[],n.rev++}function bv(n,e,t){const i=Jn(n,e);if(!i||i.status!=="home")return{ok:!1,error:"They need to be home to change kit."};const r=je[t];return r.kind!=="weapon"&&r.kind!=="armour"?{ok:!1,error:"That is not something to wear."}:gn(n,t,1)?(r.kind==="weapon"?(i.weapon&&Kn(n,i.weapon,1),i.weapon=t):(i.armour&&Kn(n,i.armour,1),i.armour=t),n.rev++,{ok:!0}):{ok:!1,error:"It is not in the stockroom."}}function Ev(n,e){const t=n.recruits.findIndex(s=>s.id===e);if(t<0)return{ok:!1,error:"That recruit has moved on."};if(n.heroes.filter(s=>s.status==="home"||s.status==="away").length>=we.heroCap)return{ok:!1,error:"The hall is full."};const i=Nu(n);if(!$n(n,i))return{ok:!1,error:`Hiring costs ${i} gold.`};const[r]=n.recruits.splice(t,1);return n.heroes.push(r),n.stats.hires+=1,n.season.hired+=1,n.guild.xp+=6,at(n,null,`${r.name} took a stool and a key to the side door.`,"moment"),n.rev++,{ok:!0}}function wv(n,e){const t=Jn(n,e);return!t||t.status!=="home"?{ok:!1,error:"They need to be home."}:t.level<4&&t.injuries.length<2?{ok:!1,error:"Retirement waits on a few levels, or on hurts that will not heal."}:(t.status="retired",t.restUntil=0,n.legacy.plaques.push({name:t.name,note:"Hung up the lantern and took a stool by the fire."}),n.legacy.plaques.length%2===0?n.legacy.gold+=.02:n.legacy.rest+=.03,at(n,null,`${t.name} retired into the guild hall. The street is a little steadier.`,"moment"),n.rev++,{ok:!0})}function Tv(n,e,t){n.standing.unlocked&&(n.standing[e]=t,n.rev++)}function Av(n,e){n.gold=Math.max(0,n.gold+e),n.rev++}function Cv(n){n.stats.king=!0,n.stats.deepest=Math.max(n.stats.deepest,5),n.loreCrown=!0,n.stock.crown=Math.max(1,n.stock.crown),n.rev++}function Rv(n){n.stock.meal+=4,n.stock.tonic+=3,n.stock.ore+=4,n.stock.leather+=3,n.rev++}function ho(n,e){return _r(n,d0(n.timeMs,e),{offline:!1})}function Pv(n,e){const t=Math.max(0,e)*60*60*1e3;return _r(n,t,{offline:!0})}function Lv(n){const e=n.parties.find(t=>t.phase==="delving")??n.parties[0];return e?(e.phase!=="delving"&&(e.phase="delving",e.floor=Math.max(1,e.floor||1),e.progress=.45),e.flare=null,e.planned=null,e.nextFlareAt=-1,Vu(n,e,Wa(!1,0)),n.rev++,!!e.flare):!1}function oi(n){return{level:n,upgradingTo:0,upgradeDoneAt:0}}const ai={guild:1,tavern:1,alchemist:0,forge:0,market:1,shrine:0,gate:1};function Iv(n){const e=Pt.startHour/24*Pt.dayMs,t={version:1,rng:n>>>0||1,seq:0,rev:1,timeMs:e,innName:"",onboard:"name",safeMode:!0,gold:we.startGold,purse:0,stock:Su(),buildings:{guild:oi(ai.guild),tavern:oi(ai.tavern),alchemist:oi(ai.alchemist),forge:oi(ai.forge),market:oi(ai.market),shrine:oi(ai.shrine),gate:oi(ai.gate)},heroes:[],recruits:[],recruitAcc:0,foodAcc:0,parties:[],ledger:[],weather:"clear",standing:{unlocked:!1,food:!1,potion:!1,gear:!1},marketNudgeDay:-1,marketMod:0,marketFace:null,rosterNames:{},pendingLevels:[],loreCrown:!1,guild:{xp:0,level:1,skills:[]},legacy:{rest:0,gold:0,plaques:[]},stats:{goldEarned:0,floors:0,runs:0,deepest:0,king:!1,flaresAnswered:0,flaresCoped:0,extractions:0,supplyRuns:0,hires:0,crafts:0,upgrades:0},today:{gold:0,tavern:0,flares:0,runs:0,day:sn(e)},season:{hired:0,raised:0,floors:0,index:ka(e)},flags:{flareAnswered:!1,bellDismissed:!1,firstExtractionDone:!1,forgeStarted:!1,returnedOnce:!1,notifyFlares:!1}};t.stock.meal=4,t.stock.tonic=2,t.stock.ore=1,t.weather=Au(t,on(e)),t.heroes.push(hs(t,{species:"goblin",classId:"scout",starter:!0}));let i=hs(t);for(let r=0;r<4&&i.species==="goblin";r++)i=hs(t);return t.recruits.push(i),t}const $u="guild-street-save-v1";function qu(n,e){return JSON.stringify({version:1,savedAt:e,state:n})}function Dv(n,e,t){n.setItem($u,qu(e,t))}function Ec(n){return n<1500?{ms:0,celebrate:!1,capped:!1}:n<Pt.offlineIgnoreMs?{ms:n,celebrate:!1,capped:!1}:{ms:Math.min(n,Pt.offlineCapMs),celebrate:!0,capped:n>Pt.offlineCapMs}}function Uv(n){const e=Su();for(const t of xu)e[t]=n.stock?.[t]??0;n.stock=e,n.ledger??=[];for(const t of n.ledger)t.count??=1;n.parties??=[];for(const t of n.parties)t.notice??=null,t.bruises??=[],t.flare&&!t.flare.ask&&(t.flare.ask="a barley meal");return n.rosterNames??={},n.pendingLevels??=[],n.marketMod??=0,n.marketFace==="curious"&&(n.marketFace="pleased"),n.heroes??=[],n.recruits??=[],n.legacy??={rest:0,gold:0,plaques:[]},n.flags??={flareAnswered:!1,bellDismissed:!1,firstExtractionDone:!1,forgeStarted:!1,returnedOnce:!1,notifyFlares:!1},n}function Yu(n,e){try{const t=JSON.parse(n);if(!t||t.version!==1||!t.state||typeof t.state.timeMs!="number"||!Array.isArray(t.state.heroes)||!t.state.buildings)return null;const i=Uv(t.state),r=typeof t.savedAt=="number"?t.savedAt:e;return{state:i,gapMs:Math.max(0,e-r)}}catch{return null}}function Nv(n,e){const t=n.getItem($u);return t?Yu(t,e):null}function C(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function Ie(n,e,t,i=!1){const r=C("button",`btn ${e}`,n);return r.type="button",r.disabled=i,r.addEventListener("click",t),r}function Ku(n){return Math.max(0,Math.floor(n)).toLocaleString("en-GB")}function wc(n){return`Day ${sn(n.timeMs)+1} · ${h0(n.timeMs)}`}function Fv(n){const e=n/36e5;return e<1?`${Math.max(1,Math.round(e*60))} min`:`${Math.round(e*10)/10} h`}const Tc=new Map;let cn=null,pr=null,rs=null;function kv(){if(cn&&pr&&rs)return{renderer:cn,scene:pr,camera:rs};cn=new ru({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),cn.setPixelRatio(1),cn.setSize(320,420,!1),cn.setClearColor(0,0),cn.outputColorSpace=Rt,cn.toneMapping=Ma,cn.toneMappingExposure=1.15,pr=new ia,rs=new Ot(30,320/420,.05,20);const n=new ou(12965096,3811874,.7),e=new lu(16769216,1.7);e.position.set(-2,4,3);const t=new sa(16756832,8,8,2);return t.position.set(1.2,1.4,2),pr.add(n,e,t),{renderer:cn,scene:pr,camera:rs}}function Ov(n,e){const t=`${n.species}:${n.seed%17}:${n.weapon??""}:${n.armour??""}:${n.classId}:${e?"f":"b"}:${fu()}`,i=Tc.get(t);if(i)return i;const r=kv(),s=fa({species:n.species,seed:n.seed,weapon:n.weapon,armour:n.armour,classId:n.classId});s.setStep(.4,!1),r.scene.add(s.root),r.camera.position.set(.7,e?1.35:1.7,e?4.8:3.1),r.camera.lookAt(0,e?1.05:1.25,0),r.renderer.render(r.scene,r.camera),r.scene.remove(s.root);const a=document.createElement("canvas");return a.width=320,a.height=420,a.getContext("2d")?.drawImage(r.renderer.domElement,0,0),Tc.set(t,a),a}const Bv={street:'<path d="M4 22h24M6 22V12h6v10M16 22V8h8v14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 16h2M18 12h2M22 12h2" stroke="currentColor" stroke-width="2"/>',heroes:'<path d="M8 12h16v10H8zM10 12V9h4v3M18 12V8h4v4" fill="currentColor"/>',expeditions:'<path d="M16 4l2 6h6l-5 4 2 6-5-3-5 3 2-6-5-4h6z" fill="currentColor"/>',stock:'<path d="M6 12h20v12H6zM6 12l4-6h12l4 6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 18h4" stroke="currentColor" stroke-width="2"/>',ledger:'<path d="M8 6h14v20H8zM12 10h6M12 14h6M12 18h4" fill="none" stroke="currentColor" stroke-width="2"/>',sun:'<circle cx="16" cy="16" r="5" fill="currentColor"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7 7l3 3M22 22l3 3M7 25l3-3M22 10l3-3" stroke="currentColor"/>',moon:'<path d="M18 6a10 10 0 1 0 8 14 8 8 0 0 1-8-14z" fill="currentColor"/>',rain:'<path d="M8 18h16a6 6 0 0 0-1-12 8 8 0 0 0-15 2 5 5 0 0 0 0 10z" fill="currentColor"/><path d="M12 22v4M18 22v4" stroke="currentColor"/>',snow:'<path d="M16 6v20M8 10l16 12M8 22l16-12" stroke="currentColor" fill="none"/>',cloud:'<path d="M8 20h16a6 6 0 0 0-1-12 8 8 0 0 0-15 2 5 5 0 0 0 0 10z" fill="currentColor"/>',sword:'<path d="M6 26 L14 18 L22 8 L24 6 L26 8 L16 18 L8 26z" fill="currentColor"/>',shield:'<path d="M16 4l8 3v8c0 6-4 10-8 13-4-3-8-7-8-13V7z" fill="currentColor"/>',heart:'<path d="M16 26s-8-5-8-12a5 5 0 0 1 8-3 5 5 0 0 1 8 3c0 7-8 12-8 12z" fill="currentColor"/>',boot:'<path d="M10 6h6v10h6v4H8v-4h2z" fill="currentColor"/>'};function Oi(n,e="mark"){const t=document.createElement("span");return t.className=e,t.innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true">${Bv[n]??""}</svg>`,t}function zv(n,e){return Oi(n==="rain"||n==="storm"?"rain":n==="snow"?"snow":n==="fog"||n==="cloudy"?"cloud":e?"moon":"sun")}function Hv(n,e,t,i){n.replaceChildren();const r=G_(e);for(const s of[r.today,r.season,r.dungeon]){const a=C("button","goal");a.type="button",a.append(C("span","kicker",s.kicker),C("span","label",s.label),C("span","count",`${s.progress}/${s.target}`)),a.addEventListener("click",()=>{s.kicker==="Today"&&s.label.includes("forge")?(i("forge"),t("street")):s.kicker==="Season"?t("heroes"):t("expeditions")}),n.append(a)}}function Gv(n,e){const t=n.scrollTop;n.replaceChildren(),e.error&&n.append(C("p","error",e.error));const i=ex(e);i&&n.append(i);const r=tx(e);r&&n.append(r);const s=nx(e);s&&n.append(s);const a=Vv(e);a&&n.append(a),e.tab==="street"?Wv(n,e):e.tab==="heroes"?jv(n,e):e.tab==="expeditions"?Jv(n,e):e.tab==="stock"?ox(n,e):ax(n,e),n.scrollTop=t}function Tr(n,e){const t=C("div","sheet-head");return t.append(zv(n.weather,bs(n.timeMs))),t.append(C("h1","",e)),t.append(C("div","gold-inline",Ku(n.gold))),t.querySelector(".gold-inline")?.setAttribute("data-gold",""),t}function Vv(n){const e=n.state,t=e.heroes[0];if(!t||e.onboard==="name"||e.onboard==="done")return null;let i="",r="",s=null;if(e.onboard==="meet"?(i=`${t.name} kept the fire going. Nobody else in Kesh would take the work.`,r="Meet them",s=()=>{n.pickHero(t.id),n.go("heroes")}):e.onboard==="send"?(i=`The Drowned Cellars sit under the street. Send ${t.shortName} out. One hero is enough for a first look. A full party is two to four.`,r="Open the board",s=()=>n.go("expeditions")):e.onboard==="flare"?i=e.parties.some(o=>o.flare)?"A red flare is a choice with a cost. Answer it, or leave it. They cope, and the win is just smaller.":`${t.shortName} is on the stair. A flare will come. The street keeps working while you wait.`:e.onboard==="return"?(i=e.flags.returnedOnce?"Sell what you do not need at the market, then light the forge.":"They come home on their own. Meals and a little coin keep arriving at the tavern.",r=e.flags.returnedOnce?"See the market":"",s=e.flags.returnedOnce?()=>{n.pickBuilding("market"),n.go("street")}:null):e.onboard==="forge"&&(i="The forge is cold. The first tools want a little gold and the ore you already have.",r="Look at the forge",s=()=>{n.pickBuilding("forge"),n.go("street")}),!i)return null;const a=C("div","card");return a.append(C("p","",i)),r&&s&&a.append(Ie(r,"",()=>s?.())),a}function Wv(n,e){n.append(Tr(e.state,"STREET"));const t=xr[e.building],i=C("div","card");i.append(C("h2","",e.building==="guild"&&e.state.innName?e.state.innName:t.name)),i.append(C("p","muted",t.blurb));const r=A_(e.state).filter(o=>e.building==="guild"||e.building==="tavern"?o.name==="Shared hearth":e.building==="forge"||e.building==="market"?o.name==="Trade heat":!1);for(const o of r)i.append(C("p","dim",`${o.name}. ${o.detail}`));e.building==="guild"?Xv(i,e):e.building==="tavern"?$v(i,e):e.building==="forge"?qv(i,e):e.building==="market"?Yv(i,e):e.building==="gate"?Kv(i,e):i.append(C("p","",t.lockNote??"Locked."));const s=Bu(e.state,e.building);if(s){const o=[`${s.gold}g`];for(const[l,c]of Object.entries(s.materials))o.push(`${c} ${je[l].name}`);i.append(C("p","dim",s.locked?`${s.note} The mark says ${o.join(", ")}.`:`Raise it for ${o.join(", ")}.`)),i.append(Ie(s.locked?"Locked":s.next===1?"Build":"Upgrade","",()=>e.act(_v(e.state,e.building)),s.locked||!s.affordable))}n.append(i);const a=C("div","stack");for(const o of Oa){const l=e.state.buildings[o],c=xr[o].name,u=l.upgradingTo?"Scaffolding":l.level?`Level ${l.level}`:"Empty plot",f=C("button","list-btn");f.type="button";const d=C("span");d.append(C("strong","",c),C("span","dim",u)),f.append(d),o===e.building&&(f.style.boxShadow="inset 0 0 0 1px #e4a54b"),f.addEventListener("click",()=>e.pickBuilding(o)),a.append(f)}n.append(a)}function Xv(n,e){const t=e.state;if(n.append(C("p","",`${z_(t)}. Guild level ${t.guild.level}.`)),t.guild.skills.includes("swift")&&n.append(C("p","dim","Swift Errand: paid runners are a little faster.")),t.guild.skills.includes("rope")&&n.append(C("p","dim","Rope and Lantern: rescues cost less.")),n.append(C("p","dim",`Parties at once: ${t.parties.length}/${$a(t)}.`)),t.standing.unlocked){n.append(C("h3","","Standing orders")),n.append(C("p","dim","Routine supply flares can leave on a cart. Extractions still come to you."));for(const i of["food","potion","gear"]){const r=C("label","check"),s=C("input");s.type="checkbox",s.checked=t.standing[i],s.addEventListener("change",()=>Tv(t,i,s.checked)),r.append(s,document.createTextNode(i==="food"?"Send food by cart":i==="potion"?"Send a tonic by cart":"Send spare gear by cart")),n.append(r)}}if(t.legacy.plaques.length){n.append(C("h3","","The wall"));const i=C("ul","history");for(const r of t.legacy.plaques){const s=C("li","",`${r.name}. ${r.note}`);i.append(s)}n.append(i)}}function $v(n,e){const t=e.state,i=t.heroes.filter(r=>r.status==="home"&&r.restUntil>t.timeMs);n.append(C("p","dim",i.length?i.map(r=>`${r.shortName} is eating`).join(". ")+".":"The stools are empty.")),n.append(C("p","dim",`Larder: ${t.stock.meal} meals.`)),t.recruits.length||n.append(C("p","","No one new is waiting."));for(const r of t.recruits){const s=Nu(t),a=C("div","card");a.append(Ts(r,!1,48)),a.append(C("strong","",r.name)),a.append(C("p","dim",`${Yi[r.species].name} · ${ft[r.archetype].name} · ${pi[r.classId].name}`)),a.append(C("p","muted",r.voice)),a.append(Ie(`Hire · ${s}g`,"",()=>e.act(Ev(t,r.id)),t.gold<s)),n.append(a)}}function qv(n,e){const t=e.state;if(t.buildings.forge.level<1&&!t.buildings.forge.upgradingTo){n.append(C("p","","A ring of cold stone. It will make knives and leathers once it is lit."));return}t.buildings.forge.upgradingTo&&t.buildings.forge.level<1&&n.append(C("p","","Scaffolding is up. The first fire is on its way."));for(const i of Mu){const r=Lu(t,i),s=Object.entries(r).map(([l,c])=>`${c} ${je[l].name}`),a=t.buildings.forge.level<i.forge,o=C("div","row");o.append(C("span","",`${je[i.item].name} · ${s.join(", ")}`)),o.append(Ie("Craft","small",()=>e.act(vv(t,i.id)),a)),n.append(o),a&&n.append(C("p","dim",`Needs forge level ${i.forge}.`))}t.stats.crafts>=5&&n.append(C("p","dim","The smith wastes less ore now."))}function Yv(n,e){const t=e.state;if(n.append(C("p","dim","Prices sit where the stall left them. Nudging is optional.")),t.marketFace){const r=Math.round(Math.abs(t.marketMod)*100);n.append(C("p","face",t.marketFace==="pleased"?`The buyer looks pleased. Prices are ${r}% higher until dawn.`:`The buyer walked off. Prices are ${r}% lower until dawn.`))}n.append(Ie("Mention the rats","ghost",()=>e.act(Mv(t)))),n.append(C("h3","","Sell"));const i=Object.keys(je).filter(r=>je[r].sell>0&&t.stock[r]>0);i.length||n.append(C("p","muted","Nothing spare to sell."));for(const r of i){const s=C("div","row");s.append(C("span","",`${je[r].name} × ${t.stock[r]} · ${Xa(t,r)}g`)),s.append(Ie("Sell","small",()=>e.act(Xu(t,r,1)))),n.append(s)}n.append(C("h3","","Buy"));for(const r of["meal","tonic","oil"]){const s=C("div","row");s.append(C("span","",`${je[r].name} · ${Pu(t,r)}g`)),s.append(Ie("Buy","small",()=>e.act(xv(t,r,1)))),n.append(s)}}function Kv(n,e){n.append(C("p","",mn.blurb));for(const t of mn.floors){const i=e.state.stats.deepest>=t.n;n.append(C("p",i?"":"dim",`${t.n}. ${t.name}. ${t.note}`))}e.state.loreCrown&&n.append(C("p","quote","The rusted crown shows a street that is not on any map of Kesh.")),n.append(Ie("Expedition board","ghost",()=>e.go("expeditions")))}function jv(n,e){n.append(Tr(e.state,"HEROES"));const t=e.state.heroes.find(r=>r.id===e.heroId&&r.status!=="retired");if(t){Zv(n,e,t);return}const i=e.state.heroes.filter(r=>r.status!=="retired");i.length||n.append(C("p","muted","The book is empty."));for(const r of i){const s=C("button","list-btn");s.type="button",s.append(Ts(r,!1,48));const a=C("span"),o=r.status==="away"?"In the Cellars":r.status==="dead"?"Remembered":r.restUntil>e.state.timeMs?"Resting":"At home";a.append(C("strong","",r.name),C("span","dim",`${ft[r.archetype].name} · ${pi[r.classId].name} ${r.level} · ${o}`)),s.append(a),s.addEventListener("click",()=>e.pickHero(r.id)),n.append(s)}}function Zv(n,e,t){const i=C("div","hero-stage");i.append(Ts(t,!0,220)),n.append(i);const r=C("div","card"),s=C("div","name-row"),a=C("div");a.append(C("h2","",t.name)),t.shortName!==t.name&&a.append(C("p","dim",`Called ${t.shortName} in the street.`)),a.append(C("div","arch",ft[t.archetype].name.toUpperCase()));const o=C("div");o.append(C("div","",`${pi[t.classId].name} · Level ${t.level}`));const l=aa(t.level),c=C("div","bar"),u=C("span");u.style.width=`${Math.min(100,t.xp/l*100)}%`,c.append(u),o.append(c),s.append(a,o),r.append(s),r.append(C("p","dim",`${Yi[t.species].name}. ${Yi[t.species].about}`)),r.append(C("p","dim",ft[t.archetype].dungeon));const f=C("div","statgrid"),d=C("div");d.append(ss("sword",t.strike+(t.weapon?je[t.weapon].strike:0))),d.append(ss("shield",t.guard+(t.armour?je[t.armour].guard:0))),d.append(ss("heart",t.heart)),d.append(ss("boot",t.grit));const m=C("div","slots");m.append(fo(t.weapon?je[t.weapon].name:"No blade")),m.append(fo(t.armour?je[t.armour].name:"No coat")),m.append(fo(e.state.stock.tonic>0?"Bitter tonic":"No tonic")),f.append(d,m),r.append(f);const g=C("div","pills");for(const p of pi[t.classId].abilities)g.append(C("span","pill",p.toUpperCase()));for(const p of t.quirks)g.append(C("span","pill",pa[p].name.toUpperCase()));r.append(g);for(const p of t.quirks)r.append(C("p","dim",pa[p].text));for(const p of t.injuries)r.append(C("p","",`${mi[p].name}. ${mi[p].text}`));if(r.append(C("p","quote",`“${t.voice}”`)),t.history.length){const p=C("ul","history");for(const h of t.history)p.append(C("li","",h));r.append(p)}else r.append(C("p","dim","No stories yet. The Cellars will write some."));const v=Object.keys(je).filter(p=>(je[p].kind==="weapon"||je[p].kind==="armour")&&e.state.stock[p]>0);for(const p of v)r.append(Ie(`Equip ${je[p].name}`,"ghost small",()=>e.act(bv(e.state,t.id,p)),t.status!=="home"));t.status==="home"&&(t.level>=4||t.injuries.length>=2)&&r.append(Ie("Retire to the hall","ghost",()=>e.act(wv(e.state,t.id)))),t.status==="dead"&&r.append(C("p","","The lantern on the guild wall is theirs now.")),r.append(Ie("Back to the book","ghost",()=>e.pickHero(null))),n.append(r)}function ss(n,e){const t=C("div","stat");return t.append(Oi(n,"mark"),C("span","",String(e))),t}function fo(n){return C("div","slot",n)}function Jv(n,e){n.append(Tr(e.state,"EXPEDITIONS")),e.state.parties.length||n.append(C("p","muted","The board is empty. The Cellars are not."));for(const t of e.state.parties)n.append(Qv(e,t));sx(n,e)}function Qv(n,e){const t=C("div","card party"),i=C("div","portraits"),r=Iu(n.state,e);for(const v of r)i.append(Ts(v,!1,48));const s=C("div");s.append(C("h3","",e.name));const a=mn.floors[Math.min(mn.floors.length,Math.max(1,e.floor))-1],o=e.phase==="marching"?"On the street":e.phase==="returning"?"Coming home":`${a.name} · floor ${e.floor}`;s.append(C("p","muted",o));const l=C("div","bar"),c=C("span");c.dataset.bar=e.id;const u=e.phase==="delving"?e.progress:e.travelled;c.style.width=`${Math.max(0,Math.min(1,u))*100}%`,l.append(c),s.append(l);const f=r.length?Math.round(r.reduce((v,p)=>v+p.hp/p.heart,0)/r.length*100):0,d=e.supplies.food+e.supplies.potions,m=e.loot.reduce((v,p)=>v+p.qty,0),g=C("div","pips");return g.append(C("span","","HP "),C("b","",`${f}`),C("span",""," SUP "),C("b","",`${d}`),C("span",""," L "),C("b","",`${m}`)),s.append(g),e.flare&&s.append(C("p","dim","The choice is pinned at the top of this panel.")),e.notice&&s.append(ju(n,e)),t.append(i,s),t}function ex(n){const e=n.state.parties.filter(i=>i.flare||i.notice);if(!e.length)return null;const t=C("div","flare-pin");for(const i of e)i.flare?t.append(ix(n,i)):i.notice&&t.append(ju(n,i));return t}function ju(n,e){const t=C("div","card result-card");return t.append(C("h3","",e.name)),t.append(C("p","",e.notice??"")),t.append(Ie("Noted","ghost small",()=>{Sv(n.state,e.id),n.act()})),t}function tx(n){if(!n.state.pendingLevels.length)return null;const e=C("div","card level-card");e.append(C("h3","","While the guild slept"));for(const t of n.state.pendingLevels)e.append(C("p","",t));return e.append(Ie("Well earned","small",()=>{yv(n.state),n.act()})),e}function nx(n){if(!X_(n.state))return null;const e=C("div","card");e.append(C("h3","","The lantern asks")),e.append(C("p","","It can remember that you want to be rung when a party sends a flare. This only stores the answer. You can keep playing either way."));const t=C("div","actions");return t.append(Ie("Ring me","small",()=>n.act(bc(n.state,!0)))),t.append(Ie("Not now","ghost small",()=>n.act(bc(n.state,!1)))),e.append(t),e}function ix(n,e,t){const i=e.flare,r=C("div","card flare-live");if(!i)return r;const s=C("div","flare-row"),a=i.kind==="supply"?"NEEDS SUPPLIES":i.kind==="extraction"?"CORNERED":"WANTS SUPPORT";s.append(C("span","flag",a));const o=C("span","dim","");return o.dataset.live=`flare:${e.id}`,s.append(o),r.append(C("h3","",e.name),s),r.append(C("p","bark",`“${i.bark}”`)),r.append(rx(n,e)),r}function rx(n,e){const t=e.flare,i=C("div","stack");if(!t)return i;const r=n.state;if(t.kind==="supply"){const s=qa(r,t.want),a=!!s.id,o=!a&&(r.stock.meal>0||r.stock.tonic>0);i.append(C("p","dim",a?`They asked for ${s.label}. The stockroom has ${s.stock}.`:o?`They asked for ${s.label}. That is not in the stockroom. Other goods are, and they will not do for this call.`:`They asked for ${s.label}. The stockroom does not have it.`));const l=C("div","actions");l.append(Ie("Send a cart · free, slow","",()=>n.act(En(r,e.id,{kind:"supply",fast:!1})),!a)),l.append(Ie(`Send a runner · ${we.runnerCost}g, fast`,"",()=>n.act(En(r,e.id,{kind:"supply",fast:!0})),!a||r.gold<we.runnerCost)),i.append(l),i.append(C("p","dim","Leave it and the haul drops 30%. The cart can miss in bad weather. The runner usually does not."))}else if(t.kind==="extraction"){const s=Ou(r,e);i.append(C("p","dim",t.shield?"This first call cannot take anyone for good. Rescue spends gold and keeps the haul. Retreat is free and loses 45%. Trusting them stays, adds 40% loot, and hurts someone.":"Rescue spends gold and keeps the haul. Retreat is free and loses 45%. Trusting them stays, adds 40% loot, and hurts someone for 2 floors."));const a=C("div","actions");a.append(Ie(`Rescue · ${s}g, safe`,"",()=>n.act(En(r,e.id,{kind:"rescue"})),r.gold<s)),a.append(Ie("Retreat · free, lose 45%","ghost",()=>n.act(En(r,e.id,{kind:"retreat"})))),a.append(Ie("Trust them · +40% loot","",()=>n.act(En(r,e.id,{kind:"push"})))),i.append(a)}else{const s=C("div","actions");i.append(C("p","dim","A mercenary adds power. A healer spends a tonic and mends. A scout is cheap and improves the haul. Leaving it costs 15% of the haul.")),s.append(Ie(`Mercenary · ${we.mercCost}g, +power`,"",()=>n.act(En(r,e.id,{kind:"merc"})),r.gold<we.mercCost)),s.append(Ie(`Healer · ${we.healerGold}g + tonic`,"",()=>n.act(En(r,e.id,{kind:"healer"})),r.gold<we.healerGold||r.stock.tonic<1)),s.append(Ie(`Scout · ${we.scoutCost}g, +loot`,"ghost",()=>n.act(En(r,e.id,{kind:"scout"})),r.gold<we.scoutCost)),i.append(s)}return i.append(Ie("Leave it","ghost",()=>n.act(En(r,e.id,{kind:"cope"})))),i}function sx(n,e){const t=e.state.heroes.filter(l=>l.status==="home"),i=C("div","card");if(i.append(C("h3","","Send a party")),!t.length){i.append(C("p","muted","Everyone who can walk is already out, resting, or gone.")),n.append(i);return}const r=new Set,s=C("div");for(const l of t){const c=C("label","check"),u=C("input");u.type="checkbox",u.addEventListener("change",()=>{u.checked?r.add(l.id):r.delete(l.id)});const f=l.restUntil>e.state.timeMs?" · still eating":"";c.append(u,document.createTextNode(`${l.name} · ${ft[l.archetype].name}${f}`)),s.append(c)}i.append(s);const a=C("input");a.type="checkbox",a.disabled=e.state.safeMode;const o=C("label","check");o.append(a,document.createTextNode(e.state.safeMode?"Bold runs wait until the forge is lit.":"Bold run: while you are away, they will not turn back from a lethal floor.")),i.append(o),i.append(C("p","dim","One may go. Two to four is a proper party.")),i.append(Ie("Send them","",()=>{const l=pv(e.state,[...r],a.checked);e.act(l)},e.state.parties.length>=$a(e.state))),n.append(i)}function ox(n,e){n.append(Tr(e.state,"STOCKROOM"));const t=C("div","card");let i=!1;for(const r of Object.keys(je)){if(e.state.stock[r]<=0)continue;i=!0;const s=je[r],a=C("div","row");a.append(C("span","",`${s.name} × ${e.state.stock[r]}`)),s.sell&&a.append(Ie(`Sell ${Xa(e.state,r)}g`,"small ghost",()=>e.act(Xu(e.state,r,1)))),t.append(a),t.append(C("p","dim",s.blurb))}i||t.append(C("p","muted","The shelves are bare.")),n.append(t)}function ax(n,e){n.append(Tr(e.state,"LEDGER"));const t=C("div","card");e.state.ledger.length||t.append(C("p","muted","Nothing written yet."));for(const a of e.state.ledger.slice(0,40)){const o=a.count>1?` × ${a.count}`:"";t.append(C("p","",`${a.text}${o}`))}const i=C("div","actions");i.append(Ie("Export save","ghost",()=>e.exportSave()));const r=C("input");r.type="file",r.accept="application/json",r.addEventListener("change",()=>{const a=r.files?.[0];a&&e.importSave(a)});const s=Ie("Import save","ghost",()=>r.click());i.append(s,r),r.hidden=!0,t.append(i),n.append(t)}function Ts(n,e,t){const i=Ov(n,e),r=document.createElement("canvas");return r.width=i.width,r.height=i.height,r.className=e?"full":"bust",r.style.width=`${t}px`,r.style.height="auto",r.getContext("2d")?.drawImage(i,0,0),r}function lx(n,e,t,i){n.replaceChildren();const r=[{id:"street",label:"Street",icon:"street"},{id:"heroes",label:"Heroes",icon:"heroes"},{id:"expeditions",label:"Parties",icon:"expeditions"},{id:"stock",label:"Stock",icon:"stock"},{id:"ledger",label:"Ledger",icon:"ledger"}];for(const s of r){const a=C("button",e===s.id?"tab on":"tab");if(a.type="button",a.append(Oi(s.icon,"mark"),C("span","",s.label)),s.id==="expeditions"&&i?.parties.some(o=>o.flare)){const o=C("span","tab-badge","");o.dataset.flareBadge="",a.append(o)}a.addEventListener("click",()=>t(s.id)),n.append(a)}}function Ac(n){for(const i of document.querySelectorAll("[data-gold]"))i.textContent=Ku(n.gold);for(const i of n.parties){const r=document.querySelector(`[data-bar="${i.id}"]`);if(r){const a=i.phase==="delving"?i.progress:i.travelled;r.style.width=`${Math.max(0,Math.min(1,a))*100}%`}const s=document.querySelector(`[data-live="flare:${i.id}"]`);if(s&&i.flare){const a=Math.max(0,i.flare.expiresAt-n.timeMs);s.textContent=`${Math.ceil(a/1e3)}s`}}const e=document.querySelector("[data-flare-badge]"),t=n.parties.filter(i=>i.flare).sort((i,r)=>(i.flare?.expiresAt??0)-(r.flare?.expiresAt??0))[0];e&&(e.textContent=t?.flare?`${Math.max(1,Math.ceil((t.flare.expiresAt-n.timeMs)/1e3))}s`:"")}function cx(n){const e=Date.now(),t=Nv(localStorage,e),i={state:t?.state??Iv(e%1e9||1),tab:"street",building:"guild",heroId:null,error:"",dev:new URLSearchParams(location.search).has("dev"),devOpen:!1,scale:1,recap:null,capped:!1,toast:"",drawn:-1};if(t){const D=Ec(t.gapMs);if(D.ms>0&&i.state.onboard!=="name"){const ee=_r(i.state,D.ms,{offline:!0});D.celebrate&&(i.recap=ee,i.capped=D.capped)}}const r=C("div","app"),s=C("header","goals"),a=C("div","street-pane"),o=C("canvas"),l=C("div","street-hud"),c=C("button","clock");c.type="button";const u=C("div","goldpill","");u.dataset.gold="";const f=C("button","clock look-toggle");f.type="button",f.textContent="Detail";const d=C("button","clock dev-toggle");d.type="button",d.hidden=!0,l.append(c,f,d,u);const m=C("button","pan left");m.type="button",m.textContent="‹",m.setAttribute("aria-label","Scroll the street left");const g=C("button","pan right");g.type="button",g.textContent="›",g.setAttribute("aria-label","Scroll the street right"),a.append(o,l,s,m,g);const v=C("div","sheet"),p=C("div","sheet-scroll");v.append(p);const h=C("nav","tabs"),w=C("div","toast");r.append(a,v,h);const E=C("div"),S=C("div","dev-overlay");n.replaceChildren(r,E,S,w);const L=new r_(o,D=>{i.building=D,i.tab="street",i.error="",L.focus(D),P()});m.addEventListener("click",()=>L.nudge(-1)),g.addEventListener("click",()=>L.nudge(1)),f.textContent=L.lookMode()==="full"?"Detail":"Simple",f.addEventListener("click",()=>{const D=L.lookMode()==="full"?"light":"full";L.setLook(D),f.textContent=D==="full"?"Detail":"Simple"});let T=0;c.addEventListener("click",()=>{T+=1,T>=7&&(i.dev=!i.dev,T=0,P())}),window.addEventListener("keydown",D=>{D.key==="`"&&(i.dev=!i.dev,P())});const A=()=>({state:i.state,tab:i.tab,building:i.building,heroId:i.heroId,error:i.error,dev:i.dev,scale:i.scale,go(D){i.tab=D,i.error="",D==="heroes"&&i.state.onboard==="meet"&&yc(i.state),P()},pickBuilding(D){i.building=D,i.tab="street",L.focus(D),P()},pickHero(D){i.heroId=D,D&&i.state.onboard==="meet"&&yc(i.state),P()},act(D){i.error=D&&D.ok===!1?D.error??"That did not work.":"",P(),Y()},exportSave(){const D=new Blob([qu(i.state,Date.now())],{type:"application/json"}),ee=document.createElement("a");ee.href=URL.createObjectURL(D),ee.download="guild-street-save.json",ee.click(),URL.revokeObjectURL(ee.href)},importSave(D){D.text().then(ee=>{const fe=Yu(ee,Date.now());if(!fe){i.error="That file is not a Guild Street save.",P();return}i.state=fe.state,i.heroId=null,i.recap=null,Y(),P()})},devAction(D){B(D)}});function P(){const D=A();$(),Hv(s,i.state,D.go,D.pickBuilding),lx(h,i.tab,D.go,i.state),Gv(p,D),Ac(i.state),c.textContent=wc(i.state)+(i.scale===1?"":` · ×${i.scale}`),w.textContent=i.toast,E.replaceChildren();const ee=y();ee&&E.append(ee),S.replaceChildren(),d.hidden=!i.dev,d.textContent=i.devOpen?"Close debug":"Debug",d.onclick=()=>{i.devOpen=!i.devOpen,P()};const fe=i.recap!==null||i.state.onboard==="name";i.dev&&i.devOpen&&!fe&&S.append(X()),i.drawn=i.state.rev}function y(){return i.state.onboard==="name"?M():i.recap?R(i.recap,i.capped):null}function M(){const D=C("div","modal-root"),ee=C("div","modal");ee.append(C("h2","","The sign is blank")),ee.append(C("p","","You have a guild hall in Kesh, a lantern, and one goblin who stayed. What do you call the inn?"));const fe=C("form"),ve=C("input");ve.name="inn",ve.maxLength=28,ve.required=!0,ve.placeholder="The Last Lantern",ve.autocomplete="off";const W=C("p","error",i.error);fe.append(C("label","","Inn name"),ve,W),fe.append(Ie("Hang the sign","",()=>{}));const te=fe.querySelector("button");return te&&(te.type="submit"),fe.addEventListener("submit",re=>{re.preventDefault();const se=fv(i.state,ve.value);i.error=se.ok?"":se.error??"",se.ok&&Y(),P()}),ee.append(fe),D.append(ee),D}function R(D,ee){const fe=C("div","modal-root"),ve=C("div","modal"),W=D.days===1?"1 day":`${D.days} days`;if(ve.append(C("h2","","While you were away")),ve.append(C("p","muted",`${Fv(D.ms)} away, ${W} on the street.${ee?" The books stop at eight hours.":""}`)),D.gold>0){const re=D.tavern>0?` ${D.tavern} of it from the tavern.`:"";ve.append(C("p","",`The guild took in ${D.gold} gold.${re}`))}const te=Object.entries(D.items).filter(([,re])=>(re??0)>0);if(te.length&&ve.append(C("p","",te.map(([re,se])=>`${se} ${je[re].name}`).join(", ")+".")),D.levels.length){const re=C("div","card level-card");re.append(C("h3","","Levels"));for(const se of D.levels)re.append(C("p","",se));ve.append(re)}for(const re of D.homes)ve.append(C("p","",re));for(const re of D.coped)ve.append(C("p","",re));D.copedExtra&&ve.append(C("p","dim",`And ${D.copedExtra} more flares they handled.`));for(const re of D.injuries)ve.append(C("p","",re));for(const re of D.deaths)ve.append(C("p","",re));for(const re of D.moments)ve.append(C("p","",re));return!D.gold&&!D.levels.length&&!D.homes.length&&!D.coped.length&&!D.deaths.length&&ve.append(C("p","","The lantern stayed lit. Nothing urgent reached the book.")),ve.append(Ie("Back to the street","",()=>{i.recap=null,P()})),fe.append(ve),fe}function X(){const D=C("div","dev");D.append(C("strong","","Debug")),D.append(C("p","dim",L.postReport()));const ee=C("div","actions");for(const ve of[1,10,60])ee.append(Ie(`×${ve}`,i.scale===ve?"":"ghost small",()=>{i.scale=ve,P()}));D.append(ee),D.append(Ie("Skip to night","ghost small",()=>B("night"))),D.append(Ie("Noon","ghost small",()=>B("noon"))),D.append(Ie("End the day","ghost small",()=>B("dawn"))),D.append(Ie("Rain","ghost small",()=>B("rain"))),D.append(Ie("Snow","ghost small",()=>B("snow"))),D.append(Ie("Clear sky","ghost small",()=>B("clear"))),D.append(Ie("Trigger a flare","ghost small",()=>B("flare")));const fe=C("div","actions");for(const ve of[1,4,8])fe.append(Ie(`${ve}h away`,"ghost small",()=>B(`away-${ve}`)));return D.append(fe),D.append(Ie("Add 40 gold","ghost small",()=>B("gold"))),D.append(Ie("Fill the larder","ghost small",()=>B("stock"))),D.append(Ie("Place the crown","ghost small",()=>B("crown"))),D.append(Ie("Dress the goblin","ghost small",()=>B("dress"))),D}function B(D){if(D==="night")q(ho(i.state,20));else if(D==="noon")q(ho(i.state,12));else if(D==="dawn")q(ho(i.state,5));else if(D==="rain"||D==="snow"||D==="clear")i.state.weather=D;else if(D==="flare")Lv(i.state)||(i.error="No party is out.");else if(D.startsWith("away-")){const ee=Number(D.slice(5)),fe=Pv(i.state,ee);i.recap=fe,i.capped=ee>=8}else if(D==="gold")Av(i.state,40);else if(D==="stock")Rv(i.state);else if(D==="crown")Cv(i.state);else if(D==="dress"){const ee=i.state.heroes.find(fe=>fe.status!=="dead");ee&&(ee.weapon="knife",ee.armour="mail",i.state.rev++)}Y(),P()}function q(D){i.toast=D.levels[0]||D.homes[0]||D.deaths[0]||"",i.toast&&window.setTimeout(()=>{i.toast="",w.textContent=""},4200)}function Y(){Dv(localStorage,i.state,Date.now())}function $(){const D=window.innerWidth,ee=window.innerHeight,fe=D>=700&&D/ee>=.78,ve=fe&&D/ee<1.45&&Math.min(D,ee)>=640;r.classList.toggle("wide",fe),r.classList.toggle("fold",ve&&fe),L.resize()}let j=performance.now(),G=0;function ae(D){const ee=Math.min(250,D-j);if(j=D,!document.hidden&&i.state.onboard!=="name"){const ve=i.state.parties.some(te=>te.flare)?Math.min(i.scale,3):i.scale,W=_r(i.state,ee*ve,{offline:!1});(W.levels.length||W.homes.length||W.deaths.length)&&q(W),i.state.rev!==i.drawn&&P()}L.frame(i.state,D),Ac(i.state),c.textContent=wc(i.state)+(i.scale===1?"":` · ×${i.scale}`),requestAnimationFrame(ae)}document.addEventListener("visibilitychange",()=>{if(document.hidden){G=Date.now(),Y();return}const D=G?Date.now()-G:0;if(G=0,j=performance.now(),i.state.onboard!=="name"&&D>0){const ee=Ec(D);if(ee.ms>0){const fe=_r(i.state,ee.ms,{offline:!0});ee.celebrate&&(i.recap=fe,i.capped=ee.capped,P())}}Y()}),window.addEventListener("resize",()=>{$()}),window.setInterval(Y,5e3),window.addEventListener("guild-models",()=>{i.state.onboard!=="name"&&P()}),P(),requestAnimationFrame(ae)}const Cc=document.querySelector("#app");Cc&&cx(Cc);
