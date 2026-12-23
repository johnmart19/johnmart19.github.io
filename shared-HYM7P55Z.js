var Nf={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ff={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bu=0,$c=1,zu=2;var Es=1,ku=2,Sr=3,oi=0,_n=1,Mn=2,Rs=0,br=1,Ps=2,Kc=3,Qc=4,Gu=5;var Ls=100,Vu=101,Hu=102,Wu=103,Xu=104,qu=200,Yu=201,Ju=202,Zu=203,jc=204,th=205,$u=206,Ku=207,Qu=208,ju=209,t0=210,e0=211,n0=212,i0=213,s0=214,Sa=0,ba=1,Ca=2,sr=3,Ta=4,Aa=5,wa=6,Ea=7,eh=0,r0=1,o0=2,Ai=0,nh=1,ih=2,sh=3,Ao=4,rh=5,oh=6,ah=7;var lh=300,Ji=301,ps=302,wo=303,Eo=304,os=1e3,xi=1001,Ra=1002,en=1003,rl=1004;var ch=1005;var En=1006,a0=1007;var Is=1008;var Bn=1009,hh=1010,uh=1011,Cr=1012,ol=1013,ai=1014,Pn=1015,li=1016,al=1017,ll=1018,Ds=1020,fh=35902,dh=35899,ph=1021,mh=1022,ci=1023,yi=1026,wi=1027,cl=1028,hl=1029,ms=1030,ul=1031;var fl=1033,Ro=33776,Po=33777,Lo=33778,Io=33779,dl=35840,pl=35841,ml=35842,gl=35843,_l=36196,xl=37492,vl=37496,yl=37488,Ml=37489,Do=37490,Sl=37491,bl=37808,Cl=37809,Tl=37810,Al=37811,wl=37812,El=37813,Rl=37814,Pl=37815,Ll=37816,Il=37817,Dl=37818,Ul=37819,Nl=37820,Fl=37821,Ol=36492,Bl=36494,zl=36495,kl=36283,Gl=36284,Uo=36285,Vl=36286;var $r=2300,Pa=2301,va=2302,Ic=2303,Dc=2400,Uc=2401,Nc=2402;var l0=3200;var Hl=0,c0=1,Zi="",vn="srgb",Kr="srgb-linear",Qr="linear",He="srgb";var ya=7680;var h0=519,u0=512,f0=513,d0=514,gh=515,p0=516,m0=517,_h=518,xh=519,g0=35044;var vh="300 es",Zn=2e3,rr=2001;function Of(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bf.Float16Array=Float16Array);function zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _0(){let i=or("canvas");return i.style.display="block",i}var Jh={},ar=null;function yh(...i){let t="THREE."+i.shift();ar?ar("log",t,...i):console.log(t,...i)}function x0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=x0(i);let t="THREE."+i.shift();if(ar)ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=x0(i);let t="THREE."+i.shift();if(ar)ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in Jh||(Jh[t]=!0,pe(...i))}function v0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var y0={[Sa]:Sa,[Ca]:wa,[Ta]:Ta,[sr]:Aa,[ba]:ba,[wa]:Ca,[Ea]:Ea,[Aa]:sr},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,qr=Math.PI/180,lr=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function Mh(i,t){return(i%t+t)%t}function kf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gf(i,t,e){return i!==t?(e-i)/(t-i):0}function Yr(i,t,e){return(1-e)*i+e*t}function Vf(i,t,e,n){return Yr(i,t,1-Math.exp(-e*n))}function Hf(i,t=1){return t-Math.abs(Mh(i,t*2)-t)}function Wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yf(i,t){return i+Math.random()*(t-i)}function Jf(i){return i*(.5-Math.random())}function Zf(i){i!==void 0&&(Zh=i);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $f(i){return i*qr}function Kf(i){return i*lr}function Qf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function No(i){return Math.pow(2,Math.floor(Math.log2(i)))}function td(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function M0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function S0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ns={DEG2RAD:qr,RAD2DEG:lr,generateUUID:Us,clamp:be,euclideanModulo:Mh,mapLinear:kf,inverseLerp:Gf,lerp:Yr,damp:Vf,pingpong:Hf,smoothstep:Wf,smootherstep:Xf,randInt:qf,randFloat:Yf,randFloatSpread:Jf,seededRandom:Zf,degToRad:$f,radToDeg:Kf,isPowerOfTwo:Qf,ceilPowerOfTwo:jf,floorPowerOfTwo:No,setQuaternionFromProperEuler:td,normalize:S0,denormalize:M0},Tt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),E=Math.sin(b);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E,l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+v*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+v*a;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($h.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new F,$h=new Mi,Me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],b=s[1],E=s[4],M=s[7],A=s[2],S=s[5],_=s[8];return r[0]=o*v+a*b+l*A,r[3]=o*m+a*E+l*S,r[6]=o*g+a*M+l*_,r[1]=c*v+h*b+f*A,r[4]=c*m+h*E+f*S,r[7]=c*g+h*M+f*_,r[2]=u*v+d*b+p*A,r[5]=u*m+d*E+p*S,r[8]=u*g+d*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ac=new Me,Kh=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ed(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===He&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===He&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Kh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var Fe=ed();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=or("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nd=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lc(s[o].image)):r.push(lc(s[o]))}else r=lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var id=0,cc=new F,Tn=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=En,o=Is,a=ci,l=Bn,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Us(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=lh;Tn.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=be(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(d+1)/2,A=(g+1)/2,S=(h+u)/4,_=(f+v)/4,T=(p+m)/4;return E>M&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,rd)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ns.crossVectors(n,Vn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ns.crossVectors(n,Vn)),ns.normalize(),Go.crossVectors(Vn,ns),s[0]=ns.x,s[4]=Go.x,s[8]=Vn.x,s[1]=ns.y,s[5]=Go.y,s[9]=Vn.y,s[2]=ns.z,s[6]=Go.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],b=n[3],E=n[7],M=n[11],A=n[15],S=s[0],_=s[4],T=s[8],N=s[12],R=s[1],D=s[5],O=s[9],I=s[13],G=s[2],H=s[6],tt=s[10],X=s[14],w=s[3],W=s[7],V=s[11],z=s[15];return r[0]=o*S+a*R+l*G+c*w,r[4]=o*_+a*D+l*H+c*W,r[8]=o*T+a*O+l*tt+c*V,r[12]=o*N+a*I+l*X+c*z,r[1]=h*S+f*R+u*G+d*w,r[5]=h*_+f*D+u*H+d*W,r[9]=h*T+f*O+u*tt+d*V,r[13]=h*N+f*I+u*X+d*z,r[2]=p*S+v*R+m*G+g*w,r[6]=p*_+v*D+m*H+g*W,r[10]=p*T+v*O+m*tt+g*V,r[14]=p*N+v*I+m*X+g*z,r[3]=b*S+E*R+M*G+A*w,r[7]=b*_+E*D+M*H+A*W,r[11]=b*T+E*O+M*tt+A*V,r[15]=b*N+E*I+M*X+A*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],b=l*d-c*u,E=a*d-c*f,M=a*u-l*f,A=o*d-c*h,S=o*u-l*h,_=o*f-a*h;return e*(v*b-m*E+g*M)-n*(p*b-m*A+g*S)+s*(p*E-v*A+g*_)-r*(p*M-v*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],b=e*a-n*o,E=e*l-s*o,M=e*c-r*o,A=n*l-s*a,S=n*c-r*a,_=s*c-r*l,T=h*v-f*p,N=h*m-u*p,R=h*g-d*p,D=f*m-u*v,O=f*g-d*v,I=u*g-d*m,G=b*I-E*O+M*D+A*R-S*N+_*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return t[0]=(a*I-l*O+c*D)*H,t[1]=(s*O-n*I-r*D)*H,t[2]=(v*_-m*S+g*A)*H,t[3]=(u*S-f*_-d*A)*H,t[4]=(l*R-o*I-c*N)*H,t[5]=(e*I-s*R+r*N)*H,t[6]=(m*M-p*_-g*E)*H,t[7]=(h*_-u*M+d*E)*H,t[8]=(o*O-a*R+c*T)*H,t[9]=(n*R-e*O-r*T)*H,t[10]=(p*S-v*M+g*b)*H,t[11]=(f*M-h*S-d*b)*H,t[12]=(a*N-o*D-l*T)*H,t[13]=(e*D-n*N+s*T)*H,t[14]=(v*E-p*A-m*b)*H,t[15]=(h*A-f*E+u*b)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,m=o*f,g=a*f,b=l*c,E=l*h,M=l*f,A=n.x,S=n.y,_=n.z;return s[0]=(1-(v+g))*A,s[1]=(d+M)*A,s[2]=(p-E)*A,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(u+g))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(p+E)*_,s[9]=(m-b)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Kn.copy(this);let c=1/o,h=1/a,f=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,e.setFromRotationMatrix(Kn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Zn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===rr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Zn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===rr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new F,Kn=new Ge,sd=new F(0,0,0),rd=new F(1,1,1),ns=new F,Go=new F,Vn=new F,jh=new Ge,tu=new Mi,Wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},od=0,eu=new F,Ws=new Mi,Bi=new Ge,Vo=new F,Br=new F,ad=new F,ld=new Mi,nu=new F(1,0,0),iu=new F(0,1,0),su=new F(0,0,1),ru={type:"added"},cd={type:"removed"},Xs={type:"childadded",child:null},hc={type:"childremoved",child:null},uc=!0,fc=!0,ln=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Wi,n=new Mi,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Me}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Br,Vo,this.up):Bi.lookAt(Vo,Br,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=t}};ln.DEFAULT_UP=new F(0,1,0);var ze=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},hd={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ys={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=Mh(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dc(o,r,t+1/3),this.g=dc(o,r,t),this.b=dc(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=b0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return Fe.workingToColorSpace(bn.copy(this),t),Math.round(be(bn.r*255,0,255))*65536+Math.round(be(bn.g*255,0,255))*256+Math.round(be(bn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=vn){Fe.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(ys),Qn.s===0&&(Qn.h=ys.h),ys.s===0&&(ys.h=Qn.h);let n=Yr(Qn.h,ys.h,e),s=Yr(Qn.s,ys.s,e),r=Yr(Qn.l,ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new _e;_e.NAMES=b0;var fr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new F,zi=new F,pc=new F,ki=new F,qs=new F,Ys=new F,ou=new F,mc=new F,gc=new F,_c=new F,xc=new qe,vc=new qe,yc=new qe,to=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),zi.subVectors(n,e),pc.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(zi),l=jn.dot(pc),c=zi.dot(zi),h=zi.dot(pc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xc.setScalar(0),vc.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),zi.subVectors(t,e),jn.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),jn.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),mc.subVectors(t,n);let l=qs.dot(mc),c=Ys.dot(mc);if(l<=0&&c<=0)return e.copy(n);gc.subVectors(t,s);let h=qs.dot(gc),f=Ys.dot(gc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(qs,o);_c.subVectors(t,r);let d=qs.dot(_c),p=Ys.dot(_c);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ys,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return ou.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(ou,a);let g=1/(m+v+u);return o=v*g,a=u*g,e.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),Wo.subVectors(this.max,zr),Js.subVectors(t.a,zr),Zs.subVectors(t.b,zr),$s.subVectors(t.c,zr),!Mc(ud,Js,Zs,$s,Wo)))return!1;is.subVectors(Zs,Js),ss.subVectors($s,Zs),Ms.subVectors(Js,$s);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ms.z,Ms.y,is.z,0,-is.x,ss.z,0,-ss.x,Ms.z,0,-Ms.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ms.y,Ms.x,0];return Mc(e,Js,Zs,$s,Wo)?(Xo.crossVectors(is,ss),e=[Xo.x,Xo.y,Xo.z],Mc(e,Js,Zs,$s,Wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new F,new F,new F,new F,new F,new F,new F,new F],ti=new F,Ho=new Si,Js=new F,Zs=new F,$s=new F,is=new F,ss=new F,Ms=new F,zr=new F,Wo=new F,Xo=new F,Ss=new F,ud=[1,0,0,0,1,0,0,0,1];function Mc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new F,qo=new Tt,fd=0,yn=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=g0,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Sh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):M0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):S0(t,this.array)}};var dr=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},dd=new Si,kr=new F,Sc=new F,bi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Sc)),this.expandByPoint(kr.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pd=0,Jn=new Ge,bc=new ln,Ks=new F,Hn=new Si,Gr=new Si,gi=new F,Yo=new F,Jo=new F,je=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,Hn.min),Jo.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint(Jo)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yo.addVectors(Hn.min,Gr.min),Jo.addVectors(Hn.max,Gr.max),Hn.expandByPoint(Yo),Hn.expandByPoint(Jo)):(Hn.expandByPoint(Gr.min),Hn.expandByPoint(Gr.max))}Hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gi.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(t,c),gi.add(Ks)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new F,l[N]=new F;let h=new F,f=new F,u=new F,d=new Tt,p=new Tt,v=new Tt,m=new F,g=new F;function b(N,R,D){c[N]=c[R]=c[D]=1,h.fromBufferAttribute(n,N),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(O),a[N].add(m),a[R].add(m),a[D].add(m),l[N].add(g),l[R].add(g),l[D].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,R=E.length;N<R;++N){let D=E[N],O=D.start,I=D.count;for(let G=O,H=Math.min(t.count,O+I);G<H;G+=3)b(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new F,A=new F,S=new F,_=new F;function T(N){S.fromBufferAttribute(s,N),_.copy(S);let R=a[N];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),A.crossVectors(_,R);let O=A.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,O)}for(let N=0,R=n.count;N<R;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new yn(u,h,f)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cc=new F,md=new F,gd=new Me,ei=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gd.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_d=0,Ci=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=br,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=th,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new F,Tc=new F,Zo=new F,$o=new F,Ts=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),$o.copy(this.origin).sub(Tc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=$o.dot(this.direction),l=-$o.dot(Zo),c=$o.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Tc).addScaledVector(Zo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,b=n.y-o.y,E=n.z-o.z,M=Math.abs(l),A=Math.abs(c),S=Math.abs(h),_,T,N,R,D,O,I,G,H,tt,X,w;if(M>=A&&M>=S?(N=l,O=f,H=p,w=g,l>=0?(_=c,T=h,R=u,D=d,I=v,G=m,tt=b,X=E):(_=h,T=c,R=d,D=u,I=m,G=v,tt=E,X=b)):A>=S?(N=c,O=u,H=v,w=b,c>=0?(_=h,T=l,R=d,D=f,I=m,G=p,tt=E,X=g):(_=l,T=h,R=f,D=d,I=p,G=m,tt=g,X=E)):(N=h,O=d,H=m,w=E,h>=0?(_=l,T=c,R=f,D=u,I=p,G=v,tt=g,X=b):(_=c,T=l,R=u,D=f,I=v,G=p,tt=b,X=g)),N===0)return null;let W=_/N,V=T/N,z=1/N,K=R-W*O,mt=D-V*O,$=I-W*H,st=G-V*H,At=tt-W*w,Ot=X-V*w,wt=At*st-Ot*$,Ht=K*Ot-mt*At,ve=$*mt-st*K;if(s){if(wt<0||Ht<0||ve<0)return null}else if((wt<0||Ht<0||ve<0)&&(wt>0||Ht>0||ve>0))return null;let Jt=wt+Ht+ve;if(Jt===0)return null;let Q=z*(wt*O+Ht*H+ve*w);return(Jt>0?Q<0:Q>0)?null:this.at(Q/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},au=new Ge,bs=new Ts,Ko=new bi,lu=new F,Qo=new F,jo=new F,ta=new F,cu=new F,hu=new F,uu=new F,ea=new Tt,na=new Tt,ia=new Tt,Ac=new qe,sa=new qe,fu=new F,ra=new F,dn=class extends ln{constructor(t=new je,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){sa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Ac.fromBufferAttribute(o[c],e),a?sa.addScaledVector(Ac,f):sa.addScaledVector(Ac.sub(n),f))}n.add(sa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Ko.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ko,lu)===null||bs.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(au.copy(r).invert(),bs.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,A=E;M<A;M+=3){let S=a.getX(M),_=a.getX(M+1),T=a.getX(M+2);s=oa(this,g,t,n,c,h,f,S,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let b=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=oa(this,o,t,n,c,h,f,b,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o[m.materialIndex],b=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=b,A=E;M<A;M+=3){let S=M,_=M+1,T=M+2;s=oa(this,g,t,n,c,h,f,S,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let b=m,E=m+1,M=m+2;s=oa(this,o,t,n,c,h,f,b,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function xd(i,t,e,n,s,r,o,a){let l;if(t.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===oi,a),l===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:i}}function oa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Qo),i.getVertexAttribute("position",l,jo),i.getVertexAttribute("position",c,ta);let h=xd(i,t,e,n,Qo,jo,ta,fu);if(h){let f=new F;to.getBarycoord(fu,Qo,jo,ta,f),s&&(i.getVertexAttribute("uv",a,ea),i.getVertexAttribute("uv",l,na),i.getVertexAttribute("uv",c,ia),h.uv=new Tt().addScaledVector(ea,f.x).addScaledVector(na,f.y).addScaledVector(ia,f.z)),r&&(i.getVertexAttribute("uv1",a,ea),i.getVertexAttribute("uv1",l,na),i.getVertexAttribute("uv1",c,ia),h.uv1=new Tt().addScaledVector(ea,f.x).addScaledVector(na,f.y).addScaledVector(ia,f.z)),o&&(i.getVertexAttribute("normal",a,cu),i.getVertexAttribute("normal",l,hu),i.getVertexAttribute("normal",c,uu),h.normal=new F().addScaledVector(cu,f.x).addScaledVector(hu,f.y).addScaledVector(uu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};to.getNormal(Qo,jo,ta,u.normal),h.face=u,h.barycoord=f}return h}var eo=class extends Tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,h=en,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Ge,du=new Ge,aa=[],pu=new Si,vd=new Ge,Vr=new dn,Hr=new bi,Xi=class extends dn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),pu.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Hr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),du.multiplyMatrices(n,Qs),Vr.matrixWorld=du,Vr.raycast(t,aa);for(let o=0,a=aa.length;o<a;o++){let l=aa[o];l.instanceId=r,l.object=this,e.push(l)}aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new eo(new Float32Array(s*this.count),s,this.count,cl,Pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new bi,yd=new Tt(.5,.5),la=new F,as=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],b=r[12],E=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,g-p,A-b).normalize(),s[1].setComponents(c+o,d+h,g+p,A+b).normalize(),s[2].setComponents(c+a,d+f,g+v,A+E).normalize(),s[3].setComponents(c-a,d-f,g-v,A-E).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,g-m,A-M).normalize();else if(s[4].setComponents(c-l,d-u,g-m,A-M).normalize(),e===Zn)s[5].setComponents(c+l,d+u,g+m,A+M).normalize();else if(e===rr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=yd.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mu=new Ge,Ua=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new as),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Na=class extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fa=new F,Oa=new F,gu=new Ge,Wr=new Ts,ca=new bi,wc=new F,_u=new F,Ba=class extends ln{constructor(t=new je,e=new Na){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fa.fromBufferAttribute(e,s-1),Oa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(Oa);t.setAttribute("lineDistance",new we(n,1))}else pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;gu.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(gu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),b=h.getX(v+1),E=ha(this,t,Wr,l,g,b,v);E&&e.push(E)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=ha(this,t,Wr,l,v,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=ha(this,t,Wr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=ha(this,t,Wr,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ha(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,s),Oa.fromBufferAttribute(a,r),e.distanceSqToSegment(Fa,Oa,wc,_u)>n)return;wc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wc);if(!(c<t.near||c>t.far))return{distance:c,point:_u.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var xu=new F,vu=new F,Fc=class extends Ba{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xu.fromBufferAttribute(e,s),vu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xu.distanceTo(vu);t.setAttribute("lineDistance",new we(n,1))}else pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var za=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yu=new Ge,Oc=new Ts,ua=new bi,fa=new F,no=class extends ln{constructor(t=new je,e=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;yu.copy(s).invert(),Oc.copy(t.ray).applyMatrix4(yu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,v=d;p<v;p++){let m=c.getX(p);fa.fromBufferAttribute(f,m),Mu(fa,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,v=d;p<v;p++)fa.fromBufferAttribute(f,p),Mu(fa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mu(i,t,e,n,s,r,o){let a=Oc.distanceSqToPoint(i);if(a<e){let l=new F;Oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var io=class extends Tn{constructor(t=[],e=Ji,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},so=class extends Tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends Tn{constructor(t,e,n=ai,s,r,o,a=en,l=en,c,h=yi,f=1){if(h!==yi&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ro=class extends qi{constructor(t,e=ai,n=Ji,s,r,o=en,a=en,l,c=yi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oo=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ke=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function p(v,m,g,b,E,M,A,S,_,T,N){let R=M/_,D=A/T,O=M/2,I=A/2,G=S/2,H=_+1,tt=T+1,X=0,w=0,W=new F;for(let V=0;V<tt;V++){let z=V*D-I;for(let K=0;K<H;K++){let mt=K*R-O;W[v]=mt*b,W[m]=z*E,W[g]=G,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),f.push(K/_),f.push(1-V/T),X+=1}}for(let V=0;V<T;V++)for(let z=0;z<_;z++){let K=u+z+H*V,mt=u+z+H*(V+1),$=u+(z+1)+H*(V+1),st=u+(z+1)+H*V;l.push(K,mt,st),l.push(mt,$,st),w+=6}a.addGroup(d,w,N),d+=w,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var si=class i extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},sn=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=n/2,g=0;b(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function b(){let M=new F,A=new F,S=0,_=(e-t)/n;for(let T=0;T<=r;T++){let N=[],R=T/r,D=R*(e-t)+t;for(let O=0;O<=s;O++){let I=O/s,G=I*l+a,H=Math.sin(G),tt=Math.cos(G);A.x=D*H,A.y=-R*n+m,A.z=D*tt,f.push(A.x,A.y,A.z),M.set(H,_,tt).normalize(),u.push(M.x,M.y,M.z),d.push(I,1-R),N.push(p++)}v.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){let R=v[N][T],D=v[N+1][T],O=v[N+1][T+1],I=v[N][T+1];(t>0||N!==0)&&(h.push(R,D,I),S+=3),(e>0||N!==r-1)&&(h.push(D,O,I),S+=3)}c.addGroup(g,S,0),g+=S}function E(M){let A=p,S=new Tt,_=new F,T=0,N=M===!0?t:e,R=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let G=O/s*l+a,H=Math.cos(G),tt=Math.sin(G);_.x=N*tt,_.y=m*R,_.z=N*H,f.push(_.x,_.y,_.z),u.push(0,R,0),S.x=H*.5+.5,S.y=tt*.5*R+.5,d.push(S.x,S.y),p++}for(let O=0;O<s;O++){let I=A+O,G=D+O;M===!0?h.push(G,G+1,I):h.push(G+1,G,I),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Ge;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(be(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(be(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ka=class extends gr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Su=new F,bu=new F,Ec=new bh,Rc=new bh,Pc=new bh,ls=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),c=bu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Ec.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),Rc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),Pc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Rc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Pc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ec.calc(l),Rc.calc(l),Pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Md(i,t){let e=1-i;return e*e*t}function Sd(i,t){return 2*(1-i)*i*t}function bd(i,t){return i*i*t}function Jr(i,t,e,n){return Md(i,t)+Sd(i,e)+bd(i,n)}function Cd(i,t){let e=1-i;return e*e*e*t}function Td(i,t){let e=1-i;return 3*e*e*i*t}function Ad(i,t){return 3*(1-i)*i*i*t}function wd(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return Cd(i,t)+Td(i,e)+Ad(i,n)+wd(i,s)}var ao=class extends Xn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Xn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(t,s.x,r.x,o.x,a.x),Zr(t,s.y,r.y,o.y,a.y),Zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends Xn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Xn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends Xn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Xn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y),Jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Cu(a,l.x,c.x,h.x,f.x),Cu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Ha=Object.freeze({__proto__:null,ArcCurve:ka,CatmullRomCurve3:ls,CubicBezierCurve:ao,CubicBezierCurve3:Ga,EllipseCurve:gr,LineCurve:lo,LineCurve3:Va,QuadraticBezierCurve:co,QuadraticBezierCurve3:ho,SplineCurve:uo}),Wa=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ha[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cs=class extends Wa{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new lo(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new co(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ao(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new gr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ri=class extends cs{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new cs().fromJSON(s))}return this}};function Ed(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=C0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Dd(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return fo(r,o,e,a,l,c,0),o}function C0(i,t,e,n,s){let r;if(s===Wd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Tu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Tu(o/n|0,i[o],i[o+1],r);return r&&_r(r,r.next)&&(mo(r),r=r.next),r}function As(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||tn(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Pd(i,n,s,r):Rd(i)){t.push(l.i,i.i,c.i),mo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ld(As(i),t),fo(i,t,e,n,s,r,2)):o===2&&Id(i,t,e,n,s,r):fo(As(i),t,e,n,s,r,1);break}}}function Rd(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Xr(s,a,r,l,o,c,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Pd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),v=Math.max(a,l,c),m=Math.max(h,f,u),g=Bc(d,p,t,e,n),b=Bc(v,m,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=g&&M&&M.z<=b;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Xr(a,h,l,f,c,u,E.x,E.y)&&tn(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Xr(a,h,l,f,c,u,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Xr(a,h,l,f,c,u,E.x,E.y)&&tn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Xr(a,h,l,f,c,u,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ld(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&A0(n,e,e.next,s)&&po(n,s)&&po(s,n)&&(t.push(n.i,e.i,s.i),mo(e),mo(e.next),e=i=s),e=e.next}while(e!==i);return As(e)}function Id(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gd(o,a)){let l=w0(o,a);o=As(o,o.next),l=As(l,l.next),fo(o,t,e,n,s,r,0),fo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Dd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=C0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(kd(c))}s.sort(Ud);for(let r=0;r<s.length;r++)e=Nd(s[r],e);return e}function Ud(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Nd(i,t){let e=Fd(i,t);if(!e)return t;let n=w0(e,i);return As(n,n.next),As(e,e.next)}function Fd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&T0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);po(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Od(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Od(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function Bd(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zd(s)}function zd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function kd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function T0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Xr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&T0(i,t,e,n,s,r,o,a)}function Gd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vd(i,t)&&(po(i,t)&&po(t,i)&&Hd(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||_r(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function A0(i,t,e,n){let s=pa(tn(i,t,e)),r=pa(tn(i,t,n)),o=pa(tn(e,n,i)),a=pa(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&da(i,e,t)||r===0&&da(i,n,t)||o===0&&da(e,i,n)||a===0&&da(e,t,n))}function da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pa(i){return i>0?1:i<0?-1:0}function Vd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&A0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function po(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Hd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function w0(i,t){let e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tu(i,t,e,n){let s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var kc=class{static triangulate(t,e,n=2){return Ed(t,e,n)}},vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Au(t),wu(n,t);let o=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,wu(n,e[l]);let a=kc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var hs=class i extends je{constructor(t=new ri([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Xd,E,M=!1,A,S,_,T;if(g){E=g.getSpacedPoints(h),M=!0,u=!1;let q=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,q),S=new F,_=new F,T=new F}u||(m=0,d=0,p=0,v=0);let N=a.extractPoints(c),R=N.shape,D=N.holes;!vi.isClockWise(R)&&(R=R.reverse());for(let q=0,ot=D.length;q<ot;q++){let ct=D[q];vi.isClockWise(ct)&&(D[q]=ct.reverse())}function I(q){let ct=10000000000000001e-36,Et=q[0];for(let yt=1;yt<=q.length;yt++){let se=yt%q.length,Ut=q[se],ue=Ut.x-Et.x,ee=Ut.y-Et.y,fe=ue*ue+ee*ee,B=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Et.x),Math.abs(Et.y)),Oe=ct*B*B;if(fe<=Oe){q.splice(se,1),yt--;continue}Et=Ut}}I(R),D.forEach(I);let G=D.length,H=R;for(let q=0;q<G;q++){let ot=D[q];R=R.concat(ot)}function tt(q,ot,ct){return ot||ge("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ot,ct)}let X=R.length;function w(q,ot,ct){let Et,yt,se,Ut=q.x-ot.x,ue=q.y-ot.y,ee=ct.x-q.x,fe=ct.y-q.y,B=Ut*Ut+ue*ue,Oe=Ut*fe-ue*ee;if(Math.abs(Oe)>Number.EPSILON){let _t=Math.sqrt(B),ae=Math.sqrt(ee*ee+fe*fe),pt=ot.x-ue/_t,Pe=ot.y+Ut/_t,Zt=ct.x-fe/ae,re=ct.y+ee/ae,P=((Zt-pt)*fe-(re-Pe)*ee)/(Ut*fe-ue*ee);Et=pt+Ut*P-q.x,yt=Pe+ue*P-q.y;let y=Et*Et+yt*yt;if(y<=2)return new Tt(Et,yt);se=Math.sqrt(y/2)}else{let _t=!1;Ut>Number.EPSILON?ee>Number.EPSILON&&(_t=!0):Ut<-Number.EPSILON?ee<-Number.EPSILON&&(_t=!0):Math.sign(ue)===Math.sign(fe)&&(_t=!0),_t?(Et=-ue,yt=Ut,se=Math.sqrt(B)):(Et=Ut,yt=ue,se=Math.sqrt(B/2))}return new Tt(Et/se,yt/se)}let W=[];for(let q=0,ot=H.length,ct=ot-1,Et=q+1;q<ot;q++,ct++,Et++)ct===ot&&(ct=0),Et===ot&&(Et=0),W[q]=w(H[q],H[ct],H[Et]);let V=[],z,K=W.concat();for(let q=0,ot=G;q<ot;q++){let ct=D[q];z=[];for(let Et=0,yt=ct.length,se=yt-1,Ut=Et+1;Et<yt;Et++,se++,Ut++)se===yt&&(se=0),Ut===yt&&(Ut=0),z[Et]=w(ct[Et],ct[se],ct[Ut]);V.push(z),K=K.concat(z)}let mt;if(m===0)mt=vi.triangulateShape(H,D);else{let q=[],ot=[];for(let ct=0;ct<m;ct++){let Et=ct/m,yt=d*Math.cos(Et*Math.PI/2),se=p*Math.sin(Et*Math.PI/2)+v;for(let Ut=0,ue=H.length;Ut<ue;Ut++){let ee=tt(H[Ut],W[Ut],se);Ht(ee.x,ee.y,-yt),Et===0&&q.push(ee)}for(let Ut=0,ue=G;Ut<ue;Ut++){let ee=D[Ut];z=V[Ut];let fe=[];for(let B=0,Oe=ee.length;B<Oe;B++){let _t=tt(ee[B],z[B],se);Ht(_t.x,_t.y,-yt),Et===0&&fe.push(_t)}Et===0&&ot.push(fe)}}mt=vi.triangulateShape(q,ot)}let $=mt.length,st=p+v;for(let q=0;q<X;q++){let ot=u?tt(R[q],K[q],st):R[q];M?(_.copy(A.normals[0]).multiplyScalar(ot.x),S.copy(A.binormals[0]).multiplyScalar(ot.y),T.copy(E[0]).add(_).add(S),Ht(T.x,T.y,T.z)):Ht(ot.x,ot.y,0)}for(let q=1;q<=h;q++)for(let ot=0;ot<X;ot++){let ct=u?tt(R[ot],K[ot],st):R[ot];M?(_.copy(A.normals[q]).multiplyScalar(ct.x),S.copy(A.binormals[q]).multiplyScalar(ct.y),T.copy(E[q]).add(_).add(S),Ht(T.x,T.y,T.z)):Ht(ct.x,ct.y,f/h*q)}for(let q=m-1;q>=0;q--){let ot=q/m,ct=d*Math.cos(ot*Math.PI/2),Et=p*Math.sin(ot*Math.PI/2)+v;for(let yt=0,se=H.length;yt<se;yt++){let Ut=tt(H[yt],W[yt],Et);Ht(Ut.x,Ut.y,f+ct)}for(let yt=0,se=D.length;yt<se;yt++){let Ut=D[yt];z=V[yt];for(let ue=0,ee=Ut.length;ue<ee;ue++){let fe=tt(Ut[ue],z[ue],Et);M?Ht(fe.x,fe.y+E[h-1].y,E[h-1].x+ct):Ht(fe.x,fe.y,f+ct)}}}At(),Ot();function At(){let q=s.length/3;if(u){let ot=0,ct=X*ot;for(let Et=0;Et<$;Et++){let yt=mt[Et];ve(yt[2]+ct,yt[1]+ct,yt[0]+ct)}ot=h+m*2,ct=X*ot;for(let Et=0;Et<$;Et++){let yt=mt[Et];ve(yt[0]+ct,yt[1]+ct,yt[2]+ct)}}else{for(let ot=0;ot<$;ot++){let ct=mt[ot];ve(ct[2],ct[1],ct[0])}for(let ot=0;ot<$;ot++){let ct=mt[ot];ve(ct[0]+X*h,ct[1]+X*h,ct[2]+X*h)}}n.addGroup(q,s.length/3-q,0)}function Ot(){let q=s.length/3,ot=0;wt(H,ot),ot+=H.length;for(let ct=0,Et=D.length;ct<Et;ct++){let yt=D[ct];wt(yt,ot),ot+=yt.length}n.addGroup(q,s.length/3-q,1)}function wt(q,ot){let ct=q.length;for(;--ct>=0;){let Et=ct,yt=ct-1;yt<0&&(yt=q.length-1);for(let se=0,Ut=h+m*2;se<Ut;se++){let ue=X*se,ee=X*(se+1),fe=ot+Et+ue,B=ot+yt+ue,Oe=ot+yt+ee,_t=ot+Et+ee;Jt(fe,B,Oe,_t)}}}function Ht(q,ot,ct){l.push(q),l.push(ot),l.push(ct)}function ve(q,ot,ct){Q(q),Q(ot),Q(ct);let Et=s.length/3,yt=b.generateTopUV(n,s,Et-3,Et-2,Et-1);xt(yt[0]),xt(yt[1]),xt(yt[2])}function Jt(q,ot,ct,Et){Q(q),Q(ot),Q(Et),Q(ot),Q(ct),Q(Et);let yt=s.length/3,se=b.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);xt(se[0]),xt(se[1]),xt(se[3]),xt(se[1]),xt(se[2]),xt(se[3])}function Q(q){s.push(l[q*3+0]),s.push(l[q*3+1]),s.push(l[q*3+2])}function xt(q){r.push(q.x),r.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ha[s.type]().fromJSON(s)),new i(n,t.options)}},Xd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-f),new Tt(u,1-p),new Tt(v,1-g)]:[new Tt(a,1-l),new Tt(h,1-f),new Tt(d,1-p),new Tt(m,1-g)]}};function qd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var go=class i extends je{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=be(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new F,u=new Tt,d=new F,p=new F,v=new F,m=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let b=0;b<=e;b++){let E=n+b*h*s,M=Math.sin(E),A=Math.cos(E);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*A,o.push(f.x,f.y,f.z),u.x=b/e,u.y=S/(t.length-1),a.push(u.x,u.y);let _=l[3*S+0]*M,T=l[3*S+1],N=l[3*S+0]*A;c.push(_,T,N)}}for(let b=0;b<e;b++)for(let E=0;E<t.length-1;E++){let M=E+b*t.length,A=M,S=M+t.length,_=M+t.length+1,T=M+1;r.push(A,S,T),r.push(_,T,S)}this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var gn=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let b=g*u-o;for(let E=0;E<c;E++){let M=E*f-r;p.push(M,-b,0),v.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let E=b+c*g,M=b+c*(g+1),A=b+1+c*(g+1),S=b+1+c*g;d.push(E,M,S),d.push(M,A,S)}this.setIndex(d),this.setAttribute("position",new we(p,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class i extends je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new F,p=new Tt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let b=g+m,E=b,M=b+n+1,A=b+n+2,S=b+1;a.push(E,M,S),a.push(M,A,S)}}this.setIndex(a),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ti=class i extends je{constructor(t=new ri([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;vi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];vi.isClockWise(b)===!0&&(p[m]=b.reverse())}let v=vi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];d=d.concat(b)}for(let m=0,g=d.length;m<g;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,g=v.length;m<g;m++){let b=v[m],E=b[0]+f,M=b[1]+f,A=b[2]+f;n.push(E,M,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Yd(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Yd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ws=class i extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,d=new F,p=new F;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let b=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(b),d.y=(t+e*Math.cos(m))*Math.sin(b),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,b=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(g,b,M),l.push(b,E,M)}this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var xo=class i extends je{constructor(t=new ho(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Tt,h=new F,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function v(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),b(),g()}function m(E){h=t.getPointAt(E/e,h);let M=o.normals[E],A=o.binormals[E];for(let S=0;S<=s;S++){let _=S/s*Math.PI*2,T=Math.sin(_),N=-Math.cos(_);l.x=N*M.x+T*A.x,l.y=N*M.y+T*A.y,l.z=N*M.z+T*A.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){let A=(s+1)*(E-1)+(M-1),S=(s+1)*E+(M-1),_=(s+1)*E+M,T=(s+1)*(E-1)+M;p.push(A,S,T),p.push(S,_,T)}}function b(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)c.x=E/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eu(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var E0={clone:Fs,merge:An},Zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yi=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vo=class extends Yi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var qa=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,a=2*e-n;break;case Nc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:o=t,l=2*n-e;break;case Nc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,b=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,E=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+b*o[c+A]+E*o[l+A]+M*o[f+A];return r}},Za=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},$a=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ka=class extends us{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*u+p*2,b=f[g],E=f[g+1],M=t*u+p*2,A=h[M],S=h[M+1],_=Qd(n,e,b,A,s);r[p]=R0(_,v,E,S,m)}return r}};function R0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Kd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Qd(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=R0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Kd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ma(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case Pa:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break;case Ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ma(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ma(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ge("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ge("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ge("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Pa;var fs=class extends qn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=$r;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="color";var ja=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="number";var tl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},yo=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends qn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=$r;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends qn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="vector";var Ma={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Lu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Lu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var nl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},P0=new nl,xr=class{constructor(t){this.manager=t!==void 0?t:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=new WeakMap,il=class extends xr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ma.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=tr.get(o);f===void 0&&(f=[],tr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=or("img");function l(){h(),e&&e(this);let f=tr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}tr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ma.remove(`image:${t}`);let u=tr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}tr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ma.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Mo=class extends xr{constructor(t){super(t)}load(t,e,n,s){let r=new Tn,o=new il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},vr=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Lc=new Ge,Iu=new F,Du=new F,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ga=new F,_a=new Mi,_i=new F,bo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ga,_a,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,_a,_i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ga,_a,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,_a,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},rs=new F,Uu=new Tt,Nu=new Tt,Cn=class extends bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Uu,Nu),e.subVectors(Nu,Uu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gc=class extends So{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},Co=class extends vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},To=class extends bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends So{constructor(){super(new To(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Hc=class extends vr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var er=-90,nr=1,Mr=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new Cn(er,nr,t,e);r.layers=this.layers,this.add(r);let o=new Cn(er,nr,t,e);o.layers=this.layers,this.add(o);let a=new Cn(er,nr,t,e);a.layers=this.layers,this.add(a);let l=new Cn(er,nr,t,e);l.layers=this.layers,this.add(l);let c=new Cn(er,nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sl=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",jd=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",tp="[^"+Th.replace("\\.","")+"]",ep=/((?:WC+[\/:])*)/.source.replace("WC",Ah),np=/(WCOD+)?/.source.replace("WCOD",tp),ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),rp=new RegExp("^"+ep+np+ip+sp+"$"),op=["material","materials","bones","map"],xa=["__proto__","constructor","prototype"],Wc=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(t){let e=rp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);op.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(xa.includes(n)||xa.includes(e.objectIndex)||xa.includes(s)||xa.includes(r)){ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Wc;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x4=new Float32Array(1);var Fu=new Ge,Xc=class{constructor(t,e,n=0,s=1/0){this.ray=new Ts(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(t,e=!0,n=[]){return qc(t,this,n,e),n.sort(Ou),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qc(t[s],this,n,e);return n.sort(Ou),n}};function Ou(i,t){return i.distance-t.distance}function qc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)qc(r[o],t,e,!0)}}var Yc=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Zc=class extends ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wh(i,t,e,n){let s=ap(n);switch(e){case ph:return i*t;case cl:return i*t/s.components*s.byteLength;case hl:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case ul:return i*t*2/s.components*s.byteLength;case mh:return i*t*3/s.components*s.byteLength;case ci:return i*t*4/s.components*s.byteLength;case fl:return i*t*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case dl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case _l:case xl:case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case Do:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ol:case Bl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Uo:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ap(i){switch(i){case Bn:case hh:return{byteLength:1,components:1};case Cr:case uh:case li:return{byteLength:2,components:1};case al:case ll:return{byteLength:2,components:4};case ai:case ol:case Pn:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Q0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pp(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let v=u[d],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,o1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,f1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,d1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C1=`#if defined( USE_POINTS_UV )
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
#endif`,T1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,W1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,j1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,t3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e3=`#ifdef USE_SKINNING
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
#endif`,n3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i3=`#ifdef USE_SKINNING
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
#endif`,s3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l3=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,c3=`#ifdef USE_TRANSMISSION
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
#endif`,h3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,u3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,f3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,d3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m3=`uniform sampler2D t2D;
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
}`,g3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y3=`#include <common>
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
}`,M3=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,S3=`#define DISTANCE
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
}`,b3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,C3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A3=`uniform float scale;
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
}`,w3=`uniform vec3 diffuse;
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
}`,E3=`#include <common>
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
}`,R3=`uniform vec3 diffuse;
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
}`,P3=`#define LAMBERT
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
}`,L3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,I3=`#define MATCAP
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
}`,D3=`#define MATCAP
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
}`,U3=`#define NORMAL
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
}`,N3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,F3=`#define PHONG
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
}`,O3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,B3=`#define STANDARD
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
}`,z3=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,k3=`#define TOON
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
}`,G3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,V3=`uniform float size;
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
}`,H3=`uniform vec3 diffuse;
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
}`,W3=`#include <common>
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
}`,X3=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,q3=`uniform float rotation;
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
}`,Y3=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:_p,alphamap_pars_fragment:xp,alphatest_fragment:vp,alphatest_pars_fragment:yp,aomap_fragment:Mp,aomap_pars_fragment:Sp,batching_pars_vertex:bp,batching_vertex:Cp,begin_vertex:Tp,beginnormal_vertex:Ap,bsdfs:wp,iridescence_fragment:Ep,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Dp,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:Bp,defaultnormal_vertex:zp,displacementmap_pars_vertex:kp,displacementmap_vertex:Gp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Hp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Jp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:o1,envmap_vertex:$p,fog_vertex:Kp,fog_pars_vertex:Qp,fog_fragment:jp,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:s1,lights_pars_begin:r1,lights_toon_fragment:a1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:h1,lights_physical_fragment:u1,lights_physical_pars_fragment:f1,lights_fragment_begin:d1,lights_fragment_maps:p1,lights_fragment_end:m1,lightprobes_pars_fragment:g1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:x1,logdepthbuf_pars_vertex:v1,logdepthbuf_vertex:y1,map_fragment:M1,map_pars_fragment:S1,map_particle_fragment:b1,map_particle_pars_fragment:C1,metalnessmap_fragment:T1,metalnessmap_pars_fragment:A1,morphinstance_vertex:w1,morphcolor_vertex:E1,morphnormal_vertex:R1,morphtarget_pars_vertex:P1,morphtarget_vertex:L1,normal_fragment_begin:I1,normal_fragment_maps:D1,normal_pars_fragment:U1,normal_pars_vertex:N1,normal_vertex:F1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:k1,iridescence_pars_fragment:G1,opaque_fragment:V1,packing:H1,premultiplied_alpha_fragment:W1,project_vertex:X1,dithering_fragment:q1,dithering_pars_fragment:Y1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:Z1,shadowmap_pars_fragment:$1,shadowmap_pars_vertex:K1,shadowmap_vertex:Q1,shadowmask_pars_fragment:j1,skinbase_vertex:t3,skinning_pars_vertex:e3,skinning_vertex:n3,skinnormal_vertex:i3,specularmap_fragment:s3,specularmap_pars_fragment:r3,tonemapping_fragment:o3,tonemapping_pars_fragment:a3,transmission_fragment:l3,transmission_pars_fragment:c3,uv_pars_fragment:h3,uv_pars_vertex:u3,uv_vertex:f3,worldpos_vertex:d3,background_vert:p3,background_frag:m3,backgroundCube_vert:g3,backgroundCube_frag:_3,cube_vert:x3,cube_frag:v3,depth_vert:y3,depth_frag:M3,distance_vert:S3,distance_frag:b3,equirect_vert:C3,equirect_frag:T3,linedashed_vert:A3,linedashed_frag:w3,meshbasic_vert:E3,meshbasic_frag:R3,meshlambert_vert:P3,meshlambert_frag:L3,meshmatcap_vert:I3,meshmatcap_frag:D3,meshnormal_vert:U3,meshnormal_frag:N3,meshphong_vert:F3,meshphong_frag:O3,meshphysical_vert:B3,meshphysical_frag:z3,meshtoon_vert:k3,meshtoon_frag:G3,points_vert:V3,points_frag:H3,shadow_vert:W3,shadow_frag:X3,sprite_vert:q3,sprite_frag:Y3},Bo=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Rs});r.uniforms.tEquirect.value=e;let o=new dn(s,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=En),new Mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new dn(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ji||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=L0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=L0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(i,t,e){return new Bo(i,{minFilter:Is,generateMipmaps:t,type:li,colorSpace:Kr,depthBuffer:e})}function wr(i,t,e){return new Rn({name:i,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:_n,blending:Rs,depthTest:!1,depthWrite:!1})}function L0(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function I0(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var J3=256,D0=256,Z3=512,Ph=class{constructor(t){this._cubeMapGenerator=new ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(No(6/r),16),J3),a=Math.min(2*o,D0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Yl(o,!1,!1),n.texture.minFilter=En);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$3());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ji||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(No(s),D0),Z3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $3(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Bt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Ri={basic:{uniforms:An([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:An([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:An([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:An([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:An([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:An([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:An([Bt.points,Bt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:An([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:An([Bt.common,Bt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:An([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:An([Bt.sprite,Bt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:An([Bt.common,Bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:An([Bt.lights,Bt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Ri.physical={uniforms:An([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Wl={r:0,b:0,g:0},K3=new Ge,j0=new Me;j0.set(-1,0,0,0,1,0,0,0,1);function Q3(i,t,e,n,s,r){let o=new _e(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Ji||_===ps||_===wo||_===Eo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,_=d.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(A,_));let T=A.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==T){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new Ph(i)),_.renderTarget=p.fromTexture(S,T,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(A){let S=!1,_=v(A);_===null?E(o,a):_&&_.isColor&&(E(_,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(A,S){let _=v(S);_&&_.isCubeTexture?(c===void 0&&(c=new dn(new Ke(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Fs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K3.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(j0),c.material.toneMapped=Fe.getTransfer(_.colorSpace)!==He,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new dn(new gn(2,2),new Rn({name:"BackgroundMaterial",uniforms:Fs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(_.colorSpace)!==He,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,S){A.getRGB(Wl,Ch(i)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,E(o,a)},render:g,addToRenderList:b,dispose:M}}function j3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,O,I,G,H){let tt=!1,X=f(D,G,I,O);r!==X&&(r=X,c(r.object)),tt=d(D,G,I,H),tt&&p(D,G,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,M(D,O,I,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,I,G){let H=G.wireframe===!0,tt=n[O.id];tt===void 0&&(tt={},n[O.id]=tt);let X=D.isInstancedMesh===!0?D.id:0,w=tt[X];w===void 0&&(w={},tt[X]=w);let W=w[I.id];W===void 0&&(W={},w[I.id]=W);let V=W[H];return V===void 0&&(V=u(l()),W[H]=V),V}function u(D){let O=[],I=[],G=[];for(let H=0;H<e;H++)O[H]=0,I[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:G,object:D,attributes:{},index:null}}function d(D,O,I,G){let H=r.attributes,tt=O.attributes,X=0,w=I.getAttributes();for(let W in w)if(w[W].location>=0){let z=H[W],K=tt[W];if(K===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),z===void 0||z.attribute!==K||K&&z.data!==K.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function p(D,O,I,G){let H={},tt=O.attributes,X=0,w=I.getAttributes();for(let W in w)if(w[W].location>=0){let z=tt[W];z===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(z=D.instanceColor));let K={};K.attribute=z,z&&z.data&&(K.data=z.data),H[W]=K,X++}r.attributes=H,r.attributesNum=X,r.index=G}function v(){let D=r.newAttributes;for(let O=0,I=D.length;O<I;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let I=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;I[D]=1,G[D]===0&&(i.enableVertexAttribArray(D),G[D]=1),H[D]!==O&&(i.vertexAttribDivisor(D,O),H[D]=O)}function b(){let D=r.newAttributes,O=r.enabledAttributes;for(let I=0,G=O.length;I<G;I++)O[I]!==D[I]&&(i.disableVertexAttribArray(I),O[I]=0)}function E(D,O,I,G,H,tt,X){X===!0?i.vertexAttribIPointer(D,O,I,H,tt):i.vertexAttribPointer(D,O,I,G,H,tt)}function M(D,O,I,G){v();let H=G.attributes,tt=I.getAttributes(),X=O.defaultAttributeValues;for(let w in tt){let W=tt[w];if(W.location>=0){let V=H[w];if(V===void 0&&(w==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),w==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let z=V.normalized,K=V.itemSize,mt=t.get(V);if(mt===void 0)continue;let $=mt.buffer,st=mt.type,At=mt.bytesPerElement,Ot=st===i.INT||st===i.UNSIGNED_INT||V.gpuType===ol;if(V.isInterleavedBufferAttribute){let wt=V.data,Ht=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,ve=V.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Jt=0;Jt<W.locationSize;Jt++)g(W.location+Jt,wt.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Jt=0;Jt<W.locationSize;Jt++)m(W.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Jt=0;Jt<W.locationSize;Jt++)E(W.location+Jt,K/W.locationSize,st,z,Ht*At,(ve+K/W.locationSize*Jt)*At,Ot)}else{if(V.isInstancedBufferAttribute){for(let wt=0;wt<W.locationSize;wt++)g(W.location+wt,V.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let wt=0;wt<W.locationSize;wt++)m(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let wt=0;wt<W.locationSize;wt++)E(W.location+wt,K/W.locationSize,st,z,K*At,K/W.locationSize*wt*At,Ot)}}else if(X!==void 0){let z=X[w];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(W.location,z);break;case 3:i.vertexAttrib3fv(W.location,z);break;case 4:i.vertexAttrib4fv(W.location,z);break;default:i.vertexAttrib1fv(W.location,z)}}}}b()}function A(){N();for(let D in n){let O=n[D];for(let I in O){let G=O[I];for(let H in G){let tt=G[H];for(let X in tt)h(tt[X].object),delete tt[X];delete G[H]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let I in O){let G=O[I];for(let H in G){let tt=G[H];for(let X in tt)h(tt[X].object),delete tt[X];delete G[H]}}delete n[D.id]}function _(D){for(let O in n){let I=n[O];for(let G in I){let H=I[G];if(H[D.id]===void 0)continue;let tt=H[D.id];for(let X in tt)h(tt[X].object),delete tt[X];delete H[D.id]}}}function T(D){for(let O in n){let I=n[O],G=D.isInstancedMesh===!0?D.id:0,H=I[G];if(H!==void 0){for(let tt in H){let X=H[tt];for(let w in X)h(X[w].object),delete X[w];delete H[tt]}delete I[G],Object.keys(I).length===0&&delete n[O]}}}function N(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function t2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ci&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Bn&&_!==Pn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:S}}function n2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ei,a=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,E=b*4,M=g.clippingState||null;l.value=M,M=h(p,u,E,d);for(let A=0;A!==E;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,M=d;E!==v;++E,M+=4)o.copy(f[E]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var U0=256,i2=3,s2=20,tf=256,ef=16,r2=3,o2=new F,a2=new _e,Ar=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=o2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(a2));let m=new Mr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(U0,No(t))}_fromTexture(t,e){t.mapping===Ji||t.mapping===ps?this._setSize(t.image.length===0?U0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yl(t,!1,!1),n=Math.log2(t)-i2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l2(),this._integrationMaterial=c2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ef);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-r2)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(tf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function l2(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c2(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h2(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function u2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===wo||d===Eo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Bo(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===wo||d===Eo,v=d===Ji||d===ps;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return p&&b&&b.height>0||v&&b&&l(b)?(n===null&&(n=new Ar(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===wo?u.mapping=Ji:d===Eo&&(u.mapping=ps),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function f2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function d2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=v!==null?v.count:m.count-1,E=m.count>=65535?pr:dr,M=new E(Math.ceil(b/3)*6,1),A=M.array;if(v!==null){let _=v.array;g=v.version;for(let T=0,N=0;T<b;T+=3){let R=_[T+0],D=_[T+1],O=_[T+2];A[N++]=R,A[N++]=D,A[N++]=D,A[N++]=O,A[N++]=O,A[N++]=R}}else{g=m.version;for(let _=0,T=0;_<b;_+=3){let N=_+0,R=_+1,D=_+2;A[T++]=N,A[T++]=R,A[T++]=R,A[T++]=D,A[T++]=D,A[T++]=N}}M.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function p2(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function m2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g2(i,t,e){let n=new WeakMap,s=new qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let N=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let M=a.attributes.position.count*E,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*A*4*f),_=new jr(S,M,A,f);_.type=Pn,_.needsUpdate=!0;let T=E*4;for(let R=0;R<f;R++){let D=m[R],O=g[R],I=b[R],G=M*A*4*R;for(let H=0;H<D.count;H++){let tt=H*T;d===!0&&(s.fromBufferAttribute(D,H),S[G+tt+0]=s.x,S[G+tt+1]=s.y,S[G+tt+2]=s.z,S[G+tt+3]=0),p===!0&&(s.fromBufferAttribute(O,H),S[G+tt+4]=s.x,S[G+tt+5]=s.y,S[G+tt+6]=s.z,S[G+tt+7]=0),v===!0&&(s.fromBufferAttribute(I,H),S[G+tt+8]=s.x,S[G+tt+9]=s.y,S[G+tt+10]=s.z,S[G+tt+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new Tt(M,A)},n.set(a,u),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _2(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var x2={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function v2(i,t,e,n,s,r){let o=new Wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new je;h.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new we([0,2,0,0,2,0],2));let f=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new dn(h,f),d=new To(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,b=null,E=[],M=!1,A=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let T=0;T<E.length;T++){let N=E[T];N.setSize&&N.setSize(S,_)}},this.setEffects=function(S){E=S,M=E.length>0&&E[0].isRenderPass===!0;let _=o.width,T=o.height;E.length>0&&a===null&&(a=new Wn(_,T,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(_,T,{type:li,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(R=>R.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&c===null&&(c=new qi(_,T),r===!0&&(c.format=wi,c.type=Ds)),o.dispose(),o.depthTexture=N?c:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let R=0;R<E.length;R++){let D=E[R];D.setSize&&D.setSize(_,T),N&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===Ai&&E.length===0)return!1;if(b=_,_!==null){let T=_.width,N=_.height;(o.width!==T||o.height!==N)&&this.setSize(T,N)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Ai,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),T=(_-A)/1e3;A=_;let N=o,R=a;for(let D=0;D<E.length;D++){let O=E[D];O.enabled!==!1&&(O.render(S,R,N,T),O.needsSwap!==!1&&(N=R,R=R===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,f.defines={},Fe.getTransfer(p)===He&&(f.defines.SRGB_TRANSFER="");let D=x2[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(b),S.render(u,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var nf=new Tn,sf=new qi(1,1),rf=new ro(1),of=new jr,af=new Da,lf=new io,N0=[],F0=[],O0=new Float32Array(16),B0=new Float32Array(9),z0=new Float32Array(4);function Er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=N0[s];if(r===void 0&&(r=new Float32Array(s),N0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zl(i,t){let e=F0[t];e===void 0&&(e=new Int32Array(t),F0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function S2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function b2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function C2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;z0.set(n),i.uniformMatrix2fv(this.addr,!1,z0),mn(e,n)}}function T2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;B0.set(n),i.uniformMatrix3fv(this.addr,!1,B0),mn(e,n)}}function A2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;O0.set(n),i.uniformMatrix4fv(this.addr,!1,O0),mn(e,n)}}function w2(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function R2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function P2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function L2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function D2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function U2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=xh,i.needsUpdate=!0),i}function N2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(sf):r=nf,e.setTexture2D(t||r,s)}function F2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||af,s)}function O2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l(rf):r=lf,e.setTextureCube(t||r,s)}function B2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||of,s)}function z2(i){switch(i){case 5126:return y2;case 35664:return M2;case 35665:return S2;case 35666:return b2;case 35674:return C2;case 35675:return T2;case 35676:return A2;case 5124:case 35670:return w2;case 35667:case 35671:return E2;case 35668:case 35672:return R2;case 35669:case 35673:return P2;case 5125:return L2;case 36294:return I2;case 36295:return D2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return F2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return B2}}function k2(i,t){i.uniform1fv(this.addr,t)}function G2(i,t){let e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function V2(i,t){let e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function H2(i,t){let e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function W2(i,t){let e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X2(i,t){let e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q2(i,t){let e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y2(i,t){i.uniform1iv(this.addr,t)}function J2(i,t){i.uniform2iv(this.addr,t)}function Z2(i,t){i.uniform3iv(this.addr,t)}function $2(i,t){i.uniform4iv(this.addr,t)}function K2(i,t){i.uniform1uiv(this.addr,t)}function Q2(i,t){i.uniform2uiv(this.addr,t)}function j2(i,t){i.uniform3uiv(this.addr,t)}function tm(i,t){i.uniform4uiv(this.addr,t)}function em(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$l(sf):o=nf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function nm(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||af,r[o])}function im(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$l(rf):o=lf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sm(i,t,e){let n=this.cache,s=t.length,r=Zl(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||of,r[o])}function rm(i){switch(i){case 5126:return k2;case 35664:return G2;case 35665:return V2;case 35666:return H2;case 35674:return W2;case 35675:return X2;case 35676:return q2;case 5124:case 35670:return Y2;case 35667:case 35671:return J2;case 35668:case 35672:return Z2;case 35669:case 35673:return $2;case 5125:return K2;case 36294:return Q2;case 36295:return j2;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}var Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z2(e.type)}},Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rm(e.type)}},Dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function k0(i,t){i.seq.push(t),i.map[t.id]=t}function om(i,t,e){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),o=Eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){k0(e,c===void 0?new Lh(a,i,t):new Ih(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Dh(a),k0(e,f)),e=f}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);om(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function G0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var am=37297,lm=0;function cm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var V0=new Me;function hm(i){Fe._getMatrix(V0,Fe.workingColorSpace,i);let t=`mat3( ${V0.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function H0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cm(i.getShaderSource(t),a)}else return r}function um(i,t){let e=hm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fm={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[Ao]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function dm(i,t){let e=fm[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new F;function pm(){Fe.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function gm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _m(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Oo(i){return i!==""}function W0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function X0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(xm,vm)}function vm(i,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uh(e)}var ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(i){return i.replace(ym,Mm)}function Mm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Y0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Sm={[Es]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function bm(i){return Sm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cm={[ps]:"ENVMAP_MODE_REFRACTION"};function Tm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Am={[eh]:"ENVMAP_BLENDING_MULTIPLY",[r0]:"ENVMAP_BLENDING_MIX",[o0]:"ENVMAP_BLENDING_ADD"};function wm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Am[i.combine]||"ENVMAP_BLENDING_NONE"}function Em(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=bm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tm(e),f=wm(e),u=mm(e),d=gm(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Oo).join(`
`),m.length>0&&(m+=`
`)):(v=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),m=[Y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Re.tonemapping_pars_fragment:"",e.toneMapping!==Ai?dm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,um("linearToOutputTexel",e.outputColorSpace),pm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Uh(o),o=W0(o,e),o=X0(o,e),a=Uh(a),a=W0(a,e),a=X0(a,e),o=q0(o),a=q0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+v+o,E=g+m+a,M=G0(s,s.VERTEX_SHADER,b),A=G0(s,s.FRAGMENT_SHADER,E);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(A)||"",G=D.trim(),H=O.trim(),tt=I.trim(),X=!0,w=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{let W=H0(s,M,"vertex"),V=H0(s,A,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+W+`
`+V)}else G!==""?pe("WebGLProgram: Program Info Log:",G):(H===""||tt==="")&&(w=!1);w&&(R.diagnostics={runnable:X,programLog:G,vertexShader:{log:H,prefix:v},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(M),s.deleteShader(A),_=new Tr(s,p),T=_m(s,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,am)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var Rm=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fh(t),e.set(t,n)),n}},Fh=class{constructor(t){this.id=Rm++,this.code=t,this.usedTimes=0}};function Pm(i){return i===ms||i===Do||i===Uo}function Lm(i,t,e,n,s,r){let o=new hr,a=new Nh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,N,R,D,O){let I=R.fog,G=D.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,tt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||H,tt),w=u[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&pe("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let V=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,z=V!==void 0?V.length:0,K=0;G.morphAttributes.position!==void 0&&(K=1),G.morphAttributes.normal!==void 0&&(K=2),G.morphAttributes.color!==void 0&&(K=3);let mt,$,st,At;if(w){let Nt=Ri[w];mt=Nt.vertexShader,$=Nt.fragmentShader}else{mt=_.vertexShader,$=_.fragmentShader;let Nt=a.getVertexShaderStage(_),Ft=a.getFragmentShaderStage(_);a.update(_,Nt,Ft),st=Nt.id,At=Ft.id}let Ot=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Ht=D.isInstancedMesh===!0,ve=D.isBatchedMesh===!0,Jt=!!_.map,Q=!!_.matcap,xt=!!X,q=xt&&X.isPMREMTexture===!0,ot=!!_.aoMap,ct=!!_.lightMap,Et=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,se=!!_.displacementMap,Ut=!!_.emissiveMap,ue=!!_.metalnessMap,ee=!!_.roughnessMap,fe=_.anisotropy>0,B=_.clearcoat>0,Oe=_.diffuseRoughness>0,_t=_.dispersion>0,ae=_.retroreflectivity>0,pt=_.iridescence>0,Pe=_.sheen>0,Zt=_.transmission>0,re=fe&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,y=B&&!!_.clearcoatNormalMap,Y=B&&!!_.clearcoatRoughnessMap,dt=Oe&&!!_.diffuseRoughnessMap,lt=pt&&!!_.iridescenceMap,Rt=pt&&!!_.iridescenceThicknessMap,Ct=Pe&&!!_.sheenColorMap,it=Pe&&!!_.sheenRoughnessMap,rt=!!_.specularMap,bt=!!_.specularColorMap,Wt=!!_.specularIntensityMap,U=Zt&&!!_.transmissionMap,nt=Zt&&!!_.thicknessMap,gt=!!_.gradientMap,Mt=!!_.alphaMap,St=_.alphaTest>0,Lt=!!_.alphaHash,oe=!!_.extensions,ut=Ai;_.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(ut=i.toneMapping);let ye=q?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Qt={shaderID:w,shaderType:_.type,shaderName:_.name,vertexShader:mt,fragmentShader:$,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:ve,batchingColor:ve&&D._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&D.instanceColor!==null,instancingMorph:Ht&&D.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Jt,matcap:Q,envMap:xt,envMapMode:xt&&X.mapping,envMapPMREM:q,envMapMaxLod:q?ye.length-1:null,envMapSize:q?ye[0].width:null,aoMap:ot,lightMap:ct,bumpMap:Et,normalMap:yt,displacementMap:se,emissiveMap:Ut,normalMapObjectSpace:yt&&_.normalMapType===c0,normalMapTangentSpace:yt&&_.normalMapType===Hl,packedNormalMap:yt&&_.normalMapType===Hl&&Pm(_.normalMap.format),metalnessMap:ue,roughnessMap:ee,anisotropy:fe,anisotropyMap:re,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:Y,diffuseRoughness:Oe,diffuseRoughnessMap:dt,dispersion:_t,retroreflection:ae,iridescence:pt,iridescenceMap:lt,iridescenceThicknessMap:Rt,sheen:Pe,sheenColorMap:Ct,sheenRoughnessMap:it,specularMap:rt,specularColorMap:bt,specularIntensityMap:Wt,transmission:Zt,transmissionMap:U,thicknessMap:nt,gradientMap:gt,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:Mt,alphaTest:St,alphaHash:Lt,combine:_.combine,mapUv:Jt&&d(_.map.channel),aoMapUv:ot&&d(_.aoMap.channel),lightMapUv:ct&&d(_.lightMap.channel),bumpMapUv:Et&&d(_.bumpMap.channel),normalMapUv:yt&&d(_.normalMap.channel),displacementMapUv:se&&d(_.displacementMap.channel),emissiveMapUv:Ut&&d(_.emissiveMap.channel),metalnessMapUv:ue&&d(_.metalnessMap.channel),roughnessMapUv:ee&&d(_.roughnessMap.channel),anisotropyMapUv:re&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:bt&&d(_.specularColorMap.channel),specularIntensityMapUv:Wt&&d(_.specularIntensityMap.channel),transmissionMapUv:U&&d(_.transmissionMap.channel),thicknessMapUv:nt&&d(_.thicknessMap.channel),alphaMapUv:Mt&&d(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(yt||fe),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Jt||Mt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:wt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:K,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Jt&&_.map.isVideoTexture===!0&&Fe.getTransfer(_.map.colorSpace)===He,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(_.emissiveMap.colorSpace)===He,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Mn,flipSided:_.side===_n,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:oe&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&_.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function v(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)T.push(N),T.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let T=u[_.type],N;if(T){let R=Ri[T];N=E0.clone(R.uniforms)}else N=_.uniforms;return N}function E(_,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new Em(i,T,_,s),c.push(N),h.set(T,N)),N}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:S}}function Im(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function J0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Z0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,v,m,g){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=p,b.materialVariant=o(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=m,b.group=g),t++,b}function l(u,d,p,v,m,g,b){b.reversedDepth===!0&&(m=-m);let E=a(u,d,p,v,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(u,d,p,v,m,g){let b=a(u,d,p,v,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,d){e.length>1&&e.sort(u||Dm),n.length>1&&n.sort(d||J0),s.length>1&&s.sort(d||J0)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Um(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Z0,i.set(n,[o])):s>=r.length?(o=new Z0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new _e};break;case"SpotLight":e={position:new F,direction:new F,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Fm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Om=0;function Bm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zm(i){let t=new Nm,e=Fm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Ge,o=new Ge;function a(c){let h=0,f=0,u=0,d=0,p=0,v=0,m=0,g=0,b=0,E=0,M=0,A=0,S=0,_=0,T=0,N=0;c.sort(Bm);for(let D=0,O=c.length;D<O;D++){let I=c[D],G=I.color,H=I.intensity,tt=I.distance,X=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ms?X=I.shadow.map.texture:X=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=G.r*H,f+=G.g*H,u+=G.b*H;else if(I.isSunLight){let w=t.get(I);if(w.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,V=e.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=X;let z=W.getViewportCount();for(let K=0;K<z;K++)n.sunShadowMatrix[v+K]=W.getMatrix(K),n.sunShadowCascade[v+K]=W._cascadeData[K];v+=z,p++}n.sun[d]=w,d++}else if(I.isDirectionalLight){let w=t.get(I);if(w.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,V=e.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=w,m++}else if(I.isSpotLight){let w=t.get(I);w.position.setFromMatrixPosition(I.matrixWorld),w.color.copy(G).multiplyScalar(H),w.distance=tt,w.coneCos=Math.cos(I.angle),w.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),w.decay=I.decay,n.spot[b]=w;let W=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,W.updateMatrices(I),I.castShadow&&N++),n.spotLightMatrix[b]=W.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[b]=V,n.spotShadowMap[b]=X,_++}b++}else if(I.isRectAreaLight){let w=t.get(I);w.color.copy(G).multiplyScalar(H),w.halfWidth.set(I.width*.5,0,0),w.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=w,E++}else if(I.isPointLight){let w=t.get(I);if(w.color.copy(I.color).multiplyScalar(I.intensity),w.distance=I.distance,w.decay=I.decay,I.castShadow){let W=I.shadow,V=e.get(I);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=w,g++}else if(I.isHemisphereLight){let w=t.get(I);w.skyColor.copy(I.color).multiplyScalar(H),w.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[M]=w,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==E||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==_||R.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=E,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=b,R.rectAreaLength=E,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=_,R.numSpotMaps=T,n.version=Om++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let M=c[b];if(M.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function $0(i){let t=new zm(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function km(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $0(i),t.set(s,[a])):r>=o.length?(a=new $0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hm=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Wm=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],K0=new Ge,Fo=new F,Rh=new F;function Xm(i,t,e){let n=new as,s=new Tt,r=new Tt,o=new qe,a=new qa,l=new Ya,c={},h=e.maxTextureSize,f={[oi]:_n,[_n]:oi,[Mn]:Mn},u=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Gm,fragmentShader:Vm}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dn(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let g=this.type;this.render=function(S,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ku&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Rs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=g!==this.type;I&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=S.length;G<H;G++){let tt=S[G],X=tt.shadow;if(X===void 0){pe("WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let w=X.getFrameExtents();s.multiply(w),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/w.x),s.x=r.x*w.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/w.y),s.y=r.y*w.y,X.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=W,X.map===null||I===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Sr){if(tt.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Wn(s.x,s.y,{format:ms,type:li,minFilter:En,magFilter:En,generateMipmaps:!1}),X.map.texture.name=tt.name+".shadowMap",X.map.depthTexture=new qi(s.x,s.y,Pn),X.map.depthTexture.name=tt.name+".shadowMapDepth",X.map.depthTexture.format=yi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=en,X.map.depthTexture.magFilter=en}else tt.isPointLight?(X.map=new Bo(s.x),X.map.depthTexture=new ro(s.x,ai)):(X.map=new Wn(s.x,s.y),X.map.depthTexture=new qi(s.x,s.y,ai)),X.map.depthTexture.name=tt.name+".shadowMap",X.map.depthTexture.format=yi,this.type===Es?(X.map.depthTexture.compareFunction=W?_h:gh,X.map.depthTexture.minFilter=En,X.map.depthTexture.magFilter=En):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=en,X.map.depthTexture.magFilter=en);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let V=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();tt.isPointLight!==!0&&X.updateMatrices(tt,T);let z=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let K=0;K<V;K++){let mt=X.getCamera(K);if(tt.isPointLight){let $=X.camera,st=X.matrix,At=tt.distance||$.far;At!==$.far&&($.far=At,$.updateProjectionMatrix()),Fo.setFromMatrixPosition(tt.matrixWorld),$.position.copy(Fo),Rh.copy($.position),Rh.add(Hm[K]),$.up.copy(Wm[K]),$.lookAt(Rh),$.updateMatrixWorld(),st.makeTranslation(-Fo.x,-Fo.y,-Fo.z),K0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X._frustum.setFromProjectionMatrix(K0,$.coordinateSystem,$.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,K),i.clear();else{K===0&&(i.setRenderTarget(X.map),i.clear());let $=X.getViewport(K);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(o)}n=X.getFrustum(K),M(_,T,mt,tt,z,this.type)}X.isPointLightShadow!==!0&&this.type===Sr&&b(X,T),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,R,D)};function b(S,_){let T=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Wn(s.x,s.y,{format:ms,type:li}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,T,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,T,d,v,null)}function E(S,_,T,N){let R=null,D=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,I=_.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let H=G[I];H===void 0&&(H=R.clone(),G[I]=H,_.addEventListener("dispose",A)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,N===Sr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=T}return R}function M(S,_,T,N,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Sr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let G=t.update(S),H=S.material;if(Array.isArray(H)){let tt=G.groups;for(let X=0,w=tt.length;X<w;X++){let W=tt[X],V=H[W.materialIndex];if(V&&V.visible){let z=E(S,V,N,D);S.onBeforeShadow(i,S,_,T,G,z,W),i.renderBufferDirect(T,null,G,z,S,W),S.onAfterShadow(i,S,_,T,G,z,W)}}}else if(H.visible){let tt=E(S,H,N,D);S.onBeforeShadow(i,S,_,T,G,tt,null),i.renderBufferDirect(T,null,G,tt,S,null),S.onAfterShadow(i,S,_,T,G,tt,null)}}let I=S.children;for(let G=0,H=I.length;G<H;G++)M(I[G],_,T,N,R,D)}function A(S){S.target.removeEventListener("dispose",A);for(let T in c){let N=c[T],R=S.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function qm(i,t){function e(){let U=!1,nt=new qe,gt=null,Mt=new qe(0,0,0,0);return{setMask:function(St){gt!==St&&!U&&(i.colorMask(St,St,St,St),gt=St)},setLocked:function(St){U=St},setClear:function(St,Lt,oe,ut,ye){ye===!0&&(St*=ut,Lt*=ut,oe*=ut),nt.set(St,Lt,oe,ut),Mt.equals(nt)===!1&&(i.clearColor(St,Lt,oe,ut),Mt.copy(nt))},reset:function(){U=!1,gt=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,gt=null,Mt=null,St=null;return{setReversed:function(Lt){if(nt!==Lt){let oe=t.get("EXT_clip_control");Lt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),nt=Lt;let ut=St;St=null,this.setClear(ut)}},getReversed:function(){return nt},setTest:function(Lt){Lt?wt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Lt){gt!==Lt&&!U&&(i.depthMask(Lt),gt=Lt)},setFunc:function(Lt){if(nt&&(Lt=y0[Lt]),Mt!==Lt){switch(Lt){case Sa:i.depthFunc(i.NEVER);break;case ba:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Lt}},setLocked:function(Lt){U=Lt},setClear:function(Lt){St!==Lt&&(St=Lt,nt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){U=!1,gt=null,Mt=null,St=null,nt=!1}}}function s(){let U=!1,nt=null,gt=null,Mt=null,St=null,Lt=null,oe=null,ut=null,ye=null;return{setTest:function(Qt){U||(Qt?wt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Qt){nt!==Qt&&!U&&(i.stencilMask(Qt),nt=Qt)},setFunc:function(Qt,Nt,Ft){(gt!==Qt||Mt!==Nt||St!==Ft)&&(i.stencilFunc(Qt,Nt,Ft),gt=Qt,Mt=Nt,St=Ft)},setOp:function(Qt,Nt,Ft){(Lt!==Qt||oe!==Nt||ut!==Ft)&&(i.stencilOp(Qt,Nt,Ft),Lt=Qt,oe=Nt,ut=Ft)},setLocked:function(Qt){U=Qt},setClear:function(Qt){ye!==Qt&&(i.clearStencil(Qt),ye=Qt)},reset:function(){U=!1,nt=null,gt=null,Mt=null,St=null,Lt=null,oe=null,ut=null,ye=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,m=!1,g=null,b=null,E=null,M=null,A=null,S=null,_=null,T=new _e(0,0,0),N=0,R=!1,D=null,O=null,I=null,G=null,H=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,w=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=w>=1):W.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=w>=2);let V=null,z={},K=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),$=new qe().fromArray(K),st=new qe().fromArray(mt);function At(U,nt,gt,Mt){let St=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(U,Lt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<gt;oe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(nt+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Lt}let Ot={};Ot[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(i.DEPTH_TEST),o.setFunc(sr),yt(!1),se($c),wt(i.CULL_FACE),ct(Rs);function wt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ht(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ve(U,nt){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===nt&&u[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),u[i.DRAW_FRAMEBUFFER]=nt,u[i.READ_FRAMEBUFFER]=nt,!0):u[U]===nt?!1:(i.bindFramebuffer(U,nt),u[U]=nt,!0)}function Jt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Q(U,nt){let gt=p,Mt=!1;if(U){gt=d.get(nt),gt===void 0&&(gt=[],d.set(nt,gt));let St=U.textures;if(gt.length!==St.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,oe=St.length;Lt<oe;Lt++)gt[Lt]=i.COLOR_ATTACHMENT0+Lt;gt.length=St.length,Mt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(gt)}function xt(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let q={[Ls]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};q[Wu]=i.MIN,q[Xu]=i.MAX;let ot={[qu]:i.ZERO,[Yu]:i.ONE,[Ju]:i.SRC_COLOR,[jc]:i.SRC_ALPHA,[t0]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[e0]:i.CONSTANT_COLOR,[n0]:i.ONE_MINUS_CONSTANT_COLOR,[i0]:i.CONSTANT_ALPHA,[s0]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(U,nt,gt,Mt,St,Lt,oe,ut,ye,Qt){if(U===Rs){m===!0&&(Ht(i.BLEND),m=!1);return}if(m===!1&&(wt(i.BLEND),m=!0),U!==Gu){if(U!==g||Qt!==R){if((b!==Ls||A!==Ls)&&(i.blendEquation(i.FUNC_ADD),b=Ls,A=Ls),Qt)switch(U){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.ONE,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",U);break}else switch(U){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kc:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",U);break}E=null,M=null,S=null,_=null,T.set(0,0,0),N=0,g=U,R=Qt}return}St=St||nt,Lt=Lt||gt,oe=oe||Mt,(nt!==b||St!==A)&&(i.blendEquationSeparate(q[nt],q[St]),b=nt,A=St),(gt!==E||Mt!==M||Lt!==S||oe!==_)&&(i.blendFuncSeparate(ot[gt],ot[Mt],ot[Lt],ot[oe]),E=gt,M=Mt,S=Lt,_=oe),(ut.equals(T)===!1||ye!==N)&&(i.blendColor(ut.r,ut.g,ut.b,ye),T.copy(ut),N=ye),g=U,R=!1}function Et(U,nt){U.side===Mn?Ht(i.CULL_FACE):wt(i.CULL_FACE);let gt=U.side===_n;nt&&(gt=!gt),yt(gt),U.blending===br&&U.transparent===!1?ct(Rs):ct(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Mt=U.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function se(U){U!==Bu?(wt(i.CULL_FACE),U!==O&&(U===$c?i.cullFace(i.BACK):U===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),O=U}function Ut(U){U!==I&&(X&&i.lineWidth(U),I=U)}function ue(U,nt,gt){U?(wt(i.POLYGON_OFFSET_FILL),(G!==nt||H!==gt)&&(G=nt,H=gt,o.getReversed()&&(nt=-nt,gt=-gt),i.polygonOffset(nt,gt))):Ht(i.POLYGON_OFFSET_FILL)}function ee(U){U?wt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function fe(U){U===void 0&&(U=i.TEXTURE0+tt-1),V!==U&&(i.activeTexture(U),V=U)}function B(U,nt,gt){gt===void 0&&(V===null?gt=i.TEXTURE0+tt-1:gt=V);let Mt=z[gt];Mt===void 0&&(Mt={type:void 0,texture:void 0},z[gt]=Mt),(Mt.type!==U||Mt.texture!==nt)&&(V!==gt&&(i.activeTexture(gt),V=gt),i.bindTexture(U,nt||Ot[U]),Mt.type=U,Mt.texture=nt)}function Oe(){let U=z[V];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function pt(){try{i.texSubImage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function y(){try{i.texStorage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function Y(){try{i.texImage2D(...arguments)}catch(U){ge("WebGLState:",U)}}function dt(){try{i.texImage3D(...arguments)}catch(U){ge("WebGLState:",U)}}function lt(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function Rt(U,nt){f[U]!==nt&&(i.pixelStorei(U,nt),f[U]=nt)}function Ct(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function it(U){st.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),st.copy(U))}function rt(U,nt){let gt=c.get(nt);gt===void 0&&(gt=new WeakMap,c.set(nt,gt));let Mt=gt.get(U);Mt===void 0&&(Mt=i.getUniformBlockIndex(nt,U.name),i.uniformBlockBinding(nt,Mt,Mt),gt.set(U,Mt))}function bt(U,nt,gt){let St=c.get(nt).get(U);l[St]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,gt),l[St]=gt)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},V=null,z={},u={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,b=null,E=null,M=null,A=null,S=null,_=null,T=new _e(0,0,0),N=0,R=!1,D=null,O=null,I=null,G=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:Ht,bindFramebuffer:ve,getBoundFramebuffer:Jt,drawBuffers:Q,useProgram:xt,setBlending:ct,setMaterial:Et,setFlipSided:yt,setCullFace:se,setLineWidth:Ut,setPolygonOffset:ue,setScissorTest:ee,activeTexture:fe,bindTexture:B,unbindTexture:Oe,compressedTexImage2D:_t,compressedTexImage3D:ae,texImage2D:Y,texImage3D:dt,pixelStorei:Rt,getParameter:lt,updateUBOMapping:rt,uniformBlockBinding:bt,texStorage2D:P,texStorage3D:y,texSubImage2D:pt,texSubImage3D:Pe,compressedTexSubImage2D:Zt,compressedTexSubImage3D:re,scissor:Ct,viewport:it,reset:Wt}}function Ym(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,y){return m?new OffscreenCanvas(P,y):or("canvas")}function b(P,y,Y){let dt=1,lt=re(P);if((lt.width>Y||lt.height>Y)&&(dt=Y/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Rt=Math.floor(dt*lt.width),Ct=Math.floor(dt*lt.height);u===void 0&&(u=g(Rt,Ct));let it=y?g(Rt,Ct):u;return it.width=Rt,it.height=Ct,it.getContext("2d").drawImage(P,0,0,Rt,Ct),pe("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Rt+"x"+Ct+")."),it}else return"data"in P&&pe("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function E(P){return P.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,y,Y,dt,lt,Rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ct;dt&&(Ct=t.get("EXT_texture_norm16"),Ct||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=y;if(y===i.RED&&(Y===i.FLOAT&&(it=i.R32F),Y===i.HALF_FLOAT&&(it=i.R16F),Y===i.UNSIGNED_BYTE&&(it=i.R8),Y===i.UNSIGNED_SHORT&&Ct&&(it=Ct.R16_EXT),Y===i.SHORT&&Ct&&(it=Ct.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.R8UI),Y===i.UNSIGNED_SHORT&&(it=i.R16UI),Y===i.UNSIGNED_INT&&(it=i.R32UI),Y===i.BYTE&&(it=i.R8I),Y===i.SHORT&&(it=i.R16I),Y===i.INT&&(it=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(it=i.RG32F),Y===i.HALF_FLOAT&&(it=i.RG16F),Y===i.UNSIGNED_BYTE&&(it=i.RG8),Y===i.UNSIGNED_SHORT&&Ct&&(it=Ct.RG16_EXT),Y===i.SHORT&&Ct&&(it=Ct.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RG8UI),Y===i.UNSIGNED_SHORT&&(it=i.RG16UI),Y===i.UNSIGNED_INT&&(it=i.RG32UI),Y===i.BYTE&&(it=i.RG8I),Y===i.SHORT&&(it=i.RG16I),Y===i.INT&&(it=i.RG32I)),y===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Y===i.UNSIGNED_INT&&(it=i.RGB32UI),Y===i.BYTE&&(it=i.RGB8I),Y===i.SHORT&&(it=i.RGB16I),Y===i.INT&&(it=i.RGB32I)),y===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Y===i.UNSIGNED_INT&&(it=i.RGBA32UI),Y===i.BYTE&&(it=i.RGBA8I),Y===i.SHORT&&(it=i.RGBA16I),Y===i.INT&&(it=i.RGBA32I)),y===i.RGB&&(Y===i.UNSIGNED_SHORT&&Ct&&(it=Ct.RGB16_EXT),Y===i.SHORT&&Ct&&(it=Ct.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),y===i.RGBA){let rt=Rt?Qr:Fe.getTransfer(lt);Y===i.FLOAT&&(it=i.RGBA32F),Y===i.HALF_FLOAT&&(it=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(it=rt===He?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Ct&&(it=Ct.RGBA16_EXT),Y===i.SHORT&&Ct&&(it=Ct.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(P,y){let Y;return P?y===null||y===ai||y===Ds?Y=i.DEPTH24_STENCIL8:y===Pn?Y=i.DEPTH32F_STENCIL8:y===Cr&&(Y=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ai||y===Ds?Y=i.DEPTH_COMPONENT24:y===Pn?Y=i.DEPTH_COMPONENT32F:y===Cr&&(Y=i.DEPTH_COMPONENT16),Y}function T(P,y){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==en&&P.minFilter!==En?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function N(P){let y=new WeakRef(P);n.get(P).__ref=y,p.add(y),v.register(P,y,y)}function R(P){let y=n.get(P).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function D(P){I(P.target)}function O(P){G(P.target)}function I(P){P.removeEventListener("dispose",D),R(P),tt(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function G(P){P.removeEventListener("dispose",O),R(P),w(P)}function H(){for(let P of p){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?G(y):I(y))}p.clear(),f.clear()}function tt(P){let y=n.get(P);if(y.__webglInit===void 0)return;let Y=P.source,dt=d.get(Y);if(dt){let lt=dt[y.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&X(P),Object.keys(dt).length===0&&d.delete(Y)}n.remove(P)}function X(P){let y=n.get(P);i.deleteTexture(y.__webglTexture);let Y=P.source,dt=d.get(Y);delete dt[y.__cacheKey],o.memory.textures--}function w(P){let y=n.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&I(Y),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(y.__webglFramebuffer[lt]))for(let Rt=0;Rt<y.__webglFramebuffer[lt].length;Rt++)i.deleteFramebuffer(y.__webglFramebuffer[lt][Rt]);else i.deleteFramebuffer(y.__webglFramebuffer[lt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[lt])}else{if(Array.isArray(y.__webglFramebuffer))for(let lt=0;lt<y.__webglFramebuffer.length;lt++)i.deleteFramebuffer(y.__webglFramebuffer[lt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let lt=0;lt<y.__webglColorRenderbuffer.length;lt++)y.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[lt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let dt=P.textures;for(let lt=0,Rt=dt.length;lt<Rt;lt++){let Ct=n.get(dt[lt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(dt[lt])}n.remove(P)}let W=0;function V(){W=0}function z(){return W}function K(P){W=P}function mt(){let P=W;return P>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function $(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function st(P,y){let Y=n.get(P);if(P.isVideoTexture&&Pe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let dt=P.image;if(dt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(Y,P,y);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function At(P,y){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){ct(Y,P,y);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function Ot(P,y){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){ct(Y,P,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function wt(P,y){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Et(Y,P,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}let Ht={[os]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},ve={[en]:i.NEAREST,[rl]:i.NEAREST_MIPMAP_NEAREST,[ch]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[a0]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},Jt={[u0]:i.NEVER,[xh]:i.ALWAYS,[f0]:i.LESS,[gh]:i.LEQUAL,[d0]:i.EQUAL,[_h]:i.GEQUAL,[p0]:i.GREATER,[m0]:i.NOTEQUAL};function Q(P,y){let Y=y.magFilter,dt=y.minFilter;if(y.type===Pn&&y.format!==yi&&y.format!==wi&&t.has("OES_texture_float_linear")===!1&&((Y!==en||dt!==en&&dt!==rl)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=en,dt=dt!==en&&dt!==En&&y.mipmaps.length>0?rl:en),i.texParameteri(P,i.TEXTURE_WRAP_S,Ht[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ht[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ht[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ve[Y]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ve[dt]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Jt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===en||y.minFilter!==ch&&y.minFilter!==Is||y.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xt(P,y){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",D),N(y));let dt=y.source,lt=d.get(dt);lt===void 0&&(lt={},d.set(dt,lt));let Rt=$(y);if(Rt!==P.__cacheKey){lt[Rt]===void 0&&(lt[Rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[Rt].usedTimes++;let Ct=lt[P.__cacheKey];Ct!==void 0&&(lt[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&X(y)),P.__cacheKey=Rt,P.__webglTexture=lt[Rt].texture}return Y}function q(P,y,Y){return Math.floor(Math.floor(P/Y)/y)}function ot(P,y,Y,dt){let Rt=P.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Y,dt,y.data);else{Rt.sort((Wt,U)=>Wt.start-U.start);let Ct=0;for(let Wt=1;Wt<Rt.length;Wt++){let U=Rt[Ct],nt=Rt[Wt],gt=U.start+U.count,Mt=q(nt.start,y.width,4),St=q(U.start,y.width,4);nt.start<=gt+1&&Mt===St&&q(nt.start+nt.count-1,y.width,4)===Mt?U.count=Math.max(U.count,nt.start+nt.count-U.start):(++Ct,Rt[Ct]=nt)}Rt.length=Ct+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Wt=0,U=Rt.length;Wt<U;Wt++){let nt=Rt[Wt],gt=Math.floor(nt.start/4),Mt=Math.ceil(nt.count/4),St=gt%y.width,Lt=Math.floor(gt/y.width),oe=Mt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,St,Lt,oe,ut,Y,dt,y.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function ct(P,y,Y){let dt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=xt(P,y),Rt=y.source;e.bindTexture(dt,P.__webglTexture,i.TEXTURE0+Y);let Ct=n.get(Rt);if(Rt.version!==Ct.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ut=Fe.getPrimaries(Fe.workingColorSpace),ye=y.colorSpace===Zi?null:Fe.getPrimaries(y.colorSpace),Qt=y.colorSpace===Zi||ut===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let rt=b(y.image,!1,s.maxTextureSize);rt=Zt(y,rt);let bt=r.convert(y.format,y.colorSpace),Wt=r.convert(y.type),U=S(y.internalFormat,bt,Wt,y.normalized,y.colorSpace,y.isVideoTexture);Q(dt,y);let nt,gt=y.mipmaps,Mt=y.isVideoTexture!==!0,St=Ct.__version===void 0||lt===!0,Lt=Rt.dataReady,oe=T(y,rt);if(y.isDepthTexture)U=_(y.format===wi,y.type),St&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,U,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,U,rt.width,rt.height,0,bt,Wt,null));else if(y.isDataTexture)if(gt.length>0){Mt&&St&&e.texStorage2D(i.TEXTURE_2D,oe,U,gt[0].width,gt[0].height);for(let ut=0,ye=gt.length;ut<ye;ut++)nt=gt[ut],Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,bt,Wt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,U,nt.width,nt.height,0,bt,Wt,nt.data);y.generateMipmaps=!1}else Mt?(St&&e.texStorage2D(i.TEXTURE_2D,oe,U,rt.width,rt.height),Lt&&ot(y,rt,bt,Wt)):e.texImage2D(i.TEXTURE_2D,0,U,rt.width,rt.height,0,bt,Wt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Mt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,U,gt[0].width,gt[0].height,rt.depth);for(let ut=0,ye=gt.length;ut<ye;ut++)if(nt=gt[ut],y.format!==ci)if(bt!==null)if(Mt){if(Lt)if(y.layerUpdates.size>0){let Qt=wh(nt.width,nt.height,y.format,y.type);for(let Nt of y.layerUpdates){let Ft=nt.data.subarray(Nt*Qt/nt.data.BYTES_PER_ELEMENT,(Nt+1)*Qt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Nt,nt.width,nt.height,1,bt,Ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,rt.depth,bt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,U,nt.width,nt.height,rt.depth,0,nt.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,rt.depth,bt,Wt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,U,nt.width,nt.height,rt.depth,0,bt,Wt,nt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Mt&&St&&e.texStorage2D(i.TEXTURE_2D,oe,U,gt[0].width,gt[0].height);for(let ut=0,ye=gt.length;ut<ye;ut++)nt=gt[ut],y.format!==ci?bt!==null?Mt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,bt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,U,nt.width,nt.height,0,nt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,bt,Wt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,U,nt.width,nt.height,0,bt,Wt,nt.data)}else if(y.isDataArrayTexture)if(Mt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,U,rt.width,rt.height,rt.depth),Lt)if(y.layerUpdates.size>0){let ut=wh(rt.width,rt.height,y.format,y.type);for(let ye of y.layerUpdates){let Qt=rt.data.subarray(ye*ut/rt.data.BYTES_PER_ELEMENT,(ye+1)*ut/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,rt.width,rt.height,1,bt,Wt,Qt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,bt,Wt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,rt.width,rt.height,rt.depth,0,bt,Wt,rt.data);else if(y.isData3DTexture)Mt?(St&&e.texStorage3D(i.TEXTURE_3D,oe,U,rt.width,rt.height,rt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,bt,Wt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,U,rt.width,rt.height,rt.depth,0,bt,Wt,rt.data);else if(y.isFramebufferTexture){if(St)if(Mt)e.texStorage2D(i.TEXTURE_2D,oe,U,rt.width,rt.height);else{let ut=rt.width,ye=rt.height;for(let Qt=0;Qt<oe;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,U,ut,ye,0,bt,Wt,null),ut>>=1,ye>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ut){ut.appendChild(rt),f.add(y),ut.onpaint=Ft=>{let Ce=Ft.changedElements;for(let Xe of f)Ce.includes(Xe.image)&&(Xe.needsUpdate=!0)},ut.requestPaint();return}let ye;try{ye=ut.getElementImageDefaultSize(rt)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;ut.requestPaint();return}let Qt=Math.ceil(ye.width),Nt=Math.ceil(ye.height);if(Qt===0||Nt===0)return;(St||P.__width!==Qt||P.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Qt,P.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Qt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(Mt&&St){let ut=re(gt[0]);e.texStorage2D(i.TEXTURE_2D,oe,U,ut.width,ut.height)}for(let ut=0,ye=gt.length;ut<ye;ut++)nt=gt[ut],Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,bt,Wt,nt):e.texImage2D(i.TEXTURE_2D,ut,U,bt,Wt,nt);y.generateMipmaps=!1}else if(Mt){if(St){let ut=re(rt);e.texStorage2D(i.TEXTURE_2D,oe,U,ut.width,ut.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Wt,rt)}else e.texImage2D(i.TEXTURE_2D,0,U,bt,Wt,rt);E(y)&&y.mipmapsAutoUpdate===!0&&M(dt),Ct.__version=Rt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Et(P,y,Y){if(y.image.length!==6)return;let dt=xt(P,y),lt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let Rt=n.get(lt);if(lt.version!==Rt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Y);let Ct=Fe.getPrimaries(Fe.workingColorSpace),it=y.colorSpace===Zi?null:Fe.getPrimaries(y.colorSpace),rt=y.colorSpace===Zi||Ct===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let bt=y.isCompressedTexture||y.image[0].isCompressedTexture,Wt=y.image[0]&&y.image[0].isDataTexture,U=[];for(let Nt=0;Nt<6;Nt++)!bt&&!Wt?U[Nt]=b(y.image[Nt],!0,s.maxCubemapSize):U[Nt]=Wt?y.image[Nt].image:y.image[Nt],U[Nt]=Zt(y,U[Nt]);let nt=U[0],gt=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),St=S(y.internalFormat,gt,Mt,y.normalized,y.colorSpace),Lt=y.isVideoTexture!==!0,oe=Rt.__version===void 0||dt===!0,ut=lt.dataReady,ye=T(y,nt);Q(i.TEXTURE_CUBE_MAP,y);let Qt;if(y.isDepthTexture){if(St=_(y.format===wi,y.type),oe)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,nt.width,nt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,St,nt.width,nt.height,0,gt,Mt,null)}else if(bt){Lt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,St,nt.width,nt.height);for(let Nt=0;Nt<6;Nt++){Qt=U[Nt].mipmaps;for(let Ft=0;Ft<Qt.length;Ft++){let Ce=Qt[Ft];y.format!==ci?gt!==null?Lt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ft,0,0,Ce.width,Ce.height,gt,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ft,St,Ce.width,Ce.height,0,Ce.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ft,0,0,Ce.width,Ce.height,gt,Mt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ft,St,Ce.width,Ce.height,0,gt,Mt,Ce.data)}}}else{if(Qt=y.mipmaps,Lt&&oe){Qt.length>0&&ye++;let Nt=re(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,St,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Wt){Lt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,U[Nt].width,U[Nt].height,gt,Mt,U[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,St,U[Nt].width,U[Nt].height,0,gt,Mt,U[Nt].data);for(let Ft=0;Ft<Qt.length;Ft++){let Xe=Qt[Ft].image[Nt].image;Lt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ft+1,0,0,Xe.width,Xe.height,gt,Mt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ft+1,St,Xe.width,Xe.height,0,gt,Mt,Xe.data)}}else{Lt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,gt,Mt,U[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,St,gt,Mt,U[Nt]);for(let Ft=0;Ft<Qt.length;Ft++){let Ce=Qt[Ft];Lt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ft+1,0,0,gt,Mt,Ce.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ft+1,St,gt,Mt,Ce.image[Nt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Rt.__version=lt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function yt(P,y,Y,dt,lt,Rt){let Ct=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),rt=S(Y.internalFormat,Ct,it,Y.normalized,Y.colorSpace),bt=n.get(y),Wt=n.get(Y);if(Wt.__renderTarget=y,!bt.__hasExternalTextures){let U=Math.max(1,y.width>>Rt),nt=Math.max(1,y.height>>Rt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Rt,rt,U,nt,y.depth,0,Ct,it,null):e.texImage2D(lt,Rt,rt,U,nt,0,Ct,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),pt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,Wt.__webglTexture,0,ae(y)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,Wt.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(P,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){let dt=y.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,Rt=_(y.stencilBuffer,lt),Ct=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(y),Rt,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(y),Rt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,P)}else{let dt=y.textures;for(let lt=0;lt<dt.length;lt++){let Rt=dt[lt],Ct=r.convert(Rt.format,Rt.colorSpace),it=r.convert(Rt.type),rt=S(Rt.internalFormat,Ct,it,Rt.normalized,Rt.colorSpace);pt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(y),rt,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(y),rt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,rt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(P,y,Y){let dt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(y.depthTexture);lt.__renderTarget=y;let Rt=dt?y.depthTexture.image[0]:y.depthTexture.image;(!lt.__webglTexture||Rt.width!==y.width||Rt.height!==y.height)&&(Rt.width=y.width,Rt.height=y.height,y.depthTexture.needsUpdate=!0),dt?wt(y.depthTexture,0):st(y.depthTexture,0);let Ct=lt.__webglTexture,it=ae(y),rt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,bt=y.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===yi)pt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,Ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,Ct,0);else if(y.depthTexture.format===wi)pt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,rt,Ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,bt,rt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(P){let y=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let dt=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),dt){let lt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),y.__depthDisposeCallback=lt}y.__boundDepthTexture=dt}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(Y)for(let dt=0;dt<6;dt++)Ut(y.__webglFramebuffer[dt],P,dt);else P.texture.mipmaps.length>0?Ut(y.__webglFramebuffer[0],P,0):Ut(y.__webglFramebuffer,P,0);else if(Y){y.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[dt]),y.__webglDepthbuffer[dt]===void 0)y.__webglDepthbuffer[dt]=i.createRenderbuffer(),se(y.__webglDepthbuffer[dt],P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=y.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Rt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),se(y.__webglDepthbuffer,P,!1);else{let lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(P,y,Y){let dt=n.get(P);y!==void 0&&yt(dt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&ue(P)}function fe(P){let y=P.texture,Y=n.get(P),dt=n.get(y);P.addEventListener("dispose",O),N(P);let lt=P.textures,Rt=P.isWebGLCubeRenderTarget===!0,Ct=lt.length>1;if(Ct||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=y.version,o.memory.textures++),Rt){Y.__webglFramebuffer=[];for(let it=0;it<6;it++)if(y.mipmaps.length>0){Y.__webglFramebuffer[it]=[];for(let rt=0;rt<y.mipmaps.length;rt++)Y.__webglFramebuffer[it][rt]=i.createFramebuffer()}else Y.__webglFramebuffer[it]=i.createFramebuffer()}else{if(y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let it=0;it<y.mipmaps.length;it++)Y.__webglFramebuffer[it]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let it=0,rt=lt.length;it<rt;it++){let bt=n.get(lt[it]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let it=0;it<lt.length;it++){let rt=lt[it];Y.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[it]);let bt=r.convert(rt.format,rt.colorSpace),Wt=r.convert(rt.type),U=S(rt.internalFormat,bt,Wt,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),nt=ae(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Y.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),se(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Q(i.TEXTURE_CUBE_MAP,y);for(let it=0;it<6;it++)if(y.mipmaps.length>0)for(let rt=0;rt<y.mipmaps.length;rt++)yt(Y.__webglFramebuffer[it][rt],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else yt(Y.__webglFramebuffer[it],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let it=0,rt=lt.length;it<rt;it++){let bt=lt[it],Wt=n.get(bt),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Wt.__webglTexture),Q(U,bt),yt(Y.__webglFramebuffer,P,bt,i.COLOR_ATTACHMENT0+it,U,0),E(bt)&&M(U)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,dt.__webglTexture),Q(it,y),y.mipmaps.length>0)for(let rt=0;rt<y.mipmaps.length;rt++)yt(Y.__webglFramebuffer[rt],P,y,i.COLOR_ATTACHMENT0,it,rt);else yt(Y.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,it,0);E(y)?M(it):y.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ue(P)}function B(P){let y=P.textures;for(let Y=0,dt=y.length;Y<dt;Y++){let lt=y[Y];if(E(lt)&&lt.mipmapsAutoUpdate===!0){let Rt=A(P),Ct=n.get(lt).__webglTexture;e.bindTexture(Rt,Ct),M(Rt),e.unbindTexture()}}}let Oe=[];function _t(P){if(P.samples>0){if(pt(P)===!1){let y=P.textures,Y=P.width,dt=P.height,lt=i.COLOR_BUFFER_BIT,Rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(P),it=y.length>1;if(it)for(let bt=0;bt<y.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let bt=0;bt<y.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let Wt=n.get(y[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,Y,dt,0,0,Y,dt,lt,i.NEAREST),l===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Oe.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let bt=0;bt<y.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let Wt=n.get(y[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ae(P){return Math.min(s.maxSamples,P.samples)}function pt(P){let y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(P){let y=o.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function Zt(P,y){let Y=P.colorSpace,dt=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Kr&&Y!==Zi&&(Fe.getTransfer(Y)===He?(dt!==ci||lt!==Bn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",Y)),y}function re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=mt,this.resetTextureUnits=V,this.getTextureUnits=z,this.setTextureUnits=K,this.setTexture2D=st,this.setTexture2DArray=At,this.setTexture3D=Ot,this.setTextureCube=wt,this.rebindTextures=ee,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=pt,this.dispose=H}function Jm(i,t){function e(n,s=Zi){let r,o=Fe.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return i.BYTE;if(n===uh)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===ph)return i.ALPHA;if(n===mh)return i.RGB;if(n===ci)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===Ro||n===Po||n===Lo||n===Io)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===xl||n===vl||n===yl||n===Ml||n===Do||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===xl)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===Cl||n===Tl||n===Al||n===wl||n===El||n===Rl||n===Pl||n===Ll||n===Il||n===Dl||n===Ul||n===Nl||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Bl||n===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Gl||n===Uo||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Rn({vertexShader:Zm,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dn(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Oh,g={},b=e.getContextAttributes(),E=null,M=null,A=[],S=[],_=new Tt,T=null,N=null,R=new Cn;R.viewport=new qe;let D=new Cn;D.viewport=new qe;let O=[R,D],I=new sl,G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=A[$];return st===void 0&&(st=new ur,A[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=A[$];return st===void 0&&(st=new ur,A[$]=st),st.getGripSpace()},this.getHand=function($){let st=A[$];return st===void 0&&(st=new ur,A[$]=st),st.getHandSpace()};function tt($){let st=S.indexOf($.inputSource);if(st===-1)return;let At=A[st];At!==void 0&&(At.update($.inputSource,$.frame,c||o),At.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",w);for(let $=0;$<A.length;$++){let st=S[$];st!==null&&(S[$]=null,A[$].disconnect(st))}G=null,H=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(E),d=null,u=null,f=null,s=null,M=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",X),s.addEventListener("inputsourceschange",w),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ot=null,wt=null;b.depth&&(wt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=b.stencil?wi:yi,Ot=b.stencil?Ds:ai);let Ht={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Wn(u.textureWidth,u.textureHeight,{format:ci,type:Bn,depthTexture:new qi(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Wn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function w($){for(let st=0;st<$.removed.length;st++){let At=$.removed[st],Ot=S.indexOf(At);Ot>=0&&(S[Ot]=null,A[Ot].disconnect(At))}for(let st=0;st<$.added.length;st++){let At=$.added[st],Ot=S.indexOf(At);if(Ot===-1){for(let Ht=0;Ht<A.length;Ht++)if(Ht>=S.length){S.push(At),Ot=Ht;break}else if(S[Ht]===null){S[Ht]=At,Ot=Ht;break}if(Ot===-1)break}let wt=A[Ot];wt&&wt.connect(At)}}function W($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let st=$.near,At=$.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(At=m.depthFar)),I.near=D.near=R.near=st,I.far=D.far=R.far=At,(G!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,H=I.far),I.layers.mask=$.layers.mask|6,R.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Ot=$.parent,wt=I.cameras;W(I,Ot);for(let Ht=0;Ht<wt.length;Ht++)W(wt[Ht],Ot);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),V($,I,Ot)};function V($,st,At){At===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=lr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function($){return g[$]};let z=null;function K($,st){if(h=st.getViewerPose(c||o),p=st,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ot=!1;At.length!==I.cameras.length&&(I.cameras.length=0,Ot=!0);for(let Jt=0;Jt<At.length;Jt++){let Q=At[Jt],xt=null;if(d!==null)xt=d.getViewport(Q);else{let ot=f.getViewSubImage(u,Q);xt=ot.viewport,Jt===0&&(t.setRenderTargetTextures(M,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(M))}let q=O[Jt];q===void 0&&(q=new Cn,q.layers.enable(Jt),q.viewport=new qe,O[Jt]=q),q.matrix.fromArray(Q.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Q.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(xt.x,xt.y,xt.width,xt.height),Jt===0&&(I.matrix.copy(q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ot===!0&&I.cameras.push(q)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Jt=f.getDepthInformation(At[0]);Jt&&Jt.isValid&&Jt.texture&&m.init(Jt,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Jt=0;Jt<At.length;Jt++){let Q=At[Jt].camera;if(Q){let xt=g[Q];xt||(xt=new oo,g[Q]=xt);let q=f.getCameraImage(Q);xt.sourceTexture=q}}}}for(let At=0;At<A.length;At++){let Ot=S[At],wt=A[At];Ot!==null&&wt!==void 0&&wt.update(Ot,st,c||o)}z&&z($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),p=null}let mt=new Q0;mt.setAnimationLoop(K),this.setAnimationLoop=function($){z=$},this.dispose=function(){}}},Km=new Ge,cf=new Me;cf.set(-1,0,0,0,1,0,0,0,1);function Qm(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ch(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),E=b.envMap,M=b.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Km.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jm(i,t,e,n){let s={},r={};function o(b,E){let M=E.program;n.uniformBlockBinding(b,M,s[b.id])}function a(b,E){let M=s[b.id];M===void 0&&(p(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(b,A);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let E=i.createBuffer(),M=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],M=b.uniforms,A=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,_=M.length;S<_;S++){let T=M[S];if(Array.isArray(T))for(let N=0,R=T.length;N<R;N++)h(T[N],S,N,A);else h(T,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,E,M,A){if(u(b,E,M,A)===!0){let S=b.__offset,_=b.value;if(Array.isArray(_)){let T=0;for(let N=0;N<_.length;N++){let R=_[N],D=v(R,!0);f(R,b.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function f(b,E,M){typeof b=="number"||typeof b=="boolean"?E[M]=b:b.isMatrix3?(E[M]=b.elements[0],E[M+1]=b.elements[1],E[M+2]=b.elements[2],E[M+3]=0,E[M+4]=b.elements[3],E[M+5]=b.elements[4],E[M+6]=b.elements[5],E[M+7]=0,E[M+8]=b.elements[6],E[M+9]=b.elements[7],E[M+10]=b.elements[8],E[M+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-M),M):b.toArray(E,M)}function u(b,E,M,A){let S=b.value,_=E+"_"+M;if(Array.isArray(S)){A[_]===void 0&&(A[_]=[]);let T=A[_],N=!1;for(let R=0;R<S.length;R++)d(S[R],T,R)===!0&&(N=!0);return N}return d(S,A,_)}function d(b,E,M){if(E[M]===void 0)return typeof b=="number"||typeof b=="boolean"?E[M]=b:ArrayBuffer.isView(b)?E[M]=b.slice():E[M]=b.clone(),!0;{let A=E[M];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return E[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function p(b){let E=b.uniforms,M=0,A=16;for(let _=0,T=E.length;_<T;_++){let N=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,D=N.length;R<D;R++){let O=N[R],I=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(E[_])||Array.isArray(O.value),H=M;for(let X=0,w=I.length;X<w;X++){let W=I[X],V=v(W,G),z=M%A,K=z%V.boundary,mt=z+K;M+=K,mt!==0&&A-mt<V.storage&&(M+=A-mt),X===0&&(H=M),M+=V.storage}let tt=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new tt((M-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let S=M%A;return S>0&&(M+=A-S),b.__size=M,b.__cache={},this}function v(b,E){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(b){let E=b.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var t4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function e4(){return Ei===null&&(Ei=new eo(t4,16,16,ms,li),Ei.name="DFG_LUT",Ei.minFilter=En,Ei.magFilter=En,Ei.wrapS=xi,Ei.wrapT=xi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Jl=class{constructor(t={}){let{canvas:e=_0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([fl,ul,hl]),g=new Set([Bn,ai,Cr,Ds,al,ll]),b=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,_=[],T=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,I=null,G=null,H=null;this._outputColorSpace=vn;let tt=0,X=0,w=null,W=-1,V=null,z=new qe,K=new qe,mt=null,$=new _e(0),st=0,At=e.width,Ot=e.height,wt=1,Ht=null,ve=null,Jt=new qe(0,0,At,Ot),Q=new qe(0,0,At,Ot),xt=!1,q=new as,ot=new Ua,ct=!1,Et=!1,yt=new Ge,se=new F,Ut=new qe,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function fe(){return w===null?wt:1}let B=n;function Oe(C,k){return e.getContext(C,k)}let _t,ae,pt,Pe,Zt,re,P,y,Y,dt,lt,Rt,Ct,it,rt,bt,Wt,U,nt,gt,Mt,St,Lt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ye,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),B===null){let k="webgl2";if(B=Oe(k,C),B===null)throw Oe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(C){throw e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ge("WebGLRenderer: "+C.message),C}function oe(){_t=new f2(B),_t.init(),Mt=new Jm(B,_t),ae=new e2(B,_t,t,Mt),pt=new qm(B,_t),ae.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),I=B.createFramebuffer(),G=B.createFramebuffer(),H=B.createFramebuffer(),Pe=new m2(B),Zt=new Im,re=new Ym(B,_t,pt,Zt,ae,Mt,Pe),P=new u2(R),y=new pp(B),St=new j3(B,y),Y=new d2(B,y,Pe,St),dt=new _2(B,Y,y,St,Pe),U=new g2(B,ae,re),rt=new n2(Zt),lt=new Lm(R,P,_t,ae,St,rt),Rt=new Qm(R,Zt),Ct=new Um,it=new km(_t),Wt=new Q3(R,P,pt,dt,p,l),bt=new Xm(R,dt,ae),Lt=new jm(B,Pe,ae,pt),nt=new t2(B,_t,Pe),gt=new p2(B,_t,Pe),Pe.programs=lt.programs,R.capabilities=ae,R.extensions=_t,R.properties=Zt,R.renderLists=Ct,R.shadowMap=bt,R.state=pt,R.info=Pe}v!==Bn&&(N=new v2(v,e.width,e.height,a,s,r));let ut=new Bh(R,B);this.xr=ut,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=_t.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=_t.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(C){C===void 0||C===wt||(wt=C,this.setSize(At,Ot,!1))},this.getSize=function(C){return C.set(At,Ot)},this.setSize=function(C,k,et=!0){if(ut.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}At=C,Ot=k,e.width=Math.floor(C*wt),e.height=Math.floor(k*wt),et===!0&&(e.style.width=C+"px",e.style.height=k+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(At*wt,Ot*wt).floor()},this.setDrawingBufferSize=function(C,k,et){At=C,Ot=k,wt=et,e.width=Math.floor(C*et),e.height=Math.floor(k*et),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(v===Bn){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(Jt)},this.setViewport=function(C,k,et,J){C.isVector4?Jt.set(C.x,C.y,C.z,C.w):Jt.set(C,k,et,J),pt.viewport(z.copy(Jt).multiplyScalar(fe()).round())},this.getScissor=function(C){return C.copy(Q)},this.setScissor=function(C,k,et,J){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,k,et,J),pt.scissor(K.copy(Q).multiplyScalar(fe()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(C){pt.setScissorTest(xt=C)},this.setOpaqueSort=function(C){Ht=C},this.setTransparentSort=function(C){ve=C},this.getClearColor=function(C){return C.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,et=!0){let J=0;if(C){let j=!1;if(w!==null){let It=w.texture.format;j=m.has(It)}if(j){let It=w.texture.type,Yt=g.has(It),Dt=Wt.getClearColor(),Pt=Wt.getClearAlpha(),ne=Dt.r,he=Dt.g,Te=Dt.b;Yt?(b[0]=ne,b[1]=he,b[2]=Te,b[3]=Pt,B.clearBufferuiv(B.COLOR,0,b)):(E[0]=ne,E[1]=he,E[2]=Te,E[3]=Pt,B.clearBufferiv(B.COLOR,0,E))}else J|=B.COLOR_BUFFER_BIT}k&&(J|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),N!==null&&N.dispose(),Wt.dispose(),Ct.dispose(),it.dispose(),re.dispose(),Zt.dispose(),P.dispose(),dt.dispose(),Y.dispose(),St.dispose(),Lt.dispose(),lt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Qi),ut.removeEventListener("sessionend",ks),kn.stop()};function ye(C){C.preventDefault(),yh("WebGLRenderer: Context Lost."),D=!0}function Qt(){yh("WebGLRenderer: Context Restored."),D=!1;let C=Pe.autoReset,k=bt.enabled,et=bt.autoUpdate,J=bt.needsUpdate,j=bt.type;oe(),Pe.autoReset=C,bt.enabled=k,bt.autoUpdate=et,bt.needsUpdate=J,bt.type=j}function Nt(C){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ft(C){let k=C.target;k.removeEventListener("dispose",Ft),Ce(k)}function Ce(C){Xe(C),Zt.remove(C)}function Xe(C){let k=Zt.get(C).programs;k!==void 0&&(k.forEach(function(et){lt.releaseProgram(et)}),(C.isShaderMaterial||C.isNodeMaterial)&&lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,et,J,j,It){k===null&&(k=ue);let Yt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Dt=Ui(C,k,et,J,j);pt.setMaterial(J,Yt);let Pt=et.index,ne=1;if(J.wireframe===!0){if(Pt=Y.getWireframeAttribute(et),Pt===void 0)return;ne=2}let he=et.drawRange,Te=et.attributes.position,$t=he.start*ne,Ae=(he.start+he.count)*ne;It!==null&&($t=Math.max($t,It.start*ne),Ae=Math.min(Ae,(It.start+It.count)*ne)),Pt!==null?($t=Math.max($t,0),Ae=Math.min(Ae,Pt.count)):Te!=null&&($t=Math.max($t,0),Ae=Math.min(Ae,Te.count));let Ze=Ae-$t;if(Ze<0||Ze===1/0)return;St.setup(j,J,Dt,et,Pt);let We,Ve=nt;if(Pt!==null&&(We=y.get(Pt),Ve=gt,Ve.setIndex(We)),j.isMesh)J.wireframe===!0?(pt.setLineWidth(J.wireframeLinewidth*fe()),Ve.setMode(B.LINES)):Ve.setMode(B.TRIANGLES);else if(j.isLine){let rn=J.linewidth;rn===void 0&&(rn=1),pt.setLineWidth(rn*fe()),j.isLineSegments?Ve.setMode(B.LINES):j.isLineLoop?Ve.setMode(B.LINE_LOOP):Ve.setMode(B.LINE_STRIP)}else j.isPoints?Ve.setMode(B.POINTS):j.isSprite&&Ve.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))Ve.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let rn=j._multiDrawStarts,Vt=j._multiDrawCounts,un=j._multiDrawCount,Be=Pt?y.get(Pt).bytesPerElement:1,pi=Zt.get(J).currentProgram.getUniforms();for(let fn=0;fn<un;fn++)pi.setValue(B,"_gl_DrawID",fn),Ve.render(rn[fn]/Be,Vt[fn])}else if(j.isInstancedMesh)Ve.renderInstances($t,Ze,j.count);else if(et.isInstancedBufferGeometry){let rn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Vt=Math.min(et.instanceCount,rn);Ve.renderInstances($t,Ze,Vt)}else Ve.render($t,Ze)};function Un(C,k,et,J){O!==null&&C.isNodeMaterial&&O.setObject(J,C),ct===!0&&rt.setState(C,et,!1),C.transparent===!0&&C.side===Mn&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,ji(C,k,J),C.side=oi,C.needsUpdate=!0,ji(C,k,J),C.side=Mn):ji(C,k,J)}this.compile=function(C,k,et=null){et===null&&(et=C),O!==null&&O.renderStart(C,k,et),S=it.get(et),S.init(k),T.push(S),et.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),C!==et&&C.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,ct=rt.init(this.clippingPlanes,Et),ct===!0&&rt.setGlobalState(this.clippingPlanes,k),O!==null&&bt.render(S.state.shadowsArray,et,k);let J=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let It=j.material;if(It)if(Array.isArray(It))for(let Yt=0;Yt<It.length;Yt++){let Dt=It[Yt];Un(Dt,et,k,j),J.add(Dt)}else Un(It,et,k,j),J.add(It)}),S=T.pop(),O!==null&&O.renderEnd(),J},this.compileAsync=function(C,k,et=null){let J=this.compile(C,k,et);return new Promise(j=>{function It(){if(J.forEach(function(Yt){let Pt=Zt.get(Yt).currentProgram;(Pt===void 0||Pt.isReady())&&J.delete(Yt)}),J.size===0){j(C);return}setTimeout(It,10)}_t.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let zn=null;function Ii(C){zn&&zn(C)}function Qi(){kn.stop()}function ks(){kn.start()}let kn=new Q0;kn.setAnimationLoop(Ii),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(C){zn=C,ut.setAnimationLoop(C),C===null?kn.stop():kn.start()},ut.addEventListener("sessionstart",Qi),ut.addEventListener("sessionend",ks),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(C,k);let et=ut.enabled===!0&&ut.isPresenting===!0,J=N!==null&&(w===null||et)&&N.begin(R,w);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,k,w),S=it.get(C,T.length),S.init(k),S.state.textureUnits=re.getTextureUnits(),T.push(S),yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ot.setFromArrayCamera(k):q.setFromProjectionMatrix(yt,Zn,k.reversedDepth),Et=this.localClippingEnabled,ct=rt.init(this.clippingPlanes,Et),A=Ct.get(C,_.length),A.init(),_.push(A),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Yt=R.xr.getDepthSensingMesh();Yt!==null&&Nn(Yt,k,-1/0,R.sortObjects)}Nn(C,k,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(Ht,ve),ee=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ee&&Wt.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),ct===!0&&rt.beginShadows();let j=S.state.shadowsArray;if(bt.render(j,C,k),ct===!0&&rt.endShadows(),(J&&N.hasRenderPass())===!1){let Yt=A.opaque,Dt=A.transmissive;if(S.setupLights(),k.isArrayCamera){let Pt=k.cameras;if(Dt.length>0)for(let ne=0,he=Pt.length;ne<he;ne++){let Te=Pt[ne];Di(Yt,Dt,C,Te)}ee&&Wt.render(C);for(let ne=0,he=Pt.length;ne<he;ne++){let Te=Pt[ne];Pr(A,C,Te,Te.viewport)}}else Dt.length>0&&Di(Yt,Dt,C,k),ee&&Wt.render(C),Pr(A,C,k)}w!==null&&X===0&&(re.updateMultisampleRenderTarget(w),re.updateRenderTargetMipmap(w)),J&&N.end(R),C.isScene===!0&&C.onAfterRender(R,C,k),St.resetDefaultState(),W=-1,V=null,T.pop(),T.length>0?(S=T[T.length-1],re.setTextureUnits(S.state.textureUnits),ct===!0&&rt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,O!==null&&O.renderEnd()};function Nn(C,k,et,J){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)et=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Yt=k.isArrayCamera?ot:q;if(!C.frustumCulled||C.intersectsFrustum(Yt)){J&&Ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(yt);let Dt=dt.update(C),Pt=C.material;Pt.visible&&A.push(C,Dt,Pt,et,Ut.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let Yt=k.isArrayCamera?ot:q;if(!C.frustumCulled||C.intersectsFrustum(Yt)){let Dt=dt.update(C),Pt=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ut.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ut.copy(Dt.boundingSphere.center)),Ut.applyMatrix4(C.matrixWorld).applyMatrix4(yt)),Array.isArray(Pt)){let ne=Dt.groups;for(let he=0,Te=ne.length;he<Te;he++){let $t=ne[he],Ae=Pt[$t.materialIndex];Ae&&Ae.visible&&A.push(C,Dt,Ae,et,Ut.z,$t,k)}}else Pt.visible&&A.push(C,Dt,Pt,et,Ut.z,null,k)}}}let It=C.children;for(let Yt=0,Dt=It.length;Yt<Dt;Yt++)Nn(It[Yt],k,et,J)}function Pr(C,k,et,J){let{opaque:j,transmissive:It,transparent:Yt}=C;S.setupLightsView(et),ct===!0&&rt.setGlobalState(R.clippingPlanes,et),J&&pt.viewport(z.copy(J)),j.length>0&&Gs(j,k,et),It.length>0&&Gs(It,k,et),Yt.length>0&&Gs(Yt,k,et),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Di(C,k,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let $t=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new Wn(1,1,{generateMipmaps:!0,type:$t?li:Bn,minFilter:Is,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Fe.workingColorSpace})}let It=S.state.transmissionRenderTarget[J.id],Yt=J.viewport||z;It.setSize(Yt.z*R.transmissionResolutionScale,Yt.w*R.transmissionResolutionScale);let Dt=R.getRenderTarget(),Pt=R.getActiveCubeFace(),ne=R.getActiveMipmapLevel();R.setRenderTarget(It),R.getClearColor($),st=R.getClearAlpha(),st<1&&R.setClearColor(16777215,.5),R.clear(),ee&&Wt.render(et);let he=R.toneMapping;R.toneMapping=Ai;let Te=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),ct===!0&&rt.setGlobalState(R.clippingPlanes,J),Gs(C,et,J),re.updateMultisampleRenderTarget(It),re.updateRenderTargetMipmap(It),_t.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Ae=0,Ze=k.length;Ae<Ze;Ae++){let We=k[Ae],{object:Ve,geometry:rn,material:Vt,group:un}=We;if(Vt.side===Mn&&Ve.layers.test(J.layers)){let Be=Vt.side;Vt.side=_n,Vt.needsUpdate=!0,ko(Ve,et,J,rn,Vt,un),Vt.side=Be,Vt.needsUpdate=!0,$t=!0}}$t===!0&&(re.updateMultisampleRenderTarget(It),re.updateRenderTargetMipmap(It))}R.setRenderTarget(Dt,Pt,ne),R.setClearColor($,st),Te!==void 0&&(J.viewport=Te),R.toneMapping=he}function Gs(C,k,et){let J=k.isScene===!0?k.overrideMaterial:null;for(let j=0,It=C.length;j<It;j++){let Yt=C[j],{object:Dt,geometry:Pt,group:ne}=Yt,he=Yt.material;he.allowOverride===!0&&J!==null&&(he=J),Dt.layers.test(et.layers)&&ko(Dt,k,et,Pt,he,ne)}}function ko(C,k,et,J,j,It){O!==null&&j.isNodeMaterial&&O.setObject(C,j),C.onBeforeRender(R,k,et,J,j,It),C.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(R,k,et,J,C,It),j.transparent===!0&&j.side===Mn&&j.forceSinglePass===!1?(j.side=_n,j.needsUpdate=!0,R.renderBufferDirect(et,k,J,j,C,It),j.side=oi,j.needsUpdate=!0,R.renderBufferDirect(et,k,J,j,C,It),j.side=Mn):R.renderBufferDirect(et,k,J,j,C,It),C.onAfterRender(R,k,et,J,j,It)}function Lr(C){let k=0;for(let et of C)et.texture!==null&&k++;return k}function ji(C,k,et){k.isScene!==!0&&(k=ue);let J=Zt.get(C),j=S.state.lights,It=S.state.shadowsArray,Yt=j.state.version,Dt=lt.getParameters(C,j.state,It,k,et,S.state.lightProbeGridArray),Pt=lt.getProgramCacheKey(Dt),ne=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let he=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=P.get(C.envMap||J.environment,he),J.envMapRotation=J.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,ne===void 0&&(C.addEventListener("dispose",Ft),ne=new Map,J.programs=ne,J.programVariants=new Map);let Te=ne.get(Pt);if(Te!==void 0){if(J.currentProgram===Te&&J.lightsStateVersion===Yt)return di(C,Dt),Te}else Dt.uniforms=lt.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,et,Dt),C.onBeforeCompile(Dt,R),Te=lt.acquireProgram(Dt,Pt),ne.set(Pt,Te),J.uniforms=Dt.uniforms;let $t=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($t.clippingPlanes=rt.uniform),di(C,Dt),J.needsLights=Ir(C),J.lightsStateVersion=Yt,J.needsLights&&($t.ambientLightColor.value=j.state.ambient,$t.sunLights.value=j.state.sun,$t.sunLightShadows.value=j.state.sunShadow,$t.directionalLights.value=j.state.directional,$t.directionalLightShadows.value=j.state.directionalShadow,$t.spotLights.value=j.state.spot,$t.spotLightShadows.value=j.state.spotShadow,$t.rectAreaLights.value=j.state.rectArea,$t.ltc_1.value=j.state.rectAreaLTC1,$t.ltc_2.value=j.state.rectAreaLTC2,$t.pointLights.value=j.state.point,$t.pointLightShadows.value=j.state.pointShadow,$t.hemisphereLights.value=j.state.hemi,$t.sunShadowMatrix.value=j.state.sunShadowMatrix,$t.sunShadowCascade.value=j.state.sunShadowCascade,$t.directionalShadowMatrix.value=j.state.directionalShadowMatrix,$t.spotLightMatrix.value=j.state.spotLightMatrix,$t.spotLightMap.value=j.state.spotLightMap,$t.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Lr(S.state.lightProbeGridArray),J.currentProgram=Te,J.uniformsList=null,Te}function ec(C,k,et,J,j){let It=Zt.get(C),Yt=It.currentProgram.id+","+J+","+j,Dt=It.programVariants.get(Yt);return Dt===void 0?(Dt=ji(C,k,et),It.programVariants.set(Yt,Dt)):(It.currentProgram=Dt,It.uniformsList=null,It.outputColorSpace=J,It.toneMapping=j),Dt}function nc(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=Tr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function di(C,k){let et=Zt.get(C);et.outputColorSpace=k.outputColorSpace,et.batching=k.batching,et.batchingColor=k.batchingColor,et.instancing=k.instancing,et.instancingColor=k.instancingColor,et.instancingMorph=k.instancingMorph,et.skinning=k.skinning,et.morphTargets=k.morphTargets,et.morphNormals=k.morphNormals,et.morphColors=k.morphColors,et.morphTargetsCount=k.morphTargetsCount,et.numClippingPlanes=k.numClippingPlanes,et.numIntersection=k.numClipIntersection,et.vertexAlphas=k.vertexAlphas,et.vertexTangents=k.vertexTangents,et.toneMapping=k.toneMapping}function Ui(C,k,et,J,j){k.isScene!==!0&&(k=ue),re.resetTextureUnits();let It=k.fog,Yt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,Dt=w===null?R.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Fe.workingColorSpace,Pt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,ne=P.get(J.envMap||Yt,Pt),he=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Te=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),$t=!!et.morphAttributes.position,Ae=!!et.morphAttributes.normal,Ze=!!et.morphAttributes.color,We=Ai;J.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(We=R.toneMapping);let Ve=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,rn=Ve!==void 0?Ve.length:0,Vt=Zt.get(J),un=S.state.lights;if(ct===!0&&(Et===!0||C!==V)){let Ye=C===V&&J.id===W;rt.setState(J,C,Ye)}let Be=!1,pi=!1;J.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==un.state.version||j.isBatchedMesh&&Vt.batching===!1||!j.isBatchedMesh&&Vt.batching===!0||j.isBatchedMesh&&Vt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Vt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Vt.instancing===!1||!j.isInstancedMesh&&Vt.instancing===!0||j.isSkinnedMesh&&Vt.skinning===!1||!j.isSkinnedMesh&&Vt.skinning===!0||j.isInstancedMesh&&Vt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Vt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Vt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Vt.instancingMorph===!1&&j.morphTexture!==null||Vt.envMap!==ne||J.fog===!0&&Vt.fog!==It||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==rt.numPlanes||Vt.numIntersection!==rt.numIntersection)||Vt.vertexAlphas!==he||Vt.vertexTangents!==Te||Vt.morphTargets!==$t||Vt.morphNormals!==Ae||Vt.morphColors!==Ze||Vt.morphTargetsCount!==rn||Vt.numLightProbeGrids!==Lr(S.state.lightProbeGridArray)?Be=!0:(Vt.outputColorSpace!==Dt||Vt.toneMapping!==We)&&(pi=!0):(Be=!0,Vt.__version=J.version);let fn=Vt.currentProgram;(Be===!0||pi===!0)&&(fn=pi===!0?ec(J,k,j,Dt,We):ji(J,k,j),O&&J.isNodeMaterial&&O.onUpdateProgram(J,fn,Vt));let _s=!1,On=!1,Ni=!1,Ue=fn.getUniforms(),on=Vt.uniforms;if(pt.useProgram(fn.program)&&(_s=!0,On=!0,Ni=!0),J.id!==W&&(W=J.id,On=!0),_s||V!==C){pt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ue.setValue(B,"projectionMatrix",C.projectionMatrix),Ue.setValue(B,"viewMatrix",C.matrixWorldInverse);let x=Ue.map.cameraPosition;x!==void 0&&x.setValue(B,se.setFromMatrixPosition(C.matrixWorld)),ae.logarithmicDepthBuffer&&Ue.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ue.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,On=!0,Ni=!0)}if(Vt.needsLights&&(un.state.sunShadowMap.length>0&&Ue.setValue(B,"sunShadowMap",un.state.sunShadowMap,re),un.state.directionalShadowMap.length>0&&Ue.setValue(B,"directionalShadowMap",un.state.directionalShadowMap,re),un.state.spotShadowMap.length>0&&Ue.setValue(B,"spotShadowMap",un.state.spotShadowMap,re),un.state.pointShadowMap.length>0&&Ue.setValue(B,"pointShadowMap",un.state.pointShadowMap,re)),j.isSkinnedMesh){Ue.setOptional(B,j,"bindMatrix"),Ue.setOptional(B,j,"bindMatrixInverse");let Ye=j.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Ue.setValue(B,"boneTexture",Ye.boneTexture,re))}j.isBatchedMesh&&(Ue.setOptional(B,j,"batchingTexture"),Ue.setValue(B,"batchingTexture",j._matricesTexture,re),Ue.setOptional(B,j,"batchingIdTexture"),Ue.setValue(B,"batchingIdTexture",j._indirectTexture,re),Ue.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&Ue.setValue(B,"batchingColorTexture",j._colorsTexture,re));let Yn=et.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&U.update(j,et,fn),(On||Vt.receiveShadow!==j.receiveShadow)&&(Vt.receiveShadow=j.receiveShadow,Ue.setValue(B,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(on.envMapIntensity.value=k.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=e4()),On){if(Ue.setValue(B,"toneMappingExposure",R.toneMappingExposure),Vt.needsLights&&Fn(on,Ni),It&&J.fog===!0&&Rt.refreshFogUniforms(on,It),Rt.refreshMaterialUniforms(on,J,wt,Ot,S.state.transmissionRenderTarget[C.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ye=M,x=0;for(let L of S.state.lightProbeGridArray)L.texture!==null&&(Ye.textures[x]=L.texture,Ye.min[x]=L.boundingBox.min,Ye.max[x]=L.boundingBox.max,Ye.resolution[x]=L.resolution,Ye.intensity[x]=L.intensity,x++);for(let L in Ye)Ye[L].length=x;on.probesSH.value=Ye.textures,on.probesMin.value=Ye.min,on.probesMax.value=Ye.max,on.probesResolution.value=Ye.resolution,on.probesIntensity.value=Ye.intensity}Tr.upload(B,nc(Vt),on,re)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Tr.upload(B,nc(Vt),on,re),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ue.setValue(B,"center",j.center),Ue.setValue(B,"modelViewMatrix",j.modelViewMatrix),Ue.setValue(B,"normalMatrix",j.normalMatrix),Ue.setValue(B,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Ye=J.uniformsGroups;for(let x=0,L=Ye.length;x<L;x++){let Z=Ye[x];Lt.update(Z,fn),Lt.bind(Z,fn)}}return fn}function Fn(C,k){C.ambientLightColor.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function Ir(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,k,et){let J=Zt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Zt.get(C.texture).__webglTexture=k,Zt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let et=Zt.get(C);et.__webglFramebuffer=k,et.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,et=0){w=C,tt=k,X=et;let J=null,j=!1,It=!1;if(C){let Dt=Zt.get(C);if(Dt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(B.FRAMEBUFFER,Dt.__webglFramebuffer),z.copy(C.viewport),K.copy(C.scissor),mt=C.scissorTest,pt.viewport(z),pt.scissor(K),pt.setScissorTest(mt),W=-1;return}else if(Dt.__webglFramebuffer===void 0)re.setupRenderTarget(C);else if(Dt.__hasExternalTextures)re.rebindTextures(C,Zt.get(C.texture).__webglTexture,Zt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let he=C.depthTexture;if(Dt.__boundDepthTexture!==he){if(he!==null&&Zt.has(he)&&(C.width!==he.image.width||C.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(C)}}let Pt=C.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(It=!0);let ne=Zt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[k])?J=ne[k][et]:J=ne[k],j=!0):C.samples>0&&re.useMultisampledRTT(C)===!1?J=Zt.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?J=ne[et]:J=ne,z.copy(C.viewport),K.copy(C.scissor),mt=C.scissorTest}else z.copy(Jt).multiplyScalar(wt).round(),K.copy(Q).multiplyScalar(wt).round(),mt=xt;if(et!==0&&(J=I),pt.bindFramebuffer(B.FRAMEBUFFER,J)&&pt.drawBuffers(C,J),pt.viewport(z),pt.scissor(K),pt.setScissorTest(mt),j){let Dt=Zt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Dt.__webglTexture,et)}else if(It){let Dt=k;for(let Pt=0;Pt<C.textures.length;Pt++){let ne=Zt.get(C.textures[Pt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pt,ne.__webglTexture,et,Dt)}}else if(C!==null&&et!==0){let Dt=Zt.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dt.__webglTexture,et)}W=-1};function Dr(C){let k=Zt.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=ae.textureFormatReadable(C.format),k.__typeReadable=ae.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,et,J,j,It,Yt,Dt=0){if(!(C&&C.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Yt!==void 0&&(Pt=Pt[Yt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let ne=pt.getBoundFramebuffer(B.READ_FRAMEBUFFER);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);try{let he=C.textures[Dt],Te=he.format,$t=he.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Dt);let Ae=Dr(he);if(Ae.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-J&&et>=0&&et<=C.height-j&&B.readPixels(k,et,J,j,Mt.convert(Te),Mt.convert($t),It)}finally{pt.bindFramebuffer(B.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(C,k,et,J,j,It,Yt,Dt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Yt!==void 0&&(Pt=Pt[Yt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(k>=0&&k<=C.width-J&&et>=0&&et<=C.height-j){let ne=pt.getBoundFramebuffer(B.READ_FRAMEBUFFER);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);let he=C.textures[Dt],Te=he.format,$t=he.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Dt);let Ae=Dr(he);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.bufferData(B.PIXEL_PACK_BUFFER,It.byteLength,B.STREAM_READ),B.readPixels(k,et,J,j,Mt.convert(Te),Mt.convert($t),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(B.READ_FRAMEBUFFER,ne);let We=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await v0(B,We,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,It),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ze),B.deleteSync(We),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,et=0){let J=Math.pow(2,-et),j=Math.floor(C.image.width*J),It=Math.floor(C.image.height*J),Yt=k!==null?k.x:0,Dt=k!==null?k.y:0;re.setTexture2D(C,0),pt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,et,0,0,Yt,Dt,j,It),pt.unbindTexture()},this.copyTextureToTexture=function(C,k,et=null,J=null,j=0,It=0){let Yt,Dt,Pt,ne,he,Te,$t,Ae,Ze,We=C.isCompressedTexture?C.mipmaps[It]:C.image;if(et!==null)Yt=et.max.x-et.min.x,Dt=et.max.y-et.min.y,Pt=et.isBox3?et.max.z-et.min.z:1,ne=et.min.x,he=et.min.y,Te=et.isBox3?et.min.z:0;else{let Ue=Math.pow(2,-j);Yt=Math.floor(C.width*Ue),Dt=Math.floor(C.height*Ue),C.isDataArrayTexture?Pt=We.depth:C.isData3DTexture?Pt=Math.floor(We.depth*Ue):Pt=1,ne=0,he=0,Te=0}J!==null?($t=J.x,Ae=J.y,Ze=J.z):($t=0,Ae=0,Ze=0);let Ve=Mt.convert(k.format),rn=Mt.convert(k.type),Vt;k.isData3DTexture?(re.setTexture3D(k,0),Vt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(re.setTexture2DArray(k,0),Vt=B.TEXTURE_2D_ARRAY):(re.setTexture2D(k,0),Vt=B.TEXTURE_2D),pt.activeTexture(B.TEXTURE0),pt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),pt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),pt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let un=pt.getParameter(B.UNPACK_ROW_LENGTH),Be=pt.getParameter(B.UNPACK_IMAGE_HEIGHT),pi=pt.getParameter(B.UNPACK_SKIP_PIXELS),fn=pt.getParameter(B.UNPACK_SKIP_ROWS),_s=pt.getParameter(B.UNPACK_SKIP_IMAGES);pt.pixelStorei(B.UNPACK_ROW_LENGTH,We.width),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,We.height),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,ne),pt.pixelStorei(B.UNPACK_SKIP_ROWS,he),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,Te);let On=C.isDataArrayTexture||C.isData3DTexture,Ni=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Ue=Zt.get(C),on=Zt.get(k),Yn=Zt.get(Ue.__renderTarget),Ye=Zt.get(on.__renderTarget);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Yn.__webglFramebuffer),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let x=0;x<Pt;x++)On&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(C).__webglTexture,j,Te+x),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.get(k).__webglTexture,It,Ze+x)),B.blitFramebuffer(ne,he,ne+Yt,he+Dt,$t,Ae,$t+Yt,Ae+Dt,B.DEPTH_BUFFER_BIT,B.NEAREST);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Zt.has(C)){let Ue=Zt.get(C),on=Zt.get(k);pt.bindFramebuffer(B.READ_FRAMEBUFFER,G),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Yn=0;Yn<Pt;Yn++)On?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.__webglTexture,j,Te+Yn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ue.__webglTexture,j),Ni?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,on.__webglTexture,It,Ze+Yn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,on.__webglTexture,It),j!==0?B.blitFramebuffer(ne,he,ne+Yt,he+Dt,$t,Ae,$t+Yt,Ae+Dt,B.COLOR_BUFFER_BIT,B.NEAREST):Ni?B.copyTexSubImage3D(Vt,It,$t,Ae,Ze+Yn,ne,he,Yt,Dt):B.copyTexSubImage2D(Vt,It,$t,Ae,ne,he,Yt,Dt);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ni?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Vt,It,$t,Ae,Ze,Yt,Dt,Pt,Ve,rn,We.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Vt,It,$t,Ae,Ze,We.width,We.height,Pt,Ve,We.data):B.texSubImage3D(Vt,It,$t,Ae,Ze,Yt,Dt,Pt,Ve,rn,We):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,It,$t,Ae,Yt,Dt,Ve,rn,We.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,It,$t,Ae,We.width,We.height,Ve,We.data):B.texSubImage2D(B.TEXTURE_2D,It,$t,Ae,Yt,Dt,Ve,rn,We);pt.pixelStorei(B.UNPACK_ROW_LENGTH,un),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Be),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,pi),pt.pixelStorei(B.UNPACK_SKIP_ROWS,fn),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,_s),It===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Vt),pt.unbindTexture()},this.initRenderTarget=function(C){Zt.get(C).__webglFramebuffer===void 0&&re.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?re.setTextureCube(C,0):C.isData3DTexture?re.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?re.setTexture2DArray(C,0):re.setTexture2D(C,0),pt.unbindTexture()},this.resetState=function(){tt=0,X=0,w=null,pt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};function uf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new je;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=hf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let p=hf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function hf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new yn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+f,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var n4=new Float64Array(1),f6=new Int32Array(n4.buffer);function ff(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let A=0;A<r;A++)o[3*A+0]=s.getX(A),o[3*A+1]=s.getY(A),o[3*A+2]=s.getZ(A)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let A=0;A<c;A++){let S=9*A,_=o[S+0],T=o[S+1],N=o[S+2],R=o[S+3],D=o[S+4],O=o[S+5],I=o[S+6],G=o[S+7],H=o[S+8],tt=I-R,X=G-D,w=H-O,W=_-R,V=T-D,z=N-O,K=X*z-w*V,mt=w*W-tt*z,$=tt*V-X*W,st=1/(Math.sqrt(K*K+mt*mt+$*$)||1);h[3*A+0]=K*st,h[3*A+1]=mt*st,h[3*A+2]=$*st}let f=new Int32Array(r),u=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let p=d-1,v=new Int32Array(d),m=0;for(let A=0;A<r;A++){let S=3*A,_=Math.trunc(o[S+0]*l),T=Math.trunc(o[S+1]*l),N=Math.trunc(o[S+2]*l),R=(Math.imul(_,73856093)^Math.imul(T,19349663)^Math.imul(N,83492791))&p;for(;;){let D=v[R];if(D===0){let I=3*m;u[I+0]=_,u[I+1]=T,u[I+2]=N,v[R]=m+1,f[A]=m++;break}let O=3*(D-1);if(u[O+0]===_&&u[O+1]===T&&u[O+2]===N){f[A]=D-1;break}R=R+1&p}}let g=new Int32Array(m+1);for(let A=0;A<r;A++)g[f[A]+1]++;for(let A=0;A<m;A++)g[A+1]+=g[A];let b=new Int32Array(r),E=g.slice(0,m);for(let A=0;A<c;A++){let S=3*A;b[E[f[S+0]]++]=A,b[E[f[S+1]]++]=A,b[E[f[S+2]]++]=A}let M=new Float32Array(r*3);for(let A=0;A<c;A++){let S=3*A,_=h[S+0],T=h[S+1],N=h[S+2];for(let R=0;R<3;R++){let D=S+R,O=f[D],I=0,G=0,H=0;for(let X=g[O],w=g[O+1];X<w;X++){let W=3*b[X],V=h[W+0],z=h[W+1],K=h[W+2];_*V+T*z+N*K>a&&(I+=V,G+=z,H+=K)}let tt=1/(Math.sqrt(I*I+G*G+H*H)||1);M[3*D+0]=I*tt,M[3*D+1]=G*tt,M[3*D+2]=H*tt}}return n.setAttribute("normal",new yn(M,3,!1)),n}var zo=[["C2547",550.12,343.72,2.32,4.63,0],["R2517",549.8,337.07,2.32,4.64,0],["C0191",553.89,434.87,2.32,4.63,0],["A0169",553.91,450.09,2.32,4.63,0],["A0195",553.89,443.42,2.32,4.63,0],["C0180",553.91,456.75,2.32,4.63,0],["FL2506",543.74,302.75,12.36,6.18,0],["L2503",534.57,302.57,2.32,4.63,0],["C2557",536.95,309.67,2.32,4.63,0],["C2559",540.47,309.67,2.32,4.63,0],["C2548",547.28,309.23,4.63,2.32,0],["C2540",533.1,309.61,2.78,5.1,0],["R2526",530.73,302.58,2.32,4.63,0],["U2501",535.11,329.13,23.17,30.9,0],["C2546",549.57,330.43,2.32,4.63,0],["C2549",549.52,323.7,2.32,4.63,0],["R2518",549.56,316.1,2.32,4.63,0],["C2554",537.86,348.7,2.32,4.63,0],["C2556",541.5,348.74,2.32,4.63,0],["C2545",532.03,347.46,5.1,2.78,0],["FL2509",547.58,353.7,6.18,12.36,0],["C2533",541.72,357.38,2.32,4.63,0],["C2534",534.66,357.41,2.32,4.63,0],["R2534",538.2,357.42,2.32,4.63,0],["J0130",546.92,376.92,16,9,0],["R3213",551.16,408.97,4.63,2.32,0],["R3212",551.16,405.11,4.63,2.32,0],["C7394",551.34,412.89,4.79,2.47,0],["C6249",534.17,408.2,2.32,4.63,0],["C7396",544.38,420.01,4.63,2.32,0],["C7393",551.31,416.53,4.63,2.32,0],["C7391",551.17,420.06,4.63,2.32,0],["C7390",535.18,426.06,7.72,3.86,0],["C7395",535.18,420.43,8.5,4.63,0],["C0138",548.58,435.4,4.63,2.32,0],["A0171",548.58,454.97,4.63,2.32,0],["J0131",538.42,443.73,16,9,0],["J0128",546.92,466.56,16,9,0],["C1801",532.21,510.93,2.32,4.63,0],["C2542",529.35,309.61,2.32,4.63,0],["C2532",526.91,302.37,2.32,4.63,0],["C2543",525.03,347.24,4.63,2.32,0],["R2516",524.19,354.55,3.86,7.72,0],["C2537",529.87,354.45,4.63,8.5,0],["C1838",531.13,492.48,4.63,2.32,0],["Y1800",520.57,509.38,12.36,9.27,0],["U1802",521.04,494.79,10.81,10.81,0],["C1853",531.08,496.18,4.63,2.32,0],["C1839",531.01,499.71,4.63,2.32,0],["C6766",511.87,528.5,2.32,4.63,0],["R6112",517.56,530.67,4.63,2.32,0],["R6703",517.59,526.72,4.63,2.32,0],["C6110",517.48,538.39,3.09,1.54,0],["R6110",517.48,541.9,4.63,2.32,0],["R6111",517.48,548.93,4.63,2.32,0],["C6112",517.48,534.88,4.63,2.32,0],["C6111",517.48,545.42,4.63,2.32,0],["J6101",532.24,542.59,20.08,32.44,0],["C1841",510.09,499.24,4.79,2.47,0],["C1840",510.09,495,5.1,2.78,0],["TP6106",500.79,557.77,1.8,1.8,0],["TP6103",503.42,570.03,1.8,1.8,0],["C6103",505.53,574.51,4.63,2.32,0],["C6102",505.46,578.59,4.63,2.32,0],["J0138",474.32,271.23,16,9,-90],["U6106",488.41,570.78,23.17,19.31,0],["TP6105",472.16,563.24,1.8,1.8,0],["TP6104",472.8,567.51,1.8,1.8,0],["TP5306",472.58,571.92,1.8,1.8,0],["TP6107",478.28,583.59,1.8,1.8,0],["C0192",460.58,274.85,4.63,2.32,0],["A0192",457.3,271.27,4.63,2.32,0],["C0100",453.93,274.85,4.63,2.32,0],["A0190",464.02,271.27,4.63,2.32,0],["A0181",466.42,276.46,2.32,4.63,0],["R7346",459.25,568.08,2.32,4.63,0],["TP6108",470.22,559.42,1.8,1.8,0],["C5334",458.87,574.65,1.54,3.09,0],["R3221",471.63,580.07,4.63,2.32,0],["R3220",471.63,576.2,4.63,2.32,0],["A0188",443.75,271.27,4.63,2.32,0],["C0113",448.85,273.07,2.32,4.63,0],["TP6005",434.73,429.27,1.8,1.8,0],["C6020",434.15,437.36,2.32,4.63,0],["U5303",444.53,570.74,23.17,15.45,0],["C6018",428.94,428.28,4.63,2.32,0],["C6017",428.94,431.95,4.79,2.47,0],["R3225",428.94,439.16,4.63,2.32,0],["R3224",428.94,435.62,4.63,2.32,0],["L6005",420.5,454.66,6.56,12.74,0],["L6006",411.87,454.62,6.56,12.74,0],["C6065",419.75,465.06,4.63,2.32,0],["C5388",428.64,567.07,4.63,8.5,0],["C5336",421.08,571.66,6.95,13.13,0],["C5330",427.6,576.31,2.32,4.63,0],["C6250",392.64,278.27,2.32,4.63,0],["L6004",397.47,436.97,12.36,15.45,0],["U6005",415.39,437.07,19.04,17.67,0],["C6024",398.31,450.7,13.13,6.95,0],["C6025",398.43,459.49,13.13,6.95,0],["C6026",398.24,468.25,13.13,6.95,0],["C6023",410.46,468.62,4.64,2.32,0],["C6066",411.86,464.97,4.63,2.32,0],["C4805",396.14,480.34,6.95,13.13,0],["C4804",406.09,480.24,6.95,13.13,0],["U4800",402.99,508.93,9.35,15.52,0],["L4804",401.6,494.71,15.45,9.27,0],["C5332",394.43,505.65,3.09,1.55,0],["C5331",394.43,502.7,3.09,1.55,0],["R4600",410.63,508.27,2.32,4.63,0],["C5333",406.84,523.42,8.88,5.02,0],["C6401",398.51,526.91,5.02,8.88,0],["C4803",406.88,529.81,8.88,5.02,0],["L6401",403.4,543.91,15.45,19.31,0],["L5301",407.45,572.09,15.45,12.36,0],["C5335",405.99,559.64,13.13,6.95,0],["DS6200",391.72,255.81,4.63,2.32,0],["R6204",391.63,268.52,4.63,2.32,0],["Q6200",383.32,266.81,7.61,4.52,0],["J6201",379.31,291.57,20.08,32.44,0],["C5108",384.84,314.65,8.5,4.63,0],["L2300",374.48,330.46,2.32,4.63,0],["FL2333",380.49,332.08,6.95,8.5,0],["C2523",380.16,351.95,4.63,2.32,0],["C2524",380.38,344.89,4.63,2.32,0],["R2512",380.25,348.41,4.63,2.32,0],["C2311",380.95,338.87,4.63,2.32,0],["FL2513",382.02,358.75,6.95,8.5,0],["C2511",372.48,357.05,2.32,4.63,0],["C2583",375.25,370.87,2.32,4.63,0],["C2582",380.41,365.56,4.63,2.32,0],["R2535",380.43,369.09,4.63,2.32,0],["C2522",376.31,379.6,4.63,2.32,0],["C2521",376.33,376.01,4.63,2.32,0],["C2564",376.72,385.24,4.63,2.32,0],["C2536",382.57,390.01,4.63,2.32,0],["R2528",375.2,391.47,2.32,4.64,0],["FL2510",377.1,403.35,8.5,6.95,0],["C2535",383.81,402.46,2.32,4.63,0],["C2565",376.34,397.12,4.63,2.32,0],["R2531",383.84,395.69,2.32,4.63,0],["C6021",385.42,424.98,4.63,2.32,0],["C6022",384.45,430.11,8.88,5.02,0],["TP2203",372.8,423.22,1.8,1.8,0],["TP2201",378.18,423.64,1.8,1.8,0],["C3866",382.26,453.49,2.47,4.79,0],["C5106",387.25,451.07,4.63,8.5,0],["R3133",384.37,472.17,4.63,2.32,0],["C5105",387.14,463.28,4.63,8.5,0],["R4706",384.33,475.78,4.63,2.32,0],["R3301",384.45,483.38,4.63,2.32,0],["R3302",384.53,487.95,4.63,2.32,0],["R3303",384.53,491.62,4.63,2.32,0],["C3988",384.06,479.43,4.79,2.47,0],["R3304",384.53,495.28,4.63,2.32,0],["C5100",384.53,498.95,4.79,2.47,0],["C3981",384.53,502.81,4.79,2.47,0],["RT4204",386.74,507.12,4.63,2.32,0],["TP6004",388.77,514.55,1.8,1.8,0],["TP3104",372.92,533.92,1.8,1.8,0],["TP3102",381.54,533.63,1.8,1.8,0],["TP3101",382.84,529.42,1.8,1.8,0],["C6406",384.63,544.85,13.13,6.95,0],["C6408",390.04,531.89,6.95,13.13,0],["C6438",372.23,544.39,6.18,12.36,0],["TP3103",377.22,533.91,1.8,1.8,0],["TP2402",378.63,537.92,1.8,1.8,0],["R6414",381.54,569.59,4.63,2.32,0],["L6403",387.25,557.94,12.36,15.45,0],["C6416",389.81,575.7,13.13,6.95,0],["RT4205",372.13,271.91,4.63,2.32,0],["R3215",364.65,286.24,4.63,2.32,0],["R3214",364.65,289.75,4.63,2.32,0],["R3226",364.65,282.72,4.63,2.32,0],["R3227",364.65,279.21,4.63,2.32,0],["R6210",364.65,293.27,4.63,2.32,0],["R6209",366.04,308.12,2.32,4.63,0],["C6243",374.05,314.7,7.72,3.86,0],["C2712",351.99,334.86,1.54,3.09,0],["C2356",369.38,327.25,4.63,2.32,0],["C2300",360.39,334.59,4.63,2.32,0],["C6251",365.98,315.09,2.32,4.64,0],["R2300",362.08,327.31,4.63,2.32,0],["R2333",360.51,330.99,4.63,2.32,0],["U2300",367.6,336.32,5.41,8.5,0],["R2511",365.33,347.53,7.72,3.86,0],["C2500",365.42,353.28,8.5,4.63,0],["RT2402",358.28,348.98,2.32,4.63,0],["L2303",360.58,340.61,4.63,2.32,0],["C2517",358.6,358.6,4.63,2.32,0],["C2518",366.87,358.87,5.1,2.78,0],["U2500",360.94,377.2,23.17,30.89,0],["C2574",355.98,395.28,4.63,2.32,0],["L2507",357.33,402.96,2.32,4.63,0],["C2576",369.51,396.98,2.32,4.63,0],["C2515",365.08,396.7,2.32,4.63,0],["C2513",361.16,396.68,2.78,5.1,0],["C3995",354.44,430.66,8.88,5.02,0],["R3124",358.41,533.22,4.63,2.32,0],["TP3109",364.04,533.71,1.8,1.8,0],["TP3108",368.5,533.77,1.8,1.8,0],["C3853",353.13,534.57,2.47,4.79,0],["C6459",364.22,544.35,6.18,12.36,0],["U6401",368.63,561.33,15.99,15.99,0],["C6418",373.1,575.75,13.13,6.95,0],["C6423",356.37,574.37,13.13,6.95,0],["C6030",334.63,312.71,4.63,2.32,0],["R6025",339.82,310.88,2.32,4.63,0],["J6202",353.83,307.79,16,9,0],["C2714",337.55,332.88,3.09,1.55,0],["C2713",339.79,335.97,3.09,1.54,0],["C2717",349.97,330.96,3.09,1.55,0],["C2704",341.79,329.71,2.32,4.63,0],["R2704",345.33,329.03,2.32,4.63,0],["R6069",334.6,316.31,4.63,2.32,0],["C2705",350.74,327.49,5.1,2.78,0],["C2703",347.28,335.75,5.1,2.78,0],["C2715",333.53,340.32,3.09,1.54,0],["R2520",342.14,347.23,4.63,2.32,0],["R2519",341.94,352.67,4.63,2.32,0],["R2525",340.76,340.65,2.32,4.63,0],["R2523",345.88,341.72,4.63,2.32,0],["R2524",351.16,340.94,2.32,4.63,0],["R2521",349.91,349.7,2.32,4.63,0],["L2504",341.96,375.53,4.64,2.32,0],["L2505",341.89,369.98,4.63,2.32,0],["L2501",341.59,364.52,4.63,2.32,0],["R2522",340.37,359.4,2.32,4.63,0],["R2502",345.47,357.85,4.63,2.32,0],["L2500",342.38,381,4.63,2.32,0],["L2508",346.71,393.93,2.32,4.63,0],["C2419",341.21,385.6,4.63,2.32,0],["C2596",346.72,387.06,2.32,4.63,0],["L2506",340.04,393.12,2.32,4.64,0],["C2726",332.34,397.4,3.09,1.55,0],["C2725",332.44,400.11,3.09,1.55,0],["C2579",333.4,404.86,2.32,4.63,0],["C2578",337.32,404.7,2.32,4.63,0],["C2519",338.36,398.72,4.63,2.32,0],["S2505",348.79,403.21,7.72,7.72,0],["C4808",339.39,430.15,8.11,5.02,0],["R3129",331.69,430.22,2.32,4.63,0],["C3705",347.05,430.93,2.47,4.79,0],["C6430",346.12,541.92,13.13,6.95,0],["C5523",334.22,543.53,4.63,2.32,0],["C3706",347.06,534.22,2.47,4.79,0],["C3710",337.14,534.4,2.78,5.1,0],["C3712",333.06,534.4,2.78,5.1,0],["TP6001",331.3,539.66,1.8,1.8,0],["L6404",351.55,567.26,7.72,3.86,0],["C5505",332.76,553.86,6.95,13.13,0],["L6402",348.79,555.27,19.31,15.45,0],["C2200",311.88,314.46,2.32,4.63,0],["C6031",327.77,312.72,4.63,2.32,0],["L6007",320.96,312.71,4.64,2.32,0],["C2731",324.74,335.81,5.1,2.78,0],["C2727",331.67,333.09,5.1,2.78,0],["C2721",325.82,331.41,1.54,3.09,0],["C2718",320.15,331.39,1.55,3.09,0],["C2724",322.88,331.39,1.55,3.09,0],["R2413",314.84,330.05,3.09,1.55,0],["C6032",327.73,316.32,4.63,2.32,0],["R6024",320.98,316.32,4.63,2.32,0],["C2710",333.58,328.07,8.5,4.63,0],["C2711",315.85,340,3.09,1.54,0],["C2719",319.89,338.89,1.54,3.09,0],["C2619",311.99,339.6,1.55,3.09,0],["R2711",332.15,336.87,4.63,2.32,0],["C2729",316.55,335.3,2.78,5.1,0],["C2707",324.69,339.81,5.1,2.78,0],["C2709",313.4,405.15,3.09,1.55,0],["C2723",323.42,404.52,1.55,3.09,0],["C2720",323.49,397.82,3.09,1.55,0],["C2730",328.54,405.82,3.09,1.55,0],["C2722",323.49,400.59,3.09,1.55,0],["C2403",315.41,399.37,2.32,4.63,0],["R2406",319.07,399.32,2.32,4.64,0],["C2716",327.74,399.26,2.78,5.1,0],["C3868",323.69,430.11,2.47,4.79,0],["C3709",317.39,429.99,2.47,4.79,0],["U3100",325.66,482.51,108.13,95.77,0],["TP4204",323.98,534.01,1.8,1.8,0],["R3130",328.28,534.26,2.32,4.63,0],["C3708",320.09,534.18,2.47,4.79,0],["TP6006",318.22,543.4,1.8,1.8,0],["TP6003",328.66,543,1.8,1.8,0],["TP6002",324.17,541.27,1.8,1.8,0],["C5506",315.27,555.53,6.95,13.13,0],["C5507",324.05,553.8,6.95,13.13,0],["C2202",301.02,314.3,2.32,4.64,0],["C2203",304.67,314.3,2.32,4.64,0],["C2213",295.78,312.6,4.63,2.32,0],["R2202",308.29,314.3,2.32,4.64,0],["C2615",292.54,331.88,1.54,3.09,0],["R2601",299.69,332.08,1.55,3.09,0],["R2414",310.91,331.2,1.55,3.09,0],["R2401",308.06,331.22,1.55,3.09,0],["C2205",295.74,316.17,4.63,2.32,0],["C2622",295.93,331.29,2.78,5.1,0],["C2621",304.14,331.05,2.78,5.1,0],["R2621",301.66,337.55,1.54,3.09,0],["R2612",298.9,337.55,1.54,3.09,0],["C2706",295.4,338.3,2.78,5.1,0],["C2708",305.72,338.35,2.78,5.1,0],["U2400",311.13,368.94,52.91,52.91,0],["C2618",297.44,398.93,1.54,3.09,0],["R2419",294.35,398.93,1.55,3.09,0],["C2728",307.37,405.15,4.63,2.32,0],["TP2406",298.63,404.31,1.8,1.8,0],["TP2405",304.26,398.76,1.8,1.8,0],["TP2404",308.47,398.12,1.8,1.8,0],["TP2403",293.21,404.71,1.8,1.8,0],["C3704",302.96,429.83,2.47,4.79,0],["C3711",309.42,429.83,2.78,5.1,0],["TP3106",297.17,533.86,1.8,1.8,0],["C4807",312.74,535.23,8.11,5.02,0],["C5522",303.08,543.51,2.32,4.63,0],["C5521",299.52,543.53,2.32,4.63,0],["R3128",292.78,534.52,2.32,4.63,0],["C3854",301.3,536.44,2.47,4.79,0],["C3703",305.27,534.77,2.47,4.79,0],["C5503",310.16,543.81,8.88,5.02,0],["TP3111",297.26,538.09,1.8,1.8,0],["R5504",303.55,575.88,2.32,4.63,0],["R5503",307.09,575.9,2.32,4.63,0],["C2218",290.54,314.31,2.32,4.63,0],["C2217",283.31,314.35,2.32,4.63,0],["C2216",279.39,314.35,2.32,4.63,0],["C2215",275.74,314.26,2.32,4.63,0],["C2211",272.2,314.32,2.32,4.64,0],["R2206",287,314.31,2.32,4.63,0],["C2616",282.98,333.73,3.09,1.55,0],["C2600",278.79,330.65,8.5,4.6,-45],["C2614",288.22,329.85,4.63,8.5,0],["C2702",291.38,338.62,2.78,5.1,0],["C2701",287.34,338.65,2.78,5.1,0],["C2625",276.7,344.04,5.1,2.78,0],["C2610",275.87,348.04,5.1,2.78,0],["C2609",283.34,338.4,2.78,5.1,0],["C2612",277.91,353.03,8.5,4.63,0],["C2623",282,361.47,2.78,5.1,0],["C2608",282,368.42,2.32,4.63,0],["C3601",280.5,375.1,4.63,2.32,0],["C2604",277.75,361.47,2.78,5.1,0],["C2607",277.75,368.42,2.78,5.1,0],["C2405",280.5,385.64,4.63,2.32,0],["C2406",280.5,382.13,4.63,2.32,0],["C3602",280.5,378.61,4.63,2.32,0],["R2410",280.5,392.67,4.63,2.32,0],["R2411",280.5,389.16,4.63,2.32,0],["TP4209",273.18,380.96,1.8,1.8,0],["R2408",287.02,400.86,3.09,1.55,0],["R2416",291.27,398.93,1.55,3.09,0],["R2415",287.02,397.77,3.09,1.55,0],["R2407",287.84,404.58,4.63,2.32,0],["TP2400",281.45,399.16,1.8,1.8,0],["R3123",289.55,431.59,4.63,2.32,0],["TP3105",287.82,423.06,1.8,1.8,0],["TP1611",271.67,428.57,1.8,1.8,0],["C3101",287.55,533.29,4.63,2.32,0],["C5610",284.52,538.91,4.63,2.32,0],["C5518",288.66,543.87,8.88,5.02,0],["C5605",278.31,534.08,8.5,4.63,0],["C5603",275.49,540.85,8.5,4.63,0],["U5503",297.29,558.47,25.73,21.5,0],["C5514",279.16,560.57,6.95,13.13,0],["C5509",276.23,571.16,4.63,2.32,0],["C5504",293.37,575.73,13.13,6.95,0],["RT5501",277.93,576.6,2.32,4.63,0],["C5511",282.51,575.09,4.25,8.11,0],["R2620",268.92,349.36,4.64,2.32,0],["C2601",274.95,338.99,8.5,4.63,0],["C2613",270.71,354.58,2.78,5.1,0],["C2620",270.53,373.98,5.1,2.78,0],["R2602",264.23,362.63,3.09,1.55,0],["R2428",264.23,366.11,3.09,1.55,0],["R2427",264.23,369.2,3.09,1.55,0],["R2409",264.23,375.38,3.09,1.55,0],["R2418",264.23,372.29,3.09,1.55,0],["R2613",264.23,359.54,3.09,1.55,0],["C2605",271.16,365.66,4.63,2.32,0],["C2624",266.52,354.64,2.47,4.79,0],["C2611",270.07,359.81,5.1,2.78,0],["C2606",271.15,369.46,5.1,2.78,0],["R2417",264.23,378.46,3.09,1.55,0],["TP2401",265.2,382.07,1.8,1.8,0],["R1609",262.16,412.94,4.63,2.32,0],["R1608",262.1,416.59,4.63,2.32,0],["R1612",262.03,432.39,4.63,2.32,0],["C1763",269.04,420.36,4.79,2.47,0],["C1754",262.19,420.33,4.79,2.47,0],["TP1615",266.38,428.9,1.8,1.8,0],["TP1614",261.31,424.19,1.8,1.8,0],["TP1610",265.91,424.55,1.8,1.8,0],["C1601",261.88,452.09,4.63,2.32,0],["C1766",262.1,447.88,4.79,2.47,0],["C1764",262.1,443.8,4.79,2.47,0],["C1762",262.08,436.39,4.79,2.47,0],["C1760",262.08,440.07,4.79,2.47,0],["C3605",262.04,473.59,4.63,2.32,0],["C3604",261.91,469.83,4.63,2.32,0],["C3603",261.86,466.27,4.63,2.32,0],["C1604",261.88,459.11,4.63,2.32,0],["C1603",261.88,462.63,4.63,2.32,0],["C1602",261.88,455.6,4.63,2.32,0],["R3134",269.02,465.14,2.32,4.63,0],["C3606",262.07,477.11,4.63,2.32,0],["R3126",268.68,479.26,2.32,4.63,0],["R1615",262.1,481.12,4.63,2.32,0],["C1774",261.76,485.85,4.79,2.47,0],["C1750",255,485.85,4.79,2.47,0],["TP5601",268.6,486.99,1.8,1.8,0],["C5601",267.76,508.68,2.47,4.79,0],["TP7307",268.6,500.79,6,6,0],["TP3303",268.53,495.99,1.8,1.8,0],["C5606",267.76,515.48,2.32,4.63,0],["C5609",267.74,529.77,2.47,4.79,0],["C5608",267.76,522.22,2.47,4.79,0],["C5502",274.43,548.28,13.13,6.95,0],["C5604",269.55,535.25,4.63,2.32,0],["C5607",267.75,540.8,2.47,4.79,0],["C5517",270.34,560.57,6.95,13.13,0],["C5524",269.05,571.13,4.63,2.32,0],["C5513",270.84,576.06,8.5,4.63,0],["C0529",236.03,369.12,3.09,1.54,0],["C0535",238.34,381.02,2.32,4.63,0],["L0537",235.28,387.87,2.32,4.63,0],["R1611",247.34,405.91,4.63,2.32,0],["C1773",254.11,405.88,4.79,2.47,0],["C1748",240.58,405.93,4.79,2.47,0],["TP1613",249.74,485.74,1.8,1.8,0],["TP1612",245.37,485.74,1.8,1.8,0],["TP1607",241.09,485.71,1.8,1.8,0],["L1100",224.23,343.67,1.54,3.09,0],["C1104",220.73,337.72,3.09,1.55,0],["C1106",215.63,337.73,3.09,1.55,0],["C1103",224.23,348.69,1.54,3.09,0],["C1109",230.07,355.4,3.09,1.55,0],["L1112",225.44,360.95,3.09,1.55,0],["C0517",221.82,365.62,1.54,3.09,0],["C0528",225.84,369.18,3.09,1.55,0],["C0508",217.88,367.65,3.09,1.55,0],["C0584",217.91,361.39,3.09,1.55,0],["C1175",224.22,357.05,1.54,3.09,0],["C0543",221.82,368.09,1.54,3.09,0],["S0501",233.72,373.84,8.5,5.41,0],["FL0528",232.65,362.4,6.95,8.5,0],["L0566",230.84,369.1,3.09,1.55,0],["L0565",224.69,365.23,1.55,3.09,0],["FL0525",218.22,381.05,15.45,19.31,0],["C0536",229.43,380.24,2.32,4.63,0],["C0537",229.95,385.96,4.63,2.32,0],["C1784",227.18,405.92,4.79,2.47,0],["C1780",233.83,405.8,4.79,2.47,0],["C1779",220.28,405.8,4.79,2.47,0],["R6401",233.54,485.66,4.63,2.32,0],["C1711",219.12,485.71,4.79,2.47,0],["C1710",225.99,485.71,4.79,2.47,0],["TP1602",213.85,485.83,1.8,1.8,0],["L1176",199.62,350.53,3.09,1.54,0],["L1101",194.92,346.75,3.09,1.54,0],["C1102",199.9,346.76,3.09,1.55,0],["C1105",210.28,337.67,3.09,1.55,0],["C1107",205.31,337.67,3.09,1.54,0],["C1157",195.64,350.89,1.54,3.09,0],["C0554",196.34,354.76,3.09,1.55,0],["C0553",193.87,354.76,3.09,1.55,0],["C0412",199.46,343.34,3.09,1.55,0],["L0419",199.46,340.31,3.09,1.55,0],["L0508",196.13,357.56,3.09,1.54,0],["C0542",207.41,371.79,1.55,3.09,0],["C0594",200.79,373.82,3.09,1.55,0],["S0502",212.19,364.86,5.41,8.5,0],["C0523",198.32,373.82,3.09,1.54,0],["C0533",194.1,375.03,1.54,3.09,0],["C0534",207.41,369.32,1.55,3.09,0],["L0511",204.45,369.33,1.55,3.09,0],["FL0527",196.67,365.71,8.5,11.58,0],["L0564",208,378.72,1.54,3.09,0],["L0543",200.79,376.79,3.09,1.54,0],["C0539",208.01,383.72,1.55,3.09,0],["C0505",197.94,389.66,3.09,1.55,0],["FL0512",201.88,383.09,6.95,8.5,0],["L0501",208.02,388.69,1.54,3.09,0],["L0542",203,389.64,3.09,1.55,0],["R1614",193.83,406.67,1.55,3.09,0],["C1783",213.59,405.82,4.79,2.47,0],["C1778",206.81,405.75,4.79,2.47,0],["C1749",199.83,405.84,4.79,2.47,0],["U1601",227.13,445.51,61.02,74.15,0],["TP1606",193.47,444.04,1.8,1.8,0],["C1755",204.05,485.61,4.79,2.47,0],["C1747",197.2,485.59,4.79,2.47,0],["TP1601",209.51,485.83,1.8,1.8,0],["C1136",183.2,350.83,3.09,1.55,0],["C1137",188.26,350.84,3.09,1.54,0],["C1129",179.56,342.99,1.54,3.09,0],["C1131",179.57,337.99,1.55,3.09,0],["C1142",188.24,348.02,3.09,1.55,0],["C1135",176.54,337.99,1.55,3.09,0],["C0418",182.47,343.69,1.54,3.09,0],["C1162",188.29,353.67,3.09,1.55,0],["FL0406",191.68,340.51,8.5,6.95,0],["C0419",182.47,341.22,1.54,3.09,0],["C1139",183.22,348.03,3.09,1.55,0],["L1110",173.74,338.03,1.54,3.09,0],["C1133",176.54,342.99,1.55,3.09,0],["L1107",173.73,342.99,1.54,3.09,0],["L0418",185.19,341.2,1.55,3.09,0],["L1160",183.15,353.68,3.09,1.55,0],["C1146",183.15,356.61,3.09,1.55,0],["C1125",173.21,371.13,1.55,3.09,0],["C0552",187.51,366.75,1.54,3.09,0],["C1119",181.1,369.02,1.55,3.09,0],["C1121",184.46,363.41,1.54,3.09,0],["C0551",187.51,369.22,1.54,3.09,0],["C1141",188.3,356.56,3.09,1.54,0],["L0529",191.37,375.06,1.54,3.09,0],["C1114",177.14,373.28,1.55,3.09,0],["C1118",181.65,363.46,1.54,3.09,0],["C1120",183.07,359.48,3.09,1.55,0],["L0554",190.27,366.76,1.54,3.09,0],["L0534",191.54,384.48,1.54,3.09,0],["L0589",174.63,381.17,1.54,3.09,0],["C0540",191.54,382.01,1.55,3.09,0],["C0545",177.46,380.35,1.55,3.09,0],["L0586",173.06,376.2,1.55,3.09,0],["L0574",176.51,386.79,3.09,1.54,0],["C0502",177.46,382.82,1.55,3.09,0],["FL0523",184.81,376,8.5,6.95,0],["L0562",176.54,389.54,3.09,1.55,0],["R1613",191.01,406.65,1.54,3.09,0],["C1782",192.7,411.58,4.79,2.47,0],["C1742",192.65,415.28,4.79,2.47,0],["C1741",192.65,418.95,4.79,2.47,0],["C1829",190.67,425.44,8.88,5.02,0],["C1827",190.81,431.82,8.88,5.02,0],["C1815",186.57,416.41,4.63,8.5,0],["C1770",192.14,454.37,4.79,2.47,0],["C1777",191.97,463.47,4.79,2.47,0],["C1776",192.03,467.34,4.79,2.47,0],["C1769",192.09,458.47,4.79,2.47,0],["TP1609",185.53,471.12,1.8,1.8,0],["R1310",190.71,482.96,3.09,1.55,0],["R1311",190.71,486.04,3.09,1.55,0],["C0131",190.14,479.2,4.79,2.47,0],["R0123",185.03,475.14,4.63,2.32,0],["U0102",182.39,482.48,7.72,7.72,0],["U5600",214.83,533.37,100.41,88.82,0],["C1158",155.31,344.02,3.09,1.55,0],["L1150",160.25,343.82,3.09,1.55,0],["L1151",156.91,349.62,3.09,1.54,0],["C1150",156.89,352.36,3.09,1.54,0],["C1110",169.56,338.2,3.09,1.54,0],["C1153",152.95,350.59,1.54,3.09,0],["C1159",155.33,346.74,3.09,1.54,0],["C1147",164.09,343.06,1.54,3.09,0],["C1144",166.79,342.17,1.55,3.09,0],["C1149",156.85,355.21,3.09,1.55,0],["L1104",169.52,342.29,1.54,3.09,0],["C1174",158.12,359.32,1.54,3.09,0],["C1124",173.45,367.27,3.09,1.54,0],["C1122",166.43,368.1,1.55,3.09,0],["C1123",169.17,368.08,1.54,3.09,0],["L0582",156.57,369.2,3.09,1.54,0],["C0571",164.25,371.96,3.09,1.55,0],["C1145",160.88,368.14,1.54,3.09,0],["C1130",158.05,364.68,1.54,3.09,0],["C1155",156.77,357.97,3.09,1.55,0],["L1111",153.97,360.82,3.09,1.55,0],["C1143",163.68,368.12,1.55,3.09,0],["C1128",155.12,364.69,1.54,3.09,0],["C0574",159.17,372,3.09,1.55,0],["L0576",169.25,371.96,3.09,1.55,0],["U1101",169.92,355.55,19.31,19.31,0],["C0562",171.11,389.21,3.09,1.55,0],["L0578",171.11,392.05,3.09,1.55,0],["C0580",170.73,383.54,3.09,1.54,0],["C0570",171.11,386.38,3.09,1.54,0],["C0572",171.11,394.89,3.09,1.55,0],["C0576",170.21,376.19,1.55,3.09,0],["L0567",162.68,410.68,3.09,1.55,0],["L0584",162.1,406.67,1.55,3.09,0],["L0588",165,406.67,1.54,3.09,0],["C0582",158.18,400.85,3.09,1.55,0],["C1231",163.12,414.31,4.63,2.32,0],["C1230",168.25,411.43,2.32,4.64,0],["C1235",159.56,414.31,4.63,2.32,0],["C1229",168.25,407.88,2.32,4.63,0],["C0575",162.1,401.65,1.55,3.09,0],["C0577",165,401.65,1.54,3.09,0],["C1402",166.92,426.74,5.1,2.78,0],["R1465",168.41,432.23,2.32,4.63,0],["R1420",164.04,431.92,2.32,4.63,0],["C1434",165.93,447.54,5.1,2.78,0],["C1404",157.75,445.19,2.78,5.1,0],["C1403",157.97,452.54,2.78,5.1,0],["C1406",152.61,453.86,1.54,3.09,0],["C1405",158.63,437.22,1.54,3.09,0],["R1417",166.09,443.14,4.63,2.32,0],["C1816",165.48,438.38,8.5,4.63,0],["L1301",155.18,461.68,3.09,1.54,0],["C1456",166.2,457.34,5.1,2.78,0],["C1414",154.36,457.96,3.09,1.55,0],["R1459",166.2,461.2,4.63,2.32,0],["R0122",173.95,486.01,4.63,2.32,0],["C0130",174.15,481.95,4.79,2.47,0],["TP1617",160.75,506.18,1.8,1.8,0],["TP1605",160.73,510.45,1.8,1.8,0],["TP1604",160.73,514.7,1.8,1.8,0],["TP5703",160.73,527.44,1.8,1.8,0],["TP5702",160.73,531.69,1.8,1.8,0],["TP5602",160.73,523.19,1.8,1.8,0],["TP1603",160.73,518.95,1.8,1.8,0],["TP5704",160.73,535.94,1.8,1.8,0],["TP5701",160.73,540.19,1.8,1.8,0],["J6005",139.11,284.62,16,9,0],["J6006",139.11,297.75,16,9,0],["C1151",151.51,355.28,3.09,1.55,0],["L0505",138.84,354.85,1.55,3.09,0],["C0589",151.48,345.48,1.54,3.09,0],["L0594",142.97,353.83,3.09,1.54,0],["FL0502",143.47,347.31,11.58,8.5,0],["L0503",142.86,356.8,3.09,1.54,0],["L0598",145.89,371.08,1.54,3.09,0],["L0580",149.93,366.67,3.09,1.54,0],["C1156",151.19,358.05,3.09,1.55,0],["L0509",140.19,371.19,1.54,3.09,0],["C0541",142.89,371.19,1.54,3.09,0],["C0573",151.38,371.05,1.54,3.09,0],["C0595",148.6,371.08,1.55,3.09,0],["L0523",137.1,380.5,1.54,3.09,0],["L0531",137.16,386.62,1.54,3.09,0],["C0550",137.17,393.09,1.54,3.09,0],["C0514",134.43,392.86,1.55,3.09,0],["C0561",134.37,386.54,1.55,3.09,0],["C0504",134.38,380.5,1.54,3.09,0],["U0506",153.47,386.4,28.58,24.72,0],["C0549",135.33,397.11,3.09,1.55,0],["C0531",135.33,399.94,3.09,1.55,0],["C1115",140.48,400.83,3.09,1.55,0],["C1111",145.37,409.15,1.54,3.09,0],["L0599",153.16,400.85,3.09,1.55,0],["C2333",133.56,404.63,2.32,4.63,0],["C1218",149.37,413.24,2.32,4.63,0],["C1217",148.82,405.94,2.32,4.63,0],["C1219",151.34,415.21,4.63,2.32,0],["C1216",148.82,402.39,2.32,4.63,0],["S1100",140.55,407.22,5.41,8.5,0],["C1407",153.47,433.39,5.1,2.78,0],["C1453",133.88,420,3.09,1.54,0],["C1459",138.08,418.8,1.55,3.09,0],["C1410",142.02,419.73,3.09,1.55,0],["R1430",133.92,417.22,3.09,1.55,0],["R1409",140.87,415.9,1.54,3.09,0],["C1446",153.56,450.02,3.09,1.55,0],["C1445",153.48,442.23,3.09,1.54,0],["C1411",153.5,439.44,3.09,1.54,0],["R1440",152.46,446.12,1.54,3.09,0],["R1403",153.5,436.74,3.09,1.55,0],["C1309",151.31,463.05,1.54,3.09,0],["C1460",134.89,479.28,1.54,3.09,0],["C1454",137.91,479.28,1.54,3.09,0],["C1415",140.96,479.28,1.55,3.09,0],["C1425",136.07,483.22,3.09,1.55,0],["R1410",143.73,479.29,1.55,3.09,0],["C0636",142.28,506.54,2.32,4.63,0],["L0613",138.48,509.79,2.32,4.63,0],["C0621",140.65,532.5,4.63,2.32,0],["C0620",140.65,528.95,4.63,2.32,0],["R0602",140.65,525.4,4.63,2.32,0],["C0616",142.22,513.39,2.32,4.63,0],["C0623",140.61,541.24,4.63,2.32,0],["C0625",140.62,537.2,4.64,2.32,0],["C0617",140.79,550.55,4.63,2.32,0],["L0610",140.78,546.42,4.63,2.32,0],["R0601",139.3,567.06,2.32,4.63,0],["C0627",139.3,560.33,2.32,4.63,0],["L0633",140.78,554.43,4.64,2.32,0],["C0626",139.28,574,2.32,4.63,0],["A0142",116.17,273.44,4.63,2.32,-105],["A0107",115.7,286.04,1.55,3.09,0],["C0193",121.87,278.79,4.63,2.32,45],["A0148",125.77,285.33,2.32,4.63,0],["A0187",125.77,291.97,2.32,4.63,0],["L0156",120.42,284.87,4.63,2.32,0],["L0127",116.5,299.57,2.32,4.63,0],["A0106",125.93,304.64,4.64,2.32,0],["C0137",121.13,299.57,2.32,4.63,0],["A0141",125.77,298.62,2.32,4.64,0],["C0827",130.85,319.08,2.32,4.63,0],["C0819",129.47,332.7,4.63,2.32,0],["C0826",130.86,326.25,2.32,4.63,0],["L0803",122.52,332.7,4.63,2.32,0],["L0804",117.1,334.44,2.32,4.63,0],["FL2104",121.88,349.11,15.45,19.31,0],["C2120",122.51,336.49,4.63,2.32,0],["C2121",126.06,336.49,4.63,2.32,0],["S0810",121.25,368.32,8.5,8.5,0],["C0830",128.07,361.82,1.55,3.09,0],["C0829",128.56,367.69,1.55,3.09,0],["R0808",117.88,361.4,4.63,2.32,0],["L0839",124.09,361.43,3.09,1.55,0],["L0415",126.51,383.07,1.54,3.09,0],["L0532",131.25,387.28,1.55,3.09,0],["L0533",130.37,381.89,3.09,1.54,0],["C2302",123.03,391.92,4.63,2.32,0],["C2306",117.44,391.45,2.32,4.63,0],["C2399",129.69,392.43,4.63,2.32,0],["FL0405",116.53,384.05,8.5,6.95,0],["C0410",125.08,386.98,3.09,1.55,0],["L0416",123.74,383.09,1.55,3.09,0],["C2301",126.05,408.26,2.32,4.63,0],["C2334",118.76,410,4.63,2.32,0],["C2397",119.05,396.59,4.63,2.32,0],["L2302",129.89,408.23,2.32,4.63,0],["FL2300",127.42,399.34,6.95,8.5,0],["FL2301",118.84,403.31,6.95,8.5,0],["C1470",124.28,418.8,1.55,3.09,0],["C1443",121.5,418.83,1.55,3.09,0],["C1422",127.06,418.8,1.55,3.09,0],["C1431",129.84,418.8,1.55,3.09,0],["C1462",113.19,418.87,1.55,3.09,0],["C1423",116.05,418.87,1.54,3.09,0],["R1438",118.76,418.87,1.55,3.09,0],["C1461",123.47,479.33,1.55,3.09,0],["C1401",126.17,479.33,1.55,3.09,0],["C1442",121.14,483.16,3.09,1.55,0],["C1471",129.22,479.28,1.55,3.09,0],["C1432",132.07,479.28,1.55,3.09,0],["C1424",115.26,479.25,1.55,3.09,0],["C1455",118.02,479.28,1.55,3.09,0],["C1408",120.77,479.33,1.55,3.09,0],["C1463",115.78,483.15,3.09,1.55,0],["R1431",126.09,483.16,3.09,1.55,0],["R1439",131.03,483.22,3.09,1.55,0],["C0635",115.23,509.04,2.32,4.63,0],["C0632",120.93,510.62,4.64,2.32,0],["C0618",120.93,507,4.64,2.32,0],["L0611",120.93,503.33,4.64,2.32,0],["L0635",120.91,499.63,4.63,2.32,0],["C0653",120.78,578.6,4.63,2.32,0],["C0642",129.94,576.9,2.32,4.63,0],["L0601",115.57,576.82,2.32,4.63,0],["L0636",126.42,576.9,2.32,4.63,0],["L0602",120.78,575.05,4.63,2.32,0],["C0103",94.58,259.48,2.32,4.63,0],["A0165",98.02,293.1,1.55,3.09,0],["A0160",105.97,290.5,4.63,2.32,0],["A0164",111.33,289.19,2.32,4.63,0],["J0146",106.07,280.66,16,9,70],["C0126",97.47,300.75,3.09,1.54,0],["C0127",97.47,297.97,3.09,1.55,0],["C0176",99.06,305.49,4.64,2.32,0],["A0162",106.54,305.49,4.63,2.32,0],["A0163",114.88,305.49,4.63,2.32,0],["C0805",104.83,326.26,4.63,2.32,0],["C0806",104.8,329.93,4.63,2.32,0],["C0807",104.79,322.54,4.63,2.32,0],["C0828",95.27,317.1,2.32,4.63,0],["L0813",103,317.1,2.32,4.63,0],["L0815",99.13,317.1,2.32,4.63,0],["FL0803",106.94,337.92,8.5,10.81,0],["C0825",102.91,351.37,1.55,3.09,0],["C0831",102.91,353.84,1.55,3.09,0],["C0818",109.8,345.44,3.09,1.55,0],["C2123",111.52,354.28,2.32,4.63,0],["L0801",96.92,354.91,4.63,2.32,0],["L2123",110.3,348.79,4.63,2.32,0],["C2126",109.55,352.31,4.63,2.32,0],["C0820",102.9,346.3,1.55,3.09,0],["L0806",105.62,346.28,1.55,3.09,0],["U2102",105.34,363.78,6.18,12.36,0],["L2136",113.34,368.12,3.09,1.54,0],["C2124",112.26,361.78,1.55,3.09,0],["R2105",98.15,363.31,1.55,3.09,0],["C2125",112.26,364.25,1.55,3.09,0],["L0519",95.02,381.58,3.09,1.55,0],["C0519",103.35,385.81,1.55,3.09,0],["C0411",107.46,383.62,1.55,3.09,0],["S0503",97.02,386.38,8.5,5.41,0],["C0415",107.46,386.09,1.55,3.09,0],["C0501",107.15,390.93,3.09,1.54,0],["C0507",100,381.58,3.09,1.55,0],["C0532",95.14,391.1,3.09,1.55,0],["L0417",110.27,386.18,1.55,3.09,0],["L0527",95.14,393.88,3.09,1.55,0],["L0553",112.15,390.89,3.09,1.54,0],["L0550",112.15,405.04,1.54,3.09,0],["L0452",98.72,407.54,1.54,3.09,0],["L0512",102.1,404.92,1.55,3.09,0],["L2306",111.24,410,4.63,2.32,0],["FL0511",96.26,400.17,6.95,8.5,0],["L0552",104.99,404.92,1.55,3.09,0],["L0551",109.33,405.04,1.55,3.09,0],["FL0507",107.09,397.58,11.58,8.5,0],["C1444",96.23,418.39,1.55,3.09,0],["C1449",99.13,416.63,1.55,3.09,0],["C1457",104.62,418.89,1.55,3.09,0],["C1448",107.67,418.89,1.54,3.09,0],["C1409",110.39,418.87,1.55,3.09,0],["R1455",101.88,418.89,1.55,3.09,0],["U1301",113.6,449.11,71.21,53.99,0],["C1419",94.62,479.3,1.55,3.09,0],["C1458",97.47,479.3,1.55,3.09,0],["C1452",100.52,479.23,1.55,3.09,0],["C1421",103.38,479.23,1.55,3.09,0],["C1469",106.41,479.11,1.55,3.09,0],["C1430",109.23,479.11,1.55,3.09,0],["C1412",112.06,479.11,1.55,3.09,0],["R1456",110.82,483.15,3.09,1.55,0],["C0619",109.75,507.34,4.63,2.32,0],["L0607",108.52,501.01,2.32,4.63,0],["C0611",113.86,499.52,4.63,2.32,0],["L0615",109.75,511.01,4.63,2.32,0],["FL0601",100.31,504.95,10.81,13.9,0],["U0600",113.47,543.04,46.34,58.7,0],["C0608",108.54,576.82,2.32,4.63,0],["C0643",99.35,578.23,4.63,2.32,0],["C0631",93.48,576.33,2.32,4.63,0],["L0604",105.03,576.82,2.32,4.63,0],["L0600",112.06,576.82,2.32,4.63,0],["C0156",90.93,273.91,2.32,4.63,30],["C0142",91,259.48,2.32,4.63,0],["L0102",95.58,270.23,4.63,2.32,30],["J0145",82.49,264.54,16,9,-90],["A0140",76.92,277.38,4.63,2.32,45],["A0157",84.37,286.08,2.32,4.63,0],["C0106",94.43,275.87,2.32,4.63,30],["A0145",90.07,280.89,4.63,2.32,0],["A0105",88.23,292.98,2.32,4.63,0],["L0103",83.38,280.93,4.63,2.32,0],["A0155",94.31,286.21,4.63,2.32,45],["A0156",88.24,286.12,2.32,4.63,0],["R0801",76.32,317.12,2.32,4.63,0],["C0811",81.48,318.01,4.64,2.32,0],["C0809",80.05,354.82,4.63,2.32,0],["C0822",89.98,354.91,4.63,2.32,0],["L0817",93.13,371.71,4.63,2.32,0],["C0835",91.56,362.9,2.32,4.63,0],["L0816",93.07,368.17,4.63,2.32,0],["L1005",74.08,382.38,1.54,3.09,0],["L1000",82.9,382.42,1.54,3.09,0],["C0586",90.66,382.68,1.55,3.09,0],["C1004",90.75,393.32,1.55,3.09,0],["C1005",90.75,388.23,1.55,3.09,0],["C1020",76.79,382.38,1.55,3.09,0],["C1000",80.19,382.4,1.54,3.09,0],["C1009",75.98,408.35,1.55,3.09,0],["C1001",84.93,411.2,1.54,3.09,0],["L1001",86.18,407.33,3.09,1.55,0],["C0836",81.64,408.35,1.55,3.09,0],["C1002",90.71,403.37,1.55,3.09,0],["C1003",90.71,398.29,1.55,3.09,0],["C1011",78.78,408.35,1.55,3.09,0],["C1211",90.45,410.46,4.63,2.32,0],["C1201",90.44,414.09,4.63,2.32,0],["C1212",93.99,414.09,4.63,2.32,0],["C1209",94,410.46,4.63,2.32,0],["C1203",79.84,412.81,4.63,2.32,0],["L0451",93.5,407.31,3.09,1.55,0],["C1441",85.73,418.89,1.55,3.09,0],["C1465",74.4,434,3.09,1.55,0],["C1464",74.4,431.18,3.09,1.54,0],["C1413",76.62,419.87,3.09,1.55,0],["R1432",89.64,419.88,3.09,1.55,0],["R1441",81.73,419.99,3.09,1.55,0],["C1207",77.87,414.78,2.32,4.63,0],["C1467",74.4,454.23,3.09,1.54,0],["C1438",74.4,445.46,3.09,1.55,0],["C1417",74.4,442.6,3.09,1.55,0],["C1466",74.35,451.35,3.09,1.55,0],["C1428",74.4,456.94,3.09,1.55,0],["C1447",74.36,473.54,3.09,1.55,0],["C1435",74.38,470.67,3.09,1.55,0],["C1429",74.38,467.95,3.09,1.55,0],["C1468",74.41,465.24,3.09,1.54,0],["C1436",74.4,459.8,3.09,1.55,0],["C1416",74.39,462.5,3.09,1.54,0],["C1420",91.83,479.27,1.55,3.09,0],["C1418",88.73,479.29,1.55,3.09,0],["C1451",85.81,479.35,1.55,3.09,0],["R1309",74.21,481.48,2.32,4.63,0],["C0610",81.66,499.46,4.63,2.32,0],["C0651",82.39,503.15,4.63,2.32,0],["L0608",90.39,501.51,2.32,4.63,0],["C0633",90.71,510.59,4.63,2.32,0],["C0622",84.36,505.12,2.32,4.63,0],["C0612",90.71,506.92,4.63,2.32,0],["C0650",81.95,520.4,4.63,2.32,0],["L0603",76.07,522.2,2.32,4.63,0],["L0606",87.64,522.22,2.32,4.63,0],["C0624",83.92,518.44,2.32,4.64,0],["R0603",85.59,550.8,4.63,2.32,0],["C0603",78.72,549.17,4.63,8.5,0],["RT0701",75.08,540.14,2.32,4.63,0],["C0604",84.03,538.21,2.32,4.63,0],["C0606",80.52,538.21,2.32,4.63,0],["C0605",87.55,538.21,2.32,4.63,0],["C0629",87.58,571.33,2.32,4.63,0],["C0602",83.73,556.74,2.32,4.63,0],["C0601",87.29,556.7,2.32,4.63,0],["C0630",83.86,564.36,2.47,4.79,0],["C0628",87.52,564.36,2.32,4.63,0],["R0121",72.88,260.92,2.32,4.63,45],["J0147",63.75,270.43,16,9,45],["U6202",72.65,291.4,5.87,5.87,0],["C0150",70.32,276.83,3.09,1.54,-45],["R0107",72.64,279.22,3.09,1.54,135],["C6206",72.58,285.67,4.63,2.32,0],["R0108",66.16,280.99,2.32,4.63,45],["C0824",60.7,317,2.32,4.64,0],["C0812",68.91,317.08,2.47,4.79,0],["C0801",72.8,317.08,2.32,4.63,0],["L0805",57.18,317,2.32,4.63,0],["U0800",74.38,336.75,52.52,30.89,0],["C0808",72.98,355.39,4.79,2.47,0],["A0126",58.11,372.72,4.63,2.32,45],["C0816",55.74,356.75,2.32,4.63,0],["C0814",67.69,356.81,2.32,4.63,0],["R0807",62.94,358.61,2.32,4.63,0],["L0800",59.25,356.75,2.32,4.63,0],["A0113",57.1,379.11,2.32,4.63,0],["A0125",58.32,384.31,4.63,2.32,0],["C1008",73.09,408.25,1.54,3.09,0],["C1007",70.19,408.16,1.54,3.09,0],["A0197",58.45,402.19,4.63,2.32,0],["C1439",73.2,422.61,3.09,1.54,0],["C1440",73.97,425.37,3.09,1.55,0],["C1450",74.02,428.36,3.09,1.55,0],["C1206",72.33,416.19,4.63,2.32,0],["C1205",70.36,414.22,2.32,4.63,0],["C1433",72.91,436.82,3.09,1.55,0],["C1437",73.54,439.77,3.09,1.55,0],["C1305",70.66,478.56,2.32,4.63,0],["C0609",75.39,503.27,4.63,2.32,0],["A0175",57.12,531.51,2.32,4.63,0],["C0716",71.54,540.16,2.32,4.63,0],["A0178",57.11,538.34,2.32,4.63,0],["CR0602",72.29,549.17,4.63,7.72,0],["C0155",53.88,565.49,2.32,4.63,0],["A0134",59.61,563.71,4.63,2.32,0],["CR0601",76.37,561.74,8.5,4.6,-135],["C0821",53.67,317,2.32,4.64,0],["C0800",45.33,331.62,2.32,4.63,0],["C0802",45.35,324.75,2.32,4.63,0],["C0837",48.43,355.01,4.63,2.32,0],["C0803",45.33,338.34,2.32,4.63,0],["C0817",45.31,345.38,2.32,4.63,0],["C0195",45.43,370.36,3.09,1.55,0],["C0196",51.4,370.36,3.09,1.55,0],["C0815",46.46,356.98,2.32,4.63,0],["S0101",50.15,378.26,8.5,11.59,0],["A0124",41.06,381.83,4.63,2.32,0],["A0123",43.2,376.54,2.32,4.63,0],["J0101",48.36,393.91,16,9,0],["A0183",42,448.13,4.63,2.32,0],["A0184",48.64,448.13,4.63,2.32,0],["A0180",55.8,448.13,4.63,2.32,0],["A0196",55.8,451.84,4.63,2.32,0],["J0100",48.42,440.19,16,9,0],["A0159",45.71,453.66,2.32,4.63,0],["A0110",50.73,453.66,2.32,4.63,0],["A0104",40.69,453.66,2.32,4.63,0],["C0197",46.07,522.56,1.55,3.09,0],["C0198",48.78,522.56,1.55,3.09,0],["A0179",54.48,522.88,4.64,2.32,0],["A0176",42.21,531.19,2.32,4.63,0],["S0103",49.61,531.95,9.27,12.36,0],["A0177",40.85,536.55,4.63,2.32,0],["A0133",51.48,540.95,4.63,2.32,0],["J0105",48.36,549.31,16,9,0],["A0128",51.34,558.58,4.63,2.32,45],["L1102",226.26,352.69,3.09,1.55,0],["C1161",228.74,352.69,3.09,1.54,0]],Os=[["A0186",42.65,348.43,2.32,4.63,0],["A0101",42.65,341.63,2.32,4.63,0],["C0139",42.65,355.22,2.32,4.63,0],["A0185",42.65,362.02,2.32,4.63,0],["A0191",42.65,368.82,2.32,4.63,0],["R7349",42.95,397,4.63,2.32,0],["R3208",42.95,393.14,4.63,2.32,0],["C2510",59.16,339.03,4.64,2.32,0],["A0116",48.34,346.67,4.64,2.32,0],["R2532",64.43,337.81,2.32,4.63,0],["A0193",48.33,367.04,4.63,2.32,0],["C7397",49.9,397,4.63,2.32,0],["R3209",49.9,393.14,4.63,2.32,0],["J6801",50.29,428.67,16.99,56.38,0],["TP6709",64.52,420.1,1.8,1.8,0],["C2571",77.34,283.88,4.63,2.32,0],["C2570",75.04,289.63,2.32,4.63,0],["C2569",75.44,294.76,4.64,2.32,0],["FL2512",67.82,299.9,7.72,3.86,0],["FL2514",73.11,337.41,3.86,7.72,0],["C2527",78.24,330.46,2.32,4.63,0],["C2526",78.16,337.37,2.32,4.63,0],["C2514",67.98,337.75,2.32,4.64,0],["J0127",61.1,352.98,15.45,16.22,0],["TP7506",64.9,437.25,1.8,1.8,0],["TP7505",64.9,432.6,1.8,1.8,0],["TP7508",69.34,462.77,1.8,1.8,0],["TP7507",69.52,457.97,1.8,1.8,0],["TP4201",79.46,476,1.8,1.8,0],["TP1817",83.5,474.16,1.8,1.8,0],["C6767",76.27,483.3,2.32,4.63,0],["C6769",72.46,483.37,2.32,4.63,0],["R3207",83.99,483.3,2.32,4.63,0],["R3206",80.14,483.3,2.32,4.63,0],["C6770",68.68,483.4,2.47,4.79,0],["J6701",77.75,516.32,16.99,56.38,0],["C6765",70.52,548.01,4.63,2.32,0],["R6113",80.12,551.65,2.32,4.63,0],["CR6102",83.84,551.6,2.32,4.63,0],["CR6104",82.35,557.16,4.63,2.32,0],["C6762",75.39,555.3,3.86,7.72,0],["C6764",69.78,555.07,4.63,8.5,0],["A0166",102.08,269.4,4.63,2.32,0],["J0133",81.57,268.02,15.45,16.22,0],["A0158",95.93,273.68,5.02,8.11,0],["C2538",84,281.45,4.63,2.32,0],["C6771",87.71,483.26,2.32,4.63,0],["TP6706",91.72,516.86,1.8,1.8,0],["TP6705",91.72,512.61,1.8,1.8,0],["TP6704",91.72,508.36,1.8,1.8,0],["TP6707",91.72,521.11,1.8,1.8,0],["R6114",87.48,551.63,2.32,4.63,0],["CR6103",91.11,551.58,2.32,4.63,0],["R6116",93.72,561.29,4.63,2.32,0],["R6115",89.65,557.17,4.64,2.32,0],["CR6105",100.73,561.28,4.63,2.32,0],["J0111",114.01,257.97,16,9,0],["A0167",108.79,269.39,4.63,2.32,0],["A0143",115.66,269.39,4.63,2.32,0],["A0100",115.5,276.13,2.32,4.63,0],["A0154",111.86,276.16,2.32,4.63,0],["A0144",104.52,275.41,8.11,5.02,0],["R6117",107.7,561.24,4.63,2.32,0],["CR6101",121.87,561.19,4.79,2.47,0],["CR6106",114.66,561.2,4.79,2.47,0],["J6102",105.13,576.19,34.76,19.46,0],["J0137",128.68,276.51,16.22,15.45,0],["C0146",140.31,473.19,2.32,4.63,0],["L0157",136.63,473.21,2.32,4.63,0],["R6118",128.85,561.19,4.63,2.32,0],["C6113",129.64,588.54,2.32,4.63,0],["C6461",138.39,574.92,2.32,4.63,0],["R6406",142.78,587,2.32,4.63,0],["R6120",137.43,581.79,2.32,4.63,0],["C6114",133.32,588.55,2.47,4.79,0],["J0120",144.13,257.97,16,9,0],["C6455",143.55,562.87,4.63,2.32,0],["C6453",143.55,570.2,4.63,2.32,0],["R6410",143.55,566.54,4.63,2.32,0],["R6403",143.55,573.87,4.63,2.32,0],["C6457",161.36,586.96,2.32,4.63,0],["C6454",153.98,587,2.32,4.63,0],["R6409",157.84,587,2.32,4.63,0],["R6407",150.31,587,2.32,4.63,0],["R6402",143.55,581.4,4.63,2.32,0],["FL2511",172.49,269.84,6.18,12.36,0],["C2304",179.76,266.32,2.32,4.63,0],["C2303",179.79,273.15,2.32,4.63,0],["C2586",163.88,265.91,4.63,2.32,0],["L2502",163.66,269.56,4.63,2.32,0],["C2505",163.64,273.16,4.63,2.32,0],["C5016",178.1,434.69,8.88,5.02,0],["C5022",176.9,452.49,4.64,2.32,0],["C5015",178.18,441.12,8.88,5.02,0],["C5017",178.13,447.5,8.88,5.02,0],["R5003",181.34,463.98,2.32,4.63,0],["C4701",173.3,464,2.47,4.79,0],["C5004",178.28,470.36,8.88,5.02,0],["C5014",178.17,457.56,8.88,5.02,0],["C5107",184.26,489.11,2.78,5.1,0],["R5055",184.05,495.93,2.32,4.64,0],["R6211",180.9,519.4,2.32,4.63,0],["C6208",180.9,526.15,2.32,4.63,0],["R6212",180.9,539.3,2.32,4.63,0],["C6207",180.9,546.48,2.32,4.63,0],["C6422",184.43,557.75,2.32,4.63,0],["C6431",183.91,586.04,2.32,4.63,0],["C6419",180.05,586.04,2.32,4.63,0],["C6458",176.22,586.08,2.32,4.63,0],["R6408",168.65,586.23,2.32,4.63,0],["R6412",164.98,586.23,2.32,4.63,0],["U2301",200.42,263.74,5.41,8.5,0],["C2308",200.51,272.29,2.32,4.63,0],["R2302",196.6,272.43,2.32,4.63,0],["C2310",185.48,274.1,4.63,2.32,0],["L2304",193.07,261.81,4.63,2.32,0],["FL2334",189.24,268,8.5,6.95,0],["C5018",193.65,434.07,8.88,5.02,0],["L5003",192.37,443.34,15.45,9.27,0],["C4903",201.98,487.44,4.79,2.47,0],["C4905",191.36,490.74,8.88,5.02,0],["C4904",191.17,497.13,8.88,5.02,0],["C5102",194.76,509.92,5.1,2.78,0],["J6200",194.2,531.6,19,33,0],["C6247",192.14,552.21,4.63,2.32,0],["CR6201",184.88,552.22,4.79,2.47,0],["C6414",190.31,557.95,2.32,4.63,0],["C6456",193.95,557.85,2.32,4.63,0],["R6404",201.29,557.65,2.32,4.63,0],["C6434",187.58,586.04,2.32,4.63,0],["C2305",205.66,265.9,2.32,4.63,0],["J0139",208.24,293.5,16,9,0],["C0144",216.02,301.54,4.63,2.32,0],["C6761",207,316.97,2.32,4.63,0],["TP6703",206.52,331.2,1.8,1.8,0],["TP6702",206.52,335.44,1.8,1.8,0],["TP5309",206.25,326.72,1.8,1.8,0],["J6708",219.5,341.2,18,60,0],["TP6701",206.52,339.69,1.8,1.8,0],["R3228",210.22,386.43,2.32,4.63,0],["R3229",213.76,386.36,2.32,4.63,0],["C7025",211.51,395.38,4.79,2.47,0],["C7015",211.51,391.71,4.79,2.47,0],["C6740",218.59,388.5,4.64,8.5,0],["C7018",220.36,410.46,2.47,4.79,0],["C7020",224.02,410.46,2.47,4.79,0],["C7021",216.68,410.45,2.47,4.79,0],["C7024",211.51,399.05,4.79,2.47,0],["C7014",211.51,410.05,4.79,2.47,0],["C7012",211.51,402.72,4.79,2.47,0],["C7011",211.51,406.38,4.79,2.47,0],["C3805",211.7,425.84,13.13,6.95,0],["L4902",213.88,439.19,9.27,15.45,0],["C4902",204.76,447.59,4.79,2.47,0],["C5013",204.73,435.92,5.02,8.88,0],["C5101",204.56,443.44,5.1,2.78,0],["U4700",205.21,467.59,42.17,34.68,0],["C4700",202.27,509.85,4.63,2.32,0],["C3982",221.69,514.76,4.79,2.47,0],["C5003",223.1,494.71,5.02,8.88,0],["L4903",206.39,495.35,15.45,9.65,0],["C6245",221.69,521.87,4.63,2.32,0],["C6246",221.69,525.38,4.63,2.32,0],["L6201",221.69,518.36,4.63,2.32,0],["R6206",221.69,528.9,4.63,2.32,0],["R6207",221.69,535.93,4.63,2.32,0],["R6208",221.69,532.41,4.63,2.32,0],["C6242",203.05,552.33,4.63,2.32,0],["C6244",221.69,539.44,4.63,2.32,0],["R6413",216.46,557.32,2.32,4.63,0],["R6411",204.95,557.65,2.32,4.63,0],["CR6400",223.86,557.2,2.47,4.79,0],["CR6402",220.1,557.41,2.47,4.79,0],["J6400",195.7,572,92,18,0],["J0136",224.42,289.68,16,9,90],["C6725",240.05,317.34,4.63,2.32,0],["A0115",222.77,301.54,4.63,2.32,0],["C0145",228.27,302.89,2.32,4.63,0],["C6759",240.31,323.29,4.63,2.32,0],["R3211",233.56,334.45,4.63,2.32,0],["C6726",240.31,326.88,4.79,2.47,0],["C6773",241.42,334.45,3.86,7.72,0],["C6745",234,349.29,4.63,2.32,0],["R6702",234,345.77,4.63,2.32,0],["R3210",233.66,338.19,4.63,2.32,0],["C6775",241.47,345.15,4.63,8.5,0],["CR6706",233.91,341.99,4.79,2.47,0],["CR6707",233.99,352.92,4.79,2.47,0],["C6760",233.26,365.18,2.32,4.63,0],["C6776",233.33,358.4,2.32,4.63,0],["C7022",233.1,397.06,4.79,2.47,0],["C4303",238.86,392.01,8.88,5.02,0],["C4306",238.86,385.64,8.88,5.02,0],["C6742",224.21,388.59,3.86,7.72,0],["C7016",229.87,388.63,4.64,8.5,0],["U7006",222.35,400.22,14.21,11.66,0],["C7019",232.86,411.08,4.63,2.32,0],["R7001",240.41,413.38,4.63,2.32,0],["C7013",227.69,410.46,2.47,4.79,0],["C7017",233.09,404,4.63,8.5,0],["C4210",240.06,403.33,6.18,12.36,0],["C3804",228.76,425.73,13.13,6.95,0],["C5109",240.04,431.77,2.47,4.79,0],["L4901",225.8,439.08,9.27,15.45,0],["C3870",238.84,455.32,4.79,2.47,0],["C4900",229.01,451.33,2.47,4.79,0],["C4806",234.94,436.2,5.02,8.88,0],["C3859",236.73,471.41,4.79,2.47,0],["C4802",230,471.35,4.79,2.47,0],["C4800",222.35,487.43,4.79,2.47,0],["L4801",235.56,491.8,15.45,9.65,0],["C3848",239.08,511.83,2.47,4.79,0],["C3731",240.51,503.03,5.02,8.11,0],["L4800",227.38,506.23,15.45,9.65,0],["C5855",235.48,518.78,2.32,4.63,0],["R5803",236.21,524.76,7.72,3.86,0],["C5856",239.08,518.76,2.47,4.79,0],["C3714",228.47,518,5.02,8.88,0],["C3740",228.31,528.9,5.02,8.88,0],["R6004",232.19,543.11,4.63,2.32,0],["R6029",238.95,543.12,4.63,2.32,0],["R6030",230.24,538.56,7.72,3.86,0],["C6005",224.74,543.04,4.63,2.32,0],["TP5811",242.4,537.92,1.8,1.8,0],["TP5806",238.15,537.92,1.8,1.8,0],["C6432",234.95,557.15,2.32,4.63,0],["C6433",227.64,557.15,2.32,4.63,0],["C6417",231.36,557.15,2.47,4.79,0],["CR6401",238.94,556.73,2.47,4.79,0],["C6460",239.03,585.71,2.32,4.63,0],["R6405",235.25,585.75,2.32,4.63,0],["U6002",239.52,264.16,21.24,14.29,0],["J0135",254.58,316.68,10.81,9.27,0],["C6248",253.72,348.63,4.63,2.32,0],["R6205",250.18,336.82,9.65,15.45,0],["C4506",252.98,361.18,5.1,2.78,0],["C4505",252.97,365.16,5.1,2.78,0],["C4502",252.53,369.53,4.79,2.47,0],["C4590",245.29,369.53,4.79,2.47,0],["C4511",245.74,362.56,4.64,8.5,0],["L4304",253.13,389.93,15.45,9.27,0],["C4311",258.9,375.16,5.02,8.88,0],["C4308",252.41,376.76,5.02,8.88,0],["C4309",246.01,376.96,5.02,8.88,0],["L4303",253.15,401.71,15.45,9.27,0],["C4200",245.87,410.79,2.47,4.79,0],["L4401",253.79,416.61,9.27,15.45,0],["R4705",245.75,417.92,2.32,4.63,0],["C3857",254.83,448.01,4.79,2.47,0],["C3847",254.48,442.45,2.47,4.79,0],["C3802",243.74,438.13,8.88,5.02,0],["C3910",261.44,453.45,5.02,8.11,0],["L4900",241.64,447.4,15.45,9.66,0],["C3914",251.47,466.29,6.95,9.27,0],["L4803",237.32,463.24,15.45,9.27,0],["C3874",243.46,471.37,4.79,2.47,0],["C3994",254.03,455.05,5.02,8.88,0],["C3991",258.81,467.23,5.02,8.88,0],["C3729",251.49,490.55,9.27,6.95,0],["C3913",254.15,475.93,2.47,4.79,0],["C3864",252.45,484.52,4.79,2.47,0],["L4802",239.28,479.64,15.45,9.65,0],["C5858",251.04,512.55,2.32,4.63,0],["C5860",261.45,510.83,3.86,7.72,0],["C3856",247.89,507.41,4.79,2.47,0],["C5857",255.82,510.9,4.63,8.5,0],["C3730",248.98,500.24,5.02,8.11,0],["C3724",255.54,500.26,5.02,8.11,0],["U5800",262.02,528.89,23.17,24.1,0],["L5825",245.08,517.74,6.56,12.74,0],["L5823",240.52,531.52,12.74,6.57,0],["C5852",261.15,543.34,4.63,2.32,0],["C5853",254.47,543.41,4.79,2.47,0],["R6086",246.84,543.28,4.63,2.32,0],["TP5804",246.65,537.92,1.8,1.8,0],["TP7303",253.85,560.47,6,6,0],["TP7302",253.9,575.13,6,6,0],["C0194",276.95,317.19,4.63,2.32,0],["L0116",270.06,316.56,4.63,2.32,0],["L0117",264.07,318.4,2.32,4.63,0],["TP6600",283.26,323.96,1.8,1.8,0],["C6608",262.56,348.7,4.63,2.32,0],["C6605",261.03,337.85,7.72,3.86,0],["C6606",261.06,343.7,8.5,4.63,0],["L4400",265.11,363.7,15.45,9.27,0],["C4400",263.95,375.81,2.47,4.79,0],["C4401",279.33,360.65,8.88,5.02,0],["C4402",279.29,367.07,8.88,5.02,0],["C4305",264.01,389.49,2.47,4.79,0],["C4403",263.98,409.3,2.47,4.79,0],["L4403",278.12,422.51,9.65,15.45,0],["L4402",265.95,422.51,9.65,15.45,0],["C3808",264.18,443.35,9.27,6.95,0],["C3924",273.92,447.12,6.95,13.13,0],["C3876",266.68,453.74,2.47,4.79,0],["C3875",275.15,457.86,4.79,2.47,0],["C3909",265.24,466.91,5.02,8.88,0],["C3742",273.55,462.92,8.88,5.02,0],["C3747",274.15,469.36,8.88,5.02,0],["C3922",261.57,475.88,8.11,5.02,0],["C3725",274.52,475.76,8.11,5.02,0],["C3915",280.21,483.51,9.27,6.95,0],["C3715",267.51,492.38,13.13,6.95,0],["C3921",265.92,483.44,13.13,6.95,0],["C3916",279.49,494.13,5.02,8.11,0],["C3726",267.55,501.1,13.13,6.95,0],["C5859",271.07,512.5,2.32,4.63,0],["C5851",274.6,512.51,2.32,4.64,0],["R5805",279.77,513.38,4.63,2.32,0],["R5804",266.68,510.98,3.86,7.72,0],["C3996",272.79,507.31,4.79,2.47,0],["C3989",279.59,502.28,4.79,2.47,0],["C3986",279.69,509.74,4.79,2.47,0],["C3979",279.68,505.96,4.79,2.47,0],["C5861",277.31,528.94,4.63,2.32,0],["C5854",277.54,532.55,4.63,2.32,0],["R6079",282.67,528.62,2.32,4.63,0],["C5862",277.28,521.09,3.86,7.72,0],["C6074",281.88,521.55,2.32,4.63,0],["C5800",267.92,543.7,4.63,2.32,0],["C5819",277.43,540.01,4.63,2.32,0],["C5817",277.43,543.52,4.63,2.32,0],["C5801",277.43,536.49,4.63,2.32,0],["R6078",282.67,535.55,2.32,4.63,0],["C6075",282.67,542.26,2.32,4.63,0],["TP7310",268.31,560.23,6,6,0],["C6602",302.08,320.92,2.32,4.63,0],["TP6601",287.51,323.96,1.8,1.8,0],["C6658",299.47,348.91,4.64,2.32,0],["TP6603",290.19,348.91,1.8,1.8,0],["TP6602",285.89,348.95,1.8,1.8,0],["C4509",286.4,368.1,2.78,5.1,0],["C4208",291.5,369.45,4.63,2.32,0],["C4201",298.51,359.08,4.79,2.47,0],["C4504",286.46,361.04,2.47,4.79,0],["C4207",299.05,366.09,5.02,8.88,0],["C4512",291.41,362.5,4.63,8.5,0],["U4200",283.83,391.48,34.68,39.16,0],["C4405",286.04,414.71,2.47,4.79,0],["L4404",293.95,422.75,9.27,15.45,0],["C3728",286.78,442.84,13.13,6.95,0],["C3749",285.94,451.53,13.13,6.95,0],["C3858",296.03,451.43,2.47,4.79,0],["C3745",287.03,460.36,13.13,6.95,0],["C3720",296.08,474.82,8.88,5.02,0],["C3723",285.36,475.05,8.11,5.02,0],["C3739",296.09,468.36,8.11,5.02,0],["C3734",285.13,468.22,8.11,5.02,0],["C3732",293.58,483.06,5.02,8.11,0],["C3719",288.32,483.26,2.47,4.79,0],["C3718",299.08,481.31,2.47,4.79,0],["C3713",290.19,496.4,4.79,2.47,0],["C3920",297.06,494.13,5.02,8.11,0],["C3984",285.05,498.5,2.47,4.79,0],["C3983",286.8,507.75,4.79,2.47,0],["C3878",287.14,503.79,4.79,2.47,0],["C3702",290.3,500.11,4.79,2.47,0],["C6078",299.55,513.34,2.47,4.79,0],["C3926",296.97,501.28,4.79,2.47,0],["C3803",288.59,512.9,8.11,5.02,0],["C3806",296.04,506.31,8.11,5.02,0],["L6009",287.15,525.22,3.86,7.72,0],["C6077",287.9,532.19,4.63,2.32,0],["C3861",287.03,518.34,4.79,2.47,0],["S6000",300.4,526.91,17.61,17.3,0],["L6008",287.19,539.94,3.86,7.72,0],["C6076",291.75,540.83,2.32,4.63,0],["C6072",295.68,540.75,2.32,4.63,0],["TP5809",290.07,554.21,1.8,1.8,0],["TP5808",294.32,554.21,1.8,1.8,0],["TP5805",298.54,554.19,1.8,1.8,0],["R7301",287.77,561.84,4.63,2.32,0],["CR7309",286.65,566.59,7.88,4.79,0],["CR7306",299.2,583.82,2.32,4.63,0],["CR7305",295.49,583.84,2.32,4.63,0],["CR7307",288.18,574.84,4.63,7.72,0],["CR7308",288.18,585.26,4.63,7.72,0],["R3219",306.33,320.92,2.32,4.63,0],["R3218",310.19,320.92,2.32,4.63,0],["C6600",319.61,348.85,4.63,2.32,0],["R6610",312.85,348.88,4.63,2.32,0],["C6603",306.19,348.89,4.79,2.47,0],["J6600",296.4,336.9,52,16,0],["C4507",310.83,367.67,2.78,5.1,0],["C4558",309.36,373.71,4.63,2.32,0],["C4589",314.64,360.56,2.47,4.79,0],["C4510",318.31,360.56,2.47,4.79,0],["C4209",305.43,359.21,4.63,2.32,0],["C4202",318.17,372.72,8.88,5.02,0],["C4204",305.6,366.14,5.02,8.88,0],["C4557",310.8,360.92,2.78,5.1,0],["C4501",318.37,366.54,8.5,4.63,0],["C4508",303.82,378.68,2.78,5.1,0],["L4302",314.65,392.03,15.45,9.27,0],["C4205",320.16,377.74,4.79,2.47,0],["C4302",303.68,388.05,2.47,4.79,0],["C4313",318.4,382.76,8.88,5.02,0],["C4312",309.47,380.83,5.02,8.88,0],["L4301",315.05,404.2,15.45,9.27,0],["C4300",304.01,406.76,2.47,4.79,0],["L4300",312.08,416.36,15.45,9.27,0],["C3917",303.58,427.6,5.02,8.88,0],["C3918",309.95,427.6,5.02,8.88,0],["C3727",304.76,442.84,13.13,6.95,0],["C3741",306.43,451.58,13.13,6.95,0],["C4500",317.79,441.48,4.79,2.47,0],["C3869",316.63,446.85,2.47,4.79,0],["C3871",307.89,460.33,2.47,4.79,0],["C3867",318.9,463.24,2.47,4.79,0],["C3860",318.91,456.47,2.47,4.79,0],["C3872",312.1,470.46,2.32,4.63,0],["C5405",319.31,476.23,8.88,5.02,0],["C5406",319.3,469.81,8.88,5.02,0],["C3798",300.74,459.69,8.11,5.02,0],["C3736",312.99,460.84,5.02,8.11,0],["C3919",316.37,494.05,13.13,6.95,0],["C3722",305.72,477.27,6.95,13.13,0],["C3701",306.47,487.52,4.63,2.32,0],["C3987",311.96,484.49,2.47,4.79,0],["C3865",312.14,477.14,2.47,4.79,0],["C3925",316.18,502.74,13.13,6.95,0],["R6081",316.42,509.69,7.72,3.86,0],["R6080",316.43,515.04,7.72,3.86,0],["C3902",304.83,494.45,5.02,8.88,0],["C3997",304.24,504.93,5.02,8.88,0],["FL6001",307.48,513.97,3.86,5.02,0],["R6084",312.5,528.3,2.32,4.63,0],["R6085",312.51,521.52,2.32,4.63,0],["R6090",317.93,524.45,4.63,2.32,0],["R6089",317.9,528.11,4.63,2.32,0],["C5403",313.64,540.55,4.63,2.32,0],["R6082",316.01,535.03,2.32,4.63,0],["R6074",302.9,539.93,7.72,3.86,0],["C6073",312.38,535.05,2.32,4.63,0],["TP6000",319.98,541.7,1.8,1.8,0],["TP7306",309.24,584.94,6,6,0],["C2225",337.96,360.7,2.32,4.63,0],["C2226",341.52,360.7,2.32,4.63,0],["C2263",338.94,367.15,4.79,2.47,0],["C2219",326.86,372.52,2.47,4.79,0],["C2231",329.64,363.98,4.63,8.5,0],["R2209",334.41,360.46,2.32,4.63,0],["TP2200",324.16,361.69,1.8,1.8,0],["C2277",331.42,389.6,4.63,2.32,0],["C2270",331.42,393.24,4.63,2.32,0],["C2269",325.99,389.57,2.32,4.63,0],["C2207",326.56,382.72,2.32,4.63,0],["L2202",336.57,378.29,12.36,15.45,0],["TP2205",326.15,394.9,1.8,1.8,0],["TP2202",326.71,377.6,1.8,1.8,0],["C2291",329.14,403.1,4.63,2.32,-135],["C2280",331.89,400.52,4.63,2.32,-135],["R2204",329.01,413.42,4.63,2.32,-45],["R3205",325.63,411.7,4.63,2.32,135],["C2275",340,397.86,8.88,5.02,0],["C2201",334.42,406.66,8.5,4.6,135],["R3204",324.31,418.17,4.63,2.32,135],["R4502",326.91,433.84,4.63,2.32,0],["TP3112",337.96,420.6,1.8,1.8,0],["C1702",334.52,433.3,6.95,13.13,0],["C4503",326.94,441.32,5.1,2.78,0],["R4501",326.92,437.47,4.63,2.32,0],["C5407",328.41,448.67,5.02,8.88,0],["C1889",336.72,444.71,8.5,4.63,0],["C1809",335.05,461.79,5.02,8.88,0],["C1823",324.28,461.49,5.02,8.88,0],["C5479",337.76,470.72,2.32,4.63,0],["C1735",341.46,461.77,5.02,8.88,0],["TP5402",342.37,472.57,1.8,1.8,0],["C5458",339.15,487.56,4.63,2.32,0],["C5480",334.17,477.07,2.32,4.63,0],["C5413",339.15,479.84,5.02,8.88,0],["CR5401",322.35,484.6,12.36,7.72,0],["C5404",331.62,513.24,4.63,2.32,0],["L5400",333.55,500.31,15.45,19.31,0],["R3203",326.35,529.56,4.63,2.32,0],["R3202",326.35,533.19,4.63,2.32,0],["C5417",330.16,521.02,5.02,8.88,0],["C5401",336.62,521.02,5.02,8.88,0],["R6077",326.35,537,4.63,2.32,0],["R6072",326.29,542.34,4.63,2.32,0],["C5519",334.15,536.53,6.18,12.36,0],["J6501",329.7,569,73,16,0],["TP7308",337.05,584.95,6,6,0],["TP7305",323.14,584.94,6,6,0],["C2273",356.66,360.56,2.32,4.63,0],["C2272",360.22,360.6,2.32,4.63,0],["C2220",348.93,360.75,2.47,4.79,0],["C2274",352.91,360.57,2.78,5.1,0],["R2211",345.27,360.88,2.32,4.63,0],["U2200",358.92,376.12,27.34,23.09,0],["C2276",356.31,392.49,2.32,4.63,0],["C2279",359.84,392.71,2.32,4.63,0],["R2203",351.23,394.03,4.63,2.32,0],["C2290",340.07,391.48,8.88,5.02,0],["TP2207",347.82,409.29,1.8,1.8,0],["C1707",343.99,432.13,8.11,5.02,0],["C1706",344.56,420.17,6.95,13.13,0],["C1785",356.72,431.59,4.79,2.47,0],["C1701",345.55,442.2,5.02,8.11,0],["C1736",341.58,452.16,13.13,6.95,0],["C1708",360.58,462.8,5.02,8.11,0],["R5404",346.43,471.93,2.32,4.63,0],["C1740",353.95,471.81,2.47,4.79,0],["C1738",357.82,471.81,2.47,4.79,0],["C1703",361.68,471.81,2.47,4.79,0],["C5201",350.21,471.81,2.47,4.79,0],["C1734",348.03,461.78,5.02,8.88,0],["U5200",357.21,496.47,27.19,39.7,0],["C5481",360.33,523.74,4.63,2.32,0],["C5482",360.4,519.82,4.63,2.32,0],["C5400",345.7,519.91,8.11,4.25,0],["Q5501",348.17,537.06,15.45,15.45,0],["R7303",348.79,585.69,4.64,2.32,0],["C2289",363.77,360.53,2.32,4.63,0],["C2212",367.46,360.53,2.32,4.63,0],["C2271",371.23,360.52,2.32,4.63,0],["C2208",376.2,366.66,3.86,7.72,0],["TP2204",376.35,359.28,1.8,1.8,0],["L2201",376.19,376.51,4.63,8.11,0],["L2200",376.21,386.04,4.63,8.11,0],["C2288",366.89,392.2,2.32,4.63,0],["C2278",363.37,392.78,2.32,4.63,0],["C2204",373.9,393.39,7.72,3.86,0],["L1805",360.29,408.43,15.45,9.27,0],["C1832",372.6,407.64,4.79,2.47,0],["C1811",366.35,431.59,4.79,2.47,0],["L1804",358.57,422.04,15.45,12.36,0],["L1803",358.87,439.51,15.45,9.27,0],["C1806",372.04,449.04,2.47,4.79,0],["C1804",376.24,449.53,2.47,4.79,0],["C1803",380.47,453.38,2.47,4.79,0],["L1802",360.25,451.67,15.45,9.66,0],["C1737",372.07,471.58,13.13,6.95,0],["C1709",374.45,460.93,5.02,8.11,0],["C1713",367.62,462.5,5.02,8.11,0],["R1899",374.74,481.77,4.63,2.32,0],["R1808",374.74,493.49,4.63,2.32,0],["R7302",374.79,489.62,4.63,2.32,0],["C5200",374.8,485.71,4.79,2.47,0],["C1768",374.63,478.01,5.1,2.78,0],["C5410",374.68,508.61,4.63,2.32,0],["C5402",374.68,504.75,4.63,2.32,0],["C1802",374.74,497.23,4.79,2.47,0],["C5202",374.68,501.08,4.79,2.47,0],["TP5201",381.04,498.02,1.8,1.8,0],["R5507",370.1,521.81,2.32,4.63,0],["C5520",375.74,526.43,3.86,7.72,0],["C5411",366.19,522.4,2.47,4.79,0],["C5414",367.42,530.18,8.88,5.02,0],["C5409",374.87,515.75,4.63,8.5,0],["R6502",371.34,554.04,4.63,2.32,0],["R5405",368.23,539.68,15.68,9.81,0],["C6501",371.39,568.65,4.63,2.32,0],["C6502",371.34,561.31,4.63,2.32,0],["C6503",371.36,565.01,4.63,2.32,0],["R6501",371.25,557.61,4.63,2.32,0],["CR5424",380.38,559.84,7.72,12.36,0],["C5422",380.31,586.45,5.02,8.88,0],["TP7309",362.87,585.63,6,6,0],["TP7301",380.81,573.82,6,6,0],["R2213",393.9,349.25,4.63,2.32,0],["CR2202",386.75,349.24,4.79,2.47,0],["J2200",392.83,341,16,9,0],["C0919",390.5,363.38,4.79,2.47,0],["C0915",390.9,370.7,5.02,8.88,0],["C0916",397.22,363.61,4.63,8.5,0],["L0905",390.28,384.35,6.95,13.13,0],["C0912",398.47,391.97,5.1,2.78,0],["C1817",393.25,406.28,2.78,5.1,0],["C1805",389.48,406.26,2.32,4.63,0],["R1807",385.53,406.29,2.32,4.63,0],["U1801",387.81,427.51,33.98,34.76,0],["C1821",381.44,447.59,5.1,2.78,0],["C1818",395.53,447.59,5.1,2.78,0],["C1835",390.9,453.96,13.13,6.95,0],["C1819",388.78,447.59,4.63,2.32,0],["U6001",396.3,468.41,17.68,19.04,0],["C6039",383.15,464.06,4.63,2.32,0],["C6038",382.98,460.34,4.79,2.47,0],["C6011",383.61,471.11,5.02,8.88,0],["C6013",402.15,487.16,6.95,13.13,0],["C6009",382.26,478.27,4.63,2.32,0],["L6001",388.39,487.73,15.45,12.36,0],["C0903",391.05,514.75,2.78,5.1,0],["L0900",390.31,530.59,4.63,2.32,0],["C0904",390.05,523.43,5.02,8.88,0],["C0905",395.32,539.38,2.32,4.63,0],["R0903",400.48,541.31,4.63,2.32,0],["C0901",391.25,535.74,2.78,5.1,0],["C0902",400.47,537.55,5.1,2.78,0],["J0129",416,340.23,16.22,15.45,0],["L0904",411.27,363.37,15.45,9.27,0],["U0901",407.37,379.72,22.55,18.77,0],["L0903",414.31,392.71,2.32,4.63,0],["C0913",407.14,392.97,8.88,5.02,0],["C0910",419.48,392.8,5.1,2.78,0],["C0911",421.27,383.8,2.78,5.1,0],["C1834",409.91,412,6.95,13.13,0],["C1814",400.47,406.47,8.5,4.63,0],["L1806",420.25,411.68,9.27,15.45,0],["C1831",408.83,427.96,2.47,4.79,0],["L1807",408.41,451.58,15.45,9.27,0],["C1810",407.36,441.92,2.47,4.79,0],["L1808",418.51,435.04,12.36,15.45,0],["C1836",421.79,452.81,6.95,13.13,0],["C6040",409.24,459.37,4.63,2.32,0],["L6003",414.6,473.85,12.74,6.56,0],["L6002",414.6,465.35,12.74,6.56,0],["C6015",416.21,491.14,13.13,6.95,0],["C6012",408.26,480.93,2.32,4.63,0],["L0901",398.69,506.62,13.13,6.95,0],["C0900",419.9,506.5,2.47,4.79,0],["C0906",412.43,507.22,8.88,5.02,0],["U0900",403.3,523.65,18.77,22.55,0],["L0902",419.24,527.83,9.27,15.45,0],["C0909",420.36,540.46,2.47,4.79,0],["C0908",413.02,539.99,8.5,4.63,0],["J5400",409.05,574.65,38.62,20.08,0],["C5469",405.39,588.99,4.64,2.32,0],["R5425",418.83,588.51,4.63,2.32,0],["CR5455",412.17,588.5,4.71,2.39,0],["L0110",430.07,344.4,2.32,4.63,0],["C0122",428.53,349.97,4.63,2.32,0],["L0111",430.07,337.76,2.32,4.63,0],["C0918",423.3,363.14,4.79,2.47,0],["C0917",423.68,370.1,4.63,8.5,0],["C0914",423.06,389.05,4.63,2.32,0],["R0905",425.05,383.79,2.32,4.64,0],["C0300",440.72,410.13,1.55,3.09,0],["L0319",441.68,423.45,1.54,3.09,0],["C0328",441.29,442.31,1.55,3.09,0],["C6069",424.69,466.24,2.32,4.63,0],["C6068",424.75,474.39,2.32,4.63,0],["C6016",418.42,482.41,13.13,6.95,0],["C1888",426.72,490.87,2.47,4.79,0],["C0907",419.4,513.51,8.5,4.63,0],["R0700",440.04,545.16,2.32,4.63,0],["CR5404",425.82,588.51,4.79,2.47,0],["TP7304",437.85,588.33,6,6,0],["TP5415",437.24,574.73,1.8,1.8,0],["C1910",460.87,318.79,3.09,1.55,0],["R1915",447.22,336.25,2.32,4.63,0],["C1920",447.24,322.5,2.47,4.79,0],["L1902",447.14,329.2,2.32,4.63,0],["C1916",447.19,344.08,2.32,4.63,0],["C1914",445.09,357.43,4.63,2.32,0],["R1910",446.86,351.97,2.32,4.63,0],["C1918",459.09,363,1.55,3.09,0],["C1919",455.75,363.82,2.32,4.63,0],["C2022",443.63,370.7,2.32,4.63,0],["C2023",447.32,370.7,2.32,4.63,0],["C1913",451.88,363.82,2.47,4.79,0],["L2023",452.58,370.55,2.32,4.63,0],["C2025",457.81,371.97,4.63,2.32,0],["U2000",453.46,385.8,15.45,22.4,0],["L2020",442.65,392.37,2.32,4.63,0],["C2024",442.65,385.03,2.32,4.63,0],["L2021",442.65,378.08,2.32,4.63,0],["S0301",450.83,412.57,15.45,15.45,0],["C2133",458.48,430.47,1.55,3.09,0],["L0320",447.48,423.46,1.55,3.09,0],["C0319",454.04,423.46,1.55,3.09,0],["L0316",451.34,423.46,1.55,3.09,0],["C0327",444.58,423.46,1.54,3.09,0],["FL0306",443.03,432.72,6.18,12.36,0],["FL0304",452.5,432.92,6.18,12.36,0],["L0318",446.69,442.31,1.55,3.09,0],["C0310",456.94,442.57,1.54,3.09,0],["C0321",454.23,442.57,1.54,3.09,0],["C0326",443.99,442.31,1.55,3.09,0],["L0317",451.34,442.57,1.55,3.09,0],["C0453",447.49,465.78,1.54,3.09,0],["L0455",460.5,468.86,1.55,3.09,0],["C0455",456.43,473.25,4.63,2.32,0],["C0456",449.13,473.26,4.63,2.32,0],["L0453",447.5,460.79,1.54,3.09,0],["S0402",453.96,464.8,8.5,11.59,0],["C0513",449.69,482.5,3.09,1.54,0],["R0705",449.35,485.82,4.63,2.32,0],["L0700",456.27,485.91,4.63,2.32,0],["FL0517",457.29,479.47,8.5,6.95,0],["L0502",449.69,479.71,3.09,1.55,0],["C0726",442.21,520.63,4.63,2.32,0],["C0733",442.21,533.76,4.63,2.32,0],["L0710",442.23,530.12,4.63,2.32,0],["C0725",442.21,524.49,4.63,2.32,0],["C0718",443.59,545.1,2.32,4.63,0],["C0711",440.83,539.55,4.63,2.32,0],["C0712",443.55,551.78,2.32,4.63,0],["C0722",443.48,558.49,2.32,4.63,0],["C0701",450.67,559.35,2.32,4.63,0],["C0720",455.62,559.72,2.32,4.63,0],["L0702",447.07,559.19,2.32,4.63,0],["TP5412",449.22,581.13,1.8,1.8,0],["J0109",459.06,264.77,16,9,0],["L0123",465.47,286.32,4.63,2.32,45],["R0117",470.06,291.75,2.32,4.63,0],["R6002",478.86,298.28,2.32,4.63,0],["L1930",477.8,315.46,4.63,2.32,0],["L0122",472.17,298.71,2.32,4.63,0],["J0110",456.51,297.35,15.45,16.22,45],["L1901",477.79,326.72,4.63,2.32,0],["R1939",475.86,332.12,2.32,4.63,0],["R1913",477.79,318.99,4.63,2.32,0],["C1905",477.79,322.85,4.63,2.32,0],["U1901",461.57,340.33,23.17,38.62,0],["R1917",475.86,339.07,2.32,4.63,0],["C1909",475.86,355.68,2.32,4.63,0],["L2022",463.84,373.56,2.32,4.63,0],["R1907",464.15,363.48,2.32,4.63,0],["L2006",469.58,373.87,4.63,2.32,0],["L1915",467.91,363.46,2.32,4.63,0],["C2004",473.8,392.48,1.54,3.09,0],["C2005",476.61,392.45,1.54,3.09,0],["C2021",464.74,379.51,3.09,1.54,0],["C2020",463.54,383.52,1.55,3.09,0],["C2013",471.15,379.07,2.32,4.63,0],["C2027",465.08,391.8,4.63,2.32,0],["L2015",469.6,384.35,4.63,2.32,0],["L2027",465.08,388.13,4.63,2.32,0],["L2026",465.08,395.51,4.63,2.32,0],["L2007",481.8,393.17,2.32,4.63,0],["L0309",467.86,410.6,1.55,3.09,0],["C0313",463.75,409.46,3.09,1.55,0],["C0318",461.57,415.73,3.09,1.55,0],["C0512",467.17,405.69,3.09,1.55,0],["L0513",466.98,415.54,3.09,1.54,0],["S0515",477.79,412.45,15.45,15.45,0],["L0310",461.57,418.63,3.09,1.55,0],["L2122",478.39,432.68,1.55,3.09,0],["C0588",479.29,422.82,3.09,1.55,0],["L0590",474.04,422.2,3.09,1.55,0],["L2135",478.42,427.02,1.55,3.09,0],["C0522",467.41,419.41,1.55,3.09,0],["S2100",468.44,432.32,15.45,15.45,0],["L2102",469.47,442.38,3.09,1.54,0],["L2134",462.87,443.04,1.54,3.09,0],["L2139",478.48,440.07,1.54,3.09,0],["C2140",465.63,443.07,1.55,3.09,0],["C2141",474.45,442.36,3.09,1.54,0],["S0403",476.01,462.1,8.5,8.5,0],["C0461",463.46,468.88,1.54,3.09,0],["C0460",463.46,466.41,1.54,3.09,0],["C0459",467.36,458.78,3.09,1.55,0],["L0705",470.81,473.12,4.63,2.32,0],["C0454",462.14,462.39,3.09,1.54,0],["C0515",463.93,474.27,1.55,3.09,0],["L0454",462.14,459.67,3.09,1.54,0],["C0731",471.61,478.78,2.32,4.63,0],["C0723",469.64,476.81,4.63,2.32,0],["C0700",463.29,485.91,4.63,2.32,0],["L0707",478.37,485.92,4.63,2.32,0],["L0515",463.91,479.26,1.55,3.09,0],["U0700",471.33,522.06,50.2,66.42,0],["C0705",477.67,559.32,2.78,5.1,0],["C0707",469.95,559.32,2.32,4.63,0],["C0719",481.5,559.32,2.32,4.63,0],["C0706",473.81,559.32,2.32,4.63,0],["R5406",464.12,572.03,4.63,2.32,0],["Q5401",470.74,574.16,4.52,7.61,0],["CR0701",462.61,559.29,7.72,4.63,0],["CR5454",464.1,575.63,4.71,2.39,0],["C0189",480.14,576.87,2.32,4.63,0],["L0128",480.15,583.72,2.32,4.63,0],["TP5403",461.33,587.46,1.8,1.8,0],["J0112",488.22,259.52,16,9,90],["C6059",493.53,290.36,4.63,2.32,0],["C6063",481.1,290.31,4.63,2.32,0],["C0119",489.84,278.42,2.32,4.63,0],["R6065",481.04,285.53,7.72,3.86,0],["R6066",493.62,285.5,7.72,3.86,0],["L0113",493.36,278.42,2.32,4.63,0],["C0151",496.87,278.42,2.32,4.63,0],["L0118",500.39,278.42,2.32,4.63,0],["R6001",495.78,298.57,2.32,4.63,0],["C2137",499.34,316.97,4.63,2.32,0],["L2137",499.34,313.11,4.63,2.32,0],["L1931",488.52,311.79,4.63,2.32,0],["C1930",481.39,311.79,4.63,2.32,0],["S1901",486.29,318.61,8.5,8.5,0],["C1929",493.22,317.3,2.32,4.63,0],["C2116",488.14,334.55,4.64,2.32,0],["C2114",488.17,326.24,4.63,2.32,0],["C2113",488.17,329.89,4.63,2.32,0],["L2109",499.09,320.83,4.63,2.32,0],["C2117",488.14,338.07,4.64,2.32,0],["C2130",488.35,352.92,4.63,2.32,0],["R2101",488.22,342.94,4.63,2.32,0],["L2131",488.35,348.99,4.63,2.32,0],["L2130",488.3,356.69,4.63,2.32,0],["C2006",491.63,376.21,1.54,3.09,0],["C2010",496.78,370.33,4.63,2.32,0],["L2002",496.78,374.04,4.63,2.32,0],["L2008",496.78,366.5,4.63,2.32,0],["U2002",481.69,378.14,15.45,22.4,0],["C2007",492.48,380.24,3.09,1.55,0],["C2000",497.64,381.74,3.09,1.55,0],["C2001",497.68,378.91,3.09,1.54,0],["C2014",485.57,393.19,2.32,4.63,0],["L2004",498.44,392.58,2.32,4.63,0],["L2013",491.12,394.8,4.63,2.32,0],["L2012",493.28,384.99,4.63,2.32,0],["C2009",493.28,388.85,4.63,2.32,0],["S1900",498.06,414.57,8.5,8.5,0],["L0595",487.67,411.64,1.55,3.09,0],["C0587",487.67,406.42,1.55,3.09,0],["C1900",496.9,408.09,3.09,1.55,0],["R1906",491.41,417.01,1.55,3.09,0],["R1905",491.42,406.99,1.55,3.09,0],["R1904",491.41,412.05,1.55,3.09,0],["L2121",487.7,433.3,3.09,1.54,0],["C2143",482.5,428.18,3.09,1.54,0],["C2134",482.71,433.32,3.09,1.54,0],["C1907",492.48,430.27,1.54,3.09,0],["C1901",492.52,425.15,1.55,3.09,0],["R1902",497.04,421.26,3.09,1.54,0],["R1900",497.55,425.13,1.55,3.09,0],["R1901",500.26,429.66,1.54,3.09,0],["C1915",491.25,421.19,3.09,1.55,0],["C2145",495.56,440.51,1.55,3.09,0],["L2138",501.25,440.51,1.55,3.09,0],["C2144",498.54,440.5,1.55,3.09,0],["FL2105",487.14,439.87,12.36,6.18,0],["L0450",494.25,466.28,2.32,4.63,0],["C0452",492.72,459.93,4.63,2.32,0],["C0729",489.15,464.38,4.63,2.32,0],["C0708",485.59,464.38,4.63,2.32,0],["L0709",486.64,469.32,4.63,2.32,0],["C0737",483.62,462.41,2.32,4.64,0],["S0401",499.5,462.79,5.41,8.5,0],["C0717",499.07,493.18,2.32,4.64,0],["L0726",494.52,485.95,4.63,2.32,0],["C0728",485.29,485.9,4.63,2.32,0],["FL0702",481.03,477.45,12.36,9.27,0],["L0729",499.06,525.59,2.32,4.63,0],["C0703",492.12,557.98,4.63,2.32,0],["C0704",497.83,559.32,2.32,4.63,0],["J0106",493.62,580.44,16.22,15.45,0],["J0113",511.78,268.4,15.45,16.22,45],["R0104",518.51,282.93,2.32,4.63,0],["R0100",514.66,282.92,2.32,4.63,0],["J0143",506.3,292.35,16,9,90],["C2111",506,318.32,2.32,4.63,0],["C2109",512.05,320.6,4.63,2.32,0],["R2103",518.34,327.49,2.32,4.63,0],["C2108",518.34,338.3,2.32,4.63,0],["U2001",508.49,377.53,15.45,22.4,0],["L2010",519.22,392.99,2.32,4.63,0],["C2002",503.26,392.91,2.32,4.63,0],["C2003",506.79,392.91,2.32,4.63,0],["L2003",511.98,392.96,2.32,4.63,0],["C2015",515.58,392.96,2.32,4.63,0],["L0311",508.95,405.74,3.09,1.55,0],["C0301",521.7,416.4,1.54,3.09,0],["C0314",521.7,410.42,1.54,3.09,0],["C1908",503.43,408.1,3.09,1.55,0],["C0305",519.15,405.74,3.09,1.55,0],["C1927",504.51,416.98,1.54,3.09,0],["C0315",514.01,405.76,3.09,1.55,0],["C1903",504.54,411.99,1.55,3.09,0],["S0300",513.88,412.31,11.59,8.5,0],["C1906",504.32,428.1,1.55,3.09,0],["C1917",503.5,421.24,3.09,1.54,0],["C0404",516.23,420.52,2.32,4.63,0],["C0403",509.12,420.52,2.32,4.63,0],["L0401",512.67,420.52,2.32,4.63,0],["C1902",503.49,424,3.09,1.55,0],["FL0401",520.47,442.34,15.45,19.31,0],["L0155",515.42,454.66,4.63,2.32,0],["C0451",499.84,469.48,4.63,2.32,0],["L0107",513.67,459.84,2.32,4.63,0],["C0713",502.62,493.21,2.32,4.64,0],["C0332",517.3,493.88,4.63,2.32,0],["L0322",517.47,490.2,4.63,2.32,0],["L0727",501.16,486.01,4.63,2.32,0],["FL0701",496.65,478.03,13.9,10.81,0],["R0701",500.99,498.34,4.63,2.32,0],["C0709",500.91,514.64,4.63,2.32,0],["C0736",500.95,507.2,4.63,2.32,0],["C0735",500.95,510.8,4.63,2.32,0],["C0732",500.88,533.83,4.63,2.32,0],["C0710",500.91,518.51,4.63,2.32,0],["C0312",519.18,523.54,2.32,4.63,0],["C0730",502.73,525.58,2.32,4.63,0],["L0725",500.85,546.28,4.63,2.32,0],["L0703",500.93,537.38,4.63,2.32,0],["C0727",500.85,542.65,4.63,2.32,0],["C0190",505.41,571.06,3.09,1.54,0],["R0119",506.61,574.9,1.55,3.09,0],["R0120",509.82,571.87,2.32,4.63,0],["C0188",507.86,578.78,3.09,1.55,0],["J0142",533.29,273.03,16,9,-45],["C0184",528.14,280.93,4.63,2.32,45],["C0187",530.72,283.42,2.32,4.63,45],["C0104",524.3,290.24,3.86,7.72,0],["L0124",525.61,278.46,2.32,4.63,45],["C0123",524.36,298.82,2.32,4.63,0],["C0185",533.86,326.82,2.32,4.63,0],["C0186",533.89,334.13,2.32,4.63,0],["C2115",519.88,322.08,4.63,2.32,0],["C2107",519.88,332.9,4.63,2.32,0],["C0120",533.92,319.96,2.32,4.63,0],["A0103",535.99,343.87,2.32,4.63,0],["R2100",519.86,357,4.63,2.32,0],["L2108",519.86,353.36,4.63,2.32,0],["R2214",534.22,367.68,2.32,4.63,0],["C0715",520.22,368.54,4.63,2.32,0],["CR2203",534.24,360.53,2.47,4.79,0],["RT0700",520.31,372.16,4.63,2.32,0],["L2107",519.86,360.69,4.63,2.32,0],["L2000",520.36,376.99,4.63,2.32,0],["L2011",520.36,384.1,4.63,2.32,0],["C2011",520.36,380.54,4.63,2.32,0],["R0401",531.04,437.05,2.32,4.63,0],["R0102",538.44,442.89,4.63,2.32,0],["C0405",531.14,445.05,2.32,4.63,0],["C0406",531.27,451.8,2.32,4.63,0],["J0102",524.99,470.4,16.22,15.45,0],["L0321",527.11,488.38,2.32,4.63,0],["C0331",528.86,494.06,4.63,2.32,0],["L0306",534.7,491.39,2.32,4.63,0],["FL0302",521.34,506.4,19.31,15.45,0],["C0333",525.16,528.62,4.63,2.32,0],["C0316",520.97,518.22,4.63,2.32,0],["L0300",523.34,523.49,2.32,4.63,0],["J0301",523.75,546.07,15.45,15.45,0],["J0141",547.69,324.78,15.45,16.22,0],["J0144",547.69,345.64,16,9,0],["J2201",547.69,366.1,16,9,0],["J0124",545.76,390.44,15.45,16.22,0],["J0125",548.46,451.45,16,9,0],["A0198",546.59,459.82,4.63,2.32,0],["C0125",539.94,459.82,4.63,2.32,0],["C0109",553.4,459.82,4.63,2.32,0],["J0123",548.46,468.06,16,9,0],["C0329",540.01,493.1,4.63,2.32,0],["L0323",545.28,491.28,2.32,4.63,0],["J0132",548.46,481.19,16,9,0],["J0300",545.37,510.54,15.45,15.45,0]],Kl=[["C7600",113.89,349.34,4.64,2.32,0],["FL7600",115.24,361.47,19.31,15.45,0],["A7605",114.73,373.45,4.63,2.32,0],["A7606",121.45,373.43,4.63,2.32,0],["J7604",116.67,328.2,16,9,0],["J7600",117.3,378.9,14.4,14.4,0]],df=[[[[515.4,358.35],[515.87,361.03],[516.49,362.35],[517.36,363.57],[518.41,364.58],[519.64,365.4],[521,365.97],[522.48,366.29],[550.81,366.31],[552.71,365.88],[554.44,365.01],[555.65,364.04],[556.86,362.51],[557.68,360.71],[558.05,358.32],[558.05,301.52],[557.74,299.32],[556.97,297.51],[555.76,295.92],[554.22,294.69],[552.44,293.87],[550.48,293.51],[522.93,293.51],[520.97,293.88],[519.16,294.72],[517.91,295.69],[516.64,297.24],[515.66,299.5],[515.39,301.52]],[[520.68,359.11],[520.67,301.6],[520.98,300.27],[522.01,299.17],[523.36,298.77],[549.93,298.77],[551.35,299.12],[552.42,300.19],[552.78,301.61],[552.82,358.46],[552.55,359.68],[551.61,360.73],[550.37,361.12],[523.07,361.12],[522.05,360.85],[521.12,360.07]]],[[[500.26,510.89],[500.4,512.7],[500.92,514.71],[501.5,516.06],[502.62,517.84],[504.04,519.39],[505.7,520.64],[507.01,521.34],[508.99,522.03],[511.78,522.37],[535.05,522.37],[538.2,521.92],[540.81,520.81],[543.04,519.12],[544.46,517.46],[545.77,514.99],[546.46,512.25],[546.49,489.99],[546.08,487.84],[544.98,485.28],[543.27,483.04],[541.1,481.29],[539.14,480.32],[536.42,479.65],[511.09,479.58],[508.26,480.11],[506.22,480.99],[503.92,482.65],[502.46,484.3],[501.34,486.2],[500.46,488.91],[500.26,491.09]],[[506.3,491.15],[506.66,489.15],[507.61,487.53],[509.08,486.32],[511.01,485.66],[535.27,485.62],[536.75,485.89],[538.1,486.56],[539,487.32],[539.78,488.38],[540.25,489.48],[540.47,490.66],[540.49,511.1],[540.21,512.58],[539.54,513.94],[538.66,514.94],[537.57,515.69],[536.31,516.17],[535.09,516.32],[511.53,516.32],[510.04,516.04],[508.69,515.37],[507.8,514.61],[507.09,513.67],[506.6,512.62],[506.34,511.48]]],[[[38.02,319.18],[38,356.07],[38.21,358.28],[38.84,360.46],[39.84,362.43],[41.19,364.18],[42.87,365.67],[44.19,366.51],[45.55,367.15],[48.02,367.9],[49.55,369.14],[52.91,369.27],[53.31,369.74],[53.55,371.09],[54.7,371.61],[55.48,371.48],[56.97,370.1],[57.75,370.17],[60.67,373.09],[60.81,373.61],[60.45,374.45],[60.52,375.04],[62.27,376.35],[62.85,377.75],[62.77,381.13],[62.3,382.05],[61.12,383.15],[61.03,385.06],[61.25,385.68],[62.54,386.92],[62.87,388.19],[62.89,479.2],[63.44,482.12],[64.35,484.24],[66.1,486.65],[69.23,489.24],[69.64,489.98],[69.78,490.9],[69.63,491.73],[69.14,492.56],[66.48,494.67],[64.65,496.94],[63.44,499.56],[62.96,501.76],[62.87,557.22],[63.11,559.66],[63.78,562.12],[65.83,565.14],[82.92,582.26],[84.87,583.85],[87.59,585.16],[90.63,585.75],[139.08,585.75],[141.97,585.21],[144.09,584.3],[146.5,582.54],[149.1,579.41],[149.85,579],[150.78,578.86],[151.61,579.03],[152.42,579.52],[154.38,582.03],[156.7,583.94],[159.37,585.19],[162.33,585.76],[306.86,585.74],[308.83,585.38],[310.68,584.67],[312.36,583.65],[313.83,582.32],[314.68,581.27],[315.65,579.62],[316.87,576.12],[317.9,574.1],[319.35,572.18],[320.65,570.94],[322.51,569.63],[324.69,568.63],[327.04,568.03],[328.83,567.87],[331.1,568.01],[333.43,568.59],[335.76,569.66],[337.14,570.59],[338.9,572.21],[340.36,574.16],[341.36,576.15],[342.67,579.84],[344.17,582.07],[345.57,583.42],[347.23,584.52],[349.03,585.27],[351,585.7],[456.62,585.77],[459.41,585.37],[461.75,584.38],[463.78,582.84],[465.38,580.84],[466.42,578.58],[466.84,576.65],[466.86,565.11],[466.32,562.71],[465.5,560.93],[464,558.95],[462.5,557.67],[459.73,556.29],[457.2,555.81],[427.27,555.79],[425.59,555.64],[424.65,555.4],[422.44,554.4],[421.15,553.43],[419.27,550.96],[418.66,549.52],[418.25,546.79],[418.25,484.74],[418.44,482.87],[419.24,480.59],[420.34,478.93],[428.87,470.3],[430.58,467.71],[431.36,465.6],[431.67,464.04],[431.77,459.25],[432.22,452.29],[433.06,450.45],[434.14,449.01],[435.67,447.69],[439.24,445.39],[440.74,443.83],[441.96,441.98],[442.8,439.99],[443.27,437.84],[443.35,432.59],[443.21,430.68],[442.39,427.83],[441.38,425.96],[440.48,424.77],[439.43,423.7],[437.74,422.42],[435.05,421.18],[433.61,420.82],[431.5,420.63],[404.84,420.63],[403.23,420.49],[400.49,419.53],[397.61,417.39],[395.72,416.3],[392.96,415.42],[389.63,415.1],[388.75,414.64],[388.1,413.86],[387.8,412.86],[387.96,411.7],[389.83,409.25],[390.91,407.37],[391.63,405.31],[391.97,403.12],[391.99,331.35],[391.52,328.05],[389.03,323.83],[385.69,321.05],[381.43,319.8],[329.01,319.8],[328.07,319.45],[281.04,319.45],[279.28,319.57],[277.1,320.1],[274.99,321.06],[273.09,322.43],[264.31,331.18],[262.37,333.73],[261.45,335.79],[261.04,337.34],[260.85,338.95],[261.08,339.91],[260.79,343.28],[260.34,345.46],[259.64,347.01],[256.24,352.96],[255.65,354.41],[255.13,356.68],[255.02,361.02],[254.83,361.81],[253.88,362.97],[252.43,363.41],[251.44,363.21],[250.59,362.65],[233.93,345.96],[233.12,344.85],[231.67,340.61],[231.26,338.57],[230.77,337.19],[229.32,334.68],[227.84,333.06],[226.65,332.1],[224.78,331.03],[222.72,330.31],[219.78,329.95],[170.74,329.98],[168.46,330.35],[165.68,331.48],[163.79,332.8],[160.96,335.38],[158.34,336.58],[156.46,336.88],[150.21,336.9],[147.21,336.46],[144.1,334.97],[143.03,334.11],[141.61,332.49],[140.43,330.34],[139.75,327.68],[139.51,318.05],[138.97,315.91],[138.03,313.91],[136.75,312.12],[134.61,310.19],[132.69,309.08],[129.96,308.22],[127.74,308.01],[119.22,308],[118.41,307.81],[117.14,307.06],[112.82,307.04],[112.23,306.57],[112,305.09],[111.26,304.67],[110.09,304.65],[109.57,304.89],[109.28,305.38],[109.2,306.54],[108.7,307.01],[104.53,307.04],[103.88,306.54],[103.67,304.89],[102.86,304.46],[102.33,304.55],[101.93,304.9],[101.74,306.5],[101.27,306.99],[96.86,307.05],[95.78,306.76],[94.45,307.69],[93.41,308],[48.7,308.08],[46.59,308.48],[44.55,309.28],[42.7,310.44],[41.11,311.9],[39.79,313.64],[39.07,314.99],[38.36,317.03]],[[156.43,496.83],[156.88,494.74],[157.96,492.92],[179.05,471.73],[180.73,469.34],[181.92,466.66],[182.55,463.91],[182.68,461.94],[182.69,406.56],[182.85,405.71],[183.33,404.88],[183.96,404.32],[184.78,403.97],[257.18,404],[258.94,404.58],[260.37,405.54],[271.16,416.31],[272.71,417.66],[275.9,419.46],[278.46,420.22],[280.28,420.46],[391.08,420.5],[392.46,420.72],[393.84,421.25],[396.6,423.32],[398.86,424.61],[400.51,425.24],[403.03,425.79],[431.38,425.9],[433.14,426.12],[434.64,426.72],[435.85,427.57],[436.79,428.6],[437.58,430],[438.05,431.97],[438.09,435.92],[438.64,437.46],[438.39,438.97],[437.54,440.59],[436.44,441.85],[435.36,442.45],[433.93,442.59],[432.12,443.74],[430.18,445.52],[428.59,447.64],[427.17,450.74],[426.6,453.35],[426.54,454.61],[427.13,455.78],[427.27,456.62],[427.24,463.06],[426.68,465.4],[425.91,466.67],[424.14,467.62],[415.85,476.1],[414.03,479.3],[413.1,482.8],[412.98,546.82],[413.23,549.48],[414.34,552.91],[415.67,555.16],[416.82,556.56],[418.15,557.81],[420.31,559.28],[423.67,560.62],[427.2,561.06],[455.95,561.06],[457.79,560.55],[459.4,561.03],[461.17,562.55],[462.11,564.45],[462.1,565.39],[461.64,566.74],[461.64,574.85],[462.1,576.17],[462.05,577.38],[461.38,578.72],[460.33,579.89],[458.93,580.77],[457.85,581.02],[455.96,580.5],[352.89,580.5],[351.61,580.97],[350.67,581.02],[348.76,580.18],[347.19,578.63],[346.73,577.48],[346.8,575.84],[345.38,572.3],[343.5,569.47],[341.12,567.02],[338.37,565.07],[335.28,563.65],[331.99,562.81],[328.63,562.59],[326.31,562.8],[323.02,563.62],[319.96,565.01],[317.2,566.94],[315.52,568.55],[313.47,571.23],[312.38,573.22],[310.99,577.12],[310.23,578.43],[308.58,579.82],[306.53,580.47],[163.12,580.5],[161.33,580.27],[159.43,579.42],[157.89,578.03],[156.86,576.23],[156.43,574.21]],[[263.98,348.43],[264.64,346.79],[265.21,344.29],[265.31,343.04],[264.95,341.82],[265.04,340.81],[266.05,339.24],[266.47,337.42],[267.23,335.9],[276.55,326.41],[277.96,325.45],[279.7,324.85],[281.05,324.72],[327.77,324.72],[328.24,324.49],[328.62,323.7],[329.16,323.5],[380.86,323.5],[383.87,324.36],[386.03,326.11],[386.44,326.76],[386.47,327.3],[385.98,328.21],[386.54,329.83],[386.72,331.32],[386.72,402.33],[386.54,403.93],[386.09,405.23],[385.05,406.8],[383.7,407.96],[382.01,408.75],[380.13,409.04],[282.9,409.04],[281.48,408.9],[280.02,408.41],[278.1,407.06],[262.24,391.19],[261.17,389.77],[260.53,388.2],[260.31,386.43],[260.33,357.66],[261,355.16],[261.14,353.5]],[[250.12,395.01],[252.37,392.06],[253.1,391.46],[254.28,391.14],[255.35,391.34],[256.33,392.05],[258.26,394.77],[258.57,395.95],[258.36,397.03],[257.63,398.02],[256.48,398.56],[252.51,398.61],[251.5,398.4],[250.4,397.51],[249.94,396.3]],[[43.27,319.93],[43.74,317.47],[45.04,315.42],[46.99,313.96],[49.33,313.32],[105.59,313.29],[107.61,312.67],[128.66,312.71],[130.33,313.36],[132.26,315.06],[133.3,316.29],[133.97,317.62],[134.4,319.54],[134.95,320.47],[135.15,321.28],[135.14,325.16],[134.41,326.98],[134.66,329.34],[135.5,332.23],[137.52,336.03],[137.75,337.9],[138.29,338.32],[140.07,338.6],[143.41,340.66],[146.24,341.68],[149.47,342.15],[150.87,341.53],[151.66,341.4],[154.9,341.45],[156.58,342.15],[159.6,341.71],[161.37,341.11],[163.77,339.85],[168.31,336.06],[169.51,335.54],[171.01,335.25],[219.77,335.22],[221.9,335.56],[224.02,336.73],[224.77,337.42],[225.58,338.57],[226.21,340.09],[226.71,343.08],[227.52,345.58],[228.35,347.24],[229.89,349.35],[246.49,366],[248.01,366.74],[248.81,367.74],[249.43,369.76],[248.85,371.66],[248.85,385.82],[248.51,387.88],[247.69,389.55],[246.48,390.88],[244.89,391.87],[242.98,392.39],[192.11,392.43],[190.52,392.8],[182.31,392.81],[179.03,393.97],[176.87,395.32],[175.51,396.49],[173.83,398.46],[172.52,400.73],[171.66,403.2],[171.26,405.78],[171.23,460.59],[170.99,462.43],[170.41,463.86],[169.56,465.06],[151.89,482.75],[151.25,484.14],[150.31,484.99],[149.12,485.51],[148.11,485.69],[146.18,485.12],[74.84,485.12],[72.66,484.77],[70.93,483.89],[69.46,482.45],[68.5,480.62],[68.15,478.81],[68.14,408.06],[67.47,406.63],[67.33,405.8],[67.31,384.71],[67.49,383.74],[68.11,382.65],[68.34,380.77],[69.26,379.64],[70.53,379.18],[123.09,379.17],[125.16,379.01],[126.75,378.65],[129.77,377.36],[131.74,375.95],[133.41,374.23],[134.76,372.19],[135.43,370.69],[135.27,369.39],[135.27,358.14],[135.46,357.16],[136.34,355.66],[136.34,340.45],[136.02,339.9],[135.42,339.68],[134.16,339.93],[132.61,339.7],[132.16,339.92],[131.88,340.36],[131.76,367.06],[131.22,369.14],[130.2,371],[128.75,372.58],[127.08,373.7],[125.08,374.44],[123.15,374.67],[92.13,374.67],[90.72,375.34],[89.87,375.48],[77.22,375.48],[76.39,375.33],[75.09,374.67],[69.52,374.62],[68.6,374.24],[67.88,373.54],[66.61,370.5],[64.71,367.65],[63.45,366.36],[61.38,364.81],[59.01,363.64],[55.68,362.81],[54.38,362.74],[52.65,363.46],[50.69,363.35],[49.56,362.73],[47.78,362.35],[46.28,361.62],[44.85,360.36],[43.94,358.96],[43.46,357.62],[43.27,356.09]],[[146.42,494.4],[145.98,493.43],[145.98,492.37],[146.46,491.3],[147.27,490.6],[148.79,490.21],[149.78,490.24],[150.74,490.66],[151.51,491.53],[151.82,492.52],[151.72,493.52],[151.24,494.8],[150.34,495.67],[149.36,496],[148.2,495.88],[147.34,495.38]],[[67.42,506.82],[68.12,505.11],[68.33,501.64],[69.18,499.65],[70.09,498.51],[71.18,497.63],[72.49,496.98],[74.02,496.62],[121.63,496.57],[123.01,495.99],[123.74,495.88],[137.02,495.9],[141.01,497.13],[142.85,498.34],[143.8,499.45],[144.46,500.65],[144.82,501.84],[144.97,503.28],[144.97,573.9],[144.83,575.19],[144.47,576.39],[143.12,578.46],[142.16,579.29],[141.06,579.92],[139.67,580.37],[138.38,580.5],[91.97,580.5],[90.05,581.08],[88.63,580.75],[87.24,579.95],[86.24,578.13],[69.84,561.72],[68.99,560.53],[68.36,558.98],[68.14,557.2],[68.14,517.79],[67.41,515.82]]]],pf=[[[[162.26,468],[162.94,469.32],[163.06,470.1],[163.05,472.68],[162.48,474.28],[162.7,474.96],[163.25,475.28],[164.48,475.22],[165.46,475.51],[168.47,478.49],[173.29,480.87],[174.95,482.42],[176.31,484.66],[176.73,485.9],[177,487.56],[177.16,500.43],[178.02,502.83],[180.12,505.66],[180.31,506.81],[179.99,508.28],[180.71,509.61],[181.51,509.95],[182.16,509.79],[183.1,507.97],[184.36,507.11],[188.91,507],[190.07,507.28],[191.47,508.25],[197.17,508.15],[197.59,508.39],[198.05,509.09],[198.57,509.3],[199.13,509.17],[199.72,508.48],[200.23,508.29],[204.44,508.3],[204.85,508.51],[205.33,509.16],[205.84,509.35],[207.25,508.84],[208.28,508.81],[209.45,509.33],[210.62,510.6],[211.11,511.34],[212.15,513.9],[212.36,515.17],[212.4,538.72],[212.8,541.89],[213.96,544.82],[215.85,547.42],[218.3,549.45],[219.7,550.21],[221.88,551],[225.1,551.41],[286.21,551.42],[287.24,551.73],[288.04,552.4],[288.5,553.32],[288.72,554.8],[289.5,555.55],[290.25,555.64],[292.22,555.08],[294.37,555.65],[296.43,555.08],[298.57,555.66],[299.25,555.5],[299.77,555.04],[300.16,553.21],[300.68,552.3],[301.43,551.7],[302.42,551.42],[365.56,551.41],[366.6,551.63],[367.8,552.55],[368.3,552.7],[369.14,552.48],[373.56,552.48],[374.52,552.67],[375.92,551.69],[377.09,551.41],[417.95,551.41],[420.68,551.11],[422.92,550.39],[424.99,549.26],[427.65,547.07],[429.1,546.75],[430.55,547.32],[431.41,548.62],[431.6,556.9],[432.01,558.69],[432.75,560.35],[433.79,561.86],[437.33,565.94],[439.24,567.27],[441.4,568.11],[443.78,568.4],[498.61,568.4],[501.05,568.14],[503.03,567.5],[504.28,566.87],[505.91,565.7],[506.91,564.72],[508.1,563.14],[508.78,561.87],[509.43,560.01],[509.78,557.23],[509.73,460.61],[509.39,458.81],[508.48,456.68],[507.04,454.79],[504.34,452.6],[503.89,451.67],[503.85,450.5],[504.38,449.38],[506.56,447.09],[507.6,445.15],[508.16,442.91],[508.26,437.68],[508.69,435.49],[509.99,433],[512.26,430.76],[512.65,429.1],[513.16,428.2],[514.48,427.39],[517.41,427.03],[518.84,427.5],[519.9,428.81],[520.58,429.28],[521.9,429.15],[523.51,428.63],[525.48,427.48],[527.39,425.5],[528.47,423.49],[529.02,421.27],[529.08,381.53],[528.57,380.66],[527.23,379.58],[526.89,378.88],[526.77,378.08],[526.78,375.69],[526.96,374.93],[527.49,374.1],[528.86,373.02],[529.09,372.4],[529.09,314.56],[528.81,312.02],[528.15,309.96],[526.74,307.54],[524.75,305.51],[522.37,304.04],[519.65,303.18],[517.53,302.99],[494.34,302.99],[492.82,302.66],[488.75,302.67],[487.31,302.96],[486.04,302.67],[481.82,302.68],[480.39,302.99],[473.25,303.02],[470.42,303.7],[467.91,305.26],[463.49,309.52],[462.03,310.42],[460.42,311.02],[458.14,311.33],[449.95,311.38],[447.9,311.74],[445.92,312.48],[444.1,313.57],[442.49,315],[440.87,317.22],[440,319.19],[438.16,326.01],[438.37,327.74],[437.71,329.42],[437.68,333.19],[437.37,335.04],[436.75,336.67],[433.98,341.56],[433.24,343.79],[433.06,345.53],[433,354.5],[432.28,355.8],[430.9,356.51],[429.38,356.31],[426.82,354.23],[425.49,353.4],[423.36,352.49],[421.79,352.1],[419.47,351.89],[398.16,351.87],[397.31,351.65],[396.06,350.84],[391.71,350.8],[390.39,350.07],[389.88,350.21],[389.08,350.86],[384.3,350.89],[382.99,351.68],[381.96,351.88],[310.76,351.88],[309.55,351.59],[308.16,350.55],[303.91,350.52],[302.76,350.05],[301.64,350.47],[296.36,350.35],[294.84,351.58],[293.63,351.88],[244.18,351.89],[242.43,352.07],[240.98,352.54],[238.91,353.83],[237,355.92],[235.38,356.55],[234.95,357.05],[234.88,360.62],[234.32,361.76],[234.82,363.05],[234.82,367.4],[234.38,368.52],[235.25,370.14],[235.35,371.36],[235.1,372.15],[234.42,373.26],[232.52,375.2],[231.74,375.72],[229.26,376.72],[227.95,376.95],[210.6,376.99],[208.84,377.17],[207.4,377.63],[206.07,378.35],[204.63,379.59],[203.72,380.8],[202.89,382.59],[202.53,384.55],[202.51,410.07],[202.38,412.17],[201.79,414.84],[201.02,416.84],[199.57,419.34],[197.78,421.44],[196.29,422.74],[194.54,423.91],[192.06,425.07],[190.19,425.62],[188.18,425.95],[171.81,426.13],[170.37,426.51],[168.67,427.36],[167.49,428.31],[166.51,429.45],[165.44,431.6],[165.07,433.59],[165.04,464.62],[164.83,465.4],[164.29,466.2],[162.38,467.35]],[[441.35,398.61],[440.77,398.37],[440.55,397.8],[440.6,345.19],[444.25,337.71],[445.26,328.13],[446.93,321.88],[447.87,320.34],[450.43,318.89],[459.54,318.67],[464.31,317.49],[465.23,317],[474.25,310.5],[517.25,310.4],[519.91,311.34],[521.31,313.07],[521.7,314.94],[521.62,397.81],[521.43,398.33],[520.81,398.61]],[[440.54,404.05],[440.91,403.37],[442.02,403.11],[519.4,403.17],[520.77,403.91],[521.28,404.68],[521.48,405.42],[521.61,412.04],[521.06,412.95],[520.99,413.51],[521.6,414.78],[521.59,420.18],[521.23,421.14],[520.62,421.59],[512.41,422.73],[511.45,423.01],[505.25,427.26],[504.65,428.07],[501.38,434.09],[500.42,442.63],[500.15,443.08],[499.39,443.47],[442.7,443.58],[441.22,442.84],[440.5,441.03]],[[436.51,506.68],[437,506.01],[438.05,505.2],[442.25,497.92],[442.33,496.32],[443.28,493.63],[443.75,491.01],[444.49,489.61],[444.53,462.59],[444.78,461.31],[445.27,460.16],[445.92,459.23],[446.88,458.34],[448.5,457.49],[450.4,457.18],[499.59,457.18],[501.45,456.71],[502.45,456.94],[503.43,457.57],[504.62,459.01],[504.97,460.27],[504.5,462.07],[504.5,557.26],[504.14,559.3],[503.17,560.99],[502.25,561.88],[501.19,562.54],[500,562.96],[498.58,563.13],[443.75,563.12],[442.29,562.87],[441,562.13],[437.58,558.13],[437.04,557.11],[436.81,556.04],[436.79,509.98],[436.19,507.96]],[[434.44,453.18],[434.32,451.88],[434.83,450.72],[435.82,449.93],[437.06,449.71],[441.9,451.26],[442.81,452.23],[443.12,453.65],[442.7,454.9],[440.66,457.46],[439.77,458.05],[438.61,458.24],[437.58,457.94],[436.79,457.3]],[[170.35,472.24],[170.37,460.61],[171.02,459.33],[172.57,458.41],[172.91,457.76],[172.92,433.9],[173.31,432.26],[173.71,431.83],[175.5,431.31],[188.7,431.2],[191.28,430.78],[194.92,429.61],[197.3,428.41],[200.46,426.15],[203.15,423.35],[205.76,419.37],[207.08,418.59],[207.88,418.53],[208.77,418.76],[210.09,419.92],[210.58,420.1],[230.23,420.11],[230.89,419.83],[231.44,418.91],[232.12,418.29],[233.59,417.89],[235.79,418.51],[237.88,419.74],[238.54,421.12],[238.29,422.89],[238.5,423.49],[249.62,434.6],[250.13,434.79],[250.69,434.65],[252.87,432.58],[253.02,431.97],[252.76,431.39],[241.03,419.66],[238.83,417.87],[236.48,416.64],[233.94,415.87],[232.11,415.63],[209.94,415.59],[209.02,415.31],[208.36,414.83],[207.88,414.16],[207.62,413.27],[207.78,410.11],[207.78,385.45],[208.22,384.01],[209.12,383.18],[210.18,382.86],[233.86,382.85],[236.65,382.73],[237.13,382.54],[237.51,381.72],[236.82,380.14],[236.88,378.84],[239.71,374.73],[240.71,372.37],[241.15,370.62],[241.35,368.57],[240.74,367.33],[240.61,366.54],[240.68,360.93],[241.95,358.25],[242.65,357.61],[243.5,357.24],[253.76,357.17],[254.76,357.49],[255.86,358.51],[256.41,358.69],[256.98,358.51],[258.11,357.47],[259.33,357.16],[326.27,357.16],[328.31,356.48],[333.63,357.17],[371.71,357.16],[377.13,356.55],[378.17,356.81],[379.48,357.74],[379.95,358.49],[380.15,359.51],[380.15,392.53],[380.31,394.55],[380.16,395.34],[379.72,396.13],[378.87,396.79],[377.73,397.07],[354.48,397.11],[351.05,397.82],[348.56,398.96],[345.75,401.13],[315.43,431.45],[315.21,432.02],[315.39,432.61],[317.81,434.76],[318.32,434.76],[318.73,434.51],[348.23,405.01],[348.49,404.36],[348.23,403.32],[348.27,402.41],[349,401.1],[350.33,400.27],[352.31,399.51],[353.41,399.35],[354.4,399.61],[355.2,400.21],[355.91,401.31],[356.47,401.56],[377.72,401.57],[378.47,401.18],[378.92,399.84],[379.55,399.05],[380.42,398.56],[381.4,398.44],[382.56,398.8],[383.9,399.87],[385.35,400.72],[388.06,401.5],[424.49,401.58],[425.93,402.16],[426.78,403.45],[426.88,445.81],[427.62,447.36],[427.98,449.83],[427.98,487.52],[428.35,488.56],[428.36,493.11],[427.85,494.9],[427.02,496.12],[425.58,496.69],[394.99,496.7],[392.47,496.9],[390.5,497.34],[387.81,498.4],[385.34,499.93],[383.81,501.24],[381.94,503.42],[380.88,505.15],[379.75,507.82],[379.12,510.66],[378.98,543.74],[378.4,545.18],[377.11,546.03],[224.86,546.13],[222.42,545.74],[220.52,544.77],[219.15,543.52],[218.13,541.95],[217.54,540.18],[217.39,538.68],[217.39,521.73],[216.9,519.91],[216.91,517.83],[217.39,516.35],[217.39,515.53],[217.15,513.72],[216.63,512.03],[216.66,510.71],[215.25,508.02],[213.6,505.99],[210.94,503.86],[208.57,502.68],[206.09,501.97],[203.42,501.72],[184.99,501.72],[184.13,501.56],[183.36,501.13],[182.67,500.34],[182.33,499.35],[182.25,487.06],[181.8,484.44],[180.88,481.96],[179.47,479.64],[177.68,477.65],[174.79,475.6],[171.45,474.13],[170.72,473.32]],[[383.79,393.82],[384.66,391.85],[384.66,359.75],[384.94,358.58],[385.61,357.75],[386.46,357.29],[387.26,357.16],[419.87,357.17],[421.36,357.41],[422.91,358],[424.17,358.84],[425.32,360.02],[426.48,362.16],[426.88,364.65],[426.88,394.47],[426.59,395.65],[425.92,396.48],[425.08,396.94],[424.28,397.07],[389.84,397.07],[388.35,397.82],[387.18,397.94],[386.4,397.72],[385.49,397.12],[384.61,396.25],[384.01,395.32]],[[387.29,531.65],[385.43,531.39],[384.64,531.04],[383.94,530.34],[383.54,529.35],[383.52,512.02],[383.87,509.77],[384.83,507.31],[386.08,505.42],[387.96,503.59],[389.28,502.71],[391.18,501.85],[393.08,501.36],[394.91,501.21],[421.2,501.2],[422.38,501.49],[423.21,502.16],[423.78,503.55],[423.82,508.17],[424.94,509.49],[425.33,510.67],[425.33,538.74],[425.13,540.45],[424.62,541.9],[423.67,543.41],[422.48,544.57],[420.51,545.67],[418.54,546.1],[393.38,546.13],[392.6,546.01],[391.8,545.6],[390.78,544.17],[390.32,543.86],[386.07,543.82],[385.15,543.63],[384.23,543.02],[383.6,541.93],[383.5,539.31],[383.7,538.3],[384.25,537.49],[384.91,537],[387.49,536.53],[388.27,536.03],[388.9,535.1],[389.08,534.19],[388.93,533.17],[388.49,532.43]]],[[[256.76,433.8],[256.71,437.19],[257.02,437.66],[257.56,437.87],[310.61,437.87],[311.18,437.69],[311.54,437.19],[311.64,434.31],[311.36,433.64],[310.69,433.37],[257.57,433.37]]],[[[154.56,264.96],[154.57,274.58],[154.95,276.61],[155.79,278.39],[156.76,279.64],[158.28,280.91],[160.11,281.77],[162.62,282.16],[207.43,282.14],[209.49,281.69],[211.73,280.46],[218.88,273.34],[219.93,272.05],[220.81,270.24],[221.17,268.66],[221.2,260.31],[220.58,257.9],[219.28,255.81],[217.41,254.22],[215.13,253.26],[213.15,253.02],[190.76,253.04],[188.19,253.66],[184.97,255.63],[182.76,256.53],[181.59,256.77],[162.61,256.88],[159.92,257.35],[157.73,258.52],[156.03,260.3],[154.93,262.49]],[[159.87,274.58],[159.87,264.03],[160.32,263.12],[161.04,262.48],[161.99,262.14],[181.25,262.12],[183.28,261.83],[186.12,260.94],[187.97,260.01],[190.03,258.57],[190.82,258.3],[206.03,258.35],[207.4,259.09],[207.91,259.86],[208.11,260.6],[208.07,274.8],[207.71,275.69],[207.17,276.3],[206.48,276.71],[205.55,276.89],[162.03,276.83],[160.63,276.06],[160.14,275.39]]]],mf=[[[545.76,590.09],[545.53,591.39],[544.97,592.43],[544.12,593.25],[543.51,593.6],[542.84,593.84],[541.9,593.95],[531.86,593.95],[531.8,589.26],[531.42,587.8],[530.9,586.79],[529.94,585.62],[528.72,584.72],[527.33,584.14],[525.83,583.91],[524.32,584.06],[522.9,584.57],[521.64,585.41],[520.85,586.23],[520.42,586.85],[519.79,588.23],[519.55,589.34],[519.5,593.95],[97.06,593.95],[96.29,593.88],[95.56,593.65],[94.89,593.29],[93.91,592.44],[93.26,592.04],[92.55,591.77],[91.55,591.64],[75.18,591.65],[74.43,591.78],[73.72,592.05],[71.88,593.43],[71.19,593.75],[70.45,593.92],[55.31,593.95],[54.08,593.86],[53.16,593.65],[51.84,593.13],[51.02,592.65],[49.59,591.42],[48.73,590.28],[47.95,588.56],[47.6,586.7],[47.54,488.74],[47.37,488.03],[47.07,487.37],[46.48,486.6],[45.93,486.13],[45.07,485.68],[42.95,485.14],[41.21,484.39],[40.15,483.72],[38.73,482.47],[37.57,480.98],[36.71,479.29],[36.18,477.47],[36.02,476.22],[36,291.27],[36.07,290.54],[36.36,289.64],[51.41,257.46],[52.03,256.71],[52.81,256.14],[53.71,255.78],[54.68,255.66],[182.23,255.65],[183.38,255.39],[184.21,254.95],[184.91,254.31],[185.9,252.97],[186.64,252.38],[187.72,251.91],[188.67,251.8],[257.51,251.85],[258.63,252.21],[259.59,252.89],[260.05,253.43],[260.41,254.05],[260.73,255.19],[260.76,305.71],[260.91,306.78],[261.41,307.85],[262.03,308.57],[263.01,309.22],[263.91,309.51],[264.62,309.57],[324.48,309.57],[325.55,309.72],[326.42,310.09],[327.34,310.84],[327.88,311.61],[328.27,312.72],[328.34,313.43],[328.34,324.01],[328.56,325.31],[329.13,326.35],[329.79,327.03],[330.59,327.52],[331.73,327.85],[433.77,327.88],[435.07,327.65],[436.11,327.09],[436.92,326.24],[437.45,325.18],[437.63,324.01],[437.64,314.72],[437.77,314.02],[438.03,313.36],[438.55,312.57],[439.44,311.79],[440.3,311.39],[442.01,310.95],[443.01,310.33],[443.5,309.82],[444,309.01],[444.23,308.34],[444.34,307.64],[444.35,284.01],[444.26,283.19],[444.05,282.51],[443.71,281.88],[443.27,281.33],[442.73,280.86],[441.68,280.33],[439.97,279.9],[439.34,279.56],[438.79,279.11],[438.08,278.17],[437.81,277.51],[437.66,276.82],[437.63,251.8],[444.1,251.85],[444.85,252.05],[445.56,252.38],[446.57,253.19],[447.28,254.28],[447.6,255.27],[447.67,256.04],[447.67,263],[447.77,264.5],[448.23,266.51],[449.06,268.4],[450.21,270.1],[451.15,271.11],[452.2,271.99],[453.35,272.74],[454.58,273.34],[455.88,273.79],[457.23,274.08],[458.59,274.19],[459.97,274.14],[461.32,273.92],[462.64,273.54],[463.9,273],[465.09,272.31],[466.18,271.48],[467.61,269.99],[468.4,268.87],[469.32,267.03],[469.73,265.72],[469.98,264.37],[470.07,263],[470.07,256.04],[470.24,254.86],[470.65,253.91],[471.28,253.08],[472.31,252.3],[473.28,251.92],[474.32,251.8],[479.34,251.8],[480.17,252.34],[481.54,252.95],[482.5,253.2],[483.97,253.34],[484.01,258.55],[484.19,259],[484.5,259.37],[484.91,259.63],[485.38,259.75],[491,259.75],[491.46,259.65],[491.94,259.35],[492.29,258.9],[492.44,258.36],[492.47,253.34],[497.1,253.34],[497.88,254.04],[499.18,254.85],[500.6,255.39],[502.11,255.64],[526.01,255.66],[527.03,255.8],[528.16,256.31],[528.74,256.79],[558.14,286.2],[558.89,287.24],[559.15,287.94],[559.27,288.68],[559.28,557.65],[559.12,558.73],[558.62,559.8],[558.01,560.51],[557.02,561.16],[556.35,561.4],[555.65,561.51],[549.62,561.52],[548.77,561.61],[547.88,561.93],[547.1,562.45],[546.46,563.15],[546.02,563.99],[545.82,564.67],[545.76,565.38]],[[158.42,405.5],[158.43,408.96],[158.67,410.16],[159.04,411.01],[159.56,411.77],[160.7,412.79],[161.52,413.22],[162.7,413.55],[163.62,413.6],[164.54,413.48],[165.42,413.2],[166.23,412.76],[167.16,411.96],[167.71,411.22],[168.12,410.39],[168.42,409.2],[168.41,404.82],[168.1,403.63],[167.68,402.81],[167.12,402.08],[166.18,401.29],[165.07,400.75],[163.56,400.48],[162.34,400.6],[160.91,401.16],[159.93,401.9],[159.17,402.86],[158.65,403.98]],[[100.11,488.4],[99.99,489.35],[99.53,490.44],[98.93,491.17],[97.58,492.17],[96.95,492.87],[96.5,493.7],[96.25,494.86],[96.24,552.25],[96.34,553.09],[96.56,553.77],[97.03,554.58],[97.51,555.11],[98.08,555.53],[98.72,555.85],[99.4,556.04],[100.11,556.11],[168.07,556.11],[169.77,555.92],[171.12,555.48],[172.37,554.81],[173.8,553.57],[174.39,552.83],[175.1,551.6],[175.57,550.26],[175.78,548.86],[175.8,488.14],[175.61,486.45],[175.17,485.1],[174.5,483.85],[173.26,482.42],[172.13,481.56],[170.85,480.93],[169.49,480.55],[168.07,480.42],[103.59,480.43],[102.67,480.64],[101.63,481.2],[100.95,481.86],[100.46,482.67],[100.22,483.34],[100.11,484.04]],[[83.5,387.74],[83.42,388.51],[83.11,389.43],[82.59,390.24],[82.07,390.75],[81.46,391.15],[80.79,391.43],[79.31,391.66],[78.39,391.96],[77.57,392.48],[76.9,393.18],[76.44,394.03],[76.19,394.97],[76.15,400.17],[76.03,400.87],[75.78,401.53],[75.27,402.33],[74.39,403.11],[73.76,403.44],[72.11,403.98],[71.15,404.66],[70.69,405.2],[70.34,405.82],[70.1,406.49],[69.99,407.19],[70.02,450.46],[70.19,451.15],[70.48,451.8],[71.21,452.73],[72.18,453.39],[73.6,453.84],[74.45,454.26],[75.16,454.88],[75.71,455.66],[76.05,456.54],[76.16,457.24],[76.21,462.49],[76.48,463.4],[77.1,464.4],[77.61,464.89],[78.42,465.39],[79.32,465.68],[80.02,465.74],[146.45,465.74],[147.75,465.52],[148.39,465.22],[148.97,464.8],[149.61,464.1],[149.96,463.49],[150.24,462.59],[150.31,461.88],[150.31,399.32],[150.46,398.24],[150.84,397.37],[151.41,396.62],[152.15,396.03],[153.01,395.64],[153.93,395.46],[188.54,395.46],[189.39,395.36],[190.28,395.04],[191.06,394.52],[191.7,393.82],[192.14,392.98],[192.37,392.07],[192.4,377.69],[192.5,376.85],[192.82,375.96],[193.19,375.35],[193.67,374.83],[194.24,374.4],[194.88,374.09],[196.03,373.84],[198.42,373.78],[199.11,373.6],[199.75,373.3],[200.33,372.89],[200.97,372.19],[201.32,371.58],[201.56,370.91],[201.67,369.97],[201.65,311.66],[201.45,310.74],[201.02,309.9],[200.4,309.18],[199.84,308.75],[199.2,308.44],[198.52,308.24],[195.89,308.16],[194.74,307.87],[194.12,307.53],[193.57,307.08],[193.11,306.54],[192.75,305.93],[192.47,305.02],[192.4,304.32],[192.38,290.04],[192.25,289.34],[191.99,288.68],[191.31,287.72],[190.77,287.26],[189.93,286.81],[189.25,286.62],[188.54,286.55],[87.36,286.55],[86.52,286.65],[85.84,286.87],[85.22,287.2],[84.67,287.65],[84.2,288.19],[83.85,288.81],[83.57,289.71],[83.5,290.41]],[[441.68,259.14],[441.71,266.35],[441.89,266.81],[442.23,267.17],[442.67,267.39],[443.25,267.42],[443.64,267.29],[443.98,267.05],[444.23,266.72],[444.38,266.25],[444.36,258.87],[444.18,258.41],[443.84,258.05],[443.4,257.83],[442.9,257.79],[442.43,257.93],[442.03,258.23],[441.77,258.65]],[[473.35,259.14],[473.38,266.35],[473.56,266.81],[473.9,267.17],[474.34,267.39],[474.92,267.42],[475.31,267.29],[475.7,266.99],[475.93,266.65],[476.04,266.25],[476.03,258.87],[475.84,258.41],[475.51,258.05],[475.06,257.83],[474.57,257.79],[474.09,257.93],[473.7,258.23],[473.44,258.65]],[[484.93,268.4],[484.89,263.04],[484.68,262.59],[484.25,262.21],[483.7,262.04],[483.21,262.08],[482.83,262.26],[482.53,262.54],[482.24,263.22],[482.28,268.75],[482.49,269.2],[482.85,269.54],[483.3,269.72],[483.8,269.74],[484.26,269.57],[484.64,269.25],[484.85,268.89]],[[494.2,268.4],[494.16,263.04],[493.9,262.52],[493.52,262.21],[492.97,262.04],[492.48,262.08],[491.85,262.47],[491.62,262.82],[491.51,263.22],[491.55,268.75],[491.76,269.2],[492.12,269.54],[492.57,269.72],[493.07,269.74],[493.53,269.57],[493.91,269.25],[494.14,268.81]]],gf=[[[100.96,441.8],[99.66,441.57],[99.01,441.27],[98.43,440.86],[97.94,440.35],[97.55,439.76],[97.28,439.1],[97.12,438.41],[97.1,407.57],[97.32,406.55],[100.25,399.76],[100.54,398.74],[100.57,383.49],[102.07,383.47],[102.9,383.28],[103.83,382.78],[104.57,382.01],[104.97,381.26],[105.18,380.44],[105.2,376.92],[105.09,376.06],[104.77,375.24],[104.26,374.54],[103.77,374.11],[103.2,373.77],[102.38,373.51],[100.57,373.44],[100.57,324.64],[100.35,323.34],[99.42,321.19],[98.96,319.6],[98.7,317.96],[98.69,315.48],[99.14,313.03],[100.31,309.94],[100.5,308.36],[100.78,307.26],[101.08,306.56],[101.68,305.6],[102.74,304.52],[104.03,303.72],[105.1,303.35],[105.84,303.21],[113.17,303.2],[114.81,303.42],[116.42,303.85],[118.69,304.85],[120.75,306.24],[122.51,307.99],[123.83,309.77],[125.11,311.68],[126.29,313.66],[127.34,315.71],[128.26,317.83],[128.88,319.56],[129.52,321.77],[130.02,324.02],[130.48,327.21],[130.69,330.89],[130.69,369.75],[130.5,370.44],[130.08,371.01],[129.49,371.39],[128.11,371.69],[127.28,372.14],[126.62,372.82],[126.15,373.85],[126.06,374.6],[126.07,390.31],[126.37,391.4],[127.04,392.31],[127.99,392.92],[129.3,393.2],[129.73,393.39],[130.27,393.85],[130.6,394.47],[130.69,395.06],[130.69,411.56],[132.37,413.01],[133.46,414.26],[134.38,415.63],[135.13,417.11],[135.7,418.67],[136.07,420.28],[136.24,421.93],[136.21,423.59],[135.78,426.03],[135.25,427.6],[134.53,429.1],[133.63,430.49],[132.57,431.76],[130.69,433.42],[130.69,437.94],[130.6,438.78],[130.28,439.67],[129.9,440.28],[129.42,440.8],[128.65,441.34],[127.77,441.68],[126.83,441.8]]],_f=[[[50.59,489.44],[49.4,490.87],[49.13,492.09],[49.13,583.72],[49.28,585.29],[50.03,587.45],[51.12,589.04],[52.7,590.39],[54.5,591.23],[57.14,591.64],[66.42,591.64],[69.19,591.35],[71.5,590.66],[73.68,589.52],[75.56,588.04],[77.59,585.6],[78.72,583.44],[79.42,581.13],[79.68,578.73],[79.35,575.57],[78.6,573.29],[77.64,571.4],[76.49,569.68],[75.09,568.1],[73.33,566.55],[71.42,565.29],[69.56,564.37],[66.87,563.38],[65.23,562.38],[64.23,561.44],[63.45,560.39],[62.43,557.8],[62.26,556],[62.43,547.15],[62.67,546.58],[63.1,546.15],[63.64,545.9],[64.64,545.7],[65.36,545.23],[65.72,544.66],[66,543.48],[66.62,542.29],[66.69,541.53],[66.33,539.77],[66.92,538.01],[66.7,536.43],[67.1,534.8],[67.12,533.13],[66.87,531],[66.15,529.35],[65.74,528.98],[65.24,528.75],[63.69,528.59],[63.12,528.37],[62.54,527.8],[62.29,527.03],[62.26,492.32],[62.07,491.26],[61.63,490.51],[60.69,489.71],[60.26,489.12],[60.09,488.51],[59.91,486.18],[59.63,485.45],[58.83,484.62],[57.88,484.3],[53.2,484.3],[51.86,484.79],[51.4,485.29],[51.13,485.92],[50.83,488.95]]],xf=[[[329.41,329.81],[327.81,334.6],[327.19,339.51],[327.31,342.75],[327.84,345.99],[329.42,350.67],[375.95,350.6],[377.51,345.91],[378.14,341],[378.03,337.75],[377.5,334.51],[375.92,329.81]]],vf=[[[[462.81,277.79],[465.62,277.35],[467.46,276.64],[468.72,275.91],[469.81,275.08],[471.21,273.62],[472.72,271.14],[473.38,269.15],[473.66,266.94],[473.1,266.76],[472.83,266.26],[472.83,254.03],[469.52,254.03],[469.52,266.58],[469.3,268.35],[468.46,270.33],[467.06,271.96],[464.88,273.23],[462.79,273.63]]],[[[441.46,266.4],[441.73,267.05],[442.2,267.49],[442.84,267.74],[443.64,267.75],[444.07,268.04],[444.72,270.38],[445.46,272.03],[446.64,273.76],[448.11,275.23],[449.39,276.15],[451.23,277.05],[453.15,277.6],[454.94,277.79],[454.95,273.63],[452.73,273.18],[450.87,272.12],[449.42,270.54],[448.49,268.56],[448.22,266.6],[448.22,254.03],[444.9,254.03],[444.9,258.76],[444.63,259.26],[444.13,259.44],[444.09,266.36],[443.74,266.89],[443.11,267.12],[442.47,266.9],[442.11,266.37]]]],zh=[[516.85,511.86,4.24,1],[363.36,555.89,4.24,1],[538.94,406.77,2.32,0],[74.38,293.13,2.32,0],[479.47,564.14,4.24,1],[408.14,443.36,4.24,1],[241.39,508.15,4.24,1],[307.52,550.29,4.24,1],[452.11,565.28,4.24,1],[399.83,502.71,2.32,0],[376.25,526.37,4.24,1],[544.36,316.31,4.24,1],[370.19,364.39,4.24,1],[335.05,345.05,4.24,1],[366.11,333.31,2.32,0],[107.19,368.59,2.32,0],[525.28,499.02,2.32,0],[199.18,479.85,4.24,1],[80.72,425.24,4.24,1],[177.18,362.63,4.24,1],[205.29,342.49,4.24,1],[85.96,387.97,4.24,1],[50.46,349.15,4.24,1],[93.05,516.23,4.24,1],[141.81,396.66,4.24,1],[179.73,485.11,2.32,0],[351.49,405.91,2.32,0],[139.06,404.22,2.32,0],[124.29,371.36,2.32,0],[94.01,387.87,2.32,0],[210.69,361.85,2.32,0],[236.73,372.34,2.32,0],[121.92,290.18,2.32,0],[111.4,295.13,2.32,0],[52.44,536.6,2.32,0],[53.22,382.82,2.32,0],[385.88,267.89,2.32,0],[382.44,564.05,2.32,0],[393.5,442.07,4.24,1],[412.55,576.06,4.24,1],[406.81,497.13,4.24,1],[58.95,275.24,7.1,0],[99.57,282.99,3.95,0],[382.03,361.68,2.32,0],[374.17,403.36,2.32,0],[545.66,348.67,2.32,0],[548.77,300.83,2.32,0],[380.56,329,2.32,0],[118.92,400.24,2.32,0],[127.5,396.27,2.32,0],[126.81,354.74,4.24,1],[106.94,341.82,2.32,0],[80.63,360.94,4.24,1],[111.67,316.85,4.24,1],[133.62,509.5,4.24,1],[103.26,509.74,4.24,1],[79.49,513.01,2.32,0],[232.57,365.47,2.32,0],[199.74,370.33,2.32,0],[223.15,386.67,4.24,1],[187.88,376.07,2.32,0],[201.8,386.17,2.32,0],[96.34,397.09,2.32,0],[156,404.13,2.32,0],[181.73,386.46,2.32,0],[141.65,366.35,2.32,0],[111.71,394.5,2.32,0],[138.96,350.26,2.32,0],[194.76,340.59,2.32,0],[119.61,384.12,2.32,0],[385.08,258.32,1,0],[78.31,563.81,3.5,0],[80.72,425.24,4.24,1]],kh=[[216.62,395.83,2.32,0],[231.39,259.8,4.24,1],[402.59,475.66,4.24,1],[270.87,538.05,4.24,1],[368.27,479.03,4.24,1],[223.84,482.29,4.24,1],[298.47,374.3,4.24,1],[201.91,266.74,2.32,0],[347.52,385.09,4.24,1],[512.92,359.79,4.24,1],[476.69,369.31,4.24,1],[503.5,368.7,4.24,1],[458.46,394.63,4.24,1],[452.62,323.53,4.24,1],[373.43,412.49,4.24,1],[416.04,372.53,4.24,1],[410.49,532.32,4.24,1],[449.01,491.32,4.24,1],[514.39,298.28,2.32,0],[293.93,533.03,4.24,1],[463.24,437.39,4.24,1],[489.33,315.57,2.32,0],[495.03,411.53,2.32,0],[482.86,417.66,4.24,1],[472.97,459.06,2.32,0],[457.03,469.36,2.32,0],[501,465.79,2.32,0],[456.04,407.5,4.24,1],[518.34,409.4,2.32,0],[353.36,542.35,4.24,1],[471.82,571.6,2.32,0],[330.96,507.12,4.24,1],[197.59,445.76,4.24,1],[211.46,444.4,4.24,1],[223.38,444.29,4.24,1],[232.11,460.81,4.24,1],[296.38,417.53,4.24,1],[256.21,411.39,4.24,1],[259.9,361.28,4.24,1],[258.34,392.35,4.24,1],[258.37,404.14,4.24,1],[309.43,389.61,4.24,1],[309.83,401.77,4.24,1],[306.87,413.94,4.24,1],[413.62,454.01,4.24,1],[417.83,416.89,4.24,1],[365.51,410.86,4.24,1],[364.09,441.93,4.24,1],[392.4,379.13,2.32,0],[416.48,365.79,4.24,1],[416.81,533.05,4.24,1],[403.91,508.74,2.32,0],[372.49,278.59,4.24,1],[113.71,387.86,4.24,1],[56.24,412.71,4.24,1],[83.7,500.35,4.24,1],[281.74,333.98,4.24,1],[355.82,574.83,4.24,1],[162.78,565.96,4.24,1],[110.63,582.94,4.24,1],[402.43,567.53,4.24,1],[523.76,542.33,4.24,1],[545.38,506.8,4.24,1],[528.93,268.67,6.24,0],[547.66,329.76,4.24,1],[133.66,276.55,4.24,1],[258.74,319.11,2.32,0],[81.54,272.99,4.24,1],[420.98,340.27,4.24,1],[61.13,348,4.24,1],[545.79,385.46,4.24,1],[509.1,271.03,4.73,1],[459.18,294.72,4.73,1],[488.65,580.4,4.24,1],[520.02,470.37,4.24,1],[351.58,283.04,4.24,1],[109.25,366.95,4.24,1],[73.07,334.71,2.32,0],[70.53,299.86,2.32,0],[174.35,264.99,2.32,0],[186.16,267.93,2.32,0],[482.12,437.94,2.32,0],[485.84,474.14,2.32,0],[501.05,474.91,4.24,1],[454.22,479.39,2.32,0],[525.13,448.49,4.24,1],[444.96,427.7,2.32,0],[454.42,427.9,2.32,0],[515.35,511.88,4.24,1],[383.08,554.87,2.32,0],[317.38,481.9,2.32,0],[447.17,363.17,2.32,0],[510.9,315.04,2.32,0]],yf={FL0527:"SAWFD1G84",FL0507:"SAWFD1G84",FL0517:"SAFFB2G59",FL0405:"SAFFB2G35",FL0406:"SAFFB2G35",FL0401:"TPX255925",FL0302:"DPX252690",FL0601:"D5FC773M0",S0103:"QM13124C",U0506:"QDM2310|LGA28D",U0600:"QM77042",Q6200:"PMZ600UNE",Q5401:"PMZ600UNE",FL6001:"EXCX4CE",FL7600:"DP2520",U3100:"SM8250|MPSP1099",U5600:"KLUDG4UHDB|B2D1",U2400:"QCA6391|NSP265",U1301:"SDR865|PSP486",U1601:"SDX55M|PSP547",U1801:"PMX55|FOWPSP145",U1802:"PMK8002",U4200:"PM8250|FOWPSP161",U4700:"PM8150A|FOWPSP177",U5200:"PM8150B|FOWPSP126",U4800:"PM3003A",U7006:"PM8008",U5800:"WCD9380|FOWPSP60",U2200:"SN100TUK1|B201AW",U0700:"QM77048E",U0800:"VC7643|63HM",U0901:"QET5100",U0900:"QET5100",U1101:"QLN5030",U1901:"QM78200A",U2000:"QDM5577",U2001:"QDM5577",U2002:"QDM5577",U2500:"QM42391",U2501:"QM45391",U5303:"AW8697FCR",U5503:"BQ25968",U6001:"CS35L41B",U6005:"CS35L41B",U6106:"LSM6DSO",U6401:"SM3010B",U6002:"S15OB381",U6202:"AK09918C",U0102:"NCP163",U2102:"LDJ18829M",U2300:"MXDLN14TC",U2301:"MXDLN14TC",S6000:"FSA4480",S0101:"QM13346",S0300:"MXD8546C",S0301:"MXD8539S",S0515:"MXD8539S",S0402:"QM11122A",S0401:"MXD8625EH",S0501:"MXD8625EH",S0502:"MXD8625EH",S0503:"MXD8625EH",S1100:"MXD8625EH",S0403:"QM12114",S1900:"QM12114",S1901:"QM12114",S0810:"MXD8645M",S2100:"QM11033A",S2505:"MXD8723E",Q5501:"WNM3060A",FL0525:"DP2520",FL2104:"DP2520",FL0502:"SAFFB2G59",FL0523:"SAFFB1G90",FL0511:"SAFFB1G90",FL0512:"SAFFB2G59",FL0528:"SAFFB2G59",FL0701:"D6DA1G960",FL0702:"SAYRV2G53",FL0803:"QM23341",FL2511:"LFD181G58",FL2513:"QM22545",FL2510:"QM22545",FL2512:"LFD152G45",FL2514:"LFD152G45",FL2506:"LFB185G55",FL2509:"LFB185G55",FL2300:"SAFFB1G18",FL2333:"SAFFB1G18",FL2301:"SAFFB1G56",FL2334:"SAFFB1G56",FL2105:"168L2200",FL0304:"168L2200",FL0306:"168L2200",Y1800:"38.4M"},Gh=[[55.4,280.5],[245.8,289.9],[70.2,383.7],[183.8,410.6],[543.9,295.3],[546.1,419],[266.1,583.8]],Mf=[["351K11AM0A",109.8,472.3,7,0],["7MV-2",159.2,435.6,7,-90],["A7",173.7,419.7,8,-90],["94V-0",198.4,399.1,7,-90],["11-01",535,416,7,-90],["UMT",59,373.8,7,-90],["GL 8+256",551.8,541,6,90]],Sf=[[66.3,472.6,3.6],[532.9,576.1,4.8]],bf="C2547 C2548 C2533 C2534 C6249 C7390 C2532 C6110 C6112 C6111 A0181 C6065 C6066 C2523 C2524 C2582 C2564 C2536 C2565 C2574 C2596 C2519 R2612 R2416 R2415 C3101 C5610 R2613 R2417 L1100 C1104 C1106 C1103 C1109 L1112 C1175 C0543 L1176 L1101 C1102 C1105 C1107 C1157 C0554 L0508 C0542 C0594 L0564 L0543 C1142 C1135 C0418 C1162 C1119 C1121 C0551 L0534 L0589 C0502 R0123 C1110 C1153 C1159 C1145 C1130 C1155 L0567 C1235 C1229 L1301 C1151 L0503 L0598 C1156 L0523 C1219 C1216 C0636 L0613 C0616 C0617 L0610 C0627 L0633 C0626 A0142 C0137 C0827 C0819 C0826 L0803 L0804 C2121 C0829 L0415 L0532 L0533 C2399 C2397 C0632 C0618 L0611 L0601 L0636 C0103 A0160 C0126 C0127 A0162 C0805 C0806 C0807 C0828 L0813 L0815 C0831 C0818 C2123 L0801 L2123 L2136 C2124 C0411 L0550 L0452 L2306 L0604 C0156 C0142 C0811 C0835 L0816 L1005 L1000 C1004 C1005 C1020 C1000 C1009 C1001 L1001 C0836 C1002 C1003 C1011 C1212 C1209 C1203 C0610 C0651 L0608 C0650 L0603 L0606 C0628 C0801 L0800 C1008 C1007 A0197 C1205 C1305 C0609 C0716 A0134 C0800 C0802 C0803 C0195 C0196 C0815 A0159 A0110 A0104 C0197 C0198 L1102 C2510 A0116 C2571 C2527 C6762 C2538 A0100 C0146 L0157 C2304 C2303 C2586 C6208 C6207 C0144 C0145 C6773 C6742 C6005 R6086 C0194 L0117 C6605 C6074 C6075 C6072 C4209 C3872 C6073 R2209 R4502 R2211 L0319 C0328 L1902 L2023 L2020 L0320 L0700 C0711 C0712 L0702 L0123 L1930 L0122 R1939 R1913 L2006 L1915 L2015 L2027 L2026 L0309 L0310 L2122 L2102 L2134 L2139 C0460 C0459 L0705 C0723 L0113 C2137 L2137 L1931 C2116 C2114 C2113 L2109 C2117 C2130 R2101 L2131 L2130 L2002 L2008 L2004 L2013 L0595 R1906 R1905 L2121 C1907 C1901 C2145 C0708 C0704 R0104 R0100 C2111 C2109 R2103 C2108 L2003 L0311 C0305 C1927 C1917 C0404 C0403 L0155 C0332 C0709 C0736 C0312 L0703 C0187 C0104 L0124 C0123 C0186 C2115 C2107 R2100 L2108 C0715 L2107 C0331 C0333 C0125 C0109 A7606 A7611 A7615 A7616 C7610 C7611 C7612 C7613 L7601 L7610 L7611 L7613 R7610",Ql=[["A7601",481.52,339.39,4.63,2.32,0],["C7601",474.13,401.53,2.32,4.63,0],["C7602",478.69,400.37,4.63,2.32,0],["C7603",487.69,340.54,2.32,4.63,0],["L7600",488.7,335.75,4.63,2.32,0],["L7601",488.8,346.73,4.63,2.32,0],["L7603",478.72,396.71,4.63,2.32,0],["R7600",474.13,394.29,2.32,4.63,0],["J7602",472,343.35,9.27,16.99,0],["J7603",483.1,383.45,9.27,16.99,0]],Vh=[["CR0100",144,473.21,2.51,4.83,0,1],["CR0801",72.91,363.35,5.25,8.34,0,-1],["CR1901",513.44,314.96,8.11,5.02,0,1],["CR2102",444.62,363.25,8.11,5.02,0,1],["CR6013",490.83,297.46,5.25,8.34,0,1],["CR6014",483.9,297.49,5.25,8.34,0,1],["CR6202",180.91,513.05,2.51,4.83,0,1],["CR6203",180.95,532.69,2.51,4.83,0,1],["CR6403",197.62,558.04,2.51,4.83,0,1],["CR6404",143.74,577.73,4.83,2.51,0,1],["CR6405",146.64,586.62,2.51,4.83,0,1],["CR6406",172.52,585.84,2.51,4.83,0,1],["FL0508",141.73,363.28,7.72,9.27,0,-1],["FL0509",184.81,386.53,8.88,7.34,0,-1],["FL0510",154.58,407.79,10.03,10.07,0,-1],["FL0600",75.46,511.36,13.13,6.95,0,-1],["FL0602",130.38,504.99,11.59,14.68,0,-1],["FL0800",118.57,322.19,20.08,16.22,0,-1],["FL0801",83.56,365.73,11.2,14.29,0,-1],["J0148",155.66,471.15,15.45,7.72,0,1],["J0149",48.36,471.92,16.99,9.27,0,1],["K7301",64.41,537.97,30.56,107.35,0,1],["K7302",352.66,340.24,50.95,20.86,0,1],["S0105",106.75,297.95,12.97,9.89,0,-1],["S0108",118.87,291.72,9.27,6.18,0,-1],["SH6201",72.55,291.15,18.2,10.5,0,-1],["SH6202",540.67,408.51,6.1,6.1,0,-1],["SH7300",323.55,366.95,136.3,94.1,0,-1],["SH7301",187.85,267.55,65.9,28.5,0,1],["SH7302",309.05,492.25,315.1,186.5,0,-1],["SH7303",470.7,510.15,77.6,115.9,0,1],["SH7304",536.7,329.9,42,72.2,0,-1],["SH7305",523.4,501,45.6,42.2,0,-1],["SH7306",146.05,399.25,215.5,181.7,0,-1],["SH7307",481.1,377,88.4,140.4,0,1],["SH7308",301.7,451.65,272.6,198.9,0,1],["SH7309",106.55,538.55,86.7,93.9,0,-1],["U0101",516.74,292.98,7.34,13.28,0,1],["U1000",78.88,395.23,19.69,19.7,0,-1],["U1100",212.55,349.57,19.7,19.7,0,-1],["U2101",503.96,342.99,23.94,39.39,0,1],["U6203",540.67,408.51,6.1,6.1,0,-1]],Cf=[["A7611",270.62,276.61,2.32,4.63,0],["A7615",357.43,277.57,2.32,4.63,0],["A7616",357.41,270.85,2.32,4.63,0],["C7610",333.33,278.41,2.32,4.63,0],["C7611",207.18,269.23,4.63,2.32,0],["C7612",209.63,273.78,2.32,4.63,0],["C7613",268.17,282.78,4.63,2.32,0],["L7610",274.26,283.79,2.32,4.63,0],["L7611",263.28,283.89,2.32,4.63,0],["L7613",213.3,273.82,2.32,4.63,0],["R7610",214.43,269.23,4.63,2.32,0]];var Bs={views:{main:[[.56,-.5,43,.04,-.42,-.13],[-.45,0,38,.03,.5,-.03],[.38,-4.9,21,.12,3.661592653589793,-.1],[-.42,.7,42,.02,6.623185307179586,0],[.37,0,61,.12,9.92477796076938,.05]],tools:[[.42,0,66,.14,3.641592653589793,.06]]},layers:{front:[3.6,.5,6],frame:[1.9,.3,3.4],inside:[0,0,-.2],cover:[-5.5,-.3,-2.6],back:[-10.6,-.7,-4.6]},parts:{},labels:{}};var Hh=new Map,Tf={move:[0,0,0],turn:[0,0,0],size:1};function s4(i){let{object:t,at:e,turn:n,size:s}=Hh.get(i),r={...Tf,...Bs.parts[i]};t.position.set(...e.map((o,a)=>o+r.move[a])),t.rotation.set(...n.map((o,a)=>o+r.turn[a]*Math.PI/180)),t.scale.set(...s.map(o=>o*r.size))}function hi(i,t){return Hh.set(i,{object:t,at:t.position.toArray(),turn:t.rotation.toArray().slice(0,3),size:t.scale.toArray()}),t.userData.tune=i,s4(i),t}function Af(i){let{at:t}=Hh.get(i.userData.tune),e=Bs.parts[i.userData.tune]?.move??Tf.move;return{x:t[0]+e[0],y:t[1]+e[1],z:t[2]+e[2]}}var xn=(i,t)=>[(i-481)/108.9,8.185-(t-186)/108.9],cn=(i,t)=>[(i-491)/109.7,-8.185+(778-t)/109.7],jl=cn(829,622),In=(i,t)=>[(i-506.2)/110,8.092-(t-92)/110],Ln=(i,t)=>[(i-452)/92.3,-8.185+(560-t)/92.3];function Wh(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n);let s=(o,a)=>{i.fillStyle=a,i.beginPath(),i.arc(0,0,o,0,Math.PI*2),i.fill()},r=i.createRadialGradient(-.12,-.1,.02,0,0,1);for(let[o,a]of[[0,"#020609"],[.36,"#071922"],[.62,"#10343e"],[.84,"#091016"],[1,"#010305"]])r.addColorStop(o,a);s(1,r);for(let[o,a,l,c]of[[-.41,-.39,.58,"#29a0b2"],[.42,.46,.54,"#1e7889"],[.25,-.38,.37,"#112c52"]]){let h=i.createRadialGradient(o,a,0,o,a,l);h.addColorStop(0,c),h.addColorStop(1,c+"00"),s(1,h)}s(.34,"#03090d");for(let[o,a,l,c]of[[.68,3.38,1.2,"#71ccdb"],[.48,.15,1.3,"#388393"],[.78,.6,.7,"#66b7c5"],[.35,2.9,1,"#155c68"]])i.beginPath(),i.arc(0,0,o,a,a+l),i.strokeStyle=c,i.lineWidth=.048,i.stroke();i.restore()}var Pi={main:In(272,262),macro:In(237,391),wide:In(273,518),mic:In(308,391),flash:In(416,242)},Xh=!1,S6=()=>{Xh=!0},Rf=(i,t)=>{for(let e=i;e&&e!==t;e=e.parent)if(e.userData.part)return e.userData.part};function zs(i,t,e){if(Xh){let n=new Set;i.traverse(s=>{s.isMesh&&n.add(Rf(s,i))});for(let s of n)wf(i,t,e,s)}else wf(i,t,e)}function wf(i,t,e,n){let s=new Map(t.map(o=>[o,[]])),r=o=>{for(let a of o.children)a!==e&&(a.isGroup&&r(a),a.isMesh&&!a.isInstancedMesh&&(!Xh||Rf(a,i)===n)&&s.get(a.material)?.push(a))};r(i);for(let[o,a]of s){if(a.length<2)continue;let l=a.map(f=>{let u=f.geometry.index?f.geometry.toNonIndexed():f.geometry.clone();for(let d=f;d!==i;d=d.parent)d.updateMatrix(),u.applyMatrix4(d.matrix);return u}),c=uf(l);if(!c)continue;for(let f of a)f.removeFromParent();let h=new dn(c,o);n&&(h.userData.part=n),i.add(h)}}var Ef=(i,t,e=new ri)=>(i.map(n=>t(...n)).forEach(([n,s],r)=>r?e.lineTo(n,s):e.moveTo(n,s)),e.closePath(),e),ce=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]],zt=(i,t,e,n=.02,s=[])=>{let r=Ef(i,t);for(let a of s)r.holes.push(Ef(a,t,new cs));return new hs(r,{depth:Math.max(e-n*2,.002),bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelOffset:-n,bevelSegments:2}).translate(0,0,n)},hn=(i,t,[e,n,s,r],o)=>{let[a,l]=t(e,n),[c,h]=t(s,r),f=i.attributes.position,u=i.attributes.uv,d=o&&t(...o),p=i.attributes.normal;for(let v=0;v<f.count;v++){let m=d&&p.getZ(v)<-.5;u.setXY(v,((m?d[0]:f.getX(v))-a)/(c-a),((m?d[1]:f.getY(v))-h)/(l-h))}return i};function Pf(i,t,e,{canvasTexture:n,physical:s,standard:r,add:o,slab:a,grain:l,brushed:c,art:h}){let f=x=>{for(let L of[i,t,e])for(let Z of L.children)Z.userData.part??=x},u=41,d=()=>((u=u*16807%2147483647)-1)/2147483646,p=(x,L,Z)=>n((x[2]-x[0])*L,(x[3]-x[1])*L,at=>{at.scale(L,L),at.translate(-x[0],-x[1]),Z(at)}),v=x=>r({roughness:.6,metalness:.12,bumpMap:l,bumpScale:.5,...x}),m=r({color:11842216,roughness:.5,metalness:1,envMapIntensity:1,roughnessMap:c,studio:.55}),g=r({color:9606298,roughness:.42,metalness:1,envMapIntensity:1,roughnessMap:c,studio:.6}),b=r({color:14263361,roughness:.3,metalness:1,envMapIntensity:1.2}),E=r({color:12614226,roughness:.42,metalness:1,studio:.6}),M=v({color:1382171}),A=(x,L,Z,at,ht=17,ft="#cfd3d8")=>{x.fillStyle=ft;let kt=at/ht;for(let Gt=0;Gt<ht;Gt++)for(let qt=0;qt<ht;qt++){let ie=(vt,jt)=>vt>=0&&vt<5&&jt>=0&&jt<5&&(vt%4===0||jt%4===0||vt===2&&jt===2);(ie(Gt,qt)||ie(ht-1-Gt,qt)||ie(Gt,ht-1-qt)||d()>.52&&!(Gt<6&&qt<6||Gt>ht-7&&qt<6||Gt<6&&qt>ht-7))&&x.fillRect(L+Gt*kt,Z+qt*kt,kt*.96,kt*.96)}},S=(x,L,Z,at,ht,ft,kt=500,Gt=0)=>{x.save(),x.translate(Z,at),x.rotate(Gt),x.fillStyle=ft,x.font=`${kt} ${ht}px "Segoe UI", Roboto, system-ui, sans-serif`,x.fillText(L,0,0),x.restore()},_=r({roughness:.39,metalness:.95,studio:.65}),T=5418371,N=13289141,R=14197582,D=(x,L,Z,at,ht=.115)=>{let ft=new ln,kt=new Xi(new sn(ht,ht,.07,20),_,L.length),Gt=new Xi(new Ke(ht*1.15,.024,.01),M,L.length*2);L.forEach(([qt,ie,vt=R],jt)=>{let[Le,Se]=Z(qt,ie);ft.position.set(Le,Se,at),ft.rotation.set(Math.PI/2,0,0),ft.updateMatrix(),kt.setMatrixAt(jt,ft.matrix),kt.setColorAt(jt,new _e(vt));for(let Ie of[0,1])ft.position.z=at+.035,ft.rotation.set(0,0,jt*.7+Ie*Math.PI/2),ft.updateMatrix(),Gt.setMatrixAt(jt*2+Ie,ft.matrix)}),x.add(kt,Gt)},O=1.43/108.9,I=(x,L)=>[(x-297.6375)*O,xn(481,233)[1]-(L-251.8)*O],G=(x,L)=>I(595.275-x,L+1.931),H=(x,L,Z)=>Array.from({length:20},(at,ht)=>[x+Z*Math.cos(ht*Math.PI/10),L+Z*Math.sin(ht*Math.PI/10)]),tt=(x,L,Z,at=.1,ht=.02)=>o(i,zt(x,xn,L,ht),Z,0,0,at),[X,...w]=[...mf,...Gh.map(([x,L])=>H(x,L,4))];o(i,zt(X,I,.1,.004,w),r({color:1644827,roughness:.55,metalness:.28}));let W={J6400:25,J6501:20,J6708:15,J6600:12,J6701:12,J6801:12,J6200:5,J6102:5,J5400:4},V=r({color:16777215,roughness:.62}),z=r({color:12170664,roughness:.46,metalness:.42}),K=new Set(bf.split(" "));function mt(x,L,Z,at,ht,ft=[],kt=[]){let Gt=[],qt=[],ie=[],vt=(jt,Le,Se,Ie,Kt,De,Xt,de=0)=>Gt.push([jt,Le,ht+at*(Kt+De/2),Se,Ie,De,Xt,de]);for(let[jt,...Le]of ft){let Se=o(x,zt(jt,Z,.088,0,Le),z);Se.position.z=at>0?ht:ht-.088}for(let[jt,Le,Se,Ie,Kt,De]of L){let[Xt,de]=Z(Le,Se),le=Ie*O,xe=Kt*O,Ne=-at*De*Math.PI/180,Gn=jt[0];if(jt.startsWith("TP"))qt.push([Xt,de,ht+at*.004,le,xe,.009,15187569,0]);else if(W[jt]){let te=xe>le,Ee=W[jt],ke=te?xe:le,me=ke*.82/Ee;vt(Xt,de,le,xe,0,.03,12236718),vt(Xt,de,le-.03,xe-.03,.03,.044,1315608),vt(Xt,de,te?le*.2:ke*.8,te?ke*.8:xe*.2,.074,.012,2368554);for(let Qe=0;Qe<Ee;Qe++)for(let Je of[-1,1])for(let[ts,Fi,mi]of[[.29,.2,15249746],[.5,.1,14207396]]){let Oi=(Qe-(Ee-1)/2)*me,es=Je*ts;vt(Xt+(te?le*es:Oi),de+(te?Oi:xe*es),te?le*Fi:me*.52,te?me*.52:xe*Fi,ts>.4?.012:.074,.009,mi)}}else if(jt==="J6101"||jt==="J6201"){vt(Xt,de,le,xe,0,.05,1513243);for(let te of[-1,1])for(let Ee of[-1,1])vt(Xt+te*le*.23,de+Ee*xe*.4,le*.22,xe*.13,.05,.03,15056230)}else if(Gn==="J"){let te=Math.cos(Ne),Ee=Math.sin(Ne),ke=(me,Qe)=>[Xt+me*te-Qe*Ee,de+me*Ee+Qe*te];if(Math.abs(le-xe)<.04){vt(Xt,de,le*.96,xe*.96,0,.035,10129527,Ne);for(let[me,Qe,Je]of[[.77,.044,15186785],[.51,.06,1315605],[.21,.074,15060881]])qt.push([Xt,de,ht+at*Qe,Math.min(le,xe)*me,Math.min(le,xe)*me,.021,Je,0])}else{let me=xe>le;vt(Xt,de,le*.94,xe*.94,0,.018,10326652,Ne),vt(...ke(me?0:-le*.1,me?xe*.1:0),me?le*.7:le*.66,me?xe*.66:xe*.7,.018,.03,14464104,Ne),vt(...ke(me?0:le*.2,me?-xe*.2:0),me?le*.42:le*.4,me?xe*.4:xe*.42,.048,.02,15781253,Ne)}}else if("USQY".includes(Gn)||jt.startsWith("FL")){let te=Math.min(.115,.027+Math.min(le,xe)*.21);vt(Xt,de,le,xe,0,.016,7694427,Ne),vt(Xt,de,le*.97,xe*.97,.016,te,Gn==="Y"?10066313:2566449,Ne),ie.push([jt,Xt,de,le*.95,xe*.95,ht+at*(te+.0175),Ne,Gn==="Y"])}else if(K.has(jt)){let te=xe>le;for(let Ee of[-1,1]){let ke=te?0:le*.3*Ee,me=te?xe*.3*Ee:0;vt(Xt+ke*Math.cos(Ne)-me*Math.sin(Ne),de+ke*Math.sin(Ne)+me*Math.cos(Ne),te?le*.86:le*.34,te?xe*.34:xe*.86,0,.006,12168588,Ne)}}else{let te=xe>le,Ee=Math.min(.072,.012+Math.min(le,xe)*.58),ke=Gn==="C"?10585191:Gn==="L"?5394514:2170918;vt(Xt,de,le*.94,xe*.94,0,Ee,ke,Ne);for(let me of[-1,1]){let Qe=te?0:le*.37*me,Je=te?xe*.37*me:0;vt(Xt+Qe*Math.cos(Ne)-Je*Math.sin(Ne),de+Qe*Math.sin(Ne)+Je*Math.cos(Ne),te?le*.98:le*.21,te?xe*.21:xe*.98,0,Ee+.003,12039336,Ne)}}}st(x,new Ke(1,1,1),Gt),st(x,new sn(.5,.5,1,28).rotateX(Math.PI/2),qt),ie.length&&$(x,ie,kt.map(([jt,Le,Se,Ie])=>[...Z(jt,Le),Se*O,Ie]),at)}function $(x,L,Z,at){let kt=L.reduce((Kt,De)=>Kt+De[3]*De[4],0),Gt=Math.sqrt(2048*2048*.66/kt),qt;for(L.sort((Kt,De)=>De[4]-Kt[4]);;Gt*=.96){let Kt=6,De=6,Xt=0;qt=[];for(let de of L){let le=de[3]*Gt,xe=de[4]*Gt;Kt+le+6>2048&&(Kt=6,De+=Xt+6,Xt=0),qt.push([Kt,De,le,xe]),Kt+=le+6,Xt=Math.max(Xt,xe)}if(De+Xt+6<=2048)break}let ie=n(2048,2048,Kt=>{Kt.fillStyle="#24262c",Kt.fillRect(0,0,2048,2048),Kt.textAlign="center",Kt.textBaseline="middle",L.forEach(([De,Xt,de,le,xe,,,Ne],Gn)=>{let[te,Ee,ke,me]=qt[Gn],Qe=me>ke*1.12,Je=Qe?me:ke,ts=Qe?ke:me,[Fi,mi]=(yf[De]??"").split("|");Kt.save(),Kt.beginPath(),Kt.rect(te-2,Ee-2,ke+4,me+4),Kt.clip();let Oi=Kt.createLinearGradient(te,Ee,te+ke,Ee+me);if(Oi.addColorStop(0,Ne?"#a9a99c":"#2b2d34"),Oi.addColorStop(1,Ne?"#8d8d82":"#212329"),Kt.fillStyle=Oi,Kt.fillRect(te-2,Ee-2,ke+4,me+4),Kt.translate(te+ke/2,Ee+me/2),Qe&&Kt.rotate(-Math.PI/2),Kt.fillStyle=Ne?"#34352f":"#c4c2ba",Fi){let es=(Ur,ic,Nr)=>(Kt.font='600 100px "Segoe UI", Roboto, sans-serif',Math.min(ic,100*Nr/Kt.measureText(Ur).width)),xs=es(Fi,ts*(mi?.27:.42),Je*.8);if(Kt.font=`600 ${xs}px "Segoe UI", Roboto, sans-serif`,Kt.fillText(Fi,0,mi?-xs*.42:0),mi){let Ur=es(mi,xs*.66,Je*.6);Kt.fillStyle="#8f9094",Kt.font=`500 ${Ur}px "Segoe UI", Roboto, sans-serif`,Kt.fillText(mi,0,xs*.6)}}Kt.restore();for(let[es,xs,Ur,ic]of Z)if(Math.abs(es-Xt)<le/2+.02&&Math.abs(xs-de)<xe/2+.02){let Nr=ke/le,Fr=te+ke/2+(es-Xt)*Nr*at,Or=Ee+me/2-(xs-de)*Nr,vs=Math.max(1.6,Math.min(Ur*Nr*.3,ts*.09));if(Kt.fillStyle=Ne?"#34352f":"#b9b7ae",Kt.beginPath(),ic){let sc=Math.sign(Fr-te-ke/2)||1,rc=Math.sign(Or-Ee-me/2)||1;Kt.moveTo(Fr+sc*vs,Or+rc*vs),Kt.lineTo(Fr-sc*vs,Or+rc*vs),Kt.lineTo(Fr+sc*vs,Or-rc*vs)}else Kt.arc(Fr,Or,vs,0,7);Kt.fill()}})}),vt=[],jt=[],Le=[];L.forEach(([,Kt,De,Xt,de,le,xe],Ne)=>{let[Gn,te,Ee,ke]=qt[Ne],me=Math.cos(xe),Qe=Math.sin(xe);for(let[ts,Fi]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let mi=ts*Xt/2,Oi=Fi*de/2;vt.push(Kt+mi*me-Oi*Qe,De+mi*Qe+Oi*me,le),jt.push((Gn+Ee*(ts*at+1)/2)/2048,1-(te+ke*(1-Fi)/2)/2048)}let Je=Ne*4;Le.push(...at>0?[Je,Je+1,Je+2,Je,Je+2,Je+3]:[Je,Je+2,Je+1,Je,Je+3,Je+2])});let Se=new je;Se.setAttribute("position",new we(vt,3)),Se.setAttribute("uv",new we(jt,2)),Se.setIndex(Le),Se.computeVertexNormals();let Ie=V.clone();Ie.map=ie,o(x,Se,Ie)}function st(x,L,Z){if(!Z.length)return;let at=new Xi(L,r({metalness:.43,roughness:.48}),Z.length),ht=new ln,ft=new _e;Z.forEach(([kt,Gt,qt,ie,vt,jt,Le,Se],Ie)=>{ht.position.set(kt,Gt,qt),ht.rotation.z=Se,ht.scale.set(ie,vt,jt),ht.updateMatrix(),at.setMatrixAt(Ie,ht.matrix),at.setColorAt(Ie,ft.setHex(Le))}),x.add(at)}mt(i,Os,I,1,.1,pf,kh),mt(i,zo,G,-1,0,df,zh);{let[x,L,Z,at]=[36,250,560,594],ht=2048/(Z-x),ft=n(2048,Math.round((at-L)*ht),vt=>{vt.scale(ht,ht),vt.translate(-x,-L),vt.strokeStyle="#8f7440",vt.lineWidth=1.3;for(let[jt,Le]of Gh)vt.beginPath(),vt.arc(jt,Le,5,0,7),vt.stroke();vt.fillStyle="#d9b264";for(let[jt,Le,Se]of Sf)vt.beginPath(),vt.arc(jt,Le,Se,0,7),vt.fill();vt.textAlign="center",vt.textBaseline="middle";for(let[jt,Le,Se,Ie,Kt]of Mf)vt.save(),vt.translate(Le,Se),vt.rotate(Kt*Math.PI/180),vt.font=`500 ${Ie*1.3}px "Segoe UI", Roboto, sans-serif`,vt.fillStyle=jt.startsWith("GL")?"#c9c7bf":"#b88a56",vt.fillText(jt,0,0),vt.restore()}),[kt,Gt]=I(x,at),[qt,ie]=I(Z,L);o(i,new gn(qt-kt,ie-Gt),r({map:ft,transparent:!0,roughness:.5,metalness:.35,polygonOffset:!0,polygonOffsetFactor:-2}),(kt+qt)/2,(Gt+ie)/2,.1012)}o(i,zt(_f[0],I,.045,.006,[H(63.05,580,7.4)]),z,0,0,.102),o(i,zt(xf[0],I,.022,.004),z,0,0,.101),o(i,zt(H(352.7,340.1,7.35),I,.111,.004,[H(352.7,340.1,4.6)]),z,0,0,.101);for(let[x,...L]of vf)o(i,zt(x,I,.13,.006,L),z,0,0,.101);f("board");let At=p([440,215,534,305],3,x=>{x.fillStyle="#17191d",x.fillRect(440,215,94,90),x.fillStyle="#c59751",x.beginPath(),x.roundRect(451,229,66,64,5),x.fill(),x.fillStyle="#272628";for(let[L,Z,at]of[[462,237,4],[470,242,5],[506,236,5],[499,241,4],[460,257,5],[482,254,7],[488,245,6],[481,265,5],[509,273,5],[464,282,6],[501,286,4]])x.beginPath(),x.arc(L,Z,at,0,7),x.fill()});o(i,hn(zt(ce(442,220,530,304),xn,.3,.02),xn,[440,215,534,305]),r({map:At,roughness:.44,metalness:.55}),0,0,-.02),f("selfie");let Ot=[534,212,689,342],wt=p(Ot,3,x=>{x.fillStyle="#111419",x.fillRect(534,212,155,130),x.fillStyle="#181b20",x.fillRect(541,222,140,107),x.fillStyle="#d3cfc0";for(let L=0;L<16;L++)for(let Z=0;Z<16;Z++)(!Z||L===15||(L===0||Z===15?(L+Z)%2===0:d()>.5))&&x.fillRect(582+Z*3.15,231+L*3.15,3.2,3.2);S(x,"GA11A811",657,284,13,"#999a99",400,-Math.PI/2),x.fillStyle="#a48346",x.fillRect(681,256,5,38)});o(i,hn(zt(ce(536,214,686,340),xn,.29,.025),xn,Ot),r({map:wt,roughness:.56,metalness:.33}),0,0,-.045),tt(ce(584,209,641,216),.062,M,.123,.008),o(i,zt([[545,310],[583,310],[586,302],[638,302],[641,310],[675,310],[675,332],[625,332],[622,328],[617,328],[614,332],[562,332],[560,328],[554,328],[551,332],[545,332]],xn,.017,.003,[[570,322],[598,311],[626,311],[651,322]].map(([x,L])=>H(x,L,5))),g,0,0,.245);let ve=i.children.length;for(let[x,L]of[[556.4,358],[698,344]])o(i,zt(H(x,L,15),xn,.02,.004,[H(x,L,7)]),g,0,0,-.09);D(i,[[556.4,358,T],[698,344,T]],xn,-.045,.1);for(let x of i.children.slice(ve))x.userData.part="earScrews";o(i,zt(ce(550,233,672,324),xn,.025,.008),g,0,0,-.069);for(let x of[557,612])for(let L of[239,280])o(i,zt(ce(x,L,x+49,L+36),xn,.012,.004),M,0,0,-.08);tt([[683,260],[689,260],[689,281],[699,283],[716,278],[727,279],[728,265],[747,267],[751,273],[751,305],[741,305],[740,311],[727,309],[726,299],[713,296],[693,301],[684,301]],.016,E,.226,.002);for(let x of[272,289])tt(ce(728,x,749,x+14),.011,b,.243,.002),tt([[687,x+14],[699,x+13],[714,x+9],[730,x+10],[730,x+13],[714,x+12],[699,x+16],[687,x+17]],.006,b,.243,0);f("earpiece");let Q=n(128,128,x=>{x.fillStyle="#c07a2a",x.fillRect(0,0,128,128),x.strokeStyle="#8f5618",x.lineWidth=3;for(let L=-8;L<16;L++)x.beginPath(),x.moveTo(L*12,0),x.lineTo(L*12+128,128),x.moveTo(L*12+128,0),x.lineTo(L*12,128),x.stroke()});Q.wrapS=Q.wrapT=os,Q.repeat.set(1.6,1.6);let xt=(x,L,Z,at,ht,ft,kt,Gt=220)=>{let qt=a(L,Z,.015,.006,0),ie=qt.attributes.position;for(let vt=0;vt<ie.count;vt++)qt.attributes.uv.setXY(vt,ie.getX(vt)/L+.5,ie.getY(vt)/Z+.5);return o(x,qt,new Yi({transparent:!0,roughness:.5,map:n(L*Gt,Z*Gt,vt=>kt(vt,L*Gt,Z*Gt))}),at,ht,ft)},q=(x,[L,Z],at,ht,[ft,kt],[Gt,qt],ie)=>{let[vt,jt]=xn(ft,kt),Le=zt(ce(-Gt/2,-qt/2,Gt/2,qt/2),(te,Ee)=>[te,Ee],.054,.012);o(i,Le,g,vt,jt,.184),xt(i,Gt*.66,qt*.66,vt,jt,.241,(te,Ee,ke)=>{te.fillStyle="#363639",te.fillRect(0,0,Ee,ke);let me=Math.min(Ee,ke)/10;te.fillStyle="#c3c1b7";for(let Qe=0;Qe<Ee/me;Qe++)for(let Je=0;Je<ke/me;Je++)d()>.49&&te.fillRect(Qe*me,Je*me,me,me)});let Se=n(256,192,(te,Ee,ke)=>{te.fillStyle="#713a17",te.fillRect(0,0,Ee,ke);for(let me=4;me<Ee;me+=9)te.fillStyle="#af6225",te.fillRect(me,0,3,ke),te.fillStyle="#df954645",te.fillRect(me+3,0,1,ke);te.fillStyle="#371e0dc0",te.fillRect(0,56,Ee,ie.length*44+8),te.textAlign="center",ie.forEach((me,Qe)=>S(te,me,Ee/2,92+Qe*44,39,"#f7e7cd",700))}),Ie=(L?Gt:qt)*.42,Kt=[x[0]+L*(at-.018),x[1]+Z*(at-.018)],De=[vt-L*Ie,jt-Z*Ie],Xt=new ls([new F(...Kt,.155),new F(Kt[0]+L*.045,Kt[1]+Z*.045,.245),new F(De[0]-L*.045,De[1]-Z*.045,.265),new F(...De,.216)]),de=12,le=new gn(1,1,1,de),xe=le.attributes.position,Ne=new F;for(let te=0;te<=de;te++){Xt.getPoint(te/de,Ne);let Ee=ht*.5;xe.setXYZ(te*2,Ne.x+Z*Ee,Ne.y-L*Ee,Ne.z),xe.setXYZ(te*2+1,Ne.x-Z*Ee,Ne.y+L*Ee,Ne.z)}le.computeVertexNormals();let Gn=le.attributes.normal.getZ(de)>0;o(i,le,r({map:Se,roughness:.46,metalness:.24,side:Gn?oi:_n})),o(i,le.clone(),r({color:8209440,roughness:.5,metalness:.24,side:Gn?_n:oi}))},ot=r({color:1842465,roughness:.52,metalness:.28}),ct=r({color:1447964,roughness:.39,metalness:.4,side:Mn,studio:.28}),Et=s({map:n(192,192,x=>Wh(x,96,96,96)),roughness:.48,metalness:.15,clearcoat:.5,clearcoatRoughness:.12,studio:.15}),yt=(x,L,Z,at,ht,ft,kt)=>{let Gt=Pi[x],qt=L/2,ie=x!=="macro",vt=new ze;vt.position.set(...Gt,-.065),i.add(hi("camera-"+x,vt));let jt=(Xt,de)=>[[-Xt+de,-Xt],[Xt-de,-Xt],[Xt,-Xt+de],[Xt,Xt-de],[Xt-de,Xt],[-Xt+de,Xt],[-Xt,Xt-de],[-Xt,-Xt+de]],Le=(Xt,de)=>[Xt,de],Se=x==="main"?.465:.39;o(vt,zt(jt(qt,.04),Le,Se-.045,.017),ot);let Ie=qt*(ie?.854:.93);if(o(vt,zt(jt(qt-.008,Z),Le,.065,.012),ie?g:ot,0,0,Se-.06),ie){o(vt,zt(jt(qt-.021,Z),Le,.021,.004,[jt(qt-.045,Z-.009)]),m,0,0,Se);for(let Xt of[-1,1])o(vt,new Ke(.023,L*.39,.12),m,Xt*(qt-.004),0,Se-.095)}let Kt=[[1,0],[1,.034],[.96,.052],[.88,.052],[.86,.048],[.83,.084],[.8,.094],[.73,.094],[.695,.14],[.64,.155],[.57,.155],[.51,.129],[at+.055,.092],[at,.092],[at,.071]],De=new go(Kt.map(([Xt,de])=>new Tt(Xt*Ie,de)),48);o(vt,De.rotateX(Math.PI/2),ct,0,0,Se);for(let Xt=0;Xt<8;Xt++){let de=Xt*Math.PI/4+Math.PI/8,le=o(vt,new Ke(.04,Ie*.22,.028),ot,Math.cos(de)*Ie*.97,Math.sin(de)*Ie*.97,Se+.052);le.rotation.z=de}o(vt,new si(Ie*at,40),Et,0,0,Se+.075),q(Gt,[kt,0],qt,L*.6,ft,[.34,kt>0?.9:.86],ht)};yt("main",1.17,.26,.348,["A48N03J"],[369,361],1),f("cameraMain"),yt("macro",.84,.055,.24,["OFF2406","YL353 A0"],[127,486],-1),f("cameraMacro"),yt("wide",.84,.14,.39,["F5S07D","R1331"],[167,611],-1),f("cameraWide"),q(xn(486,262),[0,-1],.4,.54,[479,355],[.72,.28],["R1305"]);{let[x,L]=xn(486,262),Z=new ze;Z.position.set(x,L,-.04),Z.rotation.y=Math.PI,i.add(hi("selfie",Z)),o(Z,new sn(.36,.4,.1,8).rotateX(Math.PI/2).rotateZ(Math.PI/8),M),o(Z,new sn(.22,.25,.14,40).rotateX(Math.PI/2),r({color:723983,roughness:.3,metalness:.4}),0,0,.06),o(Z,new si(.09,24),s({color:660770,roughness:.05,clearcoat:1}),0,0,.132),o(Z,new Ke(.54,.17,.012),r({color:4336412,roughness:.6}),0,-.55,.008),xt(Z,.53,.16,0,-.55,.02,(at,ht,ft)=>{at.fillStyle="#422b1c",at.fillRect(0,0,ht,ft),at.textAlign="center",S(at,"A20S11N",ht/2,ft*.75,ft*.7,"#f3e6d2",700)})}f("selfie");let se=n(512,512,x=>{x.fillStyle="#808080",x.fillRect(0,0,512,512);for(let L=0;L<120;L++){let Z=d()*512,at=d()*512,ht=d()*7,ft=60+d()*190;x.strokeStyle=d()>.5?"#9a9a9a30":"#66666630",x.lineWidth=8+d()*34,x.beginPath(),x.moveTo(Z,at),x.quadraticCurveTo(Z+Math.cos(ht)*ft*.5+12,at+Math.sin(ht)*ft*.5,Z+Math.cos(ht)*ft,at+Math.sin(ht)*ft),x.stroke()}}),Ut=s({color:921362,roughness:.3,metalness:.55,clearcoat:.7,clearcoatRoughness:.25,bumpMap:se,bumpScale:.8,envMapIntensity:1.25}),ue=[220,390,780,1010];o(t,hn(zt([[470,640],[690,640],[690,762],[704,770],[704,850],[668,905],[668,1e3],[236,1e3],[232,762],[470,762]],xn,.02,.004),xn,ue),Ut,0,0,-.16),f("graphite");let ee=6.6,fe=8.5,B=.1,Oe=-1.3;o(i,a(ee,fe,.16,.5,.1,4),r({color:1710879,roughness:.42,metalness:.35,bumpMap:l,bumpScale:.3}),B,Oe,.24),o(i,a(ee-.12,.22,.06,.34,.04,3),r({color:1052948,roughness:.3,metalness:.4}),B,Oe+fe/2+.075,-.012);for(let x of[-1,1])o(i,new sn(.075,.075,fe-.1,14),r({color:1316120,roughness:.3,metalness:.45}),B+x*(ee/2-.02),Oe,.13);for(let x of[-1,1])o(i,new sn(.06,.06,ee-.2,14).rotateZ(Math.PI/2),r({color:1316120,roughness:.3,metalness:.45}),B,Oe+x*(fe/2-.02),.15);let _t=a(ee-.16,fe-.16,.1,.004,0),ae=_t.attributes.position;for(let x=0;x<ae.count;x++)_t.attributes.uv.setXY(x,ae.getX(x)/(ee-.16)+.5,ae.getY(x)/(fe-.16)+.5);o(i,_t,s({map:h.battery,roughness:.5,metalness:.1,clearcoat:.35,clearcoatRoughness:.32,bumpMap:l,bumpScale:.15,studio:.7}),B,Oe,.246);let pt=n(600,780,x=>{x.fillStyle="#17191d",x.fillRect(0,0,600,780);let L=x.createLinearGradient(0,0,600,0);L.addColorStop(0,"#555a63"),L.addColorStop(.08,"#999da6"),L.addColorStop(.42,"#646a74"),L.addColorStop(.94,"#989ba2"),L.addColorStop(1,"#5f636b"),x.fillStyle=L,x.fillRect(17,47,570,706),x.fillStyle="#111419",x.fillRect(100,47,230,40);for(let Z=0;Z<32;Z++)for(let at=0;at<39;at++){let ht=27+Z*17.7,ft=58+at*18;ht>97&&ht<332&&ft<90||(x.beginPath(),x.arc(ht,ft,5.6,0,Math.PI*2),x.fill())}x.fillStyle="#ffffff28",x.fillRect(17,47,12,706),x.fillRect(564,47,16,706)}),Pe=o(i,new gn(ee-.18,fe-.19),r({map:pt,roughness:.58,metalness:.34,studio:.4}),B,Oe,-.263);Pe.rotation.y=Math.PI;let Zt=new gn(1,1,8,1);for(let x=0;x<18;x++){let L=x%9/8,Z=L*Math.PI*.95;Zt.attributes.position.setXYZ(x,B+ee/2-.09+.159*Math.sin(Z),Oe+(x<9?4.11:-3.68),.075+.17*Math.cos(Z)),Zt.attributes.uv.setXY(x,.986+L*.014,x<9?.996:.058)}Zt.computeVertexNormals(),o(i,Zt,r({map:h.battery,roughness:.46,metalness:.13,side:Mn}));let re=[[628,695],[693,695],[693,744],[736,744],[773,773],[773,806],[700,806],[685,789],[642,789],[628,779]],P=[620,680,780,810],y=p(P,3,x=>{x.fillStyle="#151619",x.fillRect(620,680,160,130);for(let L=0;L<5;L++)x.strokeStyle="#393a3f",x.lineWidth=1.7,x.beginPath(),x.moveTo(650+L*5,709),x.lineTo(650+L*5,750),x.quadraticCurveTo(650+L*5,782-L*5,685,782-L*5),x.lineTo(751,782-L*5),x.stroke();x.fillStyle="#d8d3c6",x.beginPath(),x.arc(641,765,7,0,7),x.fill(),S(x,"TH  B+",637,739,8,"#c5c7c9"),S(x,"BS  ID",637,748,8,"#c5c7c9")});o(i,hn(zt(re,xn,.032,.006),xn,P),r({map:y,roughness:.48}),-.185,.064,.25),o(i,zt(ce(-.31,-.15,.31,.15),(x,L)=>[x,L],.098,.01),g,...I(409.05,574.65),.193),f("battery");let Y=I(329.7,569),dt=cn(523,638),lt=(x,L)=>{let Z=(L-30)/525.5;return[Y[0]+(x-125)/54+Z*(dt[0]-Y[0]+10/54),Y[1]+(dt[1]-Y[1])*Z]},Rt=[85,16,160,570],Ct=p(Rt,5,x=>{x.fillStyle="#15171b",x.fillRect(85,16,75,554),x.strokeStyle="#1f2228",x.lineWidth=.7;for(let L=0;L<30;L++)x.beginPath(),x.moveTo(95+L*2,20),x.lineTo(95+L*2,570),x.stroke();S(x,"MAIN",105,94,11,"#e8ebef",500),S(x,"SUB",113,474,11,"#e8ebef",500),S(x,"3610K11M0A",101,200,10,"#dfe3e8",500,Math.PI/2),S(x,"FPV01",101,264,5,"#dfe3e8",500,Math.PI/2),x.strokeStyle="#e8ebef",x.lineWidth=1,x.strokeRect(114,184,6,106),x.beginPath(),x.moveTo(108,184),x.lineTo(117,168),x.lineTo(126,184),x.closePath(),x.fillStyle="#15171b",x.fill(),x.stroke(),x.fillStyle="#30343b",x.fillRect(98,494,48,8),x.fillRect(98,507,48,2)});o(t,hn(zt([[97,36],[151,36],[151,94],[156,137],[156,408],[145,465],[145,535],[138,545],[94,545],[100,530],[100,395],[97,384]],lt,.03,.006),lt,Rt,[90,300]),r({map:Ct,roughness:.4,metalness:.3}),0,0,-.12),o(t,zt(ce(97,22,153,38),lt,.09,.012),g,0,0,-.15),o(t,zt(ce(90,543,140,568),lt,.09,.012),g,0,0,-.15),f("mainCable");let it=new ze;hi("displayFlex",it);let rt=(x,L,Z,at=0,ht=.015)=>o(it,zt(x,cn,L,ht),Z,0,0,at),bt=(x,L)=>cn(352+x*.36,588+L*.37),Wt=[[0,288],[9,279],[91,279],[110,266],[110,202],[120,192],[164,192],[177,179],[177,55],[188,40],[427,40],[428,55],[436,65],[449,69],[462,64],[469,53],[469,40],[664,40],[682,32],[696,6],[765,6],[779,20],[779,110],[750,143],[750,348],[730,366],[730,386],[619,386],[600,405],[560,405],[545,372],[269,372],[246,407],[131,407],[112,390],[8,390],[0,370]],U=[[61,333],[708,182]],nt=(x,L)=>Array.from({length:20},(Z,at)=>[x+25*Math.cos(at*Math.PI/10),L+25*Math.sin(at*Math.PI/10)]),gt=[0,0,780,445],Mt=p(gt,1,x=>{x.fillStyle="#19191d",x.fillRect(0,0,780,445),x.lineWidth=3,x.strokeStyle="#383438";for(let L=0;L<5;L++)x.beginPath(),x.moveTo(270,55+L*11),x.lineTo(315,55+L*11),x.lineTo(337,77+L*11),x.lineTo(605,77+L*11),x.lineTo(700,22+L*11),x.stroke();for(let[L,Z]of U)x.strokeStyle="#c8a571",x.lineWidth=11,x.beginPath(),x.arc(L,Z,36,.15,5.85),x.stroke();for(let[L,Z,at,ht]of[[194,163,3,2],[140,341,6,4],[610,194,2,3],[611,264,5,4],[267,194,4,1],[308,78,1,7]])for(let ft=0;ft<at;ft++)for(let kt=0;kt<ht;kt++)x.fillStyle="#786858",x.fillRect(L+13*ft,Z+14*kt,9,10),x.fillStyle="#dad7c9",x.fillRect(L+13*ft+2,Z+14*kt+1,5,5);S(x,"4\u20136",197,314,31,"#d8be91",600),S(x,"MCHMK40\u20135G",715,226,18,"#d8be91",600,Math.PI/2),S(x,"CY2106C",689,241,19,"#d8be91",600,Math.PI/2)});o(i,hn(zt(Wt,bt,.1,.005,U.map(x=>nt(...x))),bt,gt,[420,250]),r({map:Mt,roughness:.52,metalness:.3}));let St=(x,L,Z,at,ht,ft,kt)=>o(i,new Ke(Z*.36/109.7,at*.37/109.7,ft),kt,...bt(x,L),ht+ft/2);St(476,133,291,71,.1,.046,g),St(476,133,268,59,.146,.038,M);for(let x of[341,612])St(x,133,19,63,.145,.055,m);for(let x=0;x<20;x++)for(let L of[112,154])St(374+10.7*x,L,5,19,.184,.009,b);St(159,263,58,84,.1,.07,g),St(159,263,42,66,.17,.027,m);for(let x of[79,131])St(235,x,71,34,.1,.022,m),St(239,x,55,21,.124,.023,b).rotation.y=-.23;for(let[x,L]of[[235,238],[235,361],[581,238],[581,361]])St(x,L,39,66,.1,.02,b),o(i,zt(ce(x-15,L-27,x+15,L+27),bt,.061,.018),m,0,0,.12);St(724,68,72,60,.1,.035,g),o(i,new sn(.082,.082,.04,18).rotateX(Math.PI/2),b,...bt(724,68),.152),rt([[635,548],[649,535],[773,535],[792,552],[792,728],[636,728]],.2,M,0,.015),rt(ce(645,545,784,722),.036,m,.2,.007),rt(ce(657,550,776,661),.015,ot,.236,.003);for(let x=0;x<6;x++){let L=655+x*23;rt(ce(L,666,L+9,680),.006,M,.237,.001),o(it,new sn(.027,.027,.012,10).rotateX(Math.PI/2),M,...cn(L+4,692),.24),x%2&&rt(ce(L-4,703,L+10,716),.008,g,.237,.002)}for(let x of[641,786])for(let L of[566,615,681])rt(ce(x-4,L-12,x+4,L+12),.06,g,.192,.008);let Lt=I(195.7,572),oe=cn(714,535),ut=(x,L)=>[Lt[0]+(x-75)*(oe[0]-Lt[0])/136,Lt[1]+(L-58)*(oe[1]-Lt[1])/420],ye=[50,50,232,481],Qt=p(ye,3,x=>{x.fillStyle="#11151d",x.fillRect(50,50,182,431),x.strokeStyle="#232833",x.lineWidth=.35;for(let L=0;L<14;L++)x.beginPath(),x.moveTo(60+2.2*L,70),x.lineTo(60+2.2*L,342-L*1.45),x.lineTo(196+L*2,463),x.stroke();S(x,"3650K11M0A  >  FS2  \u2022  L",69,181,13,"#c4c8d0",500,Math.PI/2),x.fillStyle="#343844",x.fillRect(183,446,48,4)}),Ft=hn(zt([[57,76],[93,76],[93,320],[95,326],[215,439],[227,457],[227,465],[195,465],[191,458],[161,445],[60,350],[56,341]],ut,.03,.004),ut,ye),{normal:Ce,uv:Xe}=Ft.attributes;for(let x=0;x<Ce.count;x++)Ce.getZ(x)<-.99&&Xe.setXY(x,.04,.02);o(it,Ft,r({map:Qt,roughness:.47,metalness:.21}),0,0,-.313),o(it,zt(ce(57,120,59,145),ut,.006,0),b,0,0,-.319);let Un=(x,L,Z)=>{let at=zt(Z,(ht,ft)=>[-ft,ut(75,ht)[1]],ut(L,0)[0]-ut(x,0)[0],0);o(it,at.rotateY(Math.PI/2),M,ut(x,0)[0],0,0)};Un(57,93,[[76,-.313],[73,-.266],[71,.155],[68,.19],[61,.19],[61,.22],[69,.22],[72.3,.161],[74.4,-.256],[76,-.283]]),o(it,zt(ce(51,52,99,64),ut,.065,.009),g,0,0,.186),Un(195,227,[[465,-.313],[468,-.295],[473,-.048],[476,-.025],[482,-.025],[482,.005],[475,.005],[472,-.028],[467,-.267],[465,-.283]]),rt([[639,549],[653,537],[773,537],[787,552],[787,701],[779,702],[779,721],[652,721],[652,706],[639,706]],.032,m,-.032,.006),rt([[785,552],[812,552],[819,563],[851,563],[851,682],[785,682]],.063,M,.006,.006),rt(ce(813,569,845,675),.035,g,.069,.004),rt(ce(817,573,841,671),.024,M,.104,.003);for(let x=0;x<20;x++)for(let L of[-1,1])o(it,new Ke(.046,.019,.009),b,jl[0]+L*.073,jl[1]+(x-9.5)*.041,.132);f("usbBoard");{let[x,L]=cn(555,559),Z=new ze;Z.position.set(x,L,0),i.add(hi("motor",Z)),o(Z,a(.86,.78,.07,.32,.035,4),g,0,0,.32),o(Z,a(.76,.7,.03,.008,.002,1),v({color:1711393,roughness:.8}),.02,0,.328),xt(Z,.4,.4,.02,.02,.332,(at,ht,ft)=>{at.beginPath(),at.arc(ht/2,ft/2,ht/2,0,7),at.clip(),at.fillStyle="#c6c9cc",at.fillRect(0,0,ht,ft);for(let kt=0;kt<16;kt++)for(let Gt=0;Gt<16;Gt++)d()>.52&&(at.fillStyle="#4c5055",at.fillRect(kt*ht/16,Gt*ft/16,ht/16,ft/16))});for(let at of[.17,.35])o(Z,a(.16,.2,.02,.04,.008,2),b,at,-.47,.12),o(Z,new sn(.018,.018,.01,12).rotateX(Math.PI/2),M,at,-.47,.122)}f("motor");{let[x,L]=cn(497,714),Z=new ze;Z.position.set(x,L,.16),i.add(hi("usb",Z));let at=(ft,kt,Gt)=>{let qt=new ri,ie=kt/2,vt=ft/2-ie;if(qt.absarc(vt,0,ie,-Math.PI/2,Math.PI/2),qt.absarc(-vt,0,ie,Math.PI/2,Math.PI*1.5),Gt){let jt=new cs,Le=Gt/2,Se=ft/2-ie;jt.absarc(Se,0,Le,-Math.PI/2,Math.PI/2),jt.absarc(-Se,0,Le,Math.PI/2,Math.PI*1.5),qt.holes.push(jt)}return qt},ht=(ft,kt)=>new hs(ft,{depth:kt,bevelEnabled:!1,curveSegments:16}).rotateX(Math.PI/2);o(Z,ht(at(.92,.34,.26),.54),g,0,.3,0),o(Z,ht(at(1.02,.39,.34),.055),M,0,-.237,0),o(Z,new Ke(.62,.5,.06),v({color:855568}),0,-.1,0);for(let ft=0;ft<8;ft++)o(Z,new Ke(.03,.16,.066),b,-.24+ft*.069,-.27,0);o(Z,new Ke(.79,.19,.024),m,0,.19,.176),o(Z,new Ke(.83,.018,.011),g,0,.09,.188);for(let ft=0;ft<5;ft++)o(Z,new sn(.018,.018,.009,10).rotateX(Math.PI/2),g,(ft-2)*.065,.195,.189);for(let ft of[-.505,.505])for(let kt of[.2,-.12])o(Z,new Ke(.13,.1,.03),g,ft,kt,-.05);for(let[ft,kt,Gt,qt,ie]of[[430,612,30,14,0],[466,612,30,14,0],[584,614,36,14,1],[598,634,26,14,0],[455,634,26,24,2],[512,632,14,12,2],[530,632,14,12,2],[548,630,14,12,2],[402,712,16,20,2]]){let[vt,jt]=cn(ft,kt);o(i,new Ke(Gt/110,qt/110,.06),[b,m,M][ie],vt,jt,-.03)}for(let ft=0;ft<12;ft++)St(296+ft*20,223,10,36,-.055,.055,b);for(let[ft,kt,Gt]of[[197,88,5],[310,126,6],[575,82,4],[672,267,3]])for(let qt=0;qt<Gt;qt++)St(ft+qt*14,kt,8,16,-.035,.035,m)}f("usbBoard");let zn,Ii=(x,L)=>zn(595.275-x,L+1.931);{let[x,L]=cn(132,617),[Z,at]=[116.55,372.65],ht=zn=(kt,Gt)=>[x+(kt-Z)*O,L-(Gt-at)*O],ft=[[111.15,317.6],[121.1,422.6]];o(e,zt(gf[0],ht,.1,.006,ft.map(([kt,Gt])=>H(kt,Gt,6.1))),r({color:1776928,roughness:.55,metalness:.25}));for(let[kt,Gt]of ft)o(e,new ws(.083,.012,8,28),g,...ht(kt,Gt),.1),o(e,new sn(.05,.05,.02,20).rotateX(Math.PI/2),M,...ht(kt,Gt),.07);mt(e,Kl,ht,1,.1),mt(e,Ql,Ii,-1,0),o(e,new ws(.115,.014,8,32),z,...Ii(471.6,421.4),-.004)}f("antennaBoard");let Qi=[bt(724,68),cn(604,585),cn(622,540),cn(660,516),cn(800,512),cn(866,505),cn(874,470),[3.5,-4],[3.5,0],[3.5,2.6],[3.47,3.4],[3.36,3.98],I(545.37,510.54)],ks=new ls(Qi.map(([x,L])=>new F(x,L,.19)));o(i,new xo(ks,120,.033,8),r({color:15330028,roughness:.45,metalness:.05}));let kn=I(523.75,546.07);for(let[x,L]of[[Qi[0],0],[Qi.at(-1),.24],[kn,.62]]){let Z=new ze;x===kn&&(Z.userData.part="coaxBlack"),Z.position.set(...x,.17),Z.rotation.z=L,i.add(Z),o(Z,new sn(.092,.092,.05,24).rotateX(Math.PI/2),z,0,0,.03),o(Z,new Ke(.13,.15,.045),z,0,-.11,.03),o(Z,new Ke(.1,.08,.06),z,0,-.215,.03)}f("coax");{let[x,L]=I(105.13,576.19),Z=hi("keyFlex",new ze),at=(De,Xt)=>[De,Xt];i.add(Z);let ht=s({map:Q,roughness:.4,metalness:.25,clearcoat:.6,side:Mn}),ft=r({color:15784360,roughness:.5});o(Z,zt(ce(x-.23,L-.125,x+.23,L+.125),at,.045,.006),M,0,0,.125);let kt=[[-.25,.13],[-.21,.13],[-.19,.155],[.19,.155],[.21,.13],[.25,.13],[.25,.08],[.235,.06],[.235,-.06],[.25,-.08],[.25,-.13],[.21,-.13],[.19,-.155],[-.19,-.155],[-.21,-.13],[-.25,-.13],[-.25,-.08],[-.235,-.06],[-.235,.06],[-.25,.08]].map(([De,Xt])=>[x+De,L+Xt]);o(Z,zt(kt,at,.04,.008),r({color:10985358,roughness:.56,metalness:.75,bumpMap:l,bumpScale:.25,studio:.5}),0,0,.17);let Gt=x+.02,qt=x+.17,ie=[[L-.13,.185],[L-.2,.188],[L-.25,.175],[L-.29,.14],[L-.31,.09],[L-.33,.055],[L-.37,.045]],vt=new gn(1,1,1,ie.length-1),jt=vt.attributes.position;ie.forEach(([De,Xt],de)=>{jt.setXYZ(de*2,Gt,De,Xt),jt.setXYZ(de*2+1,qt,De,Xt)}),vt.computeVertexNormals(),o(Z,vt,ht);let Le=L-.34,Se=Le-.13,Ie=-3.43,Kt=-3.3;o(Z,zt([[qt,Le],[qt,Se],[Kt,Se],[Kt,1.98],[Kt-.07,1.9],[Kt-.07,1.42],[Ie-.07,1.42],[Ie-.07,1.94],[Ie,2.02],[Ie,Le]],at,.016,.003),ht,0,0,.035),o(Z,zt(ce(-3.1,Se+.035,-2.72,Le-.035),at,.006,.001),ft,0,0,.05),o(Z,zt(ce(Ie+.03,2.2,Kt-.03,2.6),at,.006,.001),ft,0,0,.05),o(Z,zt(ce(Ie-.085,.42,Kt-.055,1.5),at,.022,.008),r({color:10985358,roughness:.5,metalness:.8,studio:.5}),0,0,.03),o(Z,zt(ce(Ie-.06,.5,Kt-.08,1.36),at,.012,.004),r({color:1382171,roughness:.55}),0,0,.053),o(Z,new sn(.043,.046,.014,28).rotateX(Math.PI/2),z,(Ie+Kt)/2-.07,.93,.07);for(let De=0;De<4;De++)for(let Xt of[.6,1.26])o(Z,new Ke(.016,.05,.006),z,Ie-.046+De*.029,Xt,.067)}f("powerCable");{let L=(at,ht)=>[-3.52+(480-ht)/243*.5,3.4-(at-332)/243],Z=r({color:2895668,roughness:.5,metalness:.25});o(e,zt([[126,238],[173,238],[178,150],[240,150],[248,122],[470,122],[488,140],[490,186],[690,190],[706,206],[706,440],[690,466],[606,468],[596,498],[462,498],[430,496],[424,474],[236,474],[226,504],[84,504],[82,446],[430,440],[654,438],[656,242],[450,240],[440,172],[278,170],[276,314],[126,314]],L,.02,.004),Z,0,0,.2);for(let[at,ht,ft,kt]of[[136,240,178,278],[224,240,270,272],[224,276,270,308]])o(e,zt(ce(at,ht,ft,kt),L,.008,.001),b,0,0,.22);for(let at of[150,515])o(e,zt(ce(at-52,458,at+52,502),L,.03,.004),m,0,0,.22),o(e,new sn(.05,.05,.03,20).rotateX(Math.PI/2),M,...L(at,480),.255)}f("volumeCable");let Nn=new ze,Pr=[80,8,460,592],Di=(x,L)=>[(x-268)/245,(300-L)/245];{let[x,L]=cn(714,640);Nn.position.set(x,L,.07),i.add(hi("tray",Nn))}let Gs=p(Pr,1.5,x=>{x.fillStyle="#17191c",x.fillRect(80,8,380,584)});o(Nn,hn(zt([[80,40],[100,16],[400,16],[440,40],[440,60],[425,80],[425,240],[445,262],[445,470],[92,470],[92,262],[110,240],[110,80],[80,60]],Di,.1,.012,[ce(150,92,356,168),ce(150,260,356,350)]),Di,Pr),r({map:Gs,roughness:.5,metalness:.15,bumpMap:l,bumpScale:.5}),0,0,0);let ko=p([105,45,408,420],3,x=>{x.fillStyle="#c3bcae",x.fillRect(105,45,303,375),x.save(),x.translate(256,212),x.rotate(Math.PI),x.textAlign="center",S(x,"SIM1",0,20,62,"#938c7f",700),x.restore(),x.save(),x.translate(256,378),x.rotate(Math.PI),x.textAlign="center",S(x,"Face To Screen",0,10,32,"#857e72",600),x.restore()});o(Nn,hn(zt([[112,52],[400,52],[400,412],[142,412],[112,384]],Di,.012,.003,[ce(148,90,358,170),ce(148,258,358,352)]),Di,[105,45,408,420]),r({map:ko,roughness:.42,metalness:.85,roughnessMap:c,studio:.5}),0,0,.1),o(Nn,zt(ce(78,470,448,512),Di,.13,.02),M,0,0,-.015),o(Nn,zt(ce(68,512,456,542),Di,.16,.05),r({color:11740716,roughness:.55}),0,0,-.03),o(Nn,a(1.98,.2,.09,.22,.06,5),s({color:1382429,roughness:.3,metalness:.7,clearcoat:.6}),0,-266/245,.16),f("simTray");let Lr=[125,110,895,640],ji=[[156,173],[432,184],[736,147],[863,193],[177,320],[340,356,T],[587,259,T],[865,371],[164,605],[458,607],[831,613]],ec=p(Lr,2,x=>{x.fillStyle="#23262d",x.fillRect(125,110,770,530);let L="#b9b2a4",Z=ht=>{x.beginPath(),ht.forEach(([ft,kt],Gt)=>Gt?x.lineTo(ft,kt):x.moveTo(ft,kt)),x.closePath(),x.fill()};x.fillStyle=L,Z([[358,138],[480,140],[480,232],[456,232],[450,208],[392,204],[386,230],[386,330],[368,338],[368,405],[358,405]]),Z([[795,140],[842,140],[866,172],[866,222],[852,236],[852,282],[842,282],[842,230],[830,226],[838,372],[782,372],[782,232],[795,228]]),Z([[788,382],[866,382],[866,396],[852,402],[852,538],[788,538],[788,510],[820,510],[820,420],[836,414],[836,402],[788,398]]);let at=(ht,ft,kt,Gt,qt,ie,vt)=>{x.beginPath(),x.roundRect(ht,ft,kt,Gt,qt),x.fillStyle=ie,x.fill(),x.lineWidth=2,x.strokeStyle=vt,x.stroke()};at(490,146,262,477,15,"#191c22","#0e0f12"),at(526,221,176,369,[8,8,50,24],"#0b0d11","#34373d"),at(530,245,168,340,[6,6,46,22],"#292d34","#3f434b"),at(598,250,61,24,3,"#1a1d23","#353a42"),at(602,247,53,21,3,"#272b31","#16181b");for(let[ht,ft]of[[564,324],[665,324],[614,356],[564,424],[665,424],[652,474],[614,490],[564,524],[665,524],[692,356],[692,422],[692,490],[570,559],[609,559],[648,557]])at(ht-5,ft-5,10,11,5,"#101217","#3b3f45"),x.fillStyle="#25282d",x.fillRect(ht-3,ft,6,4);for(let ht=0;ht<4;ht++)at(371,503+ht*15,97,6,2,"#1f2227","#292c31");S(x,"DM F0595 DG A 2021 10",513,208,17.5,"#e9ecef",500),S(x,"K11A0X5",582,382,13,"#a9b0ba",600),S(x,"1105",582,398,13,"#a9b0ba",600),A(x,580,412,56,17,"#9aa1ab");for(let[ht,ft]of ji)at(ht-18,ft-18,36,36,18,"#0c0d10","#595a5b");for(let[ht,ft]of[[176,451],[271,608],[394,150],[821,154],[721,597],[796,350]])at(ht-6,ft-6,12,12,6,"#0d0f12","#383a3d");x.fillStyle="#aeb1b5";for(let[ht,ft]of[[465,368],[445,441],[395,484],[434,540],[384,580],[766,358],[766,414],[766,470],[766,526],[832,578]])x.fillRect(ht-6,ft-7,12,14);x.fillStyle="#9c9c98",Z([[178,578],[226,576],[232,584],[262,584],[268,562],[350,562],[350,622],[240,618],[178,606]]),x.strokeStyle="#1b1d22",x.lineWidth=2,x.beginPath(),x.moveTo(353,230),x.lineTo(353,620),x.stroke()});o(t,hn(zt([[150,140],[360,138],[450,118],[552,118],[552,146],[700,146],[716,128],[800,134],[858,142],[888,190],[888,600],[862,628],[460,628],[366,622],[150,622],[136,600],[136,180]],In,.12,.015,[[[199,181],[351,181],[351,338],[293,338],[293,423],[272,445],[208,445],[208,436],[181,436],[181,347],[189,347],[189,332],[199,332]],[[218,459],[326,459],[326,478],[339,478],[339,549],[322,549],[322,569],[220,569],[220,548],[205,548],[205,478],[218,478]]]),In,Lr),r({map:ec,roughness:.56,metalness:.15,bumpMap:l,bumpScale:.6}),0,0,0),f("cover"),o(t,zt([[294,350],[312,346],[344,350],[344,418],[294,418]],In,.055,.009),z,0,0,.116).userData.part="micContact",o(t,new sn(.06,.06,.022,24).rotateX(Math.PI/2),z,...Pi.mic,.174).userData.part="micContact",o(t,new sn(.035,.035,.025,24).rotateX(Math.PI/2),ct,...Pi.mic,.177).userData.part="micContact",o(t,zt(ce(388,205,444,320),In,.045,.011),g,0,0,.12),o(t,zt(ce(396,213,436,273),In,.024,.006),m,0,0,.165),o(t,zt(ce(398,277,434,311),In,.035,.006),M,0,0,.165);for(let x=0;x<4;x++)for(let L of[279,304])o(t,zt(ce(402+8*x,L,406+8*x,L+7),In,.01,0),b,0,0,.2);o(t,zt(ce(408,287,424,302),In,.012,.002),E,0,0,.2),o(t,new si(.12,24),new ii({color:16107635}),...Pi.flash,.192),f("flash"),D(t,ji,In,.15,.102);let di=(x,L,Z,at)=>o(t,zt(x,In,at,.003),L,0,0,Z);di(ce(351,151,857,613),M,-.015,.014);for(let x=0;x<6;x++)di(ce(478,268+x*51,692,291+x*51),g,-.028,.014);di([[365,211],[449,211],[449,318],[393,318],[393,422],[351,422],[351,400],[370,400],[370,266],[365,266]],ot,-.048,.031),di([[303,376],[377,376],[377,403],[349,403],[349,428],[303,428]],M,-.05,.036),di([[355,403],[393,403],[393,481],[378,493],[378,552],[349,552],[349,478],[355,471]],ot,-.041,.024),di(ce(350,502,373,557),g,-.074,.033);for(let x=0;x<9;x++)di(ce(354,506+5*x,369,508+5*x),b,-.081,.008);f("cover");let Ui=new ze,Fn=new ze,Ir=Ln(452,424)[1];Fn.position.y=-Ir,Ui.add(hi("speaker",Fn));let Dr=[118,325,795,520],C=p(Dr,2,x=>{x.fillStyle="#1b1d21",x.fillRect(118,325,677,195),x.fillStyle="#8f8e88",x.beginPath(),[[196,336],[440,334],[440,374],[360,380],[360,464],[326,474],[192,472]].forEach(([L,Z],at)=>at?x.lineTo(L,Z):x.moveTo(L,Z)),x.fill(),x.fillStyle="#b9b2a4",x.beginPath(),[[138,450],[168,452],[174,478],[350,482],[356,498],[350,512],[176,510],[150,500],[140,480]].forEach(([L,Z],at)=>at?x.lineTo(L,Z):x.moveTo(L,Z)),x.fill();for(let[L,Z,at]of[[136,358,17],[428,350,17],[738,350,17],[148,490,17],[342,502,17],[738,498,17],[550,455,14],[732,394,7],[730,434,11]])x.fillStyle="#101115",x.beginPath(),x.arc(L,Z,at,0,7),x.fill(),x.strokeStyle="#46474c",x.lineWidth=2,x.stroke();x.fillStyle="#e4e6e8",x.beginPath(),x.roundRect(586,360,112,54,4),x.fill(),A(x,592,368,38,17,"#15171b"),A(x,496,364,38,13,"#7d828b"),S(x,"AAC 2108",468,424,12,"#a2a4aa",500),S(x,"IMEI1",638,378,10,"#212226"),S(x,"\u2022\u2022\u2022\u2022\u2022\u2022\u2022",638,391,9,"#212226"),S(x,"\u2022\u2022\u2022\u2022\u2022\u2022\u2022",638,403,9,"#212226")});o(Fn,hn(zt([[124,336],[440,330],[750,330],[772,350],[780,420],[772,500],[740,512],[150,512],[128,480]],Ln,.3,.03),Ln,Dr),r({map:C,roughness:.5,metalness:.15,bumpMap:l,bumpScale:.6}),0,0,-.05),o(Fn,hn(zt([[226,312],[376,312],[370,316],[360,440],[330,470],[215,468],[192,440],[192,350]],Ln,.02,.004),Ln,[190,188,408,472]),Ut,0,0,.26);let k=new ze,et=Ln(226,314)[1];k.position.set(0,et,.27),Fn.add(k),o(k,hn(zt([[242,190],[404,190],[404,300],[376,314],[226,314]],Ln,.02,.004),Ln,[190,188,408,472]),Ut,0,-et,-.01),D(Fn,[[136,358,N],[428,350,N],[738,350,N],[148,490],[342,502],[550,455,N],[738,498,N]],Ln,.27);let J=(x,L,Z,at)=>o(Fn,zt(x,Ln,at,.003),L,0,0,Z);J([[131,347],[746,341],[768,362],[769,490],[741,504],[155,504],[137,481]],M,-.066,.015),J([[171,349],[379,349],[394,374],[408,374],[408,461],[359,461],[333,489],[187,489],[172,467]],m,-.089,.024),J(ce(701,369,738,471),g,-.086,.02);for(let x of[406,428])J(ce(406,x,433,x+17),b,-.1,.035);J(ce(177,355,332,480),g,-.098,.011),J(ce(250,350,319,376),m,-.104,.009),J(ce(446,366,689,482),ot,-.08,.016),J(ce(703,374,737,466),m,-.095,.011);for(let[x,L]of[[146,358],[428,350],[738,350],[148,490],[342,497],[738,489],[550,455]])o(Fn,new sn(.139,.139,.041,16).rotateX(Math.PI/2),g,...Ln(x,L),-.088),o(Fn,new sn(.089,.089,.042,16).rotateX(Math.PI/2),M,...Ln(x,L),-.093);o(Fn,new gn(.64,.24),r({map:n(128,48,x=>{x.fillStyle="#202229",x.fillRect(0,0,128,48),S(x,"h K8",23,39,40,"#cdcaba",600)})}),...Ln(613,378),-.084).rotation.set(Math.PI,0,Math.PI);let[It,Yt]=Ln(755,343),Dt=new F(...kn,.19),Pt=new F,ne=new ls([Dt,new F(3.2,3.52,.19),new F,new F,new F,new F,Pt]),he=48,Te=6,$t=new gn(1,1,Te,he),Ae=o(i,$t,r({color:2764342,roughness:.42}));Ae.frustumCulled=!1,Ae.userData.part="coaxBlack";let Ze=$t.attributes.position,We=$t.attributes.normal,Ve=new F,rn=new F,Vt=new F,un=new F,Be=new F,pi,fn;function _s(x){let L=i.position.x-t.position.x;if(fn===x&&pi===L)return;pi=L,fn=x,Ui.rotation.x=Math.PI*x,Ui.position.set(0,Ir+.45*x,.16+1.42*Math.sin(Math.PI*x)+.47*x),k.rotation.x=-Math.PI*x,Ui.updateMatrix(),Pt.set(It,Yt-Ir,0).applyMatrix4(Ui.matrix),Pt.x+=L,Pt.y+=t.position.y-i.position.y,Pt.z+=(i.position.z-t.position.z)/i.scale.z;let Z=ne.points,at=x*(2.15-.17*L);Z[2].set(3.5+.24*L,3,.19+.24*(Pt.z-.19)),Z[3].set(3.57+.72*L+at,.5*(Pt.y+3),.19+.76*(Pt.z-.19)),Z[4].set(Pt.x+.31+at,Pt.y+.8-.89*x,Pt.z),Z[5].set(Pt.x+.22+.46*at,Pt.y+.19-.49*x,Pt.z);for(let ht=0;ht<=he;ht++){ne.getPoint(ht/he,Ve),ne.getTangent(ht/he,rn),un.set(rn.y,-rn.x,0).normalize(),Be.crossVectors(un,rn);for(let ft=0;ft<=Te;ft++){let kt=2*Math.PI*ft/Te,Gt=ht*(Te+1)+ft;Vt.copy(un).multiplyScalar(Math.cos(kt)).addScaledVector(Be,Math.sin(kt)),We.setXYZ(Gt,Vt.x,Vt.y,Vt.z),Vt.multiplyScalar(.032).add(Ve),Ze.setXYZ(Gt,Vt.x,Vt.y,Vt.z)}}Ze.needsUpdate=We.needsUpdate=!0}_s(0),f("speaker"),it.userData.part="displayCable",Ui.userData.part="speaker",zs(i,[g,m,b,M,ot,ct,Et,E],Nn),zs(it,[g,m,b,M,ot]),i.add(it),zs(t,[g,m,M,b,E,ot]),zs(Fn,[g,m,M,b,ot]),t.add(Ui),zs(e,[g,m,M,b]);let On=(x,L,Z,at)=>[...x(L,Z),at],Ni=x=>{let L=[...Os,...zo,...Kl,...Ql,...Cf].find(vt=>vt[0]===x),Z=new ze;if(!L)return null;let[,at,ht,ft,kt]=L,Gt=Os.includes(L),qt=Gt?0:1,ie=(Gt?kh:zh).filter(vt=>Math.abs(vt[0]-at)<ft/2+1&&Math.abs(vt[1]-ht)<kt/2+1).map(vt=>[vt[0]-at,vt[1]-ht,vt[2],vt[3]]);return mt(Z,[[x,0,0,ft,kt,0]],(vt,jt)=>[(qt?-vt:vt)*O,-jt*O],1,0,[],ie),Z},Ue=x=>{let L=[...Os,...zo,...Vh].find(ft=>ft[0]===x);if(!L)return null;let Z=L[6]?L[6]>0:Os.includes(L),[at,ht]=(Z?I:G)(L[1],L[2]);return{x:at,y:ht,w:L[3]*O,h:L[4]*O,turn:(Z?-1:1)*L[5]*Math.PI/180,side:Z?1:-1}},on=Vh.filter(x=>!/^(SH|K)/.test(x[0]));return{tray:Nn,poseSpeaker:_s,component:Ni,place:Ue,hit:(x,L,Z,at=0)=>{let ht=null,ft=1e9,kt=null,Gt=at;for(let[qt]of[...Z>0?Os:zo,...on.filter(ie=>ie[6]===Z)]){let ie=Ue(qt),vt=Math.cos(-ie.turn),jt=Math.sin(-ie.turn),Le=x-ie.x,Se=L-ie.y,Ie=Math.abs(Le*vt-Se*jt),Kt=Math.abs(Le*jt+Se*vt);Ie<ie.w/2+.012&&Kt<ie.h/2+.012&&ie.w*ie.h<ft&&(ht=qt,ft=ie.w*ie.h);let De=Math.hypot(Math.max(0,Ie-ie.w/2),Math.max(0,Kt-ie.h/2));De<Gt&&(kt=qt,Gt=De)}return ht??kt},hitAntenna:(x,L,Z,at=0)=>{let ht=null,ft=at+.012;for(let[kt,Gt,qt,ie,vt]of Z>0?Kl:Ql){let[jt,Le]=(Z>0?zn:Ii)(Gt,qt),Se=Math.hypot(Math.max(0,Math.abs(x-jt)-ie*O/2),Math.max(0,Math.abs(L-Le)-vt*O/2));Se<ft&&(ht=kt,ft=Se)}return ht},points:{soc:[i,...On(G,325.66,482.51,-.134)],battery:[i,-1.2,-4.7,.26],motor:[i,...On(cn,557,558,.32)],sim:[Nn,0,-.9,.1],antenna:[e,...On(cn,132,617,.15)],usb:[i,...On(cn,497,700,.32)],speaker:[Fn,...On(Ln,280,400,-.1)]}}}function Lf(i,{canvasTexture:t,standard:e,physical:n,add:s}){let r=[306,14,578,588],o=(u,d)=>[(u-442)/37.6,(301-d)/36.3],a=t(1088,2296,u=>{u.scale(4,4),u.translate(-306,-14),u.fillStyle="#17181b",u.fillRect(306,14,272,574),u.fillStyle="#6a6a68",u.beginPath(),u.moveTo(328,38),u.lineTo(552,38),u.lineTo(552,446),u.lineTo(500,450),u.lineTo(468,470),u.lineTo(392,462),u.lineTo(384,440),u.lineTo(328,440),u.closePath(),u.fill();let d=9,p=()=>(d=d*16807%2147483647)/2147483647;for(let v=0;v<5200;v++){let m=84+p()*44|0;u.fillStyle=`rgba(${m},${m},${m-2},.35)`,u.fillRect(328+p()*224,38+p()*402,1.4,1.4)}u.strokeStyle="#77777533",u.lineWidth=1,u.beginPath(),u.moveTo(432,90),u.lineTo(429,352),u.quadraticCurveTo(448,420,468,384),u.stroke(),u.fillStyle="#c98a2e",u.beginPath(),[[322,458],[332,446],[384,444],[392,466],[470,474],[498,450],[552,446],[556,500],[562,530],[574,530],[574,560],[548,562],[540,572],[322,570]].forEach(([v,m],g)=>g?u.lineTo(v,m):u.moveTo(v,m)),u.fill(),u.strokeStyle="#a96d1c",u.lineWidth=.8;for(let v=0;v<34;v++)u.beginPath(),u.moveTo(326+v*6.6,470),u.lineTo(330+v*6.4,566),u.stroke();for(let v=0;v<60;v++)u.fillStyle=["#2a2118","#d9c9a4","#6b4a1c"][v%3],u.fillRect((v%2?336:528)+p()*30,466+p()*90,2+p()*3,1.5+p()*2);u.fillStyle="#f2d9ae",u.font="600 6px system-ui",u.fillText("HW 2012.1.01",482,494),u.fillText("REV1",512,486)}),l=(u,d,p)=>Array.from({length:8},(v,m)=>[u+Math.cos(p+m/7*Math.PI/2)*34,d+Math.sin(p+m/7*Math.PI/2)*34]),c=zt([...l(544,48,-Math.PI/2),...l(544,554,0),...l(340,554,Math.PI/2),...l(340,48,Math.PI)],o,.012,0);hn(c,o,r);let h=new ze;h.rotation.y=Math.PI,h.position.z=.2,i.add(h),s(h,c,e({map:a,roughness:.62,metalness:.2,studio:.5}));let f=e({color:12894390,roughness:.5,metalness:.95,studio:.5});s(h,zt([[334,502],[410,500],[412,489],[434,489],[434,502],[524,502],[524,556],[506,584],[334,584]],o,.03,.006),f,0,0,.012);for(let[u,d]of[[478,538],[380,566]])s(h,zt([[u-5,d-5],[u+5,d-5],[u+5,d+5],[u-5,d+5]],o,.006,.001),e({color:3881527,roughness:.6}),0,0,.042);s(h,zt([[507,453],[540,453],[540,478],[507,478]],o,.04,.008),e({color:10116395,roughness:.4,metalness:.4}),0,0,.012),s(h,zt([[536,514],[560,514],[560,540],[536,540]],o,.04,.008),e({color:1710878,roughness:.5}),0,0,.012)}function If(i,{canvasTexture:t,standard:e,physical:n,add:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,a=(w,W)=>[(w-143)/34.3,8.185-(W-11)/35.4],l=(w,W)=>[(w-151)/34.8,8.185-(W-10)/35.3],c=(w,W)=>{w.beginPath(),W.forEach(([V,z],K)=>K?w.lineTo(V,z):w.moveTo(V,z)),w.closePath()},h=(w,W,V="#a89f93")=>{w.save(),c(w,W),w.clip();let z=W.map(Ot=>Ot[0]),K=W.map(Ot=>Ot[1]),mt=Math.min(...z),$=Math.min(...K),st=Math.max(...z)-mt,At=Math.max(...K)-$;w.fillStyle=V,w.fillRect(mt,$,st,At);for(let Ot=0;Ot<st*At*1.6;Ot++)w.fillStyle=Ot%2?"#d8d0c455":"#5e574e55",w.fillRect(mt+o()*st,$+o()*At,.7,.7);w.restore()},f=(w,W,V)=>Array.from({length:28},(K,mt)=>[w+Math.cos(mt/28*Math.PI*2)*V,W+Math.sin(mt/28*Math.PI*2)*V]),u=(w,W,V,z,K=4)=>[[w+K,W],[V-K,W],[V,W+K],[V,z-K],[V-K,z],[w+K,z],[w,z-K],[w,W+K]],d=new ze;d.rotation.y=Math.PI,i.add(d);let p=(w,W=.32)=>w.flatMap(([V,z],K)=>{let mt=w.at(K-1),$=w[(K+1)%w.length],st=Math.hypot(mt[0]-V,mt[1]-z),At=Math.hypot($[0]-V,$[1]-z),Ot=Math.min(st*W,At*W,5),wt=[V+(mt[0]-V)/st*Ot,z+(mt[1]-z)/st*Ot],Ht=[V+($[0]-V)/At*Ot,z+($[1]-z)/At*Ot];return[0,.33,.67,1].map(ve=>[0,1].map(Jt=>(1-ve)**2*wt[Jt]+2*ve*(1-ve)*[V,z][Jt]+ve*ve*Ht[Jt]))}),v=(w,W)=>[(w-276)/62.5,8.185-(W-58)/62.5],m=(w,W,V,z,K,mt=12)=>Array.from({length:mt+1},($,st)=>{let At=z+(K-z)*st/mt;return[w+Math.cos(At)*V,W+Math.sin(At)*V]}),g=[[118,191],[160,191],[183,350],...m(163,367,20,-.11,Math.PI-.13)],b=t(262*5,579*5,w=>{w.scale(5,5),w.translate(-12,-11),w.fillStyle="#b3b5b9",w.fillRect(12,11,262,579);for(let z=0;z<9e3;z++)w.fillStyle=z%2?"#ffffff14":"#00000012",w.fillRect(12+o()*262,11+o()*579,1.6,.7);w.fillStyle="#1b1c1f",w.fillRect(12,11,262,20),w.fillRect(12,11,15,579),w.fillRect(260,11,14,579),w.fillRect(12,574,262,16);for(let z=0;z<46;z++)w.fillStyle=z%3?"#3a3c40":"#c79a45",w.fillRect(z%2?19:262,30+o()*530,5,4+o()*9);let W=(z,K=2.4)=>{w.lineJoin="round",w.lineWidth=K+1.6,w.strokeStyle="#6f727899",w.save(),w.translate(.9,1.2),c(w,z),w.stroke(),w.restore(),w.lineWidth=K,w.strokeStyle="#dfe1e4",c(w,z),w.stroke()};W(g,2),w.fillStyle="#c3c5cb",c(w,[[76,190],[112,190],[114,380],[164,432],[206,476],[166,496],[76,404]]),w.fill(),W([[76,190],[112,190],[114,380],[206,476],[166,496],[76,404]],1.2),w.fillStyle="#cfd1d6",c(w,[[150,115],[176,115],[196,146],[196,181],[110,181],[110,115]]),w.fill(),W(u(40,98,82,124),1.4),W(u(40,126,84,167),1.4),W(u(232,67,246,92),1),W(u(224,98,246,118),1),h(w,u(47,102,74,121,2),"#c3beb0"),h(w,[[90,112],[97,112],[97,181],[90,181]]),h(w,[[110,107],[204,106],[205,163],[246,163],[240,179],[197,179],[197,146],[177,115],[110,114]]),h(w,u(81,220,110,246,1),"#c9c4b2"),h(w,u(145,504,171,526,2),"#8c867d"),h(w,u(191,503,220,530,1),"#b3ab9d"),h(w,u(242,512,252,550,1),"#aaa294"),h(w,u(42,565,92,574,1),"#8a8171"),w.fillStyle="#985838",c(w,p([[107,99],[145,94],[160,181],[117,181]])),w.fill();let V=w.createLinearGradient(108,106,160,180);V.addColorStop(0,"#e4ae90"),V.addColorStop(.55,"#bd7959"),V.addColorStop(1,"#da9977"),w.fillStyle=V,c(w,p([[108,100],[144,95],[159,180],[118,180]])),w.fill(),h(w,[[109,102],[201,102],[201,117],[185,117],[177,110],[109,110]],"#a89f93");for(let z of[[94,494,237,501],[160,507,208,545],[199,541,234,572],[56,514,92,553]])W(u(...z),1);w.fillStyle="#15171b",c(w,u(91,509,112,530,8)),w.fill(),h(w,u(94,510,109,528,6),"#827566");for(let[z,K]of[[24,341],[24,361],[24,382],[24,404],[26,443],[26,474]])w.fillStyle="#08090b",w.beginPath(),w.roundRect(z,K,6,13,2),w.fill();w.fillStyle="#f0f1f2",c(w,u(211,126,246,159,2)),w.fill(),w.fillStyle="#16181b";for(let z=0;z<21;z++)for(let K=0;K<21;K++){let mt=(st,At)=>st>=0&&st<7&&At>=0&&At<7&&(st%6===0||At%6===0||st>1&&st<5&&At>1&&At<5),$=z<8&&K<8||z>12&&K<8||z<8&&K>12;(mt(z,K)||mt(20-z,K)||mt(z,20-K)||!$&&o()>.5)&&w.fillRect(217+z*1.1,131+K*1.1,1.12,1.12)}w.fillStyle="#e9ebee",w.font="600 7px system-ui",w.globalAlpha=.55,w.fillText("K11A  MW2 M4",101,88),w.globalAlpha=1;for(let[z,K]of[[34,45],[213,34],[253,48],[165,70],[207,65],[92,103],[128,179],[244,181],[134,508],[28,511],[256,508],[102,565],[250,565],[253,105]])w.fillStyle="#d5d7da",w.beginPath(),w.arc(z,K,5,0,7),w.fill(),w.strokeStyle="#7d8085",w.lineWidth=.8,w.stroke(),w.fillStyle="#0c0d0f",w.beginPath(),w.arc(z,K,2.3,0,7),w.fill();w.fillStyle="#121316",c(w,u(163,24,198,60)),w.fill(),c(w,u(187,532,233,571)),w.fill(),c(w,u(126,562,178,582)),w.fill();for(let[z,K]of[[101,42],[101,55],[34,154],[34,166],[236,36],[254,92],[254,113],[254,160],[24,545]])w.fillStyle="#c4902f",w.fillRect(z,K,8,7)}),E=zt(u(14,13,272,588,26),a,.07,.01,[f(142,43,6.4),f(221,89,8.6),u(51,454,93,485,4),u(197,443,245,468,3),u(207,486,254,497,3),u(41,510,60,550,4),u(221,506,233,532,3)]);s(d,hn(E,a,[12,11,274,590]),e({map:b,roughness:.5,metalness:.62,studio:.4}),0,0,-.19);let M=n({color:789776,roughness:.34,metalness:.4,clearcoat:.8,clearcoatRoughness:.1,studio:.16}),A=e({color:12172224,roughness:.45,metalness:.85,studio:.5}),S=e({color:1381914,roughness:.55,metalness:.1}),_=e({color:13208162,roughness:.42,metalness:1,studio:.5});for(let w of[g,[[142,419],[165,441],[142,463],[119,441]]])s(d,zt(w,a,.008,.001),M,0,0,-.118);let T=(w,W,V,z,K=.16,mt=A)=>s(d,zt([[w,W],[V,W],[V,z],[w,z]],a,K,.015),mt,0,0,-.13);T(27,184,256,188),T(27,496,258,500),T(26,188,29.5,496),T(254,188,257.5,496),T(120,24,124,58,.1),T(158,24,161,62,.1),T(124,57,206,60,.1),T(50,48,98,52.5,.14,S),T(50,91,98,95.5,.14,S),T(50,48,54.5,95,.14,S),T(94,48,98.5,95,.14,S),s(d,zt(u(56,55,93,89,2),a,.03,.006),_,0,0,-.12);let N=[80,810,522,1024],R=t(1326,642,w=>{w.scale(3,3),w.translate(-80,-810),w.fillStyle="#ab4907",w.fillRect(80,810,442,214),w.fillStyle="#d3760e",w.fillRect(90,838,63,167),w.fillRect(482,943,31,74),w.lineWidth=1;let W=(V,z)=>{w.strokeStyle=z,w.beginPath(),V.forEach(([K,mt],$)=>$?w.lineTo(K,mt):w.moveTo(K,mt)),w.stroke()};for(let V=0;V<24;V++){let z=386+V*2.55;W([[z,829],[z,845],[z+(V-12)*.32,852],[z+(V-12)*.32,869]],"#76330a"),w.fillStyle="#ffce77",w.fillRect(z,827,1.23,19)}w.fillStyle="#261c19";for(let V of[[375,826,8,32],[380,822,72,6],[450,826,8,32],[389,896,19,9],[480,944,12,76]])w.fillRect(...V);for(let V=0;V<10;V++)W([[388,907+V*1.3],[417,907+V*1.3],[428,916+V*1.3],[460,916+V*1.3]],"#612f15"),W([[493,959+V*5],[504,953+V*5],[514,953+V*5]],"#f4af48");for(let[V,z]of[[103,841],[87,940]]){for(let K=0;K<7;K++)W([[V+K*4,z],[V+K*4,z+14],[V+10+K*4,z+24],[V+10+K*4,z+57]],"#f4af48");for(let[K,mt,$,st,At,Ot]of[[6,8,10,4,2,2],[3,21,5,3,4,3],[11,36,10,8,2,2],[27,26,5,3,5,3]])for(let wt=0;wt<At;wt++)for(let Ht=0;Ht<Ot;Ht++){let ve=V+K+wt*($+3),Jt=z+mt+Ht*(st+2);w.fillStyle="#b6aa86",w.fillRect(ve,Jt,$,st),w.fillStyle="#282429",w.fillRect(ve+1,Jt,$-2,st)}}w.fillStyle="#17161b",w.fillRect(498,951,15,62);for(let V=0;V<20;V++)for(let z of[499,509])w.fillStyle="#e6c38a",w.fillRect(z,958+V*2.56,3.4,1.25);w.fillStyle="#f4ebde",w.font="bold 5px monospace",w.fillText("18",431,864),w.fillText("40",481,970),w.fillText("39",481,1e3),w.fillStyle="#2a201a";for(let V of[398,432])w.beginPath(),w.arc(V,856,2.5,0,7),w.fill()}),D=e({map:R,roughness:.43,metalness:.32,studio:.35}),O=(w,W=-.106)=>s(d,hn(zt(w,v,.024,.004),v,N),D,0,0,W);O([[101,845],[107,839],[143,839],[151,846],[151,856],[179,856],[186,863],[186,899],[181,904],[102,904]]),O(u(369,819,466,868,6)),O(u(388,896,481,921)),O([[87,936],[117,936],[128,945],[128,966],[114,980],[114,1009],[104,1016],[87,1016]]),O([[416,930],[438,930],[449,954],[491,954],[491,1010],[457,1010],[457,982],[416,982]]);let I=(w,W)=>[jl[0]+(505.5-w)/62.5,jl[1]+(982.5-W)/62.5],H=zt([[484,952],[493,952],[493,948],[515,948],[515,1017],[493,1017],[493,1012],[484,1012]],I,.024,.004);s(d,hn(H,I,N),D,0,0,.068),s(d,zt(ce(488,961,491,1010),v,.194,.006),S,0,0,-.104);for(let w of[497,512])s(d,zt(ce(w,952,w+2,1013),I,.014,.002),A,0,0,.092);zs(d,[D,A,S,M]);let tt=t(780,260,w=>{w.scale(5,5),w.translate(-82,-500),w.fillStyle="#e8b400",w.fillRect(82,500,156,52),w.fillStyle="#f7efcf";for(let[W,V]of[[90,1],[100,2],[112,1],[126,1],[141,4],[161,4],[178,1],[192,1],[205,4],[216,4],[227,4]])for(let z=0;z<V;z++)w.beginPath(),w.arc(W,512+z*8,2,0,7),w.fill()}),X=(w,W,V=.207)=>s(i,zt(w,l,.008,.001),W,0,0,V);X([...m(54,52,29,Math.PI,Math.PI*1.5),...m(248,52,29,-Math.PI/2,0),[277,188],[256,188],[256,39],[196,39],[190,58],[50,58],[50,252],[25,252]],_),X([[196,41],[251,41],[251,399],[52,399],[52,98],[80,96],[82,62],[190,62]],M,.209),s(i,hn(zt([[82,505],[110,505],[112,513],[126,513],[126,505],[174,505],[174,528],[196,528],[196,505],[236,505],[236,540],[126,540],[126,530],[90,530]],l,.008,.001),l,[82,500,238,552]),e({map:tt,roughness:.45,metalness:.3}),0,0,.209),X([[60,545],[90,545],[90,558],[216,558],[216,545],[242,545],[262,570],[262,580],[50,580]],M,.209),s(i,new ws(.33,.07,10,40),A,...l(151,33),.21)}function Df(i,{canvasTexture:t,standard:e,add:n,grain:s}){let r=new ze;r.rotation.y=Math.PI,r.position.z=-.011,r.visible=!1,i.add(r);let o=(R,D)=>[(R-309)/75,(625-D)/75],a=(R,D,O,I,G,H=8)=>Array.from({length:H+1},(tt,X)=>{let w=Math.PI*(I+(G-I)*X/H);return[R+O*Math.cos(w),D+O*Math.sin(w)]}),l=(R,D,O,I,G)=>[...a(R+G,D+G,G,1,1.5),...a(O-G,D+G,G,1.5,2),...a(O-G,I-G,G,0,.5),...a(R+G,I-G,G,.5,1)],c=(R,D,O=11.5)=>a(R,D,O,0,1.9,19),h=(R,D,O,I,G=[],H=.002)=>n(r,zt(R,o,I,H,G),D,0,0,O),f=e({color:1383200,roughness:.75,studio:.2}),u=e({color:1053720,roughness:.56,studio:.32}),d=e({color:11585229,roughness:.52,metalness:.24}),p=t(620,1250,R=>{R.fillStyle="#293335",R.fillRect(0,0,620,1250),R.strokeStyle="#11171b",R.lineWidth=9,R.beginPath(),R.roundRect(48,35,522,1180,39),R.stroke(),R.save(),R.translate(455,550),R.rotate(Math.PI/2),R.font="500 24px monospace",R.fillStyle="#a9bdc4",R.fillText("BN11AM11WH",0,0);let D=23;for(let O=0;O<16;O++)for(let I=0;I<16;I++)D=D*16807%2147483647,D%2&&R.fillRect(215+O*3,-13+I*3,2,2);R.restore(),R.fillStyle="#202629";for(let[O,I,G,H]of[[60,56,66,111],[62,1128,79,77],[526,1102,35,56]])R.beginPath(),R.roundRect(O,I,G,H,6),R.fill()}),v=l(42,30,575,1220,55);n(r,hn(zt(v,o,.009,0),o,[0,0,620,1250]),e({map:p,roughness:.78,studio:.2})),h(l(39,27,578,1223,58),f,.005,.022,[l(52,41,565,1209,41)],0);let m=[105,181,273,364].map(R=>c(217,R));for(let R of[455,546,637,728,819,910])for(let D of[194,339])m.push(c(D,R));let g=e({color:3161410,roughness:.93,map:s,studio:.15});h([[141,48],[305,48],[305,395],[385,395],[385,922],[137,922],[137,425],[107,425],[107,178],[141,178]],g,.01,.038,m,0),h(ce(137,922,481,1071),e({color:5594443,roughness:.81,bumpMap:s,bumpScale:.4}),.01,.033,[194,340,432].map(R=>c(R,1003)),.003),h(l(312,36,554,390,75),d,.01,.02,[],0),h(l(319,41,551,385,70),f,.03,.035,[],0),h(l(412,72,519,352,45),u,.065,.014,[],0);for(let[R,D,O]of[["main",42,!1],["macro",30,!0],["wide",30,!1]]){let[I,G]=Pi[R],H=309-I*75,tt=625-G*75,X=z=>O?c(H,tt,z):l(H-z,tt-z,H+z,tt+z,9),w=R==="main",W=t(160,160,z=>{let K=z.createRadialGradient(80,86,0,80,86,96),mt=w?["#ffddc4","#f9b390","#864d4b","#49363b"]:["#e3fcff","#a6ebff","#46729b","#26394e"];[0,.5,.54,1].forEach(($,st)=>K.addColorStop($,mt[st])),z.fillStyle=K,z.fillRect(0,0,160,160)}),V=hn(zt(X(D),o,.018,0),o,[H-D,tt-D,H+D,tt+D]);n(r,V,e({map:W,roughness:.24,metalness:.24,studio:.35}),0,0,.08),h(X(D+5),u,.078,.086,[X(D)],.003);for(let z of[-1,1])for(let K of[-.57,.57]){let mt=D+4,$=K*D;h(ce(H+$-4,tt+z*mt-3,H+$+4,tt+z*mt+3),f,.16,.045),O||h(ce(H+z*mt-3,tt+$-4,H+z*mt+3,tt+$+4),f,.16,.045)}}let[b,E]=Pi.mic,M=309-b*75,A=625-E*75;h(ce(M-12,A-12,M+12,A+12),g,.08,.038,[c(M,A,6)],0);let[S,_]=Pi.flash,T=309-S*75,N=625-_*75;return h(l(T-20,N-31,T+20,N+55,6),u,.065,.04,[l(T-12,N-24,T+12,N+46,10)],0),h(l(T-10,N-21,T+10,N+21,9),d,.067,.019,[],0),h(c(T,N+33,8),d,.067,.018,[],0),zs(r,[u,f,d,g]),r}function Uf(i,t,{canvasTexture:e,standard:n,physical:s,add:r,slab:o}){let a=new ze,l=n({color:3487547,roughness:.4,metalness:.9,studio:.8}),c=n({color:1052947,roughness:.7}),h=n({color:12106432,roughness:.36,metalness:1,studio:.6});i.add(a);let f=(u,d,p)=>{let v=r(a,o(.21,d,.1,.13,.045,6),p,t/2+.05,u,.05);v.rotation.y=Math.PI/2};f(3.4,2.1,l);for(let u of[-1,1])r(a,o(.16,.2,.03,.16,.02,2),c,t/2-.13,3.4+u*.9,.12),r(a,o(.1,.3,.03,.1,.02,2),c,t/2-.09,3.4+u*.82,.1);return f(.94,1.43,s({color:2369323,roughness:.55,metalness:.3,clearcoat:.5,clearcoatRoughness:.3,studio:.7})),r(a,o(.09,1.36,.02,.19,.01,2),h,t/2-.11,.94,.145),r(a,o(.05,.3,.01,.2,.006,1),c,t/2-.165,.94,.15),a}var wn=7.64,Dn=16.37;var tc=Ns.clamp,fi=Ns.lerp,Rr=Ns.smoothstep,qh=7,Ki=()=>((qh=qh*16807%2147483647)-1)/2147483646,Li=(i,t,e,n=new ri)=>{let s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n},r4=(i,t,e)=>{let n=new ri,s=-i/2,r=-t/2,o=.05;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,5.75),n.bezierCurveTo(s,5.3,s+o,5.25,s+o,4.8),n.lineTo(s+o,.2),n.bezierCurveTo(s+o,-.25,s,-.3,s,-.75),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n},$i=(i,t,e,n,s,r=5,o,a)=>{let l=(a?r4:Li)(i-s*2,t-s*2,Math.max(e-s,.01));o&&l.holes.push(Li(o[0],o[1],o[2]));let c=Math.min(s,n/2-.001),h=new hs(l,{depth:n-c*2,bevelEnabled:s>0,bevelSize:s,bevelThickness:c,bevelSegments:r,curveSegments:i<3?i<1?5:14:r>5?40:20});if(h.translate(0,0,c-n),r<4)return h;let f=ff(h,.75),u=f.attributes.position,d=f.attributes.normal;for(let p=0;p<u.count;p+=3){let v=u.getZ(p);if(Math.abs(u.getZ(p+1)-v)<1e-5&&Math.abs(u.getZ(p+2)-v)<1e-5)for(let m=0;m<3;m++)d.setXYZ(p+m,0,0,v>-n/2?1:-1)}return f},ui=(i,t,e)=>{let n=document.createElement("canvas"),s=innerWidth<860&&Math.max(i,t)>700?.5:1;n.width=Math.round(i*s),n.height=Math.round(t*s);let r=n.getContext("2d");r.scale(s,s),e(r,i,t);let o=new so(n);return o.colorSpace=vn,o.anisotropy=8,o},nn=(i,t,e,n=0,s=0,r=0)=>{let o=new dn(t,e);return o.position.set(n,s,r),i.add(o),o};function o4(i){let t=new fr;t.background=new _e(131846);let e=(r,o,a,l,c,h,f,u=.5)=>{nn(t,new gn(r,o),new Rn({side:Mn,transparent:!0,blending:Ps,depthWrite:!1,uniforms:{c:{value:new _e(a).multiplyScalar(l)},s:{value:u}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 c; uniform float s; void main(){ vec2 d = smoothstep(vec2(0.), vec2(s), min(v, 1. - v)); gl_FragColor = vec4(c * d.x * d.y, 1.); }"}),c,h,f).lookAt(0,0,0)};e(7,34,15988479,12.24,-20,3,1),e(4,34,16777215,23.4,20,4,-3),e(30,9,16777215,9.36,0,22,2),e(9,26,16767446,11.52,13,-4,-18),e(8,26,13228287,10.8,-14,5,-18),e(12,44,15331071,3.2,-15,6,19,1),e(16,12,16771556,1.5,12,-12,20,1),e(9,9,16777215,3.4,8,15,18,1);let n=new Ar(i),s=n.fromScene(t,.025).texture;return n.dispose(),s}var a4=`
float lamp(vec2 a, vec2 c, vec2 h, float slant, float b){ vec2 d = a - c; d.x -= slant * d.y; vec2 k = smoothstep(vec2(-b), vec2(b), h - abs(d)); return k.x * k.y * (.72 + .28 * clamp(d.y / h.y, -1., 1.)) * min(1., (h.x + .06) / (h.x + b * .8)); }
vec3 studio(vec3 r, vec3 p, float rough){
  vec2 a = vec2(atan(r.x, r.z) + p.x * .011, asin(clamp(r.y, -1., 1.)) + p.y * .013); float b = .012 + max(rough - .0525, 0.) * .62;
  vec3 w = vec3(1.,.985,.97), k = vec3(.93,.97,1.);
  vec3 c = k * 6.5 * lamp(a, vec2(-.8, .1), vec2(.055, .5), .36, b) + k * 4.5 * lamp(a, vec2(-.905, .1), vec2(.014, .5), .36, b);
  c += w * 6.5 * lamp(a, vec2(1.135, .1), vec2(.06, .6), -.42, b) + w * 4.5 * lamp(a, vec2(1.025, .1), vec2(.013, .6), -.42, b);
  c += k * 6. * lamp(a, vec2(.665, .1), vec2(.05, .55), .4, b) + k * 4. * lamp(a, vec2(.565, .1), vec2(.011, .55), .4, b);
  c += k * 7. * lamp(a, vec2(-1.45, .1), vec2(.2, .7), .2, b) + w * 7. * lamp(a, vec2(1.62, .1), vec2(.18, .7), -.2, b);
  c += w * 4. * lamp(a, vec2(0., .95), vec2(1.4, .1), 0., b) + w * 1.4 * lamp(a, vec2(-.1, -.7), vec2(.8, .08), 0., b);
  c += vec3(1.,.95,.92) * 2.6 * lamp(a, vec2(2.4, -.1), vec2(.2, .7), .2, b) + vec3(.95,.97,1.) * 2.6 * lamp(a, vec2(-2.3, 0.), vec2(.22, .7), 0., b);
  return c; }`,l4=i=>{let t={value:+(i.userData.studio??1)};return i.onBeforeCompile=e=>{e.uniforms.STUDIO=t,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float STUDIO;
`+a4).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float sf = pow(1. - saturate(dot(geometryNormal, geometryViewDir)), 5.);
        reflectedLight.directSpecular += studio(reflect(-geometryViewDir, geometryNormal), geometryPosition, material.roughness) * mix(material.specularColorBlended, vec3(1.), sf * (1. - material.roughness)) * STUDIO;
        #ifdef USE_CLEARCOAT
          float cf = pow(1. - saturate(dot(geometryClearcoatNormal, geometryViewDir)), 5.);
          clearcoatSpecularDirect += studio(reflect(-geometryViewDir, geometryClearcoatNormal), geometryPosition, material.clearcoatRoughness) * mix(.045, 1., cf) * STUDIO;
        #endif
      }`)},i.customProgramCacheKey=()=>"lit",i},c4=()=>new Rn({uniforms:{from:{value:null},to:{value:null},mixing:{value:0},power:{value:1}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
    varying vec2 v; uniform float mixing, power; uniform sampler2D from, to;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    void main(){
      float n = noise(v * vec2(26., 58.)) * .22;
      float k = smoothstep(0., .16, mixing * 1.4 - (1. - v.y) - n + .02);
      vec3 a = texture2D(from, v).rgb;
      vec3 b = texture2D(to, v).rgb;
      vec3 c = mix(a, b, k) + vec3(1.,.36,.36) * k * (1. - k) * 1.6;
      float hole = length((v - vec2(.5, .9775)) * vec2(${(wn-.58).toFixed(3)}, ${(Dn-.66).toFixed(3)}));
      c *= smoothstep(.135, .15, hole);
      gl_FragColor = vec4(c * power, 1.);
      #include <colorspace_fragment>
    }`});function h4(i,t){let e=new ze,n={},s=(Q,{studio:xt,...q})=>{let ot=new Q({envMap:i,...q});return xt&&(ot.userData.studio=xt),l4(ot)},r=Q=>s(vo,Q),o=Q=>s(Yi,Q),a=(Q,xt,q)=>{let ot=ui(Q,Q,xt);return ot.colorSpace="",ot.wrapS=ot.wrapT=os,ot.repeat.set(q,q),ot},l=a(256,Q=>{let xt=Q.createImageData(256,256);for(let q=0;q<65536;q++){let ot=118+Ki()*26;xt.data.set([ot,ot,ot,255],q*4)}Q.putImageData(xt,0,0)},2.2),c=a(512,Q=>{Q.fillStyle="#8c8c8c",Q.fillRect(0,0,512,512);for(let xt=0;xt<2600;xt++){let q=110+Ki()*70|0;Q.fillStyle=`rgba(${q},${q},${q},.35)`,Q.fillRect(Ki()*512,Ki()*512,30+Ki()*190,.8)}},.6),h=r({color:658449,roughness:.2,metalness:.35,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.8,studio:.6}),f=r({color:460810,roughness:1,specularIntensity:0,metalness:0,clearcoat:1,clearcoatRoughness:.008,envMapIntensity:.9,studio:1}),u=o({color:3816254,roughness:.34,metalness:1,envMapIntensity:.9,studio:.8}),d=o({color:2303533,roughness:.36,metalness:1,envMapIntensity:1.3}),p=o({color:14212582,roughness:.12,metalness:1,envMapIntensity:1.3}),v=o({color:724242,roughness:.75,metalness:.1}),m=Q=>{let xt=n[Q]=new ze;return e.add(xt),xt},g=m("front");nn(g,$i(wn-.06,Dn-.06,1,.12,.05,4),h,0,0,.39);let b=wn-.58,E=Dn-.66,M=new Ti(Li(b,E,.74),20),A=M.attributes.position,S=M.attributes.uv;for(let Q=0;Q<A.count;Q++)S.setXY(Q,A.getX(Q)/b+.5,A.getY(Q)/E+.5);let _=c4();nn(g,M,_,0,-.02,.393),nn(g,new Ti(Li(wn-.2,Dn-.2,.92),20),r({color:0,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.02,studio:.16,blending:Ps,transparent:!0,depthWrite:!1,envMapIntensity:.07}),0,0,.396),nn(g,new si(.085,24),r({color:66e4,roughness:.05,clearcoat:1,iridescence:1}),0,E*.4775-.02,.3965),nn(g,$i(2.5,.05,.025,.01,0),d,0,Dn/2-.13,.397),Lf(g,{canvasTexture:ui,standard:o,physical:r,add:nn});let T=m("frame");nn(T,$i(wn,Dn,1.05,.44,.13,7,[wn-.52,Dn-.52,.82]),u,0,0,.27),If(T,{canvasTexture:ui,standard:o,physical:r,add:nn}),n.keys=Uf(T,wn,{canvasTexture:ui,standard:o,physical:r,add:nn,slab:$i});let N=(Q,xt)=>{let q=nn(T,$i(xt,.15,.075,.04,0),v,Q,-Dn/2-.002,.05);q.rotation.x=Math.PI/2};N(0,.92);for(let Q=0;Q<6;Q++)N(1.25+Q*.27,.15);for(let Q of[Dn/2-2.1,-Dn/2+2.1])for(let xt of[-1,1])nn(T,new Ke(.02,.1,.4),v,xt*(wn/2-.003),Q,.05);let R=m("inside"),D=m("cover"),O=n.seat=new ze;R.rotation.y=D.rotation.y=O.rotation.y=Math.PI,O.position.z=.1,T.add(O);let{points:I,tray:G,poseSpeaker:H,component:tt,place:X,hit:w,hitAntenna:W}=Pf(R,D,O,{canvasTexture:ui,physical:r,standard:o,add:nn,slab:$i,grain:l,brushed:c,art:t});R.scale.z=D.scale.z=O.scale.z=.5;let V=m("back");V.rotation.y=Math.PI,nn(V,$i(wn-.05,Dn-.05,1.02,.4,.3,18,null,!0),f,0,0,.39),nn(V,new gn(wn,Dn),o({map:t.back,transparent:!0,depthWrite:!1,roughness:.3,metalness:.35,color:16777215,emissive:2764083,emissiveMap:t.back,polygonOffset:!0,polygonOffsetFactor:-2}),0,0,.3925),n.liner=Df(V,{canvasTexture:ui,standard:o,add:nn,grain:l});let z=new ze;z.position.set(-1.715,5.454,.385),V.add(z),n.cam=hi("cameraBlock",z);let K=(Q,xt)=>[(Q-274.5)/120.4,(345-xt)/120.4],mt=Q=>[Pi[Q][0]-z.position.x,Pi[Q][1]-z.position.y],$=(Q,xt)=>ui(64,512,(q,ot,ct)=>{let Et=q.createLinearGradient(0,0,ot*.6,ct);Et.addColorStop(0,Q),Et.addColorStop(.42,xt),Et.addColorStop(1,xt),q.fillStyle=Et,q.fillRect(0,0,ot,ct)}),st=(Q,xt,q)=>{let ot=Q.attributes.position;for(let ct=0;ct<ot.count;ct++)Q.attributes.uv.setXY(ct,ot.getX(ct)/xt+.5,ot.getY(ct)/q+.5);return Q},At=(Q,xt)=>r({map:Q,roughness:1,specularIntensity:0,clearcoat:1,clearcoatRoughness:.008,envMapIntensity:.7,studio:xt}),Ot=(Q,xt,q,ot,ct)=>{let Et=Li(Q,xt,q);return Et.holes.push(Li(Q-ot*2,xt-ot*2,q-ot)),new dn(new Ti(Et,48),o({color:ct,roughness:.3,metalness:1,studio:.7}))},wt=(Q,xt,q,ot,ct,Et,yt,se,Ut,ue,ee)=>{nn(z,st($i(Q,xt,q,ot,ct,8),Q,xt),At(Et,ue),yt,se,Ut);let fe=Ot(Q-ct*.7,xt-ct*.7,q-ct*.35,.026,ee);fe.position.set(yt,se,Ut+.0012),z.add(fe)};wt(2.77,4.28,.93,.1,.035,$("#33353a","#0a0b0d"),0,0,.075,.3,7040628),wt(1.71,4.04,.855,.1,.04,$("#2c2e32","#070809"),...K(231,343.5),.15,.14,7040628);let Ht=ui(128,1024,(Q,xt,q)=>{Q.translate(xt/2,q/2),Q.rotate(-Math.PI/2),Q.textBaseline="middle",Q.fillStyle="#eceef1",Q.save(),Q.translate(-500,0),Q.scale(1.22,1),Q.font='700 66px "Segoe UI", Roboto, system-ui, sans-serif',Q.fillText("48MP",0,0),Q.restore(),Q.font='400 66px "Segoe UI", Roboto, system-ui, sans-serif',Q.fillText("AI TRIPLE CAMERA",-215,0,700)});nn(z,new gn(.262,2.1),new ii({map:Ht,transparent:!0}),...K(388,409),.077),nn(z,new Ti(Li(.3,.88,.15),24),new ii({color:131587}),mt("flash")[0],mt("flash")[1]-.13,.0765),n.flash=nn(z,st(new Ti(Li(.2,.53,.1),24),.2,.53),new ii({map:ui(96,256,(Q,xt,q)=>{Q.fillStyle="#e4dccb",Q.fillRect(0,0,xt,q);let ot=Q.createRadialGradient(xt/2,q*.52,2,xt/2,q*.52,q*.36);ot.addColorStop(0,"#ffc266"),ot.addColorStop(.45,"#f0c98b"),ot.addColorStop(1,"#e8e1d200"),Q.fillStyle=ot,Q.fillRect(0,0,xt,q),Q.strokeStyle="#a8987a66",Q.lineWidth=2;for(let ct=1;ct<14;ct++)Q.beginPath(),Q.arc(xt/2,q*.52,ct*9,0,7),Q.stroke()})}),...mt("flash"),.0772);let ve=(Q,xt,q,ot=!1)=>{let ct=new ze;ct.position.set(...mt(Q),.151),z.add(ct);let Et=ui(Q==="macro"?192:448,Q==="macro"?192:448,(yt,se)=>{let Ut=se/2,ue=(ee,fe,B)=>{let Oe=yt.createLinearGradient(Ut-ee*Ut*.6,Ut-ee*Ut*.8,Ut+ee*Ut*.6,Ut+ee*Ut*.8);Oe.addColorStop(0,fe),Oe.addColorStop(.52,B),Oe.addColorStop(1,fe),yt.beginPath(),yt.arc(Ut,Ut,ee*Ut,0,Math.PI*2),yt.fillStyle=Oe,yt.fill()};ue(1,"#4b4c50","#16171a"),ue(.95,"#0c0c0e","#030405"),ue(q*1.9,"#404145","#16171a"),ue(q*1.64,"#101113","#020203"),ue(q*1.38,"#232529","#08090a"),ue(q*1.17,"#030406","#090a0b"),Wh(yt,Ut,Ut,q*Ut)});return nn(ct,new si(xt,80),At(Et,.045),0,0,.002),ot&&nn(ct,new _o(xt-.036,xt,96),o({color:15922165,roughness:.28,metalness:.9,envMapIntensity:1.4,emissive:10132898,emissiveIntensity:.52}),0,0,.004),ct};n.main=ve("main",.71,.29,!0),n.macro=ve("macro",.27,.48),n.wide=ve("wide",.699,.26);let Jt=new ze;return Jt.position.set(...mt("mic"),.151),z.add(Jt),nn(Jt,new si(.262,64),At(ui(384,384,(Q,xt)=>{let q=xt/2;Q.fillStyle="#0b0c0e",Q.fillRect(0,0,xt,xt);let ot=Q.createLinearGradient(0,0,xt,xt);ot.addColorStop(0,"#34363a"),ot.addColorStop(1,"#0a0b0c"),Q.fillStyle=ot,Q.beginPath(),Q.arc(q,q,q,0,7),Q.fill(),Q.fillStyle="#0c0d0f",Q.beginPath(),Q.arc(q,q,q*.94,0,7),Q.fill(),Q.strokeStyle="#26282c",Q.lineWidth=5,Q.beginPath(),Q.arc(q,q,q*.6,0,7),Q.stroke(),Q.save(),Q.beginPath(),Q.arc(q,q,q*.52,0,7),Q.clip(),Q.fillStyle="#85888d",Q.fillRect(0,0,xt,xt),Q.fillStyle="#050506";for(let ct=0;ct<24;ct++)for(let Et=0;Et<27;Et++)Q.beginPath(),Q.arc(ct*17+Et%2*8.5,Et*15,6.6,0,7),Q.fill();Q.restore()}),.2),0,0,.002),n.tray=G,{phone:e,parts:n,display:_,poseSpeaker:H,component:tt,place:X,hit:w,hitAntenna:W,points:{...I,volume:[n.keys,wn/2+.1,3.4,0],finger:[n.keys,wn/2+.1,.94,0],panel:[g,wn/2-.5,6.2,.2],main:[z,...K(289,172),.17],macro:[z,...K(212,324),.17],wide:[z,...K(286,518),.17],mic:[z,...K(287,361),.17]}}}var u4=i=>{let t=new je,e=new Float32Array(i*3),n=new Float32Array(i);qh=5;for(let o=0;o<i;o++)e[o*3]=(Ki()-.5)*62,e[o*3+1]=(Ki()-.5)*34,e[o*3+2]=(Ki()-.6)*36,n[o]=Ki();t.setAttribute("position",new yn(e,3)),t.setAttribute("k",new yn(n,1));let s=new Rn({transparent:!0,depthWrite:!1,blending:Ps,uniforms:{time:{value:0},heat:{value:0},size:{value:1}},vertexShader:`attribute float k; uniform float time, heat, size; varying float o; varying float w; void main(){ vec3 p = position; float t = time * (.25 + k * .5) * (1. + heat * 1.6);
      p.y = mod(p.y + t + 17., 34.) - 17.; p.x += sin(time * .22 + k * 40.) * 1.4; p.z += cos(time * .17 + k * 23.); vec4 q = modelViewMatrix * vec4(p,1.);
      o = (.22 + .78 * pow(.5 + .5 * sin(time * (.6 + k) + k * 90.), 2.)) * smoothstep(17., 11., abs(p.y)); w = k; gl_PointSize = size * (18. + 46. * k * k) * (1. + heat * .5) / -q.z * 2.2; gl_Position = projectionMatrix * q; }`,fragmentShader:`uniform float heat; varying float o, w; void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, 0., d); a = a * a * a + smoothstep(.12, 0., d) * .6;
      vec3 c = mix(mix(vec3(.62,.7,.9), vec3(1.,.42,.44), step(.45, w)), vec3(1.,.5,.26), heat * .75); gl_FragColor = vec4(c, a * o * (.22 + heat * .3)); }`}),r=new no(t,s);return r.frustumCulled=!1,r},f4=()=>new dn(new gn(64,64),new Rn({transparent:!0,depthWrite:!1,uniforms:{color:{value:new _e(16734819)},power:{value:.3}},vertexShader:"varying vec2 v; void main(){ v = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 color; uniform float power; float h(vec2 p){ return fract(sin(dot(p, vec2(12.98,78.23))) * 43758.5); } void main(){ float d = length(v) * 2.; float a = pow(max(1. - d, 0.), 2.4) * power; gl_FragColor = vec4(color, a + (h(gl_FragCoord.xy) - .5) / 200.); }"})),d4=()=>{let i=new ze;for(let t=0;t<6;t++){let e=Li(wn+.1,Dn+.1,1.1);e.holes.push(Li(wn,Dn,1.05)),i.add(new dn(new Ti(e,24),new ii({transparent:!0,depthWrite:!1,side:Mn})))}return i},gs=20,p4=i=>{let t=new Xi($i(.42,1,.2,.42,.06,3).translate(0,.5,.21),new Yi({color:16777215,roughness:.38,metalness:.1,envMap:i,envMapIntensity:.3,transparent:!0}),gs*2),e=new _e;for(let n=0;n<gs*2;n++)t.setColorAt(n,e.setHSL(fi(.985,.64,n%gs/(gs-1)),.9,.6));return t.frustumCulled=!1,t},m4=Math.PI*2,Yh={main:[{open:0,screen:"home",heat:0,bars:0,halo:.13,color:9279923},{open:0,screen:"thermal",heat:1,bars:0,halo:.13,color:11569792},{open:0,screen:"thermal",heat:0,bars:0,halo:.13,color:8362664},{open:0,screen:"dolby",heat:0,bars:1,halo:.13,color:9146564},{open:1,screen:"home",heat:0,bars:0,halo:.13,color:9279923}],tools:[{open:1,screen:"home",heat:0,bars:0,halo:.13,color:9279923}]},g4={main:{2:["main","macro","mic","wide"],4:["soc","battery","motor","speaker","sim","panel","volume","finger","antenna","usb"]},tools:{0:["soc","battery"]}},_4=()=>{for(let i in Yh)Yh[i].forEach((t,e)=>{let[n,s,r,...o]=Bs.views[i][e];Object.assign(t,{x:n,y:s,d:r,r:o})})};_4();async function L6(i,t,e){let n=i.querySelector("canvas"),s=i.dataset.scene,r=Yh[s],o=matchMedia("(prefers-reduced-motion: reduce)"),a=new Jl({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});a.toneMapping=Ao,a.toneMappingExposure=1.05;let l=new fr,c=new Cn(28,1,1,140),h=o4(a),f=new Mo,u={};await Promise.all(["battery","back"].map(async _t=>{let ae=u[_t]=await f.loadAsync(`${e}img/part-${_t}.webp`);ae.colorSpace=vn,ae.anisotropy=a.capabilities.getMaxAnisotropy()}));let{phone:d,parts:p,display:v,points:m,poseSpeaker:g}=h4(h,u),b=new ze;b.add(d),l.add(b);let E=s==="main"?new ze().add(d.clone(!0)):null;if(E){let _t=E.children[0],ae=Object.keys(p).filter(pt=>p[pt].parent===d).map(pt=>[pt,d.children.indexOf(p[pt])]);for(let[pt,Pe]of ae.sort((Zt,re)=>re[1]-Zt[1]))(pt==="inside"||pt==="cover")&&_t.remove(_t.children[Pe]);l.add(E)}let M=new yr(16777215,1.5);M.position.set(-15,17,24),l.add(M,M.target),innerWidth>=860&&(a.shadowMap.enabled=!0,a.shadowMap.autoUpdate=!1,a.shadowMap.type=Es,M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-6e-4,M.shadow.normalBias=.02,M.shadow.radius=5,Object.assign(M.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:4,far:70}),d.traverse(_t=>{_t.isMesh&&!_t.material.transparent&&_t.material!==v&&(_t.castShadow=_t.receiveShadow=!0)}));let A=new Co(15922687,0,60,1.7);A.position.set(4,5,17),l.add(A);let S=new yr(16770272,1.2);S.position.set(14,-4,-14),l.add(S);let _=f4(),T=u4(innerWidth<760?60:130),N=p4(h),R=d4();_.position.z=-14,l.add(_,T,N,R);let D={};for(let _t of s==="main"?["home","thermal","dolby"]:["home"])D[_t]=await f.loadAsync(`${e}img/screen-${_t}.webp`),D[_t].colorSpace=vn,D[_t].anisotropy=a.capabilities.getMaxAnisotropy();let O=[...i.querySelectorAll("[data-point]")],I=0,G=0,H=!1,tt=1,X=()=>{I=i.clientWidth,G=i.clientHeight,H=I<860,m.battery[2]=H?-1.65:-4.7;for(let _t of O)_t.dataset.point==="motor"&&_t.classList.toggle("low",H);tt=Math.min(devicePixelRatio,H?1.75:2)*w,a.setPixelRatio(tt),a.setSize(I,G,!1),c.aspect=I/G,c.updateProjectionMatrix(),T.material.uniforms.size.value=tt*G/900,W=!1},w=1,W=!1,V=null,z=()=>{if(V!==null)return V;if(!t.length)return 0;let _t=innerHeight/2,ae=0,pt=t.map(Pe=>{let Zt=Pe.getBoundingClientRect();return Zt.top+Zt.height/2-_t});for(let Pe=0;Pe<pt.length-1;Pe++)pt[Pe]<=0&&(ae=Pe+tc(-pt[Pe]/(pt[Pe+1]-pt[Pe]),0,1));return ae},K={x:0,y:0,vx:0,on:!1,px:0},mt={x:0,y:0,sx:0,sy:0};addEventListener("pointermove",_t=>{_t.pointerType==="mouse"&&(mt.x=_t.clientX/innerWidth-.5,mt.y=_t.clientY/innerHeight-.5),K.on&&(K.vx=(_t.clientX-K.px)*.008,K.x+=K.vx,K.px=_t.clientX)});let $=i.closest(".journey")??i.parentElement;$.addEventListener("pointerdown",_t=>{_t.target.closest("a, button, p, h1, h2, input, .panel")||(K.on=!0,K.px=_t.clientX,$.classList.add("dragging"))});for(let _t of["pointerup","pointercancel"])addEventListener(_t,()=>{K.on=!1,$.classList.remove("dragging")});let st={at:z(),speed:0,from:"home",to:"home",mixing:1},At=new _e,Ot=new _e,wt=new F,Ht=new ln,ve=(_t,ae)=>{v.uniforms[_t].value=D[ae]};ve("from","home"),ve("to","home");let Jt=null,Q=(_t,ae)=>{let pt=o.matches||!1,Pe=z(),Zt=pt?1:1-Math.exp(-ae*6.5);if(pt||!ae)st.at=Pe,st.speed=0;else for(let Ft=0;Ft<4;Ft++){let Ce=ae/4;st.speed+=(200*(Pe-st.at)-2*.8*Math.sqrt(200)*st.speed)*Ce,st.at+=st.speed*Ce}st.at=tc(st.at,0,r.length-1);let re=Math.min(Math.floor(st.at),r.length-1),P=r[re],y=r[Math.min(re+1,r.length-1)],Y=Rr(st.at-re,.16,.84),dt=Ft=>fi(P[Ft],y[Ft],Y),lt=pt?0:_t,Rt=H?1:0,Ct=dt("open"),it=fi(1.42,Math.max(1.78,.84/c.aspect),Ct),rt=dt("d")*(H?it:Math.max(1,1.5/c.aspect)),bt=Math.tan(Ns.degToRad(14))*rt,Wt=bt*c.aspect;c.position.z=rt,mt.sx=fi(mt.sx,pt?0:mt.x,Zt*.5),mt.sy=fi(mt.sy,pt?0:mt.y,Zt*.5),K.on||(K.x+=K.vx,K.vx*=Math.exp(-ae*3),K.x*=Math.exp(-ae*1.1)),b.position.set(H?-1.67*Ct:dt("x")*Wt,dt("y")*(H?.9:1)+Rt*bt*.36+Math.sin(lt*.8)*.16,0);let U=Math.sin(Y*Math.PI);if(b.rotation.set(fi(P.r[0],y.r[0],Y)+mt.sy*.22+Math.sin(lt*.55)*.02,fi(P.r[1],y.r[1],Y)+0+mt.sx*.4+K.x+Math.sin(lt*.42)*.05,fi(P.r[2],y.r[2],Y)+U*.1),b.position.z=U*2.2,E){let Ft=Rr(st.at,.04,.62);E.visible=Ft<1,E.position.set(H?3.4:b.position.x-5.6+Ft*2,b.position.y+1.1+Ft*26,-5.5-Ft*6),E.rotation.set(.06+mt.sy*.16,Math.PI-.42+mt.sx*.3+K.x*.6+Ft*1.6,.2+Math.sin(lt*.5+1)*.015)}let nt=(Ft,Ce)=>Rr(Ct,Ft,Ce),gt=H?.84:1,Mt=(Ft,Ce)=>{let[Xe,Un,zn]=Bs.layers[Ft];p[Ft].position.set(Ce*Xe*gt,Ce*Un,Ce*zn)};Mt("front",nt(0,.9)),Mt("frame",nt(.08,.92)),Mt("inside",nt(.2,1)),Mt("cover",nt(.12,1)),Mt("back",nt(0,.8)),p.inside.visible=p.cover.visible=Ct>.002,a.shadowMap.needsUpdate=Ct>.002,M.target.position.copy(b.position),M.position.set(b.position.x-15,b.position.y+17,24),p.keys.position.x=nt(.45,1)*1.15,p.tray.position.y=Af(p.tray).y-nt(.55,1)*2.5,p.back.rotation.y=Math.PI-nt(.15,1)*.2,p.liner.visible=Ct>.002,p.inside.scale.z=p.cover.scale.z=p.seat.scale.z=fi(.5,1,nt(.3,1)),p.seat.visible=Ct>.002,Ct>.002&&g(nt(.23,1)),A.intensity=Ct*300;let St=(Y>.5?y:P).screen;St!==st.to&&(st.from=st.mixing>.5?st.to:st.from,ve("from",st.from),st.to=St,ve("to",St),st.mixing=pt?1:0),st.mixing=Math.min(1,st.mixing+ae*1.25),v.uniforms.mixing.value=st.mixing;let Lt=dt("heat");T.material.uniforms.time.value=lt,T.material.uniforms.heat.value=Lt,_.position.x=b.position.x*1.2,_.position.y=Rt*bt*.36,_.material.uniforms.power.value=dt("halo")*(1+Math.sin(lt*.9)*.06),_.material.uniforms.color.value.copy(At.set(P.color).lerp(Ot.set(y.color),Y)),R.visible=Lt>.01,R.visible&&(R.position.copy(b.position),R.rotation.copy(b.rotation),R.children.forEach((Ft,Ce)=>{let Xe=(Ce/6+lt*.09)%1;Ft.scale.set(1+Xe*.85,1+Xe*.4,1),Ft.position.z=-.6-Xe*5,Ft.material.opacity=Lt*Math.sin(Math.min(Xe*5,1)*Math.PI/2)*Math.pow(1-Xe,1.6)*.75,Ft.material.color.setHSL((fi(.085,-.015,Xe)+1)%1,1,fi(.68,.56,Xe))}));let oe=st.at-re,ut=Math.max(P.bars*(1-Rr(oe,.08,.3)),y.bars*Rr(oe,.68,.95));if(N.visible=ut>.01,N.material.opacity=Math.min(1,ut*1.6),N.visible){N.position.copy(b.position),N.rotation.y=b.rotation.y-m4;for(let Ft=0;Ft<gs*2;Ft++){let Ce=Ft%gs,Xe=Ft<gs?1:-1,Un=Ce/(gs-1),zn=Math.pow(.5+.5*Math.sin(lt*3.6),6)*Math.exp(-Un*4)*2.2,Ii=(.5+zn+(1.1+Math.sin(lt*(1.6+Un*2.3)+Ce*1.7)*.9)*(1.1-Un*.45)+Math.sin(lt*5.1+Ce*2.9)*.28)*ut;Ht.position.set(Xe*(wn/2+1),(Un-.5)*(Dn-1.4),-.2),Ht.rotation.set(0,0,Xe>0?-Math.PI/2:Math.PI/2),Ht.scale.set(1,Math.max(Ii,.02),1),Ht.updateMatrix(),N.setMatrixAt(Ft,Ht.matrix)}N.instanceMatrix.needsUpdate=!0}if(a.render(l,c),V!==null)return;let ye=Math.round(st.at),Qt=g4[s][ye]??[],Nt=tc(1-Math.abs(st.at-ye)*5,0,1)*(1-Rr(Math.abs(K.x),.08,.38));for(let Ft of O){let Ce=Qt.includes(Ft.dataset.point)&&Nt>0&&!(H&&Ft.dataset.wide!==void 0);if(Ce){let[Xe,Un,zn,Ii]=m[Ft.dataset.point],[Qi,ks,kn]=Bs.labels[Ft.dataset.point]??[0,0,0];Xe.localToWorld(wt.set(Un+Qi,zn+ks,Ii+kn)).project(c),Ft.style.transform=`translate(${((wt.x+1)/2*I).toFixed(1)}px, ${((1-wt.y)/2*G).toFixed(1)}px)`}Ft.style.opacity=Ce?Nt:0}},xt=!1,q=0,ot=0,ct=0,Et=0,yt=!0,se=null,Ut=()=>{let _t={...st};V=se++,se===r.length&&(se=null),a.setViewport(0,0,32,32),a.setScissor(0,0,32,32),a.setScissorTest(!0),Q(ct,0),a.setScissorTest(!1),a.setViewport(0,0,I,G),V=null,Object.assign(st,_t),ve("from",st.from),ve("to",st.to)},ue=_t=>{q=0;let ae=(_t-ot)/1e3,pt=tc(ae,0,.05);ot=_t,ct+=pt,se!==null&&Ut(),Q(ct,pt||.016),ae<.2&&ae>.019?Et++:Et>0&&(Et-=.5),Et>40&&w>.5&&(w-=.2,Et=0,X()),xt&&yt&&!document.hidden&&(q=requestAnimationFrame(ue))},ee=()=>{xt&&!q&&yt&&!document.hidden&&(ot=performance.now(),q=requestAnimationFrame(ue))};new IntersectionObserver(_t=>{yt=_t[0].isIntersecting,ee()},{rootMargin:"80px"}).observe(i),document.addEventListener("visibilitychange",ee),new ResizeObserver(()=>{X(),xt&&Q(ct,0)}).observe(i),n.addEventListener("webglcontextlost",_t=>{_t.preventDefault(),xt=!1,document.documentElement.classList.remove("has3d","ready")}),n.addEventListener("webglcontextrestored",()=>{document.documentElement.classList.add("has3d","ready"),xt=!0,X(),Q(ct,0),ee()}),X();for(let _t of[...Object.values(D),...Object.values(u)])a.initTexture(_t);let fe=[p.inside,p.cover,p.liner,N,R];if(s==="main"&&z()<.5){for(let _t of fe)_t.visible=!1;await a.compileAsync(l,c)}else{for(let _t of fe)_t.visible=!0;await a.compileAsync(l,c)}xt=!0,Q(0,0),document.documentElement.classList.add("ready"),ee();let B=fe.map(_t=>_t.visible);for(let _t of fe)_t.visible=!0;N.material.opacity=1;let Oe=a.compileAsync(l,c);fe.forEach((_t,ae)=>{_t.visible=B[ae]}),await Oe,s==="main"&&(se=1)}export{Nf as a,Ff as b,Ao as c,vn as d,Ns as e,Tt as f,Mi as g,F as h,ze as i,fr as j,Si as k,we as l,je as m,ei as n,Ts as o,ii as p,dn as q,Na as r,Fc as s,gn as t,Mo as u,Cn as v,yr as w,Hc as x,Xc as y,Yc as z,Zc as A,Jl as B,Bs as C,Af as D,S6 as E,nn as F,o4 as G,h4 as H,L6 as I};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
