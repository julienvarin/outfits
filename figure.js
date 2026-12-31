"use strict";
var Figure=(()=>{var eo=Object.defineProperty;var pu=Object.getOwnPropertyDescriptor;var mu=Object.getOwnPropertyNames;var gu=Object.prototype.hasOwnProperty;var kc=(i,t)=>{for(var e in t)eo(i,e,{get:t[e],enumerable:!0})},xu=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of mu(t))!gu.call(i,s)&&s!==e&&eo(i,s,{get:()=>t[s],enumerable:!(n=pu(t,s))||n.enumerable});return i};var vu=i=>xu(eo({},"__esModule",{value:!0}),i);var Ex={};kc(Ex,{FORMS:()=>Os,LOOKS:()=>Pc,PIECES:()=>Kr,create:()=>Sx,look:()=>eu,personOf:()=>hu,picture:()=>Mx});var yu=0,Hc=1,Au=2;var Zl=1,ac=2,Tn=3,Zn=0,Re=1,Cn=2,Yn=0,Oi=1,Vc=2,Gc=3,Wc=4,Mu=5,oi=100,bu=101,Su=102,Eu=103,wu=104,Tu=200,_u=201,Cu=202,Ru=203,Bo=204,zo=205,Iu=206,Pu=207,Lu=208,Du=209,Uu=210,Nu=211,Fu=212,Ou=213,Bu=214,ko=0,Ho=1,Vo=2,Hi=3,Go=4,Wo=5,Yo=6,Xo=7,Ql=0,zu=1,ku=2,Xn=0,Hu=1,Vu=2,Gu=3,Wu=4,Yu=5,Xu=6,cc=7;var Jl=300,Vi=301,Gi=302,qo=303,Zo=304,Vr=306,Qo=1e3,li=1001,Jo=1002,rn=1003,qu=1004;var Vs=1005;var un=1006,no=1007;var hi=1008;var Ln=1009,Kl=1010,jl=1011,ys=1012,lc=1013,ui=1014,Rn=1015,Ls=1016,hc=1017,uc=1018,Wi=1020,$l=35902,th=1021,eh=1022,sn=1023,nh=1024,ih=1025,Bi=1026,Yi=1027,sh=1028,fc=1029,rh=1030,dc=1031;var pc=1033,dr=33776,pr=33777,mr=33778,gr=33779,Ko=35840,jo=35841,$o=35842,ta=35843,ea=36196,na=37492,ia=37496,sa=37808,ra=37809,oa=37810,aa=37811,ca=37812,la=37813,ha=37814,ua=37815,fa=37816,da=37817,pa=37818,ma=37819,ga=37820,xa=37821,xr=36492,va=36494,ya=36495,oh=36283,Aa=36284,Ma=36285,ba=36286;var vr=2300,Sa=2301,io=2302,Yc=2400,Xc=2401,qc=2402;var Zu=3200,Qu=3201;var ah=0,Ju=1,Wn="",ye="srgb",ji="srgb-linear",Gr="linear",oe="srgb";var Mi=7680;var Zc=519,Ku=512,ju=513,$u=514,ch=515,tf=516,ef=517,nf=518,sf=519,Qc=35044;var Jc="300 es",In=2e3,yr=2001,Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var so=Math.PI/180,Ea=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function rf(i,t){return(i%t+t)%t}function ro(i,t,e){return(1-e)*i+e*t}function cs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],A=s[4],y=s[7],R=s[2],T=s[5],C=s[8];return r[0]=o*v+a*_+c*R,r[3]=o*m+a*A+c*T,r[6]=o*p+a*y+c*C,r[1]=l*v+h*_+f*R,r[4]=l*m+h*A+f*T,r[7]=l*p+h*y+f*C,r[2]=u*v+d*_+g*R,r[5]=u*m+d*A+g*T,r[8]=u*p+d*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oo.makeScale(t,e)),this}rotate(t){return this.premultiply(oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oo=new Gt;function lh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=Ar("canvas");return i.style.display="block",i}var Kc={};function ps(i){i in Kc||(Kc[i]=!0,console.warn(i))}function af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function cf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var $t={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Gr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jc=[.64,.33,.3,.6,.15,.06],$c=[.2126,.7152,.0722],tl=[.3127,.329],el=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nl=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[ji]:{primaries:jc,whitePoint:tl,transfer:Gr,toXYZ:el,fromXYZ:nl,luminanceCoefficients:$c,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:jc,whitePoint:tl,transfer:oe,toXYZ:el,fromXYZ:nl,luminanceCoefficients:$c,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}});var bi,wa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=Ar("canvas")),bi.width=t.width,bi.height=t.height;let n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hf=0,Mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ao(s[o].image)):r.push(ao(s[o]))}else r=ao(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uf=0,Ye=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=un,o=hi,a=sn,c=Ln,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=$i(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qo:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qo:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Jl;Ye.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,y=(d+1)/2,R=(p+1)/2,T=(h+u)/4,C=(f+v)/4,L=(g+m)/4;return A>y&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=C/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=L/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==u||l!==d||h!==g){let m=1-a,p=c*u+l*d+h*g+f*v,_=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){let R=Math.sqrt(A),T=Math.atan2(R,p*_);m=Math.sin(m*T)/R,a=Math.sin(a*T)/R}let y=a*_;if(c=c*m+u*y,l=l*m+d*y,h=h*m+g*y,f=f*m+v*y,m===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=R,l*=R,h*=R,f*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(il.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},co=new P,il=new Jn,Un=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Ws.subVectors(this.max,ls),Si.subVectors(t.a,ls),Ei.subVectors(t.b,ls),wi.subVectors(t.c,ls),Bn.subVectors(Ei,Si),zn.subVectors(wi,Ei),$n.subVectors(Si,wi);let e=[0,-Bn.z,Bn.y,0,-zn.z,zn.y,0,-$n.z,$n.y,Bn.z,0,-Bn.x,zn.z,0,-zn.x,$n.z,0,-$n.x,-Bn.y,Bn.x,0,-zn.y,zn.x,0,-$n.y,$n.x,0];return!lo(e,Si,Ei,wi,Ws)||(e=[1,0,0,0,1,0,0,0,1],!lo(e,Si,Ei,wi,Ws))?!1:(Ys.crossVectors(Bn,zn),e=[Ys.x,Ys.y,Ys.z],lo(e,Si,Ei,wi,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mn=[new P,new P,new P,new P,new P,new P,new P,new P],tn=new P,Gs=new Un,Si=new P,Ei=new P,wi=new P,Bn=new P,zn=new P,$n=new P,ls=new P,Ws=new P,Ys=new P,ti=new P;function lo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ti.fromArray(i,r);let a=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),c=t.dot(ti),l=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ff=new Un,hs=new P,ho=new P,As=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);let e=hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(ho)),this.expandByPoint(hs.copy(t.center).sub(ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bn=new P,uo=new P,Xs=new P,kn=new P,fo=new P,qs=new P,po=new P,Ca=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uo.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(uo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xs),a=kn.dot(this.direction),c=-kn.dot(Xs),l=kn.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uo).addScaledVector(Xs,u),d}intersectSphere(t,e){bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){fo.subVectors(e,t),qs.subVectors(n,t),po.crossVectors(fo,qs);let o=this.direction.dot(po),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kn.subVectors(this.origin,t);let c=a*this.direction.dot(qs.crossVectors(kn,qs));if(c<0)return null;let l=a*this.direction.dot(fo.cross(kn));if(l<0||c+l>o)return null;let h=-a*kn.dot(po);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),o=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,v=l*f;e[0]=u+v*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,v=l*f;e[0]=u-v*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,v=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(df,t,pf)}lookAt(t,e,n){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Hn.crossVectors(n,Ge),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Hn.crossVectors(n,Ge)),Hn.normalize(),Zs.crossVectors(Ge,Hn),s[0]=Hn.x,s[4]=Zs.x,s[8]=Ge.x,s[1]=Hn.y,s[5]=Zs.y,s[9]=Ge.y,s[2]=Hn.z,s[6]=Zs.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],A=n[7],y=n[11],R=n[15],T=s[0],C=s[4],L=s[8],w=s[12],M=s[1],I=s[5],W=s[9],O=s[13],X=s[2],J=s[6],z=s[10],it=s[14],V=s[3],lt=s[7],pt=s[11],At=s[15];return r[0]=o*T+a*M+c*X+l*V,r[4]=o*C+a*I+c*J+l*lt,r[8]=o*L+a*W+c*z+l*pt,r[12]=o*w+a*O+c*it+l*At,r[1]=h*T+f*M+u*X+d*V,r[5]=h*C+f*I+u*J+d*lt,r[9]=h*L+f*W+u*z+d*pt,r[13]=h*w+f*O+u*it+d*At,r[2]=g*T+v*M+m*X+p*V,r[6]=g*C+v*I+m*J+p*lt,r[10]=g*L+v*W+m*z+p*pt,r[14]=g*w+v*O+m*it+p*At,r[3]=_*T+A*M+y*X+R*V,r[7]=_*C+A*I+y*J+R*lt,r[11]=_*L+A*W+y*z+R*pt,r[15]=_*w+A*O+y*it+R*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+v*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=f*m*l-v*u*l+v*c*d-a*m*d-f*c*p+a*u*p,A=g*u*l-h*m*l-g*c*d+o*m*d+h*c*p-o*u*p,y=h*v*l-g*f*l+g*a*d-o*v*d-h*a*p+o*f*p,R=g*f*c-h*v*c-g*a*u+o*v*u+h*a*m-o*f*m,T=e*_+n*A+s*y+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=_*C,t[1]=(v*u*r-f*m*r-v*s*d+n*m*d+f*s*p-n*u*p)*C,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*C,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*C,t[4]=A*C,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*C,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*C,t[8]=y*C,t[9]=(g*f*r-h*v*r-g*n*d+e*v*d+h*n*p-e*f*p)*C,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*C,t[12]=R*C,t[13]=(h*v*s-g*f*s+g*n*u-e*v*u-h*n*m+e*f*m)*C,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*C,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,v=o*h,m=o*f,p=a*f,_=c*l,A=c*h,y=c*f,R=n.x,T=n.y,C=n.z;return s[0]=(1-(v+p))*R,s[1]=(d+y)*R,s[2]=(g-A)*R,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(u+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+A)*C,s[9]=(m-_)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ti.set(s[0],s[1],s[2]).length(),o=Ti.set(s[4],s[5],s[6]).length(),a=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],en.copy(this);let l=1/r,h=1/o,f=1/a;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=f,en.elements[9]*=f,en.elements[10]*=f,e.setFromRotationMatrix(en),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=In){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(a===In)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===yr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h,g,v;if(a===In)g=(o+r)*f,v=-2*f;else if(a===yr)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ti=new P,en=new ge,df=new P(0,0,0),pf=new P(1,1,1),Hn=new P,Zs=new P,Ge=new P,sl=new ge,rl=new Jn,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rl.setFromEuler(this),this.setFromQuaternion(rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mf=0,ol=new P,_i=new Jn,Sn=new ge,Qs=new P,us=new P,gf=new P,xf=new Jn,al=new P(1,0,0),cl=new P(0,1,0),ll=new P(0,0,1),hl={type:"added"},vf={type:"removed"},Ci={type:"childadded",child:null},mo={type:"childremoved",child:null},De=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new fn,n=new Jn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Gt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(al,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(ll,t)}translateOnAxis(t,e){return ol.copy(t).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(al,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(us,Qs,this.up):Sn.lookAt(Qs,us,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),_i.setFromRotationMatrix(Sn),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hl),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),mo.child=t,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hl),Ci.child=t,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};De.DEFAULT_UP=new P(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=new P,En=new P,go=new P,wn=new P,Ri=new P,Ii=new P,ul=new P,xo=new P,vo=new P,yo=new P,Ao=new ae,Mo=new ae,bo=new ae,ai=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),En.subVectors(n,e),go.subVectors(t,e);let o=nn.dot(nn),a=nn.dot(En),c=nn.dot(go),l=En.dot(En),h=En.dot(go),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wn.x),c.addScaledVector(o,wn.y),c.addScaledVector(a,wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ao.setScalar(0),Mo.setScalar(0),bo.setScalar(0),Ao.fromBufferAttribute(t,e),Mo.fromBufferAttribute(t,n),bo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ao,r.x),o.addScaledVector(Mo,r.y),o.addScaledVector(bo,r.z),o}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),En.subVectors(t,e),nn.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),nn.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ri.subVectors(s,n),Ii.subVectors(r,n),xo.subVectors(t,n);let c=Ri.dot(xo),l=Ii.dot(xo);if(c<=0&&l<=0)return e.copy(n);vo.subVectors(t,s);let h=Ri.dot(vo),f=Ii.dot(vo);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ri,o);yo.subVectors(t,r);let d=Ri.dot(yo),g=Ii.dot(yo);if(g>=0&&d<=g)return e.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ii,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return ul.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(ul,a);let p=1/(m+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(Ri,o).addScaledVector(Ii,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function So(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=rf(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=So(o,r,t+1/3),this.g=So(o,r,t),this.b=So(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return $t.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Se(Ce.r*255,0,255))*65536+Math.round(Se(Ce.g*255,0,255))*256+Math.round(Se(Ce.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ce.copy(this),e);let n=Ce.r,s=Ce.g,r=Ce.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=ye){$t.fromWorkingColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,s=Ce.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Js);let n=ro(Vn.h,Js.h,e),s=ro(Vn.s,Js.s,e),r=ro(Vn.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new Ft;Ft.NAMES=hh;var yf=0,fi=class extends Qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=$i(),this.name="",this.blending=Oi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zo,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bo&&(n.blendSrc=this.blendSrc),this.blendDst!==zo&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},dn=class extends fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new P,Ks=new ft,ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qc&&(t.usage=this.usage),t}};var Er=class extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wr=class extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Af=0,Ze=new ge,Eo=new De,Pi=new P,We=new Un,fs=new Un,be=new P,Ue=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lh(t)?wr:Er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];We.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,We.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,We.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(We.min),this.boundingBox.expandByPoint(We.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(We.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(We.min,fs.min),We.expandByPoint(be),be.addVectors(We.max,fs.max),We.expandByPoint(be)):(We.expandByPoint(fs.min),We.expandByPoint(fs.max))}We.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)be.fromBufferAttribute(a,l),c&&(Pi.fromBufferAttribute(t,l),be.add(Pi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new P,c[L]=new P;let l=new P,h=new P,f=new P,u=new ft,d=new ft,g=new ft,v=new P,m=new P;function p(L,w,M){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(I),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[L].add(v),a[w].add(v),a[M].add(v),c[L].add(m),c[w].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,w=_.length;L<w;++L){let M=_[L],I=M.start,W=M.count;for(let O=I,X=I+W;O<X;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let A=new P,y=new P,R=new P,T=new P;function C(L){R.fromBufferAttribute(s,L),T.copy(R);let w=a[L];A.copy(w),A.sub(R.multiplyScalar(R.dot(w))).normalize(),y.crossVectors(T,w);let I=y.dot(c[L])<0?-1:1;o.setXYZW(L,A.x,A.y,A.z,I)}for(let L=0,w=_.length;L<w;++L){let M=_[L],I=M.start,W=M.count;for(let O=I,X=I+W;O<X;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,f=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new ke(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fl=new ge,ei=new Ca,js=new As,dl=new P,$s=new P,tr=new P,er=new P,wo=new P,nr=new P,pl=new P,ir=new P,Ot=class extends De{constructor(t=new Ue,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){nr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(wo.fromBufferAttribute(f,t),o?nr.addScaledVector(wo,h):nr.addScaledVector(wo.sub(e),h))}e.add(nr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(js.containsPoint(ei.origin)===!1&&(ei.intersectSphere(js,dl)===null||ei.origin.distanceToSquared(dl)>(t.far-t.near)**2))&&(fl.copy(r).invert(),ei.copy(t.ray).applyMatrix4(fl),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),A=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,R=A;y<R;y+=3){let T=a.getX(y),C=a.getX(y+1),L=a.getX(y+2);s=sr(this,p,t,n,l,h,f,T,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=a.getX(m),A=a.getX(m+1),y=a.getX(m+2);s=sr(this,o,t,n,l,h,f,_,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),A=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,R=A;y<R;y+=3){let T=y,C=y+1,L=y+2;s=sr(this,p,t,n,l,h,f,T,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let _=m,A=m+1,y=m+2;s=sr(this,o,t,n,l,h,f,_,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Mf(i,t,e,n,s,r,o,a){let c;if(t.side===Re?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Zn,a),c===null)return null;ir.copy(a),ir.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ir);return l<e.near||l>e.far?null:{distance:l,point:ir.clone(),object:i}}function sr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,$s),i.getVertexPosition(c,tr),i.getVertexPosition(l,er);let h=Mf(i,t,e,n,$s,tr,er,pl);if(h){let f=new P;ai.getBarycoord(pl,$s,tr,er,f),s&&(h.uv=ai.getInterpolatedAttribute(s,a,c,l,f,new ft)),r&&(h.uv1=ai.getInterpolatedAttribute(r,a,c,l,f,new ft)),o&&(h.normal=ai.getInterpolatedAttribute(o,a,c,l,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new P,materialIndex:0};ai.getNormal($s,tr,er,u.normal),h.face=u,h.barycoord=f}return h}var di=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(f,2));function g(v,m,p,_,A,y,R,T,C,L,w){let M=y/C,I=R/L,W=y/2,O=R/2,X=T/2,J=C+1,z=L+1,it=0,V=0,lt=new P;for(let pt=0;pt<z;pt++){let At=pt*I-O;for(let Ct=0;Ct<J;Ct++){let kt=Ct*M-W;lt[v]=kt*_,lt[m]=At*A,lt[p]=X,l.push(lt.x,lt.y,lt.z),lt[v]=0,lt[m]=0,lt[p]=T>0?1:-1,h.push(lt.x,lt.y,lt.z),f.push(Ct/C),f.push(1-pt/L),it+=1}}for(let pt=0;pt<L;pt++)for(let At=0;At<C;At++){let Ct=u+At+J*pt,kt=u+At+J*(pt+1),Q=u+(At+1)+J*(pt+1),st=u+(At+1)+J*pt;c.push(Ct,kt,st),c.push(kt,Q,st),V+=6}a.addGroup(d,V,w),d+=V,u+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=Xi(i[e]);for(let s in n)t[s]=n[s]}return t}function bf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Sf={clone:Xi,merge:Le},Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=bf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Tr=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new P,ml=new ft,gl=new ft,Ee=class extends Tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,ml,gl),e.subVectors(gl,ml)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Li=-90,Di=1,Ra=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ee(Li,Di,t,e);s.layers=this.layers,this.add(s);let r=new Ee(Li,Di,t,e);r.layers=this.layers,this.add(r);let o=new Ee(Li,Di,t,e);o.layers=this.layers,this.add(o);let a=new Ee(Li,Di,t,e);a.layers=this.layers,this.add(a);let c=new Ee(Li,Di,t,e);c.layers=this.layers,this.add(c);let l=new Ee(Li,Di,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_r=class extends Ye{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Vi,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ia=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:Yn});r.uniforms.tEquirect.value=e;let o=new Ot(s,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=un),new Ra(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},To=new P,Tf=new P,_f=new Gt,_n=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=To.subVectors(n,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(To),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_f.getNormalMatrix(t),s=this.coplanarPoint(To).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ni=new As,rr=new P,Ms=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],A=s[14],y=s[15];if(n[0].setComponents(c-r,u-l,m-d,y-p).normalize(),n[1].setComponents(c+r,u+l,m+d,y+p).normalize(),n[2].setComponents(c+o,u+h,m+g,y+_).normalize(),n[3].setComponents(c-o,u-h,m-g,y-_).normalize(),n[4].setComponents(c-a,u-f,m-v,y-A).normalize(),e===In)n[5].setComponents(c+a,u+f,m+v,y+A).normalize();else if(e===yr)n[5].setComponents(a,f,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(rr.x=s.normal.x>0?t.max.x:t.min.x,rr.y=s.normal.y>0?t.max.y:t.min.y,rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cf(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var qi=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*u-o;for(let A=0;A<l;A++){let y=A*f-r;g.push(y,-_,0),v.push(0,0,1),m.push(A/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let A=_+l*p,y=_+l*(p+1),R=_+1+l*(p+1),T=_+1+l*p;d.push(A,y,T),d.push(y,R,T)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nf=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jf=`#define PI 3.141592653589793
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
} // validated`,$f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,td=`vec3 transformedNormal = objectNormal;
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
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ad=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gd=`#ifdef USE_GRADIENTMAP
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
}`,xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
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
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Td=`PhysicalMaterial material;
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
#endif`,_d=`struct PhysicalMaterial {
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
}`,Cd=`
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Id=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ud=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bd=`#if defined( USE_POINTS_UV )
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
#endif`,zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`#ifdef USE_MORPHTARGETS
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
#endif`,Yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kd=`#ifdef USE_NORMALMAP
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
#endif`,jd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`#include <common>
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
}`,Np=`#if DEPTH_PACKING == 3200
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
}`,Fp=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,Xp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,Qp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,Kp=`#define PHONG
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
}`,jp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,tm=`#define TOON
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
}`,em=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Rf,alphahash_pars_fragment:If,alphamap_fragment:Pf,alphamap_pars_fragment:Lf,alphatest_fragment:Df,alphatest_pars_fragment:Uf,aomap_fragment:Nf,aomap_pars_fragment:Ff,batching_pars_vertex:Of,batching_vertex:Bf,begin_vertex:zf,beginnormal_vertex:kf,bsdfs:Hf,iridescence_fragment:Vf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Zf,color_pars_fragment:Qf,color_pars_vertex:Jf,color_vertex:Kf,common:jf,cube_uv_reflection_fragment:$f,defaultnormal_vertex:td,displacementmap_pars_vertex:ed,displacementmap_vertex:nd,emissivemap_fragment:id,emissivemap_pars_fragment:sd,colorspace_fragment:rd,colorspace_pars_fragment:od,envmap_fragment:ad,envmap_common_pars_fragment:cd,envmap_pars_fragment:ld,envmap_pars_vertex:hd,envmap_physical_pars_fragment:Md,envmap_vertex:ud,fog_vertex:fd,fog_pars_vertex:dd,fog_fragment:pd,fog_pars_fragment:md,gradientmap_pars_fragment:gd,lightmap_pars_fragment:xd,lights_lambert_fragment:vd,lights_lambert_pars_fragment:yd,lights_pars_begin:Ad,lights_toon_fragment:bd,lights_toon_pars_fragment:Sd,lights_phong_fragment:Ed,lights_phong_pars_fragment:wd,lights_physical_fragment:Td,lights_physical_pars_fragment:_d,lights_fragment_begin:Cd,lights_fragment_maps:Rd,lights_fragment_end:Id,logdepthbuf_fragment:Pd,logdepthbuf_pars_fragment:Ld,logdepthbuf_pars_vertex:Dd,logdepthbuf_vertex:Ud,map_fragment:Nd,map_pars_fragment:Fd,map_particle_fragment:Od,map_particle_pars_fragment:Bd,metalnessmap_fragment:zd,metalnessmap_pars_fragment:kd,morphinstance_vertex:Hd,morphcolor_vertex:Vd,morphnormal_vertex:Gd,morphtarget_pars_vertex:Wd,morphtarget_vertex:Yd,normal_fragment_begin:Xd,normal_fragment_maps:qd,normal_pars_fragment:Zd,normal_pars_vertex:Qd,normal_vertex:Jd,normalmap_pars_fragment:Kd,clearcoat_normal_fragment_begin:jd,clearcoat_normal_fragment_maps:$d,clearcoat_pars_fragment:tp,iridescence_pars_fragment:ep,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:op,dithering_pars_fragment:ap,roughnessmap_fragment:cp,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:up,shadowmap_vertex:fp,shadowmask_pars_fragment:dp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:xp,specularmap_fragment:vp,specularmap_pars_fragment:yp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Mp,transmission_fragment:bp,transmission_pars_fragment:Sp,uv_pars_fragment:Ep,uv_pars_vertex:wp,uv_vertex:Tp,worldpos_vertex:_p,background_vert:Cp,background_frag:Rp,backgroundCube_vert:Ip,backgroundCube_frag:Pp,cube_vert:Lp,cube_frag:Dp,depth_vert:Up,depth_frag:Np,distanceRGBA_vert:Fp,distanceRGBA_frag:Op,equirect_vert:Bp,equirect_frag:zp,linedashed_vert:kp,linedashed_frag:Hp,meshbasic_vert:Vp,meshbasic_frag:Gp,meshlambert_vert:Wp,meshlambert_frag:Yp,meshmatcap_vert:Xp,meshmatcap_frag:qp,meshnormal_vert:Zp,meshnormal_frag:Qp,meshphong_vert:Jp,meshphong_frag:Kp,meshphysical_vert:jp,meshphysical_frag:$p,meshtoon_vert:tm,meshtoon_frag:em,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:om,sprite_frag:am},mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},hn={basic:{uniforms:Le([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Le([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Le([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Le([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Le([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Le([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Le([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Le([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Le([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Le([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Le([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Le([mt.common,mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Le([mt.lights,mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};hn.physical={uniforms:Le([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var or={r:0,b:0,g:0},ii=new fn,cm=new ge;function lm(i,t,e,n,s,r,o){let a=new Ft(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(_){let A=_.isScene===!0?_.background:null;return A&&A.isTexture&&(A=(_.backgroundBlurriness>0?e:t).get(A)),A}function v(_){let A=!1,y=g(_);y===null?p(a,c):y&&y.isColor&&(p(y,1),A=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,A){let y=g(A);y&&(y.isCubeTexture||y.mapping===Vr)?(h===void 0&&(h=new Ot(new di(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Xi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ii.copy(A.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(ii)),h.material.toneMapped=$t.getTransfer(y.colorSpace)!==oe,(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ot(new qi(2,2),new pn({name:"BackgroundMaterial",uniforms:Xi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=$t.getTransfer(y.colorSpace)!==oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,A){_.getRGB(or,uh(i)),n.buffers.color.setClear(or.r,or.g,or.b,A,o)}return{getClearColor:function(){return a},setClearColor:function(_,A=1){a.set(_),c=A,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:m}}function hm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,I,W,O,X){let J=!1,z=f(O,W,I);r!==z&&(r=z,l(r.object)),J=d(M,O,W,X),J&&g(M,O,W,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(M,I,W,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,I,W){let O=W.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let J=X[I.id];J===void 0&&(J={},X[I.id]=J);let z=J[O];return z===void 0&&(z=u(c()),J[O]=z),z}function u(M){let I=[],W=[],O=[];for(let X=0;X<e;X++)I[X]=0,W[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:O,object:M,attributes:{},index:null}}function d(M,I,W,O){let X=r.attributes,J=I.attributes,z=0,it=W.getAttributes();for(let V in it)if(it[V].location>=0){let pt=X[V],At=J[V];if(At===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(At=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(At=M.instanceColor)),pt===void 0||pt.attribute!==At||At&&pt.data!==At.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(M,I,W,O){let X={},J=I.attributes,z=0,it=W.getAttributes();for(let V in it)if(it[V].location>=0){let pt=J[V];pt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor));let At={};At.attribute=pt,pt&&pt.data&&(At.data=pt.data),X[V]=At,z++}r.attributes=X,r.attributesNum=z,r.index=O}function v(){let M=r.newAttributes;for(let I=0,W=M.length;I<W;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){let W=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;W[M]=1,O[M]===0&&(i.enableVertexAttribArray(M),O[M]=1),X[M]!==I&&(i.vertexAttribDivisor(M,I),X[M]=I)}function _(){let M=r.newAttributes,I=r.enabledAttributes;for(let W=0,O=I.length;W<O;W++)I[W]!==M[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function A(M,I,W,O,X,J,z){z===!0?i.vertexAttribIPointer(M,I,W,X,J):i.vertexAttribPointer(M,I,W,O,X,J)}function y(M,I,W,O){v();let X=O.attributes,J=W.getAttributes(),z=I.defaultAttributeValues;for(let it in J){let V=J[it];if(V.location>=0){let lt=X[it];if(lt===void 0&&(it==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),it==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){let pt=lt.normalized,At=lt.itemSize,Ct=t.get(lt);if(Ct===void 0)continue;let kt=Ct.buffer,Q=Ct.type,st=Ct.bytesPerElement,xt=Q===i.INT||Q===i.UNSIGNED_INT||lt.gpuType===lc;if(lt.isInterleavedBufferAttribute){let ht=lt.data,Rt=ht.stride,Dt=lt.offset;if(ht.isInstancedInterleavedBuffer){for(let Lt=0;Lt<V.locationSize;Lt++)p(V.location+Lt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)m(V.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let Lt=0;Lt<V.locationSize;Lt++)A(V.location+Lt,At/V.locationSize,Q,pt,Rt*st,(Dt+At/V.locationSize*Lt)*st,xt)}else{if(lt.isInstancedBufferAttribute){for(let ht=0;ht<V.locationSize;ht++)p(V.location+ht,lt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ht=0;ht<V.locationSize;ht++)m(V.location+ht);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let ht=0;ht<V.locationSize;ht++)A(V.location+ht,At/V.locationSize,Q,pt,At*st,At/V.locationSize*ht*st,xt)}}else if(z!==void 0){let pt=z[it];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(V.location,pt);break;case 3:i.vertexAttrib3fv(V.location,pt);break;case 4:i.vertexAttrib4fv(V.location,pt);break;default:i.vertexAttrib1fv(V.location,pt)}}}}_()}function R(){L();for(let M in n){let I=n[M];for(let W in I){let O=I[W];for(let X in O)h(O[X].object),delete O[X];delete I[W]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let W in I){let O=I[W];for(let X in O)h(O[X].object),delete O[X];delete I[W]}delete n[M.id]}function C(M){for(let I in n){let W=n[I];if(W[M.id]===void 0)continue;let O=W[M.id];for(let X in O)h(O[X].object),delete O[X];delete W[M.id]}}function L(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function um(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==sn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function dm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _n,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:n,A=_*4,y=p.clippingState||null;c.value=y,y=h(g,u,A,d);for(let R=0;R!==A;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,y=d;A!==v;++A,y+=4)o.copy(f[A]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function pm(i){let t=new WeakMap;function e(o,a){return a===qo?o.mapping=Vi:a===Zo&&(o.mapping=Gi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qo||a===Zo)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ia(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Cr=class extends Tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ni=4,xl=[.125,.215,.35,.446,.526,.582],ci=20,_o=new Cr,vl=new Ft,Co=null,Ro=0,Io=0,Po=!1,ri=(1+Math.sqrt(5))/2,Ui=1/ri,yl=[new P(-ri,Ui,0),new P(ri,Ui,0),new P(-Ui,0,ri),new P(Ui,0,ri),new P(0,ri,-Ui),new P(0,ri,Ui),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Zi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Co,Ro,Io),this._renderer.xr.enabled=Po,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vi||t.mapping===Gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Ls,format:sn,colorSpace:ji,depthBuffer:!1},s=Al(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Al(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(r)),this._blurMaterial=gm(r,t,e)}return s}_compileMaterial(t){let e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,n,s){let a=new Ee(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(vl),h.toneMapping=Xn,h.autoClear=!1;let d=new dn({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),g=new Ot(new di,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(vl),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let A=this._cubeSize;ar(s,_*A,p>2?A:0,A,A),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Vi||t.mapping===Gi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ml());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ar(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,_o)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yl[(s-r-1)%yl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ot(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ci-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);let p=[],_=0;for(let C=0;C<ci;++C){let L=C/v,w=Math.exp(-L*L/2);p.push(w),C===0?_+=w:C<m&&(_+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:A}=this;u.dTheta.value=g,u.mipInt.value=A-n;let y=this._sizeLods[s],R=3*y*(s>A-Ni?s-A+Ni:0),T=4*(this._cubeSize-y);ar(e,R,T,3*y,2*y),c.setRenderTarget(e),c.render(f,_o)}};function mm(i){let t=[],e=[],n=[],s=i,r=i-Ni+1+xl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ni?c=xl[o-i+Ni-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),A=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,L=T>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];_.set(w,v*g*T),A.set(u,m*g*T);let M=[T,T,T,T,T,T];y.set(M,p*g*T)}let R=new Ue;R.setAttribute("position",new ke(_,v)),R.setAttribute("uv",new ke(A,m)),R.setAttribute("faceIndex",new ke(y,p)),t.push(R),s>Ni&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Al(i,t,e){let n=new Dn(i,t,e);return n.texture.mapping=Vr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gm(i,t,e){let n=new Float32Array(ci),s=new P(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ml(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mc(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function bl(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function mc(){return`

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
	`}function xm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===qo||c===Zo,h=c===Vi||c===Gi;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Zi(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Zi(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ym(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,g=f.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let A=0,y=_.length;A<y;A+=3){let R=_[A+0],T=_[A+1],C=_[A+2];u.push(R,T,T,C,C,R)}}else if(g!==void 0){let _=g.array;v=g.version;for(let A=0,y=_.length/3-1;A<y;A+=3){let R=A+0,T=A+1,C=A+2;u.push(R,T,T,C,C,R)}}else return;let m=new(lh(u)?wr:Er)(u,1);m.version=v;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Am(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Mm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,t,e){let n=new WeakMap,s=new ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],A=0;d===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let y=a.attributes.position.count*A,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*R*4*f),C=new br(T,y,R,f);C.type=Rn,C.needsUpdate=!0;let L=A*4;for(let M=0;M<f;M++){let I=m[M],W=p[M],O=_[M],X=y*R*4*M;for(let J=0;J<I.count;J++){let z=J*L;d===!0&&(s.fromBufferAttribute(I,J),T[X+z+0]=s.x,T[X+z+1]=s.y,T[X+z+2]=s.z,T[X+z+3]=0),g===!0&&(s.fromBufferAttribute(W,J),T[X+z+4]=s.x,T[X+z+5]=s.y,T[X+z+6]=s.z,T[X+z+7]=0),v===!0&&(s.fromBufferAttribute(O,J),T[X+z+8]=s.x,T[X+z+9]=s.y,T[X+z+10]=s.z,T[X+z+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new ft(y,R)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Rr=class extends Ye{constructor(t,e,n,s,r,o,a,c,l,h=Bi){if(h!==Bi&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bi&&(n=ui),n===void 0&&h===Yi&&(n=Wi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},dh=new Ye,Sl=new Rr(1,1),ph=new br,mh=new _a,gh=new _r,El=[],wl=[],Tl=new Float32Array(16),_l=new Float32Array(9),Cl=new Float32Array(4);function ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=El[s];if(r===void 0&&(r=new Float32Array(s),El[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wr(i,t){let e=wl[t];e===void 0&&(e=new Int32Array(t),wl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function Cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(Ae(e,n))return;Cl.set(n),i.uniformMatrix2fv(this.addr,!1,Cl),Me(e,n)}}function Rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(Ae(e,n))return;_l.set(n),i.uniformMatrix3fv(this.addr,!1,_l),Me(e,n)}}function Im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(Ae(e,n))return;Tl.set(n),i.uniformMatrix4fv(this.addr,!1,Tl),Me(e,n)}}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function Nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sl.compareFunction=ch,r=Sl):r=dh,e.setTexture2D(t||r,s)}function km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mh,s)}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gh,s)}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ph,s)}function Gm(i){switch(i){case 5126:return Em;case 35664:return wm;case 35665:return Tm;case 35666:return _m;case 35674:return Cm;case 35675:return Rm;case 35676:return Im;case 5124:case 35670:return Pm;case 35667:case 35671:return Lm;case 35668:case 35672:return Dm;case 35669:case 35673:return Um;case 5125:return Nm;case 36294:return Fm;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Wm(i,t){i.uniform1fv(this.addr,t)}function Ym(i,t){let e=ts(t,this.size,2);i.uniform2fv(this.addr,e)}function Xm(i,t){let e=ts(t,this.size,3);i.uniform3fv(this.addr,e)}function qm(i,t){let e=ts(t,this.size,4);i.uniform4fv(this.addr,e)}function Zm(i,t){let e=ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qm(i,t){let e=ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jm(i,t){let e=ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Km(i,t){i.uniform1iv(this.addr,t)}function jm(i,t){i.uniform2iv(this.addr,t)}function $m(i,t){i.uniform3iv(this.addr,t)}function tg(i,t){i.uniform4iv(this.addr,t)}function eg(i,t){i.uniform1uiv(this.addr,t)}function ng(i,t){i.uniform2uiv(this.addr,t)}function ig(i,t){i.uniform3uiv(this.addr,t)}function sg(i,t){i.uniform4uiv(this.addr,t)}function rg(i,t,e){let n=this.cache,s=t.length,r=Wr(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dh,r[o])}function og(i,t,e){let n=this.cache,s=t.length,r=Wr(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mh,r[o])}function ag(i,t,e){let n=this.cache,s=t.length,r=Wr(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gh,r[o])}function cg(i,t,e){let n=this.cache,s=t.length,r=Wr(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ph,r[o])}function lg(i){switch(i){case 5126:return Wm;case 35664:return Ym;case 35665:return Xm;case 35666:return qm;case 35674:return Zm;case 35675:return Qm;case 35676:return Jm;case 5124:case 35670:return Km;case 35667:case 35671:return jm;case 35668:case 35672:return $m;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return cg}}var Pa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gm(e.type)}},La=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},Da=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Lo=/(\w+)(\])?(\[|\.)?/g;function Rl(i,t){i.seq.push(t),i.map[t.id]=t}function hg(i,t,e){let n=i.name,s=n.length;for(Lo.lastIndex=0;;){let r=Lo.exec(n),o=Lo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Rl(e,l===void 0?new Pa(a,i,t):new La(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Da(a),Rl(e,f)),e=f}}}var ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Il(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ug=37297,fg=0;function dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Pl=new Gt;function pg(i){$t._getMatrix(Pl,$t.workingColorSpace,i);let t=`mat3( ${Pl.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ll(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(t),o)}else return s}function mg(i,t){let e=pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,t){let e;switch(t){case Hu:e="Linear";break;case Vu:e="Reinhard";break;case Gu:e="Cineon";break;case Wu:e="ACESFilmic";break;case Xu:e="AgX";break;case cc:e="Neutral";break;case Yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cr=new P;function xg(){$t.getLuminanceCoefficients(cr);let i=cr.x.toFixed(4),t=cr.y.toFixed(4),e=cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function yg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ag(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ms(i){return i!==""}function Dl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ul(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ua(i){return i.replace(Mg,Sg)}var bg=new Map;function Sg(i,t){let e=Yt[t];if(e===void 0){let n=bg.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ua(e)}var Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nl(i){return i.replace(Eg,wg)}function wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Tg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function _g(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Gi:t="ENVMAP_TYPE_CUBE";break;case Vr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gi&&(t="ENVMAP_MODE_REFRACTION"),t}function Rg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case zu:t="ENVMAP_BLENDING_MIX";break;case ku:t="ENVMAP_BLENDING_ADD";break}return t}function Ig(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Tg(e),l=_g(e),h=Cg(e),f=Rg(e),u=Ig(e),d=vg(e),g=yg(r),v=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ms).join(`
`),p.length>0&&(p+=`
`)):(m=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),p=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ms).join(`
`)),o=Ua(o),o=Dl(o,e),o=Ul(o,e),a=Ua(a),a=Dl(a,e),a=Ul(a,e),o=Nl(o),a=Nl(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let A=_+m+o,y=_+p+a,R=Il(s,s.VERTEX_SHADER,A),T=Il(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(I){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(R).trim(),X=s.getShaderInfoLog(T).trim(),J=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,T);else{let it=Ll(s,R,"vertex"),V=Ll(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+it+`
`+V)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(O===""||X==="")&&(z=!1);z&&(I.diagnostics={runnable:J,programLog:W,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(R),s.deleteShader(T),L=new ki(s,v),w=Ag(s,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,ug)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=T,this}var Lg=0,Na=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fa(t),e.set(t,n)),n}},Fa=class{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}};function Dg(i,t,e,n,s,r,o){let a=new Sr,c=new Na,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,I,W,O){let X=W.fog,J=O.geometry,z=w.isMeshStandardMaterial?W.environment:null,it=(w.isMeshStandardMaterial?e:t).get(w.envMap||z),V=it&&it.mapping===Vr?it.image.height:null,lt=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let pt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,At=pt!==void 0?pt.length:0,Ct=0;J.morphAttributes.position!==void 0&&(Ct=1),J.morphAttributes.normal!==void 0&&(Ct=2),J.morphAttributes.color!==void 0&&(Ct=3);let kt,Q,st,xt;if(lt){let re=hn[lt];kt=re.vertexShader,Q=re.fragmentShader}else kt=w.vertexShader,Q=w.fragmentShader,c.update(w),st=c.getVertexShaderID(w),xt=c.getFragmentShaderID(w);let ht=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Dt=O.isInstancedMesh===!0,Lt=O.isBatchedMesh===!0,Ut=!!w.map,j=!!w.matcap,rt=!!it,S=!!w.aoMap,nt=!!w.lightMap,G=!!w.bumpMap,ct=!!w.normalMap,ot=!!w.displacementMap,et=!!w.emissiveMap,B=!!w.metalnessMap,E=!!w.roughnessMap,x=w.anisotropy>0,N=w.clearcoat>0,Y=w.dispersion>0,K=w.iridescence>0,Z=w.sheen>0,bt=w.transmission>0,$=x&&!!w.anisotropyMap,dt=N&&!!w.clearcoatMap,Qt=N&&!!w.clearcoatNormalMap,at=N&&!!w.clearcoatRoughnessMap,St=K&&!!w.iridescenceMap,Nt=K&&!!w.iridescenceThicknessMap,Bt=Z&&!!w.sheenColorMap,Et=Z&&!!w.sheenRoughnessMap,Kt=!!w.specularMap,Wt=!!w.specularColorMap,le=!!w.specularIntensityMap,D=bt&&!!w.transmissionMap,gt=bt&&!!w.thicknessMap,q=!!w.gradientMap,tt=!!w.alphaMap,Mt=w.alphaTest>0,vt=!!w.alphaHash,Ht=!!w.extensions,xe=Xn;w.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(xe=i.toneMapping);let Te={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:kt,fragmentShader:Q,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&O._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&O.instanceColor!==null,instancingMorph:Dt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ji,alphaToCoverage:!!w.alphaToCoverage,map:Ut,matcap:j,envMap:rt,envMapMode:rt&&it.mapping,envMapCubeUVHeight:V,aoMap:S,lightMap:nt,bumpMap:G,normalMap:ct,displacementMap:u&&ot,emissiveMap:et,normalMapObjectSpace:ct&&w.normalMapType===Ju,normalMapTangentSpace:ct&&w.normalMapType===ah,metalnessMap:B,roughnessMap:E,anisotropy:x,anisotropyMap:$,clearcoat:N,clearcoatMap:dt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:at,dispersion:Y,iridescence:K,iridescenceMap:St,iridescenceThicknessMap:Nt,sheen:Z,sheenColorMap:Bt,sheenRoughnessMap:Et,specularMap:Kt,specularColorMap:Wt,specularIntensityMap:le,transmission:bt,transmissionMap:D,thicknessMap:gt,gradientMap:q,opaque:w.transparent===!1&&w.blending===Oi&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:Mt,alphaHash:vt,combine:w.combine,mapUv:Ut&&v(w.map.channel),aoMapUv:S&&v(w.aoMap.channel),lightMapUv:nt&&v(w.lightMap.channel),bumpMapUv:G&&v(w.bumpMap.channel),normalMapUv:ct&&v(w.normalMap.channel),displacementMapUv:ot&&v(w.displacementMap.channel),emissiveMapUv:et&&v(w.emissiveMap.channel),metalnessMapUv:B&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:$&&v(w.anisotropyMap.channel),clearcoatMapUv:dt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Et&&v(w.sheenRoughnessMap.channel),specularMapUv:Kt&&v(w.specularMap.channel),specularColorMapUv:Wt&&v(w.specularColorMap.channel),specularIntensityMapUv:le&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:gt&&v(w.thicknessMap.channel),alphaMapUv:tt&&v(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ct||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&(Ut||tt),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Rt,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Ut&&w.map.isVideoTexture===!0&&$t.getTransfer(w.map.colorSpace)===oe,decodeVideoTextureEmissive:et&&w.emissiveMap.isVideoTexture===!0&&$t.getTransfer(w.emissiveMap.colorSpace)===oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Cn,flipSided:w.side===Re,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(_(M,w),A(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function A(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],I;if(M){let W=hn[M];I=Sf.clone(W.uniforms)}else I=w.uniforms;return I}function R(w,M){let I;for(let W=0,O=h.length;W<O;W++){let X=h[W];if(X.cacheKey===M){I=X,++I.usedTimes;break}}return I===void 0&&(I=new Pg(i,M,w,r),h.push(I)),I}function T(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:L}}function Ug(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ol(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,v,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=v,p.group=m),t++,p}function a(f,u,d,g,v,m){let p=o(f,u,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,u,d,g,v,m){let p=o(f,u,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||Ng),n.length>1&&n.sort(u||Ol),s.length>1&&s.sort(u||Ol)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Fg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bl,i.set(n,[o])):s>=r.length?(o=new Bl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zg=0;function kg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hg(i){let t=new Og,e=Bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new ge,o=new ge;function a(l){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,A=0,y=0,R=0,T=0,C=0;l.sort(kg);for(let w=0,M=l.length;w<M;w++){let I=l[w],W=I.color,O=I.intensity,X=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=W.r*O,f+=W.g*O,u+=W.b*O;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],O);C++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,V=e.get(I);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=z,d++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(W).multiplyScalar(O),z.distance=X,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[v]=z;let it=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,it.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[v]=it.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=J,y++}v++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(W).multiplyScalar(O),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=z,m++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let it=I.shadow,V=e.get(I);V.shadowIntensity=it.intensity,V.shadowBias=it.bias,V.shadowNormalBias=it.normalBias,V.shadowRadius=it.radius,V.shadowMapSize=it.mapSize,V.shadowCameraNear=it.camera.near,V.shadowCameraFar=it.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,A++}n.point[g]=z,g++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(O),z.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==_||L.numPointShadows!==A||L.numSpotShadows!==y||L.numSpotMaps!==R||L.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=y+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.directionalLength=d,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=_,L.numPointShadows=A,L.numSpotShadows=y,L.numSpotMaps=R,L.numLightProbes=C,n.version=zg++)}function c(l,h){let f=0,u=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let A=l[p];if(A.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(A.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(A.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(A.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(m),u++}else if(A.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function zl(i){let t=new Hg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Vg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zl(i),t.set(s,[a])):r>=o.length?(a=new zl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Oa=class extends fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Yg(i,t,e){let n=new Ms,s=new ft,r=new ft,o=new ae,a=new Oa({depthPacking:Qu}),c=new Ba,l={},h=e.maxTextureSize,f={[Zn]:Re,[Re]:Zn,[Cn]:Cn},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Gg,fragmentShader:Wg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ot(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let p=this.type;this.render=function(T,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Yn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=p!==Tn&&this.type===Tn,X=p===Tn&&this.type!==Tn;for(let J=0,z=T.length;J<z;J++){let it=T[J],V=it.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let lt=V.getFrameExtents();if(s.multiply(lt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,V.mapSize.y=r.y)),V.map===null||O===!0||X===!0){let At=this.type!==Tn?{minFilter:rn,magFilter:rn}:{};V.map!==null&&V.map.dispose(),V.map=new Dn(s.x,s.y,At),V.map.texture.name=it.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let pt=V.getViewportCount();for(let At=0;At<pt;At++){let Ct=V.getViewport(At);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),W.viewport(o),V.updateMatrices(it,At),n=V.getFrustum(),y(C,L,V.camera,it,this.type)}V.isPointLightShadow!==!0&&this.type===Tn&&_(V,L),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,I)};function _(T,C){let L=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Dn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,L,u,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,L,d,v,null)}function A(T,C,L,w){let M=null,I=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let W=M.uuid,O=C.uuid,X=l[W];X===void 0&&(X={},l[W]=X);let J=X[O];J===void 0&&(J=M.clone(),X[O]=J,C.addEventListener("dispose",R)),M=J}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Tn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let W=i.properties.get(M);W.light=L}return M}function y(T,C,L,w,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Tn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let O=t.update(T),X=T.material;if(Array.isArray(X)){let J=O.groups;for(let z=0,it=J.length;z<it;z++){let V=J[z],lt=X[V.materialIndex];if(lt&&lt.visible){let pt=A(T,lt,w,M);T.onBeforeShadow(i,T,C,L,O,pt,V),i.renderBufferDirect(L,null,O,pt,T,V),T.onAfterShadow(i,T,C,L,O,pt,V)}}}else if(X.visible){let J=A(T,X,w,M);T.onBeforeShadow(i,T,C,L,O,J,null),i.renderBufferDirect(L,null,O,J,T,null),T.onAfterShadow(i,T,C,L,O,J,null)}}let W=T.children;for(let O=0,X=W.length;O<X;O++)y(W[O],C,L,w,M)}function R(T){T.target.removeEventListener("dispose",R);for(let L in l){let w=l[L],M=T.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Xg={[ko]:Ho,[Vo]:Yo,[Go]:Xo,[Hi]:Wo,[Ho]:ko,[Yo]:Vo,[Xo]:Go,[Wo]:Hi};function qg(i,t){function e(){let D=!1,gt=new ae,q=null,tt=new ae(0,0,0,0);return{setMask:function(Mt){q!==Mt&&!D&&(i.colorMask(Mt,Mt,Mt,Mt),q=Mt)},setLocked:function(Mt){D=Mt},setClear:function(Mt,vt,Ht,xe,Te){Te===!0&&(Mt*=xe,vt*=xe,Ht*=xe),gt.set(Mt,vt,Ht,xe),tt.equals(gt)===!1&&(i.clearColor(Mt,vt,Ht,xe),tt.copy(gt))},reset:function(){D=!1,q=null,tt.set(-1,0,0,0)}}}function n(){let D=!1,gt=!1,q=null,tt=null,Mt=null;return{setReversed:function(vt){if(gt!==vt){let Ht=t.get("EXT_clip_control");gt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let xe=Mt;Mt=null,this.setClear(xe)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?ht(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(vt){q!==vt&&!D&&(i.depthMask(vt),q=vt)},setFunc:function(vt){if(gt&&(vt=Xg[vt]),tt!==vt){switch(vt){case ko:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=vt}},setLocked:function(vt){D=vt},setClear:function(vt){Mt!==vt&&(gt&&(vt=1-vt),i.clearDepth(vt),Mt=vt)},reset:function(){D=!1,q=null,tt=null,Mt=null,gt=!1}}}function s(){let D=!1,gt=null,q=null,tt=null,Mt=null,vt=null,Ht=null,xe=null,Te=null;return{setTest:function(re){D||(re?ht(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(re){gt!==re&&!D&&(i.stencilMask(re),gt=re)},setFunc:function(re,je,yn){(q!==re||tt!==je||Mt!==yn)&&(i.stencilFunc(re,je,yn),q=re,tt=je,Mt=yn)},setOp:function(re,je,yn){(vt!==re||Ht!==je||xe!==yn)&&(i.stencilOp(re,je,yn),vt=re,Ht=je,xe=yn)},setLocked:function(re){D=re},setClear:function(re){Te!==re&&(i.clearStencil(re),Te=re)},reset:function(){D=!1,gt=null,q=null,tt=null,Mt=null,vt=null,Ht=null,xe=null,Te=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,A=null,y=null,R=null,T=null,C=new Ft(0,0,0),L=0,w=!1,M=null,I=null,W=null,O=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,it=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=it>=1):V.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=it>=2);let lt=null,pt={},At=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),kt=new ae().fromArray(At),Q=new ae().fromArray(Ct);function st(D,gt,q,tt){let Mt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(D,vt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<q;Ht++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(gt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return vt}let xt={};xt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(Hi),G(!1),ct(Hc),ht(i.CULL_FACE),S(Yn);function ht(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Rt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Dt(D,gt){return f[D]!==gt?(i.bindFramebuffer(D,gt),f[D]=gt,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Lt(D,gt){let q=d,tt=!1;if(D){q=u.get(gt),q===void 0&&(q=[],u.set(gt,q));let Mt=D.textures;if(q.length!==Mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Ht=Mt.length;vt<Ht;vt++)q[vt]=i.COLOR_ATTACHMENT0+vt;q.length=Mt.length,tt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,tt=!0);tt&&i.drawBuffers(q)}function Ut(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let j={[oi]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};j[Eu]=i.MIN,j[wu]=i.MAX;let rt={[Tu]:i.ZERO,[_u]:i.ONE,[Cu]:i.SRC_COLOR,[Bo]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Ru]:i.ONE_MINUS_SRC_COLOR,[zo]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function S(D,gt,q,tt,Mt,vt,Ht,xe,Te,re){if(D===Yn){v===!0&&(Rt(i.BLEND),v=!1);return}if(v===!1&&(ht(i.BLEND),v=!0),D!==Mu){if(D!==m||re!==w){if((p!==oi||y!==oi)&&(i.blendEquation(i.FUNC_ADD),p=oi,y=oi),re)switch(D){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,A=null,R=null,T=null,C.set(0,0,0),L=0,m=D,w=re}return}Mt=Mt||gt,vt=vt||q,Ht=Ht||tt,(gt!==p||Mt!==y)&&(i.blendEquationSeparate(j[gt],j[Mt]),p=gt,y=Mt),(q!==_||tt!==A||vt!==R||Ht!==T)&&(i.blendFuncSeparate(rt[q],rt[tt],rt[vt],rt[Ht]),_=q,A=tt,R=vt,T=Ht),(xe.equals(C)===!1||Te!==L)&&(i.blendColor(xe.r,xe.g,xe.b,Te),C.copy(xe),L=Te),m=D,w=!1}function nt(D,gt){D.side===Cn?Rt(i.CULL_FACE):ht(i.CULL_FACE);let q=D.side===Re;gt&&(q=!q),G(q),D.blending===Oi&&D.transparent===!1?S(Yn):S(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let tt=D.stencilWrite;a.setTest(tt),tt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),et(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(D){M!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),M=D)}function ct(D){D!==yu?(ht(i.CULL_FACE),D!==I&&(D===Hc?i.cullFace(i.BACK):D===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),I=D}function ot(D){D!==W&&(z&&i.lineWidth(D),W=D)}function et(D,gt,q){D?(ht(i.POLYGON_OFFSET_FILL),(O!==gt||X!==q)&&(i.polygonOffset(gt,q),O=gt,X=q)):Rt(i.POLYGON_OFFSET_FILL)}function B(D){D?ht(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function E(D){D===void 0&&(D=i.TEXTURE0+J-1),lt!==D&&(i.activeTexture(D),lt=D)}function x(D,gt,q){q===void 0&&(lt===null?q=i.TEXTURE0+J-1:q=lt);let tt=pt[q];tt===void 0&&(tt={type:void 0,texture:void 0},pt[q]=tt),(tt.type!==D||tt.texture!==gt)&&(lt!==q&&(i.activeTexture(q),lt=q),i.bindTexture(D,gt||xt[D]),tt.type=D,tt.texture=gt)}function N(){let D=pt[lt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(D){kt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),kt.copy(D))}function Et(D){Q.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Q.copy(D))}function Kt(D,gt){let q=l.get(gt);q===void 0&&(q=new WeakMap,l.set(gt,q));let tt=q.get(D);tt===void 0&&(tt=i.getUniformBlockIndex(gt,D.name),q.set(D,tt))}function Wt(D,gt){let tt=l.get(gt).get(D);c.get(gt)!==tt&&(i.uniformBlockBinding(gt,tt,D.__bindingPointIndex),c.set(gt,tt))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,pt={},f={},u=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,A=null,y=null,R=null,T=null,C=new Ft(0,0,0),L=0,w=!1,M=null,I=null,W=null,O=null,X=null,kt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Rt,bindFramebuffer:Dt,drawBuffers:Lt,useProgram:Ut,setBlending:S,setMaterial:nt,setFlipSided:G,setCullFace:ct,setLineWidth:ot,setPolygonOffset:et,setScissorTest:B,activeTexture:E,bindTexture:x,unbindTexture:N,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:St,texImage3D:Nt,updateUBOMapping:Kt,uniformBlockBinding:Wt,texStorage2D:Qt,texStorage3D:at,texSubImage2D:Z,texSubImage3D:bt,compressedTexSubImage2D:$,compressedTexSubImage3D:dt,scissor:Bt,viewport:Et,reset:le}}function kl(i,t,e,n){let s=Zg(n);switch(e){case th:return i*t;case nh:return i*t;case ih:return i*t*2;case sh:return i*t/s.components*s.byteLength;case fc:return i*t/s.components*s.byteLength;case rh:return i*t*2/s.components*s.byteLength;case dc:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case pc:return i*t*4/s.components*s.byteLength;case dr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:case ta:return Math.max(i,16)*Math.max(t,8)/4;case Ko:case $o:return Math.max(i,8)*Math.max(t,8)/2;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xr:case va:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oh:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zg(i){switch(i){case Ln:case Kl:return{byteLength:1,components:1};case ys:case jl:case Ls:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case ui:case lc:case Rn:return{byteLength:4,components:1};case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return d?new OffscreenCanvas(E,x):Ar("canvas")}function v(E,x,N){let Y=1,K=B(E);if((K.width>N||K.height>N)&&(Y=N/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Z=Math.floor(Y*K.width),bt=Math.floor(Y*K.height);f===void 0&&(f=g(Z,bt));let $=x?g(Z,bt):f;return $.width=Z,$.height=bt,$.getContext("2d").drawImage(E,0,0,Z,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Z+"x"+bt+")."),$}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,x,N,Y,K=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=x;if(x===i.RED&&(N===i.FLOAT&&(Z=i.R32F),N===i.HALF_FLOAT&&(Z=i.R16F),N===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.R8UI),N===i.UNSIGNED_SHORT&&(Z=i.R16UI),N===i.UNSIGNED_INT&&(Z=i.R32UI),N===i.BYTE&&(Z=i.R8I),N===i.SHORT&&(Z=i.R16I),N===i.INT&&(Z=i.R32I)),x===i.RG&&(N===i.FLOAT&&(Z=i.RG32F),N===i.HALF_FLOAT&&(Z=i.RG16F),N===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RG8UI),N===i.UNSIGNED_SHORT&&(Z=i.RG16UI),N===i.UNSIGNED_INT&&(Z=i.RG32UI),N===i.BYTE&&(Z=i.RG8I),N===i.SHORT&&(Z=i.RG16I),N===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),N===i.UNSIGNED_INT&&(Z=i.RGB32UI),N===i.BYTE&&(Z=i.RGB8I),N===i.SHORT&&(Z=i.RGB16I),N===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),N===i.UNSIGNED_INT&&(Z=i.RGBA32UI),N===i.BYTE&&(Z=i.RGBA8I),N===i.SHORT&&(Z=i.RGBA16I),N===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),x===i.RGBA){let bt=K?Gr:$t.getTransfer(Y);N===i.FLOAT&&(Z=i.RGBA32F),N===i.HALF_FLOAT&&(Z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Z=bt===oe?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(E,x){let N;return E?x===null||x===ui||x===Wi?N=i.DEPTH24_STENCIL8:x===Rn?N=i.DEPTH32F_STENCIL8:x===ys&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ui||x===Wi?N=i.DEPTH_COMPONENT24:x===Rn?N=i.DEPTH_COMPONENT32F:x===ys&&(N=i.DEPTH_COMPONENT16),N}function R(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==rn&&E.minFilter!==un?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function T(E){let x=E.target;x.removeEventListener("dispose",T),L(x),x.isVideoTexture&&h.delete(x)}function C(E){let x=E.target;x.removeEventListener("dispose",C),M(x)}function L(E){let x=n.get(E);if(x.__webglInit===void 0)return;let N=E.source,Y=u.get(N);if(Y){let K=Y[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(E),Object.keys(Y).length===0&&u.delete(N)}n.remove(E)}function w(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let N=E.source,Y=u.get(N);delete Y[x.__cacheKey],o.memory.textures--}function M(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let K=0;K<x.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=E.textures;for(let Y=0,K=N.length;Y<K;Y++){let Z=n.get(N[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(N[Y])}n.remove(E)}let I=0;function W(){I=0}function O(){let E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function X(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function J(E,x){let N=n.get(E);if(E.isVideoTexture&&ot(E),E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(N,E,x);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function z(E,x){let N=n.get(E);if(E.version>0&&N.__version!==E.version){Q(N,E,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function it(E,x){let N=n.get(E);if(E.version>0&&N.__version!==E.version){Q(N,E,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function V(E,x){let N=n.get(E);if(E.version>0&&N.__version!==E.version){st(N,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let lt={[Qo]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},pt={[rn]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},At={[Ku]:i.NEVER,[sf]:i.ALWAYS,[ju]:i.LESS,[ch]:i.LEQUAL,[$u]:i.EQUAL,[nf]:i.GEQUAL,[tf]:i.GREATER,[ef]:i.NOTEQUAL};function Ct(E,x){if(x.type===Rn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===un||x.magFilter===no||x.magFilter===Vs||x.magFilter===hi||x.minFilter===un||x.minFilter===no||x.minFilter===Vs||x.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,lt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,lt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,lt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,pt[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,pt[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,At[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===rn||x.minFilter!==Vs&&x.minFilter!==hi||x.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function kt(E,x){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",T));let Y=x.source,K=u.get(Y);K===void 0&&(K={},u.set(Y,K));let Z=X(x);if(Z!==E.__cacheKey){K[Z]===void 0&&(K[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),K[Z].usedTimes++;let bt=K[E.__cacheKey];bt!==void 0&&(K[E.__cacheKey].usedTimes--,bt.usedTimes===0&&w(x)),E.__cacheKey=Z,E.__webglTexture=K[Z].texture}return N}function Q(E,x,N){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let K=kt(E,x),Z=x.source;e.bindTexture(Y,E.__webglTexture,i.TEXTURE0+N);let bt=n.get(Z);if(Z.version!==bt.__version||K===!0){e.activeTexture(i.TEXTURE0+N);let $=$t.getPrimaries($t.workingColorSpace),dt=x.colorSpace===Wn?null:$t.getPrimaries(x.colorSpace),Qt=x.colorSpace===Wn||$===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let at=v(x.image,!1,s.maxTextureSize);at=et(x,at);let St=r.convert(x.format,x.colorSpace),Nt=r.convert(x.type),Bt=A(x.internalFormat,St,Nt,x.colorSpace,x.isVideoTexture);Ct(Y,x);let Et,Kt=x.mipmaps,Wt=x.isVideoTexture!==!0,le=bt.__version===void 0||K===!0,D=Z.dataReady,gt=R(x,at);if(x.isDepthTexture)Bt=y(x.format===Yi,x.type),le&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Bt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Bt,at.width,at.height,0,St,Nt,null));else if(x.isDataTexture)if(Kt.length>0){Wt&&le&&e.texStorage2D(i.TEXTURE_2D,gt,Bt,Kt[0].width,Kt[0].height);for(let q=0,tt=Kt.length;q<tt;q++)Et=Kt[q],Wt?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Et.width,Et.height,St,Nt,Et.data):e.texImage2D(i.TEXTURE_2D,q,Bt,Et.width,Et.height,0,St,Nt,Et.data);x.generateMipmaps=!1}else Wt?(le&&e.texStorage2D(i.TEXTURE_2D,gt,Bt,at.width,at.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,St,Nt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,at.width,at.height,0,St,Nt,at.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Wt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Bt,Kt[0].width,Kt[0].height,at.depth);for(let q=0,tt=Kt.length;q<tt;q++)if(Et=Kt[q],x.format!==sn)if(St!==null)if(Wt){if(D)if(x.layerUpdates.size>0){let Mt=kl(Et.width,Et.height,x.format,x.type);for(let vt of x.layerUpdates){let Ht=Et.data.subarray(vt*Mt/Et.data.BYTES_PER_ELEMENT,(vt+1)*Mt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,vt,Et.width,Et.height,1,St,Ht)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Et.width,Et.height,at.depth,St,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Bt,Et.width,Et.height,at.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Et.width,Et.height,at.depth,St,Nt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Bt,Et.width,Et.height,at.depth,0,St,Nt,Et.data)}else{Wt&&le&&e.texStorage2D(i.TEXTURE_2D,gt,Bt,Kt[0].width,Kt[0].height);for(let q=0,tt=Kt.length;q<tt;q++)Et=Kt[q],x.format!==sn?St!==null?Wt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Et.width,Et.height,St,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Bt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Et.width,Et.height,St,Nt,Et.data):e.texImage2D(i.TEXTURE_2D,q,Bt,Et.width,Et.height,0,St,Nt,Et.data)}else if(x.isDataArrayTexture)if(Wt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Bt,at.width,at.height,at.depth),D)if(x.layerUpdates.size>0){let q=kl(at.width,at.height,x.format,x.type);for(let tt of x.layerUpdates){let Mt=at.data.subarray(tt*q/at.data.BYTES_PER_ELEMENT,(tt+1)*q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,St,Nt,Mt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,Nt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,at.width,at.height,at.depth,0,St,Nt,at.data);else if(x.isData3DTexture)Wt?(le&&e.texStorage3D(i.TEXTURE_3D,gt,Bt,at.width,at.height,at.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,Nt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,at.width,at.height,at.depth,0,St,Nt,at.data);else if(x.isFramebufferTexture){if(le)if(Wt)e.texStorage2D(i.TEXTURE_2D,gt,Bt,at.width,at.height);else{let q=at.width,tt=at.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Bt,q,tt,0,St,Nt,null),q>>=1,tt>>=1}}else if(Kt.length>0){if(Wt&&le){let q=B(Kt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Bt,q.width,q.height)}for(let q=0,tt=Kt.length;q<tt;q++)Et=Kt[q],Wt?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,St,Nt,Et):e.texImage2D(i.TEXTURE_2D,q,Bt,St,Nt,Et);x.generateMipmaps=!1}else if(Wt){if(le){let q=B(at);e.texStorage2D(i.TEXTURE_2D,gt,Bt,q.width,q.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Nt,at)}else e.texImage2D(i.TEXTURE_2D,0,Bt,St,Nt,at);m(x)&&p(Y),bt.__version=Z.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function st(E,x,N){if(x.image.length!==6)return;let Y=kt(E,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);let Z=n.get(K);if(K.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+N);let bt=$t.getPrimaries($t.workingColorSpace),$=x.colorSpace===Wn?null:$t.getPrimaries(x.colorSpace),dt=x.colorSpace===Wn||bt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Qt=x.isCompressedTexture||x.image[0].isCompressedTexture,at=x.image[0]&&x.image[0].isDataTexture,St=[];for(let tt=0;tt<6;tt++)!Qt&&!at?St[tt]=v(x.image[tt],!0,s.maxCubemapSize):St[tt]=at?x.image[tt].image:x.image[tt],St[tt]=et(x,St[tt]);let Nt=St[0],Bt=r.convert(x.format,x.colorSpace),Et=r.convert(x.type),Kt=A(x.internalFormat,Bt,Et,x.colorSpace),Wt=x.isVideoTexture!==!0,le=Z.__version===void 0||Y===!0,D=K.dataReady,gt=R(x,Nt);Ct(i.TEXTURE_CUBE_MAP,x);let q;if(Qt){Wt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Kt,Nt.width,Nt.height);for(let tt=0;tt<6;tt++){q=St[tt].mipmaps;for(let Mt=0;Mt<q.length;Mt++){let vt=q[Mt];x.format!==sn?Bt!==null?Wt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,vt.width,vt.height,Bt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,Kt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,vt.width,vt.height,Bt,Et,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,Kt,vt.width,vt.height,0,Bt,Et,vt.data)}}}else{if(q=x.mipmaps,Wt&&le){q.length>0&&gt++;let tt=B(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Kt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){Wt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,St[tt].width,St[tt].height,Bt,Et,St[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Kt,St[tt].width,St[tt].height,0,Bt,Et,St[tt].data);for(let Mt=0;Mt<q.length;Mt++){let Ht=q[Mt].image[tt].image;Wt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,Ht.width,Ht.height,Bt,Et,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,Kt,Ht.width,Ht.height,0,Bt,Et,Ht.data)}}else{Wt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Bt,Et,St[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Kt,Bt,Et,St[tt]);for(let Mt=0;Mt<q.length;Mt++){let vt=q[Mt];Wt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,Bt,Et,vt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,Kt,Bt,Et,vt.image[tt])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),Z.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function xt(E,x,N,Y,K,Z){let bt=r.convert(N.format,N.colorSpace),$=r.convert(N.type),dt=A(N.internalFormat,bt,$,N.colorSpace),Qt=n.get(x),at=n.get(N);if(at.__renderTarget=x,!Qt.__hasExternalTextures){let St=Math.max(1,x.width>>Z),Nt=Math.max(1,x.height>>Z);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Z,dt,St,Nt,x.depth,0,bt,$,null):e.texImage2D(K,Z,dt,St,Nt,0,bt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ct(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,at.__webglTexture,0,G(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,at.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(E,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let Y=x.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,Z=y(x.stencilBuffer,K),bt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=G(x);ct(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,Z,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,E)}else{let Y=x.textures;for(let K=0;K<Y.length;K++){let Z=Y[K],bt=r.convert(Z.format,Z.colorSpace),$=r.convert(Z.type),dt=A(Z.internalFormat,bt,$,Z.colorSpace),Qt=G(x);N&&ct(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,dt,x.width,x.height):ct(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,dt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,dt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let K=Y.__webglTexture,Z=G(x);if(x.depthTexture.format===Bi)ct(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===Yi)ct(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Dt(E){let x=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Y}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Rt(x.__webglFramebuffer,E)}else if(N){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),ht(x.__webglDepthbuffer[Y],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ht(x.__webglDepthbuffer,E,!1);else{let Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(E,x,N){let Y=n.get(E);x!==void 0&&xt(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Dt(E)}function Ut(E){let x=E.texture,N=n.get(E),Y=n.get(x);E.addEventListener("dispose",C);let K=E.textures,Z=E.isWebGLCubeRenderTarget===!0,bt=K.length>1;if(bt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,o.memory.textures++),Z){N.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[$]=[];for(let dt=0;dt<x.mipmaps.length;dt++)N.__webglFramebuffer[$][dt]=i.createFramebuffer()}else N.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)N.__webglFramebuffer[$]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(bt)for(let $=0,dt=K.length;$<dt;$++){let Qt=n.get(K[$]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&ct(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let dt=K[$];N.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[$]);let Qt=r.convert(dt.format,dt.colorSpace),at=r.convert(dt.type),St=A(dt.internalFormat,Qt,at,dt.colorSpace,E.isXRRenderTarget===!0),Nt=G(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,St,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,N.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)xt(N.__webglFramebuffer[$][dt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,dt);else xt(N.__webglFramebuffer[$],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let $=0,dt=K.length;$<dt;$++){let Qt=K[$],at=n.get(Qt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Ct(i.TEXTURE_2D,Qt),xt(N.__webglFramebuffer,E,Qt,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,0),m(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,Y.__webglTexture),Ct($,x),x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)xt(N.__webglFramebuffer[dt],E,x,i.COLOR_ATTACHMENT0,$,dt);else xt(N.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,$,0);m(x)&&p($),e.unbindTexture()}E.depthBuffer&&Dt(E)}function j(E){let x=E.textures;for(let N=0,Y=x.length;N<Y;N++){let K=x[N];if(m(K)){let Z=_(E),bt=n.get(K).__webglTexture;e.bindTexture(Z,bt),p(Z),e.unbindTexture()}}}let rt=[],S=[];function nt(E){if(E.samples>0){if(ct(E)===!1){let x=E.textures,N=E.width,Y=E.height,K=i.COLOR_BUFFER_BIT,Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(E),$=x.length>1;if($)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[dt]);let Qt=n.get(x[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,K,i.NEAREST),c===!0&&(rt.length=0,S.length=0,rt.push(i.COLOR_ATTACHMENT0+dt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(rt.push(Z),S.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,S)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[dt]);let Qt=n.get(x[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function G(E){return Math.min(s.maxSamples,E.samples)}function ct(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ot(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function et(E,x){let N=E.colorSpace,Y=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==ji&&N!==Wn&&($t.getTransfer(N)===oe?(Y!==sn||K!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function B(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=W,this.setTexture2D=J,this.setTexture2DArray=z,this.setTexture3D=it,this.setTextureCube=V,this.rebindTextures=Lt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ct}function Jg(i,t){function e(n,s=Wn){let r,o=$t.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return i.BYTE;if(n===jl)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Ls)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===sn)return i.RGBA;if(n===nh)return i.LUMINANCE;if(n===ih)return i.LUMINANCE_ALPHA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===sh)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===rh)return i.RG;if(n===dc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===dr||n===pr||n===mr||n===gr)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===jo||n===$o||n===ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===na||n===ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===na)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ia)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sa||n===ra||n===oa||n===aa||n===ca||n===la||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ra)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ca)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ha)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===da)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ma)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ga)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===va||n===ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===Aa||n===Ma||n===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var za=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`,ka=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:jg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ha=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,v=new ka,m=e.getContextAttributes(),p=null,_=null,A=[],y=[],R=new ft,T=null,C=new Ee;C.viewport=new ae;let L=new Ee;L.viewport=new ae;let w=[C,L],M=new za,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let st=A[Q];return st===void 0&&(st=new gs,A[Q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Q){let st=A[Q];return st===void 0&&(st=new gs,A[Q]=st),st.getGripSpace()},this.getHand=function(Q){let st=A[Q];return st===void 0&&(st=new gs,A[Q]=st),st.getHandSpace()};function O(Q){let st=y.indexOf(Q.inputSource);if(st===-1)return;let xt=A[st];xt!==void 0&&(xt.update(Q.inputSource,Q.frame,l||o),xt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",J);for(let Q=0;Q<A.length;Q++){let st=y[Q];st!==null&&(y[Q]=null,A[Q].disconnect(st))}I=null,W=null,v.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,_=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Dn(d.framebufferWidth,d.framebufferHeight,{format:sn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,xt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Yi:Bi,xt=m.stencil?Wi:ui);let Rt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Dn(u.textureWidth,u.textureHeight,{format:sn,type:Ln,depthTexture:new Rr(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(Q){for(let st=0;st<Q.removed.length;st++){let xt=Q.removed[st],ht=y.indexOf(xt);ht>=0&&(y[ht]=null,A[ht].disconnect(xt))}for(let st=0;st<Q.added.length;st++){let xt=Q.added[st],ht=y.indexOf(xt);if(ht===-1){for(let Dt=0;Dt<A.length;Dt++)if(Dt>=y.length){y.push(xt),ht=Dt;break}else if(y[Dt]===null){y[Dt]=xt,ht=Dt;break}if(ht===-1)break}let Rt=A[ht];Rt&&Rt.connect(xt)}}let z=new P,it=new P;function V(Q,st,xt){z.setFromMatrixPosition(st.matrixWorld),it.setFromMatrixPosition(xt.matrixWorld);let ht=z.distanceTo(it),Rt=st.projectionMatrix.elements,Dt=xt.projectionMatrix.elements,Lt=Rt[14]/(Rt[10]-1),Ut=Rt[14]/(Rt[10]+1),j=(Rt[9]+1)/Rt[5],rt=(Rt[9]-1)/Rt[5],S=(Rt[8]-1)/Rt[0],nt=(Dt[8]+1)/Dt[0],G=Lt*S,ct=Lt*nt,ot=ht/(-S+nt),et=ot*-S;if(st.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(et),Q.translateZ(ot),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Rt[10]===-1)Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let B=Lt+ot,E=Ut+ot,x=G-et,N=ct+(ht-et),Y=j*Ut/E*B,K=rt*Ut/E*B;Q.projectionMatrix.makePerspective(x,N,Y,K,B,E),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function lt(Q,st){st===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(st.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let st=Q.near,xt=Q.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),M.near=L.near=C.near=st,M.far=L.far=C.far=xt,(I!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,W=M.far),C.layers.mask=Q.layers.mask|2,L.layers.mask=Q.layers.mask|4,M.layers.mask=C.layers.mask|L.layers.mask;let ht=Q.parent,Rt=M.cameras;lt(M,ht);for(let Dt=0;Dt<Rt.length;Dt++)lt(Rt[Dt],ht);Rt.length===2?V(M,C,L):M.projectionMatrix.copy(C.projectionMatrix),pt(Q,M,ht)};function pt(Q,st,xt){xt===null?Q.matrix.copy(st.matrixWorld):(Q.matrix.copy(xt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(st.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(st.projectionMatrix),Q.projectionMatrixInverse.copy(st.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ea*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let At=null;function Ct(Q,st){if(h=st.getViewerPose(l||o),g=st,h!==null){let xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ht=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,ht=!0);for(let Dt=0;Dt<xt.length;Dt++){let Lt=xt[Dt],Ut=null;if(d!==null)Ut=d.getViewport(Lt);else{let rt=f.getViewSubImage(u,Lt);Ut=rt.viewport,Dt===0&&(t.setRenderTargetTextures(_,rt.colorTexture,u.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(_))}let j=w[Dt];j===void 0&&(j=new Ee,j.layers.enable(Dt),j.viewport=new ae,w[Dt]=j),j.matrix.fromArray(Lt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Lt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Dt===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ht===!0&&M.cameras.push(j)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Dt=f.getDepthInformation(xt[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,s.renderState)}}for(let xt=0;xt<A.length;xt++){let ht=y[xt],Rt=A[xt];ht!==null&&Rt!==void 0&&Rt.update(ht,st,l||o)}At&&At(Q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let kt=new fh;kt.setAnimationLoop(Ct),this.setAnimationLoop=function(Q){At=Q},this.dispose=function(){}}},si=new fn,t0=new ge;function e0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,A,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Re&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Re&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),A=_.envMap,y=_.envMapRotation;A&&(m.envMap.value=A,si.copy(y),si.x*=-1,si.y*=-1,si.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(t0.makeRotationFromEuler(si)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=A*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Re&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,A){let y=A.program;n.uniformBlockBinding(_,y)}function l(_,A){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(_,R);let T=t.render.frame;r[_.id]!==T&&(u(_),r[_.id]=T)}function h(_){let A=f();_.__bindingPointIndex=A;let y=i.createBuffer(),R=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let A=s[_.id],y=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,C=y.length;T<C;T++){let L=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,M=L.length;w<M;w++){let I=L[w];if(d(I,T,w,R)===!0){let W=I.__offset,O=Array.isArray(I.value)?I.value:[I.value],X=0;for(let J=0;J<O.length;J++){let z=O[J],it=v(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,W+X,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,X),X+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,A,y,R){let T=_.value,C=A+"_"+y;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{let L=R[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return R[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function g(_){let A=_.uniforms,y=0,R=16;for(let C=0,L=A.length;C<L;C++){let w=Array.isArray(A[C])?A[C]:[A[C]];for(let M=0,I=w.length;M<I;M++){let W=w[M],O=Array.isArray(W.value)?W.value:[W.value];for(let X=0,J=O.length;X<J;X++){let z=O[X],it=v(z),V=y%R,lt=V%it.boundary,pt=V+lt;y+=lt,pt!==0&&R-pt<it.storage&&(y+=R-pt),W.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=y,y+=it.storage}}}let T=y%R;return T>0&&(y+=R-T),_.__size=y,_.__cache={},this}function v(_){let A={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(A.boundary=4,A.storage=4):_.isVector2?(A.boundary=8,A.storage=8):_.isVector3||_.isColor?(A.boundary=16,A.storage=12):_.isVector4?(A.boundary=16,A.storage=16):_.isMatrix3?(A.boundary=48,A.storage=48):_.isMatrix4?(A.boundary=64,A.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),A}function m(_){let A=_.target;A.removeEventListener("dispose",m);let y=o.indexOf(A.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ir=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Xn,this.toneMappingExposure=1;let y=this,R=!1,T=0,C=0,L=null,w=-1,M=null,I=new ae,W=new ae,O=null,X=new Ft(0),J=0,z=e.width,it=e.height,V=1,lt=null,pt=null,At=new ae(0,0,z,it),Ct=new ae(0,0,z,it),kt=!1,Q=new Ms,st=!1,xt=!1,ht=new ge,Rt=new ge,Dt=new P,Lt=new ae,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function rt(){return L===null?V:1}let S=n;function nt(b,U){return e.getContext(b,U)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),S===null){let U="webgl2";if(S=nt(U,b),S===null)throw nt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let G,ct,ot,et,B,E,x,N,Y,K,Z,bt,$,dt,Qt,at,St,Nt,Bt,Et,Kt,Wt,le,D;function gt(){G=new vm(S),G.init(),Wt=new Jg(S,G),ct=new fm(S,G,t,Wt),ot=new qg(S,G),ct.reverseDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),et=new Mm(S),B=new Ug,E=new Qg(S,G,ot,B,ct,Wt,et),x=new pm(y),N=new xm(y),Y=new Cf(S),le=new hm(S,Y),K=new ym(S,Y,et,le),Z=new Sm(S,K,Y,et),Bt=new bm(S,ct,E),at=new dm(B),bt=new Dg(y,x,N,G,ct,le,at),$=new e0(y,B),dt=new Fg,Qt=new Vg(G),Nt=new lm(y,x,N,ot,Z,d,c),St=new Yg(y,Z,ct),D=new n0(S,et,ct,ot),Et=new um(S,G,et),Kt=new Am(S,G,et),et.programs=bt.programs,y.capabilities=ct,y.extensions=G,y.properties=B,y.renderLists=dt,y.shadowMap=St,y.state=ot,y.info=et}gt();let q=new Ha(y,S);this.xr=q,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let b=G.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=G.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(z,it,!1))},this.getSize=function(b){return b.set(z,it)},this.setSize=function(b,U,k=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,it=U,e.width=Math.floor(b*V),e.height=Math.floor(U*V),k===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(z*V,it*V).floor()},this.setDrawingBufferSize=function(b,U,k){z=b,it=U,V=k,e.width=Math.floor(b*k),e.height=Math.floor(U*k),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(At)},this.setViewport=function(b,U,k,H){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,U,k,H),ot.viewport(I.copy(At).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Ct)},this.setScissor=function(b,U,k,H){b.isVector4?Ct.set(b.x,b.y,b.z,b.w):Ct.set(b,U,k,H),ot.scissor(W.copy(Ct).multiplyScalar(V).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(b){ot.setScissorTest(kt=b)},this.setOpaqueSort=function(b){lt=b},this.setTransparentSort=function(b){pt=b},this.getClearColor=function(b){return b.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(b=!0,U=!0,k=!0){let H=0;if(b){let F=!1;if(L!==null){let ut=L.texture.format;F=ut===pc||ut===dc||ut===fc}if(F){let ut=L.texture.type,yt=ut===Ln||ut===ui||ut===ys||ut===Wi||ut===hc||ut===uc,wt=Nt.getClearColor(),Tt=Nt.getClearAlpha(),zt=wt.r,Vt=wt.g,_t=wt.b;yt?(g[0]=zt,g[1]=Vt,g[2]=_t,g[3]=Tt,S.clearBufferuiv(S.COLOR,0,g)):(v[0]=zt,v[1]=Vt,v[2]=_t,v[3]=Tt,S.clearBufferiv(S.COLOR,0,v))}else H|=S.COLOR_BUFFER_BIT}U&&(H|=S.DEPTH_BUFFER_BIT),k&&(H|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),dt.dispose(),Qt.dispose(),B.dispose(),x.dispose(),N.dispose(),Z.dispose(),le.dispose(),D.dispose(),bt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Lc),q.removeEventListener("sessionend",Dc),jn.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=et.autoReset,U=St.enabled,k=St.autoUpdate,H=St.needsUpdate,F=St.type;gt(),et.autoReset=b,St.enabled=U,St.autoUpdate=k,St.needsUpdate=H,St.type=F}function vt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ht(b){let U=b.target;U.removeEventListener("dispose",Ht),xe(U)}function xe(b){Te(b),B.remove(b)}function Te(b){let U=B.get(b).programs;U!==void 0&&(U.forEach(function(k){bt.releaseProgram(k)}),b.isShaderMaterial&&bt.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,k,H,F,ut){U===null&&(U=Ut);let yt=F.isMesh&&F.matrixWorld.determinant()<0,wt=uu(b,U,k,H,F);ot.setMaterial(H,yt);let Tt=k.index,zt=1;if(H.wireframe===!0){if(Tt=K.getWireframeAttribute(k),Tt===void 0)return;zt=2}let Vt=k.drawRange,_t=k.attributes.position,te=Vt.start*zt,he=(Vt.start+Vt.count)*zt;ut!==null&&(te=Math.max(te,ut.start*zt),he=Math.min(he,(ut.start+ut.count)*zt)),Tt!==null?(te=Math.max(te,0),he=Math.min(he,Tt.count)):_t!=null&&(te=Math.max(te,0),he=Math.min(he,_t.count));let ue=he-te;if(ue<0||ue===1/0)return;le.setup(F,H,wt,k,Tt);let Be,ee=Et;if(Tt!==null&&(Be=Y.get(Tt),ee=Kt,ee.setIndex(Be)),F.isMesh)H.wireframe===!0?(ot.setLineWidth(H.wireframeLinewidth*rt()),ee.setMode(S.LINES)):ee.setMode(S.TRIANGLES);else if(F.isLine){let Pt=H.linewidth;Pt===void 0&&(Pt=1),ot.setLineWidth(Pt*rt()),F.isLineSegments?ee.setMode(S.LINES):F.isLineLoop?ee.setMode(S.LINE_LOOP):ee.setMode(S.LINE_STRIP)}else F.isPoints?ee.setMode(S.POINTS):F.isSprite&&ee.setMode(S.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ee.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))ee.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Pt=F._multiDrawStarts,An=F._multiDrawCounts,ne=F._multiDrawCount,$e=Tt?Y.get(Tt).bytesPerElement:1,Ai=B.get(H).currentProgram.getUniforms();for(let Ve=0;Ve<ne;Ve++)Ai.setValue(S,"_gl_DrawID",Ve),ee.render(Pt[Ve]/$e,An[Ve])}else if(F.isInstancedMesh)ee.renderInstances(te,ue,F.count);else if(k.isInstancedBufferGeometry){let Pt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,An=Math.min(k.instanceCount,Pt);ee.renderInstances(te,ue,An)}else ee.render(te,ue)};function re(b,U,k){b.transparent===!0&&b.side===Cn&&b.forceSinglePass===!1?(b.side=Re,b.needsUpdate=!0,Hs(b,U,k),b.side=Zn,b.needsUpdate=!0,Hs(b,U,k),b.side=Cn):Hs(b,U,k)}this.compile=function(b,U,k=null){k===null&&(k=b),p=Qt.get(k),p.init(U),A.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==k&&b.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let H=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ut=F.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){let wt=ut[yt];re(wt,k,F),H.add(wt)}else re(ut,k,F),H.add(ut)}),A.pop(),p=null,H},this.compileAsync=function(b,U,k=null){let H=this.compile(b,U,k);return new Promise(F=>{function ut(){if(H.forEach(function(yt){B.get(yt).currentProgram.isReady()&&H.delete(yt)}),H.size===0){F(b);return}setTimeout(ut,10)}G.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let je=null;function yn(b){je&&je(b)}function Lc(){jn.stop()}function Dc(){jn.start()}let jn=new fh;jn.setAnimationLoop(yn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(b){je=b,q.setAnimationLoop(b),b===null?jn.stop():jn.start()},q.addEventListener("sessionstart",Lc),q.addEventListener("sessionend",Dc),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,U,L),p=Qt.get(b,A.length),p.init(U),A.push(p),Rt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Q.setFromProjectionMatrix(Rt),xt=this.localClippingEnabled,st=at.init(this.clippingPlanes,xt),m=dt.get(b,_.length),m.init(),_.push(m),q.enabled===!0&&q.isPresenting===!0){let ut=y.xr.getDepthSensingMesh();ut!==null&&to(ut,U,-1/0,y.sortObjects)}to(b,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(lt,pt),j=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,j&&Nt.addToRenderList(m,b),this.info.render.frame++,st===!0&&at.beginShadows();let k=p.state.shadowsArray;St.render(k,b,U),st===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){let ut=U.cameras;if(F.length>0)for(let yt=0,wt=ut.length;yt<wt;yt++){let Tt=ut[yt];Nc(H,F,b,Tt)}j&&Nt.render(b);for(let yt=0,wt=ut.length;yt<wt;yt++){let Tt=ut[yt];Uc(m,b,Tt,Tt.viewport)}}else F.length>0&&Nc(H,F,b,U),j&&Nt.render(b),Uc(m,b,U);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(y,b,U),le.resetDefaultState(),w=-1,M=null,A.pop(),A.length>0?(p=A[A.length-1],st===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function to(b,U,k,H){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Q.intersectsSprite(b)){H&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Rt);let yt=Z.update(b),wt=b.material;wt.visible&&m.push(b,yt,wt,k,Lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Q.intersectsObject(b))){let yt=Z.update(b),wt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Lt.copy(yt.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(Rt)),Array.isArray(wt)){let Tt=yt.groups;for(let zt=0,Vt=Tt.length;zt<Vt;zt++){let _t=Tt[zt],te=wt[_t.materialIndex];te&&te.visible&&m.push(b,yt,te,k,Lt.z,_t)}}else wt.visible&&m.push(b,yt,wt,k,Lt.z,null)}}let ut=b.children;for(let yt=0,wt=ut.length;yt<wt;yt++)to(ut[yt],U,k,H)}function Uc(b,U,k,H){let F=b.opaque,ut=b.transmissive,yt=b.transparent;p.setupLightsView(k),st===!0&&at.setGlobalState(y.clippingPlanes,k),H&&ot.viewport(I.copy(H)),F.length>0&&ks(F,U,k),ut.length>0&&ks(ut,U,k),yt.length>0&&ks(yt,U,k),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Nc(b,U,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Dn(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?Ls:Ln,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let ut=p.state.transmissionRenderTarget[H.id],yt=H.viewport||I;ut.setSize(yt.z,yt.w);let wt=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(X),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),j&&Nt.render(k);let Tt=y.toneMapping;y.toneMapping=Xn;let zt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),st===!0&&at.setGlobalState(y.clippingPlanes,H),ks(b,k,H),E.updateMultisampleRenderTarget(ut),E.updateRenderTargetMipmap(ut),G.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let _t=0,te=U.length;_t<te;_t++){let he=U[_t],ue=he.object,Be=he.geometry,ee=he.material,Pt=he.group;if(ee.side===Cn&&ue.layers.test(H.layers)){let An=ee.side;ee.side=Re,ee.needsUpdate=!0,Fc(ue,k,H,Be,ee,Pt),ee.side=An,ee.needsUpdate=!0,Vt=!0}}Vt===!0&&(E.updateMultisampleRenderTarget(ut),E.updateRenderTargetMipmap(ut))}y.setRenderTarget(wt),y.setClearColor(X,J),zt!==void 0&&(H.viewport=zt),y.toneMapping=Tt}function ks(b,U,k){let H=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ut=b.length;F<ut;F++){let yt=b[F],wt=yt.object,Tt=yt.geometry,zt=H===null?yt.material:H,Vt=yt.group;wt.layers.test(k.layers)&&Fc(wt,U,k,Tt,zt,Vt)}}function Fc(b,U,k,H,F,ut){b.onBeforeRender(y,U,k,H,F,ut),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(y,U,k,H,b,ut),F.transparent===!0&&F.side===Cn&&F.forceSinglePass===!1?(F.side=Re,F.needsUpdate=!0,y.renderBufferDirect(k,U,H,F,b,ut),F.side=Zn,F.needsUpdate=!0,y.renderBufferDirect(k,U,H,F,b,ut),F.side=Cn):y.renderBufferDirect(k,U,H,F,b,ut),b.onAfterRender(y,U,k,H,F,ut)}function Hs(b,U,k){U.isScene!==!0&&(U=Ut);let H=B.get(b),F=p.state.lights,ut=p.state.shadowsArray,yt=F.state.version,wt=bt.getParameters(b,F.state,ut,U,k),Tt=bt.getProgramCacheKey(wt),zt=H.programs;H.environment=b.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(b.isMeshStandardMaterial?N:x).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,zt===void 0&&(b.addEventListener("dispose",Ht),zt=new Map,H.programs=zt);let Vt=zt.get(Tt);if(Vt!==void 0){if(H.currentProgram===Vt&&H.lightsStateVersion===yt)return Bc(b,wt),Vt}else wt.uniforms=bt.getUniforms(b),b.onBeforeCompile(wt,y),Vt=bt.acquireProgram(wt,Tt),zt.set(Tt,Vt),H.uniforms=wt.uniforms;let _t=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(_t.clippingPlanes=at.uniform),Bc(b,wt),H.needsLights=du(b),H.lightsStateVersion=yt,H.needsLights&&(_t.ambientLightColor.value=F.state.ambient,_t.lightProbe.value=F.state.probe,_t.directionalLights.value=F.state.directional,_t.directionalLightShadows.value=F.state.directionalShadow,_t.spotLights.value=F.state.spot,_t.spotLightShadows.value=F.state.spotShadow,_t.rectAreaLights.value=F.state.rectArea,_t.ltc_1.value=F.state.rectAreaLTC1,_t.ltc_2.value=F.state.rectAreaLTC2,_t.pointLights.value=F.state.point,_t.pointLightShadows.value=F.state.pointShadow,_t.hemisphereLights.value=F.state.hemi,_t.directionalShadowMap.value=F.state.directionalShadowMap,_t.directionalShadowMatrix.value=F.state.directionalShadowMatrix,_t.spotShadowMap.value=F.state.spotShadowMap,_t.spotLightMatrix.value=F.state.spotLightMatrix,_t.spotLightMap.value=F.state.spotLightMap,_t.pointShadowMap.value=F.state.pointShadowMap,_t.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Vt,H.uniformsList=null,Vt}function Oc(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=ki.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Bc(b,U){let k=B.get(b);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function uu(b,U,k,H,F){U.isScene!==!0&&(U=Ut),E.resetTextureUnits();let ut=U.fog,yt=H.isMeshStandardMaterial?U.environment:null,wt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ji,Tt=(H.isMeshStandardMaterial?N:x).get(H.envMap||yt),zt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Vt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),_t=!!k.morphAttributes.position,te=!!k.morphAttributes.normal,he=!!k.morphAttributes.color,ue=Xn;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ue=y.toneMapping);let Be=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ee=Be!==void 0?Be.length:0,Pt=B.get(H),An=p.state.lights;if(st===!0&&(xt===!0||b!==M)){let qe=b===M&&H.id===w;at.setState(H,b,qe)}let ne=!1;H.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==An.state.version||Pt.outputColorSpace!==wt||F.isBatchedMesh&&Pt.batching===!1||!F.isBatchedMesh&&Pt.batching===!0||F.isBatchedMesh&&Pt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pt.instancing===!1||!F.isInstancedMesh&&Pt.instancing===!0||F.isSkinnedMesh&&Pt.skinning===!1||!F.isSkinnedMesh&&Pt.skinning===!0||F.isInstancedMesh&&Pt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pt.instancingMorph===!1&&F.morphTexture!==null||Pt.envMap!==Tt||H.fog===!0&&Pt.fog!==ut||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==at.numPlanes||Pt.numIntersection!==at.numIntersection)||Pt.vertexAlphas!==zt||Pt.vertexTangents!==Vt||Pt.morphTargets!==_t||Pt.morphNormals!==te||Pt.morphColors!==he||Pt.toneMapping!==ue||Pt.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Pt.__version=H.version);let $e=Pt.currentProgram;ne===!0&&($e=Hs(H,U,F));let Ai=!1,Ve=!1,os=!1,fe=$e.getUniforms(),ln=Pt.uniforms;if(ot.useProgram($e.program)&&(Ai=!0,Ve=!0,os=!0),H.id!==w&&(w=H.id,Ve=!0),Ai||M!==b){ot.buffers.depth.getReversed()?(ht.copy(b.projectionMatrix),cf(ht),lf(ht),fe.setValue(S,"projectionMatrix",ht)):fe.setValue(S,"projectionMatrix",b.projectionMatrix),fe.setValue(S,"viewMatrix",b.matrixWorldInverse);let Fn=fe.map.cameraPosition;Fn!==void 0&&Fn.setValue(S,Dt.setFromMatrixPosition(b.matrixWorld)),ct.logarithmicDepthBuffer&&fe.setValue(S,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&fe.setValue(S,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Ve=!0,os=!0)}if(F.isSkinnedMesh){fe.setOptional(S,F,"bindMatrix"),fe.setOptional(S,F,"bindMatrixInverse");let qe=F.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),fe.setValue(S,"boneTexture",qe.boneTexture,E))}F.isBatchedMesh&&(fe.setOptional(S,F,"batchingTexture"),fe.setValue(S,"batchingTexture",F._matricesTexture,E),fe.setOptional(S,F,"batchingIdTexture"),fe.setValue(S,"batchingIdTexture",F._indirectTexture,E),fe.setOptional(S,F,"batchingColorTexture"),F._colorsTexture!==null&&fe.setValue(S,"batchingColorTexture",F._colorsTexture,E));let as=k.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&Bt.update(F,k,$e),(Ve||Pt.receiveShadow!==F.receiveShadow)&&(Pt.receiveShadow=F.receiveShadow,fe.setValue(S,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ln.envMap.value=Tt,ln.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(ln.envMapIntensity.value=U.environmentIntensity),Ve&&(fe.setValue(S,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&fu(ln,os),ut&&H.fog===!0&&$.refreshFogUniforms(ln,ut),$.refreshMaterialUniforms(ln,H,V,it,p.state.transmissionRenderTarget[b.id]),ki.upload(S,Oc(Pt),ln,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ki.upload(S,Oc(Pt),ln,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&fe.setValue(S,"center",F.center),fe.setValue(S,"modelViewMatrix",F.modelViewMatrix),fe.setValue(S,"normalMatrix",F.normalMatrix),fe.setValue(S,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let qe=H.uniformsGroups;for(let Fn=0,On=qe.length;Fn<On;Fn++){let zc=qe[Fn];D.update(zc,$e),D.bind(zc,$e)}}return $e}function fu(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function du(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,U,k){B.get(b.texture).__webglTexture=U,B.get(b.depthTexture).__webglTexture=k;let H=B.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||G.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){let k=B.get(b);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,k=0){L=b,T=U,C=k;let H=!0,F=null,ut=!1,yt=!1;if(b){let Tt=B.get(b);if(Tt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(S.FRAMEBUFFER,null),H=!1;else if(Tt.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(Tt.__hasExternalTextures)E.rebindTextures(b,B.get(b.texture).__webglTexture,B.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let _t=b.depthTexture;if(Tt.__boundDepthTexture!==_t){if(_t!==null&&B.has(_t)&&(b.width!==_t.image.width||b.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}let zt=b.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(yt=!0);let Vt=B.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?F=Vt[U][k]:F=Vt[U],ut=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?F=B.get(b).__webglMultisampledFramebuffer:Array.isArray(Vt)?F=Vt[k]:F=Vt,I.copy(b.viewport),W.copy(b.scissor),O=b.scissorTest}else I.copy(At).multiplyScalar(V).floor(),W.copy(Ct).multiplyScalar(V).floor(),O=kt;if(ot.bindFramebuffer(S.FRAMEBUFFER,F)&&H&&ot.drawBuffers(b,F),ot.viewport(I),ot.scissor(W),ot.setScissorTest(O),ut){let Tt=B.get(b.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+U,Tt.__webglTexture,k)}else if(yt){let Tt=B.get(b.texture),zt=U||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,Tt.__webglTexture,k||0,zt)}w=-1},this.readRenderTargetPixels=function(b,U,k,H,F,ut,yt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=B.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){ot.bindFramebuffer(S.FRAMEBUFFER,wt);try{let Tt=b.texture,zt=Tt.format,Vt=Tt.type;if(!ct.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-H&&k>=0&&k<=b.height-F&&S.readPixels(U,k,H,F,Wt.convert(zt),Wt.convert(Vt),ut)}finally{let Tt=L!==null?B.get(L).__webglFramebuffer:null;ot.bindFramebuffer(S.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(b,U,k,H,F,ut,yt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=B.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){let Tt=b.texture,zt=Tt.format,Vt=Tt.type;if(!ct.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-H&&k>=0&&k<=b.height-F){ot.bindFramebuffer(S.FRAMEBUFFER,wt);let _t=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,_t),S.bufferData(S.PIXEL_PACK_BUFFER,ut.byteLength,S.STREAM_READ),S.readPixels(U,k,H,F,Wt.convert(zt),Wt.convert(Vt),0);let te=L!==null?B.get(L).__webglFramebuffer:null;ot.bindFramebuffer(S.FRAMEBUFFER,te);let he=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await af(S,he,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,_t),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,ut),S.deleteBuffer(_t),S.deleteSync(he),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,k=0){b.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);let H=Math.pow(2,-k),F=Math.floor(b.image.width*H),ut=Math.floor(b.image.height*H),yt=U!==null?U.x:0,wt=U!==null?U.y:0;E.setTexture2D(b,0),S.copyTexSubImage2D(S.TEXTURE_2D,k,0,0,yt,wt,F,ut),ot.unbindTexture()},this.copyTextureToTexture=function(b,U,k=null,H=null,F=0){b.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],U=arguments[2],F=arguments[3]||0,k=null);let ut,yt,wt,Tt,zt,Vt,_t,te,he,ue=b.isCompressedTexture?b.mipmaps[F]:b.image;k!==null?(ut=k.max.x-k.min.x,yt=k.max.y-k.min.y,wt=k.isBox3?k.max.z-k.min.z:1,Tt=k.min.x,zt=k.min.y,Vt=k.isBox3?k.min.z:0):(ut=ue.width,yt=ue.height,wt=ue.depth||1,Tt=0,zt=0,Vt=0),H!==null?(_t=H.x,te=H.y,he=H.z):(_t=0,te=0,he=0);let Be=Wt.convert(U.format),ee=Wt.convert(U.type),Pt;U.isData3DTexture?(E.setTexture3D(U,0),Pt=S.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Pt=S.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Pt=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,U.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,U.unpackAlignment);let An=S.getParameter(S.UNPACK_ROW_LENGTH),ne=S.getParameter(S.UNPACK_IMAGE_HEIGHT),$e=S.getParameter(S.UNPACK_SKIP_PIXELS),Ai=S.getParameter(S.UNPACK_SKIP_ROWS),Ve=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,ue.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ue.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Tt),S.pixelStorei(S.UNPACK_SKIP_ROWS,zt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Vt);let os=b.isDataArrayTexture||b.isData3DTexture,fe=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let ln=B.get(b),as=B.get(U),qe=B.get(ln.__renderTarget),Fn=B.get(as.__renderTarget);ot.bindFramebuffer(S.READ_FRAMEBUFFER,qe.__webglFramebuffer),ot.bindFramebuffer(S.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let On=0;On<wt;On++)os&&S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,B.get(b).__webglTexture,F,Vt+On),b.isDepthTexture?(fe&&S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,B.get(U).__webglTexture,F,he+On),S.blitFramebuffer(Tt,zt,ut,yt,_t,te,ut,yt,S.DEPTH_BUFFER_BIT,S.NEAREST)):fe?S.copyTexSubImage3D(Pt,F,_t,te,he+On,Tt,zt,ut,yt):S.copyTexSubImage2D(Pt,F,_t,te,he+On,Tt,zt,ut,yt);ot.bindFramebuffer(S.READ_FRAMEBUFFER,null),ot.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else fe?b.isDataTexture||b.isData3DTexture?S.texSubImage3D(Pt,F,_t,te,he,ut,yt,wt,Be,ee,ue.data):U.isCompressedArrayTexture?S.compressedTexSubImage3D(Pt,F,_t,te,he,ut,yt,wt,Be,ue.data):S.texSubImage3D(Pt,F,_t,te,he,ut,yt,wt,Be,ee,ue):b.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,F,_t,te,ut,yt,Be,ee,ue.data):b.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,F,_t,te,ue.width,ue.height,Be,ue.data):S.texSubImage2D(S.TEXTURE_2D,F,_t,te,ut,yt,Be,ee,ue);S.pixelStorei(S.UNPACK_ROW_LENGTH,An),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ne),S.pixelStorei(S.UNPACK_SKIP_PIXELS,$e),S.pixelStorei(S.UNPACK_SKIP_ROWS,Ai),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Ve),F===0&&U.generateMipmaps&&S.generateMipmap(Pt),ot.unbindTexture()},this.copyTextureToTexture3D=function(b,U,k=null,H=null,F=0){return b.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,b=arguments[2],U=arguments[3],F=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,k,H,F)},this.initRenderTarget=function(b){B.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),ot.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,ot.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var Qi=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var mn=class extends Ye{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ft:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],o=[],a=new P,c=new ge;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},bs=class extends Qe{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Va=class extends bs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var lr=new P,Do=new gc,Uo=new gc,No=new gc,Nn=class extends Qe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(lr.subVectors(s[0],s[1]).add(s[0]),l=lr);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Do.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,v,m),Uo.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,v,m),No.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Do.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Uo.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),No.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Do.calc(c),Uo.calc(c),No.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function i0(i,t){let e=1-i;return e*e*t}function s0(i,t){return 2*(1-i)*i*t}function r0(i,t){return i*i*t}function xs(i,t,e,n){return i0(i,t)+s0(i,e)+r0(i,n)}function o0(i,t){let e=1-i;return e*e*e*t}function a0(i,t){let e=1-i;return 3*e*e*i*t}function c0(i,t){return 3*(1-i)*i*i*t}function l0(i,t){return i*i*i*t}function vs(i,t,e,n,s){return o0(i,t)+a0(i,e)+c0(i,n)+l0(i,s)}var Pr=class extends Qe{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,s.x,r.x,o.x,a.x),vs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Qe{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vs(t,s.x,r.x,o.x,a.x),vs(t,s.y,r.y,o.y,a.y),vs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lr=class extends Qe{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Qe{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Qe{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xs(t,s.x,r.x,o.x),xs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends Qe{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xs(t,s.x,r.x,o.x),xs(t,s.y,r.y,o.y),xs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends Qe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Hl(a,c.x,l.x,h.x,f.x),Hl(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Fr=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:Nn,CubicBezierCurve:Pr,CubicBezierCurve3:Ga,EllipseCurve:bs,LineCurve:Lr,LineCurve3:Wa,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Ur,SplineCurve:Nr}),Ya=class extends Qe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fr[s.type]().fromJSON(s))}return this}},Ss=class extends Ya{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lr(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Dr(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Pr(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Nr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new bs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xa=class i extends Ue{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new P,u=new ft,d=new P,g=new P,v=new P,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){let A=n+_*h*s,y=Math.sin(A),R=Math.cos(A);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*y,f.y=t[T].y,f.z=t[T].x*R,o.push(f.x,f.y,f.z),u.x=_/e,u.y=T/(t.length-1),a.push(u.x,u.y);let C=c[3*T+0]*y,L=c[3*T+1],w=c[3*T+0]*R;l.push(C,L,w)}}for(let _=0;_<e;_++)for(let A=0;A<t.length-1;A++){let y=A+_*t.length,R=y,T=y+t.length,C=y+t.length+1,L=y+1;r.push(R,T,L),r.push(C,L,T)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Es=class i extends Xa{constructor(t=1,e=1,n=4,s=8){let r=new Ss;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var pi=class extends Ss{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ss().fromJSON(s))}return this}},h0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,u,d;if(n&&(r=m0(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return ws(r,o,e,a,c,d,0),o}};function xh(i,t,e,n,s){let r,o;if(s===T0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Vl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Vl(r,i[r],i[r+1],o);return o&&Yr(o,o.next)&&(_s(o),o=o.next),o}function mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yr(e,e.next)||me(e.prev,e,e.next)===0)){if(_s(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ws(i,t,e,n,s,r,o){if(!i)return;!o&&r&&A0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?f0(i,n,s,r):u0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),_s(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=d0(mi(i),t,e),ws(i,t,e,n,s,r,2)):o===2&&p0(i,t,e,n,s,r):ws(mi(i),t,e,n,s,r,1);break}}}function u0(i){let t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Fi(s,a,r,c,o,l,g.x,g.y)&&me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function f0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(me(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<f?h<u?h:u:f<u?f:u,v=a>c?a>l?a:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,p=qa(d,g,t,e,n),_=qa(v,m,t,e,n),A=i.prevZ,y=i.nextZ;for(;A&&A.z>=p&&y&&y.z<=_;){if(A.x>=d&&A.x<=v&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&Fi(a,h,c,f,l,u,A.x,A.y)&&me(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Fi(a,h,c,f,l,u,y.x,y.y)&&me(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=p;){if(A.x>=d&&A.x<=v&&A.y>=g&&A.y<=m&&A!==s&&A!==o&&Fi(a,h,c,f,l,u,A.x,A.y)&&me(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Fi(a,h,c,f,l,u,y.x,y.y)&&me(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function d0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Yr(s,r)&&vh(s,n,n.next,r)&&Ts(s,r)&&Ts(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),_s(n),_s(n.next),n=i=r),n=n.next}while(n!==i);return mi(n)}function p0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&S0(o,a)){let c=yh(o,a);o=mi(o,o.next),c=mi(c,c.next),ws(o,t,e,n,s,r,0),ws(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function m0(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=xh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(b0(l));for(s.sort(g0),r=0;r<s.length;r++)e=x0(s[r],e);return e}function g0(i,t){return i.x-t.x}function x0(i,t){let e=v0(i,t);if(!e)return t;let n=yh(e,i);return mi(n,n.next),mi(e,e.next)}function v0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Fi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Ts(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&y0(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function y0(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function A0(i,t,e,n){let s=i;do s.z===0&&(s.z=qa(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function qa(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function b0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function S0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!E0(i,t)&&(Ts(i,t)&&Ts(t,i)&&w0(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Yr(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yr(i,t){return i.x===t.x&&i.y===t.y}function vh(i,t,e,n){let s=ur(me(i,t,e)),r=ur(me(i,t,n)),o=ur(me(e,n,i)),a=ur(me(e,n,t));return!!(s!==r&&o!==a||s===0&&hr(i,e,t)||r===0&&hr(i,n,t)||o===0&&hr(e,i,n)||a===0&&hr(e,t,n))}function hr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ur(i){return i>0?1:i<0?-1:0}function E0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ts(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function w0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yh(i,t){let e=new Za(i.i,i.x,i.y),n=new Za(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vl(i,t,e,n){let s=new Za(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Za(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function T0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gl(t),Wl(n,t);let o=t.length;e.forEach(Gl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Wl(n,e[c]);let a=h0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Gl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Cs=class i extends Ue{constructor(t=new pi([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:_0,A,y=!1,R,T,C,L;p&&(A=p.getSpacedPoints(h),y=!0,u=!1,R=p.computeFrenetFrames(h,!1),T=new P,C=new P,L=new P),u||(m=0,d=0,g=0,v=0);let w=a.extractPoints(l),M=w.shape,I=w.holes;if(!qn.isClockWise(M)){M=M.reverse();for(let j=0,rt=I.length;j<rt;j++){let S=I[j];qn.isClockWise(S)&&(I[j]=S.reverse())}}let O=qn.triangulateShape(M,I),X=M;for(let j=0,rt=I.length;j<rt;j++){let S=I[j];M=M.concat(S)}function J(j,rt,S){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(rt,S)}let z=M.length,it=O.length;function V(j,rt,S){let nt,G,ct,ot=j.x-rt.x,et=j.y-rt.y,B=S.x-j.x,E=S.y-j.y,x=ot*ot+et*et,N=ot*E-et*B;if(Math.abs(N)>Number.EPSILON){let Y=Math.sqrt(x),K=Math.sqrt(B*B+E*E),Z=rt.x-et/Y,bt=rt.y+ot/Y,$=S.x-E/K,dt=S.y+B/K,Qt=(($-Z)*E-(dt-bt)*B)/(ot*E-et*B);nt=Z+ot*Qt-j.x,G=bt+et*Qt-j.y;let at=nt*nt+G*G;if(at<=2)return new ft(nt,G);ct=Math.sqrt(at/2)}else{let Y=!1;ot>Number.EPSILON?B>Number.EPSILON&&(Y=!0):ot<-Number.EPSILON?B<-Number.EPSILON&&(Y=!0):Math.sign(et)===Math.sign(E)&&(Y=!0),Y?(nt=-et,G=ot,ct=Math.sqrt(x)):(nt=ot,G=et,ct=Math.sqrt(x/2))}return new ft(nt/ct,G/ct)}let lt=[];for(let j=0,rt=X.length,S=rt-1,nt=j+1;j<rt;j++,S++,nt++)S===rt&&(S=0),nt===rt&&(nt=0),lt[j]=V(X[j],X[S],X[nt]);let pt=[],At,Ct=lt.concat();for(let j=0,rt=I.length;j<rt;j++){let S=I[j];At=[];for(let nt=0,G=S.length,ct=G-1,ot=nt+1;nt<G;nt++,ct++,ot++)ct===G&&(ct=0),ot===G&&(ot=0),At[nt]=V(S[nt],S[ct],S[ot]);pt.push(At),Ct=Ct.concat(At)}for(let j=0;j<m;j++){let rt=j/m,S=d*Math.cos(rt*Math.PI/2),nt=g*Math.sin(rt*Math.PI/2)+v;for(let G=0,ct=X.length;G<ct;G++){let ot=J(X[G],lt[G],nt);ht(ot.x,ot.y,-S)}for(let G=0,ct=I.length;G<ct;G++){let ot=I[G];At=pt[G];for(let et=0,B=ot.length;et<B;et++){let E=J(ot[et],At[et],nt);ht(E.x,E.y,-S)}}}let kt=g+v;for(let j=0;j<z;j++){let rt=u?J(M[j],Ct[j],kt):M[j];y?(C.copy(R.normals[0]).multiplyScalar(rt.x),T.copy(R.binormals[0]).multiplyScalar(rt.y),L.copy(A[0]).add(C).add(T),ht(L.x,L.y,L.z)):ht(rt.x,rt.y,0)}for(let j=1;j<=h;j++)for(let rt=0;rt<z;rt++){let S=u?J(M[rt],Ct[rt],kt):M[rt];y?(C.copy(R.normals[j]).multiplyScalar(S.x),T.copy(R.binormals[j]).multiplyScalar(S.y),L.copy(A[j]).add(C).add(T),ht(L.x,L.y,L.z)):ht(S.x,S.y,f/h*j)}for(let j=m-1;j>=0;j--){let rt=j/m,S=d*Math.cos(rt*Math.PI/2),nt=g*Math.sin(rt*Math.PI/2)+v;for(let G=0,ct=X.length;G<ct;G++){let ot=J(X[G],lt[G],nt);ht(ot.x,ot.y,f+S)}for(let G=0,ct=I.length;G<ct;G++){let ot=I[G];At=pt[G];for(let et=0,B=ot.length;et<B;et++){let E=J(ot[et],At[et],nt);y?ht(E.x,E.y+A[h-1].y,A[h-1].x+S):ht(E.x,E.y,f+S)}}}Q(),st();function Q(){let j=s.length/3;if(u){let rt=0,S=z*rt;for(let nt=0;nt<it;nt++){let G=O[nt];Rt(G[2]+S,G[1]+S,G[0]+S)}rt=h+m*2,S=z*rt;for(let nt=0;nt<it;nt++){let G=O[nt];Rt(G[0]+S,G[1]+S,G[2]+S)}}else{for(let rt=0;rt<it;rt++){let S=O[rt];Rt(S[2],S[1],S[0])}for(let rt=0;rt<it;rt++){let S=O[rt];Rt(S[0]+z*h,S[1]+z*h,S[2]+z*h)}}n.addGroup(j,s.length/3-j,0)}function st(){let j=s.length/3,rt=0;xt(X,rt),rt+=X.length;for(let S=0,nt=I.length;S<nt;S++){let G=I[S];xt(G,rt),rt+=G.length}n.addGroup(j,s.length/3-j,1)}function xt(j,rt){let S=j.length;for(;--S>=0;){let nt=S,G=S-1;G<0&&(G=j.length-1);for(let ct=0,ot=h+m*2;ct<ot;ct++){let et=z*ct,B=z*(ct+1),E=rt+nt+et,x=rt+G+et,N=rt+G+B,Y=rt+nt+B;Dt(E,x,N,Y)}}}function ht(j,rt,S){c.push(j),c.push(rt),c.push(S)}function Rt(j,rt,S){Lt(j),Lt(rt),Lt(S);let nt=s.length/3,G=_.generateTopUV(n,s,nt-3,nt-2,nt-1);Ut(G[0]),Ut(G[1]),Ut(G[2])}function Dt(j,rt,S,nt){Lt(j),Lt(rt),Lt(nt),Lt(rt),Lt(S),Lt(nt);let G=s.length/3,ct=_.generateSideWallUV(n,s,G-6,G-3,G-2,G-1);Ut(ct[0]),Ut(ct[1]),Ut(ct[3]),Ut(ct[1]),Ut(ct[2]),Ut(ct[3])}function Lt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function Ut(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return C0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fr[s.type]().fromJSON(s)),new i(n,t.options)}},_0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(a,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ft(o,1-c),new ft(l,1-f),new ft(u,1-g),new ft(v,1-p)]:[new ft(a,1-c),new ft(h,1-f),new ft(d,1-g),new ft(m,1-p)]}};function C0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Or=class i extends Ue{constructor(t=new pi([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(o,2));function l(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,g=u.holes;qn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];qn.isClockWise(_)===!0&&(g[m]=_.reverse())}let v=qn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){let _=v[m],A=_[0]+f,y=_[1]+f,R=_[2]+f;n.push(A,y,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return R0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function R0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var gn=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new P,u=new P,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let _=[],A=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let T=R/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+A*a),f.y=t*Math.cos(o+A*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+A*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(T+y,1-A),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let A=h[p][_+1],y=h[p][_],R=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&d.push(A,y,T),(p!==n-1||c<Math.PI)&&d.push(y,R,T)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rs=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,f=new P,u=new P;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Kn=class i extends Ue{constructor(t=new Ur(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new ft,h=new P,f=[],u=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(d,2));function v(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),_(),p()}function m(A){h=t.getPointAt(A/e,h);let y=o.normals[A],R=o.binormals[A];for(let T=0;T<=s;T++){let C=T/s*Math.PI*2,L=Math.sin(C),w=-Math.cos(C);c.x=w*y.x+L*R.x,c.y=w*y.y+L*R.y,c.z=w*y.z+L*R.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let A=1;A<=e;A++)for(let y=1;y<=s;y++){let R=(s+1)*(A-1)+(y-1),T=(s+1)*A+(y-1),C=(s+1)*A+y,L=(s+1)*(A-1)+y;g.push(R,T,L),g.push(T,C,L)}}function _(){for(let A=0;A<=e;A++)for(let y=0;y<=s;y++)l.x=A/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ji=class extends fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},on=class extends Ji{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function fr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function I0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,a=2*e-n;break;case qc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xc:o=t,c=2*n-e;break;case qc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,A=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+_*o[l+R]+A*o[c+R]+y*o[f+R];return r}},Ja=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Ka=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return io}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&I0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===io,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Sa;var gi=class extends an{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=vr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends an{};ja.prototype.ValueTypeName="color";var $a=class extends an{};$a.prototype.ValueTypeName="number";var tc=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Jn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Br=class extends an{InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends an{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=vr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends an{};ec.prototype.ValueTypeName="vector";var nc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},P0=new nc,ic=class{constructor(t){this.manager=t!==void 0?t:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zr=class extends Is{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fo=new ge,Yl=new P,Xl=new P,kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yl),Xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xl),e.updateMatrixWorld(),Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ql=new ge,ds=new P,Oo=new P,sc=class extends kr{constructor(){super(new Ee(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ds.setFromMatrixPosition(t.matrixWorld),n.position.copy(ds),Oo.copy(n.position),Oo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Oo),n.updateMatrixWorld(),s.makeTranslation(-ds.x,-ds.y,-ds.z),ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ql)}},Hr=class extends Is{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},rc=class extends kr{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends Is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new rc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xc="\\[\\]\\.:\\/",L0=new RegExp("["+xc+"]","g"),vc="[^"+xc+"]",D0="[^"+xc.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",vc),N0=/(WCOD+)?/.source.replace("WCOD",D0),F0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),B0=new RegExp("^"+U0+N0+F0+O0+"$"),z0=["material","materials","bones","map"],oc=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(t){let e=B0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=oc;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var qr=2048,Xr=qr/2.24,k0={person:[[[.5,.02],[.68,.1],[.64,.24],[.5,.29],[.36,.22],[.34,.1],[.5,.02]],[[.36,.1],[.52,.13],[.68,.1]],[[.44,.29],[.24,.4],[.2,.62],[.1,.78]],[[.58,.29],[.76,.42],[.72,.66]],[[.32,.42],[.36,.68],[.3,1],[.24,1.22]],[[.68,.44],[.62,.7],[.66,1],[.62,1.22]],[[.36,.68],[.5,.72],[.62,.7]],[[.5,.74],[.47,1],[.44,1.22]],[[.24,1.22],[.44,1.24],[.62,1.22],[.74,1.24]]],leaf:[[[.02,.3],[.25,.04],[.62,.06],[.98,.4],[.7,.58],[.3,.6],[.02,.3]],[[.02,.3],[.4,.32],[.98,.4]],[[.26,.31],[.36,.12]],[[.46,.33],[.58,.12]],[[.66,.35],[.76,.2]],[[.3,.32],[.4,.54]],[[.52,.34],[.62,.54]]],rings:[[[.3,.3],[.52,.08],[.74,.3],[.52,.52],[.3,.3]],[[.12,.72],[.26,.58],[.4,.72],[.26,.86],[.12,.72]],[[.74,.3],[.94,.2]]],sail:[[[.1,1],[.5,.02],[.62,.95],[.1,1]],[[.5,.02],[.86,.62],[.62,.95]],[[.3,.6],[.56,.56]]],lamp:[[[.02,.2],[.2,.3],[.34,.52],[.62,.56],[.78,.36],[.6,.24],[.36,.26],[.2,.3]],[[.42,.25],[.5,.1],[.58,.24]],[[.5,.1],[.5,.02]],[[.76,.38],[.98,.3],[.94,.52],[.7,.5]],[[.4,.55],[.34,.7],[.66,.7],[.58,.56]]],hands:[[[.06,.9],[.1,.45],[.3,.12],[.42,.06],[.44,.3],[.36,.62],[.34,.95]],[[.94,.9],[.9,.45],[.7,.12],[.58,.06],[.56,.3],[.64,.62],[.66,.95]],[[.44,.3],[.5,.22],[.56,.3]],[[.06,.9],[.2,.98],[.34,.95]],[[.66,.95],[.8,.98],[.94,.9]],[[.2,.4],[.3,.3]],[[.8,.4],[.7,.3]]],word:[[[0,.5],[.12,.1],[.2,.5],[.3,.2],[.4,.5],[.5,.25],[.62,.5],[.74,.2],[1,.45]]]},H0=[["word",-.46,2.86,.1,.5],["person",-.5,2.76,.15,.2],["rings",-.44,2.55,.08,0],["leaf",-.6,2.27,.13,.15],["sail",-.615,2.02,.07,.1],["rings",.45,2.6,.075,.3],["lamp",.59,2.24,.13,-.1],["hands",.615,2.07,.115,-.05]],V0=[["leaf",.5,2.66,.12,.4],["sail",-.52,2.6,.1,0]];function Ah(i){let t=e=>{let n=document.createElement("canvas");n.width=n.height=qr;let s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,qr,qr),s.strokeStyle="rgba(52,62,74,.78)",s.lineCap=s.lineJoin="round";for(let[o,a,c,l,h]of e){let f=l*Xr;s.save(),s.translate((a+1.12)*Xr,(3.64-c)*Xr),s.rotate(h),s.translate(-f/2,0),s.lineWidth=.0072*Xr;for(let u of k0[o]){s.beginPath(),s.moveTo(u[0][0]*f,u[0][1]*f);for(let d=1;d<u.length-1;d++){let g=d===u.length-2?u[d+1]:[(u[d][0]+u[d+1][0])/2,(u[d][1]+u[d+1][1])/2];s.quadraticCurveTo(u[d][0]*f,u[d][1]*f,g[0]*f,g[1]*f)}u.length===2&&s.lineTo(u[1][0]*f,u[1][1]*f),s.stroke()}s.restore()}let r=new mn(n);return r.colorSpace=ye,r.anisotropy=8,r};return{front:t(H0),back:t(V0)}}var Zr=class extends Qi{constructor(){super();let t=new di;t.deleteAttribute("uv");let e=new Ji({side:Re}),n=new Ji,s=new Hr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ot(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ot(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ot(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new Ot(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Ot(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new Ot(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new Ot(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new Ot(t,ns(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new Ot(t,ns(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Ot(t,ns(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new Ot(t,ns(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new Ot(t,ns(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Ot(t,ns(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ns(i){let t=new dn;return t.color.setScalar(i),t}var ie=(i,t,e)=>i+(t-i)*e,jt=(i,t=0,e=1)=>i<t?t:i>e?e:i,yc=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},He=(i,t,e)=>-yc(-i,-t,e),se=class{constructor(t,e,n){this.lo=t,this.h=n,this.n=t.map((s,r)=>Math.ceil((e[r]-s)/n)+1),this.d=new Float32Array(this.n[0]*this.n[1]*this.n[2]).fill(1)}each(t,e){let{lo:n,h:s,n:r,d:o}=this,a=[0,0,0],c=[...r];if(e)for(let l=0;l<3;l++)a[l]=Math.max(0,Math.floor((e[0][l]-n[l])/s)),c[l]=Math.min(r[l],Math.ceil((e[1][l]-n[l])/s)+1);for(let l=a[2];l<c[2];l++)for(let h=a[1];h<c[1];h++)for(let f=a[0],u=a[0]+r[0]*(h+r[1]*l);f<c[0];f++,u++)o[u]=t(o[u],n[0]+f*s,n[1]+h*s,n[2]+l*s);return this}add(t,e=.05){let n=e+this.h*4;return this.each((s,r,o,a)=>yc(s,t.f(r,o,a),e),t.box&&t.box.map((s,r)=>s.map(o=>r?o+n:o-n)))}cut(t,e=.02){let n=e+this.h*4;return this.each((s,r,o,a)=>He(s,-t.f(r,o,a),e),t.box&&t.box.map((s,r)=>s.map(o=>r?o+n:o-n)))}keep(t,e=.02){return this.each((n,s,r,o)=>He(n,t(s,r,o),e))}raise(t,e=.015){return this.each((n,s,r,o)=>{let a=t(s,r,o);return a>.04||n>.3?n:yc(n,He(n-e,a,.015),.008)})}bump(t){return this.each((e,n,s,r)=>e<.3&&e>-.3?e+t(n,s,r):e)}at(t,e,n){let{lo:s,h:r,n:o,d:a}=this;t=jt((t-s[0])/r,0,o[0]-1.001),e=jt((e-s[1])/r,0,o[1]-1.001),n=jt((n-s[2])/r,0,o[2]-1.001);let c=t|0,l=e|0,h=n|0,f=t-c,u=e-l,d=n-h,g=c+o[0]*(l+o[1]*h),v=1,m=o[0],p=o[0]*o[1];return ie(ie(ie(a[g],a[g+v],f),ie(a[g+m],a[g+v+m],f),u),ie(ie(a[g+p],a[g+v+p],f),ie(a[g+m+p],a[g+v+m+p],f),u),d)}front(t,e,n=1.2){for(let s=n;s>-1;s-=.004)if(this.at(t,e,s)<0)return s;return 0}geometry(){let{lo:t,h:e,n,d:s}=this,[r,o,a]=n,c=new Int32Array(s.length).fill(-1),l=[],h=[],f=r,u=r*o,d=[0,1,f,f+1,u,u+1,u+f,u+f+1],g=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let A=0;A<a-1;A++)for(let y=0;y<o-1;y++)for(let R=0;R<r-1;R++){let T=R+f*y+u*A,C=0;for(let W=0;W<8;W++)s[T+d[W]]<0&&C++;if(!C||C===8)continue;let L=0,w=0,M=0,I=0;for(let[W,O]of g){let X=s[T+d[W]],J=s[T+d[O]];if(X<0==J<0)continue;let z=X/(X-J);L+=ie(W&1,O&1,z),w+=ie(W>>1&1,O>>1&1,z),M+=ie(W>>2,O>>2,z),I++}c[T]=l.length/3,l.push(t[0]+(R+L/I)*e,t[1]+(y+w/I)*e,t[2]+(A+M/I)*e)}let v=(A,y,R,T,C)=>{A<0||y<0||R<0||T<0||(C?h.push(A,R,y,y,R,T):h.push(A,y,R,y,T,R))};for(let A=1;A<a-1;A++)for(let y=1;y<o-1;y++)for(let R=1;R<r-1;R++){let T=R+f*y+u*A,C=s[T]<0;C!==s[T+1]<0&&v(c[T-f-u],c[T-u],c[T-f],c[T],!C),C!==s[T+f]<0&&v(c[T-1-u],c[T-1],c[T-u],c[T],!C),C!==s[T+u]<0&&v(c[T-1-f],c[T-f],c[T-1],c[T],!C)}let m=new Float32Array(l.length),p=e*.9;for(let A=0;A<l.length;A+=3)for(let y=0;y<2;y++){let[R,T,C]=[l[A],l[A+1],l[A+2]],L=this.at(R+p,T,C)-this.at(R-p,T,C),w=this.at(R,T+p,C)-this.at(R,T-p,C),M=this.at(R,T,C+p)-this.at(R,T,C-p),I=Math.hypot(L,w,M)||1;if(L/=I,w/=I,M/=I,y)m[A]=L,m[A+1]=w,m[A+2]=M;else{let W=jt(this.at(R,T,C),-e/3,e/3);l[A]-=L*W,l[A+1]-=w*W,l[A+2]-=M*W}}let _=new Ue;return _.setAttribute("position",new ce(l,3)),_.setAttribute("normal",new ke(m,3)),_.setIndex(h),_}},G0=(i,t)=>[0,1].map(e=>[0,1,2].map(n=>e?Math.max(...i.map(s=>s[n]))+t:Math.min(...i.map(s=>s[n]))-t));function It(i,t,e,n=e,s=1){let r=t[0]-i[0],o=t[1]-i[1],a=(t[2]-i[2])/s,c=r*r+o*o+a*a||1e-9;return{box:G0([i,t],Math.max(e,n)),f(l,h,f){l-=i[0],h-=i[1],f=(f-i[2])/s;let u=jt((l*r+h*o+f*a)/c);return(Math.hypot(l-r*u,h-o*u,f-a*u)-ie(e,n,u))*Math.min(1,s*1.15)}}}function Zt(i,t){return{box:[i.map((e,n)=>e-t[n]),i.map((e,n)=>e+t[n])],f(e,n,s){e-=i[0],n-=i[1],s-=i[2];let r=Math.hypot(e/t[0],n/t[1],s/t[2]),o=Math.hypot(e/t[0]**2,n/t[1]**2,s/t[2]**2);return o<1e-6?-Math.min(...t):r*(r-1)/o}}}function Ac(i,t,e=.03){return{box:[i.map((n,s)=>n-t[s]),i.map((n,s)=>n+t[s])],f(n,s,r){let o=[Math.abs(n-i[0])-t[0]+e,Math.abs(s-i[1])-t[1]+e,Math.abs(r-i[2])-t[2]+e];return Math.hypot(Math.max(o[0],0),Math.max(o[1],0),Math.max(o[2],0))+Math.min(Math.max(...o),0)-e}}}function xn(i,t,e,n,s=0,r=1){return{box:[[i[0]-t-n,i[1]-n*r-e*Math.abs(s),i[2]-e-n],[i[0]+t+n,i[1]+n*r+e*Math.abs(s),i[2]+e+n]],f(o,a,c){o-=i[0],c-=i[2],a=(a-i[1]+c*s*(c>0?1:.2))/r;let l=Math.hypot(o,c*t/e)-t;return(Math.hypot(l*Math.min(1,e/t+.1),a)-n)*.9}}}function Xe(i,t,e,n,s=n*.15,r=7,o=1){let a=h=>[0,1,2].map(f=>(1-h)**2*i[f]+2*h*(1-h)*t[f]+h*h*e[f]),c=h=>h<.45?ie(n*.75,n,h/.45):ie(n,s,((h-.45)/.55)**1.4),l=[];for(let h=0;h<r;h++)l.push(It(a(h/r),a((h+1)/r),c(h/r),c((h+1)/r),o));return{box:[0,1].map(h=>[0,1,2].map(f=>Math[h?"max":"min"](...l.map(u=>u.box[h][f])))),f(h,f,u){let d=9;for(let g of l)d=Math.min(d,g.f(h,f,u));return d}}}var Ds=(i,t,e,n,s=.02)=>(r,o)=>{let a=Math.abs(r-i)-e+s,c=Math.abs(o-t)-n+s;return Math.hypot(Math.max(a,0),Math.max(c,0))+Math.min(Math.max(a,c),0)-s};var Ne={shoulder:[.4,2.93,-.02],elbow:[.575,2.35,-.04],wrist:[.63,1.82,.1],hip:[.19,1.8,0],knee:[.225,1.04,.02],ankle:[.25,.24,-.05]},Je=(i,t)=>[i[0]*t,i[1],i[2]],W0=i=>i.add(Zt([0,4,-.04],[.45,.53,.48])).add(Zt([0,3.68,.08],[.33,.36,.33]),.16).add(Zt([0,3.42,.2],[.17,.12,.15]),.14).add(It([-.245,3.55,0],[.245,3.55,0],.1),.16).add(Zt([-.2,3.76,.27],[.12,.1,.1]),.12).add(Zt([.2,3.76,.27],[.12,.1,.1]),.12);function bh(i,t=[-.62,2.9,-.62],e=[.62,4.62,.72],n=.021){let s=W0(new se(t,e,n));s.add(It([0,3.02,-.06],[0,3.55,-.05],.185,.175),.09),s.cut(Zt([-.17,3.92,.49],[.115,.08,.09]),.1).cut(Zt([.17,3.92,.49],[.115,.08,.09]),.1),s.add(It([-.22,4.06,.37],[.22,4.06,.37],.045),.08),s.add(It([0,4,.41],[0,3.76,.545],.04,.062),.06).add(Zt([0,3.735,.555],[.072,.058,.07]),.04);for(let o of[-1,1])s.add(Zt([o*.062,3.715,.5],[.045,.042,.055]),.035).add(Zt([o*.46,3.83,-.04],[.055,.135,.085]),.04).cut(Zt([o*.505,3.84,-.01],[.03,.08,.045]),.03);let r=i?.372:.405;return s.add(It([-.075,3.558,r],[.075,3.558,r],.03,.03),.02).add(It([-.055,3.518,r],[.055,3.518,r],.036),.025),s}var Sh=i=>bh(i).geometry(),bc=i=>{i.add(Zt([0,2.72,0],[.37,.42,.235])).add(It([0,2.4,0],[0,1.9,0],.3,.36,.66),.2).add(It([-.32,2.94,-.03],[.32,2.94,-.03],.125),.12).add(It([0,2.95,-.05],[0,3.3,-.06],.165,.15),.1);for(let t of[-1,1])i.add(It(Je(Ne.shoulder,t),Je(Ne.elbow,t),.125,.098),.08);return i};function Ns(i=.2,t){let e=new se([-1,-.02,-.5],[1,3.35,.55],.03);e.add(Zt([0,2.72,0],[.37,.42,.235])).add(It([0,2.4,0],[0,1.9,0],.3,.36,.66),.2).add(It([-.32,2.94,-.03],[.32,2.94,-.03],.125),.12).add(It([0,2.95,-.05],[0,3.3,-.06],.165,.15),.1);for(let n of[-1,1]){let s=r=>Je(Ne[r],n);e.add(It(s("shoulder"),s("elbow"),.125,.098),.08).add(It(s("elbow"),s("wrist"),.1,.068),.05),e.add(It(s("hip"),s("knee"),.2,.132),.06).add(It(s("knee"),s("ankle"),.13,.082),.05).add(Zt([n*.235,.78,-.05],[.12,.24,.12]),.08)}return e.keep((n,s)=>Math.min(i-s,i>1?.47-Math.abs(n):9),.01),t&&e.keep((n,s)=>Math.min(s-t[0],t[1]-s,.47-Math.abs(n)),.01),e.geometry()}function Eh(){let i=new se([-.5,-.02,-.3],[.5,.4,.45],.018);for(let t of[-1,1])i.add(It([t*.248,.34,-.045],[t*.25,.24,-.05],.088,.084)).add(It([t*.25,.1,-.1],[t*.28,.085,.2],.095,.1),.07).add(It([t*.22,.06,.28],[t*.34,.06,.24],.06,.05),.06);return i.keep((t,e)=>.005-e,.03),i.geometry()}function wh(i){let t=new se(i>0?[.44,1.3,-.15]:[-.89,1.3,-.15],i>0?[.89,2,.4]:[-.44,2,.4],.015),e=(n,s,r)=>[i*(n-.06),s-.02,r];t.add(It(e(.69,1.92,.08),e(.695,1.8,.11),.068,.07)).add(Zt(e(.7,1.71,.13),[.058,.115,.095]),.06);for(let n=0;n<4;n++)t.add(Xe(e(.705,1.64,.19-n*.043),e(.715,1.54,.2-n*.043),e(.685,1.455+[.02,0,.008,.045][n],.195-n*.04),.029,.025,4),.014);return t.add(Xe(e(.685,1.77,.2),e(.665,1.68,.27),e(.665,1.6,.25),.034,.028,4),.03),t.geometry()}function Y0(){let i=new se([-.8,3.1,-.85],[.8,4.85,.78],.021);i.add(Zt([0,4.1,-.08],[.5,.52,.51])),i.keep((n,s,r)=>ie(3.5,4.26,jt((r+.3)/.55))-s,.05);let t=(n,s,r,o,a)=>i.add(Xe(n,s,r,o,a,7),.022),e=[0,4.56,-.12];for(let n=0;n<13;n++){let s=n/13*6.283+.2+.12*Math.sin(n*7),r=1+.09*Math.sin(n*5.1);t([Math.cos(s)*.05,4.6+.03*Math.sin(n*2.3),-.14+Math.sin(s)*.05],[Math.cos(s+.25)*.4*r,4.7+.035*Math.sin(n*4),-.1+Math.sin(s+.25)*.4*r],[Math.cos(s+.35)*.53,4.2+.1*Math.sin(n*3),-.08+Math.sin(s+.35)*.53],.15,.03)}[[-.4,-.46,3.99,.1],[-.27,-.35,4.07,.11],[-.15,-.25,4.03,.1],[-.06,-.1,4.12,.1],[.05,.05,4.05,.09],[.14,.2,4.12,.1],[.25,.31,4.05,.11],[.37,.45,4,.1]].forEach(([n,s,r,o],a)=>{let c=Math.sqrt(Math.max(.02,.3-s*s*.95));t([n*.5,4.6,0],[n*1.1+(a%2?.05:-.03),4.6-Math.abs(n)*.2,c+.04],[s+(a%3-1)*.03,r,c-.03],o,.012)}),t([.02,4.62,-.1],[.12,4.86,.02],[.24,4.72,.16],.07,.01),t([-.05,4.62,-.12],[-.18,4.84,-.1],[-.3,4.68,.02],.07,.01);for(let n of[-1,1])t([n*.38,4.4,.1],[n*.55,4.2,.2],[n*.475,3.9,.19],.09,.015),t([n*.4,4.42,0],[n*.565,4.2,.05],[n*.515,3.88,.05],.11,.015),t([n*.4,4.4,-.15],[n*.57,4.12,-.12],[n*.505,3.76,-.15],.12,.02),t([n*.34,4.3,-.3],[n*.5,4,-.34],[n*.41,3.6,-.28],.13,.02),t([n*.24,3.95,-.38],[n*.34,3.6,-.38],[n*.4,3.42,-.24],.1,.014),t([n*.12,3.95,-.44],[n*.18,3.55,-.42],[n*.2,3.33,-.33],.1,.014),t([n*.2,4.4,-.4],[n*.36,4.1,-.56],[n*.27,3.65,-.4],.14,.03);return t([0,4.4,-.45],[0,4,-.62],[.02,3.4,-.34],.14,.02),i}function is(i,t,e,n=[[-.8,3.1,-.95],[.8,4.95,.78]]){let s=new se(n[0],n[1],.021);return s.add(Zt([0,4.1,-.08],[.47+i,.49+i,.48+i])),s.keep((r,o,a)=>ie(e,t,jt((a+.3)/.55))-o,.05),s}var Ie=(i,t,e,n,s,r,o=.022)=>i.add(Xe(t,e,n,s,r,7),o);function X0(){let i=is(.025,4.3,3.66),t=(e,n,s)=>[e,4.1+.515*Math.sqrt(Math.max(.05,1-(e/.5)**2-((n+.08)/.51)**2))+s,n];for(let e=0;e<4;e++)for(let n=0;n<8;n++){let s=(-.3+n*.6/7+e%2*.035)*(e===3?.88:1),r=-.32+e*.19,o=.03*Math.sin(n*2.3+e*1.7);Ie(i,t(s*.95,r-.14,0),t(s+o*.5,r+.02,.075),t(s+o,r+.16,e===3?.07:.035),.07,.022,.03)}return i}function q0(){let i=is(.016,4.3,3.64),t=n=>ie(.33,.1,jt((Math.abs(n)-.13)/.17)),e=(n,s,r)=>[n*(1+r*.5),4.1+.505*Math.sqrt(Math.max(.05,1-(n/.49)**2-((s+.08)/.5)**2))+r,s];i.keep((n,s,r)=>(r-t(n))*.8,.03);for(let n=0;n<7;n++)for(let s=0;s<9;s++){let r=Math.sin(s*2.9+n*1.9),o=(-.3+s*.6/8+n%2*.03)*(n>4?.62:n>3?.85:1),a=Math.min(-.4+n*.12,t(o)-.015),c=(1-.75*(o/.36)**2)*(n>4?1.25:1);Ie(i,e(o,a-.02,-.03),e(o+r*.01,a+0,.05*c),e(o+.03+r*.02,a+.03,(.095+.014*r)*c),.056,.016,.024)}return i}function Z0(){let i=is(.03,4.31,3.66),t=s=>{let r=Math.sin(s*91.7)*4373.3;return r-Math.floor(r)-.5},e=(s,r,o)=>{let a=Math.sqrt(Math.max(.03,1-(s/.5)**2-((r+.08)/.51)**2));return[s*(1+o*.8),4.1+.515*a+o,r+o*r*.8]},n=0;for(let s=0;s<6;s++)for(let r=0;r<7;r++){let o=t(++n),a=t(n+50),c=(-.36+r*.12+s%2*.05-.025)*(s===5||s===0?.88:1),l=-.4+s*.13;Ie(i,e(c-o*.05,l-.1,0),e(c+o*.22,l+.03,.15+a*.05),e(c+a*.24,l+.15,.05+o*.07),.075,.02,.026)}for(let s of[-1,1])for(let r=0;r<3;r++)for(let o=0;o<5;o++){let a=t(++n),c=.2-o*.14-r*.02,l=4.42-r*.15,h=Math.sqrt(Math.max(.1,1-((c+.08)/.52)**2)),f=Math.max(l-.2,o<2?3.98:3.86);Ie(i,[s*.42*h,l+.06,c],[s*(.535-r*.012)*h,l-.02,c+a*.1],[s*.5*h,f,c-.05+a*.1],.06-r*.008,.02,.024)}for(let s=0;s<4;s++)for(let r=0;r<6;r++){let o=t(++n),a=-.95+r*.38+s%2*.12,c=4.42-s*.16,l=.5*Math.sqrt(Math.max(.2,1-((c-4.1)/.56)**2)),h=(f,u,d)=>[Math.sin(f)*(l+u)*.95,d,-.08-Math.cos(f)*(l+u)];Ie(i,h(a,0,c+.1),h(a+o*.1,.04-s*.006,c),h(a+o*.25,-.005,Math.max(c-.16,3.7)),.062-s*.006,.02,.024)}for(let s=0;s<6;s++){let r=t(++n),o=-.27+s*.108;Ie(i,[o,4.5,.3],[o+r*.1,4.47,.43-o*o*.8],[o+.05+r*.1,4.27+r*.07,.425-o*o*1.1],.05,.012,.02)}return i}function Mh(i){let t=is(.02+i*.5,4.28,3.55,[[-1.05,3.1,-1.15],[1.05,5.25,.95]]),e=95,n=.1+i*.15;for(let s=0;s<e;s++){let r=1-s/e*1.55,o=Math.sqrt(Math.max(0,1-r*r)),a=s*2.39996,c=Math.cos(a)*o,l=Math.sin(a)*o,h=.47+i+.02*Math.sin(s*5),f=4.1+r*(h+.02),u=-.08+l*h;f<ie(3.55,4.33,jt((u+.2)/.45))||t.add(Zt([c*h,f,u],[n,n,n]),.02)}return t}function Mc(i){let t=is(.035,4.34,3.62,[[-.7,2.6,-1.15],[.7,5.2,.7]]);if(i==="bun"){t.add(Zt([0,4.72,-.34],[.21,.19,.21]),.04);for(let e=0;e<3;e++)t.add(xn([0,4.66+e*.07,-.34],.18-e*.035,.18-e*.035,.045,0),.01)}return i==="ponytail"&&(Ie(t,[0,4.4,-.5],[0,4.45,-.95],[.02,3.3,-.72],.13,.03,.04),Ie(t,[-.05,4.4,-.5],[-.12,4.3,-.9],[-.1,3.4,-.66],.1,.02),Ie(t,[.05,4.4,-.5],[.12,4.3,-.88],[.1,3.45,-.66],.1,.02)),t}function Qr(i,t){let e=is(.04,4.3,3.6,[[-.85,i-.15,-.9],[.85,4.9,.78]]),n=i<3.2;for(let s of[-1,1])Ie(e,[s*.03,4.6,.12],[s*.34,4.62,.3],[s*.47,4.02,.24],.12,.07),Ie(e,[s*.4,4.3,.12],[s*.57,3.95,.16],[s*(n?.5:.44),i+.05,n?.06:.14],.13,.06),Ie(e,[s*.42,4.3,-.05],[s*.6,3.9,-.05],[s*(n?.52:.46),i,-.08],.15,.07),Ie(e,[s*.38,4.3,-.25],[s*.54,3.9,-.3],[s*.4,i,-.3],.17,.11,.07),Ie(e,[s*.18,4.3,-.4],[s*.26,3.9,-.56],[s*.2,i-.02,-.42],.18,.12,.07);if(Ie(e,[0,4.3,-.42],[0,3.9,-.6],[0,i-.02,-.44],.17,.12,.07),t)for(let s=0;s<7;s++){let r=-.33+s*.11,o=Math.sqrt(Math.max(.02,.29-r*r*.95));Ie(e,[r*.6,4.62,.05],[r,4.6-Math.abs(r)*.2,o+.03],[r,4.13,o-.02],.1,.03)}return e}var Us={none:null,short:X0,wavy:Z0,receding:q0,messy:Y0,curly:()=>Mh(.04),afro:()=>Mh(.2),bun:()=>Mc("bun"),ponytail:()=>Mc("ponytail"),slick:()=>Mc(),bob:()=>Qr(3.45,!1),"bob-fringe":()=>Qr(3.45,!0),long:()=>Qr(2.62,!1),"long-fringe":()=>Qr(2.62,!0)};function Th(i,t){let e=i in Us?Us[i]:Us.short;if(!e)return null;let n=e();return t&&n.keep((s,r,o)=>r-4.16-o*.04,.03).keep((s,r,o)=>Math.hypot(s,(o+.06)*.96)-.515-jt((4.08-r)*.7,0,i.startsWith("long")||i.startsWith("bob")?.2:.07),.03),n.geometry()}function _h(){let i=bh(!0,[-.52,3.18,-.12],[.52,4.04,.66],.0135),t=n=>(Math.abs(n)-.2)*8,e=n=>n<.15?3.668-n*.2:n<.3?ie(3.638,3.6,(n-.15)/.15):ie(3.6,3.7,jt((n-.3)/.05));return i.each((n,s,r,o)=>n-ie(.024,.013,jt((r-3.55)*5)*jt(t(s)))-.012*jt((3.5-r)*6)*jt(o*4)),i.keep((n,s,r)=>{let o=Math.abs(n),a=.0035*Math.sin(n*71+s*43),c=Math.max(s-4,Math.abs(r-.1-(s-3.7)*.06)-ie(.075,.042,jt((s-3.6)*3)),.3-o),l=Math.min((s-e(o))*.6,c),h=ie(0,.045,jt((s-3.5)*8))-r,f=r>.2?(1-Math.hypot(n/.135,(s-3.535)/.053))*.05:-1;return Math.max(l,h,f,3.285-s,o-.425,r>.3?r-.478:-1)+a},.012),i.bump((n,s,r)=>.0035*Math.sin(n*95+Math.sin(s*40)*1.5)*Math.sin(s*62+r*30)),i.geometry()}function Ch(){let i=new se([-.5,3.12,-.1],[.5,3.95,.64],.0165);i.add(Zt([0,3.42,.22],[.23,.17,.19]));for(let t of[-1,1])i.add(It([t*.06,3.4,.28],[t*.3,3.56,.16],.13,.1),.06).add(It([t*.3,3.56,.16],[t*.41,3.84,.03],.09,.05),.06);return i.cut(Zt([0,3.545,.47],[.12,.045,.12]),.02),i.bump((t,e,n)=>.004*Math.sin(t*70+Math.sin(e*30))*Math.sin(e*55)),i.geometry()}function Rh(){let i=new se([-.32,3.45,.2],[.32,3.76,.62],.0115);for(let t of[-1,1])i.add(Xe([t*.012,3.655,.49],[t*.1,3.662,.495],[t*.2,3.575,.395],.042,.013,8),.02),i.add(Xe([t*.02,3.62,.49],[t*.09,3.625,.49],[t*.165,3.57,.425],.036,.013,8),.02);return i.bump((t,e,n)=>.0035*Math.sin((Math.abs(t)*1.15+(3.68-e)*.45)*150)),i.geometry()}function Ih(i,t){let e=t==="thin";if(t==="bushy"){let s=new se(i>0?[0,3.9,.15]:[-.42,3.9,.15],i>0?[.42,4.24,.6]:[-0,4.24,.6],.0115);return s.add(Xe([i*.068,4.062,.447],[i*.2,4.135,.457],[i*.342,4.022,.325],.039,.014,12)),s.bump((r,o)=>.0028*Math.sin(Math.abs(r)*170-o*120)),s.geometry()}let n=new se(i<0?[-.4,3.95,.2]:[0,3.95,.2],i<0?[0,4.2,.56]:[.4,4.2,.56],.012);return n.add(Xe([i*.07,4.045,.445],[i*.19,4.095,.455],[i*.325,4.03,.335],e?.021:.034,e?.008:.012,8)),n.geometry()}function Ph(i,t="#7a4f27"){let e=new pe,n=document.createElement("canvas");n.width=512,n.height=256;let s=n.getContext("2d");s.fillStyle="#fdfaf6",s.fillRect(0,0,512,256);let r=(l,h)=>{s.fillStyle=h,s.beginPath(),s.ellipse(384,128,l,l,0,0,7),s.fill()};r(43,"#33200f"),r(38,t),t==="#7a4f27"?r(27,"#93652f"):(s.globalAlpha=.18,r(27,"#ffe2b0"),s.globalAlpha=1),r(20,"#0d0907");let o=new mn(n);o.colorSpace=ye,o.anisotropy=4;let a=new on({map:o,roughness:.12,clearcoat:1,clearcoatRoughness:.03}),c=[];for(let l of[-1,1]){let h=new pe;h.position.set(l*.168,3.915,.362),h.scale.set(1.12,.92,.9);let f=new Ot(new gn(.088,32,24),a);f.rotation.y=-Math.PI+Math.PI/2+Math.PI/2-l*.03,h.add(f),f.rotation.y=-l*.03,f.geometry.rotateY(-Math.PI);let u=new Ot(new gn(.0105,12,8),new dn({color:"#fff"}));u.position.set(.026,.026,.083),h.add(u);let d=new pe;d.add(new Ot(new gn(.0945,32,16,0,Math.PI*2,0,Math.PI/2),i));let g=new Ot(new Rs(.0945,.0075,10,40,Math.PI),new on({color:"#2a1a13",roughness:.4}));g.rotation.x=Math.PI/2,d.add(g),d.rotation.set(-.62,0,-l*.06),h.add(d),c.push(d);let v=new Ot(new gn(.0935,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),i);v.rotation.x=.56,h.add(v),e.add(h)}return e.lids=c,e}function Lh(i=1){let t=new on({color:"#dfe3ea",metalness:1,roughness:.15}),e=new pe,n=new Ot(new Rs(.038,.0095,12,32),t);n.rotation.y=1.2,e.add(n);for(let[s,r]of[[-.06,.017],[-.092,.021],[-.125,.014]]){let o=new Ot(new gn(r,16,12),t);o.position.y=s,e.add(o)}return e.position.set(i*.485,3.685,-.02),e}var Fe=(i,t,e)=>i.map((n,s)=>ie(n,t[s],e)),wc=(i,t,e,n=1)=>n*(.011*Math.sin(t*13+i*6+Math.sin(i*5)*1.4)*Math.sin(e*4+i*3+1)+.006*Math.sin(t*27-Math.abs(i)*21+e*6)*jt(1.2-Math.abs(Math.abs(i)-.42)*5)*jt(1.6-Math.abs(t-2.45)*2.2));function Pe({sleeve:i=.72,long:t=!1,hem:e=1.66,fat:n=0,neck:s="crew",rib:r=!1,open:o=!1,pockets:a=[],hood:c=!1,zip:l=!1}={}){let h=new se([-1.12,e-.06,-.62],[1.12,3.6,.68],.027),f=[];h.add(It([0,2.78,0],[0,e-.3,0],.375+n,.435+n,.7)).add(Zt([0,2.72,0],[.4+n,.42,.27+n*.8]),.1).add(It([-.32,2.93,-.03],[.32,2.93,-.03],.15+n*.6,.15+n*.6),.1);for(let u of[-1,1]){let d=Je(Ne.shoulder,u),g=Je(Ne.elbow,u),v=Je(Ne.wrist,u),m=.155+n*.85;if(t){let p=Fe(g,v,.9),_=new P(...v).sub(new P(...g)).normalize(),A=(T,C,L)=>(T-p[0])*_.x+(C-p[1])*_.y+(L-p[2])*_.z,y=It(d,g,m,m*.92),R=It(g,Fe(g,v,1.2),m*.92,r?m*.8:m*.74);if(h.add(y,.08).add({box:R.box,f:(T,C,L)=>He(R.f(T,C,L)+(t==="bunch"?.012*Math.sin(A(T,C,L)*34)*jt(1+A(T,C,L)*3):0),A(T,C,L),.02)},.06),r){let T=It(Fe(g,v,.78),Fe(g,v,.97),m*.66,m*.6);h.add({box:T.box,f:(C,L,w)=>He(T.f(C,L,w),A(C,L,w)-.05,.02)},.02)}f.push(It(Fe(g,v,.85),Fe(g,v,1.35),.085))}else{let p=Fe(d,g,i),_=new P(...g).sub(new P(...d)).normalize(),A=It(d,Fe(d,g,1.25),m,m*1.12);h.add({box:A.box,f:(y,R,T)=>He(A.f(y,R,T),(y-p[0])*_.x+(R-p[1])*_.y+(T-p[2])*_.z,.025)},.08),f.push(It(Fe(d,g,i-.08),Fe(d,g,i+.5),m*.74))}}if(c&&h.add(Xe([-.3,3.12,.06],[0,3.1,-.62],[.3,3.12,.06],.14,.12,9),.06).add(xn([0,3.13,-.03],.25,.24,.075,.25),.05),h.keep((u,d,g)=>e+.02*Math.cos(u*5)-d,.025).bump((u,d,g)=>wc(u,d,g,o?1.1:1)*jt((3.05-d)*2)),r&&h.bump((u,d,g)=>d<e+.13&&Math.abs(u)<.56?.004*Math.sin(Math.atan2(g,u)*80)+.012:0),o){let u=h.d.slice(),d=o==="wide"?.15:.1;h.cut({f:(()=>{let g=0;return()=>u[g++]+.05})()},.01),h.cut({f:(g,v,m)=>Math.max(Math.abs(g)-d-.05*jt(2.6-v),-m-0)},.02)}if(f.forEach(u=>h.cut(u,.015)),h.cut(It([0,3.19,-.05],[0,3.7,-.05],.185),.02),s==="crew"&&!c&&h.cut(Zt([0,3.14,.14],[.15,.08,.18]),.03).add(xn([0,3.09,-.02],.2,.195,.036,.26,1.1),.015),s==="mock"&&h.add(xn([0,3.15,-.04],.2,.195,.045,.08,2.2),.03),s==="polo"){h.add(xn([0,3.13,-.05],.2,.195,.035,.12,1.8),.02);for(let u of[-1,1])h.add(Xe([u*.02,3.16,-.27],[u*.37,3.2,-.08],[u*(o?.21:.1),3,.25+n*.6],.05,.046,10),.02);o||h.raise((u,d,g)=>Math.max(Ds(0,2.86,.045,.15)(u,d),-g),.012)}l&&h.raise((u,d,g)=>Math.max(Ds(0,2.92,.022,.22,.01)(u,d),-g),.014);for(let[u,d,g,v,m]of a)h.raise((p,_,A)=>Math.max(Ds(u,d,g,v)(p,_),-A),.014),m&&h.raise((p,_,A)=>Math.max(Ds(u,d+v-.045,g+.012,.055)(p,_),-A),.014);return h}var kh=i=>Math.min(.305+5*Math.max(0,2.76-i)**2,.425+.1*Math.max(0,2.6-i)),J0=(i,t,e)=>Math.hypot(i/.2,Math.max(0,3.2-t)/ie(.25,.46,jt(e*4+.5)))-1;function K0(){let i=bc(new se([-.78,1.6,-.5],[.78,3.4,.52],.0205)).each(t=>t-.024);return i.add(It([0,2.5,0],[0,1.36,0],.385,.455,.7),.12).bump((t,e,n)=>wc(t,e,n)*jt((2.75-e)*2)),i.keep((t,e)=>(Math.abs(t)-kh(e))*.8,.016).keep((t,e,n)=>-J0(t,e,n)*.2,.016).keep((t,e)=>e-3.2,.01),i.keep((t,e)=>1.66+.02*Math.cos(t*5)-e,.02)}function ss({hem:i=.16,wide:t=0,taper:e=.162,cargo:n=!1,out:s=0}={}){let r=new se([-.72,i-.06,-.5],[.72,2.42,.5],.027),o=i>.8;r.add(It([0,2.2,0],[0,1.9,0],.345,.375,.68));for(let a of[-1,1]){let c=[a*.195,1.68,0],l=[a*(.235+s),1.04,.02],h=[a*(.255+s),.1,-.055];o?r.add(It(c,[a*(.25+s),i-.2,.01],.222,.232+t),.045):r.add(It(c,l,.222,.185+t),.045).add(It(l,h,.185+t,e+t*.8),.05),n&&r.add(Ac([a*(.45+s),1.12,0],[.05,.15,.11],.03),.02)}return r.keep((a,c)=>i-c,.02).keep((a,c)=>c-2.3,.02),r.bump((a,c,l)=>wc(a,c,l,.8)+(o?0:.013*Math.sin(c*30+a*9+l*5)*jt((.55-c)*2.5)+.008*Math.sin(c*22-l*9)*jt(1-Math.abs(c-1.05)*4))),r.raise((a,c,l)=>Math.abs(c-2.26)-.05,.012).cut(It([0,2.5,0],[0,2.7,0],.3,.3,.62),.02).cut({f:(a,c,l)=>Math.max(Math.hypot(a,l/.64)-.305,2.2-c)},.02),r}function Dh(i){let t=bc(new se([-.6,1.24,-.42],[.6,2.3,.42],.02));for(let e of[-1,1])t.add(It(Je(Ne.hip,e),Je(Ne.knee,e),.2,.132),.06);return t.each(e=>e-.018).keep((e,n)=>1.4+.02*Math.abs(e)-n,.012).keep((e,n)=>n-i,.012),i<2?t:t.raise((e,n,s)=>Math.abs(n-(i-.045))-.045,.009)}function j0(){let i=new se([-.6,.14,-.42],[.6,2.42,.42],.022),t=.02;i.add(It([0,2.3,0],[0,1.9,0],.325,.362+t,.68));for(let e of[-1,1]){let n=s=>Je(Ne[s],e);i.add(It(n("hip"),n("knee"),.208,.134+t),.05).add(It(n("knee"),n("ankle"),.132+t,.086+t),.05).add(Zt([e*.235,.78,-.05],[.12+t,.24+t,.12+t]),.08)}return i.keep((e,n)=>.24-n,.012).keep((e,n)=>n-2.32,.015).bump((e,n,s)=>.003*Math.sin(n*34+s*12)*jt(1.3-Math.abs(n-1.04)*6)),i.raise((e,n,s)=>Math.abs(n-2.24)-.07,.01).cut({f:(e,n,s)=>Math.max(Math.hypot(e,s/.64)-.285,2.2-n)},.02)}function vi(i){let t=new se([-.52,-.04,-.32],[.52,i==="boot"?.72:.5,.5],.0165),e=i==="clog";for(let n of[-1,1])t.add(It([n*.25,.14,-.14],[n*.285,.13,.2],.125,i==="loafer"?.13:.145)).add(Zt([n*.29,.13,.25],[.155,e?.15:.12,.17]),.08).add(Zt([n*.272,.2,.1],[.13,.14,.16]),.08),e||t.add(It([n*.25,.2,-.09],[n*.25,i==="boot"?.62:i==="loafer"?.2:.32,-.07],.125,.125),.06),t.cut(e?It([n*.25,.26,-.14],[n*.25,.7,-.1],.11,.17):It([n*.25,i==="boot"?.5:i==="loafer"?.19:.24,-.07],[n*.25,.9,-.07],.098),.025);return t.keep((n,s)=>.005-s,.012),t}function Uh(i){let t=new se([-.52,-.04,-.36],[.52,.2,.52],.0165);for(let e of[-1,1]){let n=It([e*.25,0,-.14],[e*.287,0,.24],.15,.175);t.add({box:n.box,f:(s,r,o)=>He(n.f(s,0,o),Math.abs(r-(i?.05:.04))-(i?.05:.04),.015)},.01)}return t}function Nh(){let i=new se([-.45,-.02,-.3],[.45,.66,.42],.0165);for(let t of[-1,1])i.add(It([t*.25,.1,-.1],[t*.28,.09,.2],.105,.11)).add(Zt([t*.285,.08,.24],[.125,.085,.125]),.06).add(It([t*.25,.14,-.07],[t*.244,.6,-.05],.1,.142),.06);return i.keep((t,e)=>.005-e,.02).keep((t,e)=>e-.52,.02).raise((t,e)=>Math.abs(e-.47)-.05,.008),i}function Sc(i){let t=new se([-.8,3.2,-.8],[.8,4.95,1.05],.021),e=[0,4.12,-.06],n=(s,r)=>(o,a,c)=>s+c*r-a;if(i==="beanie")t.add(Zt(e,[.585,.66,.6])).keep(n(4.06,.14),.03).bump((s,r,o)=>.008*Math.sin(Math.atan2(o+.06,s)*44)),t.raise((s,r,o)=>r-4.28-o*.14,.03);else if(i==="cap"){t.add(Zt([0,4.12,-.06],[.555,.56,.57])).keep(n(4.1,.1),.025);let s=Zt([0,4.14,.5],[.46,.5,.46]);t.add({box:[[-.5,4,.1],[.5,4.35,1.02]],f:(r,o,a)=>He(Math.hypot(r/.41,(a-.36)/.62)*.41-.41,Math.abs(o-(4.2-r*r*.75-(a-.4)*.2))-.03,.02)},.02),t.add(Zt([0,4.685,-.06],[.04,.025,.04]),.015)}else{t.add(Zt(e,[.585,.58,.6])),t.keep((s,r,o)=>{let a=jt((Math.abs(s)-.3)*6)*jt((.2-o)*8);return ie(4.1+o*.12,3.5+Math.abs(o+.08)*.9,a)-r},.03);for(let s of[-1,1])t.add(Zt([s*.53,3.76,-.08],[.085,.29,.23]),.07);t.bump((s,r,o)=>.006*Math.sin(r*62+Math.sin(Math.atan2(o,s)*30)*.8)+.004*Math.sin(Math.atan2(o+.06,s)*60)),t.raise((s,r,o)=>Math.max(r-4.24-o*.12,4-r),.022)}return t.cut(Zt([0,4,-.06],[.525,.585,.545]),.01),t}function $0(){return new se([.42,1.2,-.45],[1.1,2.1,.45],.022).add(Ac([.79,1.68,-.02],[.055,.36,.33],.05)).bump((t,e,n)=>.012*Math.sin(e*9+n*7))}var Hh=i=>{for(let t of[-1,1])i.add(It([t*.25,.1,-.1],[t*.28,.09,.2],.105,.11)).add(Zt([t*.285,.08,.24],[.125,.085,.125]),.06).add(It([t*.25,.14,-.07],[t*.244,.6,-.05],.1,.142),.06);return i};function Fh(){let i=Hh(new se([-.52,0,-.36],[.52,.5,.5],.0125)).each(e=>e-.03),t=(e,n,s)=>Math.abs(e-n)-s;return i.keep((e,n,s)=>{let r=Math.abs(e)-(.255+s*.1),o=Math.max(t(s+n*.35,.27,.036),n-.26),a=Math.max(t(s+n*.5,.13,.034),n-.3),c=t(n+s*.15,.32,.03),l=Math.max(t(n-1.15*Math.max(0,.06-s),.145,.02),s-.2,-.12-s,.05-Math.abs(r));return Math.max(Math.min(o,a,c,l),.05-n)},.012),i}function Oh(i){let t=new se([-.54,-.04,-.38],[.54,.2,.54],.0165);for(let e of[-1,1]){let n=It([e*.25,0,-.12],[e*.287,0,.22],.155,.175);t.add({box:n.box,f:(s,r,o)=>He(n.f(s,0,o),Math.abs(r-i/2)-i/2,.02)},.01)}return t}function tx(){return vi("sneaker").each(i=>i-.011).keep((i,t,e)=>t-ie(.085,.15,jt((e-.27)*14)),.012)}function ex(){let i=new se([-1,1.5,-.55],[1,2.2,.6],.022);for(let t of[-1,1]){let e=Je(Ne.elbow,t),n=Je(Ne.wrist,t),s=Fe(e,n,.72),r=Fe(e,n,.98),o=new P(...n).sub(new P(...e)).normalize(),a=(l,h,f)=>(l-r[0])*o.x+(h-r[1])*o.y+(f-r[2])*o.z,c=It(s,Fe(e,n,1.2),.142,.118);i.add({box:c.box,f:(l,h,f)=>Math.max(c.f(l,h,f),a(l,h,f),-.17-a(l,h,f))},.01).cut(It(Fe(e,n,.9),Fe(e,n,1.4),.085),.012)}return i}var Bh=[.332,.325,.33,.318,.312,.312,.324,.326,.324,.3],nx=i=>{let t=jt((i-1.7)/1.35)*9,e=Math.min(8,t|0);return ie(Bh[e],Bh[e+1],t-e)+.026},rs=[3.06,1.72,-.17];function ix(){let i=new se([-.6,1.66,-.55],[.6,3.42,.66],.021);return i.add(xn([0,3.09,0],.29,.27,.088,-.12,1.35),.02).add(xn([.01,3.2,-.01],.265,.25,.078,.16,1.3),.025),i.add(Xe([.12,3.16,.3],[-.02,3.1,.43],[-.17,2.98,.36],.1,.1,10),.05),i.add({box:[[-.36,1.7,.1],[.05,3.1,.6]],f:(t,e,n)=>{let s=rs[2]-.02*Math.sin((3-e)*3),r=Math.abs(t-s)-.115,o=Math.abs(n-nx(e)-.004*Math.sin(e*9))-.038,a=.03;return He(Math.hypot(Math.max(r+a,0),Math.max(o+a,0))+Math.min(Math.max(r,o)+a,0)-a,Math.abs(e-(rs[0]+rs[1])/2)-(rs[0]-rs[1])/2,.02)}},.035),i.bump((t,e,n)=>.005*Math.sin((e<2.9?t:e)*95))}var sx=[[-.29,2.6,.115,.13,1],[.29,2.6,.115,.13,1]],rx={tank:K0,tee:()=>Pe({fat:.03}),"tee-boxy":()=>Pe({fat:.07,sleeve:.92,hem:1.6}),polo:()=>Pe({fat:.025,neck:"polo"}),long:()=>Pe({long:!0,fat:.022}),sweat:()=>Pe({long:!0,rib:!0,fat:.045}),hoodie:()=>Pe({long:!0,rib:!0,fat:.05,hood:!0,pockets:[[0,1.98,.26,.13]]}),"knit-polo":()=>Pe({long:!0,rib:!0,fat:.035,neck:"polo"}),shirt:()=>Pe({long:!0,neck:"polo",fat:.02,hem:1.6,pockets:[[.25,2.62,.1,.11]]}),fleece:()=>Pe({long:"bunch",rib:!0,fat:.075,neck:"mock",zip:!0,hem:1.6}),jacket:()=>Pe({long:!0,fat:.08,neck:"polo",open:"wide",hem:1.72,pockets:sx}),chore:()=>Pe({long:!0,fat:.07,neck:"polo",open:"slim",hem:1.42,pockets:[[-.29,2.62,.1,.1],[-.31,1.84,.13,.16],[.31,1.84,.13,.16]]}),rain:()=>Pe({long:"bunch",fat:.09,open:"wide",hood:!0,neck:"none",hem:1.46,pockets:[[-.32,1.9,.03,.14],[.32,1.9,.03,.14]]}),"shirt-short":()=>Pe({neck:"polo",fat:.03,sleeve:.92,hem:1.6}),"shirt-open":()=>Pe({long:!0,neck:"polo",fat:.062,open:"wide",hem:1.56}),"shirt-short-open":()=>Pe({neck:"polo",fat:.062,sleeve:.92,open:"wide",hem:1.56}),sherpa:()=>Pe({long:!0,fat:.088,neck:"mock",zip:!0,hem:1.58}).bump((i,t,e)=>.009*Math.sin(i*47+Math.sin(t*31)*2)*Math.sin(t*43+Math.sin(e*37+i*20)*2)),"sherpa-trim":ex,scarf:ix,collar:()=>new se([-.42,2.86,-.42],[.42,3.3,.42],.0125).add({f:(i,t,e)=>{let n=Math.abs(i),s=e>0?Math.exp(-(((n-.14)/.075)**2)):0,r=Math.hypot(i,(e+.045)/.95)-(.2+Math.max(0,3.17-t)*.86);return He(He(Math.abs(r)*.82-.017,He(t-3.2,ie(3.08,2.975,s)-t,.02),.015),e>0?(3.15-t)*.42-n+.012:-1,.015)}},.001).add(xn([0,3.14,-.045],.197,.19,.02,.06,2.4),.01),foot:()=>Hh(new se([-.45,-.02,-.3],[.45,.4,.42],.0165)).keep((i,t)=>.005-t,.02).keep((i,t)=>t-.24,.02),sandals:Fh,lowsandals:()=>Fh().keep((i,t)=>t-.25,.02),sandalsole:()=>Oh(.11),hikers:()=>vi("sneaker"),rand:tx,hikersole:()=>Oh(.085),trousers:()=>ss({wide:.015}),"trousers-slim":()=>ss({wide:-.018,taper:.15}),"trousers-baggy":()=>ss({wide:.06,taper:.185,out:.035}),cargo:()=>ss({wide:.035,cargo:!0,out:.015}),leggings:j0,boxers:()=>Dh(2.08),lowboxers:()=>Dh(1.84),shorts:()=>ss({hem:1.08,wide:.03}),"shorts-long":()=>ss({hem:.84,wide:.045,out:.02}),clogs:()=>vi("clog"),sneakers:()=>vi("sneaker"),loafers:()=>vi("loafer"),boots:()=>vi("boot"),lowboots:()=>vi("boot").keep((i,t)=>t-.27,.02),clogsole:()=>Uh(!0),sole:()=>Uh(),socks:Nh,lowsocks:()=>Nh().keep((i,t)=>t-.27,.02),beanie:()=>Sc("beanie"),cap:()=>Sc("cap"),trapper:()=>Sc("trapper"),tote:$0},ox=["long","sweat","hoodie","knit-polo","shirt","fleece","jacket","chore","rain","shirt-open","sherpa"],Jr={"shirt-short":1.6,"shirt-open":1.56,"shirt-short-open":1.56,sherpa:1.58,"tee-boxy":1.6,shirt:1.6,fleece:1.6,jacket:1.72,chore:1.42,rain:1.46,shorts:1.08,"shorts-long":.84},ax={},yi=i=>ax[i]||=(()=>{let t=rx[i]();return{geo:t.geometry(),F:t}})(),we=1024,qt=we/2.24,Xt=i=>(i+1.12)*qt,Vh=3.64,Jt=i=>(Vh-i)*qt,Gh=i=>({bottom:2.34,hat:5.24})[i]||3.64;function cx(i,t,e,n){let s=e?"rgba(255,255,255,.17)":"rgba(0,0,0,.2)",r=e?"rgba(0,0,0,.4)":"rgba(0,0,0,.11)",o=(l,h=3.4,f=s,u)=>{i.strokeStyle=f,i.lineWidth=h,i.setLineDash(u||[]),i.beginPath(),l.forEach(([d,g],v)=>v?i.lineTo(Xt(d),Jt(g)):i.moveTo(Xt(d),Jt(g))),i.stroke(),i.setLineDash([])},a=l=>o(l,2.6,s,[8,5]),c=l=>{o(l,7,r),o(l,2.4,s)};if(i.lineJoin="round",Jr[t]===void 0&&/^(tee|tank|polo|long|sweat|hoodie|knit)/.test(t)||Jr[t]>1.3){let f=function(u,d){i.fillStyle="rgba(0,0,0,.3)",i.beginPath(),i.arc(Xt(u)+1.5,Jt(d)+2,8,0,7),i.fill(),i.fillStyle=e?"#777a84":"#f4f1ea",i.beginPath(),i.arc(Xt(u),Jt(d),7.5,0,7),i.fill(),i.fillStyle="rgba(0,0,0,.5)";for(let g of[-2.4,2.4])i.beginPath(),i.arc(Xt(u)+g,Jt(d),1.3,0,7),i.fill()},l=Jr[t]||1.66,h=[];for(let u=0;u<=24;u++){let d=-.62+u/24*1.24;h.push([d,l+.02*Math.cos(d*5)])}if(/sweat|hoodie|knit|fleece/.test(t)?c(h.map(([u,d])=>[u,d+.13])):(a(h.map(([u,d])=>[u,d+.05])),a(h.map(([u,d])=>[u,d+.07]))),t==="tank"){let u=n?.25:.46,d=1.13;for(let v of[-1,1]){let m=[];for(let p=3.2;p>2.61;p-=.03)m.push([v*(kh(p)-.026),p]);c(m)}let g=[];for(let v=0;v<=24;v++){let m=Math.PI*v/24;g.push([Math.cos(m)*.2*d,3.2-Math.sin(m)*(u+.026)])}c(g);return}for(let u of[-1,1]){c([[u*.33,3.12],[u*.372,2.95],[u*.385,2.75],[u*.43,2.58]]);let d=Ne.shoulder,g=Ne.elbow,v=Ne.wrist,m=ox.includes(t),[p,_,A]=m?[g,v,.72]:[d,g,/boxy|shirt/.test(t)?.84:.64],y=_[0]-p[0],R=_[1]-p[1],T=Math.hypot(y,R),C=[p[0]+y*A,p[1]+R*A],L=[-R/T*.3,y/T*.3],w=M=>[[u*(C[0]-L[0]+y/T*M),C[1]-L[1]+R/T*M],[u*(C[0]+L[0]+y/T*M),C[1]+L[1]+R/T*M]];m?c(w(0)):(a(w(0)),a(w(.02)))}if(n)/jacket|chore|shirt/.test(t)&&c([[-.4,2.78],[.4,2.78]]);else{if(/jacket|chore/.test(t))for(let u of[-1,1])a([[u*.2,2.98],[u*.19,2.6],[u*.235,1.75],[u*.24,l]]),c([[u*.19,2.77],[u*.4,2.77]]);if(t==="jacket")for(let u of[-1,1])c([[u*.2,2.45],[u*.27,l+.12]]),c([[u*.41,2.45],[u*.4,l+.12]]);if(/-open/.test(t)){let u=d=>.15+.05*jt(2.6-d);for(let d of[-1,1])a([3,2.6,2.1,l].map(g=>[d*(u(g)+.065),g]));for(let d=2.86;d>l+.1;d-=.2)f(-u(d)-.034,d);t==="shirt-open"&&c([[.27,2.72],[.43,2.72],[.43,2.55],[.35,2.51],[.27,2.55],[.27,2.72]])}else if(t==="sherpa"){o([[0,3.3],[0,l]],15,"rgba(0,0,0,.35)"),o([[0,3.3],[0,l]],8,"#a7aaae",[4,3]);for(let u of[-1,1])c([[u*.3,2.12],[u*.36,1.8]]);c(h.map(([u,d])=>[u,d+.06]))}else if(/shirt/.test(t)){a([[-.04,3.02],[-.04,l]]),a([[.04,3.02],[.04,l]]);for(let u=2.92;u>l+.1;u-=.2)f(0,u)}if(/polo/.test(t))for(let u of[2.95,2.85,2.76])f(0,u);if(/fleece|rain/.test(t)){let u=t==="rain"?[-.17,.17]:[0];for(let d of u)o([[d,3.2],[d,t==="rain"?l:2.72]],5,e?"#8d9099":"#55585f",[4,3])}t==="hoodie"&&c([[-.27,1.86],[-.27,1.98],[-.17,2.11],[.17,2.11],[.27,1.98],[.27,1.86]])}}else if(t==="leggings")c([[-.45,2.165],[.45,2.165]]),a([[-.45,.27],[.45,.27]]),c([[0,2.16],[0,n?1.62:1.74]]);else if(/trouser|cargo|short/.test(t)){let l=Jr[t]||.16,h=t==="trousers-baggy"?.03:0;if(c([[-.5,2.2],[.5,2.2]]),a([[-.7,l+.06],[.7,l+.06]]),n){c([[0,2.2],[0,1.6]]);for(let f of[-1,1])c([[f*.1,2.06],[f*.3,2.06],[f*.3,1.86],[f*.2,1.8],[f*.1,1.86],[f*.1,2.06]])}else{c([[0,2.2],[0,1.72]]),a([[.055,2.2],[.055,1.95],[.03,1.86],[0,1.83]]);for(let f of[-1,1])c([[f*.24,2.2],[f*.3,2.05],[f*.42,1.96]]),o([[f*(.235+h),1.6],[f*(.245+h),l+.03]],6,e?"rgba(255,255,255,.045)":"rgba(0,0,0,.05)")}if(t==="cargo")for(let f of[-1,1])c([[f*.36,1.19],[f*.5,1.19]])}}var lx=i=>{let t=new Ft(i),e={};return t.getHSL(e,ye),e.l<.42};function Wh(i,t,e,n,s=3.64){let r=(o,a)=>{let c=document.createElement("canvas");c.width=c.height=we;let l=c.getContext("2d");Vh=s,l.fillStyle=i,l.fillRect(0,0,we,we),l.save(),o&&o(l),l.restore(),n&&cx(l,n,lx(i),a);let h=new mn(c);return h.colorSpace=ye,h.anisotropy=8,h};return{front:r(t),back:r(e===!0?t:e,!0)}}var zh=(i,t,e=0)=>n=>{for(let s=1.3;s<3.7;s+=t)for(let[r,o,a]of i)n.fillStyle=r,n.fillRect(0,Jt(s+e+o+a),we,a*qt)},Fs=(i,t,e,n,s,r,o="700",a="center")=>{i.fillStyle=r,i.font=`${o} ${s*qt}px Helvetica, Arial, sans-serif`,i.textAlign=a,i.textBaseline="middle",i.fillText(t,Xt(e),Jt(n))},Ec=(i,t,e,n,s)=>{if(!t)return;let r=s*t.height/t.width;i.drawImage(t,Xt(e-s/2),Jt(n+r/2),s*qt,r*qt)},Kr={jacket_kanda:{slot:"outer",kind:"jacket",c:"#c9c4b4",art:"kanda",studs:"#8f8c84"},jacket_blue:{slot:"outer",kind:"jacket",c:"#2546a8",art:"blue",studs:"#e4e6ea"},jacket_green:{slot:"outer",kind:"chore",c:"#2c4a3e",studs:"#1b2d26"},jacket_rain:{slot:"outer",kind:"rain",c:"#57524c"},tee_donator:{slot:"top",kind:"tee-boxy",c:"#f1efe9",art:"donator"},tee_stripe:{slot:"top",kind:"tee",c:"#3158d8",art:"stripe"},tee_rhythm:{slot:"top",kind:"tee",c:"#1d1f27",art:"rhythm"},shirt_psg:{slot:"top",kind:"tee",c:"#1b2d5c",art:"psg"},long_adidas:{slot:"top",kind:"long",c:"#e3e6ee",art:"adidas"},fleece_denim:{slot:"top",kind:"fleece",c:"#34405f",weave:3},polo_stripe:{slot:"top",kind:"knit-polo",c:"#9cc3dc",art:"polo"},sweat_nike:{slot:"top",kind:"sweat",c:"#333a5e",art:"nike"},sweat_red:{slot:"top",kind:"sweat",c:"#f04330"},trousers_charcoal:{slot:"bottom",kind:"trousers",c:"#2e2e33"},trousers_tan:{slot:"bottom",kind:"trousers",c:"#b98f66"},trousers_green:{slot:"bottom",kind:"trousers",c:"#28443a"},trousers_hike:{slot:"bottom",kind:"trousers-baggy",c:"#b3a283"},trousers_khaki:{slot:"bottom",kind:"cargo",c:"#6d6a4e"},shorts_navy:{slot:"bottom",kind:"shorts",c:"#1f2740"},shorts_black:{slot:"bottom",kind:"shorts",c:"#2b2c30"},clogs_yellow:{slot:"shoes",kind:"clogs",c:"#ffd91f"},socks_green:{slot:"socks",kind:"socks",c:"#2f4a38"},hat_trapper:{slot:"hat",kind:"trapper",c:"#8d888d",art:"trapper"},beanie:{slot:"hat",kind:"beanie",c:"#7a4f38",art:"beanie",weave:4},cap_beige:{slot:"hat",kind:"cap",c:"#ecd9b8",art:"cap"},sunnies_cat:{slot:"glasses",kind:"cateye",c:"#17171b"},tote_white:{slot:"bag",kind:"tote",c:"#f3f0e6"}},hx={top:"tee tank tee-boxy polo long sweat hoodie shirt shirt-short knit-polo fleece",outer:"jacket chore rain sherpa",neck:"scarf",bottom:"trousers trousers-slim trousers-baggy leggings cargo shorts shorts-long",shoes:"sneakers boots clogs loafers sandals hikers",socks:"socks",hat:"beanie cap trapper",glasses:"glasses",bag:"tote"},Os=Object.fromEntries(Object.entries(hx).flatMap(([i,t])=>t.split(" ").map(e=>[e,i]))),ux={debardeur:"tank",knit:"sweat",longpolo:"knit-polo",baggy:"trousers-baggy",coat:"chore",jeans:"trousers",shoes:"sneakers",hat:"beanie",bag:"tote",sunglasses:"glasses"},Tc=i=>[i.form,i.type].map(t=>ux[t]||t).find(t=>Os[t]),_c={jacket:2,chore:2,cargo:2,trousers:2,"trousers-slim":2,"trousers-baggy":2,tote:2,sweat:1,hoodie:1,fleece:3,"knit-polo":4,beanie:0,trapper:0,rain:5,socks:4,shirt:1,cap:2};_c.sherpa="pile";_c.scarf=4;var Cc=i=>_c[i.replace("-open","")]??1;function fx(i,t){let e=t.width,n=t.height,s=[[.3,3.4],[.345,3],[.372,2.8],[.43,2.58],[.5,2.3],[.5,1.3]];i.save(),i.beginPath(),[...s,...s.map(([c,l])=>[-c,l]).reverse()].forEach(([c,l])=>i.lineTo(Xt(c),Jt(l))),i.clip();let r=.87/.47,o=3.17,a=(o-1.64)/.915;i.drawImage(t,Xt(0)-r/2*qt*1.01,Jt(o),r*qt,a*qt),i.restore();for(let c of[-1,1]){i.save(),i.beginPath(),[...s.map(([v,m])=>[c*v,m]),[c*1.12,1.3],[c*1.12,3.4]].forEach(([v,m])=>i.lineTo(Xt(v),Jt(m))),i.clip();let l=[e*(.5+c*.265),n*.13],h=[e*(.5+c*.435),n*.93],f=[Xt(c*.47),Jt(2.93)],u=[Xt(c*.675),Jt(1.86)],d=Math.hypot(h[0]-l[0],h[1]-l[1]),g=Math.hypot(u[0]-f[0],u[1]-f[1]);i.translate(...f),i.rotate(Math.atan2(u[1]-f[1],u[0]-f[0])),i.scale(g/d,1.85*qt/e),i.rotate(-Math.atan2(h[1]-l[1],h[0]-l[0])),i.drawImage(t,-l[0],-l[1]),i.restore()}}function Yh(i,t,e){let n=t.geo.boundingBox||(t.geo.computeBoundingBox(),t.geo.boundingBox),s=n.max.y,r=s-n.min.y,o=i.form==="tank"?n.max.x-n.min.x:i.slot==="bottom"?1:.96,{cloth:a,print:c}=e,l=h=>{if(i.stripes)for(let[f,u,d]of i.stripes)h.fillStyle=d,h.fillRect(0,Jt(s-f*r),we,Math.ceil((u-f)*r*qt));if(a){let f=i.cloth.w*o*qt,u=f*a.height/a.width;for(let d=0;d*f<we;d++)for(let g=0;g*u<we;g++)h.save(),h.translate((d+(d&1))*f,(g+(g&1))*u),h.scale(d&1?-1:1,g&1?-1:1),h.drawImage(a,0,0,f+1,u+1),h.restore()}};if(c&&i.form==="leggings"&&i.print.w>=1){let h=f=>{l(f),f.drawImage(c,Xt(n.min.x),Jt(s),(n.max.x-n.min.x)*qt,r*qt)};return[h,h]}return i.form==="scarf"?[f=>{let[u,d,g]=rs;for(let[v,m,p]of i.stripes||[])f.fillStyle=p,f.fillRect(Xt(g-.2),Jt(u-v*(u-d)),.4*qt,Math.ceil((m-v)*(u-d)*qt)+(m>=1?40:0));a&&l(f)},a?l:null]:c&&i.print.w>=.95&&/^(long|sweat|hoodie|knit-polo|shirt|shirt-open)$/.test(i.form)?[h=>{l(h),fx(h,c)},l]:[h=>{if(l(h),c){let f={x:.32,y:i.form==="tank"?.36:.24,w:.36,...i.print},u=f.w*o;h.drawImage(c,Xt((f.x-.5)*o),Jt(s-f.y*r),u*qt,u*qt*c.height/c.width)}},l]}var Ke=(i,t)=>[i,t],Xh=(i,t)=>({stripe:()=>Ke(zh([["#171b2c",0,.115]],.23,.04),!0),polo:()=>Ke(zh([["#7d1f2b",0,.034],["#d9722e",.034,.02],["#7d1f2b",.054,.024]],.155),!0),donator:()=>Ke(e=>{for(let n=0;n<4;n++)Ec(e,t.donator,0,2.5,.6)}),rhythm:()=>Ke(e=>{e.save(),e.translate(Xt(0),Jt(2.6)),e.rotate(.13),e.translate(-Xt(0),-Jt(2.6)),Ec(e,t.rhythm,0,2.6,.58),e.restore()}),psg:()=>Ke(e=>{e.fillStyle="#f7f5f0",e.fillRect(Xt(-.265),0,.53*qt,we),e.fillStyle="#e0263f",e.fillRect(Xt(-.2),0,.4*qt,we),e.filter="contrast(1.5) saturate(1.4)",Ec(e,t.crest,0,2.79,.18),e.filter="none",Fs(e,"QATAR",0,2.58,.1,"#fff"),Fs(e,"AIRWAYS",.03,2.5,.055,"#fff")},e=>{e.fillStyle="#f7f5f0",e.fillRect(Xt(-.265),0,.53*qt,we),e.fillStyle="#e0263f",e.fillRect(Xt(-.2),0,.4*qt,we)}),adidas:()=>Ke(e=>{e.fillStyle="#4a5166",e.beginPath(),e.moveTo(Xt(.12),Jt(3.4)),e.lineTo(Xt(.47),Jt(2.62)),e.lineTo(Xt(.44),Jt(2.1)),e.lineTo(Xt(.5),Jt(1.4)),e.lineTo(we,Jt(1.4)),e.lineTo(we,0),e.fill(),e.fillStyle="#f0358c";for(let n=0;n<3;n++){e.beginPath();let s=Xt(-.27+n*.032),r=Jt(2.76),o=(.035+n*.022)*qt;e.moveTo(s,r),e.lineTo(s+10,r),e.lineTo(s+10,r-o),e.lineTo(s+2,r-o+4),e.fill()}Fs(e,"BERLIN",.23,2.8,.04,"#f0358c"),Fs(e,"MARATHON",.23,2.76,.03,"#f0358c")}),nike:()=>Ke(e=>{e.fillStyle="#eef0f6",e.beginPath(),e.moveTo(Xt(-.27),Jt(2.79)),e.quadraticCurveTo(Xt(-.29),Jt(2.735),Xt(-.17),Jt(2.8)),e.quadraticCurveTo(Xt(-.265),Jt(2.765),Xt(-.27),Jt(2.79)),e.fill()}),kanda:()=>Ke(e=>{Fs(e,"KANDA",.3,2.8,.065,"#3b3c8c"),e.strokeStyle="#4a4a8f",e.lineWidth=.018*qt,e.beginPath(),e.moveTo(Xt(-.41),Jt(2.79)),e.lineTo(Xt(-.17),Jt(2.79)),e.stroke()}),blue:()=>Ke(e=>{e.fillStyle="#d8d3c6",e.fillRect(Xt(-.6),Jt(1.83),1.2*qt,we)},e=>{e.fillStyle="#d8d3c6",e.fillRect(Xt(-.6),Jt(1.83),1.2*qt,we)})}),qh=()=>({beanie:()=>Ke(i=>{let t=Jt;for(let[e,n,s]of[["#a9643c",4.52,.4],["#d3c04f",4.45,.07],["#8a4f35",4.38,.07],["#d3c04f",4.31,.07]])i.fillStyle=e,i.fillRect(0,t(n+s),we,s*qt)},!0),trapper:()=>Ke(i=>{let t=Jt;i.fillStyle="#7b4fc0",i.fillRect(Xt(-.13),t(4.5),.26*qt,.07*qt),i.fillStyle="#e8643c",i.fillRect(Xt(.03),t(4.485),.05*qt,.04*qt)}),cap:()=>Ke(i=>{for(let t=0;t<46;t++)i.fillStyle=["#cdbb97","#dcc9a2","#f6e9d0"][t%3],i.beginPath(),i.ellipse(Xt(Math.sin(t*12.9)*.6),(5.24-4.45-Math.sin(t*7.3)*.4)*qt,26+t%5*9,16+t%4*7,t,0,7),i.fill();i.fillStyle="#f28fb6",i.fillRect(Xt(-.2),(5.24-4.5)*qt,.4*qt,.085*qt),i.fillStyle="#8c4a7c";for(let t=0;t<11;t++)i.fillRect(Xt(-.165+t*.031),(5.24-4.485)*qt,.017*qt,.05*qt)})});var dx=`varying vec3 vP; varying vec3 vN;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float wv(float a){return sin(a)*(1.-smoothstep(.9,1.7,fwidth(a)));}
`,px={0:"float h = ns(q*70.)*.6+ns(q*140.)*.4; float amt=.007;",1:"float h = .5+.3*wv(q.x*190.)+.2*wv(q.y*190.+3.14*step(0.,sin(q.x*95.))); h = mix(h, ns(q*60.), .3); float amt=.0022;",2:"float h = .5+.4*wv((q.x+q.y)*215.); h = mix(h, ns(q*vec2(90.,40.)), .55); float amt=.002;",3:"float h = .5+.5*wv((q.x+q.y)*215.); h = mix(h, ns(q*vec2(120.,16.)), .6); float amt=.003;",4:"float cx=q.x*62.; float h = .5+.5*wv(q.y*150.+abs(sin(cx))*2.6)*.6+.4*abs(wv(cx))-.2; float amt=.0055;",5:"float h = ns(q*vec2(14.,20.))*.7+ns(q*40.)*.3; float amt=.007;",pile:"float h = ns(q*46.+ns(q*19.)*3.)*.65+ns(q*95.)*.35; float amt=.013;",chunky:"float cx=q.x*34.; float h = .5+.42*wv(cx*2.)+.2*wv(q.y*88.+abs(sin(cx))*2.4)*(.6+.4*wv(cx*2.)); float amt=.012;",rib:"float h = .5+.5*wv(q.x*230.); float amt=.004;",hair:"float an=atan(vP.x,vP.z+.1); float h=.5+.28*wv(an*88.+ns(vP.xy*7.)*7.)+.22*wv(an*170.+ns(vP.yz*9.)*9.); float amt=.0055;",tache:"float h=.5+.5*wv((abs(vP.x)*1.15+(3.68-vP.y)*.45)*240.+ns(vP.xy*50.)*3.); float amt=.0035;",skin:"float h=ns(q*60.)*.5+ns(q*110.)*.5; float amt=.0009;"},mx={0:.95,1:.88,2:.82,3:.8,4:.92,5:.48,rib:.92,chunky:.95,pile:.97,hair:.56,tache:.7,skin:.58},gx={0:.3,1:.13,2:.11,3:.3,4:.24,5:.03,rib:.34,chunky:.42,pile:.55,hair:.5,tache:.4,skin:.03};function Oe({color:i="#fff",tex:t,top:e=3.64,weave:n=1,extra:s=""}){let r=new on({color:t?"#fff":i,roughness:mx[n],sheen:/skin|hair|tache|5/.test(n)?0:.35,sheenRoughness:.6,sheenColor:new Ft(t?"#888":i).lerp(new Ft("#fff"),.3),specularIntensity:n==="skin"?.7:.55});return n==="hair"&&(r.clearcoat=.12,r.clearcoatRoughness=.45),r.onBeforeCompile=o=>{t&&(o.uniforms.fr={value:t.front},o.uniforms.bk={value:t.back}),o.vertexShader=`varying vec3 vP; varying vec3 vN;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vP = position; vN = normal;`),o.fragmentShader=dx+(t?`uniform sampler2D fr, bk;
`:"")+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      ${t?`vec2 u = vec2((vP.x + 1.12) / 2.24, (vP.y - ${(e-2.24).toFixed(3)}) / 2.24), ux = dFdx(u), uy = dFdy(u);
      diffuseColor.rgb *= vN.z + vP.z * .5 > -.03 ? textureGrad(fr, u, ux, uy).rgb : textureGrad(bk, u, ux, uy).rgb;`:""}
      vec2 q = abs(vN.z) >= abs(vN.x) ? vP.xy : vP.zy; ${px[n]}
      diffuseColor.rgb *= 1. + (h - .5) * ${gx[n].toFixed(3)};
      ${s}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { float hh = h * amt; vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1);
        vec3 gr = sign(dt) * (clamp(dFdx(hh), -.004, .004) * r1 + clamp(dFdy(hh), -.004, .004) * r2); normal = normalize(abs(dt) * normal - gr); }`)},r.tex=t,r.customProgramCacheKey=()=>[n,!!t,e,s].join(),r}var Zh=(i,t,e)=>.3*i+.59*t+.11*e,Qh=i=>"#"+i.map(t=>Math.round(t).toString(16).padStart(2,"0")).join(""),Jh=i=>i.sort((t,e)=>t-e)[i.length>>1];function Kh(i,t){let n=220/Math.max(i.width,i.height),s=document.createElement("canvas");s.width=Math.max(1,i.width*n|0),s.height=Math.max(1,i.height*n|0);let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(i,0,0,s.width,s.height);let{width:o,height:a}=s,c=r.getImageData(0,0,o,a).data,l=(S,nt)=>c[(nt*o+S)*4+3]>200,h=(S,nt)=>{let G=(nt*o+S)*4;return[c[G],c[G+1],c[G+2]]},f=o,u=0,d=a,g=0,v={};for(let S=0;S<a;S++)for(let nt=0;nt<o;nt++)if(l(nt,S)){f=Math.min(f,nt),u=Math.max(u,nt),d=Math.min(d,S),g=Math.max(g,S);let G=h(nt,S),ct=G.map(ot=>ot>>5).join();(v[ct]||=[]).push(G)}let m=Object.values(v).sort((S,nt)=>nt.length-S.length)[0];if(!m)return{color:"#c9ccd6"};let p=[0,1,2].map(S=>Jh(m.map(nt=>nt[S]))),_=Zh(...p),A={color:Qh(p)};if(t!=="top"&&t!=="outer"&&t!=="bottom")return A;let y=S=>{let nt=Zh(...S),G=(nt+8)/(_+8),ct=Math.hypot(...S.map((et,B)=>et-p[B]*G))/Math.max(1,Math.sqrt(G)),ot=Math.abs(nt-_);return Math.max((ct-26)/26,(ot-(nt<_?78:58))/30)},R=u-f+1,T=g-d+1,C=t==="bottom",L=f+R*(C?.1:.3)|0,w=f+R*(C?.42:.7)|0,M=d+T*.16|0,I=d+T*.9|0,W=[],O=0,X=0,J=w,z=L,it=I,V=M;for(let S=M;S<I;S++){let nt=0,G=0,ct=[];for(let ot=L;ot<w;ot++)if(l(ot,S)){G++;let et=h(ot,S);y(et)>0&&(nt++,ct.push(et),J=Math.min(J,ot),z=Math.max(z,ot),it=Math.min(it,S),V=Math.max(V,S))}O+=nt,X+=G,W.push([G?nt/G:0,ct])}let lt=O/Math.max(1,X);if(lt<.006)return A;let pt=W.filter(S=>S[0]>.72||S[0]<.28).length/W.length,At=[],Ct=null;W.forEach(([S,nt],G)=>{S>.5?(Ct||={a:G,cols:[]},Ct.b=G+1,Ct.cols.push(...nt)):Ct&&(At.push(Ct),Ct=null)}),Ct&&At.push(Ct);let kt=At.filter(S=>S.b-S.a>1),Q=kt.length===1&&kt[0].a<3&&kt[0].b>W.length*.04;if(!C&&pt>.68&&(kt.length>1||Q)){let S=kt.map(G=>[(G.a+M-d)/T,(G.b+M-d)/T,Qh([0,1,2].map(ct=>Jh(G.cols.map(ot=>ot[ct]))))]),nt=(S[S.length-1][0]-S[0][0])/(S.length-1);if(kt[0].a<3&&(S[0][0]=0),S.length>2){let G=S[0];for(;G[0]-nt>0;)G=[G[0]-nt,G[1]-nt,G[2]],S.unshift(G);for(G=S[S.length-1];G[1]+nt<1;)G=[G[0]+nt,G[1]+nt,G[2]],S.push(G)}return A.stripes=S.map(G=>G.map(ct=>typeof ct=="number"?+ct.toFixed(3):ct)),A}let st=(S,nt,G,ct,ot,et)=>{let B=document.createElement("canvas"),E=Math.min(1,ot/Math.max(G/n,ct/n));B.width=Math.max(1,G/n*E|0),B.height=Math.max(1,ct/n*E|0);let x=B.getContext("2d");if(x.drawImage(i,S/n,nt/n,G/n,ct/n,0,0,B.width,B.height),et){let N=x.getImageData(0,0,B.width,B.height),Y=N.data;for(let K=0;K<Y.length;K+=4)Y[K+3]=Y[K+3]<200?0:255*Math.min(1,Math.max(0,y([Y[K],Y[K+1],Y[K+2]])*1.6+.25));x.putImageData(N,0,0)}return B.toDataURL("image/webp",.85)},xt=(z-J)/(w-L)>.85&&(V-it)/(I-M)>.8;if(t==="outer"&&lt>.3)return A;if(t!=="outer"&&(C?lt>.25:xt&&lt>.1)){let S=R*(C?.26:.34),nt=T*(C?.3:.42),G=C?f+R*.13:f+R*.33,ct=d+T*(C?.3:.34);return A.cloth={img:st(G,ct,S,nt,300),w:+(S/R).toFixed(3)},A}if(C)return A;J=w,z=L,it=I,V=M;let ht=f+R*.24|0,Rt=f+R*.76|0,Dt=d+T*.78|0,Lt={},Ut={};for(let S=M;S<Dt;S++)for(let nt=ht;nt<Rt;nt++)l(nt,S)&&y(h(nt,S))>.2&&(Lt[nt]=(Lt[nt]||0)+1,Ut[S]=(Ut[S]||0)+1);let j=Object.keys(Lt).filter(S=>Lt[S]>1).map(Number),rt=Object.keys(Ut).filter(S=>Ut[S]>1).map(Number);return j.length<4||rt.length<3||(J=Math.min(...j)-1,z=Math.max(...j)+2,it=Math.min(...rt)-1,V=Math.max(...rt)+2,V-it<T*.04&&z-J>R*.4)||t==="outer"&&((z-J)/R>.2||Math.abs((J+z)/2-f-R/2)<R*.08)||(A.print={img:st(J,it,z-J,V-it,420,!0),x:+((J-f)/R).toFixed(3),y:+((it-d)/T).toFixed(3),w:+((z-J)/R).toFixed(3)}),A}var Rc={};kc(Rc,{crest:()=>yx,donator:()=>xx,rhythm:()=>vx});var xx="data:image/webp;base64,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",vx="data:image/webp;base64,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",yx="data:image/webp;base64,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";var $r=i=>new Promise(t=>{let e=new Image;e.crossOrigin="anonymous",e.onload=()=>t(e),e.onerror=()=>t(null),e.src=i});async function eu(i,t="tee"){let e=await $r(i);if(!e)return{color:"#c9ccd6"};try{return Kh(e,Os[Tc({form:t})]||"top")}catch{return{color:"#c9ccd6"}}}var zs=i=>new on({roughness:.34,clearcoat:.7,clearcoatRoughness:.16,...i}),nu={},iu=Promise.all(["donator","rhythm","crest"].map(async i=>{nu[i]=await $r(Rc[i])}));async function su(i){let t=Kr[i]||Kr[i.id];if(t&&!i.form)return{id:i.id||i,...t,form:t.kind};let e=Tc(i);if(!e)return null;let n=i.color?{}:i.img?await eu(i.img,e):{color:"#c9ccd6"},s={id:i.id||e,slot:Os[e],form:e,c:i.color||n.color,stripes:i.stripes||n.stripes,print:i.print||n.print,cloth:i.cloth||n.cloth,weave:/^(rib|chunky)$/.test(i.weave)?i.weave:void 0};return s.images={print:s.print&&await $r(s.print.img),cloth:s.cloth&&await $r(s.cloth.img)},s}function ru(i){if(i.slot==="shoes")return Oe({color:i.c,weave:i.form==="clogs"?"skin":2});if(i.slot==="socks"||i.slot==="bag")return Oe({color:i.c,weave:Cc(i.form)});let t=Gh(i.slot),e=i.art?(Xh(i.c,nu)[i.art]||qh()[i.art])():i.stripes||i.print||i.cloth?Yh(i,yi(i.form),i.images):[];return Oe({tex:Wh(i.c,e[0],e[1],i.form,t),top:t,weave:i.weave??Cc(i.form)})}var Bs=i=>{i.tex&&Object.values(i.tex).forEach(t=>t.dispose()),i.dispose()};function Ax(i){let t=new pe,e=zs({color:i,roughness:.12,clearcoat:1,clearcoatRoughness:.03}),n=zs({color:"#0b0b10",roughness:.04,clearcoat:1,clearcoatRoughness:.02}),s=(o,a)=>{let c=new pi,l=(h,f)=>[o*(.185+(h-.185)*a),f*a];return c.moveTo(...l(.03,.05)),c.bezierCurveTo(...l(.12,.095),...l(.24,.085),...l(.4,.15)),c.bezierCurveTo(...l(.385,0),...l(.3,-.125),...l(.18,-.12)),c.bezierCurveTo(...l(.08,-.115),...l(.035,-.05),...l(.03,.05)),c};for(let o of[-1,1]){let a=s(o,1);a.holes.push(s(o,.76));let c=new pe;c.add(new Ot(new Cs(a,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:5,curveSegments:24}),e));let l=new Ot(new Cs(s(o,.8),{depth:.012,bevelEnabled:!1,curveSegments:24}),n);l.position.z=.008,c.add(l),c.rotation.y=o*.3,c.position.z=.06,t.add(c);let h=new Ot(new Kn(new Nn([[.385,.11,-.04],[.47,.1,-.16],[.485,.06,-.5],[.47,-.02,-.62]].map(f=>new P(f[0]*o,f[1],f[2]))),24,.02,10),e);h.scale.y=1,t.add(h)}let r=new Ot(new Es(.02,.08,8,16),e);return r.rotation.z=Math.PI/2,r.position.set(0,.035,.085),t.add(r),t.position.set(0,3.915,.475),t}var cn=(i,t,e)=>{let n=i.isObject3D?i:new Ot(i,t);return n.traverse(s=>{s.isMesh&&(s.castShadow=s.receiveShadow=!s.userData.clear)}),e.add(n),n},Ic=(i,t,e=40)=>new Kn(new Nn(i.map(n=>new P(...n))),e,t,8);function ou(i,t,e,n){if(i.slot==="glasses")return cn(Ax(i.c),0,e);let{geo:s,F:r}=yi(n&&/^(boots|socks|sandals)$/.test(i.form)?"low"+i.form:i.form);if(cn(s,t,e),i.form==="jacket"||i.form==="chore"){let o=i.form==="jacket",a=zs({color:i.studs||(o?"#b9bbc0":new Ft(i.c).multiplyScalar(.6)),metalness:o?.8:0,roughness:.35,clearcoat:0}),c=(h,f)=>{let u=new Ot(new gn(.021,16,10),a);u.scale.z=.5,u.position.set(h,f,r.front(h,f)),cn(u,0,e)},l=o?.2:.155;for(let h=2.75;h>(o?1.8:1.6);h-=.24)c(l+.05*Math.max(0,Math.min(1,2.6-h)),h);o&&(c(-.29,2.67),c(.29,2.67))}if(i.form==="hoodie"){let o=Oe({color:"#e9e7e1",weave:4});for(let a of[-1,1])cn(Ic([[a*.07,2.99,r.front(a*.07,2.99)-.01],[a*.085,2.88,r.front(a*.085,2.88)+.016],[a*.09,2.68+a*.02,r.front(a*.09,2.68)+.016]],.0125),o,e)}if(i.form==="sherpa"){cn(yi("sherpa-trim").geo,Oe({color:new Ft(i.c).multiplyScalar(.8),weave:1}),e);let o=new Ot(new Es(.012,.05,6,12),zs({color:"#b9bbc0",metalness:.8,roughness:.35,clearcoat:0}));o.position.set(0,3.02,r.front(0,3.02)+.012),cn(o,0,e)}if(i.form==="hikers"&&cn(yi("rand").geo,Oe({color:"#2b2928",weave:"skin"}),e),i.slot==="shoes"&&(cn(yi({clogs:"clogsole",sandals:"sandalsole",hikers:"hikersole"}[i.form]||"sole").geo,Oe({color:{clogs:new Ft(i.c).multiplyScalar(.82),sneakers:"#f4f2ec",boots:"#2c2825",loafers:"#2c2825",sandals:"#2a2b2f",hikers:"#232221"}[i.form],weave:"skin"}),e),/sneakers|boots|hikers/.test(i.form))){let o=Oe({color:{boots:"#3a2d22",hikers:"#f0dcdc"}[i.form]||"#fbfaf6",weave:4}),a=(c,l)=>{for(let h=.6;h>0;h-=.004)if(r.at(c,h,l)<0)return h;return .1};for(let c of[-1,1])for(let l=0;l<4;l++){let h=.1+l*.042,f=c*(.262+l*.005);cn(Ic([-.06,-.03,0,.03,.06].map(u=>[f+u,a(f+u,h)+.008,h+u*(l%2?.25:-.25)]),.0115,12),o,e)}}i.slot==="bag"&&cn(Ic([[.8,2,.14],[.7,2.5,.26],[.42,3.06,.2],[.36,3.17,-.02],[.42,3.06,-.26],[.7,2.5,-.3],[.8,2,-.16]],.022,60),t,e)}function au(i){let t=new Qi,e=new Zi(i);t.environment=e.fromScene(new Zr,.04).texture,t.environmentIntensity=.62;let n=new Ps(16775922,2.3);n.position.set(3.4,7,5),n.target.position.set(0,2.2,0),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=6,n.shadow.normalBias=.025,n.shadow.bias=-4e-4,Object.assign(n.shadow.camera,{left:-2.6,right:2.6,top:3.2,bottom:-3.2,near:1,far:18}),t.add(n,n.target);let s=new Ps(14542079,.5);return s.position.set(-5,2,2),t.add(s,new zr(16777215,14209791,.35)),t}function cu(i){let t=new Ir({antialias:!0,alpha:!0,...i});return t.toneMapping=cc,t.toneMappingExposure=.95,t.shadowMap.enabled=!0,t.shadowMap.type=ac,t}var jh,$h=Promise.resolve();function Mx(i,{size:t=320,type:e="image/png"}={}){return $h=$h.catch(()=>0).then(async()=>{await iu;let n=await su(i);if(!n)return null;jh||=(()=>{let m=cu({preserveDrawingBuffer:!0});return{R:m,scene:au(m),cam:new Ee(14,1,1,90)}})();let{R:s,scene:r,cam:o}=jh,a=new pe,c=n.slot==="glasses"?null:ru(n);ou(n,c,a);let l={shoes:-.75,socks:-.6,bag:-1.25,hat:-.3,glasses:-.12}[n.slot]||0;a.rotation.y=l,(n.slot==="hat"||n.slot==="glasses")&&(a.position.y=-1.6),r.add(a),a.updateMatrixWorld(!0);let h=new Un().setFromObject(a,!0),f=h.getCenter(new P),u=h.getSize(new P),d=Math.max(u.x,u.y)*1.05/2/Math.tan(7*Math.PI/180)+u.z/2,g={shoes:.32,socks:.3}[n.slot]||.09;o.position.set(f.x,f.y+d*g,f.z+d),o.lookAt(f),s.setSize(t,t,!1),s.render(r,o);let v=s.domElement.toDataURL(e,.9);return r.remove(a),c&&Bs(c),v})}var lu={skin:"#eab48f",hair:"messy",hairColor:"#573c2c",beard:"moustache",beardColor:"#33241d",brows:"full",browColor:"#33241d",eyes:"#7a4f27",earrings:"left",glasses:"none",glassesColor:"#1d1b1c",tattoos:"none",sidesColor:null,lines:"none"},tu={skin:"#d9a47e",hair:"short",hairColor:"#4a3426",beard:"none",beardColor:null,brows:"full",browColor:null,eyes:"#7a4f27",earrings:"none",glasses:"none",glassesColor:"#1d1b1c",tattoos:"none",sidesColor:null,lines:"none"},Pc={hair:Object.keys(Us),beard:["none","shadow","stubble","moustache","short","beard"],brows:["full","thin","bushy"],earrings:["none","left","right","both"],glasses:["none","round","square"],tattoos:["none","arms"],lines:["none","soft"]};function hu(i){if(!i)return{...lu};let t={...tu};for(let e in tu)(Pc[e]?Pc[e].includes(i[e]):/^#[0-9a-f]{6}$/i.test(i[e]))&&(t[e]=i[e]);return t}var jr={},vn=(i,t)=>i in jr?jr[i]:jr[i]=t();function bx(i,t){let e=new pe,n=zs({color:t,roughness:.3,clearcoat:.5}),s=new on({color:"#fff",transparent:!0,opacity:.1,roughness:.05,depthWrite:!1}),r=(o,a,c)=>new P(o,a,c);for(let o of[-1,1]){let a=new pe,c=[],l=i==="round"?1:.5;for(let f=0;f<40;f++){let u=f/40*Math.PI*2,d=Math.cos(u),g=Math.sin(u);c.push(r(Math.sign(d)*Math.abs(d)**l*.142,Math.sign(g)*Math.abs(g)**l*(i==="round"?.142:.112),0))}a.add(new Ot(new Kn(new Nn(c,!0),80,.0145,10,!0),n));let h=new Ot(new Or(new pi(c.map(f=>new ft(f.x,f.y)))),s);h.castShadow=!1,h.userData.clear=!0,a.add(h),a.position.set(o*.182,0,.045),a.rotation.y=o*.24,e.add(a),e.add(new Ot(new Kn(new Nn([r(o*.318,.03,.012),r(o*.44,.03,-.12),r(o*.485,0,-.48),r(o*.47,-.07,-.58)]),24,.0135,8),n))}return e.add(new Ot(new Kn(new Nn([r(-.045,.012,.078),r(0,.032,.092),r(.045,.012,.078)]),12,.0135,8),n)),e.position.set(0,3.915,.475),e}function Sx(i,{turn:t=-.32,onready:e,person:n}={}){let s=matchMedia("(prefers-reduced-motion: reduce)").matches,r=cu({powerPreference:"low-power"}),o=r.domElement;Object.assign(o.style,{display:"block",width:"100%",height:"100%",touchAction:"pan-y",cursor:"grab",outlineOffset:"-2px"}),o.tabIndex=0,o.setAttribute("role","img"),o.setAttribute("aria-label","3D figure wearing the fit. Arrow keys turn it."),i.append(o);let a=au(r),c=document.createElement("canvas");c.width=c.height=128;let l=c.getContext("2d"),h=l.createRadialGradient(64,64,4,64,64,64);h.addColorStop(0,"rgba(20,20,30,.34)"),h.addColorStop(.45,"rgba(20,20,30,.15)"),h.addColorStop(1,"rgba(20,20,30,0)"),l.fillStyle=h,l.fillRect(0,0,128,128);let f=new Ot(new qi(2.3,1.7),new dn({map:new mn(c),transparent:!0,depthWrite:!1,toneMapped:!1}));f.rotation.x=-Math.PI/2,f.position.y=-.005,a.add(f);let u=new Ee(20,1,1,60),d=new pe,g=new pe;d.rotation.y=t,a.add(d);let v=.9;g.scale.setScalar(v),g.position.y=3.1*(1-v),d.add(g);let m=(et,B,E=d)=>{let x=et.isObject3D?et:new Ot(et,B);return x.traverse(N=>{N.isMesh&&(N.castShadow=N.receiveShadow=!N.userData.clear)}),E.add(x),x},p=Oe({color:lu.skin,weave:"skin"}),_=m(vn("body",()=>Ns()),p),A="body",y=m(vn("feet",Eh),p);for(let et of[1,-1])m(vn("hand"+et,()=>wh(et)),p);let R,T,C,L,w,M,I,W=!1,O=!1,X=()=>T.traverse(et=>{let B=et.material;B&&B!==p&&(B.map?.dispose(),B.dispose()),et.geometry&&!Object.values(jr).includes(et.geometry)&&et.geometry.dispose()});function J(et){let B=hu(et),E="#"+new Ft(B.hairColor).multiplyScalar(.55).getHexString();T&&(g.remove(T),X()),T=new pe,g.add(T),w=null,p.color.set(B.skin),R&&Bs(R),R=B.tattoos==="arms"?Oe({tex:Ah(B.skin),weave:"skin"}):null,_.material=R||p;let x=Oe({color:B.hairColor,weave:"hair",extra:B.sidesColor?`diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${new Ft(B.sidesColor).toArray().map($=>$.toFixed(4))}) * (1. + (h - .5) * .5), smoothstep(4.46, 4.2, vP.y + (ns(vP.xz * 30.) - .5) * .12));`:""}),N=Oe({color:B.beardColor||E,weave:"tache"}),Y=Oe({color:B.browColor||E,weave:"tache"}),K=Oe({color:B.skin,weave:"skin",extra:`
      float lip = smoothstep(1.15, .85, length((vP.xy - vec2(0., 3.537)) / vec2(.108, .05))) * step(.3, vP.z);
      float blush = smoothstep(.17, .0, length(vec2(abs(vP.x) - .27, vP.y - 3.75))) * smoothstep(.1, .35, vP.z) * .3 + smoothstep(.09, .0, length(vP - vec3(0., 3.74, .6))) * .25;
      float stubble = smoothstep(3.6, 3.45, vP.y) * smoothstep(3.25, 3.38, vP.y) * smoothstep(-.1, .2, vP.z) * ${({moustache:.13,shadow:.2,stubble:.42,beard:.3}[B.beard]||0).toFixed(2)};
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.875, .592, .727), lip * .75); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.045, .724, .8), blush); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .13, .1), stubble);${B.lines==="soft"?`
      { float ax = abs(vP.x), f = 0.; // smile folds, forehead creases and the corners of the eyes
        float fold = abs(ax - mix(.085, .185, smoothstep(3.74, 3.5, vP.y))) ; f += smoothstep(.013, .0, fold) * smoothstep(3.47, 3.53, vP.y) * smoothstep(3.75, 3.68, vP.y) * .6;
        for (int i = 0; i < 3; i++) { float y0 = 4.17 + float(i) * .055 + .012 * cos(vP.x * 14. + float(i)); f += smoothstep(.0065, .0, abs(vP.y - y0)) * smoothstep(.25, .12, ax) * .55; }
        for (int i = 0; i < 2; i++) { float y0 = 3.9 - float(i) * .035 + (ax - .33) * (float(i) - .3) * -.5; f += smoothstep(.006, .0, abs(vP.y - y0)) * smoothstep(.325, .345, ax) * smoothstep(.41, .38, ax) * .5; }
        diffuseColor.rgb *= 1. - vec3(.3, .42, .46) * f * smoothstep(.0, .15, vP.z); }`:""}`}),Z=/none|shadow|short/.test(B.beard)||B.beard==="stubble",bt=B.brows;m(vn("head"+Z,()=>Sh(Z)),K,T);for(let $ of[1,-1])m(vn("brow"+$+bt,()=>Ih($,bt)),Y,T);(B.beard==="moustache"||B.beard==="beard")&&m(vn("tache",Rh),N,T),B.beard==="short"&&m(vn("shortbeard",_h),N,T),B.beard==="beard"&&m(vn("beard",Ch),N,T);for(let[$,dt]of[[1,"left"],[-1,"right"]])(B.earrings===dt||B.earrings==="both")&&m(Lh($),0,T);return C=m(Ph(p,B.eyes),0,T),C.traverse($=>{$.castShadow=!1}),M=B.glasses==="none"?null:m(bx(B.glasses,B.glassesColor),0,T),I=$=>{let dt=vn("hair"+B.hair+$,()=>Th(B.hair,$));return dt?m(dt,x,T):new pe},L=I(!1),it&&(z(),Ut()),B}function z(){W&&(w||=I(!0)),L.visible=!W,w&&(w.visible=W),M&&(M.visible=!O)}let it=!1;J(n);let V=new pe;d.add(V);let lt=new pe;g.add(lt);let pt=[],At=0,Ct=0,kt=0,Q=0,st=0,xt=new Map,ht=et=>{let B=et.id+et.c+et.form+(et.weave||"");return xt.has(B)||xt.set(B,ru(et)),xt.get(B)};async function Rt(et){let B=++At;await iu;let E=(await Promise.all((et||[]).map(su))).filter(Boolean);if(B!==At)return pt;let x={};for(let $ of E)x[$.slot]=$;let N=E.findLast($=>/^shirt/.test($.form)),Y=E.findLast($=>/^(tee|tee-boxy|tank|long)$/.test($.form));N&&Y&&(x.top===N||x.top===Y)&&(x.top=Y.form==="tee-boxy"?{...Y,form:"tee"}:Y,x.over={...N,slot:"over",form:N.form+"-open"});let K=E.findLast($=>$.form==="sweat");N&&K&&(x.top===N||x.top===K)&&(x.top=K,x.under={...N,slot:"under",form:"collar",stripes:null,print:null,art:null}),pt=Object.values(x).map($=>$.id),!x.top&&x.outer&&(x.top={id:"_under",slot:"top",form:"tee",c:"#26262b"}),x.bottom||(x.bottom={id:"_boxers",slot:"bottom",form:x.top?"lowboxers":"boxers",c:"#19191b"}),V.clear(),lt.clear(),y.visible=!x.shoes&&!x.socks,x.shoes?.form==="sandals"&&!x.socks&&cn(yi("foot").geo,p,V);for(let $ of Object.values(x)){let dt=new pe;($.slot==="hat"||$.slot==="glasses"?lt:V).add(dt),ou($,$.slot==="glasses"?0:ht($),dt,!/short|boxers/.test(x.bottom.form))}let Z=new Set(Object.values(x).map($=>$.id+$.c+$.form+($.weave||"")));if(xt.size>24)for(let[$,dt]of xt)Z.has($)||(Bs(dt),xt.delete($));let bt=/leggings|boxers/.test(x.bottom.form)?"body":/short/.test(x.bottom.form)?"legs":"half";return bt!==A&&(_.geometry=vn(bt,()=>bt==="body"?Ns():bt==="legs"?Ns(.2,[1.3,2.1]):Ns(2.1)),A=bt),W=!!x.hat,O=!!x.glasses,z(),s||(kt=1,st=st||0),Ut(),pt}function Dt(){let et=i.clientWidth||300,B=i.clientHeight||480;r.setPixelRatio(Math.min(devicePixelRatio||1,2)),r.setSize(et,B,!1),Lt(et/B),Ut()}function Lt(et,B=u){B.aspect=et;let E=Math.tan(B.fov*Math.PI/360),x=Math.max(4.95/2/E,2.5/2/E/et);B.position.set(0,2.3+x*.1,x),B.lookAt(0,2.26,0),B.updateProjectionMatrix()}let Ut=()=>{Ct||=requestAnimationFrame(j)};function j(){Ct=0;let et=!1;if(kt>.01){kt*=.88;let B=Math.sin(kt*9)*kt*.035;d.scale.set(1-B,1+B,1-B),et=!0}else d.scale.setScalar(1);if(Math.abs(st)>8e-4&&(d.rotation.y+=st,st*=.94,et=!0),Q>0){Q=Math.max(0,Q-.09);let B=Math.sin(Q*Math.PI);C.lids.forEach(E=>{E.rotation.x=-.62+B*1.15}),et=!0}r.render(a,u),et&&Ut()}let rt=null;o.addEventListener("pointerdown",et=>{rt=et.clientX,st=0,o.setPointerCapture(et.pointerId),o.style.cursor="grabbing"}),o.addEventListener("pointermove",et=>{if(rt===null)return;let B=(et.clientX-rt)*.011;rt=et.clientX,d.rotation.y+=B,st=s?0:B*.6,Ut()});for(let et of["pointerup","pointercancel"])o.addEventListener(et,()=>{rt=null,o.style.cursor="grab",Ut()});o.addEventListener("keydown",et=>{let B={ArrowLeft:-1,ArrowRight:1}[et.key];B&&(et.preventDefault(),s?d.rotation.y+=B*.3:st=B*.03,Ut())});let S=new ResizeObserver(Dt);S.observe(i);let nt=s?0:setInterval(()=>{!document.hidden&&o.isConnected&&(Q=1,Ut())},4600);function G({width:et=480,height:B=800,angle:E=t,type:x="image/png"}={}){let N=d.rotation.y,Y=r.getPixelRatio();d.rotation.y=E,d.scale.setScalar(1),C.lids.forEach(Z=>{Z.rotation.x=-.62}),r.setPixelRatio(1),r.setSize(et,B,!1),Lt(et/B),r.render(a,u);let K=o.toDataURL(x,.9);return d.rotation.y=N,r.setPixelRatio(Y),Dt(),ct(),K}let ct=()=>{cancelAnimationFrame(Ct),Ct=0,j()};Dt(),it=!0;let ot=Rt([]).then(()=>{e&&e()});return{wear:Rt,setPerson:J,snapshot:G,ready:ot,get fit(){return[...pt]},turnTo(et){d.rotation.y=et,st=0,Ut()},destroy(){S.disconnect(),clearInterval(nt),cancelAnimationFrame(Ct),xt.forEach(Bs),R&&Bs(R),X(),r.dispose(),o.remove()},_:{cam:u,man:d,R:r,scene:a,tickNow:ct}}}return vu(Ex);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
