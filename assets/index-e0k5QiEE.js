(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ua="170",Vu=0,qa=1,Wu=2,vc=1,Xu=2,Sn=3,Vn=0,Ut=1,En=2,zn=0,Bi=1,oo=2,Ya=3,Ka=4,$u=5,si=100,qu=101,Yu=102,Ku=103,ju=104,Zu=200,Ju=201,Qu=202,ed=203,ao=204,lo=205,td=206,nd=207,id=208,rd=209,sd=210,od=211,ad=212,ld=213,cd=214,co=0,uo=1,ho=2,Gi=3,fo=4,po=5,mo=6,go=7,xc=0,ud=1,dd=2,Hn=0,hd=1,fd=2,pd=3,da=4,md=5,gd=6,_d=7,Mc=300,Vi=301,Wi=302,_o=303,vo=304,ps=306,xo=1e3,li=1001,Mo=1002,Ot=1003,vd=1004,Rr=1005,an=1006,Es=1007,ci=1008,wn=1009,Sc=1010,yc=1011,xr=1012,ha=1013,hi=1014,ln=1015,Er=1016,fa=1017,pa=1018,Xi=1020,Ec=35902,bc=1021,Tc=1022,tn=1023,wc=1024,Ac=1025,zi=1026,$i=1027,ma=1028,ga=1029,Cc=1030,_a=1031,va=1033,rs=33776,ss=33777,os=33778,as=33779,So=35840,yo=35841,Eo=35842,bo=35843,To=36196,wo=37492,Ao=37496,Co=37808,Ro=37809,Po=37810,Lo=37811,Do=37812,Io=37813,Uo=37814,No=37815,Fo=37816,ko=37817,Oo=37818,Bo=37819,zo=37820,Ho=37821,ls=36492,Go=36494,Vo=36495,Rc=36283,Wo=36284,Xo=36285,$o=36286,xd=3200,Md=3201,Pc=0,Sd=1,On="",bt="srgb",ji="srgb-linear",ms="linear",tt="srgb",Si=7680,ja=519,yd=512,Ed=513,bd=514,Lc=515,Td=516,wd=517,Ad=518,Cd=519,Za=35044,qo="300 es",bn=2e3,hs=2001;class Zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bs=Math.PI/180,Yo=180/Math.PI;function br(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yt[n&255]+yt[n>>8&255]+yt[n>>16&255]+yt[n>>24&255]+"-"+yt[e&255]+yt[e>>8&255]+"-"+yt[e>>16&15|64]+yt[e>>24&255]+"-"+yt[t&63|128]+yt[t>>8&255]+"-"+yt[t>>16&255]+yt[t>>24&255]+yt[i&255]+yt[i>>8&255]+yt[i>>16&255]+yt[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function Rd(n,e){return(n%e+e)%e}function Ts(n,e,t){return(1-t)*n+t*e}function sr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ze{constructor(e=0,t=0){Ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(e,t,i,r,s,o,a,l,c){Ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],m=i[5],g=i[8],x=r[0],p=r[3],h=r[6],w=r[1],b=r[4],S=r[7],G=r[2],P=r[5],R=r[8];return s[0]=o*x+a*w+l*G,s[3]=o*p+a*b+l*P,s[6]=o*h+a*S+l*R,s[1]=c*x+u*w+f*G,s[4]=c*p+u*b+f*P,s[7]=c*h+u*S+f*R,s[2]=d*x+m*w+g*G,s[5]=d*p+m*b+g*P,s[8]=d*h+m*S+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,m=c*s-o*l,g=t*f+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ws.makeScale(e,t)),this}rotate(e){return this.premultiply(ws.makeRotation(-e)),this}translate(e,t){return this.premultiply(ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ws=new Ne;function Dc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function fs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){const n=fs("canvas");return n.style.display="block",n}const Ja={};function gr(n){n in Ja||(Ja[n]=!0,console.warn(n))}function Ld(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Dd(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Id(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ye={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===tt&&(n.r=Tn(n.r),n.g=Tn(n.g),n.b=Tn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(n.r=Hi(n.r),n.g=Hi(n.g),n.b=Hi(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===On?ms:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Tn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Qa=[.64,.33,.3,.6,.15,.06],el=[.2126,.7152,.0722],tl=[.3127,.329],nl=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),il=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[ji]:{primaries:Qa,whitePoint:tl,transfer:ms,toXYZ:nl,fromXYZ:il,luminanceCoefficients:el,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:Qa,whitePoint:tl,transfer:tt,toXYZ:nl,fromXYZ:il,luminanceCoefficients:el,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}});let yi;class Ud{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=fs("canvas")),yi.width=e.width,yi.height=e.height;const i=yi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Tn(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tn(t[i]/255)*255):t[i]=Tn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nd=0;class Ic{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(As(r[o].image)):s.push(As(r[o]))}else s=As(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function As(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ud.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;class wt extends Zi{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,i=li,r=li,s=an,o=ci,a=tn,l=wn,c=wt.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=br(),this.name="",this.source=new Ic(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xo:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xo:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=Mc;wt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,i=0,r=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],g=l[9],x=l[2],p=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,S=(m+1)/2,G=(h+1)/2,P=(u+d)/4,R=(f+x)/4,F=(g+p)/4;return b>S&&b>G?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=P/i,s=R/i):S>G?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=P/r,s=F/r):G<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(G),i=R/s,r=F/s),this.set(i,r,s,t),this}let w=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(f-x)/w,this.z=(d-u)/w,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kd extends Zi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new wt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ic(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends kd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Uc extends wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Od extends wt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==d||c!==m||u!==g){let p=1-a;const h=l*d+c*m+u*g+f*x,w=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){const G=Math.sqrt(b),P=Math.atan2(G,h*w);p=Math.sin(p*P)/G,a=Math.sin(a*P)/G}const S=a*w;if(l=l*p+d*S,c=c*p+m*S,u=u*p+g*S,f=f*p+x*S,p===1-a){const G=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=G,c*=G,u*=G,f*=G}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*m-c*d,e[t+1]=l*g+u*d+c*f-a*m,e[t+2]=c*g+u*m+a*d-l*f,e[t+3]=u*g-a*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"YZX":this._x=d*u*f+c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f-d*m*g;break;case"XZY":this._x=d*u*f-c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cs.copy(this).projectOnVector(e),this.sub(Cs)}reflect(e){return this.sub(Cs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cs=new N,rl=new Tr;class gi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Zt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zt):Zt.fromBufferAttribute(s,o),Zt.applyMatrix4(e.matrixWorld),this.expandByPoint(Zt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zt),Zt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Lr.subVectors(this.max,or),Ei.subVectors(e.a,or),bi.subVectors(e.b,or),Ti.subVectors(e.c,or),Ln.subVectors(bi,Ei),Dn.subVectors(Ti,bi),jn.subVectors(Ei,Ti);let t=[0,-Ln.z,Ln.y,0,-Dn.z,Dn.y,0,-jn.z,jn.y,Ln.z,0,-Ln.x,Dn.z,0,-Dn.x,jn.z,0,-jn.x,-Ln.y,Ln.x,0,-Dn.y,Dn.x,0,-jn.y,jn.x,0];return!Rs(t,Ei,bi,Ti,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Rs(t,Ei,bi,Ti,Lr))?!1:(Dr.crossVectors(Ln,Dn),t=[Dr.x,Dr.y,Dr.z],Rs(t,Ei,bi,Ti,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const mn=[new N,new N,new N,new N,new N,new N,new N,new N],Zt=new N,Pr=new gi,Ei=new N,bi=new N,Ti=new N,Ln=new N,Dn=new N,jn=new N,or=new N,Lr=new N,Dr=new N,Zn=new N;function Rs(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Zn.fromArray(n,s);const a=r.x*Math.abs(Zn.x)+r.y*Math.abs(Zn.y)+r.z*Math.abs(Zn.z),l=e.dot(Zn),c=t.dot(Zn),u=i.dot(Zn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Bd=new gi,ar=new N,Ps=new N;class Ji{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Bd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);const t=ar.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ar,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ps.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(Ps)),this.expandByPoint(ar.copy(e.center).sub(Ps))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gn=new N,Ls=new N,Ir=new N,In=new N,Ds=new N,Ur=new N,Is=new N;class xa{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ls.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Ls);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ir),a=In.dot(this.direction),l=-In.dot(Ir),c=In.lengthSq(),u=Math.abs(1-o*o);let f,d,m,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){const x=1/u;f*=x,d*=x,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ls).addScaledVector(Ir,d),m}intersectSphere(e,t){gn.subVectors(e.center,this.origin);const i=gn.dot(this.direction),r=gn.dot(gn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,i,r,s){Ds.subVectors(t,e),Ur.subVectors(i,e),Is.crossVectors(Ds,Ur);let o=this.direction.dot(Is),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;In.subVectors(this.origin,e);const l=a*this.direction.dot(Ur.crossVectors(In,Ur));if(l<0)return null;const c=a*this.direction.dot(Ds.cross(In));if(c<0||l+c>o)return null;const u=-a*In.dot(Is);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class it{constructor(e,t,i,r,s,o,a,l,c,u,f,d,m,g,x,p){it.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,m,g,x,p)}set(e,t,i,r,s,o,a,l,c,u,f,d,m,g,x,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=g,h[11]=x,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new it().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/wi.setFromMatrixColumn(e,0).length(),s=1/wi.setFromMatrixColumn(e,1).length(),o=1/wi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,m=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,m=l*f,g=c*u,x=c*f;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,m=l*f,g=c*u,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,m=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=g*c-m,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+g,t[10]=d-x*f}else if(e.order==="XZY"){const d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+x,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zd,e,Hd)}lookAt(e,t,i){const r=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Un.crossVectors(i,Ft),Un.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Un.crossVectors(i,Ft)),Un.normalize(),Nr.crossVectors(Ft,Un),r[0]=Un.x,r[4]=Nr.x,r[8]=Ft.x,r[1]=Un.y,r[5]=Nr.y,r[9]=Ft.y,r[2]=Un.z,r[6]=Nr.z,r[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],m=i[13],g=i[2],x=i[6],p=i[10],h=i[14],w=i[3],b=i[7],S=i[11],G=i[15],P=r[0],R=r[4],F=r[8],y=r[12],M=r[1],C=r[5],W=r[9],z=r[13],j=r[2],Z=r[6],X=r[10],J=r[14],T=r[3],q=r[7],ne=r[11],ie=r[15];return s[0]=o*P+a*M+l*j+c*T,s[4]=o*R+a*C+l*Z+c*q,s[8]=o*F+a*W+l*X+c*ne,s[12]=o*y+a*z+l*J+c*ie,s[1]=u*P+f*M+d*j+m*T,s[5]=u*R+f*C+d*Z+m*q,s[9]=u*F+f*W+d*X+m*ne,s[13]=u*y+f*z+d*J+m*ie,s[2]=g*P+x*M+p*j+h*T,s[6]=g*R+x*C+p*Z+h*q,s[10]=g*F+x*W+p*X+h*ne,s[14]=g*y+x*z+p*J+h*ie,s[3]=w*P+b*M+S*j+G*T,s[7]=w*R+b*C+S*Z+G*q,s[11]=w*F+b*W+S*X+G*ne,s[15]=w*y+b*z+S*J+G*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],m=e[14],g=e[3],x=e[7],p=e[11],h=e[15];return g*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*m-i*l*m)+x*(+t*l*m-t*c*d+s*o*d-r*o*m+r*c*u-s*l*u)+p*(+t*c*f-t*a*m-s*o*f+i*o*m+s*a*u-i*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],m=e[11],g=e[12],x=e[13],p=e[14],h=e[15],w=f*p*c-x*d*c+x*l*m-a*p*m-f*l*h+a*d*h,b=g*d*c-u*p*c-g*l*m+o*p*m+u*l*h-o*d*h,S=u*x*c-g*f*c+g*a*m-o*x*m-u*a*h+o*f*h,G=g*f*l-u*x*l-g*a*d+o*x*d+u*a*p-o*f*p,P=t*w+i*b+r*S+s*G;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/P;return e[0]=w*R,e[1]=(x*d*s-f*p*s-x*r*m+i*p*m+f*r*h-i*d*h)*R,e[2]=(a*p*s-x*l*s+x*r*c-i*p*c-a*r*h+i*l*h)*R,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*m-i*l*m)*R,e[4]=b*R,e[5]=(u*p*s-g*d*s+g*r*m-t*p*m-u*r*h+t*d*h)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*h-t*l*h)*R,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*m+t*l*m)*R,e[8]=S*R,e[9]=(g*f*s-u*x*s-g*i*m+t*x*m+u*i*h-t*f*h)*R,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*h+t*a*h)*R,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*m-t*a*m)*R,e[12]=G*R,e[13]=(u*x*r-g*f*r+g*i*d-t*x*d-u*i*p+t*f*p)*R,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*p-t*a*p)*R,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,m=s*u,g=s*f,x=o*u,p=o*f,h=a*f,w=l*c,b=l*u,S=l*f,G=i.x,P=i.y,R=i.z;return r[0]=(1-(x+h))*G,r[1]=(m+S)*G,r[2]=(g-b)*G,r[3]=0,r[4]=(m-S)*P,r[5]=(1-(d+h))*P,r[6]=(p+w)*P,r[7]=0,r[8]=(g+b)*R,r[9]=(p-w)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=wi.set(r[0],r[1],r[2]).length();const o=wi.set(r[4],r[5],r[6]).length(),a=wi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jt.copy(this);const c=1/s,u=1/o,f=1/a;return Jt.elements[0]*=c,Jt.elements[1]*=c,Jt.elements[2]*=c,Jt.elements[4]*=u,Jt.elements[5]*=u,Jt.elements[6]*=u,Jt.elements[8]*=f,Jt.elements[9]*=f,Jt.elements[10]*=f,t.setFromRotationMatrix(Jt),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=bn){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let m,g;if(a===bn)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===hs)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=bn){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),d=(t+e)*c,m=(i+r)*u;let g,x;if(a===bn)g=(o+s)*f,x=-2*f;else if(a===hs)g=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const wi=new N,Jt=new it,zd=new N(0,0,0),Hd=new N(1,1,1),Un=new N,Nr=new N,Ft=new N,sl=new it,ol=new Tr;class un{constructor(e=0,t=0,i=0,r=un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ol.setFromEuler(this),this.setFromQuaternion(ol,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Ma{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Gd=0;const al=new N,Ai=new Tr,_n=new it,Fr=new N,lr=new N,Vd=new N,Wd=new Tr,ll=new N(1,0,0),cl=new N(0,1,0),ul=new N(0,0,1),dl={type:"added"},Xd={type:"removed"},Ci={type:"childadded",child:null},Us={type:"childremoved",child:null};class _t extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new N,t=new un,i=new Tr,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new Ne}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(ll,e)}rotateY(e){return this.rotateOnAxis(cl,e)}rotateZ(e){return this.rotateOnAxis(ul,e)}translateOnAxis(e,t){return al.copy(e).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ll,e)}translateY(e){return this.translateOnAxis(cl,e)}translateZ(e){return this.translateOnAxis(ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fr.copy(e):Fr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(lr,Fr,this.up):_n.lookAt(Fr,lr,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),Ai.setFromRotationMatrix(_n),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xd),Us.child=e,this.dispatchEvent(Us),Us.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}_t.DEFAULT_UP=new N(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qt=new N,vn=new N,Ns=new N,xn=new N,Ri=new N,Pi=new N,hl=new N,Fs=new N,ks=new N,Os=new N,Bs=new nt,zs=new nt,Hs=new nt;class en{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Qt.subVectors(e,t),r.cross(Qt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Qt.subVectors(r,t),vn.subVectors(i,t),Ns.subVectors(e,t);const o=Qt.dot(Qt),a=Qt.dot(vn),l=Qt.dot(Ns),c=vn.dot(vn),u=vn.dot(Ns),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,m=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xn.x),l.addScaledVector(o,xn.y),l.addScaledVector(a,xn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Bs.setScalar(0),zs.setScalar(0),Hs.setScalar(0),Bs.fromBufferAttribute(e,t),zs.fromBufferAttribute(e,i),Hs.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Bs,s.x),o.addScaledVector(zs,s.y),o.addScaledVector(Hs,s.z),o}static isFrontFacing(e,t,i,r){return Qt.subVectors(i,t),vn.subVectors(e,t),Qt.cross(vn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),Qt.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return en.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ri.subVectors(r,i),Pi.subVectors(s,i),Fs.subVectors(e,i);const l=Ri.dot(Fs),c=Pi.dot(Fs);if(l<=0&&c<=0)return t.copy(i);ks.subVectors(e,r);const u=Ri.dot(ks),f=Pi.dot(ks);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ri,o);Os.subVectors(e,s);const m=Ri.dot(Os),g=Pi.dot(Os);if(g>=0&&m<=g)return t.copy(s);const x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Pi,a);const p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return hl.subVectors(s,r),a=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(hl,a);const h=1/(p+x+d);return o=x*h,a=d*h,t.copy(i).addScaledVector(Ri,o).addScaledVector(Pi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Gs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ye.workingColorSpace){if(e=Rd(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Gs(o,s,e+1/3),this.g=Gs(o,s,e),this.b=Gs(o,s,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=bt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){const i=Nc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return Ye.fromWorkingColorSpace(Et.copy(this),e),Math.round(Lt(Et.r*255,0,255))*65536+Math.round(Lt(Et.g*255,0,255))*256+Math.round(Lt(Et.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Et.copy(this),t);const i=Et.r,r=Et.g,s=Et.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=bt){Ye.fromWorkingColorSpace(Et.copy(this),e);const t=Et.r,i=Et.g,r=Et.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(kr);const i=Ts(Nn.h,kr.h,t),r=Ts(Nn.s,kr.s,t),s=Ts(Nn.l,kr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Et=new Ge;Ge.NAMES=Nc;let $d=0;class Qi extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=br(),this.name="",this.blending=Bi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=lo,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(i.blending=this.blending),this.side!==Vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ao&&(i.blendSrc=this.blendSrc),this.blendDst!==lo&&(i.blendDst=this.blendDst),this.blendEquation!==si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ja&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fc extends Qi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gt=new N,Or=new Ze;class Wt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Za,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=sr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Za&&(e.usage=this.usage),e}}class kc extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Oc extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ui extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let qd=0;const Ht=new it,Vs=new _t,Li=new N,kt=new gi,cr=new gi,Mt=new N;class Cn extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dc(e)?Oc:kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ne().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,i){return Ht.makeTranslation(e,t,i),this.applyMatrix4(Ht),this}scale(e,t,i){return Ht.makeScale(e,t,i),this.applyMatrix4(Ht),this}lookAt(e){return Vs.lookAt(e),Vs.updateMatrix(),this.applyMatrix4(Vs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ui(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];kt.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(kt.min,cr.min),kt.expandByPoint(Mt),Mt.addVectors(kt.max,cr.max),kt.expandByPoint(Mt)):(kt.expandByPoint(cr.min),kt.expandByPoint(cr.max))}kt.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Mt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Mt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mt.fromBufferAttribute(a,c),l&&(Li.fromBufferAttribute(e,c),Mt.add(Li)),r=Math.max(r,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new N,l[F]=new N;const c=new N,u=new N,f=new N,d=new Ze,m=new Ze,g=new Ze,x=new N,p=new N;function h(F,y,M){c.fromBufferAttribute(i,F),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,M),d.fromBufferAttribute(s,F),m.fromBufferAttribute(s,y),g.fromBufferAttribute(s,M),u.sub(c),f.sub(c),m.sub(d),g.sub(d);const C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(C),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(C),a[F].add(x),a[y].add(x),a[M].add(x),l[F].add(p),l[y].add(p),l[M].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,y=w.length;F<y;++F){const M=w[F],C=M.start,W=M.count;for(let z=C,j=C+W;z<j;z+=3)h(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const b=new N,S=new N,G=new N,P=new N;function R(F){G.fromBufferAttribute(r,F),P.copy(G);const y=a[F];b.copy(y),b.sub(G.multiplyScalar(G.dot(y))).normalize(),S.crossVectors(P,y);const C=S.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,C)}for(let F=0,y=w.length;F<y;++F){const M=w[F],C=M.start,W=M.count;for(let z=C,j=C+W;z<j;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,f=new N;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let h=0;h<u;h++)d[g++]=c[m++]}return new Wt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Cn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],m=e(d,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new it,Jn=new xa,Br=new Ji,pl=new N,zr=new N,Hr=new N,Gr=new N,Ws=new N,Vr=new N,ml=new N,Wr=new N;class It extends _t{constructor(e=new Cn,t=new Fc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Vr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Ws.fromBufferAttribute(f,e),o?Vr.addScaledVector(Ws,u):Vr.addScaledVector(Ws.sub(t),u))}t.add(Vr)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(s),Jn.copy(e.ray).recast(e.near),!(Br.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Br,pl)===null||Jn.origin.distanceToSquared(pl)>(e.far-e.near)**2))&&(fl.copy(s).invert(),Jn.copy(e.ray).applyMatrix4(fl),!(i.boundingBox!==null&&Jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],h=o[p.materialIndex],w=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,G=b;S<G;S+=3){const P=a.getX(S),R=a.getX(S+1),F=a.getX(S+2);r=Xr(this,h,e,i,c,u,f,P,R,F),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,h=x;p<h;p+=3){const w=a.getX(p),b=a.getX(p+1),S=a.getX(p+2);r=Xr(this,o,e,i,c,u,f,w,b,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],h=o[p.materialIndex],w=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,G=b;S<G;S+=3){const P=S,R=S+1,F=S+2;r=Xr(this,h,e,i,c,u,f,P,R,F),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,h=x;p<h;p+=3){const w=p,b=p+1,S=p+2;r=Xr(this,o,e,i,c,u,f,w,b,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Yd(n,e,t,i,r,s,o,a){let l;if(e.side===Ut?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Vn,a),l===null)return null;Wr.copy(a),Wr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Wr);return c<t.near||c>t.far?null:{distance:c,point:Wr.clone(),object:n}}function Xr(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,zr),n.getVertexPosition(l,Hr),n.getVertexPosition(c,Gr);const u=Yd(n,e,t,i,zr,Hr,Gr,ml);if(u){const f=new N;en.getBarycoord(ml,zr,Hr,Gr,f),r&&(u.uv=en.getInterpolatedAttribute(r,a,l,c,f,new Ze)),s&&(u.uv1=en.getInterpolatedAttribute(s,a,l,c,f,new Ze)),o&&(u.normal=en.getInterpolatedAttribute(o,a,l,c,f,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};en.getNormal(zr,Hr,Gr,d.normal),u.face=d,u.barycoord=f}return u}class _i extends Cn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ui(c,3)),this.setAttribute("normal",new ui(u,3)),this.setAttribute("uv",new ui(f,2));function g(x,p,h,w,b,S,G,P,R,F,y){const M=S/R,C=G/F,W=S/2,z=G/2,j=P/2,Z=R+1,X=F+1;let J=0,T=0;const q=new N;for(let ne=0;ne<X;ne++){const ie=ne*C-z;for(let Ce=0;Ce<Z;Ce++){const He=Ce*M-W;q[x]=He*w,q[p]=ie*b,q[h]=j,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[h]=P>0?1:-1,u.push(q.x,q.y,q.z),f.push(Ce/R),f.push(1-ne/F),J+=1}}for(let ne=0;ne<F;ne++)for(let ie=0;ie<R;ie++){const Ce=d+ie+Z*ne,He=d+ie+Z*(ne+1),H=d+(ie+1)+Z*(ne+1),ee=d+(ie+1)+Z*ne;l.push(Ce,He,ee),l.push(He,H,ee),T+=6}a.addGroup(m,T,y),m+=T,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qi(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function At(n){const e={};for(let t=0;t<n.length;t++){const i=qi(n[t]);for(const r in i)e[r]=i[r]}return e}function Kd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const jd={clone:qi,merge:At};var Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends Qi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class zc extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new N,gl=new Ze,_l=new Ze;class Dt extends zc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-e/Fn.z)}getViewSize(e,t){return this.getViewBounds(e,gl,_l),t.subVectors(_l,gl)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(bs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Di=-90,Ii=1;class Qd extends _t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dt(Di,Ii,e,t);r.layers=this.layers,this.add(r);const s=new Dt(Di,Ii,e,t);s.layers=this.layers,this.add(s);const o=new Dt(Di,Ii,e,t);o.layers=this.layers,this.add(o);const a=new Dt(Di,Ii,e,t);a.layers=this.layers,this.add(a);const l=new Dt(Di,Ii,e,t);l.layers=this.layers,this.add(l);const c=new Dt(Di,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===bn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Hc extends wt{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Vi,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class eh extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Hc(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:an}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _i(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:zn});s.uniforms.tEquirect.value=t;const o=new It(r,s),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=an),new Qd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Xs=new N,th=new N,nh=new Ne;class kn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Xs.subVectors(i,t).cross(th.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Xs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||nh.getNormalMatrix(e),r=this.coplanarPoint(Xs).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new Ji,$r=new N;class Sa{constructor(e=new kn,t=new kn,i=new kn,r=new kn,s=new kn,o=new kn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bn){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],h=r[12],w=r[13],b=r[14],S=r[15];if(i[0].setComponents(l-s,d-c,p-m,S-h).normalize(),i[1].setComponents(l+s,d+c,p+m,S+h).normalize(),i[2].setComponents(l+o,d+u,p+g,S+w).normalize(),i[3].setComponents(l-o,d-u,p-g,S-w).normalize(),i[4].setComponents(l-a,d-f,p-x,S-b).normalize(),t===bn)i[5].setComponents(l+a,d+f,p+x,S+b).normalize();else if(t===hs)i[5].setComponents(a,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if($r.x=r.normal.x>0?e.max.x:e.min.x,$r.y=r.normal.y>0?e.max.y:e.min.y,$r.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gc(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ih(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],x=f[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const x=f[m];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class er extends Cn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,m=[],g=[],x=[],p=[];for(let h=0;h<u;h++){const w=h*d-o;for(let b=0;b<c;b++){const S=b*f-s;g.push(S,-w,0),x.push(0,0,1),p.push(b/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let w=0;w<a;w++){const b=w+c*h,S=w+c*(h+1),G=w+1+c*(h+1),P=w+1+c*h;m.push(b,S,P),m.push(S,G,P)}this.setIndex(m),this.setAttribute("position",new ui(g,3)),this.setAttribute("normal",new ui(x,3)),this.setAttribute("uv",new ui(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.width,e.height,e.widthSegments,e.heightSegments)}}var rh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sh=`#ifdef USE_ALPHAHASH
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
#endif`,oh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ah=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ch=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uh=`#ifdef USE_AOMAP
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
#endif`,dh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hh=`#ifdef USE_BATCHING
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
#endif`,fh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ph=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_h=`#ifdef USE_IRIDESCENCE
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
#endif`,vh=`#ifdef USE_BUMPMAP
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
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Th=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ah=`#define PI 3.141592653589793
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
} // validated`,Ch=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rh=`vec3 transformedNormal = objectNormal;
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
#endif`,Ph=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ih=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fh=`#ifdef USE_ENVMAP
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
#endif`,kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Oh=`#ifdef USE_ENVMAP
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
#endif`,Bh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zh=`#ifdef USE_ENVMAP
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
#endif`,Hh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xh=`#ifdef USE_GRADIENTMAP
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
}`,$h=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kh=`uniform bool receiveShadow;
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
#endif`,jh=`#ifdef USE_ENVMAP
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
#endif`,Zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tf=`PhysicalMaterial material;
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
#endif`,nf=`struct PhysicalMaterial {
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
}`,rf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,af=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pf=`#if defined( USE_POINTS_UV )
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
#endif`,mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`#ifdef USE_MORPHTARGETS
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
#endif`,Sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Af=`#ifdef USE_NORMALMAP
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
#endif`,Cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,If=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vf=`float getShadowMask() {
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
}`,Wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,fp=`#define DISTANCE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`uniform float scale;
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
}`,_p=`uniform vec3 diffuse;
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
}`,vp=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,Sp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,Tp=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Ap=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Pp=`#define TOON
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
}`,Lp=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:rh,alphahash_pars_fragment:sh,alphamap_fragment:oh,alphamap_pars_fragment:ah,alphatest_fragment:lh,alphatest_pars_fragment:ch,aomap_fragment:uh,aomap_pars_fragment:dh,batching_pars_vertex:hh,batching_vertex:fh,begin_vertex:ph,beginnormal_vertex:mh,bsdfs:gh,iridescence_fragment:_h,bumpmap_pars_fragment:vh,clipping_planes_fragment:xh,clipping_planes_pars_fragment:Mh,clipping_planes_pars_vertex:Sh,clipping_planes_vertex:yh,color_fragment:Eh,color_pars_fragment:bh,color_pars_vertex:Th,color_vertex:wh,common:Ah,cube_uv_reflection_fragment:Ch,defaultnormal_vertex:Rh,displacementmap_pars_vertex:Ph,displacementmap_vertex:Lh,emissivemap_fragment:Dh,emissivemap_pars_fragment:Ih,colorspace_fragment:Uh,colorspace_pars_fragment:Nh,envmap_fragment:Fh,envmap_common_pars_fragment:kh,envmap_pars_fragment:Oh,envmap_pars_vertex:Bh,envmap_physical_pars_fragment:jh,envmap_vertex:zh,fog_vertex:Hh,fog_pars_vertex:Gh,fog_fragment:Vh,fog_pars_fragment:Wh,gradientmap_pars_fragment:Xh,lightmap_pars_fragment:$h,lights_lambert_fragment:qh,lights_lambert_pars_fragment:Yh,lights_pars_begin:Kh,lights_toon_fragment:Zh,lights_toon_pars_fragment:Jh,lights_phong_fragment:Qh,lights_phong_pars_fragment:ef,lights_physical_fragment:tf,lights_physical_pars_fragment:nf,lights_fragment_begin:rf,lights_fragment_maps:sf,lights_fragment_end:of,logdepthbuf_fragment:af,logdepthbuf_pars_fragment:lf,logdepthbuf_pars_vertex:cf,logdepthbuf_vertex:uf,map_fragment:df,map_pars_fragment:hf,map_particle_fragment:ff,map_particle_pars_fragment:pf,metalnessmap_fragment:mf,metalnessmap_pars_fragment:gf,morphinstance_vertex:_f,morphcolor_vertex:vf,morphnormal_vertex:xf,morphtarget_pars_vertex:Mf,morphtarget_vertex:Sf,normal_fragment_begin:yf,normal_fragment_maps:Ef,normal_pars_fragment:bf,normal_pars_vertex:Tf,normal_vertex:wf,normalmap_pars_fragment:Af,clearcoat_normal_fragment_begin:Cf,clearcoat_normal_fragment_maps:Rf,clearcoat_pars_fragment:Pf,iridescence_pars_fragment:Lf,opaque_fragment:Df,packing:If,premultiplied_alpha_fragment:Uf,project_vertex:Nf,dithering_fragment:Ff,dithering_pars_fragment:kf,roughnessmap_fragment:Of,roughnessmap_pars_fragment:Bf,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:Hf,shadowmap_vertex:Gf,shadowmask_pars_fragment:Vf,skinbase_vertex:Wf,skinning_pars_vertex:Xf,skinning_vertex:$f,skinnormal_vertex:qf,specularmap_fragment:Yf,specularmap_pars_fragment:Kf,tonemapping_fragment:jf,tonemapping_pars_fragment:Zf,transmission_fragment:Jf,transmission_pars_fragment:Qf,uv_pars_fragment:ep,uv_pars_vertex:tp,uv_vertex:np,worldpos_vertex:ip,background_vert:rp,background_frag:sp,backgroundCube_vert:op,backgroundCube_frag:ap,cube_vert:lp,cube_frag:cp,depth_vert:up,depth_frag:dp,distanceRGBA_vert:hp,distanceRGBA_frag:fp,equirect_vert:pp,equirect_frag:mp,linedashed_vert:gp,linedashed_frag:_p,meshbasic_vert:vp,meshbasic_frag:xp,meshlambert_vert:Mp,meshlambert_frag:Sp,meshmatcap_vert:yp,meshmatcap_frag:Ep,meshnormal_vert:bp,meshnormal_frag:Tp,meshphong_vert:wp,meshphong_frag:Ap,meshphysical_vert:Cp,meshphysical_frag:Rp,meshtoon_vert:Pp,meshtoon_frag:Lp,points_vert:Dp,points_frag:Ip,shadow_vert:Up,shadow_frag:Np,sprite_vert:Fp,sprite_frag:kp},ae={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},on={basic:{uniforms:At([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:At([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:At([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:At([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:At([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:At([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:At([ae.points,ae.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:At([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:At([ae.common,ae.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:At([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:At([ae.sprite,ae.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:At([ae.common,ae.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:At([ae.lights,ae.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};on.physical={uniforms:At([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const qr={r:0,b:0,g:0},ei=new un,Op=new it;function Bp(n,e,t,i,r,s,o){const a=new Ge(0);let l=s===!0?0:1,c,u,f=null,d=0,m=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?t:e).get(b)),b}function x(w){let b=!1;const S=g(w);S===null?h(a,l):S&&S.isColor&&(h(S,1),b=!0);const G=n.xr.getEnvironmentBlendMode();G==="additive"?i.buffers.color.setClear(0,0,0,1,o):G==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,b){const S=g(b);S&&(S.isCubeTexture||S.mapping===ps)?(u===void 0&&(u=new It(new _i(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:qi(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(G,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ei.copy(b.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(ei)),u.material.toneMapped=Ye.getTransfer(S.colorSpace)!==tt,(f!==S||d!==S.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=S,d=S.version,m=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new It(new er(2,2),new An({name:"BackgroundMaterial",uniforms:qi(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(S.colorSpace)!==tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,m=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,b){w.getRGB(qr,Bc(n)),i.buffers.color.setClear(qr.r,qr.g,qr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),l=b,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:x,addToRenderList:p}}function zp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(M,C,W,z,j){let Z=!1;const X=f(z,W,C);s!==X&&(s=X,c(s.object)),Z=m(M,z,W,j),Z&&g(M,z,W,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(M,C,W,z),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,C,W){const z=W.wireframe===!0;let j=i[M.id];j===void 0&&(j={},i[M.id]=j);let Z=j[C.id];Z===void 0&&(Z={},j[C.id]=Z);let X=Z[z];return X===void 0&&(X=d(l()),Z[z]=X),X}function d(M){const C=[],W=[],z=[];for(let j=0;j<t;j++)C[j]=0,W[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:W,attributeDivisors:z,object:M,attributes:{},index:null}}function m(M,C,W,z){const j=s.attributes,Z=C.attributes;let X=0;const J=W.getAttributes();for(const T in J)if(J[T].location>=0){const ne=j[T];let ie=Z[T];if(ie===void 0&&(T==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),T==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ne===void 0||ne.attribute!==ie||ie&&ne.data!==ie.data)return!0;X++}return s.attributesNum!==X||s.index!==z}function g(M,C,W,z){const j={},Z=C.attributes;let X=0;const J=W.getAttributes();for(const T in J)if(J[T].location>=0){let ne=Z[T];ne===void 0&&(T==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),T==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor));const ie={};ie.attribute=ne,ne&&ne.data&&(ie.data=ne.data),j[T]=ie,X++}s.attributes=j,s.attributesNum=X,s.index=z}function x(){const M=s.newAttributes;for(let C=0,W=M.length;C<W;C++)M[C]=0}function p(M){h(M,0)}function h(M,C){const W=s.newAttributes,z=s.enabledAttributes,j=s.attributeDivisors;W[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),j[M]!==C&&(n.vertexAttribDivisor(M,C),j[M]=C)}function w(){const M=s.newAttributes,C=s.enabledAttributes;for(let W=0,z=C.length;W<z;W++)C[W]!==M[W]&&(n.disableVertexAttribArray(W),C[W]=0)}function b(M,C,W,z,j,Z,X){X===!0?n.vertexAttribIPointer(M,C,W,j,Z):n.vertexAttribPointer(M,C,W,z,j,Z)}function S(M,C,W,z){x();const j=z.attributes,Z=W.getAttributes(),X=C.defaultAttributeValues;for(const J in Z){const T=Z[J];if(T.location>=0){let q=j[J];if(q===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){const ne=q.normalized,ie=q.itemSize,Ce=e.get(q);if(Ce===void 0)continue;const He=Ce.buffer,H=Ce.type,ee=Ce.bytesPerElement,Me=H===n.INT||H===n.UNSIGNED_INT||q.gpuType===ha;if(q.isInterleavedBufferAttribute){const ce=q.data,Ae=ce.stride,De=q.offset;if(ce.isInstancedInterleavedBuffer){for(let Be=0;Be<T.locationSize;Be++)h(T.location+Be,ce.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Be=0;Be<T.locationSize;Be++)p(T.location+Be);n.bindBuffer(n.ARRAY_BUFFER,He);for(let Be=0;Be<T.locationSize;Be++)b(T.location+Be,ie/T.locationSize,H,ne,Ae*ee,(De+ie/T.locationSize*Be)*ee,Me)}else{if(q.isInstancedBufferAttribute){for(let ce=0;ce<T.locationSize;ce++)h(T.location+ce,q.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ce=0;ce<T.locationSize;ce++)p(T.location+ce);n.bindBuffer(n.ARRAY_BUFFER,He);for(let ce=0;ce<T.locationSize;ce++)b(T.location+ce,ie/T.locationSize,H,ne,ie*ee,ie/T.locationSize*ce*ee,Me)}}else if(X!==void 0){const ne=X[J];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(T.location,ne);break;case 3:n.vertexAttrib3fv(T.location,ne);break;case 4:n.vertexAttrib4fv(T.location,ne);break;default:n.vertexAttrib1fv(T.location,ne)}}}}w()}function G(){F();for(const M in i){const C=i[M];for(const W in C){const z=C[W];for(const j in z)u(z[j].object),delete z[j];delete C[W]}delete i[M]}}function P(M){if(i[M.id]===void 0)return;const C=i[M.id];for(const W in C){const z=C[W];for(const j in z)u(z[j].object),delete z[j];delete C[W]}delete i[M.id]}function R(M){for(const C in i){const W=i[C];if(W[M.id]===void 0)continue;const z=W[M.id];for(const j in z)u(z[j].object),delete z[j];delete W[M.id]}}function F(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:y,dispose:G,releaseStatesOfGeometry:P,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function Hp(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function l(c,u,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Gp(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==tn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const F=R===Er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ln&&!F)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),G=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:G,maxSamples:P}}function Vp(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new kn,a=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||r;return r=d,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{const w=s?0:i,b=w*4;let S=h.clippingState||null;l.value=S,S=u(g,d,b,m);for(let G=0;G!==b;++G)S[G]=t[G];h.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,m,g){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const h=m+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<h)&&(p=new Float32Array(h));for(let b=0,S=m;b!==x;++b,S+=4)o.copy(f[b]).applyMatrix4(w,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Wp(n){let e=new WeakMap;function t(o,a){return a===_o?o.mapping=Vi:a===vo&&(o.mapping=Wi),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===_o||a===vo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new eh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class ya extends zc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ki=4,vl=[.125,.215,.35,.446,.526,.582],oi=20,$s=new ya,xl=new Ge;let qs=null,Ys=0,Ks=0,js=!1;const ri=(1+Math.sqrt(5))/2,Ui=1/ri,Ml=[new N(-ri,Ui,0),new N(ri,Ui,0),new N(-Ui,0,ri),new N(Ui,0,ri),new N(0,ri,-Ui),new N(0,ri,Ui),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Sl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){qs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),Ks=this._renderer.getActiveMipmapLevel(),js=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qs,Ys,Ks),this._renderer.xr.enabled=js,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qs=this._renderer.getRenderTarget(),Ys=this._renderer.getActiveCubeFace(),Ks=this._renderer.getActiveMipmapLevel(),js=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:Er,format:tn,colorSpace:ji,depthBuffer:!1},r=yl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yl(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(s)),this._blurMaterial=$p(s,e,t)}return r}_compileMaterial(e){const t=new It(this._lodPlanes[0],e);this._renderer.compile(t,$s)}_sceneToCubeUV(e,t,i,r){const a=new Dt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(xl),u.toneMapping=Hn,u.autoClear=!1;const m=new Fc({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),g=new It(new _i,m);let x=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(xl),x=!0);for(let h=0;h<6;h++){const w=h%3;w===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):w===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const b=this._cubeSize;Yr(r,w*b,h>2?b:0,b,b),u.setRenderTarget(r),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Vi||e.mapping===Wi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=El());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Yr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,$s)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ml[(r-s-1)%Ml.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new It(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*oi-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):oi;p>oi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${oi}`);const h=[];let w=0;for(let R=0;R<oi;++R){const F=R/x,y=Math.exp(-F*F/2);h.push(y),R===0?w+=y:R<p&&(w+=2*y)}for(let R=0;R<h.length;R++)h[R]=h[R]/w;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;const S=this._sizeLods[r],G=3*S*(r>b-ki?r-b+ki:0),P=4*(this._cubeSize-S);Yr(t,G,P,3*S,2*S),l.setRenderTarget(t),l.render(f,$s)}}function Xp(n){const e=[],t=[],i=[];let r=n;const s=n-ki+1+vl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ki?l=vl[o-n+ki-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,x=3,p=2,h=1,w=new Float32Array(x*g*m),b=new Float32Array(p*g*m),S=new Float32Array(h*g*m);for(let P=0;P<m;P++){const R=P%3*2/3-1,F=P>2?0:-1,y=[R,F,0,R+2/3,F,0,R+2/3,F+1,0,R,F,0,R+2/3,F+1,0,R,F+1,0];w.set(y,x*g*P),b.set(d,p*g*P);const M=[P,P,P,P,P,P];S.set(M,h*g*P)}const G=new Cn;G.setAttribute("position",new Wt(w,x)),G.setAttribute("uv",new Wt(b,p)),G.setAttribute("faceIndex",new Wt(S,h)),e.push(G),r>ki&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function yl(n,e,t){const i=new Wn(n,e,t);return i.texture.mapping=ps,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function $p(n,e,t){const i=new Float32Array(oi),r=new N(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function El(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function bl(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Ea(){return`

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
	`}function qp(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===_o||l===vo,u=l===Vi||l===Wi;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Sl(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Sl(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Yp(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&gr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Kp(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let p=0,h=x.length;p<h;p++)e.remove(x[p])}d.removeEventListener("dispose",o),delete r[d.id];const m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const x=m[g];for(let p=0,h=x.length;p<h;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(f){const d=[],m=f.index,g=f.attributes.position;let x=0;if(m!==null){const w=m.array;x=m.version;for(let b=0,S=w.length;b<S;b+=3){const G=w[b+0],P=w[b+1],R=w[b+2];d.push(G,P,P,R,R,G)}}else if(g!==void 0){const w=g.array;x=g.version;for(let b=0,S=w.length/3-1;b<S;b+=3){const G=b+0,P=b+1,R=b+2;d.push(G,P,P,R,R,G)}}else return;const p=new(Dc(d)?Oc:kc)(d,1);p.version=x;const h=s.get(f);h&&e.remove(h),s.set(f,p)}function u(f){const d=s.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function jp(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*o,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,i,1)}function f(d,m,g,x){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)c(d[h]/o,m[h],x[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,x,0,g);let h=0;for(let w=0;w<g;w++)h+=m[w]*x[w];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Zp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Jp(n,e,t){const i=new WeakMap,r=new nt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let M=function(){F.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var m=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),x===!0&&(S=2),p===!0&&(S=3);let G=a.attributes.position.count*S,P=1;G>e.maxTextureSize&&(P=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const R=new Float32Array(G*P*4*f),F=new Uc(R,G,P,f);F.type=ln,F.needsUpdate=!0;const y=S*4;for(let C=0;C<f;C++){const W=h[C],z=w[C],j=b[C],Z=G*P*4*C;for(let X=0;X<W.count;X++){const J=X*y;g===!0&&(r.fromBufferAttribute(W,X),R[Z+J+0]=r.x,R[Z+J+1]=r.y,R[Z+J+2]=r.z,R[Z+J+3]=0),x===!0&&(r.fromBufferAttribute(z,X),R[Z+J+4]=r.x,R[Z+J+5]=r.y,R[Z+J+6]=r.z,R[Z+J+7]=0),p===!0&&(r.fromBufferAttribute(j,X),R[Z+J+8]=r.x,R[Z+J+9]=r.y,R[Z+J+10]=r.z,R[Z+J+11]=j.itemSize===4?r.w:1)}}d={count:f,texture:F,size:new Ze(G,P)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Qp(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Vc extends wt{constructor(e,t,i,r,s,o,a,l,c,u=zi){if(u!==zi&&u!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===zi&&(i=hi),i===void 0&&u===$i&&(i=Xi),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ot,this.minFilter=l!==void 0?l:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Wc=new wt,Tl=new Vc(1,1),Xc=new Uc,$c=new Od,qc=new Hc,wl=[],Al=[],Cl=new Float32Array(16),Rl=new Float32Array(9),Pl=new Float32Array(4);function tr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=wl[r];if(s===void 0&&(s=new Float32Array(r),wl[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gs(n,e){let t=Al[e];t===void 0&&(t=new Int32Array(e),Al[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function em(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2fv(this.addr,e),xt(t,e)}}function nm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;n.uniform3fv(this.addr,e),xt(t,e)}}function im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4fv(this.addr,e),xt(t,e)}}function rm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,i))return;Pl.set(i),n.uniformMatrix2fv(this.addr,!1,Pl),xt(t,i)}}function sm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,i))return;Rl.set(i),n.uniformMatrix3fv(this.addr,!1,Rl),xt(t,i)}}function om(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(vt(t,i))return;Cl.set(i),n.uniformMatrix4fv(this.addr,!1,Cl),xt(t,i)}}function am(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2iv(this.addr,e),xt(t,e)}}function cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3iv(this.addr,e),xt(t,e)}}function um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4iv(this.addr,e),xt(t,e)}}function dm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;n.uniform2uiv(this.addr,e),xt(t,e)}}function fm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;n.uniform3uiv(this.addr,e),xt(t,e)}}function pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;n.uniform4uiv(this.addr,e),xt(t,e)}}function mm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Tl.compareFunction=Lc,s=Tl):s=Wc,t.setTexture2D(e||s,r)}function gm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||$c,r)}function _m(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||qc,r)}function vm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Xc,r)}function xm(n){switch(n){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return rm;case 35675:return sm;case 35676:return om;case 5124:case 35670:return am;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return hm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return vm}}function Mm(n,e){n.uniform1fv(this.addr,e)}function Sm(n,e){const t=tr(e,this.size,2);n.uniform2fv(this.addr,t)}function ym(n,e){const t=tr(e,this.size,3);n.uniform3fv(this.addr,t)}function Em(n,e){const t=tr(e,this.size,4);n.uniform4fv(this.addr,t)}function bm(n,e){const t=tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tm(n,e){const t=tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wm(n,e){const t=tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Am(n,e){n.uniform1iv(this.addr,e)}function Cm(n,e){n.uniform2iv(this.addr,e)}function Rm(n,e){n.uniform3iv(this.addr,e)}function Pm(n,e){n.uniform4iv(this.addr,e)}function Lm(n,e){n.uniform1uiv(this.addr,e)}function Dm(n,e){n.uniform2uiv(this.addr,e)}function Im(n,e){n.uniform3uiv(this.addr,e)}function Um(n,e){n.uniform4uiv(this.addr,e)}function Nm(n,e,t){const i=this.cache,r=e.length,s=gs(t,r);vt(i,s)||(n.uniform1iv(this.addr,s),xt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Wc,s[o])}function Fm(n,e,t){const i=this.cache,r=e.length,s=gs(t,r);vt(i,s)||(n.uniform1iv(this.addr,s),xt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||$c,s[o])}function km(n,e,t){const i=this.cache,r=e.length,s=gs(t,r);vt(i,s)||(n.uniform1iv(this.addr,s),xt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||qc,s[o])}function Om(n,e,t){const i=this.cache,r=e.length,s=gs(t,r);vt(i,s)||(n.uniform1iv(this.addr,s),xt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Xc,s[o])}function Bm(n){switch(n){case 5126:return Mm;case 35664:return Sm;case 35665:return ym;case 35666:return Em;case 35674:return bm;case 35675:return Tm;case 35676:return wm;case 5124:case 35670:return Am;case 35667:case 35671:return Cm;case 35668:case 35672:return Rm;case 35669:case 35673:return Pm;case 5125:return Lm;case 36294:return Dm;case 36295:return Im;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Om}}class zm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xm(t.type)}}class Hm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bm(t.type)}}class Gm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Zs=/(\w+)(\])?(\[|\.)?/g;function Ll(n,e){n.seq.push(e),n.map[e.id]=e}function Vm(n,e,t){const i=n.name,r=i.length;for(Zs.lastIndex=0;;){const s=Zs.exec(i),o=Zs.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ll(t,c===void 0?new zm(a,n,e):new Hm(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Gm(a),Ll(t,f)),t=f}}}class cs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Vm(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Dl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Wm=37297;let Xm=0;function $m(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Il=new Ne;function qm(n){Ye._getMatrix(Il,Ye.workingColorSpace,n);const e=`mat3( ${Il.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(n)){case ms:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ul(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+$m(n.getShaderSource(e),o)}else return r}function Ym(n,e){const t=qm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Km(n,e){let t;switch(e){case hd:t="Linear";break;case fd:t="Reinhard";break;case pd:t="Cineon";break;case da:t="ACESFilmic";break;case gd:t="AgX";break;case _d:t="Neutral";break;case md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kr=new N;function jm(){Ye.getLuminanceCoefficients(Kr);const n=Kr.x.toFixed(4),e=Kr.y.toFixed(4),t=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Jm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function _r(n){return n!==""}function Nl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(n){return n.replace(eg,ng)}const tg=new Map;function ng(n,e){let t=Oe[e];if(t===void 0){const i=tg.get(e);if(i!==void 0)t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ko(t)}const ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(n){return n.replace(ig,rg)}function rg(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ol(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function sg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Sn&&(e="SHADOWMAP_TYPE_VSM"),e}function og(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vi:case Wi:e="ENVMAP_TYPE_CUBE";break;case ps:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ag(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Wi:e="ENVMAP_MODE_REFRACTION";break}return e}function lg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xc:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case dd:e="ENVMAP_BLENDING_ADD";break}return e}function cg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ug(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=sg(t),c=og(t),u=ag(t),f=lg(t),d=cg(t),m=Zm(t),g=Jm(s),x=r.createProgram();let p,h,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),h.length>0&&(h+=`
`)):(p=[Ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),h=[Ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Hn?Km("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,Ym("linearToOutputTexel",t.outputColorSpace),jm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=Ko(o),o=Nl(o,t),o=Fl(o,t),a=Ko(a),a=Nl(a,t),a=Fl(a,t),o=kl(o),a=kl(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const b=w+p+o,S=w+h+a,G=Dl(r,r.VERTEX_SHADER,b),P=Dl(r,r.FRAGMENT_SHADER,S);r.attachShader(x,G),r.attachShader(x,P),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(C){if(n.debug.checkShaderErrors){const W=r.getProgramInfoLog(x).trim(),z=r.getShaderInfoLog(G).trim(),j=r.getShaderInfoLog(P).trim();let Z=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,G,P);else{const J=Ul(r,G,"vertex"),T=Ul(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+J+`
`+T)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||j==="")&&(X=!1);X&&(C.diagnostics={runnable:Z,programLog:W,vertexShader:{log:z,prefix:p},fragmentShader:{log:j,prefix:h}})}r.deleteShader(G),r.deleteShader(P),F=new cs(r,x),y=Qm(r,x)}let F;this.getUniforms=function(){return F===void 0&&R(this),F};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,Wm)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=G,this.fragmentShader=P,this}let dg=0;class hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fg(e),t.set(e,i)),i}}class fg{constructor(e){this.id=dg++,this.code=e,this.usedTimes=0}}function pg(n,e,t,i,r,s,o){const a=new Ma,l=new hg,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,M,C,W,z){const j=W.fog,Z=z.geometry,X=y.isMeshStandardMaterial?W.environment:null,J=(y.isMeshStandardMaterial?t:e).get(y.envMap||X),T=J&&J.mapping===ps?J.image.height:null,q=g[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const ne=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ie=ne!==void 0?ne.length:0;let Ce=0;Z.morphAttributes.position!==void 0&&(Ce=1),Z.morphAttributes.normal!==void 0&&(Ce=2),Z.morphAttributes.color!==void 0&&(Ce=3);let He,H,ee,Me;if(q){const et=on[q];He=et.vertexShader,H=et.fragmentShader}else He=y.vertexShader,H=y.fragmentShader,l.update(y),ee=l.getVertexShaderID(y),Me=l.getFragmentShaderID(y);const ce=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),De=z.isInstancedMesh===!0,Be=z.isBatchedMesh===!0,ut=!!y.map,$e=!!y.matcap,ft=!!J,U=!!y.aoMap,Bt=!!y.lightMap,Ve=!!y.bumpMap,We=!!y.normalMap,Te=!!y.displacementMap,at=!!y.emissiveMap,Ee=!!y.metalnessMap,E=!!y.roughnessMap,_=y.anisotropy>0,k=y.clearcoat>0,Y=y.dispersion>0,Q=y.iridescence>0,$=y.sheen>0,Se=y.transmission>0,ue=_&&!!y.anisotropyMap,pe=k&&!!y.clearcoatMap,qe=k&&!!y.clearcoatNormalMap,re=k&&!!y.clearcoatRoughnessMap,me=Q&&!!y.iridescenceMap,we=Q&&!!y.iridescenceThicknessMap,Re=$&&!!y.sheenColorMap,ge=$&&!!y.sheenRoughnessMap,Xe=!!y.specularMap,ke=!!y.specularColorMap,rt=!!y.specularIntensityMap,L=Se&&!!y.transmissionMap,le=Se&&!!y.thicknessMap,V=!!y.gradientMap,K=!!y.alphaMap,fe=y.alphaTest>0,de=!!y.alphaHash,Ie=!!y.extensions;let dt=Hn;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(dt=n.toneMapping);const St={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:H,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:Me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Be,batchingColor:Be&&z._colorsTexture!==null,instancing:De,instancingColor:De&&z.instanceColor!==null,instancingMorph:De&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ji,alphaToCoverage:!!y.alphaToCoverage,map:ut,matcap:$e,envMap:ft,envMapMode:ft&&J.mapping,envMapCubeUVHeight:T,aoMap:U,lightMap:Bt,bumpMap:Ve,normalMap:We,displacementMap:d&&Te,emissiveMap:at,normalMapObjectSpace:We&&y.normalMapType===Sd,normalMapTangentSpace:We&&y.normalMapType===Pc,metalnessMap:Ee,roughnessMap:E,anisotropy:_,anisotropyMap:ue,clearcoat:k,clearcoatMap:pe,clearcoatNormalMap:qe,clearcoatRoughnessMap:re,dispersion:Y,iridescence:Q,iridescenceMap:me,iridescenceThicknessMap:we,sheen:$,sheenColorMap:Re,sheenRoughnessMap:ge,specularMap:Xe,specularColorMap:ke,specularIntensityMap:rt,transmission:Se,transmissionMap:L,thicknessMap:le,gradientMap:V,opaque:y.transparent===!1&&y.blending===Bi&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:fe,alphaHash:de,combine:y.combine,mapUv:ut&&x(y.map.channel),aoMapUv:U&&x(y.aoMap.channel),lightMapUv:Bt&&x(y.lightMap.channel),bumpMapUv:Ve&&x(y.bumpMap.channel),normalMapUv:We&&x(y.normalMap.channel),displacementMapUv:Te&&x(y.displacementMap.channel),emissiveMapUv:at&&x(y.emissiveMap.channel),metalnessMapUv:Ee&&x(y.metalnessMap.channel),roughnessMapUv:E&&x(y.roughnessMap.channel),anisotropyMapUv:ue&&x(y.anisotropyMap.channel),clearcoatMapUv:pe&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:qe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:we&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:ge&&x(y.sheenRoughnessMap.channel),specularMapUv:Xe&&x(y.specularMap.channel),specularColorMapUv:ke&&x(y.specularColorMap.channel),specularIntensityMapUv:rt&&x(y.specularIntensityMap.channel),transmissionMapUv:L&&x(y.transmissionMap.channel),thicknessMapUv:le&&x(y.thicknessMap.channel),alphaMapUv:K&&x(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(We||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(ut||K),fog:!!j,useFog:y.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ae,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:ut&&y.map.isVideoTexture===!0&&Ye.getTransfer(y.map.colorSpace)===tt,decodeVideoTextureEmissive:at&&y.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(y.emissiveMap.colorSpace)===tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===En,flipSided:y.side===Ut,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ie&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&y.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function h(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)M.push(C),M.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(w(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function w(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function S(y){const M=g[y.type];let C;if(M){const W=on[M];C=jd.clone(W.uniforms)}else C=y.uniforms;return C}function G(y,M){let C;for(let W=0,z=u.length;W<z;W++){const j=u[W];if(j.cacheKey===M){C=j,++C.usedTimes;break}}return C===void 0&&(C=new ug(n,M,y,s),u.push(C)),C}function P(y){if(--y.usedTimes===0){const M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function R(y){l.remove(y)}function F(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:G,releaseProgram:P,releaseShaderCache:R,programs:u,dispose:F}}function mg(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function gg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,m,g,x,p){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=x,h.group=p),e++,h}function a(f,d,m,g,x,p){const h=o(f,d,m,g,x,p);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(f,d,m,g,x,p){const h=o(f,d,m,g,x,p);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||gg),i.length>1&&i.sort(d||Bl),r.length>1&&r.sort(d||Bl)}function u(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function _g(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new zl,n.set(i,[o])):r>=s.length?(o=new zl,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function vg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ge};break;case"SpotLight":t={position:new N,direction:new N,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function xg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Mg=0;function Sg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yg(n){const e=new vg,t=xg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const r=new N,s=new it,o=new it;function a(c){let u=0,f=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,g=0,x=0,p=0,h=0,w=0,b=0,S=0,G=0,P=0,R=0;c.sort(Sg);for(let y=0,M=c.length;y<M;y++){const C=c[y],W=C.color,z=C.intensity,j=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=W.r*z,f+=W.g*z,d+=W.b*z;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],z);R++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,T=t.get(C);T.shadowIntensity=J.intensity,T.shadowBias=J.bias,T.shadowNormalBias=J.normalBias,T.shadowRadius=J.radius,T.shadowMapSize=J.mapSize,i.directionalShadow[m]=T,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=X,m++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(W).multiplyScalar(z),X.distance=j,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[x]=X;const J=C.shadow;if(C.map&&(i.spotLightMap[G]=C.map,G++,J.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[x]=J.matrix,C.castShadow){const T=t.get(C);T.shadowIntensity=J.intensity,T.shadowBias=J.bias,T.shadowNormalBias=J.normalBias,T.shadowRadius=J.radius,T.shadowMapSize=J.mapSize,i.spotShadow[x]=T,i.spotShadowMap[x]=Z,S++}x++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(W).multiplyScalar(z),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=X,p++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const J=C.shadow,T=t.get(C);T.shadowIntensity=J.intensity,T.shadowBias=J.bias,T.shadowNormalBias=J.normalBias,T.shadowRadius=J.radius,T.shadowMapSize=J.mapSize,T.shadowCameraNear=J.camera.near,T.shadowCameraFar=J.camera.far,i.pointShadow[g]=T,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=C.shadow.matrix,b++}i.point[g]=X,g++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(z),X.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[h]=X,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const F=i.hash;(F.directionalLength!==m||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==p||F.hemiLength!==h||F.numDirectionalShadows!==w||F.numPointShadows!==b||F.numSpotShadows!==S||F.numSpotMaps!==G||F.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+G-P,i.spotLightMap.length=G,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,F.directionalLength=m,F.pointLength=g,F.spotLength=x,F.rectAreaLength=p,F.hemiLength=h,F.numDirectionalShadows=w,F.numPointShadows=b,F.numSpotShadows=S,F.numSpotMaps=G,F.numLightProbes=R,i.version=Mg++)}function l(c,u){let f=0,d=0,m=0,g=0,x=0;const p=u.matrixWorldInverse;for(let h=0,w=c.length;h<w;h++){const b=c[h];if(b.isDirectionalLight){const S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),f++}else if(b.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),m++}else if(b.isRectAreaLight){const S=i.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){const S=i.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:i}}function Hl(n){const e=new yg(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Eg(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Hl(n),e.set(r,[a])):s>=o.length?(a=new Hl(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class bg extends Qi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Tg extends Qi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`;function Cg(n,e,t){let i=new Sa;const r=new Ze,s=new Ze,o=new nt,a=new bg({depthPacking:Md}),l=new Tg,c={},u=t.maxTextureSize,f={[Vn]:Ut,[Ut]:Vn,[En]:En},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:wg,fragmentShader:Ag}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new Cn;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new It(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let h=this.type;this.render=function(P,R,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const y=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),W=n.state;W.setBlending(zn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const z=h!==Sn&&this.type===Sn,j=h===Sn&&this.type!==Sn;for(let Z=0,X=P.length;Z<X;Z++){const J=P[Z],T=J.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;r.copy(T.mapSize);const q=T.getFrameExtents();if(r.multiply(q),s.copy(T.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/q.x),r.x=s.x*q.x,T.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/q.y),r.y=s.y*q.y,T.mapSize.y=s.y)),T.map===null||z===!0||j===!0){const ie=this.type!==Sn?{minFilter:Ot,magFilter:Ot}:{};T.map!==null&&T.map.dispose(),T.map=new Wn(r.x,r.y,ie),T.map.texture.name=J.name+".shadowMap",T.camera.updateProjectionMatrix()}n.setRenderTarget(T.map),n.clear();const ne=T.getViewportCount();for(let ie=0;ie<ne;ie++){const Ce=T.getViewport(ie);o.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),W.viewport(o),T.updateMatrices(J,ie),i=T.getFrustum(),S(R,F,T.camera,J,this.type)}T.isPointLightShadow!==!0&&this.type===Sn&&w(T,F),T.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(y,M,C)};function w(P,R){const F=e.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Wn(r.x,r.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(R,null,F,d,x,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(R,null,F,m,x,null)}function b(P,R,F,y){let M=null;const C=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)M=C;else if(M=F.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const W=M.uuid,z=R.uuid;let j=c[W];j===void 0&&(j={},c[W]=j);let Z=j[z];Z===void 0&&(Z=M.clone(),j[z]=Z,R.addEventListener("dispose",G)),M=Z}if(M.visible=R.visible,M.wireframe=R.wireframe,y===Sn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:f[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const W=n.properties.get(M);W.light=F}return M}function S(P,R,F,y,M){if(P.visible===!1)return;if(P.layers.test(R.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&M===Sn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);const z=e.update(P),j=P.material;if(Array.isArray(j)){const Z=z.groups;for(let X=0,J=Z.length;X<J;X++){const T=Z[X],q=j[T.materialIndex];if(q&&q.visible){const ne=b(P,q,y,M);P.onBeforeShadow(n,P,R,F,z,ne,T),n.renderBufferDirect(F,null,z,ne,P,T),P.onAfterShadow(n,P,R,F,z,ne,T)}}}else if(j.visible){const Z=b(P,j,y,M);P.onBeforeShadow(n,P,R,F,z,Z,null),n.renderBufferDirect(F,null,z,Z,P,null),P.onAfterShadow(n,P,R,F,z,Z,null)}}const W=P.children;for(let z=0,j=W.length;z<j;z++)S(W[z],R,F,y,M)}function G(P){P.target.removeEventListener("dispose",G);for(const F in c){const y=c[F],M=P.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Rg={[co]:uo,[ho]:mo,[fo]:go,[Gi]:po,[uo]:co,[mo]:ho,[go]:fo,[po]:Gi};function Pg(n,e){function t(){let L=!1;const le=new nt;let V=null;const K=new nt(0,0,0,0);return{setMask:function(fe){V!==fe&&!L&&(n.colorMask(fe,fe,fe,fe),V=fe)},setLocked:function(fe){L=fe},setClear:function(fe,de,Ie,dt,St){St===!0&&(fe*=dt,de*=dt,Ie*=dt),le.set(fe,de,Ie,dt),K.equals(le)===!1&&(n.clearColor(fe,de,Ie,dt),K.copy(le))},reset:function(){L=!1,V=null,K.set(-1,0,0,0)}}}function i(){let L=!1,le=!1,V=null,K=null,fe=null;return{setReversed:function(de){if(le!==de){const Ie=e.get("EXT_clip_control");le?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT);const dt=fe;fe=null,this.setClear(dt)}le=de},getReversed:function(){return le},setTest:function(de){de?ce(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(de){V!==de&&!L&&(n.depthMask(de),V=de)},setFunc:function(de){if(le&&(de=Rg[de]),K!==de){switch(de){case co:n.depthFunc(n.NEVER);break;case uo:n.depthFunc(n.ALWAYS);break;case ho:n.depthFunc(n.LESS);break;case Gi:n.depthFunc(n.LEQUAL);break;case fo:n.depthFunc(n.EQUAL);break;case po:n.depthFunc(n.GEQUAL);break;case mo:n.depthFunc(n.GREATER);break;case go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=de}},setLocked:function(de){L=de},setClear:function(de){fe!==de&&(le&&(de=1-de),n.clearDepth(de),fe=de)},reset:function(){L=!1,V=null,K=null,fe=null,le=!1}}}function r(){let L=!1,le=null,V=null,K=null,fe=null,de=null,Ie=null,dt=null,St=null;return{setTest:function(et){L||(et?ce(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(et){le!==et&&!L&&(n.stencilMask(et),le=et)},setFunc:function(et,Kt,fn){(V!==et||K!==Kt||fe!==fn)&&(n.stencilFunc(et,Kt,fn),V=et,K=Kt,fe=fn)},setOp:function(et,Kt,fn){(de!==et||Ie!==Kt||dt!==fn)&&(n.stencilOp(et,Kt,fn),de=et,Ie=Kt,dt=fn)},setLocked:function(et){L=et},setClear:function(et){St!==et&&(n.clearStencil(et),St=et)},reset:function(){L=!1,le=null,V=null,K=null,fe=null,de=null,Ie=null,dt=null,St=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,m=[],g=null,x=!1,p=null,h=null,w=null,b=null,S=null,G=null,P=null,R=new Ge(0,0,0),F=0,y=!1,M=null,C=null,W=null,z=null,j=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const T=n.getParameter(n.VERSION);T.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(T)[1]),X=J>=1):T.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),X=J>=2);let q=null,ne={};const ie=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),He=new nt().fromArray(ie),H=new nt().fromArray(Ce);function ee(L,le,V,K){const fe=new Uint8Array(4),de=n.createTexture();n.bindTexture(L,de),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<V;Ie++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(le+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return de}const Me={};Me[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(Gi),Ve(!1),We(qa),ce(n.CULL_FACE),U(zn);function ce(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ae(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function De(L,le){return f[L]!==le?(n.bindFramebuffer(L,le),f[L]=le,L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Be(L,le){let V=m,K=!1;if(L){V=d.get(le),V===void 0&&(V=[],d.set(le,V));const fe=L.textures;if(V.length!==fe.length||V[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ie=fe.length;de<Ie;de++)V[de]=n.COLOR_ATTACHMENT0+de;V.length=fe.length,K=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,K=!0);K&&n.drawBuffers(V)}function ut(L){return g!==L?(n.useProgram(L),g=L,!0):!1}const $e={[si]:n.FUNC_ADD,[qu]:n.FUNC_SUBTRACT,[Yu]:n.FUNC_REVERSE_SUBTRACT};$e[Ku]=n.MIN,$e[ju]=n.MAX;const ft={[Zu]:n.ZERO,[Ju]:n.ONE,[Qu]:n.SRC_COLOR,[ao]:n.SRC_ALPHA,[sd]:n.SRC_ALPHA_SATURATE,[id]:n.DST_COLOR,[td]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[lo]:n.ONE_MINUS_SRC_ALPHA,[rd]:n.ONE_MINUS_DST_COLOR,[nd]:n.ONE_MINUS_DST_ALPHA,[od]:n.CONSTANT_COLOR,[ad]:n.ONE_MINUS_CONSTANT_COLOR,[ld]:n.CONSTANT_ALPHA,[cd]:n.ONE_MINUS_CONSTANT_ALPHA};function U(L,le,V,K,fe,de,Ie,dt,St,et){if(L===zn){x===!0&&(Ae(n.BLEND),x=!1);return}if(x===!1&&(ce(n.BLEND),x=!0),L!==$u){if(L!==p||et!==y){if((h!==si||S!==si)&&(n.blendEquation(n.FUNC_ADD),h=si,S=si),et)switch(L){case Bi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oo:n.blendFunc(n.ONE,n.ONE);break;case Ya:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ka:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Bi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ya:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ka:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,b=null,G=null,P=null,R.set(0,0,0),F=0,p=L,y=et}return}fe=fe||le,de=de||V,Ie=Ie||K,(le!==h||fe!==S)&&(n.blendEquationSeparate($e[le],$e[fe]),h=le,S=fe),(V!==w||K!==b||de!==G||Ie!==P)&&(n.blendFuncSeparate(ft[V],ft[K],ft[de],ft[Ie]),w=V,b=K,G=de,P=Ie),(dt.equals(R)===!1||St!==F)&&(n.blendColor(dt.r,dt.g,dt.b,St),R.copy(dt),F=St),p=L,y=!1}function Bt(L,le){L.side===En?Ae(n.CULL_FACE):ce(n.CULL_FACE);let V=L.side===Ut;le&&(V=!V),Ve(V),L.blending===Bi&&L.transparent===!1?U(zn):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const K=L.stencilWrite;a.setTest(K),K&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),at(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(L){M!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),M=L)}function We(L){L!==Vu?(ce(n.CULL_FACE),L!==C&&(L===qa?n.cullFace(n.BACK):L===Wu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),C=L}function Te(L){L!==W&&(X&&n.lineWidth(L),W=L)}function at(L,le,V){L?(ce(n.POLYGON_OFFSET_FILL),(z!==le||j!==V)&&(n.polygonOffset(le,V),z=le,j=V)):Ae(n.POLYGON_OFFSET_FILL)}function Ee(L){L?ce(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function E(L){L===void 0&&(L=n.TEXTURE0+Z-1),q!==L&&(n.activeTexture(L),q=L)}function _(L,le,V){V===void 0&&(q===null?V=n.TEXTURE0+Z-1:V=q);let K=ne[V];K===void 0&&(K={type:void 0,texture:void 0},ne[V]=K),(K.type!==L||K.texture!==le)&&(q!==V&&(n.activeTexture(V),q=V),n.bindTexture(L,le||Me[L]),K.type=L,K.texture=le)}function k(){const L=ne[q];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qe(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(L){He.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),He.copy(L))}function ge(L){H.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),H.copy(L))}function Xe(L,le){let V=c.get(le);V===void 0&&(V=new WeakMap,c.set(le,V));let K=V.get(L);K===void 0&&(K=n.getUniformBlockIndex(le,L.name),V.set(L,K))}function ke(L,le){const K=c.get(le).get(L);l.get(le)!==K&&(n.uniformBlockBinding(le,K,L.__bindingPointIndex),l.set(le,K))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},q=null,ne={},f={},d=new WeakMap,m=[],g=null,x=!1,p=null,h=null,w=null,b=null,S=null,G=null,P=null,R=new Ge(0,0,0),F=0,y=!1,M=null,C=null,W=null,z=null,j=null,He.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:Ae,bindFramebuffer:De,drawBuffers:Be,useProgram:ut,setBlending:U,setMaterial:Bt,setFlipSided:Ve,setCullFace:We,setLineWidth:Te,setPolygonOffset:at,setScissorTest:Ee,activeTexture:E,bindTexture:_,unbindTexture:k,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:me,texImage3D:we,updateUBOMapping:Xe,uniformBlockBinding:ke,texStorage2D:qe,texStorage3D:re,texSubImage2D:$,texSubImage3D:Se,compressedTexSubImage2D:ue,compressedTexSubImage3D:pe,scissor:Re,viewport:ge,reset:rt}}function Gl(n,e,t,i){const r=Lg(i);switch(t){case bc:return n*e;case wc:return n*e;case Ac:return n*e*2;case ma:return n*e/r.components*r.byteLength;case ga:return n*e/r.components*r.byteLength;case Cc:return n*e*2/r.components*r.byteLength;case _a:return n*e*2/r.components*r.byteLength;case Tc:return n*e*3/r.components*r.byteLength;case tn:return n*e*4/r.components*r.byteLength;case va:return n*e*4/r.components*r.byteLength;case rs:case ss:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case os:case as:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:case bo:return Math.max(n,16)*Math.max(e,8)/4;case So:case Eo:return Math.max(n,8)*Math.max(e,8)/2;case To:case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Po:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case zo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ls:case Go:case Vo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rc:case Wo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xo:case $o:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lg(n){switch(n){case wn:case Sc:return{byteLength:1,components:1};case xr:case yc:case Er:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case hi:case ha:case ln:return{byteLength:4,components:1};case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Dg(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,_){return m?new OffscreenCanvas(E,_):fs("canvas")}function x(E,_,k){let Y=1;const Q=Ee(E);if((Q.width>k||Q.height>k)&&(Y=k/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const $=Math.floor(Y*Q.width),Se=Math.floor(Y*Q.height);f===void 0&&(f=g($,Se));const ue=_?g($,Se):f;return ue.width=$,ue.height=Se,ue.getContext("2d").drawImage(E,0,0,$,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Se+")."),ue}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function p(E){return E.generateMipmaps}function h(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,_,k,Y,Q=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=_;if(_===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),_===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),_===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),_===n.RGBA){const Se=Q?ms:Ye.getTransfer(Y);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Se===tt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function S(E,_){let k;return E?_===null||_===hi||_===Xi?k=n.DEPTH24_STENCIL8:_===ln?k=n.DEPTH32F_STENCIL8:_===xr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===hi||_===Xi?k=n.DEPTH_COMPONENT24:_===ln?k=n.DEPTH_COMPONENT32F:_===xr&&(k=n.DEPTH_COMPONENT16),k}function G(E,_){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ot&&E.minFilter!==an?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function P(E){const _=E.target;_.removeEventListener("dispose",P),F(_),_.isVideoTexture&&u.delete(_)}function R(E){const _=E.target;_.removeEventListener("dispose",R),M(_)}function F(E){const _=i.get(E);if(_.__webglInit===void 0)return;const k=E.source,Y=d.get(k);if(Y){const Q=Y[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(E),Object.keys(Y).length===0&&d.delete(k)}i.remove(E)}function y(E){const _=i.get(E);n.deleteTexture(_.__webglTexture);const k=E.source,Y=d.get(k);delete Y[_.__cacheKey],o.memory.textures--}function M(E){const _=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let Q=0;Q<_.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)n.deleteFramebuffer(_.__webglFramebuffer[Y]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const k=E.textures;for(let Y=0,Q=k.length;Y<Q;Y++){const $=i.get(k[Y]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(E)}let C=0;function W(){C=0}function z(){const E=C;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),C+=1,E}function j(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function Z(E,_){const k=i.get(E);if(E.isVideoTexture&&Te(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){const Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(k,E,_);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function X(E,_){const k=i.get(E);if(E.version>0&&k.__version!==E.version){H(k,E,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function J(E,_){const k=i.get(E);if(E.version>0&&k.__version!==E.version){H(k,E,_);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function T(E,_){const k=i.get(E);if(E.version>0&&k.__version!==E.version){ee(k,E,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}const q={[xo]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[Mo]:n.MIRRORED_REPEAT},ne={[Ot]:n.NEAREST,[vd]:n.NEAREST_MIPMAP_NEAREST,[Rr]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[Es]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},ie={[yd]:n.NEVER,[Cd]:n.ALWAYS,[Ed]:n.LESS,[Lc]:n.LEQUAL,[bd]:n.EQUAL,[Ad]:n.GEQUAL,[Td]:n.GREATER,[wd]:n.NOTEQUAL};function Ce(E,_){if(_.type===ln&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===an||_.magFilter===Es||_.magFilter===Rr||_.magFilter===ci||_.minFilter===an||_.minFilter===Es||_.minFilter===Rr||_.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,q[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,q[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,q[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ne[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ne[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ie[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ot||_.minFilter!==Rr&&_.minFilter!==ci||_.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function He(E,_){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",P));const Y=_.source;let Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));const $=j(_);if($!==E.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[$].usedTimes++;const Se=Q[E.__cacheKey];Se!==void 0&&(Q[E.__cacheKey].usedTimes--,Se.usedTimes===0&&y(_)),E.__cacheKey=$,E.__webglTexture=Q[$].texture}return k}function H(E,_,k){let Y=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=n.TEXTURE_3D);const Q=He(E,_),$=_.source;t.bindTexture(Y,E.__webglTexture,n.TEXTURE0+k);const Se=i.get($);if($.version!==Se.__version||Q===!0){t.activeTexture(n.TEXTURE0+k);const ue=Ye.getPrimaries(Ye.workingColorSpace),pe=_.colorSpace===On?null:Ye.getPrimaries(_.colorSpace),qe=_.colorSpace===On||ue===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let re=x(_.image,!1,r.maxTextureSize);re=at(_,re);const me=s.convert(_.format,_.colorSpace),we=s.convert(_.type);let Re=b(_.internalFormat,me,we,_.colorSpace,_.isVideoTexture);Ce(Y,_);let ge;const Xe=_.mipmaps,ke=_.isVideoTexture!==!0,rt=Se.__version===void 0||Q===!0,L=$.dataReady,le=G(_,re);if(_.isDepthTexture)Re=S(_.format===$i,_.type),rt&&(ke?t.texStorage2D(n.TEXTURE_2D,1,Re,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Re,re.width,re.height,0,me,we,null));else if(_.isDataTexture)if(Xe.length>0){ke&&rt&&t.texStorage2D(n.TEXTURE_2D,le,Re,Xe[0].width,Xe[0].height);for(let V=0,K=Xe.length;V<K;V++)ge=Xe[V],ke?L&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,ge.width,ge.height,me,we,ge.data):t.texImage2D(n.TEXTURE_2D,V,Re,ge.width,ge.height,0,me,we,ge.data);_.generateMipmaps=!1}else ke?(rt&&t.texStorage2D(n.TEXTURE_2D,le,Re,re.width,re.height),L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,me,we,re.data)):t.texImage2D(n.TEXTURE_2D,0,Re,re.width,re.height,0,me,we,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ke&&rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Re,Xe[0].width,Xe[0].height,re.depth);for(let V=0,K=Xe.length;V<K;V++)if(ge=Xe[V],_.format!==tn)if(me!==null)if(ke){if(L)if(_.layerUpdates.size>0){const fe=Gl(ge.width,ge.height,_.format,_.type);for(const de of _.layerUpdates){const Ie=ge.data.subarray(de*fe/ge.data.BYTES_PER_ELEMENT,(de+1)*fe/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,de,ge.width,ge.height,1,me,Ie)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,ge.width,ge.height,re.depth,me,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Re,ge.width,ge.height,re.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,ge.width,ge.height,re.depth,me,we,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,Re,ge.width,ge.height,re.depth,0,me,we,ge.data)}else{ke&&rt&&t.texStorage2D(n.TEXTURE_2D,le,Re,Xe[0].width,Xe[0].height);for(let V=0,K=Xe.length;V<K;V++)ge=Xe[V],_.format!==tn?me!==null?ke?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,V,Re,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?L&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,ge.width,ge.height,me,we,ge.data):t.texImage2D(n.TEXTURE_2D,V,Re,ge.width,ge.height,0,me,we,ge.data)}else if(_.isDataArrayTexture)if(ke){if(rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Re,re.width,re.height,re.depth),L)if(_.layerUpdates.size>0){const V=Gl(re.width,re.height,_.format,_.type);for(const K of _.layerUpdates){const fe=re.data.subarray(K*V/re.data.BYTES_PER_ELEMENT,(K+1)*V/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,re.width,re.height,1,me,we,fe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,me,we,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,re.width,re.height,re.depth,0,me,we,re.data);else if(_.isData3DTexture)ke?(rt&&t.texStorage3D(n.TEXTURE_3D,le,Re,re.width,re.height,re.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,me,we,re.data)):t.texImage3D(n.TEXTURE_3D,0,Re,re.width,re.height,re.depth,0,me,we,re.data);else if(_.isFramebufferTexture){if(rt)if(ke)t.texStorage2D(n.TEXTURE_2D,le,Re,re.width,re.height);else{let V=re.width,K=re.height;for(let fe=0;fe<le;fe++)t.texImage2D(n.TEXTURE_2D,fe,Re,V,K,0,me,we,null),V>>=1,K>>=1}}else if(Xe.length>0){if(ke&&rt){const V=Ee(Xe[0]);t.texStorage2D(n.TEXTURE_2D,le,Re,V.width,V.height)}for(let V=0,K=Xe.length;V<K;V++)ge=Xe[V],ke?L&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,me,we,ge):t.texImage2D(n.TEXTURE_2D,V,Re,me,we,ge);_.generateMipmaps=!1}else if(ke){if(rt){const V=Ee(re);t.texStorage2D(n.TEXTURE_2D,le,Re,V.width,V.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,we,re)}else t.texImage2D(n.TEXTURE_2D,0,Re,me,we,re);p(_)&&h(Y),Se.__version=$.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ee(E,_,k){if(_.image.length!==6)return;const Y=He(E,_),Q=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+k);const $=i.get(Q);if(Q.version!==$.__version||Y===!0){t.activeTexture(n.TEXTURE0+k);const Se=Ye.getPrimaries(Ye.workingColorSpace),ue=_.colorSpace===On?null:Ye.getPrimaries(_.colorSpace),pe=_.colorSpace===On||Se===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const qe=_.isCompressedTexture||_.image[0].isCompressedTexture,re=_.image[0]&&_.image[0].isDataTexture,me=[];for(let K=0;K<6;K++)!qe&&!re?me[K]=x(_.image[K],!0,r.maxCubemapSize):me[K]=re?_.image[K].image:_.image[K],me[K]=at(_,me[K]);const we=me[0],Re=s.convert(_.format,_.colorSpace),ge=s.convert(_.type),Xe=b(_.internalFormat,Re,ge,_.colorSpace),ke=_.isVideoTexture!==!0,rt=$.__version===void 0||Y===!0,L=Q.dataReady;let le=G(_,we);Ce(n.TEXTURE_CUBE_MAP,_);let V;if(qe){ke&&rt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,Xe,we.width,we.height);for(let K=0;K<6;K++){V=me[K].mipmaps;for(let fe=0;fe<V.length;fe++){const de=V[fe];_.format!==tn?Re!==null?ke?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,de.width,de.height,Re,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,Xe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,de.width,de.height,Re,ge,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,Xe,de.width,de.height,0,Re,ge,de.data)}}}else{if(V=_.mipmaps,ke&&rt){V.length>0&&le++;const K=Ee(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,Xe,K.width,K.height)}for(let K=0;K<6;K++)if(re){ke?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,me[K].width,me[K].height,Re,ge,me[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xe,me[K].width,me[K].height,0,Re,ge,me[K].data);for(let fe=0;fe<V.length;fe++){const Ie=V[fe].image[K].image;ke?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,Ie.width,Ie.height,Re,ge,Ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,Xe,Ie.width,Ie.height,0,Re,ge,Ie.data)}}else{ke?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Re,ge,me[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xe,Re,ge,me[K]);for(let fe=0;fe<V.length;fe++){const de=V[fe];ke?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,Re,ge,de.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,Xe,Re,ge,de.image[K])}}}p(_)&&h(n.TEXTURE_CUBE_MAP),$.__version=Q.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Me(E,_,k,Y,Q,$){const Se=s.convert(k.format,k.colorSpace),ue=s.convert(k.type),pe=b(k.internalFormat,Se,ue,k.colorSpace),qe=i.get(_),re=i.get(k);if(re.__renderTarget=_,!qe.__hasExternalTextures){const me=Math.max(1,_.width>>$),we=Math.max(1,_.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,pe,me,we,_.depth,0,Se,ue,null):t.texImage2D(Q,$,pe,me,we,0,Se,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),We(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,re.__webglTexture,0,Ve(_)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,re.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(E,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){const Y=_.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,$=S(_.stencilBuffer,Q),Se=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Ve(_);We(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,$,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,$,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,$,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,E)}else{const Y=_.textures;for(let Q=0;Q<Y.length;Q++){const $=Y[Q],Se=s.convert($.format,$.colorSpace),ue=s.convert($.type),pe=b($.internalFormat,Se,ue,$.colorSpace),qe=Ve(_);k&&We(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,pe,_.width,_.height):We(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe,pe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,pe,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(E,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);const Q=Y.__webglTexture,$=Ve(_);if(_.depthTexture.format===zi)We(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(_.depthTexture.format===$i)We(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function De(E){const _=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const Y=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=Y}if(E.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ae(_.__webglFramebuffer,E)}else if(k){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=n.createRenderbuffer(),ce(_.__webglDepthbuffer[Y],E,!1);else{const Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ce(_.__webglDepthbuffer,E,!1);else{const Y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(E,_,k){const Y=i.get(E);_!==void 0&&Me(Y.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&De(E)}function ut(E){const _=E.texture,k=i.get(E),Y=i.get(_);E.addEventListener("dispose",R);const Q=E.textures,$=E.isWebGLCubeRenderTarget===!0,Se=Q.length>1;if(Se||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=_.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let pe=0;pe<_.mipmaps.length;pe++)k.__webglFramebuffer[ue][pe]=n.createFramebuffer()}else k.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<_.mipmaps.length;ue++)k.__webglFramebuffer[ue]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ue=0,pe=Q.length;ue<pe;ue++){const qe=i.get(Q[ue]);qe.__webglTexture===void 0&&(qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&We(E)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<Q.length;ue++){const pe=Q[ue];k.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);const qe=s.convert(pe.format,pe.colorSpace),re=s.convert(pe.type),me=b(pe.internalFormat,qe,re,pe.colorSpace,E.isXRRenderTarget===!0),we=Ve(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,we,me,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,_);for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0)for(let pe=0;pe<_.mipmaps.length;pe++)Me(k.__webglFramebuffer[ue][pe],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,pe);else Me(k.__webglFramebuffer[ue],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);p(_)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ue=0,pe=Q.length;ue<pe;ue++){const qe=Q[ue],re=i.get(qe);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Ce(n.TEXTURE_2D,qe),Me(k.__webglFramebuffer,E,qe,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),p(qe)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ue=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Y.__webglTexture),Ce(ue,_),_.mipmaps&&_.mipmaps.length>0)for(let pe=0;pe<_.mipmaps.length;pe++)Me(k.__webglFramebuffer[pe],E,_,n.COLOR_ATTACHMENT0,ue,pe);else Me(k.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,ue,0);p(_)&&h(ue),t.unbindTexture()}E.depthBuffer&&De(E)}function $e(E){const _=E.textures;for(let k=0,Y=_.length;k<Y;k++){const Q=_[k];if(p(Q)){const $=w(E),Se=i.get(Q).__webglTexture;t.bindTexture($,Se),h($),t.unbindTexture()}}}const ft=[],U=[];function Bt(E){if(E.samples>0){if(We(E)===!1){const _=E.textures,k=E.width,Y=E.height;let Q=n.COLOR_BUFFER_BIT;const $=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(E),ue=_.length>1;if(ue)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);const qe=i.get(_[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qe,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,Q,n.NEAREST),l===!0&&(ft.length=0,U.length=0,ft.push(n.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ft.push($),U.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);const qe=i.get(_[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Ve(E){return Math.min(r.maxSamples,E.samples)}function We(E){const _=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Te(E){const _=o.render.frame;u.get(E)!==_&&(u.set(E,_),E.update())}function at(E,_){const k=E.colorSpace,Y=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==ji&&k!==On&&(Ye.getTransfer(k)===tt?(Y!==tn||Q!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=T,this.rebindTextures=Be,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=We}function Ig(n,e){function t(i,r=On){let s;const o=Ye.getTransfer(r);if(i===wn)return n.UNSIGNED_BYTE;if(i===fa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ec)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sc)return n.BYTE;if(i===yc)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===ha)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===ln)return n.FLOAT;if(i===Er)return n.HALF_FLOAT;if(i===bc)return n.ALPHA;if(i===Tc)return n.RGB;if(i===tn)return n.RGBA;if(i===wc)return n.LUMINANCE;if(i===Ac)return n.LUMINANCE_ALPHA;if(i===zi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===ma)return n.RED;if(i===ga)return n.RED_INTEGER;if(i===Cc)return n.RG;if(i===_a)return n.RG_INTEGER;if(i===va)return n.RGBA_INTEGER;if(i===rs||i===ss||i===os||i===as)if(o===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===rs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===rs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ss)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===os)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===as)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===So||i===yo||i===Eo||i===bo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===So)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===To||i===wo||i===Ao)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===To||i===wo)return o===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ao)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Co||i===Ro||i===Po||i===Lo||i===Do||i===Io||i===Uo||i===No||i===Fo||i===ko||i===Oo||i===Bo||i===zo||i===Ho)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Co)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Po)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Do)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Io)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===No)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ko)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zo)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ho)return o===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ls||i===Go||i===Vo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ls)return o===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Go)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rc||i===Wo||i===Xo||i===$o)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ls)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$o)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Ug extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Vt extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ng={type:"move"};class Js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,i),h=this._getHandJoint(c,x);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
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

}`;class Og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new wt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new An({vertexShader:Fg,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bg extends Zi{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,g=null;const x=new Og,p=t.getContextAttributes();let h=null,w=null;const b=[],S=[],G=new Ze;let P=null;const R=new Dt;R.viewport=new nt;const F=new Dt;F.viewport=new nt;const y=[R,F],M=new Ug;let C=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ee=b[H];return ee===void 0&&(ee=new Js,b[H]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(H){let ee=b[H];return ee===void 0&&(ee=new Js,b[H]=ee),ee.getGripSpace()},this.getHand=function(H){let ee=b[H];return ee===void 0&&(ee=new Js,b[H]=ee),ee.getHandSpace()};function z(H){const ee=S.indexOf(H.inputSource);if(ee===-1)return;const Me=b[ee];Me!==void 0&&(Me.update(H.inputSource,H.frame,c||o),Me.dispatchEvent({type:H.type,data:H.inputSource}))}function j(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",Z);for(let H=0;H<b.length;H++){const ee=S[H];ee!==null&&(S[H]=null,b[H].disconnect(ee))}C=null,W=null,x.reset(),e.setRenderTarget(h),m=null,d=null,f=null,r=null,w=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",j),r.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(G),r.renderState.layers===void 0){const ee={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Wn(m.framebufferWidth,m.framebufferHeight,{format:tn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ee=null,Me=null,ce=null;p.depth&&(ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=p.stencil?$i:zi,Me=p.stencil?Xi:hi);const Ae={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Ae),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Wn(d.textureWidth,d.textureHeight,{format:tn,type:wn,depthTexture:new Vc(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(H){for(let ee=0;ee<H.removed.length;ee++){const Me=H.removed[ee],ce=S.indexOf(Me);ce>=0&&(S[ce]=null,b[ce].disconnect(Me))}for(let ee=0;ee<H.added.length;ee++){const Me=H.added[ee];let ce=S.indexOf(Me);if(ce===-1){for(let De=0;De<b.length;De++)if(De>=S.length){S.push(Me),ce=De;break}else if(S[De]===null){S[De]=Me,ce=De;break}if(ce===-1)break}const Ae=b[ce];Ae&&Ae.connect(Me)}}const X=new N,J=new N;function T(H,ee,Me){X.setFromMatrixPosition(ee.matrixWorld),J.setFromMatrixPosition(Me.matrixWorld);const ce=X.distanceTo(J),Ae=ee.projectionMatrix.elements,De=Me.projectionMatrix.elements,Be=Ae[14]/(Ae[10]-1),ut=Ae[14]/(Ae[10]+1),$e=(Ae[9]+1)/Ae[5],ft=(Ae[9]-1)/Ae[5],U=(Ae[8]-1)/Ae[0],Bt=(De[8]+1)/De[0],Ve=Be*U,We=Be*Bt,Te=ce/(-U+Bt),at=Te*-U;if(ee.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(at),H.translateZ(Te),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Ae[10]===-1)H.projectionMatrix.copy(ee.projectionMatrix),H.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Ee=Be+Te,E=ut+Te,_=Ve-at,k=We+(ce-at),Y=$e*ut/E*Ee,Q=ft*ut/E*Ee;H.projectionMatrix.makePerspective(_,k,Y,Q,Ee,E),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function q(H,ee){ee===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ee.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let ee=H.near,Me=H.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),M.near=F.near=R.near=ee,M.far=F.far=R.far=Me,(C!==M.near||W!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,W=M.far),R.layers.mask=H.layers.mask|2,F.layers.mask=H.layers.mask|4,M.layers.mask=R.layers.mask|F.layers.mask;const ce=H.parent,Ae=M.cameras;q(M,ce);for(let De=0;De<Ae.length;De++)q(Ae[De],ce);Ae.length===2?T(M,R,F):M.projectionMatrix.copy(R.projectionMatrix),ne(H,M,ce)};function ne(H,ee,Me){Me===null?H.matrix.copy(ee.matrixWorld):(H.matrix.copy(Me.matrixWorld),H.matrix.invert(),H.matrix.multiply(ee.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ee.projectionMatrix),H.projectionMatrixInverse.copy(ee.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Yo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ie=null;function Ce(H,ee){if(u=ee.getViewerPose(c||o),g=ee,u!==null){const Me=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let ce=!1;Me.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let De=0;De<Me.length;De++){const Be=Me[De];let ut=null;if(m!==null)ut=m.getViewport(Be);else{const ft=f.getViewSubImage(d,Be);ut=ft.viewport,De===0&&(e.setRenderTargetTextures(w,ft.colorTexture,d.ignoreDepthValues?void 0:ft.depthStencilTexture),e.setRenderTarget(w))}let $e=y[De];$e===void 0&&($e=new Dt,$e.layers.enable(De),$e.viewport=new nt,y[De]=$e),$e.matrix.fromArray(Be.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Be.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ut.x,ut.y,ut.width,ut.height),De===0&&(M.matrix.copy($e.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push($e)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const De=f.getDepthInformation(Me[0]);De&&De.isValid&&De.texture&&x.init(e,De,r.renderState)}}for(let Me=0;Me<b.length;Me++){const ce=S[Me],Ae=b[Me];ce!==null&&Ae!==void 0&&Ae.update(ce,ee,c||o)}ie&&ie(H,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const He=new Gc;He.setAnimationLoop(Ce),this.setAnimationLoop=function(H){ie=H},this.dispose=function(){}}}const ti=new un,zg=new it;function Hg(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,Bc(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,w,b,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),f(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h)):h.isMeshStandardMaterial?(s(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,S)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),x(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,w,b):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Ut&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Ut&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const w=e.get(h),b=w.envMap,S=w.envMapRotation;b&&(p.envMap.value=b,ti.copy(S),ti.x*=-1,ti.y*=-1,ti.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),p.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(ti)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,w,b){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*w,p.scale.value=b*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,w){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ut&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){const w=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Gg(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){const S=b.program;i.uniformBlockBinding(w,S)}function c(w,b){let S=r[w.id];S===void 0&&(g(w),S=u(w),r[w.id]=S,w.addEventListener("dispose",p));const G=b.program;i.updateUBOMapping(w,G);const P=e.render.frame;s[w.id]!==P&&(d(w),s[w.id]=P)}function u(w){const b=f();w.__bindingPointIndex=b;const S=n.createBuffer(),G=w.__size,P=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,G,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const b=r[w.id],S=w.uniforms,G=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let P=0,R=S.length;P<R;P++){const F=Array.isArray(S[P])?S[P]:[S[P]];for(let y=0,M=F.length;y<M;y++){const C=F[y];if(m(C,P,y,G)===!0){const W=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let j=0;for(let Z=0;Z<z.length;Z++){const X=z[Z],J=x(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,W+j,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,j),j+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,b,S,G){const P=w.value,R=b+"_"+S;if(G[R]===void 0)return typeof P=="number"||typeof P=="boolean"?G[R]=P:G[R]=P.clone(),!0;{const F=G[R];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return G[R]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function g(w){const b=w.uniforms;let S=0;const G=16;for(let R=0,F=b.length;R<F;R++){const y=Array.isArray(b[R])?b[R]:[b[R]];for(let M=0,C=y.length;M<C;M++){const W=y[M],z=Array.isArray(W.value)?W.value:[W.value];for(let j=0,Z=z.length;j<Z;j++){const X=z[j],J=x(X),T=S%G,q=T%J.boundary,ne=T+q;S+=q,ne!==0&&G-ne<J.storage&&(S+=G-ne),W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=S,S+=J.storage}}}const P=S%G;return P>0&&(S+=G-P),w.__size=S,w.__cache={},this}function x(w){const b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function p(w){const b=w.target;b.removeEventListener("dispose",p);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(const w in r)n.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class Yc{constructor(e={}){const{canvas:t=Pd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,h=null;const w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=Hn,this.toneMappingExposure=1;const S=this;let G=!1,P=0,R=0,F=null,y=-1,M=null;const C=new nt,W=new nt;let z=null;const j=new Ge(0);let Z=0,X=t.width,J=t.height,T=1,q=null,ne=null;const ie=new nt(0,0,X,J),Ce=new nt(0,0,X,J);let He=!1;const H=new Sa;let ee=!1,Me=!1;const ce=new it,Ae=new it,De=new N,Be=new nt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function ft(){return F===null?T:1}let U=i;function Bt(v,D){return t.getContext(v,D)}try{const v={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ua}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",de,!1),U===null){const D="webgl2";if(U=Bt(D,v),U===null)throw Bt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Ve,We,Te,at,Ee,E,_,k,Y,Q,$,Se,ue,pe,qe,re,me,we,Re,ge,Xe,ke,rt,L;function le(){Ve=new Yp(U),Ve.init(),ke=new Ig(U,Ve),We=new Gp(U,Ve,e,ke),Te=new Pg(U,Ve),We.reverseDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),at=new Zp(U),Ee=new mg,E=new Dg(U,Ve,Te,Ee,We,ke,at),_=new Wp(S),k=new qp(S),Y=new ih(U),rt=new zp(U,Y),Q=new Kp(U,Y,at,rt),$=new Qp(U,Q,Y,at),Re=new Jp(U,We,E),re=new Vp(Ee),Se=new pg(S,_,k,Ve,We,rt,re),ue=new Hg(S,Ee),pe=new _g,qe=new Eg(Ve),we=new Bp(S,_,k,Te,$,m,l),me=new Cg(S,$,We),L=new Gg(U,at,We,Te),ge=new Hp(U,Ve,at),Xe=new jp(U,Ve,at),at.programs=Se.programs,S.capabilities=We,S.extensions=Ve,S.properties=Ee,S.renderLists=pe,S.shadowMap=me,S.state=Te,S.info=at}le();const V=new Bg(S,U);this.xr=V,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const v=Ve.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=Ve.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(v){v!==void 0&&(T=v,this.setSize(X,J,!1))},this.getSize=function(v){return v.set(X,J)},this.setSize=function(v,D,O=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=v,J=D,t.width=Math.floor(v*T),t.height=Math.floor(D*T),O===!0&&(t.style.width=v+"px",t.style.height=D+"px"),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(X*T,J*T).floor()},this.setDrawingBufferSize=function(v,D,O){X=v,J=D,T=O,t.width=Math.floor(v*O),t.height=Math.floor(D*O),this.setViewport(0,0,v,D)},this.getCurrentViewport=function(v){return v.copy(C)},this.getViewport=function(v){return v.copy(ie)},this.setViewport=function(v,D,O,B){v.isVector4?ie.set(v.x,v.y,v.z,v.w):ie.set(v,D,O,B),Te.viewport(C.copy(ie).multiplyScalar(T).round())},this.getScissor=function(v){return v.copy(Ce)},this.setScissor=function(v,D,O,B){v.isVector4?Ce.set(v.x,v.y,v.z,v.w):Ce.set(v,D,O,B),Te.scissor(W.copy(Ce).multiplyScalar(T).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(v){Te.setScissorTest(He=v)},this.setOpaqueSort=function(v){q=v},this.setTransparentSort=function(v){ne=v},this.getClearColor=function(v){return v.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor.apply(we,arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha.apply(we,arguments)},this.clear=function(v=!0,D=!0,O=!0){let B=0;if(v){let I=!1;if(F!==null){const se=F.texture.format;I=se===va||se===_a||se===ga}if(I){const se=F.texture.type,he=se===wn||se===hi||se===xr||se===Xi||se===fa||se===pa,_e=we.getClearColor(),ve=we.getClearAlpha(),Le=_e.r,Ue=_e.g,xe=_e.b;he?(g[0]=Le,g[1]=Ue,g[2]=xe,g[3]=ve,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Le,x[1]=Ue,x[2]=xe,x[3]=ve,U.clearBufferiv(U.COLOR,0,x))}else B|=U.COLOR_BUFFER_BIT}D&&(B|=U.DEPTH_BUFFER_BIT),O&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),pe.dispose(),qe.dispose(),Ee.dispose(),_.dispose(),k.dispose(),$.dispose(),rt.dispose(),L.dispose(),Se.dispose(),V.dispose(),V.removeEventListener("sessionstart",Ba),V.removeEventListener("sessionend",za),Kn.stop()};function K(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const v=at.autoReset,D=me.enabled,O=me.autoUpdate,B=me.needsUpdate,I=me.type;le(),at.autoReset=v,me.enabled=D,me.autoUpdate=O,me.needsUpdate=B,me.type=I}function de(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ie(v){const D=v.target;D.removeEventListener("dispose",Ie),dt(D)}function dt(v){St(v),Ee.remove(v)}function St(v){const D=Ee.get(v).programs;D!==void 0&&(D.forEach(function(O){Se.releaseProgram(O)}),v.isShaderMaterial&&Se.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,O,B,I,se){D===null&&(D=ut);const he=I.isMesh&&I.matrixWorld.determinant()<0,_e=zu(v,D,O,B,I);Te.setMaterial(B,he);let ve=O.index,Le=1;if(B.wireframe===!0){if(ve=Q.getWireframeAttribute(O),ve===void 0)return;Le=2}const Ue=O.drawRange,xe=O.attributes.position;let Ke=Ue.start*Le,st=(Ue.start+Ue.count)*Le;se!==null&&(Ke=Math.max(Ke,se.start*Le),st=Math.min(st,(se.start+se.count)*Le)),ve!==null?(Ke=Math.max(Ke,0),st=Math.min(st,ve.count)):xe!=null&&(Ke=Math.max(Ke,0),st=Math.min(st,xe.count));const lt=st-Ke;if(lt<0||lt===1/0)return;rt.setup(I,B,_e,O,ve);let Rt,Je=ge;if(ve!==null&&(Rt=Y.get(ve),Je=Xe,Je.setIndex(Rt)),I.isMesh)B.wireframe===!0?(Te.setLineWidth(B.wireframeLinewidth*ft()),Je.setMode(U.LINES)):Je.setMode(U.TRIANGLES);else if(I.isLine){let ye=B.linewidth;ye===void 0&&(ye=1),Te.setLineWidth(ye*ft()),I.isLineSegments?Je.setMode(U.LINES):I.isLineLoop?Je.setMode(U.LINE_LOOP):Je.setMode(U.LINE_STRIP)}else I.isPoints?Je.setMode(U.POINTS):I.isSprite&&Je.setMode(U.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Je.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))Je.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const ye=I._multiDrawStarts,pn=I._multiDrawCounts,Qe=I._multiDrawCount,jt=ve?Y.get(ve).bytesPerElement:1,Mi=Ee.get(B).currentProgram.getUniforms();for(let Nt=0;Nt<Qe;Nt++)Mi.setValue(U,"_gl_DrawID",Nt),Je.render(ye[Nt]/jt,pn[Nt])}else if(I.isInstancedMesh)Je.renderInstances(Ke,lt,I.count);else if(O.isInstancedBufferGeometry){const ye=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,pn=Math.min(O.instanceCount,ye);Je.renderInstances(Ke,lt,pn)}else Je.render(Ke,lt)};function et(v,D,O){v.transparent===!0&&v.side===En&&v.forceSinglePass===!1?(v.side=Ut,v.needsUpdate=!0,Cr(v,D,O),v.side=Vn,v.needsUpdate=!0,Cr(v,D,O),v.side=En):Cr(v,D,O)}this.compile=function(v,D,O=null){O===null&&(O=v),h=qe.get(O),h.init(D),b.push(h),O.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(h.pushLight(I),I.castShadow&&h.pushShadow(I))}),v!==O&&v.traverseVisible(function(I){I.isLight&&I.layers.test(D.layers)&&(h.pushLight(I),I.castShadow&&h.pushShadow(I))}),h.setupLights();const B=new Set;return v.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const se=I.material;if(se)if(Array.isArray(se))for(let he=0;he<se.length;he++){const _e=se[he];et(_e,O,I),B.add(_e)}else et(se,O,I),B.add(se)}),b.pop(),h=null,B},this.compileAsync=function(v,D,O=null){const B=this.compile(v,D,O);return new Promise(I=>{function se(){if(B.forEach(function(he){Ee.get(he).currentProgram.isReady()&&B.delete(he)}),B.size===0){I(v);return}setTimeout(se,10)}Ve.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Kt=null;function fn(v){Kt&&Kt(v)}function Ba(){Kn.stop()}function za(){Kn.start()}const Kn=new Gc;Kn.setAnimationLoop(fn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(v){Kt=v,V.setAnimationLoop(v),v===null?Kn.stop():Kn.start()},V.addEventListener("sessionstart",Ba),V.addEventListener("sessionend",za),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(D),D=V.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,D,F),h=qe.get(v,b.length),h.init(D),b.push(h),Ae.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),H.setFromProjectionMatrix(Ae),Me=this.localClippingEnabled,ee=re.init(this.clippingPlanes,Me),p=pe.get(v,w.length),p.init(),w.push(p),V.enabled===!0&&V.isPresenting===!0){const se=S.xr.getDepthSensingMesh();se!==null&&ys(se,D,-1/0,S.sortObjects)}ys(v,D,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(q,ne),$e=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,$e&&we.addToRenderList(p,v),this.info.render.frame++,ee===!0&&re.beginShadows();const O=h.state.shadowsArray;me.render(O,v,D),ee===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=p.opaque,I=p.transmissive;if(h.setupLights(),D.isArrayCamera){const se=D.cameras;if(I.length>0)for(let he=0,_e=se.length;he<_e;he++){const ve=se[he];Ga(B,I,v,ve)}$e&&we.render(v);for(let he=0,_e=se.length;he<_e;he++){const ve=se[he];Ha(p,v,ve,ve.viewport)}}else I.length>0&&Ga(B,I,v,D),$e&&we.render(v),Ha(p,v,D);F!==null&&(E.updateMultisampleRenderTarget(F),E.updateRenderTargetMipmap(F)),v.isScene===!0&&v.onAfterRender(S,v,D),rt.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(h=b[b.length-1],ee===!0&&re.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function ys(v,D,O,B){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)O=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)h.pushLight(v),v.castShadow&&h.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||H.intersectsSprite(v)){B&&Be.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Ae);const he=$.update(v),_e=v.material;_e.visible&&p.push(v,he,_e,O,Be.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||H.intersectsObject(v))){const he=$.update(v),_e=v.material;if(B&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Be.copy(v.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Be.copy(he.boundingSphere.center)),Be.applyMatrix4(v.matrixWorld).applyMatrix4(Ae)),Array.isArray(_e)){const ve=he.groups;for(let Le=0,Ue=ve.length;Le<Ue;Le++){const xe=ve[Le],Ke=_e[xe.materialIndex];Ke&&Ke.visible&&p.push(v,he,Ke,O,Be.z,xe)}}else _e.visible&&p.push(v,he,_e,O,Be.z,null)}}const se=v.children;for(let he=0,_e=se.length;he<_e;he++)ys(se[he],D,O,B)}function Ha(v,D,O,B){const I=v.opaque,se=v.transmissive,he=v.transparent;h.setupLightsView(O),ee===!0&&re.setGlobalState(S.clippingPlanes,O),B&&Te.viewport(C.copy(B)),I.length>0&&Ar(I,D,O),se.length>0&&Ar(se,D,O),he.length>0&&Ar(he,D,O),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ga(v,D,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[B.id]===void 0&&(h.state.transmissionRenderTarget[B.id]=new Wn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Er:wn,minFilter:ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const se=h.state.transmissionRenderTarget[B.id],he=B.viewport||C;se.setSize(he.z,he.w);const _e=S.getRenderTarget();S.setRenderTarget(se),S.getClearColor(j),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),$e&&we.render(O);const ve=S.toneMapping;S.toneMapping=Hn;const Le=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),h.setupLightsView(B),ee===!0&&re.setGlobalState(S.clippingPlanes,B),Ar(v,O,B),E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let xe=0,Ke=D.length;xe<Ke;xe++){const st=D[xe],lt=st.object,Rt=st.geometry,Je=st.material,ye=st.group;if(Je.side===En&&lt.layers.test(B.layers)){const pn=Je.side;Je.side=Ut,Je.needsUpdate=!0,Va(lt,O,B,Rt,Je,ye),Je.side=pn,Je.needsUpdate=!0,Ue=!0}}Ue===!0&&(E.updateMultisampleRenderTarget(se),E.updateRenderTargetMipmap(se))}S.setRenderTarget(_e),S.setClearColor(j,Z),Le!==void 0&&(B.viewport=Le),S.toneMapping=ve}function Ar(v,D,O){const B=D.isScene===!0?D.overrideMaterial:null;for(let I=0,se=v.length;I<se;I++){const he=v[I],_e=he.object,ve=he.geometry,Le=B===null?he.material:B,Ue=he.group;_e.layers.test(O.layers)&&Va(_e,D,O,ve,Le,Ue)}}function Va(v,D,O,B,I,se){v.onBeforeRender(S,D,O,B,I,se),v.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),I.onBeforeRender(S,D,O,B,v,se),I.transparent===!0&&I.side===En&&I.forceSinglePass===!1?(I.side=Ut,I.needsUpdate=!0,S.renderBufferDirect(O,D,B,I,v,se),I.side=Vn,I.needsUpdate=!0,S.renderBufferDirect(O,D,B,I,v,se),I.side=En):S.renderBufferDirect(O,D,B,I,v,se),v.onAfterRender(S,D,O,B,I,se)}function Cr(v,D,O){D.isScene!==!0&&(D=ut);const B=Ee.get(v),I=h.state.lights,se=h.state.shadowsArray,he=I.state.version,_e=Se.getParameters(v,I.state,se,D,O),ve=Se.getProgramCacheKey(_e);let Le=B.programs;B.environment=v.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(v.isMeshStandardMaterial?k:_).get(v.envMap||B.environment),B.envMapRotation=B.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Le===void 0&&(v.addEventListener("dispose",Ie),Le=new Map,B.programs=Le);let Ue=Le.get(ve);if(Ue!==void 0){if(B.currentProgram===Ue&&B.lightsStateVersion===he)return Xa(v,_e),Ue}else _e.uniforms=Se.getUniforms(v),v.onBeforeCompile(_e,S),Ue=Se.acquireProgram(_e,ve),Le.set(ve,Ue),B.uniforms=_e.uniforms;const xe=B.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(xe.clippingPlanes=re.uniform),Xa(v,_e),B.needsLights=Gu(v),B.lightsStateVersion=he,B.needsLights&&(xe.ambientLightColor.value=I.state.ambient,xe.lightProbe.value=I.state.probe,xe.directionalLights.value=I.state.directional,xe.directionalLightShadows.value=I.state.directionalShadow,xe.spotLights.value=I.state.spot,xe.spotLightShadows.value=I.state.spotShadow,xe.rectAreaLights.value=I.state.rectArea,xe.ltc_1.value=I.state.rectAreaLTC1,xe.ltc_2.value=I.state.rectAreaLTC2,xe.pointLights.value=I.state.point,xe.pointLightShadows.value=I.state.pointShadow,xe.hemisphereLights.value=I.state.hemi,xe.directionalShadowMap.value=I.state.directionalShadowMap,xe.directionalShadowMatrix.value=I.state.directionalShadowMatrix,xe.spotShadowMap.value=I.state.spotShadowMap,xe.spotLightMatrix.value=I.state.spotLightMatrix,xe.spotLightMap.value=I.state.spotLightMap,xe.pointShadowMap.value=I.state.pointShadowMap,xe.pointShadowMatrix.value=I.state.pointShadowMatrix),B.currentProgram=Ue,B.uniformsList=null,Ue}function Wa(v){if(v.uniformsList===null){const D=v.currentProgram.getUniforms();v.uniformsList=cs.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function Xa(v,D){const O=Ee.get(v);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function zu(v,D,O,B,I){D.isScene!==!0&&(D=ut),E.resetTextureUnits();const se=D.fog,he=B.isMeshStandardMaterial?D.environment:null,_e=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ji,ve=(B.isMeshStandardMaterial?k:_).get(B.envMap||he),Le=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ue=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),xe=!!O.morphAttributes.position,Ke=!!O.morphAttributes.normal,st=!!O.morphAttributes.color;let lt=Hn;B.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(lt=S.toneMapping);const Rt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Je=Rt!==void 0?Rt.length:0,ye=Ee.get(B),pn=h.state.lights;if(ee===!0&&(Me===!0||v!==M)){const zt=v===M&&B.id===y;re.setState(B,v,zt)}let Qe=!1;B.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==pn.state.version||ye.outputColorSpace!==_e||I.isBatchedMesh&&ye.batching===!1||!I.isBatchedMesh&&ye.batching===!0||I.isBatchedMesh&&ye.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&ye.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&ye.instancing===!1||!I.isInstancedMesh&&ye.instancing===!0||I.isSkinnedMesh&&ye.skinning===!1||!I.isSkinnedMesh&&ye.skinning===!0||I.isInstancedMesh&&ye.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&ye.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&ye.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&ye.instancingMorph===!1&&I.morphTexture!==null||ye.envMap!==ve||B.fog===!0&&ye.fog!==se||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==re.numPlanes||ye.numIntersection!==re.numIntersection)||ye.vertexAlphas!==Le||ye.vertexTangents!==Ue||ye.morphTargets!==xe||ye.morphNormals!==Ke||ye.morphColors!==st||ye.toneMapping!==lt||ye.morphTargetsCount!==Je)&&(Qe=!0):(Qe=!0,ye.__version=B.version);let jt=ye.currentProgram;Qe===!0&&(jt=Cr(B,D,I));let Mi=!1,Nt=!1,ir=!1;const ct=jt.getUniforms(),rn=ye.uniforms;if(Te.useProgram(jt.program)&&(Mi=!0,Nt=!0,ir=!0),B.id!==y&&(y=B.id,Nt=!0),Mi||M!==v){Te.buffers.depth.getReversed()?(ce.copy(v.projectionMatrix),Dd(ce),Id(ce),ct.setValue(U,"projectionMatrix",ce)):ct.setValue(U,"projectionMatrix",v.projectionMatrix),ct.setValue(U,"viewMatrix",v.matrixWorldInverse);const Rn=ct.map.cameraPosition;Rn!==void 0&&Rn.setValue(U,De.setFromMatrixPosition(v.matrixWorld)),We.logarithmicDepthBuffer&&ct.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ct.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,Nt=!0,ir=!0)}if(I.isSkinnedMesh){ct.setOptional(U,I,"bindMatrix"),ct.setOptional(U,I,"bindMatrixInverse");const zt=I.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ct.setValue(U,"boneTexture",zt.boneTexture,E))}I.isBatchedMesh&&(ct.setOptional(U,I,"batchingTexture"),ct.setValue(U,"batchingTexture",I._matricesTexture,E),ct.setOptional(U,I,"batchingIdTexture"),ct.setValue(U,"batchingIdTexture",I._indirectTexture,E),ct.setOptional(U,I,"batchingColorTexture"),I._colorsTexture!==null&&ct.setValue(U,"batchingColorTexture",I._colorsTexture,E));const rr=O.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&Re.update(I,O,jt),(Nt||ye.receiveShadow!==I.receiveShadow)&&(ye.receiveShadow=I.receiveShadow,ct.setValue(U,"receiveShadow",I.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(rn.envMap.value=ve,rn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&D.environment!==null&&(rn.envMapIntensity.value=D.environmentIntensity),Nt&&(ct.setValue(U,"toneMappingExposure",S.toneMappingExposure),ye.needsLights&&Hu(rn,ir),se&&B.fog===!0&&ue.refreshFogUniforms(rn,se),ue.refreshMaterialUniforms(rn,B,T,J,h.state.transmissionRenderTarget[v.id]),cs.upload(U,Wa(ye),rn,E)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(cs.upload(U,Wa(ye),rn,E),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ct.setValue(U,"center",I.center),ct.setValue(U,"modelViewMatrix",I.modelViewMatrix),ct.setValue(U,"normalMatrix",I.normalMatrix),ct.setValue(U,"modelMatrix",I.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const zt=B.uniformsGroups;for(let Rn=0,Pn=zt.length;Rn<Pn;Rn++){const $a=zt[Rn];L.update($a,jt),L.bind($a,jt)}}return jt}function Hu(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function Gu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(v,D,O){Ee.get(v.texture).__webglTexture=D,Ee.get(v.depthTexture).__webglTexture=O;const B=Ee.get(v);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,D){const O=Ee.get(v);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,O=0){F=v,P=D,R=O;let B=!0,I=null,se=!1,he=!1;if(v){const ve=Ee.get(v);if(ve.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(U.FRAMEBUFFER,null),B=!1;else if(ve.__webglFramebuffer===void 0)E.setupRenderTarget(v);else if(ve.__hasExternalTextures)E.rebindTextures(v,Ee.get(v.texture).__webglTexture,Ee.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const xe=v.depthTexture;if(ve.__boundDepthTexture!==xe){if(xe!==null&&Ee.has(xe)&&(v.width!==xe.image.width||v.height!==xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(v)}}const Le=v.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(he=!0);const Ue=Ee.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ue[D])?I=Ue[D][O]:I=Ue[D],se=!0):v.samples>0&&E.useMultisampledRTT(v)===!1?I=Ee.get(v).__webglMultisampledFramebuffer:Array.isArray(Ue)?I=Ue[O]:I=Ue,C.copy(v.viewport),W.copy(v.scissor),z=v.scissorTest}else C.copy(ie).multiplyScalar(T).floor(),W.copy(Ce).multiplyScalar(T).floor(),z=He;if(Te.bindFramebuffer(U.FRAMEBUFFER,I)&&B&&Te.drawBuffers(v,I),Te.viewport(C),Te.scissor(W),Te.setScissorTest(z),se){const ve=Ee.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ve.__webglTexture,O)}else if(he){const ve=Ee.get(v.texture),Le=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.__webglTexture,O||0,Le)}y=-1},this.readRenderTargetPixels=function(v,D,O,B,I,se,he){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ee.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e){Te.bindFramebuffer(U.FRAMEBUFFER,_e);try{const ve=v.texture,Le=ve.format,Ue=ve.type;if(!We.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-B&&O>=0&&O<=v.height-I&&U.readPixels(D,O,B,I,ke.convert(Le),ke.convert(Ue),se)}finally{const ve=F!==null?Ee.get(F).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(v,D,O,B,I,se,he){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ee.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0&&(_e=_e[he]),_e){const ve=v.texture,Le=ve.format,Ue=ve.type;if(!We.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!We.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=v.width-B&&O>=0&&O<=v.height-I){Te.bindFramebuffer(U.FRAMEBUFFER,_e);const xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),U.readPixels(D,O,B,I,ke.convert(Le),ke.convert(Ue),0);const Ke=F!==null?Ee.get(F).__webglFramebuffer:null;Te.bindFramebuffer(U.FRAMEBUFFER,Ke);const st=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ld(U,st,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.deleteBuffer(xe),U.deleteSync(st),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,D=null,O=0){v.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,v=arguments[1]);const B=Math.pow(2,-O),I=Math.floor(v.image.width*B),se=Math.floor(v.image.height*B),he=D!==null?D.x:0,_e=D!==null?D.y:0;E.setTexture2D(v,0),U.copyTexSubImage2D(U.TEXTURE_2D,O,0,0,he,_e,I,se),Te.unbindTexture()},this.copyTextureToTexture=function(v,D,O=null,B=null,I=0){v.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,v=arguments[1],D=arguments[2],I=arguments[3]||0,O=null);let se,he,_e,ve,Le,Ue,xe,Ke,st;const lt=v.isCompressedTexture?v.mipmaps[I]:v.image;O!==null?(se=O.max.x-O.min.x,he=O.max.y-O.min.y,_e=O.isBox3?O.max.z-O.min.z:1,ve=O.min.x,Le=O.min.y,Ue=O.isBox3?O.min.z:0):(se=lt.width,he=lt.height,_e=lt.depth||1,ve=0,Le=0,Ue=0),B!==null?(xe=B.x,Ke=B.y,st=B.z):(xe=0,Ke=0,st=0);const Rt=ke.convert(D.format),Je=ke.convert(D.type);let ye;D.isData3DTexture?(E.setTexture3D(D,0),ye=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(E.setTexture2DArray(D,0),ye=U.TEXTURE_2D_ARRAY):(E.setTexture2D(D,0),ye=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);const pn=U.getParameter(U.UNPACK_ROW_LENGTH),Qe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),jt=U.getParameter(U.UNPACK_SKIP_PIXELS),Mi=U.getParameter(U.UNPACK_SKIP_ROWS),Nt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,lt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ve),U.pixelStorei(U.UNPACK_SKIP_ROWS,Le),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ue);const ir=v.isDataArrayTexture||v.isData3DTexture,ct=D.isDataArrayTexture||D.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){const rn=Ee.get(v),rr=Ee.get(D),zt=Ee.get(rn.__renderTarget),Rn=Ee.get(rr.__renderTarget);Te.bindFramebuffer(U.READ_FRAMEBUFFER,zt.__webglFramebuffer),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Pn=0;Pn<_e;Pn++)ir&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(v).__webglTexture,I,Ue+Pn),v.isDepthTexture?(ct&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(D).__webglTexture,I,st+Pn),U.blitFramebuffer(ve,Le,se,he,xe,Ke,se,he,U.DEPTH_BUFFER_BIT,U.NEAREST)):ct?U.copyTexSubImage3D(ye,I,xe,Ke,st+Pn,ve,Le,se,he):U.copyTexSubImage2D(ye,I,xe,Ke,st+Pn,ve,Le,se,he);Te.bindFramebuffer(U.READ_FRAMEBUFFER,null),Te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ct?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(ye,I,xe,Ke,st,se,he,_e,Rt,Je,lt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(ye,I,xe,Ke,st,se,he,_e,Rt,lt.data):U.texSubImage3D(ye,I,xe,Ke,st,se,he,_e,Rt,Je,lt):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,I,xe,Ke,se,he,Rt,Je,lt.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,I,xe,Ke,lt.width,lt.height,Rt,lt.data):U.texSubImage2D(U.TEXTURE_2D,I,xe,Ke,se,he,Rt,Je,lt);U.pixelStorei(U.UNPACK_ROW_LENGTH,pn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,jt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Mi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt),I===0&&D.generateMipmaps&&U.generateMipmap(ye),Te.unbindTexture()},this.copyTextureToTexture3D=function(v,D,O=null,B=null,I=0){return v.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,v=arguments[2],D=arguments[3],I=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,D,O,B,I)},this.initRenderTarget=function(v){Ee.get(v).__webglFramebuffer===void 0&&E.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?E.setTextureCube(v,0):v.isData3DTexture?E.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?E.setTexture2DArray(v,0):E.setTexture2D(v,0),Te.unbindTexture()},this.resetState=function(){P=0,R=0,F=null,Te.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}class ba{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new ba(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jo extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Vg extends wt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Ot,u=Ot,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends Wt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ni=new it,Wl=new it,jr=[],Xl=new gi,Wg=new it,ur=new It,dr=new Ji;class Xg extends It{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Wg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ni),Xl.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Xl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ni),dr.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(i),e.ray.intersectsSphere(dr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ni),Wl.multiplyMatrices(i,Ni),ur.matrixWorld=Wl,ur.raycast(e,jr);for(let o=0,a=jr.length;o<a;o++){const l=jr[o];l.instanceId=s,l.object=this,t.push(l)}jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vg(new Float32Array(r*this.count),r,this.count,ma,ln));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Kc extends Qi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $l=new it,Zo=new xa,Zr=new Ji,Jr=new N;class $g extends _t{constructor(e=new Cn,t=new Kc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(r),Zr.radius+=s,e.ray.intersectsSphere(Zr)===!1)return;$l.copy(r).invert(),Zo.copy(e.ray).applyMatrix4($l);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,x=m;g<x;g++){const p=c.getX(g);Jr.fromBufferAttribute(f,p),ql(Jr,p,l,r,e,t,this)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m;g<x;g++)Jr.fromBufferAttribute(f,g),ql(Jr,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ql(n,e,t,i,r,s,o){const a=Zo.distanceSqToPoint(n);if(a<t){const l=new N;Zo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class qg extends wt{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jc extends Qi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ta extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Zc extends Ta{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Qs=new it,Yl=new N,Kl=new N;class Jc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sa,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Yl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yl),Kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kl),t.updateMatrixWorld(),Qs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qs),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jl=new it,hr=new N,eo=new N;class Yg extends Jc{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),hr.setFromMatrixPosition(e.matrixWorld),i.position.copy(hr),eo.copy(i.position),eo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(eo),i.updateMatrixWorld(),r.makeTranslation(-hr.x,-hr.y,-hr.z),jl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl)}}class Jo extends Ta{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Yg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Kg extends Jc{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qc extends Ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Kg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Zl=new it;class jg{constructor(e,t,i=0,r=1/0){this.ray=new xa(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zl),this}intersectObject(e,t=!0,i=[]){return Qo(e,this,i,t),i.sort(Jl),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Qo(e[r],this,i,t);return i.sort(Jl),i}}function Jl(n,e){return n.distance-e.distance}function Qo(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Qo(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ua}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ua);const Tt={dayMs:7200*1e3,seasonDays:12,dawnHour:5,startHour:16.75,offlineCapMs:480*60*1e3,offlineIgnoreMs:180*1e3},be={floorMs:15e4,bossFloorMs:2e5,understreetMs:18e4,marchMs:2e4,returnMs:25e3,flareMs:5e4,courierFastMs:8e3,courierSlowMs:7e4,upgradeMs:45e3,restMs:9e4,recruitMs:720*1e3,foodEveryMs:9e4,runnerCost:12,rescueCost:36,mercCost:22,healerGold:8,scoutCost:6,recruitCost:36,startGold:12,tavernGoldPerDay:4,foodCapBase:6,heroCap:12,maxLevel:12,maxGuildLevel:4,ledgerCap:80,partyCapBase:1};function eu(n,e){const t=4+n;return e?t:Math.max(2,Math.ceil(t*.4))}function ea(n){return 70+(n-1)*48}function Zg(n){return[0,24,60,120][n]??999}const oe={nightThreat:1.2,nightLoot:1.12,nightIncome:1.35,snowDelve:1.1,winterThreat:1.08,summerSell:1.1,autumnFood:1.35,autumnMealCost:.75,springRecruit:.85,springRecruitTime:.75,winterIncome:1.25,nudgeUp:.15,reachGap:.35,forgeMarketSell:1.08,hearthRest:.85,copeFloor:.55,retreatKeep:.55,retreatMinGold:2,noFoodPower:.84,hungryMorale:6,masteryEvery:5,masteryLoot:.05,craftMasteryOre:1,rainCourier:1.45,snowCourier:1.7,stormCourier:1.85,fogCourier:1.15,cloudyCourier:1.05,rainIncome:1.25,snowIncome:1.35,stormIncome:1.4,fogThreat:1.1,stormThreat:1.12,rainThreat:1.05,marketLevelSell:.06,swiftCourier:.85,ropeRescue:.8,guildRescue:.9,burrowRescue:.75,foodHealMorale:8,potionHeal:.4,gearPower:6,mercPower:8,scoutLoot:.1,pushInjury:.2,pushLoot:.4,trustHp:.2,trustFloors:2,leaveHaul:.3,retreatHaul:.45,supportLeave:.15,runnerSupplies:3,cartSupplies:1,runnerLoot:.12,cartLoot:.05,loyalInjury:.72,gloryBoss:1.15,glorySkip:.82,greedyLoot:1.22,tinkererThreat:.88,ratwiseLoot:1.12,packratExtra:.35,lockearSpeed:1.1,limpSpeed:1.12},Jg=["spring","summer","autumn","winter"],tu={spring:{name:"Spring",note:"Recruits come cheaper, and the street smells like wet stone and yeast."},summer:{name:"Summer",note:"A small market festival. Buyers pay a little more and stay later."},autumn:{name:"Autumn",note:"Harvest week. Meals are cheaper and the larder fills faster."},winter:{name:"Winter",note:"The tavern is busy. The Cellars are slick and pay the risk."}},nu={clear:{name:"Clear",note:"A hard, bright sky. Couriers make good time."},cloudy:{name:"Cloudy",note:"Low cloud on the old roofs. Nothing unkind."},rain:{name:"Rain",note:"Couriers slow down. The tavern does better trade."},fog:{name:"Fog",note:"The gate is a rumour until you are standing in it."},snow:{name:"Snow",note:"Supply runs drag. Chimneys earn their keep."},storm:{name:"Storm",note:"Nobody hurries a cart in this. The tavern is full."}},Qg={spring:{clear:4,cloudy:3,rain:3,fog:1,snow:0,storm:0},summer:{clear:5,cloudy:2,rain:2,fog:0,snow:0,storm:1},autumn:{clear:2,cloudy:3,rain:3,fog:2,snow:0,storm:1},winter:{clear:1,cloudy:3,rain:0,fog:1,snow:4,storm:1}};function _s(n){return(n%Tt.dayMs+Tt.dayMs)%Tt.dayMs/Tt.dayMs*24}function nn(n){const e=n-Tt.dawnHour/24*Tt.dayMs;return Math.floor(e/Tt.dayMs)}function wa(n){return Math.floor(nn(n)/Tt.seasonDays)}function qt(n){const e=wa(n);return Jg[(e%4+4)%4]}function vs(n){const e=_s(n);return e>=18||e<Tt.dawnHour}function e0(n,e){const t=_s(n);let i=e-t;return i<.02&&(i+=24),i/24*Tt.dayMs}function t0(n){const e=_s(n),t=Math.floor(e),i=Math.floor((e-t)*60);return`${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}const ai=.16,n0=new _i(1,1,1),Ql=new Map,fr=new _t;function te(n,e,t,i,r,s,o,a,l={}){r<=0||s<=0||o<=0||n.push({x:e,y:t,z:i,w:r,h:s,d:o,color:a,roughness:.82,metalness:.02,...l})}function iu(n){const e=`${n.color}|${n.emissive??0}|${n.intensity??1}|${n.roughness??.82}|${n.metalness??.02}`,t=Ql.get(e);if(t)return t;const i=new jc({color:n.color,roughness:n.roughness??.82,metalness:n.metalness??.02,emissive:n.emissive??0,emissiveIntensity:n.emissive?n.intensity??1:0});return Ql.set(e,i),i}function to(n,e=ai){const t=new Map;for(const r of n){const s=`${r.color}|${r.emissive??0}|${r.intensity??1}|${r.roughness??.82}|${r.metalness??.02}`,o=t.get(s);o?o.push(r):t.set(s,[r])}const i=new Vt;for(const r of t.values()){const s=new Xg(n0,iu(r[0]),r.length);r.forEach((o,a)=>{fr.position.set((o.x+o.w/2)*e,(o.y+o.h/2)*e,(o.z+o.d/2)*e),fr.scale.set(o.w*e,o.h*e,o.d*e),fr.rotation.set(0,0,0),fr.updateMatrix(),s.setMatrixAt(a,fr.matrix)}),s.instanceMatrix.needsUpdate=!0,s.frustumCulled=!1,i.add(s)}return i}const Aa=["guild","tavern","alchemist","forge","market","shrine","gate"],Mr={guild:{id:"guild",name:"Guild hall",blurb:"A leaky hall, a lantern, and the book where the street keeps its names.",maxLevel:3,gold:[0,0,45,100],materials:[{},{},{},{ore:3}]},tavern:{id:"tavern",name:"Tavern",blurb:"Meals, a few stools, and the only reliable income when the Cellars are quiet.",maxLevel:3,gold:[0,0,36,80],materials:[{},{},{},{mushroom:2}]},alchemist:{id:"alchemist",name:"Alchemist",blurb:"A plot for a brewer from the marshes. The ground is still sour.",maxLevel:3,gold:[0,90,140,200],materials:[{},{slime:6},{},{}],locked:!0,lockNote:"A brewer comes once the rusted crown is in the hall and the market has been raised."},forge:{id:"forge",name:"Forge",blurb:"Turns cellar ore and salvaged leather into blades and coats.",maxLevel:3,gold:[0,32,84,140],materials:[{},{ore:2},{ore:4},{ore:4,hinge:2}]},market:{id:"market",name:"Market",blurb:"Sells what the Cellars cough up. Prices can be nudged, never must be.",maxLevel:3,gold:[0,0,48,110],materials:[{},{},{},{}]},shrine:{id:"shrine",name:"Old shrine",blurb:"A locked plot where the stone still hums if you put a hand on it.",maxLevel:2,gold:[0,80,140],materials:[{},{hinge:3},{}],locked:!0,lockNote:"The stone answers when three living heroes are in the book and one of them has reached level 4."},gate:{id:"gate",name:"Cellar gate",blurb:"The stair down into the Drowned Cellars. Parties leave from here.",maxLevel:1,gold:[0,0],materials:[{},{}]}},i0=[{a:"guild",b:"tavern",name:"Shared hearth",detail:"Heroes rest a little faster between these two doors."},{a:"forge",b:"market",name:"Trade heat",detail:"The market pays a little more while the forge is lit."}],cn=9077110,Xn=6051406,fi=11050898,di=9065524,Sr=5123612,Ca=14996924,r0=13351058,s0=8009774,xs=5122084,ru=4086842,Ra=3107388,Pa=4861468,ec=6975092,su=3817028,ta=9252912,na=15786700,o0=10400960,ia=2910792,a0=3812382,ou=16054267,tc=16738850,La={guild:{w:20,d:12,h:22},tavern:{w:20,d:12,h:24},alchemist:{w:16,d:11,h:20},forge:{w:16,d:11,h:22},market:{w:16,d:10,h:14},shrine:{w:14,d:11,h:22},gate:{w:16,d:14,h:18}},pt=(()=>{const n=[];let e=0;for(const t of Aa){const i=La[t].w*ai+.35;n.push({id:t,x:e,w:i}),e+=i+.85}return n})(),nc=pt[pt.length-1].x+pt[pt.length-1].w+8;function l0(n){const e=La[n],t=[];return te(t,1,0,1,e.w-2,1,e.d-2,a0,{roughness:1}),te(t,2,1,2,e.w-4,1,3,2761752,{roughness:1}),te(t,Math.floor(e.w/2),1,e.d-2,1,6,1,di),te(t,Math.floor(e.w/2)-2,6,e.d-2,5,3,1,13351058),te(t,Math.floor(e.w/2)-1,7,e.d-1,3,1,1,6968128),{stamps:t,lamps:[]}}function c0(n){const e=La[n],t=[],i=[[0,0],[e.w-1,0],[0,e.d-1],[e.w-1,e.d-1]];for(const[r,s]of i)te(t,r,0,s,1,e.h,1,12755818,{roughness:.9});for(const r of[Math.floor(e.h*.45),e.h-2])te(t,0,r,e.d-1,e.w,1,1,13939843,{roughness:.9}),te(t,0,r,0,e.w,1,1,12096106,{roughness:.9});return{stamps:t,lamps:[]}}function Ct(n,e,t,i,r){te(n,e,t,i,2,2,1,Sr),te(n,e+.45,t+.45,i+.55,1.1,1.1,.45,r?16769200:o0,r?{emissive:16757082,intensity:.7,roughness:.4}:{roughness:.22,metalness:.04})}function Yi(n,e,t,i,r){te(n,t,i,r,1,2,1,Sr),te(n,t,i+2,r,1,1,1,16769712,{emissive:16752704,intensity:.85,roughness:.35}),e.push({x:t+.5,y:i+2.5,z:r+.5,color:16756832,intensity:2.4,distance:5.5})}function nr(n,e,t,i,r,s,o,a){let l=0;for(;r-l*2>=2&&s-l*2>=2&&l<5;)te(n,e+l,t+l,i+l,r-l*2,1,s-l*2,l%2===0?o:xs),l+=1;if(a&&l>0){const c=l-1;te(n,e+c,t+l,i+c,Math.max(2,r-c*2),1,Math.max(2,s-c*2),ou,{roughness:1,metalness:0})}}function Da(n,e,t,i,r,s){te(n,0,0,0,e,2,i,cn),te(n,0,2,0,e,t-2,i,r),te(n,0,0,0,1,t,1,s),te(n,e-1,0,0,1,t,1,s),te(n,0,0,i-1,1,t,1,s),te(n,e-1,0,i-1,1,t,1,s),te(n,0,t-1,0,e,1,i,s),te(n,1,2,i-1,e-2,1,1,s)}function u0(n,e,t){const i=[],r=[],s=n>=3?18:n>=2?15:13;return Da(i,20,s,12,n>=3?fi:Ca,di),te(i,8,2,12,4,6,1,Pa),te(i,9,5,13,1,1,1,15254138,{emissive:e?16756832:0,intensity:.8}),Ct(i,2,6,12,e),Ct(i,15,6,12,e),n>=2&&(Ct(i,2,10,12,e),Ct(i,15,10,12,e),te(i,18,8,10,1,6,1,9252912)),n>=3&&(te(i,16,s,2,4,6,4,cn),te(i,17,s+5,3,2,2,2,fi),Ct(i,17,s+2,6,e)),nr(i,0,s,0,20,12,s0,t),te(i,3,s+2,3,2,4,2,Xn),Yi(i,r,6,4,13),te(i,1,3,12,1,4,1,Ra),te(i,0,2,4,1,3,2,ru),{stamps:i,lamps:r}}function d0(n,e,t){const i=[],r=[],s=n>=3?16:13;if(Da(i,20,s,12,Ca,Sr),te(i,8,2,12,4,5,1,Pa),Ct(i,2,5,12,e),Ct(i,15,5,12,e),n>=2){Ct(i,5,9,12,e),Ct(i,12,9,12,e);for(let o=0;o<10;o++)te(i,5+o,4,13,1,1,3,o%2?ta:na)}return n>=3&&(te(i,4,s-4,12,12,1,2,di),Ct(i,6,s-3,13,e),Ct(i,12,s-3,13,e)),nr(i,0,s,0,20,12,xs,t),te(i,14,s,2,3,6,3,cn),te(i,15,s+5,3,1,2,1,Xn),Yi(i,r,5,5,13),te(i,4,7,14,1,3,1,Sr),te(i,18,2,11,1,5,1,Ra),{stamps:i,lamps:r}}function h0(n,e,t){const i=[],r=[],s=n>=3?16:n>=2?13:11;return Da(i,16,s,11,r0,di),te(i,6,2,11,3,5,1,Pa),Ct(i,2,5,11,e),Ct(i,11,5,11,e),te(i,12,3,12,1,2,1,ia,{roughness:.2,emissive:1923640,intensity:.7}),te(i,13,2,12,1,3,1,3836504,{roughness:.2,emissive:3800986,intensity:.45}),te(i,2,3,12,1,2,1,6961768,{roughness:.25,emissive:11167436,intensity:.3}),n>=2&&(te(i,11,s,2,3,5,3,Xn),Ct(i,4,9,11,e)),n>=3&&(te(i,5,s,4,4,5,4,1849904,{emissive:1731140,intensity:.35,roughness:.3}),te(i,6,s+5,5,2,2,2,9425064,{emissive:4652976,intensity:.8,roughness:.15})),nr(i,0,s,0,16,11,4014136,t),Yi(i,r,4,4,12),{stamps:i,lamps:r}}function f0(n,e,t){const i=[],r=[],s=n>=3?12:n>=2?9:7;return te(i,0,0,0,16,3,11,Xn),te(i,1,3,1,14,s-3,9,n>=3?cn:fi),te(i,5,3,10,5,4,1,2761760),te(i,6,3,11,3,3,1,tc,{emissive:16730640,intensity:e?3.1:2.2,roughness:.4}),r.push({x:7.5,y:5,z:11.5,color:16738858,intensity:7,distance:7}),te(i,2,3,11,2,1,2,su,{metalness:.45,roughness:.35}),te(i,11,s,2,4,n>=2?8:5,4,cn),te(i,12,s+(n>=2?8:5),3,2,2,2,Xn),n>=2&&nr(i,0,s,0,12,11,xs,t),n>=3&&(te(i,1,6,11,2,2,1,tc,{emissive:16738850,intensity:1.4}),Ct(i,1,6,10,!0)),te(i,13,3,8,2,2,2,2764328),{stamps:i,lamps:r}}function p0(n,e,t){const i=[],r=[];te(i,0,0,0,16,2,10,Sr),te(i,1,2,2,14,3,6,Ca),te(i,0,5,1,1,6,1,di),te(i,15,5,1,1,6,1,di);const s=n>=3?16:12;for(let o=0;o<s;o++)te(i,o,8,6,1,1,4,o%2?ta:na);if(t&&te(i,0,9,6,s,1,4,ou,{roughness:1}),te(i,2,3,8,1,2,1,ia,{roughness:.2,emissive:1325096,intensity:.4}),te(i,4,3,8,1,2,1,9056312,{roughness:.25}),te(i,6,3,8,1,3,1,2382392,{roughness:.2,emissive:e?1323040:0,intensity:.5}),te(i,8,2,7,2,2,2,6965808),n>=2&&(te(i,11,2,4,3,3,3,di),te(i,12,5,5,1,1,1,12886362,{metalness:.4,roughness:.4})),n>=3){for(let o=0;o<8;o++)te(i,8+o,10,2,1,1,3,o%2?na:ta);te(i,9,6,8,1,2,1,ia,{roughness:.2})}return Yi(i,r,1,3,9),{stamps:i,lamps:r}}function m0(n,e,t){const i=[],r=[],s=n>=2?16:11;return te(i,1,0,1,12,2,9,Xn),te(i,2,2,2,10,s-2,7,cn),te(i,4,2,9,6,s-4,2,fi),te(i,5,4,11,4,5,1,2366488),te(i,6,5,12,1,2,1,16769704,{emissive:16756816,intensity:e?2:1.1,roughness:.4}),r.push({x:6.5,y:6,z:12.2,color:16760960,intensity:5,distance:6}),te(i,1,3,6,1,3,2,ru),te(i,12,2,4,1,4,2,Ra),nr(i,2,s,2,10,8,Xn,t),n>=2&&(te(i,5,s+3,4,4,5,3,fi),te(i,6,s+8,5,2,3,2,cn),te(i,6,3,12,1,1,1,16769704,{emissive:16756816,intensity:1.2})),{stamps:i,lamps:r}}function g0(n,e){const t=[],i=[];te(t,0,0,2,16,3,10,Xn),te(t,1,3,3,4,10,6,cn),te(t,11,3,3,4,10,6,cn),te(t,4,11,3,8,2,6,fi),te(t,5,3,8,6,8,1,su,{metalness:.55,roughness:.35}),te(t,6,4,9,1,6,1,ec,{metalness:.6,roughness:.3}),te(t,9,4,9,1,6,1,ec,{metalness:.6,roughness:.3});for(let r=0;r<7;r++)te(t,4,-r,12+r*2,8,1,2,r%2?cn:fi);return te(t,4,-6,24,8,1,3,1710102),nr(t,1,13,3,14,8,xs,e),Yi(t,i,1,6,10),Yi(t,i,14,6,10),n&&te(t,7,8,9,2,1,1,16769712,{emissive:16756832,intensity:1.2}),{stamps:t,lamps:i}}function _0(n,e,t,i){return e<=0?l0(n):n==="guild"?u0(e,t,i):n==="tavern"?d0(e,t,i):n==="alchemist"?h0(e,t,i):n==="forge"?f0(e,t,i):n==="market"?p0(e,t,i):n==="shrine"?m0(e,t,i):g0(t,i)}const yn=.09,v0=new _i(1,1,1);function Pe(n,e,t,i,r,s,o,a,l={}){const c=new It(v0,iu({color:a,roughness:l.roughness??.78,metalness:l.metalness??.02,emissive:l.emissive,intensity:l.intensity}));return c.scale.set(r*yn,s*yn,o*yn),c.position.set((e+r/2)*yn,(t+s/2)*yn,(i+o/2)*yn),n.add(c),c}function Fi(n,e,t,i){const r=new Vt;return r.position.set(e*yn,t*yn,i*yn),n.add(r),r}function x0(n){return n==="striker"?9059634:n==="warden"?2898517:6964784}function M0(n){return n==="blade"||n==="crownblade"?"sword":n==="knife"||n==="chipped"?"knife":null}function ra(n){const e=new Vt,t=new Vt;e.add(t);const i=S0(n.species,n.seed),r=n.town?6047286:x0(n.classId),s=n.species==="burrowkin"||n.species==="stonebound"||n.species==="mirefolk",o=s?7:5,a=s?-3.5:-2.5,l=Fi(t,a+1,7,0),c=Fi(t,a+o-2,7,0);Pe(l,-1,-6,-1,2,6,2,3811874),Pe(c,-1,-6,-1,2,6,2,3811874),Pe(l,-1,-7,-1,2,2,3,2760988),Pe(c,-1,-7,-1,2,2,3,2760988),Pe(t,a,6,-1.5,o,6,3,r),n.armour==="mail"&&Pe(t,a-.2,6.2,-1.7,o+.4,5,3.4,9278364,{metalness:.55,roughness:.32}),n.armour==="leathers"&&Pe(t,a,7,-1.8,o,4,1,6964784,{roughness:.7});const u=Fi(t,a,11,0),f=Fi(t,a+o,11,0);Pe(u,-2,-5,-1,2,5,2,i),Pe(f,0,-5,-1,2,5,2,i);const d=n.species==="stonebound"?11:12;Pe(t,a,d,-2,o,(n.species==="mirefolk",5),4,i),y0(t,n.species,a,o,i);const m=Fi(t,a+o/2,d+5,0),g=Fi(t,0,9,-2);n.town||E0(n,m,u,f,g,r);const x=new Vt;return g.add(x),Pe(x,-1.2,0,-1.5,2.4,2.2,2,6965804),Pe(x,-1,1.6,-1.2,2,.6,1.6,12886362,{metalness:.4,roughness:.4}),x.visible=!1,{root:e,setStep(p,h){const w=h?Math.sin(p):Math.sin(p*.4)*.22;l.rotation.x=w*.75,c.rotation.x=-w*.75,u.rotation.x=-w*.55,f.rotation.x=w*.55,t.position.y=Math.abs(w)*.045},setCarry(p){x.visible=p}}}function S0(n,e){const t=e%5*262656;return n==="goblin"?6986306+e%3*264192:n==="burrowkin"?9069124:n==="corvi"?2763828:n==="mirefolk"?7248456+e%2*528384:n==="stonebound"?9080470:13803642+t}function y0(n,e,t,i,r){if(e==="goblin"){const s=Pe(n,t-2,14,-1,2,2,1,r),o=Pe(n,t+i,14,-1,2,2,1,r);s.rotation.z=.5,o.rotation.z=-.5,Pe(n,t+1,14,1.6,1,1,1,1840140),Pe(n,t+i-2,14,1.6,1,1,1,1840140),Pe(n,t+1.2,14.4,2.3,.4,.4,.3,15917744),Pe(n,t+i-1.8,14.4,2.3,.4,.4,.3,15917744)}else e==="human"?(Pe(n,t,16,-2,i,2,4,3810328),Pe(n,t+1,14,2,1,1,1,2760728),Pe(n,t+i-2,14,2,1,1,1,2760728)):e==="burrowkin"?(Pe(n,t,14,-1,i,2,2,15919836),Pe(n,t-1,15,-1,2,2,2,r),Pe(n,t+i-1,15,-1,2,2,2,r),Pe(n,t+2,13,2,3,1,2,4863016)):e==="corvi"?(Pe(n,t+1.5,13,2,2,1,3,14721104),Pe(n,t-1,8,-1,1,5,4,1842726),Pe(n,t+i,8,-1,1,5,4,1842726),Pe(n,t+1,15,1,1,1,1,16769162,{emissive:16765056,intensity:.4})):e==="mirefolk"?(Pe(n,t,15,1,2,2,2,13164656,{emissive:16769152,intensity:.45,roughness:.3}),Pe(n,t+i-2,15,1,2,2,2,13164656,{emissive:16769152,intensity:.45,roughness:.3}),Pe(n,t+1,8,1.2,i-2,2,1,13030554)):(Pe(n,t+1,13,1,2,1,1,10150088,{emissive:8257504,intensity:.6}),Pe(n,t+1,10,-1,2,2,1,4876864))}function E0(n,e,t,i,r,s){n.armour==="leathers"&&(Pe(e,-2.6,-1,-2.2,5.2,2,4.4,5913128,{roughness:.75}),Pe(e,-2.8,-3,-2.4,1,3,4,5913128),Pe(e,1.8,-3,-2.4,1,3,4,5913128)),n.armour==="mail"&&(Pe(e,-2.4,-1,-2.2,4.8,2.2,4.2,10133672,{metalness:.6,roughness:.28}),Pe(e,-2.6,-2.2,1.2,5.2,1.2,1,6975608,{metalness:.5,roughness:.3}),Pe(t,-3.2,-7,-.4,3,4,1,9278364,{roughness:.35,metalness:.55}),Pe(t,-2.6,-6.4,.4,1.8,2.6,.4,12886362,{metalness:.45,roughness:.35}));const o=M0(n.weapon);if(o){const a=o==="sword"?7:4;Pe(i,-.4,-6.2,-.4,1,1.4,1,6964784),Pe(i,-.3,-6.2-a,-.2,.7,a,.5,n.weapon==="crownblade"?15786672:14014686,{metalness:.7,roughness:.22,emissive:n.weapon==="crownblade"?12886362:0,intensity:.4})}(n.classId==="scout"||n.armour)&&Pe(r,-1.5,-1,-1.6,3,4,1.6,6964784,{roughness:.8}),n.armour&&Pe(r,-2.2,1,.2,4.4,5,.4,s,{roughness:.85})}const au="guild-street-look";function Gt(n,e){const t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function b0(){try{const i=sessionStorage.getItem(au);if(i==="full"||i==="light")return i}catch{}const e=navigator.deviceMemory;return window.matchMedia("(prefers-reduced-motion: reduce)").matches||e!==void 0&&e<=3?"light":"full"}class T0{canvas;onSelect;renderer;scene=new jo;camera;raycaster=new jg;pointer=new Ze;ground=new kn(new N(0,1,0),0);hit=new N;world=new Vt;actors=new Vt;sun;hemi;fill;lamps=[];fog;rt;postScene=new jo;postCam=new ya(-1,1,1,-1,0,1);postMat;motes;builtKey="";roots=new Map;heroActors=new Map;towns=[];look;cam=0;velocity=0;dragging=!1;moved=!1;lastX=0;downX=0;downY=0;cssW=0;cssH=0;lastNow=0;fpsFrames=0;fpsStamp=0;constructor(e,t){this.canvas=e,this.onSelect=t,this.look=b0(),this.renderer=new Yc({canvas:e,antialias:this.look==="full",alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.outputColorSpace=bt,this.renderer.toneMapping=da,this.renderer.toneMappingExposure=1.22,this.renderer.setClearColor(1317932,1),this.camera=new Dt(36,1,.1,80),this.fog=new ba(1713203,.038),this.scene.fog=this.fog,this.scene.add(this.world,this.actors),this.hemi=new Zc(14017268,5914676,.85),this.sun=new Qc(16773340,1.7),this.sun.position.set(-8,14,10),this.fill=new Jo(16760960,18,18,2),this.scene.add(this.hemi,this.sun,this.fill);for(let o=0;o<4;o++){const a=new Jo(16756832,0,8,2);this.lamps.push(a),this.scene.add(a)}this.rt=new Wn(2,2),this.rt.texture.colorSpace=bt,this.postMat=R0();const i=new It(new er(2,2),this.postMat);i.frustumCulled=!1,this.postScene.add(i),this.motes=C0(this.look==="full"?90:28),this.scene.add(this.motes.points),this.seedTowns();const r=pt.find(o=>o.id==="guild"),s=pt.find(o=>o.id==="tavern");this.cam=r&&s?(r.x+s.x+s.w)*.5:4,e.style.touchAction="none",e.addEventListener("pointerdown",this.down),e.addEventListener("pointermove",this.move),e.addEventListener("wheel",this.wheel,{passive:!1}),window.addEventListener("pointerup",this.up),window.addEventListener("pointercancel",this.up),this.resize()}destroy(){this.canvas.removeEventListener("pointerdown",this.down),this.canvas.removeEventListener("pointermove",this.move),this.canvas.removeEventListener("wheel",this.wheel),window.removeEventListener("pointerup",this.up),window.removeEventListener("pointercancel",this.up),this.renderer.dispose(),this.rt.dispose()}setLook(e){this.look=e;try{sessionStorage.setItem(au,e)}catch{}this.cssW=0,this.resize(),this.postMat.uniforms.dof.value=e==="full"?1:0,this.postMat.uniforms.bloom.value=e==="full"?1:.45}lookMode(){return this.look}resize(){const e=this.canvas.getBoundingClientRect(),t=Math.max(1,e.width),i=Math.max(1,e.height),r=this.look==="light"?1:Math.min(1.35,window.devicePixelRatio||1);this.renderer.setPixelRatio(r),this.renderer.setSize(t,i,!1),this.rt.setSize(Math.floor(t*r),Math.floor(i*r)),this.camera.aspect=t/i,this.camera.fov=t/i>1.15?38:32,this.camera.updateProjectionMatrix(),this.cssW=t,this.cssH=i,this.clamp()}focus(e){const t=pt.find(i=>i.id===e);t&&(this.cam=t.x+t.w*.5,this.velocity=0,this.clamp())}frame(e,t){const i=this.lastNow?Math.min(48,t-this.lastNow):16;this.lastNow=t,this.dragging||(this.cam+=this.velocity,this.velocity*=.9,Math.abs(this.velocity)<8e-4&&(this.velocity=0),this.clamp());const r=this.canvas.getBoundingClientRect();(Math.abs(r.width-this.cssW)>1||Math.abs(r.height-this.cssH)>1)&&this.resize();const s=_s(e.timeMs),o=qt(e.timeMs),a=s<5.6||s>=18.4;this.ensureWorld(e,a,o),this.layoutActors(e,i),this.sky(s,o,e.weather,a),this.fill.position.set(this.cam,2.4,4.2),this.fill.intensity=a?14:6,this.drift(e,i,a),this.camera.position.set(this.cam,6.2,11.4),this.camera.lookAt(this.cam,1.35,.4),this.renderer.setRenderTarget(this.rt),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.postMat.uniforms.tDiffuse.value=this.rt.texture,this.renderer.render(this.postScene,this.postCam),this.noteFps(t)}noteFps(e){if(this.fpsFrames+=1,this.fpsStamp||(this.fpsStamp=e),e-this.fpsStamp<500)return;const t=Math.round(this.fpsFrames*1e3/(e-this.fpsStamp));this.canvas.dataset.fps=String(t),this.fpsFrames=0,this.fpsStamp=e}clamp(){const e=pt[0].x+1.2,t=pt[pt.length-1].x+1.4;this.cam<e&&(this.cam=e,this.velocity=0),this.cam>t&&(this.cam=t,this.velocity=0)}ensureWorld(e,t,i){const r=e.weather==="rain"||e.weather==="storm",s=e.weather==="snow",a=`${pt.map(d=>{const m=e.buildings[d.id];return`${d.id}:${m.level}:${m.upgradingTo}`}).join(",")}|${t?1:0}|${i}|${r?1:0}|${s?1:0}|${e.innName}`;if(a===this.builtKey){this.raise(e);return}this.builtKey=a,this.world.clear(),this.roots.clear();const l=i==="winter"||s,c=[];this.layStreet(c,r,s,i),this.world.add(to(c));const u=[];for(const d of pt){const m=e.buildings[d.id],g=m.upgradingTo>0,x=g?m.upgradingTo:m.level,p=_0(d.id,x,t,l),h=new Vt;h.position.x=d.x;const w=to(p.stamps),b=to(c0(d.id).stamps);b.position.x=d.x,b.visible=g,h.add(w),this.world.add(h,b),this.roots.set(d.id,{model:h,scaffold:b});for(const S of p.lamps)u.push({x:d.x+S.x*ai,y:S.y*ai,z:S.z*ai,color:S.color,intensity:S.intensity,distance:S.distance});d.id==="tavern"&&x>0&&this.hangSign(e.innName,d.x)}const f=this.look==="full"?4:2;u.sort((d,m)=>m.intensity-d.intensity),this.lamps.forEach((d,m)=>{const g=u[m];if(!g||m>=f){d.intensity=0;return}d.color.setHex(g.color),d.position.set(g.x,g.y,g.z),d.intensity=g.intensity,d.distance=g.distance}),this.raise(e)}raise(e){for(const t of pt){const i=this.roots.get(t.id);if(!i)continue;const r=e.buildings[t.id];if(r.upgradingTo>0){const s=Math.max(0,r.upgradeDoneAt-e.timeMs),o=1-Math.min(1,s/be.upgradeMs);i.model.scale.y=.2+.8*o,i.scaffold.visible=!0}else i.model.scale.y=1,i.scaffold.visible=!1}}hangSign(e,t){const i=A0(e);i.position.set(t+1.6,2.35,2.2),this.world.add(i)}layStreet(e,t,i,r){const s=pt.find(l=>l.id==="gate"),o=Math.ceil(nc/ai)+6;for(let l=-6;l<o;l+=2)for(let c=14;c<40;c+=2){const u=l*ai;if(s&&u>s.x+.4&&u<s.x+s.w-.3&&c>16&&c<34)continue;const f=Gt(l,c),d=i?15660024:t?f>.5?4081232:5595242:f>.66?9077110:f>.33?7235422:6051406;te(e,l,0,c,1.92,f>.8?1.35:1,1.92,d,{roughness:t?.14:i?.96:.62,metalness:t?.22:.04})}for(let l=0;l<10;l++){const c=l*22,u=12+l%3*4;te(e,c,0,-16,14,u,8,2371652),te(e,c+1,u,-14,12,2,6,1713718)}const a=r==="autumn"?12876346:r==="spring"?4160058:r==="summer"?5081664:14673903;for(let l=0;l<18;l++){const c=Math.floor(Gt(l,3)*o);te(e,c,1,12,1,1,1,a,{roughness:1})}}seedTowns(){["human","burrowkin","mirefolk","corvi"].forEach((t,i)=>{const r=ra({species:t,seed:i+2,weapon:null,armour:null,classId:"scout",town:!0});this.actors.add(r.root),this.towns.push({figure:r,key:t,x:2+i*4.5,z:3.15+i%2*.45,dir:i%2===0?1:-1,phase:i})})}layoutActors(e,t){const i=pt.find(a=>a.id==="tavern")??pt[0],r=pt.find(a=>a.id==="gate")??pt[pt.length-1],s=new Set;for(const a of e.heroes){if(a.status==="dead"||a.status==="retired")continue;s.add(a.id);const l=`${a.species}:${a.weapon??""}:${a.armour??""}:${a.classId}`;let c=this.heroActors.get(a.id);if(!c||c.key!==l){c&&this.actors.remove(c.figure.root);const f=ra({species:a.species,seed:a.seed,weapon:a.weapon,armour:a.armour,classId:a.classId});this.actors.add(f.root),c={figure:f,key:l,x:i.x,z:3.5,dir:1,phase:a.seed},this.heroActors.set(a.id,c)}const u=w0(a,e,i,r);c.figure.root.visible=!u.hidden,c.figure.root.position.set(u.x,u.y,u.z),c.figure.root.rotation.y=u.face,c.phase+=t*(u.moving?.01:.0025),c.figure.setStep(c.phase,u.moving),c.figure.setCarry(u.carry)}for(const[a,l]of this.heroActors)s.has(a)||(this.actors.remove(l.figure.root),this.heroActors.delete(a));const o=nc-7;for(const a of this.towns)a.x+=a.dir*t*85e-5,(a.x<1.2||a.x>o)&&(a.dir*=-1),a.phase+=t*.009,a.figure.root.position.set(a.x,0,a.z),a.figure.root.rotation.y=a.dir>0?Math.PI/2:-Math.PI/2,a.figure.setStep(a.phase,!0),a.figure.setCarry(!1)}sky(e,t,i,r){const s=e>=16.5&&e<20,o=e>=5&&e<8;let a=r?791586:s?3811912:o?6977696:8888516,l=r?1713206:s?12876376:o?15778976:13227236,c=r?9085128:s||o?16757370:16774368,u=r?.42:s?.9:1.15;(i==="rain"||i==="storm"||i==="fog")&&(a=r?1054752:6056568,l=r?1712684:9082016,u*=i==="storm"?.35:.55),t==="winter"&&!r&&(c=14017780),t==="autumn"&&!r&&!s&&(c=16769216),this.scene.background=new Ge(a),this.fog.color.setHex(l),this.fog.density=i==="fog"?.075:i==="storm"?.05:.034,this.hemi.color.setHex(r?2240580:12965096),this.hemi.groundColor.setHex(3811874),this.hemi.intensity=r?.38:.85,this.sun.color.setHex(c),this.sun.intensity=u*1.25,this.sun.position.set(s?10:-6,r?6:14,8)}drift(e,t,i){const r=this.motes.positions,s=r.length/3,o=e.weather==="rain"||e.weather==="storm",a=e.weather==="snow",l=pt.find(f=>f.id==="forge"),c=l&&(e.buildings.forge.level>0||e.buildings.forge.upgradingTo>0),u=this.motes.points.material;u.color.setHex(o?12044508:a?16054267:16756832),u.size=o?.09:a?.08:.055,u.opacity=o?.75:.8;for(let f=0;f<s;f++){const d=!o&&!a&&f<s*.45;let m=r[f*3],g=r[f*3+1],x=r[f*3+2];o||a?(g-=t*(a?.0015:.01),m+=t*(a?2e-4:.0012),g<0&&(g=6+Gt(f,1)*3,m=this.cam-6+Gt(f,2)*12,x=1+Gt(f,4)*5)):d&&c&&l?(g+=t*.0018,m+=Math.sin(g*4+f)*.004,g>4.5&&(g=1.2,m=l.x+l.w*.5+(Gt(f,5)-.5)*1.2,x=2.2)):(g+=t*35e-5,m+=t*15e-5,(g>5||m>this.cam+8)&&(g=.4+Gt(f,6)*3,m=this.cam-5+Gt(f,7)*10,x=1+Gt(f,8)*4)),!i&&d&&!c&&(g=-2),r[f*3]=m,r[f*3+1]=g,r[f*3+2]=x}this.motes.points.geometry.attributes.position.needsUpdate=!0}down=e=>{this.dragging=!0,this.moved=!1,this.velocity=0,this.lastX=e.clientX,this.downX=e.clientX,this.downY=e.clientY,this.canvas.setPointerCapture?.(e.pointerId)};move=e=>{if(!this.dragging)return;const t=e.clientX-this.lastX;(Math.abs(e.clientX-this.downX)>8||Math.abs(e.clientY-this.downY)>8)&&(this.moved=!0);const i=this.worldPerPixel()*t;this.cam-=i,this.velocity=-i,this.lastX=e.clientX,this.clamp()};up=e=>{if(!this.dragging||(this.dragging=!1,this.moved))return;const t=this.canvas.getBoundingClientRect();if(this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.ground,this.hit))return;const i=pt.find(r=>this.hit.x>=r.x-.3&&this.hit.x<=r.x+r.w+.3);i&&this.onSelect(i.id)};wheel=e=>{e.preventDefault();const t=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;this.velocity+=t*this.worldPerPixel()*.35};worldPerPixel(){const t=this.camera.fov*Math.PI/180;return 2*Math.tan(t/2)*11*Math.max(.4,this.camera.aspect)/Math.max(1,this.cssW)}}function w0(n,e,t,i){const r=e.parties.find(p=>p.heroIds.includes(n.id)),s=r?Math.max(0,r.heroIds.indexOf(n.id)):e.heroes.indexOf(n),o=t.x+.8+s%4*.48,a=3.35+s%2*.4,l=i.x+i.w*.5,c=3.5;if(!r||n.status!=="away")return{x:o,y:0,z:a,face:.2,moving:!1,carry:!1,hidden:!1};const u=r.phase!=="returning",f=r.phase==="marching"?r.travelled:r.phase==="returning"?1-r.travelled:1,d=o+(l-o)*f+s*.18,m=a+(c-a)*f;let g=0;r.phase==="marching"&&r.travelled>.78&&(g=-((r.travelled-.78)/.22)*1.3),r.phase==="returning"&&r.travelled<.22&&(g=-(1-r.travelled/.22)*1.3);const x=r.phase==="returning"&&(r.gold>0||r.loot.length>0);return{x:d,y:g,z:m,face:u?Math.PI/2:-Math.PI/2,moving:r.phase!=="delving",carry:x,hidden:r.phase==="delving"}}function A0(n){const e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d");if(t){t.fillStyle="#3a2618",t.fillRect(0,0,512,256),t.strokeStyle="#e0c48a",t.lineWidth=14,t.strokeRect(16,16,480,224),t.fillStyle="#f6edd8",t.font='600 64px "Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',t.textAlign="center",t.textBaseline="middle";const s=n.length>18?`${n.slice(0,17)}…`:n;t.fillText(s,256,136)}const i=new qg(e);return i.colorSpace=bt,new It(new er(2.05,.72),new jc({map:i,roughness:.62}))}function C0(n){const e=new Float32Array(n*3);for(let r=0;r<n;r++)e[r*3]=Gt(r,9)*20,e[r*3+1]=Gt(r,10)*4,e[r*3+2]=1+Gt(r,11)*4;const t=new Cn;t.setAttribute("position",new Wt(e,3));const i=new $g(t,new Kc({color:16756832,size:.06,transparent:!0,opacity:.85,depthWrite:!1,blending:oo,sizeAttenuation:!0}));return i.frustumCulled=!1,{points:i,positions:e,count:n}}function R0(){return new An({glslVersion:qo,uniforms:{tDiffuse:{value:null},bloom:{value:1},dof:{value:1}},vertexShader:`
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
      void main() {
        vec3 base = texture(tDiffuse, vUv).rgb;
        vec3 glow = vec3(0.0);
        float radius = 0.0035;
        for (int i = 0; i < 8; i++) {
          float a = float(i) * 0.785398;
          vec2 tap = vUv + vec2(cos(a), sin(a)) * radius;
          vec3 sampleColor = texture(tDiffuse, tap).rgb;
          glow += max(sampleColor - vec3(0.62), 0.0);
        }
        glow *= bloom * 0.08;
        float band = smoothstep(0.2, 0.62, abs(vUv.y - 0.48));
        float amount = band * dof;
        vec3 soft = base;
        if (amount > 0.02) {
          soft = vec3(0.0);
          soft += texture(tDiffuse, vUv + vec2(0.0, 0.010 * amount)).rgb;
          soft += texture(tDiffuse, vUv + vec2(0.0, -0.010 * amount)).rgb;
          soft += texture(tDiffuse, vUv + vec2(0.006 * amount, 0.006 * amount)).rgb;
          soft += texture(tDiffuse, vUv + vec2(-0.006 * amount, -0.004 * amount)).rgb;
          soft += base;
          soft *= 0.2;
        }
        vec3 color = mix(base, soft, amount) + glow;
        float vig = smoothstep(0.95, 0.38, length((vUv - 0.5) * vec2(1.05, 1.2)));
        color *= mix(0.62, 1.0, vig);
        fragColor = vec4(color, 1.0);
      }
    `,depthTest:!1,depthWrite:!1,toneMapped:!1})}const je={ore:{id:"ore",name:"Cellar ore",blurb:"Cold iron still wet from the stacks.",kind:"material",sell:3,buy:0,strike:0,guard:0},leather:{id:"leather",name:"Rat leather",blurb:"The tanner pretends not to know the source.",kind:"loot",sell:5,buy:0,strike:0,guard:0},slime:{id:"slime",name:"Slime jelly",blurb:"It wobbles, and it stains a bench green.",kind:"loot",sell:4,buy:0,strike:0,guard:0},hinge:{id:"hinge",name:"Old hinge",blurb:"From a door that opened onto a street nobody mapped.",kind:"loot",sell:6,buy:0,strike:0,guard:0},mushroom:{id:"mushroom",name:"Damp mushroom",blurb:"Edible, if the tavern is honest about it.",kind:"food",sell:3,buy:0,strike:0,guard:0},meal:{id:"meal",name:"Barley meal",blurb:"Thick, warm, and the reason people come in from the rain.",kind:"food",sell:2,buy:4,strike:0,guard:0},tonic:{id:"tonic",name:"Bitter tonic",blurb:"A marsh recipe. It works, and it tastes like it.",kind:"potion",sell:3,buy:6,strike:0,guard:0},oil:{id:"oil",name:"Lamp oil",blurb:"The difference between a stair and a guess.",kind:"supply",sell:2,buy:3,strike:0,guard:0},chipped:{id:"chipped",name:"Chipped knife",blurb:"The only blade that stayed when the old guild left.",kind:"weapon",sell:0,buy:0,strike:2,guard:0},knife:{id:"knife",name:"Iron knife",blurb:"Plain work from the new forge.",kind:"weapon",sell:14,buy:0,strike:4,guard:0},leathers:{id:"leathers",name:"Patched leathers",blurb:"Rat leather, double-stitched and still a bit proud.",kind:"armour",sell:12,buy:0,strike:0,guard:3},blade:{id:"blade",name:"Stout blade",blurb:"Heavy enough that a hothead will love it.",kind:"weapon",sell:26,buy:0,strike:7,guard:0},mail:{id:"mail",name:"Cellar mail",blurb:"Rings that remember being a hinge.",kind:"armour",sell:24,buy:0,strike:0,guard:6},crownblade:{id:"crownblade",name:"Crown-bit blade",blurb:"A notch in the steel from something that wore a crown.",kind:"weapon",sell:40,buy:0,strike:10,guard:0},crown:{id:"crown",name:"Rusted crown",blurb:"Stamped with a street that is not on any map of Kesh.",kind:"relic",sell:0,buy:0,strike:0,guard:0}},lu=Object.keys(je),cu=[{id:"knife",item:"knife",forge:1,cost:{ore:2}},{id:"leathers",item:"leathers",forge:1,cost:{leather:2,ore:1}},{id:"blade",item:"blade",forge:2,cost:{ore:4,hinge:1}},{id:"mail",item:"mail",forge:2,cost:{leather:3,ore:2}},{id:"crownblade",item:"crownblade",forge:3,cost:{ore:4,hinge:2,slime:1}}];function uu(){const n={};for(const e of lu)n[e]=0;return n}const pi={scout:{id:"scout",name:"Scout",strike:7,guard:5,heart:20,grit:12,abilities:["Evade","Scout","Strike"],about:"First through a door, and often the one who comes back to tell of it."},striker:{id:"striker",name:"Striker",strike:9,guard:4,heart:18,grit:10,abilities:["Strike","Cleave","Push"],about:"Makes a short fight shorter, and a long fight expensive."},warden:{id:"warden",name:"Warden",strike:6,guard:8,heart:24,grit:11,abilities:["Guard","Anchor","Rally"],about:"Stands in the wet and lets the others work."}},P0=Object.keys(pi),du=["","Caretaker","Keeper","Street Warden","Guildmaster"],dn={blurb:"Flooded tunnels under the old warehouses. Giant rats, slimes, and smugglers’ traps. Something down there still wears a crown.",floors:[{n:1,name:"The Wet Stairs",threat:13,gold:[2,4],note:"Rats, and steps that lie about being solid.",drops:[{id:"leather",qty:1,p:.9},{id:"ore",qty:2,p:.75},{id:"mushroom",qty:1,p:.45}]},{n:2,name:"Slime Vaults",threat:20,gold:[2,5],note:"Old casks that are no longer casks.",drops:[{id:"slime",qty:1,p:.85},{id:"ore",qty:1,p:.6},{id:"leather",qty:1,p:.4}]},{n:3,name:"Smuggler Traps",threat:26,gold:[3,5],note:"Wires at ankle height, and a hinge for every door.",drops:[{id:"hinge",qty:1,p:.6},{id:"ore",qty:2,p:.5},{id:"slime",qty:1,p:.35}]},{n:4,name:"The Drowned Stacks",threat:32,gold:[4,7],note:"Crates from a city that is not on the map.",drops:[{id:"hinge",qty:1,p:.65},{id:"leather",qty:2,p:.5},{id:"oil",qty:1,p:.4}]},{n:5,name:"The Cellar King",threat:44,gold:[8,14],boss:!0,note:"A bloated rat-thing in a rusted crown.",drops:[{id:"crown",qty:1,p:1},{id:"ore",qty:3,p:.85},{id:"hinge",qty:1,p:.5}]},{n:6,name:"The Understreet",threat:62,gold:[6,10],note:"A road the crown remembers, under the king’s stair.",drops:[{id:"ore",qty:2,p:.7},{id:"hinge",qty:1,p:.45},{id:"oil",qty:1,p:.4}]},{n:7,name:"The Broken Vault",threat:74,gold:[8,12],note:"Doors that open onto streets Kesh built over.",drops:[{id:"ore",qty:2,p:.65},{id:"slime",qty:1,p:.4},{id:"hinge",qty:1,p:.5}]},{n:8,name:"The Old Gate",threat:88,gold:[12,18],note:"The last arch before the city that fell.",drops:[{id:"ore",qty:3,p:.7},{id:"hinge",qty:2,p:.45}]}]};function hu(n){return dn.floors[Math.min(Math.max(n,1),dn.floors.length)-1]}const L0={goblin:["{name} patched the roof and did not ask what the job paid. Nobody else had stayed.","{name} was sleeping by the cold forge when you arrived, knife under one hand."],human:["{name} came up the street with a careful pack and a name that fits on a ledger line.","{name} has family in the market and a habit of counting doors."],burrowkin:["{name} talks about meals the way other people talk about weather, and will not leave a friend on a stair.","{name} arrived dusty, cheerful, and already asking where the kitchen was."],corvi:["{name} knows three rumours about you and will trade a fourth for anything shiny.","{name} perches more than sits, and notices coins before faces."],mirefolk:["{name} speaks softly, blinks slowly, and trusts a tonic more than a speech.","{name} smells faintly of marsh tea and does not mind the damp."],stonebound:["{name} answers a question after everyone else has finished a second one. Townsfolk shorten the name.","{name} remembers a street that Kesh built over, and is patient about being believed."]},Ms={bold:{supply:["The lamp can wait. If you send anything, send something with an edge.","We’re going down another flight. Oil would be polite. A blade would be better."],extraction:["It’s uglier than I told you. I’m not leaving yet, but I’m saying it out loud.","Tell me to come home or tell me to finish it. Don’t tell me to be careful."],support:["If there’s a named thing on the next stair, I want another pair of hands.","A scout’s word would do. A hired arm would do better."],retreat:["Even bold has a floor it will not buy.","That was enough stair for one night."],cope:["We’ll make do. It will just be louder.","Fine. We go on with what we carried in."],home:["Back. Bruised, and not sorry.","The street looks offensively dry. I like it."]},cautious:{supply:["The oil is low and the stairs are slick. I would rather not learn what that means.","Send a meal or a tonic before the lamp starts to gutter."],extraction:["This is the part where sensible people turn around.","I can see the next landing. I do not like it."],support:["If we are going on, I want someone who has seen the next room.","A healer’s bottle would change my mind. Cheaply, I hope."],retreat:["The lamp was guttering, and that was enough of a sign.","I said I would stop, and I have stopped."],cope:["We’ll ration it. The run gets shorter, not braver.","No cart, then. We keep a wall at our backs."],home:["Home. I counted everyone twice.","Dry socks first. Stories after."]},greedy:{supply:["There’s a glint under the slime. I can reach it if the lamp holds.","Send oil. There is a chest pretending to be a rock."],extraction:["I am not dying for a chest. I am also not leaving it politely.","Say the word and we stuff our pockets on the way up."],support:["Hire me a pair of eyes. I think the good pile is past the trap.","A mercenary can carry. I’ll decide what is worth carrying."],retreat:["The next chest was not worth the teeth on it.","I have enough. Enough is a kind of courage."],cope:["We’ll take the easy pockets and leave the argument.","Less loot, then. I will complain the whole way home."],home:["I didn’t drop anything. Check if you like.","The market will pretend it isn’t interested. It is."]},loyal:{supply:["We’re sharing one tonic between too many hands.","If the cart can carry a meal, someone back here needs it more than I do."],extraction:["I’m not coming up while anyone is still on the lower step.","Get us out together, or don’t bother sorting us."],support:["Send help for the slowest of us, not the loudest.","A healer would let me stop counting breaths."],retreat:["We left as a group. That was the whole point.","No one stays behind to be brave alone."],cope:["We’ll share what’s left and keep the pace honest.","No rescue, then. We look after our own and we shorten the route."],home:["All of us. That’s the report.","Put the kettle on. I’ll sit where I can see the door."]},glory:{supply:["Keep the extra bread. If you send anything, send word of the crowned thing.","Supplies are for people who plan to wander. I plan to arrive."],extraction:["Don’t pull me off a stair I haven’t finished.","If it’s the King down there, I want the credit and the way out planned."],support:["This is the floor with a name. Send me an edge.","A scouting report before the throne room. I dislike surprises that aren’t mine."],retreat:["The story works better if I live to tell it.","That was not the stair worth a ballad."],cope:["We skip the side rooms and we still get the ending. A thinner ending.","No help, then. I’ll make it look intended."],home:["Put it in the book that I came back.","The King can wait one night. I can’t."]},hothead:{supply:["Someone ate the last meal on the stair. Send another before I start a vote.","I don’t need a lecture. I need oil and a sharper knife."],extraction:["I’m fine. The wall I hit is less fine.","If you send a rescue, tell them to keep up."],support:["Send a mercenary who doesn’t talk much.","I will start the fight. Someone else can finish the thinking."],retreat:["I’m leaving because the floor gave up, not because I did.","This is a tactical stomp back up the stairs."],cope:["We go on. Angrier, and a bit poorer.","No supplies. I’ll use enthusiasm. It has limits."],home:["Don’t start. I already know what I look like.","Tell the tavern I’m not sorry. Tell the cook I am hungry."]},tinkerer:{supply:["I need a hinge, or oil, or a very long stick. Food is a distant third.","There’s a wire I can shame if the lamp lasts another minute."],extraction:["The trap is cleverer than the rats. That’s not a comfort.","I can open this, or we can leave it closed and alive."],support:["A scout’s sketch of the next landing would save me an hour.","If you send a healer, send them with steady hands."],retreat:["I do not like a mechanism I haven’t heard the end of.","We turned back. The lock can keep its secret."],cope:["I’ll go slower and touch less. The pockets will notice.","No extra parts, then. I still have string."],home:["I brought a hinge and all my fingers.","The interesting door is still down there. That’s a promise, not a threat."]},sunny:{supply:["Still smiling, still damp. A meal would keep it that way.","We’re all right. A tonic would make us righter."],extraction:["It’s got a bit real down here. I can joke, or we can leave. Both is allowed.","Nobody is panicking. I would like that to remain true."],support:["A friendly face with a bandage would do more than a speech.","If you hire help, hire someone who laughs. The echo is grim."],retreat:["We left while everyone could still laugh about it.","Tomorrow’s stair will still be there. That’s the cheerful view."],cope:["We’ll share, we’ll sing badly, and we’ll take the smaller purse.","No cart. The company’s still good."],home:["Kettle. Stools. Us. In that order.","I told them it would be fine. Don’t make me a liar at supper."]}},ht={bold:{id:"bold",name:"Bold",dungeon:"Pushes deeper and comes home bruised more often.",request:"Calls for extraction late.",retreat:.9,loot:1,injury:1.3,speed:1.05,risk:.8,protect:0,morale:0},cautious:{id:"cautious",name:"Cautious",dungeon:"Turns back early. Rarely the one who is hurt.",request:"Asks for supplies before the lamp fails.",retreat:.42,loot:.92,injury:.55,speed:.94,risk:.15,protect:.05,morale:0},greedy:{id:"greedy",name:"Greedy",dungeon:"Finds extra loot and extra traps.",request:"Will mention a chest before a wound.",retreat:.72,loot:1.05,injury:1.12,speed:1,risk:.45,protect:0,morale:-2},loyal:{id:"loyal",name:"Loyal",dungeon:"Shields the rest of the party.",request:"Will not leave while someone is still down the stair.",retreat:.7,loot:.96,injury:.8,speed:1,risk:.4,protect:.35,morale:2},glory:{id:"glory",name:"Glory-hound",dungeon:"Hurries toward the boss and skips side rooms.",request:"Asks for support before a named fight.",retreat:.78,loot:.88,injury:1.12,speed:1.08,risk:.7,protect:0,morale:0},hothead:{id:"hothead",name:"Hothead",dungeon:"Hits hard, starts arguments, takes the ugly risks.",request:"Rarely asks until things are already loud.",retreat:.86,loot:1,injury:1.35,speed:1.1,risk:.9,protect:-.05,morale:-4},tinkerer:{id:"tinkerer",name:"Tinkerer",dungeon:"Disarms traps and moves slowly.",request:"Asks for odd bits: hinges, oil, wire.",retreat:.58,loot:1.06,injury:.7,speed:.84,risk:.3,protect:0,morale:0},sunny:{id:"sunny",name:"Sunny",dungeon:"Keeps the party’s spirits up on wet stairs.",request:"Asks for meals more than for blades.",retreat:.6,loot:1,injury:.88,speed:1,risk:.35,protect:.1,morale:8}},D0=Object.keys(ht),sa={ratwise:{id:"ratwise",name:"Rat-wise",text:"Reads vermin the way others read weather. A little more loot in the Cellars."},packrat:{id:"packrat",name:"Pack-rat",text:"Pockets an extra trinket, and sometimes the trap it sat on."},lockear:{id:"lockear",name:"Lock-ear",text:"Hears mechanisms in the walls. Fewer nasty surprises, a slower step."},kinguard:{id:"kinguard",name:"Kin-guard",text:"Steps in front of a friend without making a speech about it."},brightkettle:{id:"brightkettle",name:"Bright kettle",text:"Keeps the party talking. Morale sags more slowly."},shinyeye:{id:"shinyeye",name:"Shiny-eye",text:"Notices glints. Sometimes wanders toward them."},crownbitter:{id:"crownbitter",name:"Crown-bitter",text:"Has seen the thing in the crown, and does not joke about it."},doorfirst:{id:"doorfirst",name:"Door-first",text:"Is through the doorway before the plan is finished."}},mi={limp:{id:"limp",name:"Limping",text:"The wet stairs took a knee. The march home takes longer.",strike:0,grit:-1},cough:{id:"cough",name:"Damp cough",text:"The lungs remember the cellars.",strike:0,grit:-2},grip:{id:"grip",name:"Shaky grip",text:"A bite through the glove. The blade sits a little wrong.",strike:-1,grit:0},ear:{id:"ear",name:"Torn ear",text:"It healed crooked. They hear rats early, and bells late.",strike:-1,grit:0}},I0=Object.keys(mi);function Ia(n,e,t,i){if(e<=0)return 0;n.purse+=e;const r=Math.floor(n.purse+1e-6);return r<=0?0:(n.purse-=r,n.gold+=r,n.stats.goldEarned+=r,n.today.gold+=r,i==="tavern"&&(n.today.tavern+=r),t&&i!=="sell"&&(t.gold+=r,i==="tavern"&&(t.tavern+=r)),r)}function Gn(n,e){const t=Math.ceil(e);return t<=0?!0:n.gold<t?!1:(n.gold-=t,!0)}function mt(n,e){return n.stock[e]??0}function $n(n,e,t,i){t<=0||(n.stock[e]=mt(n,e)+t,i&&(i.items[e]=(i.items[e]??0)+t),e==="crown"&&(n.loreCrown=!0))}function hn(n,e,t){return mt(n,e)<t?!1:(n.stock[e]-=t,!0)}function fu(n){const e=["crownblade","blade","mail","knife","leathers"];for(const t of e)if(mt(n,t)>0&&(je[t].kind==="weapon"||je[t].kind==="armour"))return t;return null}const Ki={goblin:{id:"goblin",name:"Goblin",plural:"Goblins",about:"The town’s underdogs. Scrappy in tight tunnels, and loyal once the street is kind.",weight:20},human:{id:"human",name:"Human",plural:"Humans",about:"Traders and settlers. The most common faces on the street.",weight:30},burrowkin:{id:"burrowkin",name:"Burrowkin",plural:"Burrowkin",about:"Badger-like miners. Blunt, fond of meals, and slow to leave anyone behind.",weight:16},corvi:{id:"corvi",name:"Corvi",plural:"Corvi",about:"Crow-feathered scouts. Terrible gossips, and they notice anything that shines.",weight:14},mirefolk:{id:"mirefolk",name:"Mirefolk",plural:"Mirefolk",about:"Frog-like folk from the marshes. Calm, odd, and easy around potions.",weight:12},stonebound:{id:"stonebound",name:"Stonebound",plural:"Stonebound",about:"Living stone, centuries slow. Some of them remember the city under Kesh.",weight:8}},ic=Object.keys(Ki),Qr={onset:["Sn","R","Gr","Z","Kr","Bl","Sk","Gn","Cr","Dr","Fr","Gl","Thr","Spl"],vowel:["i","a","u","e","o"],coda:["k","t","z","n","b","g","zz","nk","p","rk"],end:["ik","nar","ak","it","uk","niz","lik"]},pr={givenA:["Al","Mar","Bren","Ed","Hal","Jos","Lil","Ned","Pet","Sel","Tor","Wyn","Cas","Finn","Hes","Od","Merr","Stan","Kael","Bram"],givenB:["dric","en","a","ric","eth","an","ie","or","yn","iel","ow","e"],surA:["Fen","Hol","Marsh","Har","Vos","Kel","Ash","Dun","Reed","Pell","Lark","Whit","Croft","Bale"],surB:["n","t","ow","th","s","wick","ley","er","low",""]},es={firstA:["Bram","Moss","Cob","Fern","Rud","Hazel","Dapple","Wren","Clay","Nettle","Barley","Pebble","Odge"],firstB:["ble","by","kin","wick",""],famA:["Deep","Tunnel","Root","Clay","Mud","Stone","Brier","Oak","Fern","Honey"],famB:["dig","barrow","well","paw","holt","bank","den","snout","burrow","comb"]},ts={a:["Kess","Tav","Vek","Skev","Caw","Rikk","Skra","Kra","Vrix","Takk","Ska","Krik"],b:["k","rik","r","ek","ik",""]},no={a:["Ploo","Oo","Lu","Mu","Bi","Gloo","Nee","Ya","Ruu","Wo","Moo","Loo"],b:["mi","mba","lumba","lo","ni","ba","mu","la","mbi"]},io={a:["Grath","Mor","Khel","Dun","Tor","Vel","Orth","Bhel","Amar"],b:["moreon","unn","athor","enmor","dul","orath","amun","esor","thul"]},rc={a:["Lantern","Second","Mud","Quiet","Amber","Last","Copper","Thistle","Low","Kind","Wet","Little"],b:["Watch","Kettle","Crown","Stair","Errand","Lamp","Pocket","Bell","Hearth","Cart","Door"]};function qn(n){n.rng=n.rng+1831565813|0;let e=Math.imul(n.rng^n.rng>>>15,1|n.rng);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}function ze(n,e){return e[Math.floor(qn(n)*e.length)]}function Yt(n,e){return qn(n)<e}function pu(n,e,t){return e+Math.floor(qn(n)*(t-e+1))}function Xt(n){const t=n.toLowerCase().replace(/[^a-z]/g,"").replace(/([a-z])\1\1+/g,"$1$1");return t?t.charAt(0).toUpperCase()+t.slice(1):"Nameless"}function U0(n){for(let e=0;e<12;e++){let t=ze(n,Qr.onset)+ze(n,Qr.vowel)+ze(n,Qr.coda);if(qn(n)<.72&&(t+=ze(n,Qr.end)),t=Xt(t),t.length>=3&&t.length<=9)return t}return"Snik"}function N0(n){const e=Xt(ze(n,pr.givenA)+ze(n,pr.givenB));let t=Xt(ze(n,pr.surA)+ze(n,pr.surB));return t.length<3&&(t=Xt(ze(n,pr.surA))),{name:`${e} ${t}`,shortName:e}}function F0(n){const e=Yt(n,.45)?Xt(ze(n,["Bram","Cob","Fern","Moss","Rud","Hazel"])+ze(n,es.firstB)):Xt(ze(n,es.firstA)),t=Xt(ze(n,es.famA)+ze(n,es.famB)),i=e.length>=3?e:"Bramble";return{name:`${i} ${t}`,shortName:i}}function k0(n){let e=ze(n,ts.a)+ze(n,ts.b);return e.length>8&&(e=ze(n,ts.a)),e.length<4&&(e=`${ze(n,ts.a)}k`),Xt(e).slice(0,8)}function O0(n){const e=["Ploo","Oo","Gloo","Nee","Ruu","Moo","Loo"];let t=Xt((Yt(n,.7)?ze(n,e):ze(n,no.a))+ze(n,no.b));return/[aeiou]{2}/i.test(t)||(t=Xt(ze(n,e)+ze(n,no.b))),t.length>=4?t:`${t}mi`}function B0(n){let e=ze(n,io.a)+ze(n,io.b);e.length<9&&(e+=ze(n,io.b));const t=Xt(e),i=Xt(t.slice(0,5));return{name:t,shortName:i.length>=3?i:t.slice(0,4)}}function sc(n){return`${ze(n,rc.a)} ${ze(n,rc.b)}`}function mu(n,e){return n.seq+=1,`${e}${n.seq}`}function z0(n){const e=ic.reduce((i,r)=>i+Ki[r].weight,0);let t=qn(n)*e;for(const i of ic)if(t-=Ki[i].weight,t<=0)return i;return"human"}function oc(n,e){if(e==="goblin"){const t=U0(n);return{name:t,shortName:t}}if(e==="human")return N0(n);if(e==="burrowkin")return F0(n);if(e==="corvi"){const t=k0(n);return{name:t,shortName:t}}if(e==="mirefolk"){const t=O0(n);return{name:t,shortName:t}}return B0(n)}function H0(n,e){return[...n.heroes,...n.recruits].some(t=>t.name===e)}function us(n,e){const t=e?.species??z0(n);let i=oc(n,t);for(let u=0;u<6&&H0(n,i.name);u++)i=oc(n,t);const r=e?.classId??ze(n,P0),s=e?.archetype??ze(n,D0),o=pi[r],a=ht[s],l=ze(n,L0[t]).replaceAll("{name}",i.name);return{id:mu(n,"h"),name:i.name,shortName:i.shortName,species:t,archetype:s,classId:r,level:1,xp:0,strike:o.strike,guard:o.guard,heart:o.heart,hp:o.heart,grit:o.grit,morale:Math.max(20,Math.min(100,68+a.morale)),quirks:[],injuries:[],history:[],voice:l,weapon:e?.starter?"chipped":null,armour:null,status:"home",restUntil:0,record:{clears:0,retreats:0,firstDoor:0},seed:pu(n,1,999983)}}function G0(n){n.level+=1,n.classId==="striker"?n.strike+=2:n.classId==="warden"?n.guard+=2:(n.strike+=1,n.guard+=1),n.heart+=2,n.hp+=2,n.level%2===0&&(n.grit+=1)}function ds(n,e){n.history.includes(e)||(n.history.push(e),n.history.length>6&&n.history.shift())}function Yn(n,e){return n.heroes.find(t=>t.id===e)}function Ua(n,e,t=0){return{offline:n,ms:e,startedAt:t,days:0,gold:0,copeTally:{supply:0,extraction:0,support:0},tavern:0,items:{},levels:[],coped:[],copedExtra:0,injuries:[],deaths:[],moments:[],homes:[],sleeps:0,flareSpawned:!1}}function V0(n){return n.status==="home"||n.status==="away"}function gu(n,e){const t=Qg[e],i=Object.entries(t),r=i.reduce((o,[,a])=>o+a,0);let s=qn(n)*r;for(const[o,a]of i)if(s-=a,s<=0&&a>0)return o;return"clear"}function W0(n){return n==="rain"?oe.rainCourier:n==="snow"?oe.snowCourier:n==="storm"?oe.stormCourier:n==="fog"?oe.fogCourier:n==="cloudy"?oe.cloudyCourier:1}function X0(n){return n==="rain"?oe.rainIncome:n==="snow"?oe.snowIncome:n==="storm"?oe.stormIncome:1}function $0(n){return n==="fog"?oe.fogThreat:n==="storm"?oe.stormThreat:n==="rain"?oe.rainThreat:1}function _u(n){return n.buildings.guild.level>=1&&n.buildings.tavern.level>=1}function vu(n){return n.buildings.forge.level>=1&&n.buildings.market.level>=1}function q0(n){return i0.filter(e=>e.a==="guild"?_u(n):e.a==="forge"?vu(n):n.buildings[e.a].level>=1&&n.buildings[e.b].level>=1).map(e=>({name:e.name,detail:e.detail}))}function Na(n,e){const t=je[e];if(!t.sell)return 0;let i=t.sell;const r=n.buildings.market.level;i*=1+oe.marketLevelSell*Math.max(0,r-1),qt(n.timeMs)==="summer"&&(i*=oe.summerSell),vu(n)&&(i*=oe.forgeMarketSell),i*=1+n.legacy.gold;let s=Math.max(1,Math.round(i));if(n.marketNudgeDay===nn(n.timeMs)&&n.marketMod){const o=Math.round(s*(1+n.marketMod));s=n.marketMod>0?Math.max(s+1,o):Math.max(1,Math.min(s-1,o))}return s}function xu(n,e){const t=je[e];if(!t.buy)return 0;let i=t.buy;return e==="meal"&&qt(n.timeMs)==="autumn"&&(i*=oe.autumnMealCost),Math.max(1,Math.round(i))}function Mu(n,e){const t={...e.cost};return n.stats.crafts>=oe.masteryEvery&&t.ore&&(t.ore=Math.max(1,t.ore-oe.craftMasteryOre)),t}function Su(n,e){return e.heroIds.map(t=>Yn(n,t)).filter(t=>!!(t&&t.status!=="retired"))}function vi(n,e){return Su(n,e).filter(t=>t.status!=="dead")}function oa(n,e){return n.some(t=>t.archetype===e)}function yu(n,e){return n.some(t=>t.quirks.includes(e))}function Y0(n){const e=ht[n.archetype];let t=n.strike,i=n.guard;n.weapon&&(t+=je[n.weapon].strike),n.armour&&(i+=je[n.armour].guard);for(const s of n.injuries)t+=mi[s].strike,i+=Math.min(0,mi[s].grit);const r=.84+n.morale/100*.26;return Math.max(1,(t*1.15+i*.8+n.level*1.3)*r*(.92+e.loot*.08))}function K0(n){if(!n.length)return 0;const e=n.reduce((r,s)=>r+s.level,0)/n.length,t=n.reduce((r,s)=>{const o=s.weapon?s.weapon==="chipped"?.15:.5:0,a=s.armour?.4:0;return r+o+a},0)/n.length,i=n.reduce((r,s)=>r+s.morale,0)/n.length/100;return e+t+(i-.65)*.9}function j0(n,e){const t=vi(n,e);if(!t.length)return 0;let i=t.reduce((r,s)=>r+Y0(s),0);return i+=e.mods.power,oa(t,"glory")&&e.floor>=5&&(i*=oe.gloryBoss),oa(t,"sunny")&&(i*=1.04),e.supplies.food<=0&&(i*=oe.noFoodPower),i}function Z0(n,e,t){let r=dn.floors[t-1].threat;vs(n.timeMs)&&(r*=oe.nightThreat),r*=$0(n.weather),qt(n.timeMs)==="winter"&&(r*=oe.winterThreat);const s=vi(n,e);(oa(s,"tinkerer")||yu(s,"lockear"))&&(r*=oe.tinkererThreat);const o=Math.max(0,t-K0(s));return r*=1+o*oe.reachGap,r}function J0(n,e){let i=dn.floors[Math.min(dn.floors.length,Math.max(1,e.floor))-1].boss?be.bossFloorMs:e.floor>5?be.understreetMs:be.floorMs;const r=vi(n,e),s=r.length?r.reduce((o,a)=>o+ht[a.archetype].speed,0)/r.length:1;return i/=Math.max(.45,s),n.weather==="snow"&&(i*=oe.snowDelve),r.some(o=>o.injuries.includes("limp"))&&(i*=oe.limpSpeed),yu(r,"lockear")&&(i*=oe.lockearSpeed),i}function Q0(n){if(!n.length)return .5;let e=0;for(const t of n){let i=ht[t.archetype].retreat;t.archetype==="loyal"&&n.some(r=>r.id!==t.id&&r.hp<r.heart*.55)&&(i+=.18),e+=i}return e/n.length}function Eu(n,e,t){return!(n.safeMode||e.shield>0||t&&!e.bold)}function e_(n,e){return!n.safeMode&&e.shield<=0}function t_(n,e){const t=Math.max(1,n.buildings.tavern.level);let i=be.restMs/(.7+t*.3);return _u(n)&&(i*=oe.hearthRest),i*=Math.max(.7,1-n.legacy.rest),e||(i*=1.65),i}function n_(n){const e=Math.max(1,n.buildings.tavern.level);let t=be.foodEveryMs/e;return qt(n.timeMs)==="autumn"&&(t/=oe.autumnFood),t}function ac(n){return be.foodCapBase+Math.max(0,n.buildings.tavern.level-1)*4}function i_(n){const e=Math.max(1,n.buildings.tavern.level);let t=be.tavernGoldPerDay*(.65+e*.4);return vs(n.timeMs)&&(t*=oe.nightIncome),t*=X0(n.weather),qt(n.timeMs)==="winter"&&(t*=oe.winterIncome),t*=1+n.legacy.gold,t/Tt.dayMs}function r_(n){let e=be.recruitMs;return qt(n.timeMs)==="spring"&&(e*=oe.springRecruitTime),e}function bu(n){let e=be.recruitCost;return qt(n.timeMs)==="spring"&&(e*=oe.springRecruit),Math.round(e)}function Tu(n){return n.guild.level>=2&&n.stats.supplyRuns>=3}function wu(n){return n.guild.level>=3&&n.stats.extractions>=2}function s_(n,e){let t=e?be.courierFastMs:be.courierSlowMs;return t*=W0(n.weather),e&&Tu(n)&&(t*=oe.swiftCourier),t}function Au(n,e){let t=be.rescueCost;return vi(n,e).some(r=>r.species==="burrowkin")&&(t*=oe.burrowRescue),wu(n)&&(t*=oe.ropeRescue),n.guild.level>=3&&(t*=oe.guildRescue),Math.max(4,Math.round(t))}function Fa(n){return n.buildings.guild.level>=2?2:be.partyCapBase}function o_(n){return du[n.guild.level]??"Caretaker"}function Cu(n,e){const t=Mr[e],i=n.buildings[e];if(i.upgradingTo||i.level>=t.maxLevel)return null;const r=i.level+1,s=t.materials[r]??{},o=t.gold[r]??0;let a=n.gold>=o;for(const[c,u]of Object.entries(s))mt(n,c)<(u??0)&&(a=!1);const l=aa(n,e);return{next:r,gold:o,materials:s,locked:l.locked,note:l.locked?l.how:"",affordable:a&&!l.locked}}function aa(n,e){if(e==="alchemist")return{locked:!(n.loreCrown&&n.buildings.market.level>=2),how:"A brewer comes once the rusted crown is in the hall and the market has been raised to level 2."};if(e==="shrine"){const t=n.heroes.filter(r=>r.status==="home"||r.status==="away");return{locked:!(t.length>=3&&t.some(r=>r.level>=4)),how:"The stone answers when three living heroes are in the book and one of them has reached level 4."}}return{locked:!1,how:""}}function a_(n){const e=n.heroes.filter(t=>t.status==="home"||t.status==="away");if(n.stats.crafts<1)return{kicker:"Next",label:"Forge a weapon or a coat",progress:0,target:1};if(e.length<3)return{kicker:"Next",label:"Hire a third hero",progress:e.length,target:3};if(n.buildings.market.level<2)return{kicker:"Next",label:"Raise the market",progress:n.buildings.market.level,target:2};if(n.buildings.shrine.level<1){const t=!aa(n,"shrine").locked;return{kicker:"Next",label:t?"Build the old shrine":"Unlock the old shrine",progress:t?0:e.length,target:t?1:3}}if(n.buildings.alchemist.level<1){const t=!aa(n,"alchemist").locked;return{kicker:"Next",label:t?"Raise the alchemist":"Unlock the alchemist",progress:t?0:n.buildings.market.level,target:t?1:2}}return n.stats.deepest<7?{kicker:"Understreet",label:"Reach floor 7",progress:n.stats.deepest,target:7}:{kicker:"Understreet",label:"The understreet is open",progress:1,target:1}}function l_(n){const e=n.parties.length>0||n.today.runs>0;let t;e?n.buildings.forge.level<1&&!n.buildings.forge.upgradingTo?t={kicker:"Today",label:"Light the forge",progress:0,target:1}:n.today.flares<1?t={kicker:"Today",label:"Answer a flare",progress:0,target:1}:n.today.gold<18?t={kicker:"Today",label:"Earn 18 gold",progress:Math.min(18,n.today.gold),target:18}:t={kicker:"Today",label:"The lantern can rest",progress:1,target:1}:t={kicker:"Today",label:"Send a party into the Cellars",progress:0,target:1};const i=n.season.index%3;let r;i===0?r={kicker:"Season",label:"Hire a hero",progress:Math.min(1,n.season.hired),target:1}:i===1?r={kicker:"Season",label:"Raise a building",progress:Math.min(1,n.season.raised),target:1}:r={kicker:"Season",label:"Clear 6 cellar floors",progress:Math.min(6,n.season.floors),target:6};let s;return n.stats.deepest<3?s={kicker:"Cellars",label:"Reach floor 3",progress:n.stats.deepest,target:3}:n.stats.king?n.loreCrown?s=a_(n):s={kicker:"Cellars",label:"The crown is in the hall",progress:0,target:1}:s={kicker:"Cellars",label:"Defeat the Cellar King",progress:0,target:1},{today:t,season:r,dungeon:s}}function ot(n,e,t,i,r){if(!(e?.offline??!1)||r?.offlineToo){const o=n.ledger[0];o&&o.text===t&&o.tag===i?(o.count=(o.count??1)+1,o.at=n.timeMs):n.ledger.unshift({id:`l${++n.seq}`,at:n.timeMs,day:nn(n.timeMs),text:t,tag:i,count:1}),n.ledger.length>be.ledgerCap&&(n.ledger.length=be.ledgerCap),n.rev++}r?.moment&&e&&e.moments.length<6&&!e.moments.includes(t)&&e.moments.push(t)}function c_(n,e){return n==="supply"?e===1?"Coped with 1 thin-supply flare. Haul −30%.":`Coped with ${e} thin-supply flares. Haul −30% each.`:n==="extraction"?e===1?"Coped with 1 extraction call. Haul −30%.":`Coped with ${e} extraction calls. Haul −30% each.`:e===1?"Coped with 1 support call. Haul −15%.":`Coped with ${e} support calls. Haul −15% each.`}function u_(n,e){n.copeTally[e]+=1,n.coped=["supply","extraction","support"].filter(t=>n.copeTally[t]>0).map(t=>c_(t,n.copeTally[t]))}function xi(n){if(n.onboard!=="name"){if(n.onboard==="bell"&&n.flags.bellDismissed){n.flags.forgeStarted?(n.onboard="done",n.safeMode=!1):n.flags.returnedOnce?n.onboard="forge":n.onboard="return";return}if(n.flags.forgeStarted){n.onboard="done",n.safeMode=!1;return}n.flags.returnedOnce&&(n.onboard==="flare"||n.onboard==="send"||n.onboard==="meet")&&(n.onboard="return")}}function d_(n){return n.flags.returnedOnce&&n.flags.flareAnswered&&!n.flags.bellDismissed&&n.onboard!=="name"}function yr(n){const e=n.filter(i=>i.status!=="dead"),t=e.length?e:n;return t.length?t.length===1?t[0].shortName:t.length===2?`${t[0].shortName} and ${t[1].shortName}`:`${t[0].shortName}'s party`:"The party"}function lc(n,e,t){if(t<=0)return;const i=n.loot.find(r=>r.id===e);i?i.qty+=t:n.loot.push({id:e,qty:t})}function Ru(n,e){n.gold=Math.max(0,Math.round(n.gold*e));for(const t of n.loot)je[t.id].kind!=="relic"&&(e>=.5||(t.qty=Math.floor(t.qty*e)));n.loot=n.loot.filter(t=>t.qty>0)}function h_(n,e){e.courier&&($n(n,e.courier.item,1),e.courier=null)}function $t(n,e,t,i){e.notice=t,ot(n,i,t,"flare",{offlineToo:!!i?.offline})}function la(n,e){const t=n.gold;n.gold=Math.max(0,Math.round(n.gold*(1-e)));for(const i of n.loot)je[i.id].kind!=="relic"&&(i.qty=Math.max(0,Math.floor(i.qty*(1-e))));return n.loot=n.loot.filter(i=>i.qty>0),t-n.gold}function Bn(n,e,t){e.phase!=="returning"&&(h_(n,e),e.phase="returning",e.travelled=0,e.progress=0,e.flare=null,e.why=t,n.rev++)}function f_(n){return n.loot.length?` and ${n.loot.map(t=>`${t.qty} ${je[t.id].name.toLowerCase()}`).join(", ")}`:""}function p_(n,e,t){Ia(n,e.gold,t,"loot");const i=e.loot.some(a=>a.id==="crown")&&!n.loreCrown;for(const a of e.loot)$n(n,a.id,a.qty,t);const r=e.heroIds.map(a=>Yn(n,a)).filter(a=>!!a),s=mt(n,"meal")>0&&r.some(a=>a.status!=="dead");s&&hn(n,"meal",1);for(const a of r)a.status==="dead"||a.status==="retired"||(a.status="home",a.restUntil=n.timeMs+t_(n,s),s?a.morale=Math.min(100,a.morale+8):a.morale=Math.max(0,a.morale-8),a.voice=ze(n,Ms[a.archetype].home),a.record.clears>=5&&ds(a,"Knows the Cellars better than the street."),a.record.firstDoor>=3&&ds(a,"Often first through the door."),a.record.retreats>=3&&ds(a,"Turned back three times, and gave a reason each time."));n.stats.runs+=1,n.today.runs+=1,n.flags.returnedOnce=!0,i&&ot(n,t,"The rusted crown is stamped with a street that is not on any map of Kesh. The cellars were a city, once.","moment",{offlineToo:!0,moment:!0});const o=`${e.name} came home with ${e.gold} gold${f_(e)}.`;t.homes.push(o),ot(n,t,o,"loot",{offlineToo:!0}),n.parties=n.parties.filter(a=>a.id!==e.id),xi(n),n.rev++}function m_(n,e){return e==="food"?mt(n,"meal")>0?"meal":mt(n,"mushroom")>0?"mushroom":null:e==="potion"?mt(n,"tonic")>0?"tonic":null:fu(n)}function Pu(n,e){const t=e.hadFlare;if(e.hadFlare=!1,e.nextFlareAt=-1,e.planned=null,e.tutorial&&e.floor===1){e.nextFlareAt=.32,e.planned="supply";return}if(e.tutorial&&e.floor===2&&!n.flags.firstExtractionDone){e.nextFlareAt=.4,e.planned="extraction";return}const i=vi(n,e);let r=t?.14:.32;(e.supplies.food<=0||e.supplies.potions<=0)&&(r+=.22),e.floor>=5&&(r+=.4),i.some(s=>s.archetype==="glory")&&e.floor>=4&&(r+=.25),Yt(n,Math.min(.85,r))&&(e.nextFlareAt=.26+qn(n)*.36)}function g_(n,e,t){return e.supplies.food<=0?"food":e.supplies.potions<=0?"potion":t.some(i=>i.archetype==="tinkerer")||Yt(n,.34)?"gear":Yt(n,.55)?"food":"potion"}function __(n,e,t){const i=t.reduce((s,o)=>s+o.hp/Math.max(1,o.heart),0)/t.length,r=t.some(s=>s.archetype==="glory");return e.floor>=5||r&&e.floor>=4&&Yt(n,.65)?"support":i<.45||e.floor>=4&&Yt(n,.5)?"extraction":"supply"}function v_(n,e){return e==="supply"?[...n].sort((t,i)=>ht[t.archetype].retreat-ht[i.archetype].retreat)[0]:e==="support"?n.find(t=>t.archetype==="glory")??n[0]:[...n].sort((t,i)=>ht[i.archetype].risk-ht[t.archetype].risk)[0]}function ka(n,e){if(e==="potion"){const t=mt(n,"tonic");return{id:t>0?"tonic":null,label:"a bitter tonic",stock:t}}if(e==="gear"){const t=fu(n);return{id:t,label:t?je[t].name.toLowerCase():"spare gear",stock:t?mt(n,t):0}}return mt(n,"meal")>0?{id:"meal",label:"a barley meal",stock:mt(n,"meal")}:mt(n,"mushroom")>0?{id:"mushroom",label:"a damp mushroom",stock:mt(n,"mushroom")}:{id:null,label:"a barley meal",stock:0}}function x_(n,e,t,i){return t==="supply"?`${e.shortName}: send ${i} if the stockroom has it. A cart is free and slow. A runner costs ${be.runnerCost} gold and usually gets here.`:t==="support"?`${e.shortName}: the next room has a name. A hired arm, a healer, or a scout’s report would change the odds.`:ze(n,Ms[e.archetype].extraction)}function M_(n,e){return e==="food"?n.standing.food:e==="potion"?n.standing.potion:n.standing.gear}function Lu(n,e){n.stats.flaresAnswered+=1,n.today.flares+=1,n.guild.xp+=4,e||(n.flags.flareAnswered=!0,n.standing.unlocked=!0)}function Oa(n,e,t){t.shield&&(e.shield=Math.max(e.shield,1),n.flags.firstExtractionDone=!0)}function Du(n,e,t){const i=vi(n,e);if(!i.length)return;const r=e.planned??__(n,e,i),s=v_(i,r),o=r==="supply"?e.tutorial&&e.floor===1?"food":g_(n,e,i):"food",a=ka(n,o),l=x_(n,s,r,a.label),c={kind:r,want:o,heroId:s.id,bark:l,reason:r==="supply"?`They asked for ${a.label}.`:r==="extraction"?"They are cornered.":"The next room has a name.",expiresAt:n.timeMs+be.flareMs,floor:e.floor,shield:r==="extraction"&&!n.flags.firstExtractionDone,tutorial:!!(e.tutorial&&e.floor===1&&r==="supply"),ask:a.label};e.hadFlare=!0,e.planned=null,e.nextFlareAt=-1,!(r==="supply"&&!c.tutorial&&n.standing.unlocked&&M_(n,c.want)&&m_(n,c.want)&&Iu(n,e,c,!1,t,!0).ok)&&(e.flare=c,s.voice=l,t.flareSpawned=!0,ot(n,t,`${s.shortName} sent a flare from ${hu(e.floor).name}. ${c.reason}`,"flare"))}function Iu(n,e,t,i,r,s){const o=ka(n,t.want);if(!o.id)return{ok:!1,error:`No ${o.label} in the stockroom.`};if(i&&n.gold<be.runnerCost)return{ok:!1,error:`A runner costs ${be.runnerCost} gold.`};if(!hn(n,o.id,1))return{ok:!1,error:`No ${o.label} in the stockroom.`};if(i&&!Gn(n,be.runnerCost))return hn(n,o.id,-1),{ok:!1,error:"Not enough gold."};e.courier={arrivesAt:n.timeMs+s_(n,i),leftAt:n.timeMs,fast:i,kind:t.want,item:o.id},e.flare=null,n.stats.supplyRuns+=1,Lu(n,s);const a=i?`Runner sent with ${o.label} (−${be.runnerCost}g). Fast. Haul is safer if they arrive in time.`:s?`Standing order: a cart left with ${o.label} (free, slow).`:`Cart sent with ${o.label} (free, slow). It may miss them if the weather turns.`;return $t(n,e,a,r),xi(n),n.rev++,{ok:!0}}function ca(n,e,t){const i=e.flare;if(!i)return;const r=Yn(n,i.heroId),s=r?ze(n,Ms[r.archetype].cope):"They made do.";r&&(r.voice=s),e.flare=null,n.stats.flaresCoped+=1,Oa(n,e,i);const o=r?.shortName??e.name;if(i.kind==="extraction"&&t.offline&&!e.bold){const f=la(e,oe.retreatHaul),d=`${o} came up while you were away, rather than press the dark. Lost ${f}g.`;$t(n,e,d,t),Bn(n,e,"You were away, so they turned back.");return}const a=i.kind==="support"?oe.supportLeave:oe.leaveHaul,l=la(e,a),c=Math.round(a*100),u=i.kind==="supply"?`Left it: lost ${l}g, ${c}% of the haul.`:i.kind==="extraction"?`Left it: they are staying. Lost ${l}g, ${c}% of the haul.`:`Left the support call: no gold spent. Lost ${l}g, ${c}% of the haul.`;u_(t,i.kind),$t(n,e,u,t),n.rev++}function Mn(n,e,t,i){const r=n.parties.find(a=>a.id===e);if(!r?.flare)return{ok:!1,error:"That flare has already gone out."};const s=r.flare,o=vi(n,r);return t.kind==="cope"?(ca(n,r,Ua(!1,0)),{ok:!0}):t.kind==="supply"?s.kind!=="supply"?{ok:!1,error:"They did not ask for supplies."}:Iu(n,r,s,t.fast,null,!1):t.kind==="rescue"||t.kind==="retreat"||t.kind==="push"?s.kind!=="extraction"?{ok:!1,error:"They are not asking to come up."}:S_(n,r,s,t.kind,o):s.kind!=="support"?{ok:!1,error:"They did not ask for support."}:y_(n,r,s,t.kind,o)}function S_(n,e,t,i,r){const s=i==="rescue"?Au(n,e):0;if(i==="rescue"&&n.gold<s)return{ok:!1,error:`A rescue costs ${s} gold.`};if(i==="rescue"&&Gn(n,s),Oa(n,e,t),e.flare=null,n.stats.flaresAnswered+=1,n.today.flares+=1,n.stats.extractions+=1,n.guild.xp+=5,n.flags.flareAnswered=!0,n.standing.unlocked=!0,i==="rescue"){for(const o of r)o.hp=Math.min(o.heart,o.hp+Math.round(o.heart*.3));$t(n,e,`Rescue: −${s}g, haul kept, +30% HP. They are coming home.`,null),Bn(n,e,"A rescue brought them up.")}else if(i==="retreat"){const o=la(e,oe.retreatHaul);for(const a of r)a.record.retreats+=1;$t(n,e,`Retreat: no gold spent, lost ${o}g (${Math.round(oe.retreatHaul*100)}% of the haul). They are coming home safe.`,null),Bn(n,e,"You ordered the retreat.")}else{const o=[...r].sort((c,u)=>c.hp/c.heart-u.hp/u.heart)[0],a=Math.max(1,Math.round(o.heart*oe.trustHp));t.shield||(o.hp=Math.max(1,o.hp-a)),e.bruises.push({heroId:o.id,left:oe.trustFloors,pct:oe.trustHp}),e.mods.loot+=oe.pushLoot,e.mods.injury+=t.shield?0:oe.pushInjury;const l=t.shield?`${o.shortName} is shaken, not hurt`:`${o.shortName} hurt (−${Math.round(oe.trustHp*100)}% HP for ${oe.trustFloors} floors)`;$t(n,e,`Trusted them: ${l}, +${Math.round(oe.pushLoot*100)}% loot.`,null)}return xi(n),n.rev++,{ok:!0}}function y_(n,e,t,i,r){if(i==="merc"&&n.gold<be.mercCost)return{ok:!1,error:`A mercenary costs ${be.mercCost} gold.`};if(i==="healer"&&mt(n,"tonic")<1)return{ok:!1,error:"No tonic to send."};if(i==="healer"&&n.gold<be.healerGold)return{ok:!1,error:`The healer’s fee is ${be.healerGold} gold.`};if(i==="scout"&&n.gold<be.scoutCost)return{ok:!1,error:`A report costs ${be.scoutCost} gold.`};if(i==="merc")Gn(n,be.mercCost),e.mods.power+=oe.mercPower,$t(n,e,`Mercenary: −${be.mercCost}g, +${oe.mercPower} power this floor. No extra loot.`,null);else if(i==="healer"){Gn(n,be.healerGold),hn(n,"tonic",1);for(const s of r)s.hp=Math.min(s.heart,s.hp+Math.round(s.heart*oe.potionHeal));$t(n,e,`Healer: −${be.healerGold}g and a bitter tonic, +${Math.round(oe.potionHeal*100)}% HP.`,null)}else Gn(n,be.scoutCost),e.mods.loot+=oe.scoutLoot,e.mods.injury-=.1,$t(n,e,`Scout report: −${be.scoutCost}g, +${Math.round(oe.scoutLoot*100)}% loot, fewer traps this floor.`,null);return e.flare=null,Oa(n,e,t),Lu(n,!1),xi(n),n.rev++,{ok:!0}}function vr(n,e,t){const i=n.timeMs,r=Ua(t.offline,Math.max(0,e),i);let s=r.ms;for(;s>0;){const o=Math.min(1e3,s),a=nn(n.timeMs);n.timeMs+=o,E_(n,r),b_(n,o,r);for(const l of[...n.parties])n.parties.includes(l)&&T_(n,l,o,r);nn(n.timeMs)>a&&D_(n,r),s-=o}return r.days=Math.max(0,nn(n.timeMs)-nn(i)),r}function E_(n,e){for(const t of Aa){const i=n.buildings[t];!i.upgradingTo||n.timeMs<i.upgradeDoneAt||(i.level=i.upgradingTo,i.upgradingTo=0,i.upgradeDoneAt=0,n.stats.upgrades+=1,n.season.raised+=1,n.guild.xp+=10,ot(n,e,`${Mr[t].name} is finished. The street looks different.`,"street",{offlineToo:!0,moment:!0}),t==="forge"&&(n.flags.forgeStarted=!0),xi(n))}}function b_(n,e,t){Ia(n,i_(n)*e,t,"tavern"),n.foodAcc+=e;const i=n_(n);for(;n.foodAcc>=i&&mt(n,"meal")<ac(n);)n.foodAcc-=i,$n(n,"meal",1);mt(n,"meal")>=ac(n)&&(n.foodAcc=Math.min(n.foodAcc,i));for(const s of n.heroes)s.status==="home"&&s.restUntil>0&&n.timeMs>=s.restUntil&&(s.hp=s.heart,s.morale=Math.min(100,s.morale+12),s.restUntil=0,n.rev++);n.recruitAcc+=e;const r=n.heroes.filter(V0).length;n.recruitAcc>=r_(n)&&n.recruits.length<2&&r<be.heroCap&&(n.recruitAcc=0,n.recruits.push(us(n)),n.rev++)}function T_(n,e,t,i){if(e.courier&&n.timeMs>=e.courier.arrivesAt&&w_(n,e,i),e.phase==="marching"){e.travelled+=t/be.marchMs,e.travelled>=1&&(e.phase="delving",e.floor=1,e.progress=0,e.travelled=0,n.stats.deepest=Math.max(n.stats.deepest,1),Pu(n,e),n.rev++);return}if(e.phase==="returning"){e.travelled+=t/be.returnMs,e.travelled>=1&&p_(n,e,i);return}e.progress+=t/J0(n,e),e.flare&&n.timeMs>=e.flare.expiresAt&&ca(n,e,i),e.phase==="delving"&&(!e.flare&&e.nextFlareAt>=0&&e.progress>=e.nextFlareAt&&Du(n,e,i),e.flare&&e.progress>=1&&ca(n,e,i),e.phase==="delving"&&e.progress>=1&&A_(n,e,i))}function w_(n,e,t){const i=e.courier;if(!i)return;e.courier=null;const r=je[i.item].name.toLowerCase();if(e.phase!=="delving"){$n(n,i.item,1),$t(n,e,`${i.fast?"Runner":"Cart"} missed them. ${r} came back. Haul unchanged.`,t);return}const s=e.heroIds.map(a=>Yn(n,a)).filter(a=>!!(a&&a.status!=="dead")),o=i.fast?oe.runnerSupplies:oe.cartSupplies;if(i.kind==="food"?e.supplies.food+=o:i.kind==="potion"?e.supplies.potions+=o:(e.supplies.gear+=o,e.mods.power+=i.fast?oe.gearPower:Math.ceil(oe.gearPower/2)),i.fast){e.cope=Math.max(0,e.cope-.3),e.mods.loot+=oe.runnerLoot;for(const a of s)a.morale=Math.min(100,a.morale+oe.foodHealMorale);$t(n,e,`Runner arrived: +${o} supplies, haul safe (+${Math.round(oe.runnerLoot*100)}% loot).`,t)}else e.mods.loot+=oe.cartLoot,$t(n,e,`Cart arrived: +${o} ${r}. Haul +${Math.round(oe.cartLoot*100)}%.`,t)}function A_(n,e,t){const i=hu(e.floor),r=e.heroIds.map(d=>Yn(n,d)).filter(d=>!!(d&&d.status!=="dead"));if(!r.length){Bn(n,e,"No one was left to hold the lamp.");return}R_(e,r);const s=j0(n,e),o=Z0(n,e,e.floor),a=s*(.9+qn(n)*.22)/Math.max(1,o),c=Math.min(1.3,Math.max(0,1-a))>Q0(r)&&!(e.bold&&a<.62),u=t.offline;if(a>=1&&!c||a>=.78&&!c){if(a<1&&ro(n,e,r,i.name,a,t,u,!1),P_(n,e,r,i,t),e.shield>0&&(e.shield-=1),C_(e,r),i.n===5&&!n.stats.king){n.stats.king=!0;const d=`${yr(r)} brought down the Cellar King.`;ot(n,t,d,"moment",{offlineToo:!0,moment:!0}),Bn(n,e,"The Cellar King is quiet.");return}if(i.n>=dn.floors.length){ot(n,t,`${yr(r)} turned back at the bottom of the understreet.`,"loot",{offlineToo:!0}),Bn(n,e,"The understreet has an end.");return}e.floor+=1,e.progress=0,e.mods.power=Math.floor(e.mods.power*.45),n.stats.deepest=Math.max(n.stats.deepest,e.floor),Pu(n,e),n.rev++;return}if(a<.5&&!c){const d=Eu(n,e,u);if(ro(n,e,r,i.name,a,t,u,d)){Ru(e,.7),Bn(n,e,"The party came home short one lantern.");return}const g=u&&!e.bold?"You were away, and this was not a bold run, so they turned back.":"They were pulled back before the Cellars could keep them.";cc(n,e,r,i.name,t,g);return}ro(n,e,r,i.name,a,t,u,!1);const f=[...r].sort((d,m)=>ht[d.archetype].retreat-ht[m.archetype].retreat)[0];cc(n,e,r,i.name,t,`${f.shortName} called the turn.`)}function C_(n,e){for(const t of n.bruises??[])if(t.left-=1,t.left<=0){const i=e.find(r=>r.id===t.heroId);i&&i.status!=="dead"&&(i.hp=Math.min(i.heart,i.hp+Math.round(i.heart*t.pct)))}n.bruises=(n.bruises??[]).filter(t=>t.left>0)}function R_(n,e){if(!(n.supplies.potions<=0)&&e.some(t=>t.hp<t.heart*.5)){n.supplies.potions-=1;for(const t of e)t.hp=Math.min(t.heart,t.hp+Math.round(t.heart*.28))}}function P_(n,e,t,i,r){let s=t.reduce((a,l)=>a+ht[l.archetype].loot,0)/t.length;t.some(a=>a.archetype==="greedy")&&(s*=oe.greedyLoot),t.some(a=>a.archetype==="glory")&&!i.boss&&(s*=oe.glorySkip),vs(n.timeMs)&&(s*=oe.nightLoot),s*=1+oe.masteryLoot*Math.floor(n.stats.floors/oe.masteryEvery),s*=1+e.mods.loot,s*=Math.max(oe.copeFloor,1-e.cope),t.some(a=>a.quirks.includes("ratwise"))&&(s*=oe.ratwiseLoot),e.gold+=Math.max(1,Math.round(pu(n,i.gold[0],i.gold[1])*s));for(const a of i.drops){if(a.id==="crown"&&n.loreCrown)continue;let l=a.p;t.some(c=>c.archetype==="greedy")&&(l=Math.min(.98,l*1.15)),Yt(n,l)&&lc(e,a.id,a.qty)}if(t.some(a=>a.archetype==="greedy"||a.quirks.includes("packrat"))&&Yt(n,oe.packratExtra)&&lc(e,"leather",1),e.supplies.food>0)e.supplies.food-=1;else for(const a of t)a.morale=Math.max(0,a.morale-oe.hungryMorale);const o=[...t].sort((a,l)=>ht[l.archetype].risk-ht[a.archetype].risk)[0];o.record.firstDoor+=1;for(const a of t)a.record.clears+=1,a.xp+=eu(i.n,!0),L_(n,a,i.n,i.boss??!1,r);n.stats.floors+=1,n.season.floors+=1,n.stats.deepest=Math.max(n.stats.deepest,i.n),ot(n,r,`${yr(t)} cleared ${i.name}.`,"loot")}function cc(n,e,t,i,r,s){Ru(e,oe.retreatKeep),e.gold<oe.retreatMinGold&&(e.gold=oe.retreatMinGold);for(const l of t)l.status!=="dead"&&(l.record.retreats+=1,l.xp+=eu(e.floor,!1),l.record.retreats===3&&ds(l,"Turned back three times, and gave a reason each time."));const o=[...t].sort((l,c)=>ht[l.archetype].retreat-ht[c.archetype].retreat)[0],a=ze(n,Ms[o.archetype].retreat);o.voice=a,ot(n,r,`${yr(t)} turned back at ${i}. ${a}`,"loot",{moment:!0,offlineToo:!0}),e.shield>0&&(e.shield-=1),Bn(n,e,s)}function ro(n,e,t,i,r,s,o,a){if(r>=1.05)return!1;const l=[...t].sort((d,m)=>d.hp/d.heart-m.hp/m.heart)[0],c=ht[l.archetype];let u=Math.max(1,Math.round(l.heart*.16*c.injury*Math.max(.4,1+e.mods.injury)));if(r<.7&&(u=Math.round(u*1.45)),r<.4&&(u=Math.round(l.heart*.62*c.injury)),t.some(d=>d.id!==l.id&&(d.archetype==="loyal"||d.quirks.includes("kinguard")))&&(u=Math.max(1,Math.round(u*oe.loyalInjury))),l.hp-u<=0&&r<.55&&a&&Eu(n,e,o)){l.hp=0,l.status="dead",n.legacy.plaques.push({name:l.name,note:`Lost in the Drowned Cellars, on ${i}.`});const d=`The Cellars kept ${l.name}. The guild lantern burns for them tonight.`;return s.deaths.push(d),ot(n,s,d,"harm",{offlineToo:!0,moment:!0}),!0}if(l.hp=Math.max(1,l.hp-u),e_(n,e)&&l.injuries.length<2&&l.hp<l.heart*.48&&r<.95&&Yt(n,.22*c.injury)){const d=I0.filter(m=>!l.injuries.includes(m));if(d.length){const m=ze(n,d);l.injuries.push(m);const g=`${l.name} came away with a lasting hurt: ${mi[m].name}.`;s.injuries.push(g),ot(n,s,`${g} ${mi[m].text}`,"harm",{offlineToo:!0})}}return!1}function L_(n,e,t,i,r){const s=(o,a)=>{e.quirks.includes(o)||e.quirks.length>=2||Yt(n,a)&&(e.quirks.push(o),ot(n,r,`${e.shortName} has a new quirk: ${sa[o].name}.`,"moment",{moment:!0}))};t===1&&s("ratwise",.2),e.archetype==="greedy"&&s("packrat",.15),e.archetype==="tinkerer"&&s("lockear",.2),e.archetype==="loyal"&&s("kinguard",.15),e.archetype==="sunny"&&s("brightkettle",.15),e.species==="corvi"&&s("shinyeye",.12),i&&s("crownbitter",.85),e.record.firstDoor>=3&&s("doorfirst",.4)}function D_(n,e){e.sleeps+=1;for(const r of n.heroes){if(r.status==="dead"||r.status==="retired")continue;const s=[];for(;r.level<be.maxLevel&&r.xp>=ea(r.level);)r.xp-=ea(r.level),G0(r),s.push(`${pi[r.classId].name} ${r.level}`);if(s.length){const o=`${r.name} reached ${s.join(", ")} while the guild slept.`;e.levels.push(o),n.pendingLevels.push(o),ot(n,e,o,"level",{offlineToo:!0})}}for(;n.guild.level<be.maxGuildLevel&&n.guild.xp>=Zg(n.guild.level);){n.guild.level+=1;const r=`The guild slept, and you woke as ${du[n.guild.level]}.`;e.levels.push(r),ot(n,e,r,"level",{offlineToo:!0})}const t=[];Tu(n)&&t.push("swift"),wu(n)&&t.push("rope");for(const r of t)if(!n.guild.skills.includes(r)){const s=r==="swift"?"Swift Errand: runners you pay for are a little faster.":"Rope and Lantern: rescues cost less.";e.levels.push(s),ot(n,e,s,"level",{offlineToo:!0})}n.guild.skills=t;const i=wa(n.timeMs);if(i!==n.season.index&&(n.season={hired:0,raised:0,floors:0,index:i},ot(n,e,`${tu[qt(n.timeMs)].name} came in over the roofs.`,"sleep",{offlineToo:!0,moment:!0})),n.weather=gu(n,qt(n.timeMs)),!e.offline){const r=nu[n.weather];ot(n,e,`Dawn. ${r.name}. ${r.note}`,"sleep"),n.today.tavern>0&&ot(n,e,`The tavern took in ${n.today.tavern} gold.`,"street")}n.today={gold:0,tavern:0,flares:0,runs:0,day:nn(n.timeMs)},n.rev++}function I_(n,e){const t=e.replace(/\s+/g," ").replace(/[^\p{L}\p{N} '&-]/gu,"").trim().slice(0,28);return t.length<2?{ok:!1,error:"Give the inn at least two letters."}:(n.innName=t,n.onboard==="name"&&(n.onboard="meet"),ot(n,null,`You hung a new sign: ${t}.`,"street"),n.rev++,{ok:!0})}function uc(n){n.onboard==="meet"&&(n.onboard="send",n.rev++)}function dc(n,e){n.flags.bellDismissed=!0,n.flags.notifyFlares=e,xi(n),ot(n,null,e?"The lantern will remember that you want to be rung. This prototype only stores the choice.":"The lantern stays quiet. You can still read every flare on the board.","street"),n.rev++}function U_(n,e,t){if(n.onboard==="name")return{ok:!1,error:"Hang the sign first."};const i=[...new Set(e)];if(i.length<1||i.length>4)return{ok:!1,error:"A party is one to four heroes."};if(n.parties.length>=Fa(n))return{ok:!1,error:"The hall cannot field another party until the guild is raised."};const r=[];for(const c of i){const u=Yn(n,c);if(!u||u.status!=="home")return{ok:!1,error:"Someone in that party is not at home."};r.push(u)}const s=Math.min(2,mt(n,"meal")),o=Math.min(1,mt(n,"tonic"));s&&hn(n,"meal",s),o&&hn(n,"tonic",o);for(const c of r)c.status="away",c.restUntil=0;const a=!n.flags.returnedOnce&&!n.parties.some(c=>c.tutorial),l={id:mu(n,"p"),name:F_(n,r.map(c=>c.id)),heroIds:r.map(c=>c.id),bold:t&&!n.safeMode,tutorial:a,phase:"marching",floor:1,progress:0,travelled:0,supplies:{food:s,potions:o,gear:0},loot:[],gold:0,flare:null,nextFlareAt:-1,planned:null,hadFlare:!1,courier:null,mods:{power:0,loot:0,injury:0},cope:0,shield:0,why:"",notice:null,bruises:[]};return n.parties.push(l),(n.onboard==="meet"||n.onboard==="send")&&(n.onboard="flare"),ot(n,null,`${l.name} left for the Drowned Cellars: ${yr(r)}.`,"moment"),n.rev++,{ok:!0}}function N_(n){return[...n].sort().join("|")}function F_(n,e){const t=N_(e),i=n.rosterNames[t];if(i)return i;const r=new Set([...n.parties.map(o=>o.name),...Object.values(n.rosterNames)]);let s=sc(n);for(let o=0;o<8&&r.has(s);o++)s=sc(n);return n.rosterNames[t]=s,s}function k_(n,e){const t=Cu(n,e);if(!t)return{ok:!1,error:"That building is as tall as it gets."};if(t.locked)return{ok:!1,error:t.note||"That plot is locked."};if(n.gold<t.gold)return{ok:!1,error:"Not enough gold."};for(const[r,s]of Object.entries(t.materials))if(mt(n,r)<(s??0))return{ok:!1,error:"Short on materials."};Gn(n,t.gold);for(const[r,s]of Object.entries(t.materials))hn(n,r,s??0);const i=n.buildings[e];return i.upgradingTo=t.next,i.upgradeDoneAt=n.timeMs+be.upgradeMs,e==="forge"&&(n.flags.forgeStarted=!0),ot(n,null,`Scaffolding went up on the ${Mr[e].name.toLowerCase()}.`,"street"),xi(n),n.rev++,{ok:!0}}function O_(n,e){const t=cu.find(r=>r.id===e);if(!t)return{ok:!1,error:"No such recipe."};if(n.buildings.forge.level<t.forge)return{ok:!1,error:"The forge is not hot enough for that."};const i=Mu(n,t);for(const[r,s]of Object.entries(i))if(mt(n,r)<(s??0))return{ok:!1,error:"Short on materials."};for(const[r,s]of Object.entries(i))hn(n,r,s??0);return $n(n,t.item,1),n.stats.crafts+=1,n.guild.xp+=2,ot(n,null,`The forge turned out a ${je[t.item].name.toLowerCase()}.`,"street"),n.rev++,{ok:!0}}function Uu(n,e,t){const i=Na(n,e);if(!i)return{ok:!1,error:"The market will not buy that."};const r=Math.max(1,Math.floor(t));return hn(n,e,r)?(Ia(n,i*r,null,"sell"),n.rev++,{ok:!0}):{ok:!1,error:"Not enough in the stockroom."}}function B_(n,e,t){const i=xu(n,e);if(!i)return{ok:!1,error:"The market does not stock that."};const r=Math.max(1,Math.floor(t)),s=i*r;return Gn(n,s)?($n(n,e,r),n.rev++,{ok:!0}):{ok:!1,error:"Not enough gold."}}function z_(n){const e=nn(n.timeMs);if(n.marketNudgeDay===e)return{ok:!1,error:"You already had a word with the stall today."};n.marketNudgeDay=e;const t=Yt(n,.55);n.marketMod=t?oe.nudgeUp:-.1,n.marketFace=t?"pleased":"put-off";const i=Math.round(Math.abs(n.marketMod)*100);return ot(n,null,t?`You mentioned the rats. Buyers are paying ${i}% more until dawn.`:`You mentioned the rats. Buyers walked off. Prices are ${i}% lower until dawn.`,"street"),n.rev++,{ok:!0}}function H_(n,e){const t=n.parties.find(i=>i.id===e);t&&(t.notice=null,n.rev++)}function G_(n){n.pendingLevels=[],n.rev++}function V_(n,e,t){const i=Yn(n,e);if(!i||i.status!=="home")return{ok:!1,error:"They need to be home to change kit."};const r=je[t];return r.kind!=="weapon"&&r.kind!=="armour"?{ok:!1,error:"That is not something to wear."}:hn(n,t,1)?(r.kind==="weapon"?(i.weapon&&$n(n,i.weapon,1),i.weapon=t):(i.armour&&$n(n,i.armour,1),i.armour=t),n.rev++,{ok:!0}):{ok:!1,error:"It is not in the stockroom."}}function W_(n,e){const t=n.recruits.findIndex(s=>s.id===e);if(t<0)return{ok:!1,error:"That recruit has moved on."};if(n.heroes.filter(s=>s.status==="home"||s.status==="away").length>=be.heroCap)return{ok:!1,error:"The hall is full."};const i=bu(n);if(!Gn(n,i))return{ok:!1,error:`Hiring costs ${i} gold.`};const[r]=n.recruits.splice(t,1);return n.heroes.push(r),n.stats.hires+=1,n.season.hired+=1,n.guild.xp+=6,ot(n,null,`${r.name} took a stool and a key to the side door.`,"moment"),n.rev++,{ok:!0}}function X_(n,e){const t=Yn(n,e);return!t||t.status!=="home"?{ok:!1,error:"They need to be home."}:t.level<4&&t.injuries.length<2?{ok:!1,error:"Retirement waits on a few levels, or on hurts that will not heal."}:(t.status="retired",t.restUntil=0,n.legacy.plaques.push({name:t.name,note:"Hung up the lantern and took a stool by the fire."}),n.legacy.plaques.length%2===0?n.legacy.gold+=.02:n.legacy.rest+=.03,ot(n,null,`${t.name} retired into the guild hall. The street is a little steadier.`,"moment"),n.rev++,{ok:!0})}function $_(n,e,t){n.standing.unlocked&&(n.standing[e]=t,n.rev++)}function q_(n,e){n.gold=Math.max(0,n.gold+e),n.rev++}function Y_(n){n.stats.king=!0,n.stats.deepest=Math.max(n.stats.deepest,5),n.loreCrown=!0,n.stock.crown=Math.max(1,n.stock.crown),n.rev++}function K_(n){n.stock.meal+=4,n.stock.tonic+=3,n.stock.ore+=4,n.stock.leather+=3,n.rev++}function hc(n,e){return vr(n,e0(n.timeMs,e),{offline:!1})}function j_(n,e){const t=Math.max(0,e)*60*60*1e3;return vr(n,t,{offline:!0})}function Z_(n){const e=n.parties.find(t=>t.phase==="delving")??n.parties[0];return e?(e.phase!=="delving"&&(e.phase="delving",e.floor=Math.max(1,e.floor||1),e.progress=.45),e.flare=null,e.planned=null,e.nextFlareAt=-1,Du(n,e,Ua(!1,0)),n.rev++,!!e.flare):!1}function ni(n){return{level:n,upgradingTo:0,upgradeDoneAt:0}}const ii={guild:1,tavern:1,alchemist:0,forge:0,market:1,shrine:0,gate:1};function J_(n){const e=Tt.startHour/24*Tt.dayMs,t={version:1,rng:n>>>0||1,seq:0,rev:1,timeMs:e,innName:"",onboard:"name",safeMode:!0,gold:be.startGold,purse:0,stock:uu(),buildings:{guild:ni(ii.guild),tavern:ni(ii.tavern),alchemist:ni(ii.alchemist),forge:ni(ii.forge),market:ni(ii.market),shrine:ni(ii.shrine),gate:ni(ii.gate)},heroes:[],recruits:[],recruitAcc:0,foodAcc:0,parties:[],ledger:[],weather:"clear",standing:{unlocked:!1,food:!1,potion:!1,gear:!1},marketNudgeDay:-1,marketMod:0,marketFace:null,rosterNames:{},pendingLevels:[],loreCrown:!1,guild:{xp:0,level:1,skills:[]},legacy:{rest:0,gold:0,plaques:[]},stats:{goldEarned:0,floors:0,runs:0,deepest:0,king:!1,flaresAnswered:0,flaresCoped:0,extractions:0,supplyRuns:0,hires:0,crafts:0,upgrades:0},today:{gold:0,tavern:0,flares:0,runs:0,day:nn(e)},season:{hired:0,raised:0,floors:0,index:wa(e)},flags:{flareAnswered:!1,bellDismissed:!1,firstExtractionDone:!1,forgeStarted:!1,returnedOnce:!1,notifyFlares:!1}};t.stock.meal=4,t.stock.tonic=2,t.stock.ore=1,t.weather=gu(t,qt(e)),t.heroes.push(us(t,{species:"goblin",classId:"scout",starter:!0}));let i=us(t);for(let r=0;r<4&&i.species==="goblin";r++)i=us(t);return t.recruits.push(i),t}const Nu="guild-street-save-v1";function Fu(n,e){return JSON.stringify({version:1,savedAt:e,state:n})}function Q_(n,e,t){n.setItem(Nu,Fu(e,t))}function fc(n){return n<1500?{ms:0,celebrate:!1,capped:!1}:n<Tt.offlineIgnoreMs?{ms:n,celebrate:!1,capped:!1}:{ms:Math.min(n,Tt.offlineCapMs),celebrate:!0,capped:n>Tt.offlineCapMs}}function ev(n){const e=uu();for(const t of lu)e[t]=n.stock?.[t]??0;n.stock=e,n.ledger??=[];for(const t of n.ledger)t.count??=1;n.parties??=[];for(const t of n.parties)t.notice??=null,t.bruises??=[],t.flare&&!t.flare.ask&&(t.flare.ask="a barley meal");return n.rosterNames??={},n.pendingLevels??=[],n.marketMod??=0,n.marketFace==="curious"&&(n.marketFace="pleased"),n.heroes??=[],n.recruits??=[],n.legacy??={rest:0,gold:0,plaques:[]},n.flags??={flareAnswered:!1,bellDismissed:!1,firstExtractionDone:!1,forgeStarted:!1,returnedOnce:!1,notifyFlares:!1},n}function ku(n,e){try{const t=JSON.parse(n);if(!t||t.version!==1||!t.state||typeof t.state.timeMs!="number"||!Array.isArray(t.state.heroes)||!t.state.buildings)return null;const i=ev(t.state),r=typeof t.savedAt=="number"?t.savedAt:e;return{state:i,gapMs:Math.max(0,e-r)}}catch{return null}}function tv(n,e){const t=n.getItem(Nu);return t?ku(t,e):null}function A(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function Fe(n,e,t,i=!1){const r=A("button",`btn ${e}`,n);return r.type="button",r.disabled=i,r.addEventListener("click",t),r}function Ou(n){return Math.max(0,Math.floor(n)).toLocaleString("en-GB")}function pc(n){const e=tu[qt(n.timeMs)].name,t=nu[n.weather].name;return`${e} · Day ${nn(n.timeMs)+1} · ${t0(n.timeMs)} · ${t}`}function nv(n){const e=n/36e5;return e<1?`${Math.max(1,Math.round(e*60))} min`:`${Math.round(e*10)/10} h`}const mc=new Map;let sn=null,mr=null,ns=null;function iv(){if(sn&&mr&&ns)return{renderer:sn,scene:mr,camera:ns};sn=new Yc({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),sn.setPixelRatio(1),sn.setSize(320,420,!1),sn.setClearColor(0,0),sn.outputColorSpace=bt,sn.toneMapping=da,sn.toneMappingExposure=1.15,mr=new jo,ns=new Dt(30,320/420,.05,20);const n=new Zc(12965096,3811874,.7),e=new Qc(16769216,1.7);e.position.set(-2,4,3);const t=new Jo(16756832,8,8,2);return t.position.set(1.2,1.4,2),mr.add(n,e,t),{renderer:sn,scene:mr,camera:ns}}function rv(n,e){const t=`${n.species}:${n.seed%17}:${n.weapon??""}:${n.armour??""}:${n.classId}:${e?"f":"b"}`,i=mc.get(t);if(i)return i;const r=iv(),s=ra({species:n.species,seed:n.seed,weapon:n.weapon,armour:n.armour,classId:n.classId});s.setStep(.4,!1),r.scene.add(s.root),r.camera.position.set(.55,e?1.05:1.35,e?3.55:2.05),r.camera.lookAt(0,e?.72:1.15,0),r.renderer.render(r.scene,r.camera),r.scene.remove(s.root);const o=document.createElement("canvas");return o.width=320,o.height=420,o.getContext("2d")?.drawImage(r.renderer.domElement,0,0),mc.set(t,o),o}const sv={street:'<path d="M4 22h24M6 22V12h6v10M16 22V8h8v14" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 16h2M18 12h2M22 12h2" stroke="currentColor" stroke-width="2"/>',heroes:'<path d="M8 12h16v10H8zM10 12V9h4v3M18 12V8h4v4" fill="currentColor"/>',expeditions:'<path d="M16 4l2 6h6l-5 4 2 6-5-3-5 3 2-6-5-4h6z" fill="currentColor"/>',stock:'<path d="M6 12h20v12H6zM6 12l4-6h12l4 6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 18h4" stroke="currentColor" stroke-width="2"/>',ledger:'<path d="M8 6h14v20H8zM12 10h6M12 14h6M12 18h4" fill="none" stroke="currentColor" stroke-width="2"/>',sun:'<circle cx="16" cy="16" r="5" fill="currentColor"/><path d="M16 4v4M16 24v4M4 16h4M24 16h4M7 7l3 3M22 22l3 3M7 25l3-3M22 10l3-3" stroke="currentColor"/>',moon:'<path d="M18 6a10 10 0 1 0 8 14 8 8 0 0 1-8-14z" fill="currentColor"/>',rain:'<path d="M8 18h16a6 6 0 0 0-1-12 8 8 0 0 0-15 2 5 5 0 0 0 0 10z" fill="currentColor"/><path d="M12 22v4M18 22v4" stroke="currentColor"/>',snow:'<path d="M16 6v20M8 10l16 12M8 22l16-12" stroke="currentColor" fill="none"/>',cloud:'<path d="M8 20h16a6 6 0 0 0-1-12 8 8 0 0 0-15 2 5 5 0 0 0 0 10z" fill="currentColor"/>',sword:'<path d="M6 26 L14 18 L22 8 L24 6 L26 8 L16 18 L8 26z" fill="currentColor"/>',shield:'<path d="M16 4l8 3v8c0 6-4 10-8 13-4-3-8-7-8-13V7z" fill="currentColor"/>',heart:'<path d="M16 26s-8-5-8-12a5 5 0 0 1 8-3 5 5 0 0 1 8 3c0 7-8 12-8 12z" fill="currentColor"/>',boot:'<path d="M10 6h6v10h6v4H8v-4h2z" fill="currentColor"/>'};function Oi(n,e="mark"){const t=document.createElement("span");return t.className=e,t.innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true">${sv[n]??""}</svg>`,t}function ov(n,e){return Oi(n==="rain"||n==="storm"?"rain":n==="snow"?"snow":n==="fog"||n==="cloudy"?"cloud":e?"moon":"sun")}function av(n,e,t,i){n.replaceChildren();const r=l_(e);for(const s of[r.today,r.season,r.dungeon]){const o=A("button","goal");o.type="button",o.append(A("span","kicker",s.kicker),A("span","label",s.label),A("span","count",`${s.progress}/${s.target}`)),o.addEventListener("click",()=>{s.kicker==="Today"&&s.label.includes("forge")?(i("forge"),t("street")):s.kicker==="Season"?t("heroes"):t("expeditions")}),n.append(o)}}function lv(n,e){const t=n.scrollTop;n.replaceChildren(),e.error&&n.append(A("p","error",e.error));const i=Mv(e);i&&n.append(i);const r=Sv(e);r&&n.append(r);const s=yv(e);s&&n.append(s);const o=cv(e);o&&n.append(o),e.tab==="street"?uv(n,e):e.tab==="heroes"?gv(n,e):e.tab==="expeditions"?vv(n,e):e.tab==="stock"?wv(n,e):Av(n,e),n.scrollTop=t}function wr(n,e){const t=A("div","sheet-head");return t.append(ov(n.weather,vs(n.timeMs))),t.append(A("h1","",e)),t.append(A("div","gold-inline",Ou(n.gold))),t.querySelector(".gold-inline")?.setAttribute("data-gold",""),t}function cv(n){const e=n.state,t=e.heroes[0];if(!t||e.onboard==="name"||e.onboard==="done")return null;let i="",r="",s=null;if(e.onboard==="meet"?(i=`${t.name} kept the fire going. Nobody else in Kesh would take the work.`,r="Meet them",s=()=>{n.pickHero(t.id),n.go("heroes")}):e.onboard==="send"?(i=`The Drowned Cellars sit under the street. Send ${t.shortName} out. One hero is enough for a first look. A full party is two to four.`,r="Open the board",s=()=>n.go("expeditions")):e.onboard==="flare"?i=e.parties.some(a=>a.flare)?"A red flare is a choice with a cost. Answer it, or leave it. They cope, and the win is just smaller.":`${t.shortName} is on the stair. A flare will come. The street keeps working while you wait.`:e.onboard==="return"?(i=e.flags.returnedOnce?"Sell what you do not need at the market, then light the forge.":"They come home on their own. Meals and a little coin keep arriving at the tavern.",r=e.flags.returnedOnce?"See the market":"",s=e.flags.returnedOnce?()=>{n.pickBuilding("market"),n.go("street")}:null):e.onboard==="forge"&&(i="The forge is cold. The first tools want a little gold and the ore you already have.",r="Look at the forge",s=()=>{n.pickBuilding("forge"),n.go("street")}),!i)return null;const o=A("div","card");return o.append(A("p","",i)),r&&s&&o.append(Fe(r,"",()=>s?.())),o}function uv(n,e){n.append(wr(e.state,"STREET"));const t=Mr[e.building],i=A("div","card");i.append(A("h2","",e.building==="guild"&&e.state.innName?e.state.innName:t.name)),i.append(A("p","muted",t.blurb));const r=q0(e.state).filter(a=>e.building==="guild"||e.building==="tavern"?a.name==="Shared hearth":e.building==="forge"||e.building==="market"?a.name==="Trade heat":!1);for(const a of r)i.append(A("p","dim",`${a.name}. ${a.detail}`));e.building==="guild"?dv(i,e):e.building==="tavern"?hv(i,e):e.building==="forge"?fv(i,e):e.building==="market"?pv(i,e):e.building==="gate"?mv(i,e):i.append(A("p","",t.lockNote??"Locked."));const s=Cu(e.state,e.building);if(s){const a=[`${s.gold}g`];for(const[l,c]of Object.entries(s.materials))a.push(`${c} ${je[l].name}`);i.append(A("p","dim",s.locked?`${s.note} The mark says ${a.join(", ")}.`:`Raise it for ${a.join(", ")}.`)),i.append(Fe(s.locked?"Locked":s.next===1?"Build":"Upgrade","",()=>e.act(k_(e.state,e.building)),s.locked||!s.affordable))}n.append(i);const o=A("div","stack");for(const a of Aa){const l=e.state.buildings[a],c=Mr[a].name,u=l.upgradingTo?"Scaffolding":l.level?`Level ${l.level}`:"Empty plot",f=A("button","list-btn");f.type="button";const d=A("span");d.append(A("strong","",c),A("span","dim",u)),f.append(d),a===e.building&&(f.style.boxShadow="inset 0 0 0 1px #e4a54b"),f.addEventListener("click",()=>e.pickBuilding(a)),o.append(f)}n.append(o)}function dv(n,e){const t=e.state;if(n.append(A("p","",`${o_(t)}. Guild level ${t.guild.level}.`)),t.guild.skills.includes("swift")&&n.append(A("p","dim","Swift Errand: paid runners are a little faster.")),t.guild.skills.includes("rope")&&n.append(A("p","dim","Rope and Lantern: rescues cost less.")),n.append(A("p","dim",`Parties at once: ${t.parties.length}/${Fa(t)}.`)),t.standing.unlocked){n.append(A("h3","","Standing orders")),n.append(A("p","dim","Routine supply flares can leave on a cart. Extractions still come to you."));for(const i of["food","potion","gear"]){const r=A("label","check"),s=A("input");s.type="checkbox",s.checked=t.standing[i],s.addEventListener("change",()=>$_(t,i,s.checked)),r.append(s,document.createTextNode(i==="food"?"Send food by cart":i==="potion"?"Send a tonic by cart":"Send spare gear by cart")),n.append(r)}}if(t.legacy.plaques.length){n.append(A("h3","","The wall"));const i=A("ul","history");for(const r of t.legacy.plaques){const s=A("li","",`${r.name}. ${r.note}`);i.append(s)}n.append(i)}}function hv(n,e){const t=e.state,i=t.heroes.filter(r=>r.status==="home"&&r.restUntil>t.timeMs);n.append(A("p","dim",i.length?i.map(r=>`${r.shortName} is eating`).join(". ")+".":"The stools are empty.")),n.append(A("p","dim",`Larder: ${t.stock.meal} meals.`)),t.recruits.length||n.append(A("p","","No one new is waiting."));for(const r of t.recruits){const s=bu(t),o=A("div","card");o.append(Ss(r,!1,48)),o.append(A("strong","",r.name)),o.append(A("p","dim",`${Ki[r.species].name} · ${ht[r.archetype].name} · ${pi[r.classId].name}`)),o.append(A("p","muted",r.voice)),o.append(Fe(`Hire · ${s}g`,"",()=>e.act(W_(t,r.id)),t.gold<s)),n.append(o)}}function fv(n,e){const t=e.state;if(t.buildings.forge.level<1&&!t.buildings.forge.upgradingTo){n.append(A("p","","A ring of cold stone. It will make knives and leathers once it is lit."));return}t.buildings.forge.upgradingTo&&t.buildings.forge.level<1&&n.append(A("p","","Scaffolding is up. The first fire is on its way."));for(const i of cu){const r=Mu(t,i),s=Object.entries(r).map(([l,c])=>`${c} ${je[l].name}`),o=t.buildings.forge.level<i.forge,a=A("div","row");a.append(A("span","",`${je[i.item].name} · ${s.join(", ")}`)),a.append(Fe("Craft","small",()=>e.act(O_(t,i.id)),o)),n.append(a),o&&n.append(A("p","dim",`Needs forge level ${i.forge}.`))}t.stats.crafts>=5&&n.append(A("p","dim","The smith wastes less ore now."))}function pv(n,e){const t=e.state;if(n.append(A("p","dim","Prices sit where the stall left them. Nudging is optional.")),t.marketFace){const r=Math.round(Math.abs(t.marketMod)*100);n.append(A("p","face",t.marketFace==="pleased"?`The buyer looks pleased. Prices are ${r}% higher until dawn.`:`The buyer walked off. Prices are ${r}% lower until dawn.`))}n.append(Fe("Mention the rats","ghost",()=>e.act(z_(t)))),n.append(A("h3","","Sell"));const i=Object.keys(je).filter(r=>je[r].sell>0&&t.stock[r]>0);i.length||n.append(A("p","muted","Nothing spare to sell."));for(const r of i){const s=A("div","row");s.append(A("span","",`${je[r].name} × ${t.stock[r]} · ${Na(t,r)}g`)),s.append(Fe("Sell","small",()=>e.act(Uu(t,r,1)))),n.append(s)}n.append(A("h3","","Buy"));for(const r of["meal","tonic","oil"]){const s=A("div","row");s.append(A("span","",`${je[r].name} · ${xu(t,r)}g`)),s.append(Fe("Buy","small",()=>e.act(B_(t,r,1)))),n.append(s)}}function mv(n,e){n.append(A("p","",dn.blurb));for(const t of dn.floors){const i=e.state.stats.deepest>=t.n;n.append(A("p",i?"":"dim",`${t.n}. ${t.name}. ${t.note}`))}e.state.loreCrown&&n.append(A("p","quote","The rusted crown shows a street that is not on any map of Kesh.")),n.append(Fe("Expedition board","ghost",()=>e.go("expeditions")))}function gv(n,e){n.append(wr(e.state,"HEROES"));const t=e.state.heroes.find(r=>r.id===e.heroId&&r.status!=="retired");if(t){_v(n,e,t);return}const i=e.state.heroes.filter(r=>r.status!=="retired");i.length||n.append(A("p","muted","The book is empty."));for(const r of i){const s=A("button","list-btn");s.type="button",s.append(Ss(r,!1,48));const o=A("span"),a=r.status==="away"?"In the Cellars":r.status==="dead"?"Remembered":r.restUntil>e.state.timeMs?"Resting":"At home";o.append(A("strong","",r.name),A("span","dim",`${ht[r.archetype].name} · ${pi[r.classId].name} ${r.level} · ${a}`)),s.append(o),s.addEventListener("click",()=>e.pickHero(r.id)),n.append(s)}}function _v(n,e,t){const i=A("div","hero-stage");i.append(Ss(t,!0,220)),n.append(i);const r=A("div","card"),s=A("div","name-row"),o=A("div");o.append(A("h2","",t.name)),t.shortName!==t.name&&o.append(A("p","dim",`Called ${t.shortName} in the street.`)),o.append(A("div","arch",ht[t.archetype].name.toUpperCase()));const a=A("div");a.append(A("div","",`${pi[t.classId].name} · Level ${t.level}`));const l=ea(t.level),c=A("div","bar"),u=A("span");u.style.width=`${Math.min(100,t.xp/l*100)}%`,c.append(u),a.append(c),s.append(o,a),r.append(s),r.append(A("p","dim",`${Ki[t.species].name}. ${Ki[t.species].about}`)),r.append(A("p","dim",ht[t.archetype].dungeon));const f=A("div","statgrid"),d=A("div");d.append(is("sword",t.strike+(t.weapon?je[t.weapon].strike:0))),d.append(is("shield",t.guard+(t.armour?je[t.armour].guard:0))),d.append(is("heart",t.heart)),d.append(is("boot",t.grit));const m=A("div","slots");m.append(so(t.weapon?je[t.weapon].name:"No blade")),m.append(so(t.armour?je[t.armour].name:"No coat")),m.append(so(e.state.stock.tonic>0?"Bitter tonic":"No tonic")),f.append(d,m),r.append(f);const g=A("div","pills");for(const p of pi[t.classId].abilities)g.append(A("span","pill",p.toUpperCase()));for(const p of t.quirks)g.append(A("span","pill",sa[p].name.toUpperCase()));r.append(g);for(const p of t.quirks)r.append(A("p","dim",sa[p].text));for(const p of t.injuries)r.append(A("p","",`${mi[p].name}. ${mi[p].text}`));if(r.append(A("p","quote",`“${t.voice}”`)),t.history.length){const p=A("ul","history");for(const h of t.history)p.append(A("li","",h));r.append(p)}else r.append(A("p","dim","No stories yet. The Cellars will write some."));const x=Object.keys(je).filter(p=>(je[p].kind==="weapon"||je[p].kind==="armour")&&e.state.stock[p]>0);for(const p of x)r.append(Fe(`Equip ${je[p].name}`,"ghost small",()=>e.act(V_(e.state,t.id,p)),t.status!=="home"));t.status==="home"&&(t.level>=4||t.injuries.length>=2)&&r.append(Fe("Retire to the hall","ghost",()=>e.act(X_(e.state,t.id)))),t.status==="dead"&&r.append(A("p","","The lantern on the guild wall is theirs now.")),r.append(Fe("Back to the book","ghost",()=>e.pickHero(null))),n.append(r)}function is(n,e){const t=A("div","stat");return t.append(Oi(n,"mark"),A("span","",String(e))),t}function so(n){return A("div","slot",n)}function vv(n,e){n.append(wr(e.state,"EXPEDITIONS")),e.state.parties.length||n.append(A("p","muted","The board is empty. The Cellars are not."));for(const t of e.state.parties)n.append(xv(e,t));Tv(n,e)}function xv(n,e){const t=A("div","card party"),i=A("div","portraits"),r=Su(n.state,e);for(const x of r)i.append(Ss(x,!1,48));const s=A("div");s.append(A("h3","",e.name));const o=dn.floors[Math.min(dn.floors.length,Math.max(1,e.floor))-1],a=e.phase==="marching"?"On the street":e.phase==="returning"?"Coming home":`${o.name} · floor ${e.floor}`;s.append(A("p","muted",a));const l=A("div","bar"),c=A("span");c.dataset.bar=e.id;const u=e.phase==="delving"?e.progress:e.travelled;c.style.width=`${Math.max(0,Math.min(1,u))*100}%`,l.append(c),s.append(l);const f=r.length?Math.round(r.reduce((x,p)=>x+p.hp/p.heart,0)/r.length*100):0,d=e.supplies.food+e.supplies.potions,m=e.loot.reduce((x,p)=>x+p.qty,0),g=A("div","pips");return g.append(A("span","","HP "),A("b","",`${f}`),A("span",""," SUP "),A("b","",`${d}`),A("span",""," L "),A("b","",`${m}`)),s.append(g),e.flare&&s.append(A("p","dim","The choice is pinned at the top of this panel.")),e.notice&&s.append(Bu(n,e)),t.append(i,s),t}function Mv(n){const e=n.state.parties.filter(i=>i.flare||i.notice);if(!e.length)return null;const t=A("div","flare-pin");for(const i of e)i.flare?t.append(Ev(n,i)):i.notice&&t.append(Bu(n,i));return t}function Bu(n,e){const t=A("div","card result-card");return t.append(A("h3","",e.name)),t.append(A("p","",e.notice??"")),t.append(Fe("Noted","ghost small",()=>{H_(n.state,e.id),n.act()})),t}function Sv(n){if(!n.state.pendingLevels.length)return null;const e=A("div","card level-card");e.append(A("h3","","While the guild slept"));for(const t of n.state.pendingLevels)e.append(A("p","",t));return e.append(Fe("Well earned","small",()=>{G_(n.state),n.act()})),e}function yv(n){if(!d_(n.state))return null;const e=A("div","card");e.append(A("h3","","The lantern asks")),e.append(A("p","","It can remember that you want to be rung when a party sends a flare. This only stores the answer. You can keep playing either way."));const t=A("div","actions");return t.append(Fe("Ring me","small",()=>n.act(dc(n.state,!0)))),t.append(Fe("Not now","ghost small",()=>n.act(dc(n.state,!1)))),e.append(t),e}function Ev(n,e,t){const i=e.flare,r=A("div","card flare-live");if(!i)return r;const s=A("div","flare-row"),o=i.kind==="supply"?"NEEDS SUPPLIES":i.kind==="extraction"?"CORNERED":"WANTS SUPPORT";s.append(A("span","flag",o));const a=A("span","dim","");return a.dataset.live=`flare:${e.id}`,s.append(a),r.append(A("h3","",e.name),s),r.append(A("p","bark",`“${i.bark}”`)),r.append(bv(n,e)),r}function bv(n,e){const t=e.flare,i=A("div","stack");if(!t)return i;const r=n.state;if(t.kind==="supply"){const s=ka(r,t.want),o=!!s.id,a=!o&&(r.stock.meal>0||r.stock.tonic>0);i.append(A("p","dim",o?`They asked for ${s.label}. The stockroom has ${s.stock}.`:a?`They asked for ${s.label}. That is not in the stockroom. Other goods are, and they will not do for this call.`:`They asked for ${s.label}. The stockroom does not have it.`));const l=A("div","actions");l.append(Fe("Send a cart · free, slow","",()=>n.act(Mn(r,e.id,{kind:"supply",fast:!1})),!o)),l.append(Fe(`Send a runner · ${be.runnerCost}g, fast`,"",()=>n.act(Mn(r,e.id,{kind:"supply",fast:!0})),!o||r.gold<be.runnerCost)),i.append(l),i.append(A("p","dim","Leave it and the haul drops 30%. The cart can miss in bad weather. The runner usually does not."))}else if(t.kind==="extraction"){const s=Au(r,e);i.append(A("p","dim",t.shield?"This first call cannot take anyone for good. Rescue spends gold and keeps the haul. Retreat is free and loses 45%. Trusting them stays, adds 40% loot, and hurts someone.":"Rescue spends gold and keeps the haul. Retreat is free and loses 45%. Trusting them stays, adds 40% loot, and hurts someone for 2 floors."));const o=A("div","actions");o.append(Fe(`Rescue · ${s}g, safe`,"",()=>n.act(Mn(r,e.id,{kind:"rescue"})),r.gold<s)),o.append(Fe("Retreat · free, lose 45%","ghost",()=>n.act(Mn(r,e.id,{kind:"retreat"})))),o.append(Fe("Trust them · +40% loot","",()=>n.act(Mn(r,e.id,{kind:"push"})))),i.append(o)}else{const s=A("div","actions");i.append(A("p","dim","A mercenary adds power. A healer spends a tonic and mends. A scout is cheap and improves the haul. Leaving it costs 15% of the haul.")),s.append(Fe(`Mercenary · ${be.mercCost}g, +power`,"",()=>n.act(Mn(r,e.id,{kind:"merc"})),r.gold<be.mercCost)),s.append(Fe(`Healer · ${be.healerGold}g + tonic`,"",()=>n.act(Mn(r,e.id,{kind:"healer"})),r.gold<be.healerGold||r.stock.tonic<1)),s.append(Fe(`Scout · ${be.scoutCost}g, +loot`,"ghost",()=>n.act(Mn(r,e.id,{kind:"scout"})),r.gold<be.scoutCost)),i.append(s)}return i.append(Fe("Leave it","ghost",()=>n.act(Mn(r,e.id,{kind:"cope"})))),i}function Tv(n,e){const t=e.state.heroes.filter(l=>l.status==="home"),i=A("div","card");if(i.append(A("h3","","Send a party")),!t.length){i.append(A("p","muted","Everyone who can walk is already out, resting, or gone.")),n.append(i);return}const r=new Set,s=A("div");for(const l of t){const c=A("label","check"),u=A("input");u.type="checkbox",u.addEventListener("change",()=>{u.checked?r.add(l.id):r.delete(l.id)});const f=l.restUntil>e.state.timeMs?" · still eating":"";c.append(u,document.createTextNode(`${l.name} · ${ht[l.archetype].name}${f}`)),s.append(c)}i.append(s);const o=A("input");o.type="checkbox",o.disabled=e.state.safeMode;const a=A("label","check");a.append(o,document.createTextNode(e.state.safeMode?"Bold runs wait until the forge is lit.":"Bold run: while you are away, they will not turn back from a lethal floor.")),i.append(a),i.append(A("p","dim","One may go. Two to four is a proper party.")),i.append(Fe("Send them","",()=>{const l=U_(e.state,[...r],o.checked);e.act(l)},e.state.parties.length>=Fa(e.state))),n.append(i)}function wv(n,e){n.append(wr(e.state,"STOCKROOM"));const t=A("div","card");let i=!1;for(const r of Object.keys(je)){if(e.state.stock[r]<=0)continue;i=!0;const s=je[r],o=A("div","row");o.append(A("span","",`${s.name} × ${e.state.stock[r]}`)),s.sell&&o.append(Fe(`Sell ${Na(e.state,r)}g`,"small ghost",()=>e.act(Uu(e.state,r,1)))),t.append(o),t.append(A("p","dim",s.blurb))}i||t.append(A("p","muted","The shelves are bare.")),n.append(t)}function Av(n,e){n.append(wr(e.state,"LEDGER"));const t=A("div","card");t.append(A("p","dim","Guild Street. A hobby of George Lin.")),e.state.ledger.length||t.append(A("p","muted","Nothing written yet."));for(const o of e.state.ledger.slice(0,40)){const a=o.count>1?` × ${o.count}`:"";t.append(A("p","",`${o.text}${a}`))}const i=A("div","actions");i.append(Fe("Export save","ghost",()=>e.exportSave()));const r=A("input");r.type="file",r.accept="application/json",r.addEventListener("change",()=>{const o=r.files?.[0];o&&e.importSave(o)});const s=Fe("Import save","ghost",()=>r.click());i.append(s,r),r.hidden=!0,t.append(i),n.append(t)}function Ss(n,e,t){const i=rv(n,e),r=document.createElement("canvas");return r.width=i.width,r.height=i.height,r.className=e?"full":"bust",r.style.width=`${t}px`,r.style.height="auto",r.getContext("2d")?.drawImage(i,0,0),r}function Cv(n,e,t,i){n.replaceChildren();const r=[{id:"street",label:"Street",icon:"street"},{id:"heroes",label:"Heroes",icon:"heroes"},{id:"expeditions",label:"Parties",icon:"expeditions"},{id:"stock",label:"Stock",icon:"stock"},{id:"ledger",label:"Ledger",icon:"ledger"}];for(const s of r){const o=A("button",e===s.id?"tab on":"tab");if(o.type="button",o.append(Oi(s.icon,"mark"),A("span","",s.label)),s.id==="expeditions"&&i?.parties.some(a=>a.flare)){const a=A("span","tab-badge","");a.dataset.flareBadge="",o.append(a)}o.addEventListener("click",()=>t(s.id)),n.append(o)}}function gc(n){for(const i of document.querySelectorAll("[data-gold]"))i.textContent=Ou(n.gold);for(const i of n.parties){const r=document.querySelector(`[data-bar="${i.id}"]`);if(r){const o=i.phase==="delving"?i.progress:i.travelled;r.style.width=`${Math.max(0,Math.min(1,o))*100}%`}const s=document.querySelector(`[data-live="flare:${i.id}"]`);if(s&&i.flare){const o=Math.max(0,i.flare.expiresAt-n.timeMs);s.textContent=`${Math.ceil(o/1e3)}s`}}const e=document.querySelector("[data-flare-badge]"),t=n.parties.filter(i=>i.flare).sort((i,r)=>(i.flare?.expiresAt??0)-(r.flare?.expiresAt??0))[0];e&&(e.textContent=t?.flare?`${Math.max(1,Math.ceil((t.flare.expiresAt-n.timeMs)/1e3))}s`:"")}function Rv(n){const e=Date.now(),t=tv(localStorage,e),i={state:t?.state??J_(e%1e9||1),tab:"street",building:"guild",heroId:null,error:"",dev:new URLSearchParams(location.search).has("dev"),devOpen:!1,scale:1,recap:null,capped:!1,toast:"",drawn:-1};if(t){const T=fc(t.gapMs);if(T.ms>0&&i.state.onboard!=="name"){const q=vr(i.state,T.ms,{offline:!0});T.celebrate&&(i.recap=q,i.capped=T.capped)}}const r=A("div","app"),s=A("header","goals"),o=A("div","street-pane"),a=A("canvas"),l=A("div","street-hud"),c=A("button","clock");c.type="button";const u=A("div","goldpill","");u.dataset.gold="";const f=A("button","clock look-toggle");f.type="button",f.textContent="Detail";const d=A("button","clock dev-toggle");d.type="button",d.hidden=!0,l.append(c,f,d,u),o.append(a,l);const m=A("div","sheet"),g=A("div","sheet-scroll");m.append(g);const x=A("nav","tabs"),p=A("div","toast");r.append(s,o,m,x);const h=A("div"),w=A("div","dev-overlay");n.replaceChildren(r,h,w,p);const b=new T0(a,T=>{i.building=T,i.tab="street",i.error="",b.focus(T),P()});f.textContent=b.lookMode()==="full"?"Detail":"Simple",f.addEventListener("click",()=>{const T=b.lookMode()==="full"?"light":"full";b.setLook(T),f.textContent=T==="full"?"Detail":"Simple"});let S=0;c.addEventListener("click",()=>{S+=1,S>=7&&(i.dev=!i.dev,S=0,P())}),window.addEventListener("keydown",T=>{T.key==="`"&&(i.dev=!i.dev,P())});const G=()=>({state:i.state,tab:i.tab,building:i.building,heroId:i.heroId,error:i.error,dev:i.dev,scale:i.scale,go(T){i.tab=T,i.error="",T==="heroes"&&i.state.onboard==="meet"&&uc(i.state),P()},pickBuilding(T){i.building=T,i.tab="street",b.focus(T),P()},pickHero(T){i.heroId=T,T&&i.state.onboard==="meet"&&uc(i.state),P()},act(T){i.error=T&&T.ok===!1?T.error??"That did not work.":"",P(),z()},exportSave(){const T=new Blob([Fu(i.state,Date.now())],{type:"application/json"}),q=document.createElement("a");q.href=URL.createObjectURL(T),q.download="guild-street-save.json",q.click(),URL.revokeObjectURL(q.href)},importSave(T){T.text().then(q=>{const ne=ku(q,Date.now());if(!ne){i.error="That file is not a Guild Street save.",P();return}i.state=ne.state,i.heroId=null,i.recap=null,z(),P()})},devAction(T){C(T)}});function P(){const T=G();j(),av(s,i.state,T.go,T.pickBuilding),Cv(x,i.tab,T.go,i.state),lv(g,T),gc(i.state),c.textContent=pc(i.state)+(i.scale===1?"":` · ×${i.scale}`),p.textContent=i.toast,h.replaceChildren();const q=R();q&&h.append(q),w.replaceChildren(),d.hidden=!i.dev,d.textContent=i.devOpen?"Close debug":"Debug",d.onclick=()=>{i.devOpen=!i.devOpen,P()};const ne=i.recap!==null||i.state.onboard==="name";i.dev&&i.devOpen&&!ne&&w.append(M()),i.drawn=i.state.rev}function R(){return i.state.onboard==="name"?F():i.recap?y(i.recap,i.capped):null}function F(){const T=A("div","modal-root"),q=A("div","modal");q.append(A("h2","","The sign is blank")),q.append(A("p","","You have a guild hall in Kesh, a lantern, and one goblin who stayed. What do you call the inn?"));const ne=A("form"),ie=A("input");ie.name="inn",ie.maxLength=28,ie.required=!0,ie.placeholder="The Last Lantern",ie.autocomplete="off";const Ce=A("p","error",i.error);ne.append(A("label","","Inn name"),ie,Ce),ne.append(Fe("Hang the sign","",()=>{}));const He=ne.querySelector("button");return He&&(He.type="submit"),ne.addEventListener("submit",H=>{H.preventDefault();const ee=I_(i.state,ie.value);i.error=ee.ok?"":ee.error??"",ee.ok&&z(),P()}),q.append(ne),T.append(q),T}function y(T,q){const ne=A("div","modal-root"),ie=A("div","modal"),Ce=T.days===1?"1 day":`${T.days} days`;if(ie.append(A("h2","","While you were away")),ie.append(A("p","muted",`${nv(T.ms)} away, ${Ce} on the street.${q?" The books stop at eight hours.":""}`)),T.gold>0){const H=T.tavern>0?` ${T.tavern} of it from the tavern.`:"";ie.append(A("p","",`The guild took in ${T.gold} gold.${H}`))}const He=Object.entries(T.items).filter(([,H])=>(H??0)>0);if(He.length&&ie.append(A("p","",He.map(([H,ee])=>`${ee} ${je[H].name}`).join(", ")+".")),T.levels.length){const H=A("div","card level-card");H.append(A("h3","","Levels"));for(const ee of T.levels)H.append(A("p","",ee));ie.append(H)}for(const H of T.homes)ie.append(A("p","",H));for(const H of T.coped)ie.append(A("p","",H));T.copedExtra&&ie.append(A("p","dim",`And ${T.copedExtra} more flares they handled.`));for(const H of T.injuries)ie.append(A("p","",H));for(const H of T.deaths)ie.append(A("p","",H));for(const H of T.moments)ie.append(A("p","",H));return!T.gold&&!T.levels.length&&!T.homes.length&&!T.coped.length&&!T.deaths.length&&ie.append(A("p","","The lantern stayed lit. Nothing urgent reached the book.")),ie.append(Fe("Back to the street","",()=>{i.recap=null,P()})),ne.append(ie),ne}function M(){const T=A("div","dev");T.append(A("strong","","Debug"));const q=A("div","actions");for(const ie of[1,10,60])q.append(Fe(`×${ie}`,i.scale===ie?"":"ghost small",()=>{i.scale=ie,P()}));T.append(q),T.append(Fe("Skip to night","ghost small",()=>C("night"))),T.append(Fe("End the day","ghost small",()=>C("dawn"))),T.append(Fe("Rain","ghost small",()=>C("rain"))),T.append(Fe("Snow","ghost small",()=>C("snow"))),T.append(Fe("Clear sky","ghost small",()=>C("clear"))),T.append(Fe("Trigger a flare","ghost small",()=>C("flare")));const ne=A("div","actions");for(const ie of[1,4,8])ne.append(Fe(`${ie}h away`,"ghost small",()=>C(`away-${ie}`)));return T.append(ne),T.append(Fe("Add 40 gold","ghost small",()=>C("gold"))),T.append(Fe("Fill the larder","ghost small",()=>C("stock"))),T.append(Fe("Place the crown","ghost small",()=>C("crown"))),T}function C(T){if(T==="night")W(hc(i.state,20));else if(T==="dawn")W(hc(i.state,5));else if(T==="rain"||T==="snow"||T==="clear")i.state.weather=T;else if(T==="flare")Z_(i.state)||(i.error="No party is out.");else if(T.startsWith("away-")){const q=Number(T.slice(5)),ne=j_(i.state,q);i.recap=ne,i.capped=q>=8}else T==="gold"?q_(i.state,40):T==="stock"?K_(i.state):T==="crown"&&Y_(i.state);z(),P()}function W(T){i.toast=T.levels[0]||T.homes[0]||T.deaths[0]||"",i.toast&&window.setTimeout(()=>{i.toast="",p.textContent=""},4200)}function z(){Q_(localStorage,i.state,Date.now())}function j(){const T=window.innerWidth,q=window.innerHeight,ne=T>=700&&T/q>=.78,ie=ne&&T/q<1.45&&Math.min(T,q)>=640;r.classList.toggle("wide",ne),r.classList.toggle("fold",ie&&ne),b.resize()}let Z=performance.now(),X=0;function J(T){const q=Math.min(250,T-Z);if(Z=T,!document.hidden&&i.state.onboard!=="name"){const ie=i.state.parties.some(He=>He.flare)?Math.min(i.scale,3):i.scale,Ce=vr(i.state,q*ie,{offline:!1});(Ce.levels.length||Ce.homes.length||Ce.deaths.length)&&W(Ce),i.state.rev!==i.drawn&&P()}b.frame(i.state,T),gc(i.state),c.textContent=pc(i.state)+(i.scale===1?"":` · ×${i.scale}`),requestAnimationFrame(J)}document.addEventListener("visibilitychange",()=>{if(document.hidden){X=Date.now(),z();return}const T=X?Date.now()-X:0;if(X=0,Z=performance.now(),i.state.onboard!=="name"&&T>0){const q=fc(T);if(q.ms>0){const ne=vr(i.state,q.ms,{offline:!0});q.celebrate&&(i.recap=ne,i.capped=q.capped,P())}}z()}),window.addEventListener("resize",()=>{j()}),window.setInterval(z,5e3),P(),requestAnimationFrame(J)}const _c=document.querySelector("#app");_c&&Rv(_c);
