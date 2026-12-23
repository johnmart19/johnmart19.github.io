var qf={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Yf={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Y0=0,eh=1,J0=2;var Ps=1,Z0=2,Tr=3,di=0,Mn=1,Cn=2,Zi=0,Ar=1,Ls=2,nh=3,ih=4,$0=5;var Is=100,K0=101,Q0=102,j0=103,tu=104,eu=200,nu=201,iu=202,su=203,sh=204,rh=205,ru=206,ou=207,au=208,lu=209,cu=210,hu=211,uu=212,fu=213,du=214,Pa=0,La=1,Ia=2,or=3,Da=4,Ua=5,Na=6,Fa=7,oh=0,pu=1,mu=2,Li=0,ah=1,lh=2,ch=3,Lo=4,hh=5,uh=6,fh=7;var dh=300,$i=301,ms=302,Io=303,Do=304,ls=1e3,bi=1001,Oa=1002,rn=1003,dl=1004;var ph=1005;var In=1006,gu=1007;var Ds=1008;var zn=1009,mh=1010,gh=1011,wr=1012,pl=1013,pi=1014,Un=1015,mi=1016,ml=1017,gl=1018,Us=1020,_h=35902,xh=35899,vh=1021,yh=1022,gi=1023,Ti=1026,Ii=1027,_l=1028,xl=1029,gs=1030,vl=1031;var yl=1033,Uo=33776,No=33777,Fo=33778,Oo=33779,Ml=35840,Sl=35841,bl=35842,Cl=35843,Tl=36196,Al=37492,wl=37496,El=37488,Rl=37489,Bo=37490,Pl=37491,Ll=37808,Il=37809,Dl=37810,Ul=37811,Nl=37812,Fl=37813,Ol=37814,Bl=37815,zl=37816,kl=37817,Gl=37818,Vl=37819,Hl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,Jl=36283,Zl=36284,zo=36285,$l=36286;var no=2300,Ba=2301,wa=2302,Oc=2303,Bc=2400,zc=2401,kc=2402;var _u=3200;var Kl=0,xu=1,Ki="",Sn="srgb",io="srgb-linear",so="linear",Ve="srgb";var Ea=7680;var vu=519,yu=512,Mu=513,Su=514,Mh=515,bu=516,Cu=517,Sh=518,bh=519,Tu=35044;var Ch="300 es",Kn=2e3,ar=2001;function Jf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zf.Float16Array=Float16Array);function $f(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Au(){let i=lr("canvas");return i.style.display="block",i}var i0={},cr=null;function Th(...i){let t="THREE."+i.shift();cr?cr("log",t,...i):console.log(t,...i)}function wu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=wu(i);let t="THREE."+i.shift();if(cr)cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=wu(i);let t="THREE."+i.shift();if(cr)cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in i0||(i0[t]=!0,de(...i))}function Eu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ru={[Pa]:Pa,[Ia]:Na,[Da]:Da,[or]:Ua,[La]:La,[Na]:Ia,[Fa]:Fa,[Ua]:or},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],s0=1234567,Qr=Math.PI/180,hr=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function Ah(i,t){return(i%t+t)%t}function Kf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qf(i,t,e){return i!==t?(e-i)/(t-i):0}function jr(i,t,e){return(1-e)*i+e*t}function jf(i,t,e,n){return jr(i,t,1-Math.exp(-e*n))}function td(i,t=1){return t-Math.abs(Ah(i,t*2)-t)}function ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function nd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function id(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sd(i,t){return i+Math.random()*(t-i)}function rd(i){return i*(.5-Math.random())}function od(i){i!==void 0&&(s0=i);let t=s0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ad(i){return i*Qr}function ld(i){return i*hr}function cd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function hd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ud(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:de("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Lu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fs={DEG2RAD:Qr,RAD2DEG:hr,generateUUID:Ns,clamp:Ae,euclideanModulo:Ah,mapLinear:Kf,inverseLerp:Qf,lerp:jr,damp:jf,pingpong:td,smoothstep:ed,smootherstep:nd,randInt:id,randFloat:sd,randFloatSpread:rd,seededRandom:od,degToRad:ad,radToDeg:ld,isPowerOfTwo:cd,ceilPowerOfTwo:hd,floorPowerOfTwo:ko,setQuaternionFromProperEuler:ud,normalize:Lu,denormalize:Pu},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*v;p<0&&(u=-u,d=-d,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){let S=Math.acos(p),E=Math.sin(S);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E,l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+v*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+v*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(r0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(r0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new B,r0=new Ai,be=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],v=s[0],p=s[3],g=s[6],S=s[1],E=s[4],M=s[7],A=s[2],b=s[5],_=s[8];return r[0]=o*v+a*S+l*A,r[3]=o*p+a*E+l*b,r[6]=o*g+a*M+l*_,r[1]=c*v+h*S+f*A,r[4]=c*p+h*E+f*b,r[7]=c*g+h*M+f*_,r[2]=u*v+d*S+m*A,r[5]=u*p+d*E+m*b,r[8]=u*g+d*M+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fc=new be,o0=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),a0=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){let i={enabled:!0,workingColorSpace:io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[io]:{primaries:t,whitePoint:n,transfer:so,toXYZ:o0,fromXYZ:a0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:o0,fromXYZ:a0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var Oe=fd();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=lr("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dd=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dc(s[o].image)):r.push(dc(s[o]))}else r=dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var pd=0,pc=new B,En=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=In,o=Ds,a=gi,l=zn,c=i.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ns(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=dh;En.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(d+1)/2,A=(g+1)/2,b=(h+u)/4,_=(f+v)/4,T=(m+p)/4;return E>M&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=T/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-m)*(p-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(f-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ro=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,p)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ss.crossVectors(n,Hn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ss.crossVectors(n,Hn)),ss.normalize(),Zo.crossVectors(Hn,ss),s[0]=ss.x,s[4]=Zo.x,s[8]=Hn.x,s[1]=ss.y,s[5]=Zo.y,s[9]=Hn.y,s[2]=ss.z,s[6]=Zo.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],S=n[3],E=n[7],M=n[11],A=n[15],b=s[0],_=s[4],T=s[8],F=s[12],L=s[1],I=s[5],z=s[9],D=s[13],k=s[2],X=s[6],K=s[10],q=s[14],w=s[3],H=s[7],V=s[11],J=s[15];return r[0]=o*b+a*L+l*k+c*w,r[4]=o*_+a*I+l*X+c*H,r[8]=o*T+a*z+l*K+c*V,r[12]=o*F+a*D+l*q+c*J,r[1]=h*b+f*L+u*k+d*w,r[5]=h*_+f*I+u*X+d*H,r[9]=h*T+f*z+u*K+d*V,r[13]=h*F+f*D+u*q+d*J,r[2]=m*b+v*L+p*k+g*w,r[6]=m*_+v*I+p*X+g*H,r[10]=m*T+v*z+p*K+g*V,r[14]=m*F+v*D+p*q+g*J,r[3]=S*b+E*L+M*k+A*w,r[7]=S*_+E*I+M*X+A*H,r[11]=S*T+E*z+M*K+A*V,r[15]=S*F+E*D+M*q+A*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15],S=l*d-c*u,E=a*d-c*f,M=a*u-l*f,A=o*d-c*h,b=o*u-l*h,_=o*f-a*h;return e*(v*S-p*E+g*M)-n*(m*S-p*A+g*b)+s*(m*E-v*A+g*_)-r*(m*M-v*b+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],S=e*a-n*o,E=e*l-s*o,M=e*c-r*o,A=n*l-s*a,b=n*c-r*a,_=s*c-r*l,T=h*v-f*m,F=h*p-u*m,L=h*g-d*m,I=f*p-u*v,z=f*g-d*v,D=u*g-d*p,k=S*D-E*z+M*I+A*L-b*F+_*T;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/k;return t[0]=(a*D-l*z+c*I)*X,t[1]=(s*z-n*D-r*I)*X,t[2]=(v*_-p*b+g*A)*X,t[3]=(u*b-f*_-d*A)*X,t[4]=(l*L-o*D-c*F)*X,t[5]=(e*D-s*L+r*F)*X,t[6]=(p*M-m*_-g*E)*X,t[7]=(h*_-u*M+d*E)*X,t[8]=(o*z-a*L+c*T)*X,t[9]=(n*L-e*z-r*T)*X,t[10]=(m*b-v*M+g*S)*X,t[11]=(f*M-h*b-d*S)*X,t[12]=(a*F-o*I-l*T)*X,t[13]=(e*I-n*F+s*T)*X,t[14]=(v*E-m*A-p*S)*X,t[15]=(h*A-f*E+u*S)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,v=o*h,p=o*f,g=a*f,S=l*c,E=l*h,M=l*f,A=n.x,b=n.y,_=n.z;return s[0]=(1-(v+g))*A,s[1]=(d+M)*A,s[2]=(m-E)*A,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+g))*b,s[6]=(p+S)*b,s[7]=0,s[8]=(m+E)*_,s[9]=(p-S)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);let c=1/o,h=1/a,f=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=f,ri.elements[9]*=f,ri.elements[10]*=f,e.setFromRotationMatrix(ri),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Kn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===Kn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ar)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Kn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===Kn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ar)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Xs=new B,ri=new Ge,md=new B(0,0,0),gd=new B(1,1,1),ss=new B,Zo=new B,Hn=new B,l0=new Ge,c0=new Ai,Xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return l0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(l0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return c0.setFromEuler(this),this.setFromQuaternion(c0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_d=0,h0=new B,qs=new Ai,zi=new Ge,$o=new B,Wr=new B,xd=new B,vd=new Ai,u0=new B(1,0,0),f0=new B(0,1,0),d0=new B(0,0,1),p0={type:"added"},yd={type:"removed"},Ys={type:"childadded",child:null},mc={type:"childremoved",child:null},gc=!0,_c=!0,fn=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Xi,n=new Ai,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new be}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=gc,this.matrixWorldAutoUpdate=_c,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(u0,t)}rotateY(t){return this.rotateOnAxis(f0,t)}rotateZ(t){return this.rotateOnAxis(d0,t)}translateOnAxis(t,e){return h0.copy(t).applyQuaternion(this.quaternion),this.position.add(h0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(u0,t)}translateY(t){return this.translateOnAxis(f0,t)}translateZ(t){return this.translateOnAxis(d0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Wr,$o,this.up):zi.lookAt($o,Wr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(zi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(p0),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(p0),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c=t}};fn.DEFAULT_UP=new B(0,1,0);var Be=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Md={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=Ah(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=Iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Oe.workingToColorSpace(An.copy(this),t),Math.round(Ae(An.r*255,0,255))*65536+Math.round(Ae(An.g*255,0,255))*256+Math.round(Ae(An.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Sn){Oe.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Ss),oi.s===0&&(oi.h=Ss.h),Ss.s===0&&(Ss.h=oi.h);let n=jr(oi.h,Ss.h,e),s=jr(oi.s,Ss.s,e),r=jr(oi.l,Ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new pe;pe.NAMES=Iu;var pr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new B,ki=new B,vc=new B,Gi=new B,Js=new B,Zs=new B,m0=new B,yc=new B,Mc=new B,Sc=new B,bc=new Ze,Cc=new Ze,Tc=new Ze,oo=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),ki.subVectors(n,e),vc.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(ki),l=ai.dot(vc),c=ki.dot(ki),h=ki.dot(vc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return bc.setScalar(0),Cc.setScalar(0),Tc.setScalar(0),bc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bc,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),ki.subVectors(t,e),ai.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ai.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),Zs.subVectors(r,n),yc.subVectors(t,n);let l=Js.dot(yc),c=Zs.dot(yc);if(l<=0&&c<=0)return e.copy(n);Mc.subVectors(t,s);let h=Js.dot(Mc),f=Zs.dot(Mc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Js,o);Sc.subVectors(t,r);let d=Js.dot(Sc),m=Zs.dot(Sc);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Zs,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return m0.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(m0,a);let g=1/(p+v+u);return o=v*g,a=u*g,e.copy(n).addScaledVector(Js,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(t.matrixWorld),this.expandByPoint(li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,li),li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xr),Qo.subVectors(this.max,Xr),$s.subVectors(t.a,Xr),Ks.subVectors(t.b,Xr),Qs.subVectors(t.c,Xr),!Ac(Sd,$s,Ks,Qs,Qo)))return!1;rs.subVectors(Ks,$s),os.subVectors(Qs,Ks),bs.subVectors($s,Qs);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-bs.z,bs.y,rs.z,0,-rs.x,os.z,0,-os.x,bs.z,0,-bs.x,-rs.y,rs.x,0,-os.y,os.x,0,-bs.y,bs.x,0];return Ac(e,$s,Ks,Qs,Qo)?(jo.crossVectors(rs,os),e=[jo.x,jo.y,jo.z],Ac(e,$s,Ks,Qs,Qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new B,new B,new B,new B,new B,new B,new B,new B],li=new B,Ko=new wi,$s=new B,Ks=new B,Qs=new B,rs=new B,os=new B,bs=new B,Xr=new B,Qo=new B,jo=new B,Cs=new B,Sd=[1,0,0,0,1,0,0,0,1];function Ac(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var un=new B,ta=new bt,bd=0,bn=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?wh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lu(t,this.array)}};var mr=class extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gr=class extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var we=class extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cd=new wi,qr=new B,wc=new B,Ei=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);let e=qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(wc)),this.expandByPoint(qr.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Td=0,$n=new Ge,Ec=new fn,js=new B,Wn=new wi,Yr=new wi,Mi=new B,ea=new B,na=new B,Qe=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(ea.addVectors(this.boundingBox.min,Wn.min),na.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(ea),this.boundingBox.expandByPoint(na)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(ea.addVectors(Wn.min,Yr.min),na.addVectors(Wn.max,Yr.max),Wn.expandByPoint(ea),Wn.expandByPoint(na)):(Wn.expandByPoint(Yr.min),Wn.expandByPoint(Yr.max))}Wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mi.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(t,c),Mi.add(js)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new B,l[F]=new B;let h=new B,f=new B,u=new B,d=new bt,m=new bt,v=new bt,p=new B,g=new B;function S(F,L,I){c[F]=c[L]=c[I]=1,h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,L),u.fromBufferAttribute(n,I),d.fromBufferAttribute(r,F),m.fromBufferAttribute(r,L),v.fromBufferAttribute(r,I),f.sub(h),u.sub(h),m.sub(d),v.sub(d);let z=1/(m.x*v.y-v.x*m.y);isFinite(z)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(z),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(z),a[F].add(p),a[L].add(p),a[I].add(p),l[F].add(g),l[L].add(g),l[I].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,L=E.length;F<L;++F){let I=E[F],z=I.start,D=I.count;for(let k=z,X=Math.min(t.count,z+D);k<X;k+=3)S(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new B,A=new B,b=new B,_=new B;function T(F){b.fromBufferAttribute(s,F),_.copy(b);let L=a[F];M.copy(L),M.sub(b.multiplyScalar(b.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),A.crossVectors(_,L);let z=A.dot(l[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,z)}for(let F=0,L=n.count;F<L;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new bn(u,h,f)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rc=new B,Ad=new B,wd=new be,ci=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rc.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(Rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ed=0,Ri=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Ar,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new B,Pc=new B,ia=new B,sa=new B,ws=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pc.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Pc).addScaledVector(ia,u),d}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,v=e.y-o.y,p=e.z-o.z,g=n.x-o.x,S=n.y-o.y,E=n.z-o.z,M=Math.abs(l),A=Math.abs(c),b=Math.abs(h),_,T,F,L,I,z,D,k,X,K,q,w;if(M>=A&&M>=b?(F=l,z=f,X=m,w=g,l>=0?(_=c,T=h,L=u,I=d,D=v,k=p,K=S,q=E):(_=h,T=c,L=d,I=u,D=p,k=v,K=E,q=S)):A>=b?(F=c,z=u,X=v,w=S,c>=0?(_=h,T=l,L=d,I=f,D=p,k=m,K=E,q=g):(_=l,T=h,L=f,I=d,D=m,k=p,K=g,q=E)):(F=h,z=d,X=p,w=E,h>=0?(_=l,T=c,L=f,I=u,D=m,k=v,K=g,q=S):(_=c,T=l,L=u,I=f,D=v,k=m,K=S,q=g)),F===0)return null;let H=_/F,V=T/F,J=1/F,Y=L-H*z,St=I-V*z,tt=D-H*X,ot=k-V*X,wt=K-H*w,Ot=q-V*w,Et=wt*ot-Ot*tt,qt=Y*Ot-St*wt,Ce=tt*St-ot*Y;if(s){if(Et<0||qt<0||Ce<0)return null}else if((Et<0||qt<0||Ce<0)&&(Et>0||qt>0||Ce>0))return null;let Qt=Et+qt+Ce;if(Qt===0)return null;let ue=J*(Et*z+qt*X+Ce*w);return(Qt>0?ue<0:ue>0)?null:this.at(ue/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},g0=new Ge,Ts=new ws,ra=new Ei,_0=new B,oa=new B,aa=new B,la=new B,x0=new B,v0=new B,y0=new B,ca=new bt,ha=new bt,ua=new bt,Lc=new Ze,fa=new Ze,M0=new B,da=new B,gn=class extends fn{constructor(t=new Qe,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){fa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Lc.fromBufferAttribute(o[c],e),a?fa.addScaledVector(Lc,f):fa.addScaledVector(Lc.sub(n),f))}n.add(fa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(ra.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ra,_0)===null||Ts.origin.distanceToSquared(_0)>(t.far-t.near)**2))&&(g0.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(g0),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],S=Math.max(p.start,d.start),E=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,A=E;M<A;M+=3){let b=a.getX(M),_=a.getX(M+1),T=a.getX(M+2);s=pa(this,g,t,n,c,h,f,b,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let S=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);s=pa(this,o,t,n,c,h,f,S,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],S=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,A=E;M<A;M+=3){let b=M,_=M+1,T=M+2;s=pa(this,g,t,n,c,h,f,b,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let S=p,E=p+1,M=p+2;s=pa(this,o,t,n,c,h,f,S,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Rd(i,t,e,n,s,r,o,a){let l;if(t.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(da);return c<e.near||c>e.far?null:{distance:c,point:da.clone(),object:i}}function pa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,oa),i.getVertexAttribute("position",l,aa),i.getVertexAttribute("position",c,la);let h=Rd(i,t,e,n,oa,aa,la,M0);if(h){let f=new B;oo.getBarycoord(M0,oa,aa,la,f),s&&(i.getVertexAttribute("uv",a,ca),i.getVertexAttribute("uv",l,ha),i.getVertexAttribute("uv",c,ua),h.uv=new bt().addScaledVector(ca,f.x).addScaledVector(ha,f.y).addScaledVector(ua,f.z)),r&&(i.getVertexAttribute("uv1",a,ca),i.getVertexAttribute("uv1",l,ha),i.getVertexAttribute("uv1",c,ua),h.uv1=new bt().addScaledVector(ca,f.x).addScaledVector(ha,f.y).addScaledVector(ua,f.z)),o&&(i.getVertexAttribute("normal",a,x0),i.getVertexAttribute("normal",l,v0),i.getVertexAttribute("normal",c,y0),h.normal=new B().addScaledVector(x0,f.x).addScaledVector(v0,f.y).addScaledVector(y0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};oo.getNormal(oa,aa,la,u.normal),h.face=u,h.barycoord=f}return h}var ao=class extends En{constructor(t=null,e=1,n=1,s,r,o,a,l,c=rn,h=rn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new Ge,S0=new Ge,ma=[],b0=new wi,Pd=new Ge,Jr=new gn,Zr=new Ei,Pi=class extends gn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),b0.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(b0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Zr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),S0.multiplyMatrices(n,tr),Jr.matrixWorld=S0,Jr.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=r,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ao(new Float32Array(s*this.count),s,this.count,_l,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new Ei,Ld=new bt(.5,.5),ga=new B,cs=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],S=r[12],E=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,g-m,A-S).normalize(),s[1].setComponents(c+o,d+h,g+m,A+S).normalize(),s[2].setComponents(c+a,d+f,g+v,A+E).normalize(),s[3].setComponents(c-a,d-f,g-v,A-E).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,g-p,A-M).normalize();else if(s[4].setComponents(c-l,d-u,g-p,A-M).normalize(),e===Kn)s[5].setComponents(c+l,d+u,g+p,A+M).normalize();else if(e===ar)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=Ld.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},C0=new Ge,Va=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];C0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(C0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ha=class extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wa=new B,Xa=new B,T0=new Ge,$r=new ws,_a=new Ei,Ic=new B,A0=new B,qa=class extends fn{constructor(t=new Qe,e=new Ha){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wa.fromBufferAttribute(e,s-1),Xa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wa.distanceTo(Xa);t.setAttribute("lineDistance",new we(n,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;T0.copy(s).invert(),$r.copy(t.ray).applyMatrix4(T0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,p=m-1;v<p;v+=c){let g=h.getX(v),S=h.getX(v+1),E=xa(this,t,$r,l,g,S,v);E&&e.push(E)}if(this.isLineLoop){let v=h.getX(m-1),p=h.getX(d),g=xa(this,t,$r,l,v,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,p=m-1;v<p;v+=c){let g=xa(this,t,$r,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=xa(this,t,$r,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Wa.fromBufferAttribute(a,s),Xa.fromBufferAttribute(a,r),e.distanceSqToSegment(Wa,Xa,Ic,A0)>n)return;Ic.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ic);if(!(c<t.near||c>t.far))return{distance:c,point:A0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var w0=new B,E0=new B,Gc=class extends qa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)w0.fromBufferAttribute(e,s),E0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+w0.distanceTo(E0);t.setAttribute("lineDistance",new we(n,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ya=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},R0=new Ge,Vc=new ws,va=new Ei,ya=new B,lo=class extends fn{constructor(t=new Qe,e=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;R0.copy(s).invert(),Vc.copy(t.ray).applyMatrix4(R0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,v=d;m<v;m++){let p=c.getX(m);ya.fromBufferAttribute(f,p),P0(ya,p,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,v=d;m<v;m++)ya.fromBufferAttribute(f,m),P0(ya,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function P0(i,t,e,n,s,r,o){let a=Vc.distanceSqToPoint(i);if(a<e){let l=new B;Vc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var co=class extends En{constructor(t=[],e=$i,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ho=class extends En{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends En{constructor(t,e,n=pi,s,r,o,a=rn,l=rn,c,h=Ti,f=1){if(h!==Ti&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},uo=class extends qi{constructor(t,e=pi,n=$i,s,r,o=rn,a=rn,l,c=Ti){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fo=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$e=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2));function m(v,p,g,S,E,M,A,b,_,T,F){let L=M/_,I=A/T,z=M/2,D=A/2,k=b/2,X=_+1,K=T+1,q=0,w=0,H=new B;for(let V=0;V<K;V++){let J=V*I-D;for(let Y=0;Y<X;Y++){let St=Y*L-z;H[v]=St*S,H[p]=J*E,H[g]=k,c.push(H.x,H.y,H.z),H[v]=0,H[p]=0,H[g]=b>0?1:-1,h.push(H.x,H.y,H.z),f.push(Y/_),f.push(1-V/T),q+=1}}for(let V=0;V<T;V++)for(let J=0;J<_;J++){let Y=u+J+X*V,St=u+J+X*(V+1),tt=u+(J+1)+X*(V+1),ot=u+(J+1)+X*V;l.push(Y,St,ot),l.push(St,tt,ot),w+=6}a.addGroup(d,w,F),d+=w,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ui=class i extends Qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("normal",new we(a,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},an=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,v=[],p=n/2,g=0;S(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function S(){let M=new B,A=new B,b=0,_=(e-t)/n;for(let T=0;T<=r;T++){let F=[],L=T/r,I=L*(e-t)+t;for(let z=0;z<=s;z++){let D=z/s,k=D*l+a,X=Math.sin(k),K=Math.cos(k);A.x=I*X,A.y=-L*n+p,A.z=I*K,f.push(A.x,A.y,A.z),M.set(X,_,K).normalize(),u.push(M.x,M.y,M.z),d.push(D,1-L),F.push(m++)}v.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let L=v[F][T],I=v[F+1][T],z=v[F+1][T+1],D=v[F][T+1];(t>0||F!==0)&&(h.push(L,I,D),b+=3),(e>0||F!==r-1)&&(h.push(I,z,D),b+=3)}c.addGroup(g,b,0),g+=b}function E(M){let A=m,b=new bt,_=new B,T=0,F=M===!0?t:e,L=M===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,p*L,0),u.push(0,L,0),d.push(.5,.5),m++;let I=m;for(let z=0;z<=s;z++){let k=z/s*l+a,X=Math.cos(k),K=Math.sin(k);_.x=F*K,_.y=p*L,_.z=F*X,f.push(_.x,_.y,_.z),u.push(0,L,0),b.x=X*.5+.5,b.y=K*.5*L+.5,d.push(b.x,b.y),m++}for(let z=0;z<s;z++){let D=A+z,k=I+z;M===!0?h.push(k,k+1,D):h.push(k+1,k,D),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new Ge;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ja=class extends xr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var L0=new B,I0=new B,Dc=new Eh,Uc=new Eh,Nc=new Eh,Yi=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(I0.subVectors(s[0],s[1]).add(s[0]),c=I0);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(L0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=L0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Dc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,p),Uc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,p),Nc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Uc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Nc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Dc.calc(l),Uc.calc(l),Nc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function D0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Id(i,t){let e=1-i;return e*e*t}function Dd(i,t){return 2*(1-i)*i*t}function Ud(i,t){return i*i*t}function to(i,t,e,n){return Id(i,t)+Dd(i,e)+Ud(i,n)}function Nd(i,t){let e=1-i;return e*e*e*t}function Fd(i,t){let e=1-i;return 3*e*e*i*t}function Od(i,t){return 3*(1-i)*i*i*t}function Bd(i,t){return i*i*i*t}function eo(i,t,e,n,s){return Nd(i,t)+Fd(i,e)+Od(i,n)+Bd(i,s)}var po=class extends qn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends qn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y),eo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends qn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends qn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends qn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends qn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y),to(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(D0(a,l.x,c.x,h.x,f.x),D0(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Yi,CubicBezierCurve:po,CubicBezierCurve3:Za,EllipseCurve:xr,LineCurve:mo,LineCurve3:$a,QuadraticBezierCurve:go,QuadraticBezierCurve3:_o,SplineCurve:xo}),Qa=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ka[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hs=class extends Qa{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new mo(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new go(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new po(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new xr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fi=class extends hs{constructor(t){super(t),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new hs().fromJSON(s))}return this}};function zd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Du(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wd(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return vo(r,o,e,a,l,c,0),o}function Du(i,t,e,n,s){let r;if(s===e1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=U0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=U0(o/n|0,i[o],i[o+1],r);return r&&vr(r,r.next)&&(Mo(r),r=r.next),r}function Es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vr(e,e.next)||sn(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gd(i,n,s,r):kd(i)){t.push(l.i,i.i,c.i),Mo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vd(Es(i),t),vo(i,t,e,n,s,r,2)):o===2&&Hd(i,t,e,n,s,r):vo(Es(i),t,e,n,s,r,1);break}}}function kd(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Kr(s,a,r,l,o,c,m.x,m.y)&&sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Gd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),v=Math.max(a,l,c),p=Math.max(h,f,u),g=Hc(d,m,t,e,n),S=Hc(v,p,t,e,n),E=i.prevZ,M=i.nextZ;for(;E&&E.z>=g&&M&&M.z<=S;){if(E.x>=d&&E.x<=v&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&Kr(a,h,l,f,c,u,E.x,E.y)&&sn(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Kr(a,h,l,f,c,u,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=v&&E.y>=m&&E.y<=p&&E!==s&&E!==o&&Kr(a,h,l,f,c,u,E.x,E.y)&&sn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Kr(a,h,l,f,c,u,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Vd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!vr(n,s)&&Nu(n,e,e.next,s)&&yo(n,s)&&yo(s,n)&&(t.push(n.i,e.i,s.i),Mo(e),Mo(e.next),e=i=s),e=e.next}while(e!==i);return Es(e)}function Hd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qd(o,a)){let l=Fu(o,a);o=Es(o,o.next),l=Es(l,l.next),vo(o,t,e,n,s,r,0),vo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Du(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Kd(c))}s.sort(Xd);for(let r=0;r<s.length;r++)e=qd(s[r],e);return e}function Xd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qd(i,t){let e=Yd(i,t);if(!e)return t;let n=Fu(e,i);return Es(n,n.next),Es(e,e.next)}function Yd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(vr(i,e))return e;do{if(vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Uu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);yo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Jd(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Jd(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function Zd(i,t,e,n){let s=i;do s.z===0&&(s.z=Hc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$d(s)}function $d(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Hc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Uu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Kr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Uu(i,t,e,n,s,r,o,a)}function Qd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jd(i,t)&&(yo(i,t)&&yo(t,i)&&t1(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||vr(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vr(i,t){return i.x===t.x&&i.y===t.y}function Nu(i,t,e,n){let s=Sa(sn(i,t,e)),r=Sa(sn(i,t,n)),o=Sa(sn(e,n,i)),a=Sa(sn(e,n,t));return!!(s!==r&&o!==a||s===0&&Ma(i,e,t)||r===0&&Ma(i,n,t)||o===0&&Ma(e,i,n)||a===0&&Ma(e,t,n))}function Ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sa(i){return i>0?1:i<0?-1:0}function jd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yo(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function t1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Fu(i,t){let e=Wc(i.i,i.x,i.y),n=Wc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function U0(i,t,e,n){let s=Wc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xc=class{static triangulate(t,e,n=2){return zd(t,e,n)}},Ci=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];N0(t),F0(n,t);let o=t.length;e.forEach(N0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,F0(n,e[l]);let a=Xc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function N0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function F0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var us=class i extends Qe{constructor(t=new fi([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:n1,E,M=!1,A,b,_,T;if(g){E=g.getSpacedPoints(h),M=!0,u=!1;let N=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,N),b=new B,_=new B,T=new B}u||(p=0,d=0,m=0,v=0);let F=a.extractPoints(c),L=F.shape,I=F.holes;!Ci.isClockWise(L)&&(L=L.reverse());for(let N=0,st=I.length;N<st;N++){let nt=I[N];Ci.isClockWise(nt)&&(I[N]=nt.reverse())}function D(N){let nt=10000000000000001e-36,ft=N[0];for(let ut=1;ut<=N.length;ut++){let Xt=ut%N.length,Ht=N[Xt],le=Ht.x-ft.x,Zt=Ht.y-ft.y,fe=le*le+Zt*Zt,O=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(ft.x),Math.abs(ft.y)),ke=nt*O*O;if(fe<=ke){N.splice(Xt,1),ut--;continue}ft=Ht}}D(L),I.forEach(D);let k=I.length,X=L;for(let N=0;N<k;N++){let st=I[N];L=L.concat(st)}function K(N,st,nt){return st||ve("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(st,nt)}let q=L.length;function w(N,st,nt){let ft,ut,Xt,Ht=N.x-st.x,le=N.y-st.y,Zt=nt.x-N.x,fe=nt.y-N.y,O=Ht*Ht+le*le,ke=Ht*fe-le*Zt;if(Math.abs(ke)>Number.EPSILON){let Mt=Math.sqrt(O),ce=Math.sqrt(Zt*Zt+fe*fe),dt=st.x-le/Mt,Te=st.y+Ht/Mt,Kt=nt.x-fe/ce,oe=nt.y+Zt/ce,P=((Kt-dt)*fe-(oe-Te)*Zt)/(Ht*fe-le*Zt);ft=dt+Ht*P-N.x,ut=Te+le*P-N.y;let y=ft*ft+ut*ut;if(y<=2)return new bt(ft,ut);Xt=Math.sqrt(y/2)}else{let Mt=!1;Ht>Number.EPSILON?Zt>Number.EPSILON&&(Mt=!0):Ht<-Number.EPSILON?Zt<-Number.EPSILON&&(Mt=!0):Math.sign(le)===Math.sign(fe)&&(Mt=!0),Mt?(ft=-le,ut=Ht,Xt=Math.sqrt(O)):(ft=Ht,ut=le,Xt=Math.sqrt(O/2))}return new bt(ft/Xt,ut/Xt)}let H=[];for(let N=0,st=X.length,nt=st-1,ft=N+1;N<st;N++,nt++,ft++)nt===st&&(nt=0),ft===st&&(ft=0),H[N]=w(X[N],X[nt],X[ft]);let V=[],J,Y=H.concat();for(let N=0,st=k;N<st;N++){let nt=I[N];J=[];for(let ft=0,ut=nt.length,Xt=ut-1,Ht=ft+1;ft<ut;ft++,Xt++,Ht++)Xt===ut&&(Xt=0),Ht===ut&&(Ht=0),J[ft]=w(nt[ft],nt[Xt],nt[Ht]);V.push(J),Y=Y.concat(J)}let St;if(p===0)St=Ci.triangulateShape(X,I);else{let N=[],st=[];for(let nt=0;nt<p;nt++){let ft=nt/p,ut=d*Math.cos(ft*Math.PI/2),Xt=m*Math.sin(ft*Math.PI/2)+v;for(let Ht=0,le=X.length;Ht<le;Ht++){let Zt=K(X[Ht],H[Ht],Xt);qt(Zt.x,Zt.y,-ut),ft===0&&N.push(Zt)}for(let Ht=0,le=k;Ht<le;Ht++){let Zt=I[Ht];J=V[Ht];let fe=[];for(let O=0,ke=Zt.length;O<ke;O++){let Mt=K(Zt[O],J[O],Xt);qt(Mt.x,Mt.y,-ut),ft===0&&fe.push(Mt)}ft===0&&st.push(fe)}}St=Ci.triangulateShape(N,st)}let tt=St.length,ot=m+v;for(let N=0;N<q;N++){let st=u?K(L[N],Y[N],ot):L[N];M?(_.copy(A.normals[0]).multiplyScalar(st.x),b.copy(A.binormals[0]).multiplyScalar(st.y),T.copy(E[0]).add(_).add(b),qt(T.x,T.y,T.z)):qt(st.x,st.y,0)}for(let N=1;N<=h;N++)for(let st=0;st<q;st++){let nt=u?K(L[st],Y[st],ot):L[st];M?(_.copy(A.normals[N]).multiplyScalar(nt.x),b.copy(A.binormals[N]).multiplyScalar(nt.y),T.copy(E[N]).add(_).add(b),qt(T.x,T.y,T.z)):qt(nt.x,nt.y,f/h*N)}for(let N=p-1;N>=0;N--){let st=N/p,nt=d*Math.cos(st*Math.PI/2),ft=m*Math.sin(st*Math.PI/2)+v;for(let ut=0,Xt=X.length;ut<Xt;ut++){let Ht=K(X[ut],H[ut],ft);qt(Ht.x,Ht.y,f+nt)}for(let ut=0,Xt=I.length;ut<Xt;ut++){let Ht=I[ut];J=V[ut];for(let le=0,Zt=Ht.length;le<Zt;le++){let fe=K(Ht[le],J[le],ft);M?qt(fe.x,fe.y+E[h-1].y,E[h-1].x+nt):qt(fe.x,fe.y,f+nt)}}}wt(),Ot();function wt(){let N=s.length/3;if(u){let st=0,nt=q*st;for(let ft=0;ft<tt;ft++){let ut=St[ft];Ce(ut[2]+nt,ut[1]+nt,ut[0]+nt)}st=h+p*2,nt=q*st;for(let ft=0;ft<tt;ft++){let ut=St[ft];Ce(ut[0]+nt,ut[1]+nt,ut[2]+nt)}}else{for(let st=0;st<tt;st++){let nt=St[st];Ce(nt[2],nt[1],nt[0])}for(let st=0;st<tt;st++){let nt=St[st];Ce(nt[0]+q*h,nt[1]+q*h,nt[2]+q*h)}}n.addGroup(N,s.length/3-N,0)}function Ot(){let N=s.length/3,st=0;Et(X,st),st+=X.length;for(let nt=0,ft=I.length;nt<ft;nt++){let ut=I[nt];Et(ut,st),st+=ut.length}n.addGroup(N,s.length/3-N,1)}function Et(N,st){let nt=N.length;for(;--nt>=0;){let ft=nt,ut=nt-1;ut<0&&(ut=N.length-1);for(let Xt=0,Ht=h+p*2;Xt<Ht;Xt++){let le=q*Xt,Zt=q*(Xt+1),fe=st+ft+le,O=st+ut+le,ke=st+ut+Zt,Mt=st+ft+Zt;Qt(fe,O,ke,Mt)}}}function qt(N,st,nt){l.push(N),l.push(st),l.push(nt)}function Ce(N,st,nt){ue(N),ue(st),ue(nt);let ft=s.length/3,ut=S.generateTopUV(n,s,ft-3,ft-2,ft-1);Se(ut[0]),Se(ut[1]),Se(ut[2])}function Qt(N,st,nt,ft){ue(N),ue(st),ue(ft),ue(st),ue(nt),ue(ft);let ut=s.length/3,Xt=S.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);Se(Xt[0]),Se(Xt[1]),Se(Xt[3]),Se(Xt[1]),Se(Xt[2]),Se(Xt[3])}function ue(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function Se(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return i1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ka[s.type]().fromJSON(s)),new i(n,t.options)}},n1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-f),new bt(u,1-m),new bt(v,1-g)]:[new bt(a,1-l),new bt(h,1-f),new bt(d,1-m),new bt(p,1-g)]}};function i1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yr=class i extends Qe{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new B,u=new bt,d=new B,m=new B,v=new B,p=0,g=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let S=0;S<=e;S++){let E=n+S*h*s,M=Math.sin(E),A=Math.cos(E);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*M,f.y=t[b].y,f.z=t[b].x*A,o.push(f.x,f.y,f.z),u.x=S/e,u.y=b/(t.length-1),a.push(u.x,u.y);let _=l[3*b+0]*M,T=l[3*b+1],F=l[3*b+0]*A;c.push(_,T,F)}}for(let S=0;S<e;S++)for(let E=0;E<t.length-1;E++){let M=E+S*t.length,A=M,b=M+t.length,_=M+t.length+1,T=M+1;r.push(A,b,T),r.push(_,T,b)}this.setIndex(r),this.setAttribute("position",new we(o,3)),this.setAttribute("uv",new we(a,2)),this.setAttribute("normal",new we(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var yn=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let S=g*u-o;for(let E=0;E<c;E++){let M=E*f-r;m.push(M,-S,0),v.push(0,0,1),p.push(E/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let E=S+c*g,M=S+c*(g+1),A=S+1+c*(g+1),b=S+1+c*g;d.push(E,M,b),d.push(M,A,b)}this.setIndex(d),this.setAttribute("position",new we(m,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},So=class i extends Qe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new B,m=new bt;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<s;v++){let p=v*(n+1);for(let g=0;g<n;g++){let S=g+p,E=S,M=S+n+1,A=S+n+2,b=S+1;a.push(E,M,b),a.push(M,A,b)}}this.setIndex(a),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ti=class i extends Qe{constructor(t=new fi([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new we(s,3)),this.setAttribute("normal",new we(r,3)),this.setAttribute("uv",new we(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;Ci.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let S=m[p];Ci.isClockWise(S)===!0&&(m[p]=S.reverse())}let v=Ci.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let S=m[p];d=d.concat(S)}for(let p=0,g=d.length;p<g;p++){let S=d[p];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let p=0,g=v.length;p<g;p++){let S=v[p],E=S[0]+f,M=S[1]+f,A=S[2]+f;n.push(E,M,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return s1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function s1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Rs=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new B,d=new B,m=new B;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let g=0;g<=s;g++){let S=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(S),d.y=(t+e*Math.cos(p))*Math.sin(S),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let g=(s+1)*v+p-1,S=(s+1)*(v-1)+p-1,E=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(g,S,M),l.push(S,E,M)}this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(h,3)),this.setAttribute("uv",new we(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var bo=class i extends Qe{constructor(t=new _o(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new bt,h=new B,f=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new we(f,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function v(){for(let E=0;E<e;E++)p(E);p(r===!1?e:0),S(),g()}function p(E){h=t.getPointAt(E/e,h);let M=o.normals[E],A=o.binormals[E];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,T=Math.sin(_),F=-Math.cos(_);l.x=F*M.x+T*A.x,l.y=F*M.y+T*A.y,l.z=F*M.z+T*A.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){let A=(s+1)*(E-1)+(M-1),b=(s+1)*E+(M-1),_=(s+1)*E+M,T=(s+1)*(E-1)+M;m.push(A,b,T),m.push(b,_,T)}}function S(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)c.x=E/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ka[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(O0(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(O0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function O0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var Ou={clone:Os,merge:Rn},o1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o1,this.fragmentShader=a1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=r1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ja=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ji=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends Ji{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var tl=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case zc:r=t,a=2*e-n;break;case kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:o=t,l=2*n-e;break;case kc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,S=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,E=(-1-d)*p+(1.5+d)*v+.5*m,M=d*p-d*v;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+S*o[c+A]+E*o[l+A]+M*o[f+A];return r}},il=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},sl=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rl=class extends fs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),v=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let v=o[c+m],p=o[l+m],g=d*u+m*2,S=f[g],E=f[g+1],M=t*u+m*2,A=h[M],b=h[M+1],_=c1(n,e,S,A,s);r[m]=Bu(_,v,E,b,p)}return r}};function Bu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function l1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function c1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=l1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ba(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case Oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ba(this.settings)&&(B0(this.settings.inTangents,t),B0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ba(this.settings)&&(z0(this.settings.inTangents,t),z0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ve("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ve("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$f(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[u+m]||v!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function B0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function z0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Ba;var ds=class extends Yn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=no;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="color";var al=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="number";var ll=class extends fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},To=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Yn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=no;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="vector";var Ra={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(k0(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!k0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function k0(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var hl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new hl,Mr=class{constructor(t){this.manager=t!==void 0?t:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=new WeakMap,ul=class extends Mr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ra.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=nr.get(o);f===void 0&&(f=[],nr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=lr("img");function l(){h(),e&&e(this);let f=nr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}nr.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Ra.remove(`image:${t}`);let u=nr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(f)}nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ra.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ao=class extends Mr{constructor(t){super(t)}load(t,e,n,s){let r=new En,o=new ul(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Sr=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Fc=new Ge,G0=new B,V0=new B,wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;G0.setFromMatrixPosition(t.matrixWorld),e.position.copy(G0),V0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(V0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ca=new B,Ta=new Ai,Si=new B,Eo=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Ta,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ta,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ca,Ta,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ta,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new B,H0=new bt,W0=new bt,wn=class extends Eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,H0,W0),e.subVectors(W0,H0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qc=class extends wo{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},Ro=class extends Sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Po=class extends Eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yc=class extends wo{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Jc=class extends Sr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ir=-90,sr=1,Cr=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new wn(ir,sr,t,e);r.layers=this.layers,this.add(r);let o=new wn(ir,sr,t,e);o.layers=this.layers,this.add(o);let a=new wn(ir,sr,t,e);a.layers=this.layers,this.add(a);let l=new wn(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new wn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fl=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ph="\\[\\]\\.:\\/",h1=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",u1="[^"+Ph.replace("\\.","")+"]",f1=/((?:WC+[\/:])*)/.source.replace("WC",Lh),d1=/(WCOD+)?/.source.replace("WCOD",u1),p1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),m1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),g1=new RegExp("^"+f1+d1+p1+m1+"$"),_1=["material","materials","bones","map"],Aa=["__proto__","constructor","prototype"],Zc=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(t){let e=g1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(Aa.includes(n)||Aa.includes(e.objectIndex)||Aa.includes(s)||Aa.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Zc;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lm=new Float32Array(1);var X0=new Ge,$c=class{constructor(t,e,n=0,s=1/0){this.ray=new ws(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return X0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(X0),this}intersectObject(t,e=!0,n=[]){return Kc(t,this,n,e),n.sort(q0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,n,e);return n.sort(q0),n}};function q0(i,t){return i.distance-t.distance}function Kc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Kc(r[o],t,e,!0)}}var Qc=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var th=class extends hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ih(i,t,e,n){let s=x1(n);switch(e){case vh:return i*t;case _l:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case gs:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case yh:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case Ml:case bl:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case Al:case El:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Bo:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x1(i){switch(i){case zn:case mh:return{byteLength:1,components:1};case wr:case gh:case mi:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case pi:case pl:case Un:return{byteLength:4,components:1};case _h:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function T1(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let v=u[d],p=u[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let p=u[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var A1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I1=`#ifdef USE_AOMAP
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
#endif`,D1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U1=`#ifdef USE_BATCHING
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
#endif`,N1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z1=`#ifdef USE_IRIDESCENCE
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
#endif`,k1=`#ifdef USE_BUMPMAP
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z1=`#define PI 3.141592653589793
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
} // validated`,$1=`vec3 transformedNormal = objectNormal;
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
#endif`,K1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_p=`#ifdef USE_ANISOTROPY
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,bp=`uniform sampler2D dfgLUT;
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
}`,Cp=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h3=`float getShadowMask() {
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
}`,u3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f3=`#ifdef USE_SKINNING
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
#endif`,d3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p3=`#ifdef USE_SKINNING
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
#endif`,m3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v3=`#ifdef USE_TRANSMISSION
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
#endif`,y3=`#ifdef USE_TRANSMISSION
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
#endif`,M3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A3=`uniform sampler2D t2D;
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
}`,w3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E3=`uniform float backgroundBlurriness;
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
}`,R3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L3=`#include <common>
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
}`,I3=`#if DEPTH_PACKING == 3200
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
}`,D3=`#define DISTANCE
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
}`,U3=`#define DISTANCE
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
}`,N3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O3=`uniform float scale;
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
}`,B3=`uniform vec3 diffuse;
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
}`,z3=`#include <common>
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
}`,k3=`uniform vec3 diffuse;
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
}`,G3=`#define LAMBERT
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
}`,V3=`#define LAMBERT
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
}`,H3=`#define MATCAP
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
}`,W3=`#define MATCAP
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
}`,X3=`#define NORMAL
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
}`,q3=`#define NORMAL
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
}`,Y3=`#define PHONG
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
}`,J3=`#define PHONG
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
}`,Z3=`#define STANDARD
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
}`,$3=`#define STANDARD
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
}`,K3=`#define TOON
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
}`,Q3=`#define TOON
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
}`,j3=`uniform float size;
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,n2=`uniform vec3 color;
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
}`,i2=`uniform float rotation;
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
}`,s2=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:A1,alphahash_pars_fragment:w1,alphamap_fragment:E1,alphamap_pars_fragment:R1,alphatest_fragment:P1,alphatest_pars_fragment:L1,aomap_fragment:I1,aomap_pars_fragment:D1,batching_pars_vertex:U1,batching_vertex:N1,begin_vertex:F1,beginnormal_vertex:O1,bsdfs:B1,iridescence_fragment:z1,bumpmap_pars_fragment:k1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:H1,clipping_planes_vertex:W1,color_fragment:X1,color_pars_fragment:q1,color_pars_vertex:Y1,color_vertex:J1,common:Z1,defaultnormal_vertex:$1,displacementmap_pars_vertex:K1,displacementmap_vertex:Q1,emissivemap_fragment:j1,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:op,envmap_physical_pars_fragment:_p,envmap_vertex:ap,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_pars_fragment:dp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:yp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:bp,lights_fragment_begin:Cp,lights_fragment_maps:Tp,lights_fragment_end:Ap,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Ip,map_pars_fragment:Dp,map_particle_fragment:Up,map_particle_pars_fragment:Np,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:Bp,morphcolor_vertex:zp,morphnormal_vertex:kp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Vp,normal_fragment_begin:Hp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:$p,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:Qp,opaque_fragment:jp,packing:t3,premultiplied_alpha_fragment:e3,project_vertex:n3,dithering_fragment:i3,dithering_pars_fragment:s3,roughnessmap_fragment:r3,roughnessmap_pars_fragment:o3,shadowmap_pars_fragment:a3,shadowmap_pars_vertex:l3,shadowmap_vertex:c3,shadowmask_pars_fragment:h3,skinbase_vertex:u3,skinning_pars_vertex:f3,skinning_vertex:d3,skinnormal_vertex:p3,specularmap_fragment:m3,specularmap_pars_fragment:g3,tonemapping_fragment:_3,tonemapping_pars_fragment:x3,transmission_fragment:v3,transmission_pars_fragment:y3,uv_pars_fragment:M3,uv_pars_vertex:S3,uv_vertex:b3,worldpos_vertex:C3,background_vert:T3,background_frag:A3,backgroundCube_vert:w3,backgroundCube_frag:E3,cube_vert:R3,cube_frag:P3,depth_vert:L3,depth_frag:I3,distance_vert:D3,distance_frag:U3,equirect_vert:N3,equirect_frag:F3,linedashed_vert:O3,linedashed_frag:B3,meshbasic_vert:z3,meshbasic_frag:k3,meshlambert_vert:G3,meshlambert_frag:V3,meshmatcap_vert:H3,meshmatcap_frag:W3,meshnormal_vert:X3,meshnormal_frag:q3,meshphong_vert:Y3,meshphong_frag:J3,meshphysical_vert:Z3,meshphysical_frag:$3,meshtoon_vert:K3,meshtoon_frag:Q3,points_vert:j3,points_frag:t2,shadow_vert:e2,shadow_frag:n2,sprite_vert:i2,sprite_frag:s2},Ho=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Zi});r.uniforms.tEquirect.value=e;let o=new gn(s,r),a=e.minFilter;return e.minFilter===Ds&&(e.minFilter=In),new Cr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new gn(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$i||t.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ku(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ec(i,t,e){return new Ho(i,{minFilter:Ds,generateMipmaps:t,type:mi,colorSpace:io,depthBuffer:e})}function Pr(i,t,e){return new Dn({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:Mn,blending:Zi,depthTest:!1,depthWrite:!1})}function ku(i){return Pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(i){return Pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r2=256,Vu=256,o2=512,Nh=class{constructor(t){this._cubeMapGenerator=new tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ko(6/r),16),r2),a=Math.min(2*o,Vu),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ec(o,!1,!1),n.texture.minFilter=In);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=a2());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$i||t.mapping===ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ko(s),Vu),o2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function a2(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Ui={basic:{uniforms:Rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Rn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Rn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Rn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new pe(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Rn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Rn([Wt.points,Wt.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Rn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Rn([Wt.common,Wt.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Rn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Rn([Wt.sprite,Wt.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:Rn([Wt.common,Wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:Rn([Wt.lights,Wt.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Ui.physical={uniforms:Rn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Ql={r:0,b:0,g:0},l2=new Ge,cf=new be;cf.set(-1,0,0,0,1,0,0,0,1);function c2(i,t,e,n,s,r){let o=new pe(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function v(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let _=b.mapping;(_===$i||_===ms||_===Io||_===Do)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=t.get(b)}return b}function p(A){let b=A.background,_=d.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(A,_));let T=A.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==T){let F=b.image;if(!(F&&(b.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;m===null&&(m=new Nh(i)),_.renderTarget=m.fromTexture(b,T,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(A){let b=!1,_=v(A);_===null?E(o,a):_&&_.isColor&&(E(_,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,b){let _=v(b);_&&_.isCubeTexture?(c===void 0&&(c=new gn(new $e(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Os(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,F,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l2.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cf),c.material.toneMapped=Oe.getTransfer(_.colorSpace)!==Ve,(h!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new gn(new yn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Os(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(_.colorSpace)!==Ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,b){A.getRGB(Ql,Rh(i)),e.buffers.color.setClear(Ql.r,Ql.g,Ql.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,E(o,a)},render:g,addToRenderList:S,dispose:M}}function h2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(I,z,D,k,X){let K=!1,q=f(I,k,D,z);r!==q&&(r=q,c(r.object)),K=d(I,k,D,X),K&&m(I,k,D,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(I,z,D,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,z,D,k){let X=k.wireframe===!0,K=n[z.id];K===void 0&&(K={},n[z.id]=K);let q=I.isInstancedMesh===!0?I.id:0,w=K[q];w===void 0&&(w={},K[q]=w);let H=w[D.id];H===void 0&&(H={},w[D.id]=H);let V=H[X];return V===void 0&&(V=u(l()),H[X]=V),V}function u(I){let z=[],D=[],k=[];for(let X=0;X<e;X++)z[X]=0,D[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:k,object:I,attributes:{},index:null}}function d(I,z,D,k){let X=r.attributes,K=z.attributes,q=0,w=D.getAttributes();for(let H in w)if(w[H].location>=0){let J=X[H],Y=K[H];if(Y===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),J===void 0||J.attribute!==Y||Y&&J.data!==Y.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function m(I,z,D,k){let X={},K=z.attributes,q=0,w=D.getAttributes();for(let H in w)if(w[H].location>=0){let J=K[H];J===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let Y={};Y.attribute=J,J&&J.data&&(Y.data=J.data),X[H]=Y,q++}r.attributes=X,r.attributesNum=q,r.index=k}function v(){let I=r.newAttributes;for(let z=0,D=I.length;z<D;z++)I[z]=0}function p(I){g(I,0)}function g(I,z){let D=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;D[I]=1,k[I]===0&&(i.enableVertexAttribArray(I),k[I]=1),X[I]!==z&&(i.vertexAttribDivisor(I,z),X[I]=z)}function S(){let I=r.newAttributes,z=r.enabledAttributes;for(let D=0,k=z.length;D<k;D++)z[D]!==I[D]&&(i.disableVertexAttribArray(D),z[D]=0)}function E(I,z,D,k,X,K,q){q===!0?i.vertexAttribIPointer(I,z,D,X,K):i.vertexAttribPointer(I,z,D,k,X,K)}function M(I,z,D,k){v();let X=k.attributes,K=D.getAttributes(),q=z.defaultAttributeValues;for(let w in K){let H=K[w];if(H.location>=0){let V=X[w];if(V===void 0&&(w==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),w==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let J=V.normalized,Y=V.itemSize,St=t.get(V);if(St===void 0)continue;let tt=St.buffer,ot=St.type,wt=St.bytesPerElement,Ot=ot===i.INT||ot===i.UNSIGNED_INT||V.gpuType===pl;if(V.isInterleavedBufferAttribute){let Et=V.data,qt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ce=V.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Qt=0;Qt<H.locationSize;Qt++)g(H.location+Qt,Et.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Qt=0;Qt<H.locationSize;Qt++)p(H.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Qt=0;Qt<H.locationSize;Qt++)E(H.location+Qt,Y/H.locationSize,ot,J,qt*wt,(Ce+Y/H.locationSize*Qt)*wt,Ot)}else{if(V.isInstancedBufferAttribute){for(let Et=0;Et<H.locationSize;Et++)g(H.location+Et,V.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Et=0;Et<H.locationSize;Et++)p(H.location+Et);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Et=0;Et<H.locationSize;Et++)E(H.location+Et,Y/H.locationSize,ot,J,Y*wt,Y/H.locationSize*Et*wt,Ot)}}else if(q!==void 0){let J=q[w];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(H.location,J);break;case 3:i.vertexAttrib3fv(H.location,J);break;case 4:i.vertexAttrib4fv(H.location,J);break;default:i.vertexAttrib1fv(H.location,J)}}}}S()}function A(){F();for(let I in n){let z=n[I];for(let D in z){let k=z[D];for(let X in k){let K=k[X];for(let q in K)h(K[q].object),delete K[q];delete k[X]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let z=n[I.id];for(let D in z){let k=z[D];for(let X in k){let K=k[X];for(let q in K)h(K[q].object),delete K[q];delete k[X]}}delete n[I.id]}function _(I){for(let z in n){let D=n[z];for(let k in D){let X=D[k];if(X[I.id]===void 0)continue;let K=X[I.id];for(let q in K)h(K[q].object),delete K[q];delete X[I.id]}}}function T(I){for(let z in n){let D=n[z],k=I.isInstancedMesh===!0?I.id:0,X=D[k];if(X!==void 0){for(let K in X){let q=X[K];for(let w in q)h(q[w].object),delete q[w];delete X[K]}delete D[k],Object.keys(D).length===0&&delete n[z]}}}function F(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function u2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function f2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==gi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==zn&&_!==Un&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:b}}function d2(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ci,a=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,E=S*4,M=g.clippingState||null;l.value=M,M=h(m,u,E,d);for(let A=0;A!==E;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,M=d;E!==v;++E,M+=4)o.copy(f[E]).applyMatrix4(S,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Hu=256,p2=3,m2=20,hf=256,uf=16,g2=3,_2=new B,x2=new pe,Rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=_2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(x2));let p=new Cr(n,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hu,ko(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===ms?this._setSize(t.image.length===0?Hu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ec(t,!1,!1),n=Math.log2(t)-p2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v2(),this._integrationMaterial=y2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/uf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-g2)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function v2(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function y2(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function M2(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m2}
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
	`)}function S2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Io||d===Do)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Ho(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Io||d===Do,v=d===$i||d===ms;if(m||v){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Rr(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return m&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Rr(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Io?u.mapping=$i:d===Do&&(u.mapping=ms),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function b2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function C2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function f(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let S=v!==null?v.count:p.count-1,E=p.count>=65535?gr:mr,M=new E(Math.ceil(S/3)*6,1),A=M.array;if(v!==null){let _=v.array;g=v.version;for(let T=0,F=0;T<S;T+=3){let L=_[T+0],I=_[T+1],z=_[T+2];A[F++]=L,A[F++]=I,A[F++]=I,A[F++]=z,A[F++]=z,A[F++]=L}}else{g=p.version;for(let _=0,T=0;_<S;_+=3){let F=_+0,L=_+1,I=_+2;A[T++]=F,A[T++]=L,A[T++]=L,A[T++]=I,A[T++]=I,A[T++]=F}}M.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function T2(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=u[p];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function A2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w2(i,t,e){let n=new WeakMap,s=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let F=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],E=0;d===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let M=a.attributes.position.count*E,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*A*4*f),_=new ro(b,M,A,f);_.type=Un,_.needsUpdate=!0;let T=E*4;for(let L=0;L<f;L++){let I=p[L],z=g[L],D=S[L],k=M*A*4*L;for(let X=0;X<I.count;X++){let K=X*T;d===!0&&(s.fromBufferAttribute(I,X),b[k+K+0]=s.x,b[k+K+1]=s.y,b[k+K+2]=s.z,b[k+K+3]=0),m===!0&&(s.fromBufferAttribute(z,X),b[k+K+4]=s.x,b[k+K+5]=s.y,b[k+K+6]=s.z,b[k+K+7]=0),v===!0&&(s.fromBufferAttribute(D,X),b[k+K+8]=s.x,b[k+K+9]=s.y,b[k+K+10]=s.z,b[k+K+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new bt(M,A)},n.set(a,u),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function E2(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var R2={[ah]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[Lo]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function P2(i,t,e,n,s,r){let o=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Qe;h.setAttribute("position",new we([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new we([0,2,0,0,2,0],2));let f=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new gn(h,f),d=new Po(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,S=null,E=[],M=!1,A=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let T=0;T<E.length;T++){let F=E[T];F.setSize&&F.setSize(b,_)}},this.setEffects=function(b){E=b,M=E.length>0&&E[0].isRenderPass===!0;let _=o.width,T=o.height;E.length>0&&a===null&&(a=new Xn(_,T,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(_,T,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&E.some(L=>L.needsDepthTexture===!0);F!==(o.depthTexture!==null)&&(F===!0&&c===null&&(c=new qi(_,T),r===!0&&(c.format=Ii,c.type=Us)),o.dispose(),o.depthTexture=F?c:null,o.resolveDepthBuffer=F,o.storeMultisampledDepthBuffer=F);for(let L=0;L<E.length;L++){let I=E[L];I.setSize&&I.setSize(_,T),F&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,_){if(p||b.toneMapping===Li&&E.length===0)return!1;if(S=_,_!==null){let T=_.width,F=_.height;(o.width!==T||o.height!==F)&&this.setSize(T,F)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Li,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,p=!0;let _=performance.now(),T=(_-A)/1e3;A=_;let F=o,L=a;for(let I=0;I<E.length;I++){let z=E[I];z.enabled!==!1&&(z.render(b,L,F,T),z.needsSwap!==!1&&(F=L,L=L===a?l:a))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,f.defines={},Oe.getTransfer(m)===Ve&&(f.defines.SRGB_TRANSFER="");let I=R2[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=F.texture,b.setRenderTarget(S),b.render(u,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ff=new En,df=new qi(1,1),pf=new uo(1),mf=new ro,gf=new Ga,_f=new co,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),Ju=new Float32Array(4);function Lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function D2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function U2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function N2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),xn(e,n)}}function F2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),xn(e,n)}}function O2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(_n(e,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),xn(e,n)}}function B2(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function z2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function k2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function G2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function V2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function H2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function W2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function X2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function sc(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function q2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(df):r=ff,e.setTexture2D(t||r,s)}function Y2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gf,s)}function J2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(pf):r=_f,e.setTextureCube(t||r,s)}function Z2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mf,s)}function $2(i){switch(i){case 5126:return L2;case 35664:return I2;case 35665:return D2;case 35666:return U2;case 35674:return N2;case 35675:return F2;case 35676:return O2;case 5124:case 35670:return B2;case 35667:case 35671:return z2;case 35668:case 35672:return k2;case 35669:case 35673:return G2;case 5125:return V2;case 36294:return H2;case 36295:return W2;case 36296:return X2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return Z2}}function K2(i,t){i.uniform1fv(this.addr,t)}function Q2(i,t){let e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function j2(i,t){let e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function t4(i,t){let e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function e4(i,t){let e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n4(i,t){let e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i4(i,t){let e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s4(i,t){i.uniform1iv(this.addr,t)}function r4(i,t){i.uniform2iv(this.addr,t)}function o4(i,t){i.uniform3iv(this.addr,t)}function a4(i,t){i.uniform4iv(this.addr,t)}function l4(i,t){i.uniform1uiv(this.addr,t)}function c4(i,t){i.uniform2uiv(this.addr,t)}function h4(i,t){i.uniform3uiv(this.addr,t)}function u4(i,t){i.uniform4uiv(this.addr,t)}function f4(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=sc(df):o=ff;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function d4(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gf,r[o])}function p4(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=sc(pf):o=_f;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function m4(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mf,r[o])}function g4(i){switch(i){case 5126:return K2;case 35664:return Q2;case 35665:return j2;case 35666:return t4;case 35674:return e4;case 35675:return n4;case 35676:return i4;case 5124:case 35670:return s4;case 35667:case 35671:return r4;case 35668:case 35672:return o4;case 35669:case 35673:return a4;case 5125:return l4;case 36294:return c4;case 36295:return h4;case 36296:return u4;case 35678:case 36198:case 36298:case 36306:case 35682:return f4;case 35679:case 36299:case 36307:return d4;case 35680:case 36300:case 36308:case 36293:return p4;case 36289:case 36303:case 36311:case 36292:return m4}}var Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$2(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g4(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Zu(i,t){i.seq.push(t),i.map[t.id]=t}function _4(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zu(e,c===void 0?new Fh(a,i,t):new Oh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Bh(a),Zu(e,f)),e=f}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);_4(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $u(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x4=37297,v4=0;function y4(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ku=new be;function M4(i){Oe._getMatrix(Ku,Oe.workingColorSpace,i);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case so:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+y4(i.getShaderSource(t),a)}else return r}function S4(i,t){let e=M4(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b4={[ah]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[Lo]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function C4(i,t){let e=b4[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jl=new B;function T4(){Oe.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function w4(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E4(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vo(i){return i!==""}function ju(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R4=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(R4,P4)}function P4(i,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var L4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(L4,I4)}function I4(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var D4={[Ps]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function U4(i){return D4[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N4={[ms]:"ENVMAP_MODE_REFRACTION"};function F4(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N4[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O4={[oh]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[mu]:"ENVMAP_BLENDING_ADD"};function B4(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O4[i.combine]||"ENVMAP_BLENDING_NONE"}function z4(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=U4(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=F4(e),f=B4(e),u=A4(e),d=w4(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vo).join(`
`),p.length>0&&(p+=`
`)):(v=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),p=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Le.tonemapping_pars_fragment:"",e.toneMapping!==Li?C4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,S4("linearToOutputTexel",e.outputColorSpace),T4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vo).join(`
`)),o=zh(o),o=ju(o,e),o=tf(o,e),a=zh(a),a=ju(a,e),a=tf(a,e),o=ef(o),a=ef(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+v+o,E=g+p+a,M=$u(s,s.VERTEX_SHADER,S),A=$u(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(L){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(A)||"",k=I.trim(),X=z.trim(),K=D.trim(),q=!0,w=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,A);else{let H=Qu(s,M,"vertex"),V=Qu(s,A,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+H+`
`+V)}else k!==""?de("WebGLProgram: Program Info Log:",k):(X===""||K==="")&&(w=!1);w&&(L.diagnostics={runnable:q,programLog:k,vertexShader:{log:X,prefix:v},fragmentShader:{log:K,prefix:p}})}s.deleteShader(M),s.deleteShader(A),_=new Er(s,m),T=E4(s,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,x4)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var k4=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=k4++,this.code=t,this.usedTimes=0}};function G4(i){return i===gs||i===Bo||i===zo}function V4(i,t,e,n,s,r){let o=new fr,a=new kh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,T,F,L,I,z){let D=L.fog,k=I.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=t.get(_.envMap||X,K),w=u[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&de("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let V=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,J=V!==void 0?V.length:0,Y=0;k.morphAttributes.position!==void 0&&(Y=1),k.morphAttributes.normal!==void 0&&(Y=2),k.morphAttributes.color!==void 0&&(Y=3);let St,tt,ot,wt;if(w){let Nt=Ui[w];St=Nt.vertexShader,tt=Nt.fragmentShader}else{St=_.vertexShader,tt=_.fragmentShader;let Nt=a.getVertexShaderStage(_),kt=a.getFragmentShaderStage(_);a.update(_,Nt,kt),ot=Nt.id,wt=kt.id}let Ot=i.getRenderTarget(),Et=i.state.buffers.depth.getReversed(),qt=I.isInstancedMesh===!0,Ce=I.isBatchedMesh===!0,Qt=!!_.map,ue=!!_.matcap,Se=!!q,N=Se&&q.isPMREMTexture===!0,st=!!_.aoMap,nt=!!_.lightMap,ft=!!_.bumpMap&&_.wireframe===!1,ut=!!_.normalMap,Xt=!!_.displacementMap,Ht=!!_.emissiveMap,le=!!_.metalnessMap,Zt=!!_.roughnessMap,fe=_.anisotropy>0,O=_.clearcoat>0,ke=_.diffuseRoughness>0,Mt=_.dispersion>0,ce=_.retroreflectivity>0,dt=_.iridescence>0,Te=_.sheen>0,Kt=_.transmission>0,oe=fe&&!!_.anisotropyMap,P=O&&!!_.clearcoatMap,y=O&&!!_.clearcoatNormalMap,$=O&&!!_.clearcoatRoughnessMap,xt=ke&&!!_.diffuseRoughnessMap,at=dt&&!!_.iridescenceMap,Pt=dt&&!!_.iridescenceThicknessMap,Tt=Te&&!!_.sheenColorMap,ht=Te&&!!_.sheenRoughnessMap,ct=!!_.specularMap,Rt=!!_.specularColorMap,Yt=!!_.specularIntensityMap,U=Kt&&!!_.transmissionMap,rt=Kt&&!!_.thicknessMap,vt=!!_.gradientMap,Ct=!!_.alphaMap,Lt=_.alphaTest>0,Ut=!!_.alphaHash,ne=!!_.extensions,pt=Li;_.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(pt=i.toneMapping);let ge=N?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ie={shaderID:w,shaderType:_.type,shaderName:_.name,vertexShader:St,fragmentShader:tt,defines:_.defines,customVertexShaderID:ot,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:Ce,batchingColor:Ce&&I._colorsTexture!==null,instancing:qt,instancingColor:qt&&I.instanceColor!==null,instancingMorph:qt&&I.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Qt,matcap:ue,envMap:Se,envMapMode:Se&&q.mapping,envMapPMREM:N,envMapMaxLod:N?ge.length-1:null,envMapSize:N?ge[0].width:null,aoMap:st,lightMap:nt,bumpMap:ft,normalMap:ut,displacementMap:Xt,emissiveMap:Ht,normalMapObjectSpace:ut&&_.normalMapType===xu,normalMapTangentSpace:ut&&_.normalMapType===Kl,packedNormalMap:ut&&_.normalMapType===Kl&&G4(_.normalMap.format),metalnessMap:le,roughnessMap:Zt,anisotropy:fe,anisotropyMap:oe,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:$,diffuseRoughness:ke,diffuseRoughnessMap:xt,dispersion:Mt,retroreflection:ce,iridescence:dt,iridescenceMap:at,iridescenceThicknessMap:Pt,sheen:Te,sheenColorMap:Tt,sheenRoughnessMap:ht,specularMap:ct,specularColorMap:Rt,specularIntensityMap:Yt,transmission:Kt,transmissionMap:U,thicknessMap:rt,gradientMap:vt,opaque:_.transparent===!1&&_.blending===Ar&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Lt,alphaHash:Ut,combine:_.combine,mapUv:Qt&&d(_.map.channel),aoMapUv:st&&d(_.aoMap.channel),lightMapUv:nt&&d(_.lightMap.channel),bumpMapUv:ft&&d(_.bumpMap.channel),normalMapUv:ut&&d(_.normalMap.channel),displacementMapUv:Xt&&d(_.displacementMap.channel),emissiveMapUv:Ht&&d(_.emissiveMap.channel),metalnessMapUv:le&&d(_.metalnessMap.channel),roughnessMapUv:Zt&&d(_.roughnessMap.channel),anisotropyMapUv:oe&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(_.sheenRoughnessMap.channel),specularMapUv:ct&&d(_.specularMap.channel),specularColorMapUv:Rt&&d(_.specularColorMap.channel),specularIntensityMapUv:Yt&&d(_.specularIntensityMap.channel),transmissionMapUv:U&&d(_.transmissionMap.channel),thicknessMapUv:rt&&d(_.thicknessMap.channel),alphaMapUv:Ct&&d(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ut||fe),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Qt||Ct),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&ut===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Et,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Y,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Qt&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===Ve,decodeVideoTextureEmissive:Ht&&_.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(_.emissiveMap.colorSpace)===Ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Cn,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ne&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&_.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function v(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)T.push(F),T.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(p(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let T=u[_.type],F;if(T){let L=Ui[T];F=Ou.clone(L.uniforms)}else F=_.uniforms;return F}function E(_,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new z4(i,T,_,s),c.push(F),h.set(T,F)),F}function M(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:S,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:b}}function H4(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function W4(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,v,p,g){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},i[t]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=m,S.materialVariant=o(u),S.groupOrder=v,S.renderOrder=u.renderOrder,S.z=p,S.group=g),t++,S}function l(u,d,m,v,p,g,S){S.reversedDepth===!0&&(p=-p);let E=a(u,d,m,v,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(u,d,m,v,p,g){let S=a(u,d,m,v,p,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,d){e.length>1&&e.sort(u||W4),n.length>1&&n.sort(d||sf),s.length>1&&s.sort(d||sf)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function X4(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rf,i.set(n,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function q4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new pe};break;case"SpotLight":e={position:new B,direction:new B,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Y4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var J4=0;function Z4(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $4(i){let t=new q4,e=Y4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ge,o=new Ge;function a(c){let h=0,f=0,u=0,d=0,m=0,v=0,p=0,g=0,S=0,E=0,M=0,A=0,b=0,_=0,T=0,F=0;c.sort(Z4);for(let I=0,z=c.length;I<z;I++){let D=c[I],k=D.color,X=D.intensity,K=D.distance,q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gs?q=D.shadow.map.texture:q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*X,f+=k.g*X,u+=k.b*X;else if(D.isSunLight){let w=t.get(D);if(w.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,V=e.get(D);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[m]=V,n.sunShadowMap[m]=q;let J=H.getViewportCount();for(let Y=0;Y<J;Y++)n.sunShadowMatrix[v+Y]=H.getMatrix(Y),n.sunShadowCascade[v+Y]=H._cascadeData[Y];v+=J,m++}n.sun[d]=w,d++}else if(D.isDirectionalLight){let w=t.get(D);if(w.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,V=e.get(D);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=w,p++}else if(D.isSpotLight){let w=t.get(D);w.position.setFromMatrixPosition(D.matrixWorld),w.color.copy(k).multiplyScalar(X),w.distance=K,w.coneCos=Math.cos(D.angle),w.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),w.decay=D.decay,n.spot[S]=w;let H=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,H.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[S]=H.matrix,D.castShadow){let V=e.get(D);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,n.spotShadow[S]=V,n.spotShadowMap[S]=q,_++}S++}else if(D.isRectAreaLight){let w=t.get(D);w.color.copy(k).multiplyScalar(X),w.halfWidth.set(D.width*.5,0,0),w.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=w,E++}else if(D.isPointLight){let w=t.get(D);if(w.color.copy(D.color).multiplyScalar(D.intensity),w.distance=D.distance,w.decay=D.decay,D.castShadow){let H=D.shadow,V=e.get(D);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,V.shadowCameraNear=H.camera.near,V.shadowCameraFar=H.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=w,g++}else if(D.isHemisphereLight){let w=t.get(D);w.skyColor.copy(D.color).multiplyScalar(X),w.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[M]=w,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let L=n.hash;(L.sunLength!==d||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==S||L.rectAreaLength!==E||L.hemiLength!==M||L.numSunShadows!==m||L.numDirectionalShadows!==A||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=E,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,L.sunLength=d,L.directionalLength=p,L.pointLength=g,L.spotLength=S,L.rectAreaLength=E,L.hemiLength=M,L.numSunShadows=m,L.numDirectionalShadows=A,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=T,n.version=J4++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let M=c[S];if(M.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),f++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function of(i){let t=new $4(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function K4(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new of(i),t.set(s,[a])):r>=o.length?(a=new of(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Q4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j4=`uniform sampler2D shadow_pass;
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
}`,tm=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],em=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],af=new Ge,Go=new B,Uh=new B;function nm(i,t,e){let n=new cs,s=new bt,r=new bt,o=new Ze,a=new tl,l=new el,c={},h=e.maxTextureSize,f={[di]:Mn,[Mn]:di,[Cn]:Cn},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Q4,fragmentShader:j4}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Qe;m.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gn(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let g=this.type;this.render=function(b,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Z0&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let F=i.getRenderTarget(),L=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Zi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=g!==this.type;D&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(X=>X.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,X=b.length;k<X;k++){let K=b[k],q=K.shadow;if(q===void 0){de("WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let w=q.getFrameExtents();s.multiply(w),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/w.x),s.x=r.x*w.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/w.y),s.y=r.y*w.y,q.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=H,q.map===null||D===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Tr){if(K.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Xn(s.x,s.y,{format:gs,type:mi,minFilter:In,magFilter:In,generateMipmaps:!1}),q.map.texture.name=K.name+".shadowMap",q.map.depthTexture=new qi(s.x,s.y,Un),q.map.depthTexture.name=K.name+".shadowMapDepth",q.map.depthTexture.format=Ti,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=rn,q.map.depthTexture.magFilter=rn}else K.isPointLight?(q.map=new Ho(s.x),q.map.depthTexture=new uo(s.x,pi)):(q.map=new Xn(s.x,s.y),q.map.depthTexture=new qi(s.x,s.y,pi)),q.map.depthTexture.name=K.name+".shadowMap",q.map.depthTexture.format=Ti,this.type===Ps?(q.map.depthTexture.compareFunction=H?Sh:Mh,q.map.depthTexture.minFilter=In,q.map.depthTexture.magFilter=In):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=rn,q.map.depthTexture.magFilter=rn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let V=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();K.isPointLight!==!0&&q.updateMatrices(K,T);let J=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:T.layers;for(let Y=0;Y<V;Y++){let St=q.getCamera(Y);if(K.isPointLight){let tt=q.camera,ot=q.matrix,wt=K.distance||tt.far;wt!==tt.far&&(tt.far=wt,tt.updateProjectionMatrix()),Go.setFromMatrixPosition(K.matrixWorld),tt.position.copy(Go),Uh.copy(tt.position),Uh.add(tm[Y]),tt.up.copy(em[Y]),tt.lookAt(Uh),tt.updateMatrixWorld(),ot.makeTranslation(-Go.x,-Go.y,-Go.z),af.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(af,tt.coordinateSystem,tt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(q.map),i.clear());let tt=q.getViewport(Y);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),z.viewport(o)}n=q.getFrustum(Y),M(_,T,St,K,J,this.type)}q.isPointLightShadow!==!0&&this.type===Tr&&S(q,T),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(F,L,I)};function S(b,_){let T=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xn(s.x,s.y,{format:gs,type:mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,T,u,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,T,d,v,null)}function E(b,_,T,F){let L=null,I=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)L=I;else if(L=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=L.uuid,D=_.uuid,k=c[z];k===void 0&&(k={},c[z]=k);let X=k[D];X===void 0&&(X=L.clone(),k[D]=X,_.addEventListener("dispose",A)),L=X}if(L.visible=_.visible,L.wireframe=_.wireframe,F===Tr?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:f[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let z=i.properties.get(L);z.light=T}return L}function M(b,_,T,F,L,I){if(b.visible===!1)return;if(b.layers.test(L)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let k=t.update(b),X=b.material;if(Array.isArray(X)){let K=k.groups;for(let q=0,w=K.length;q<w;q++){let H=K[q],V=X[H.materialIndex];if(V&&V.visible){let J=E(b,V,F,I);b.onBeforeShadow(i,b,_,T,k,J,H),i.renderBufferDirect(T,null,k,J,b,H),b.onAfterShadow(i,b,_,T,k,J,H)}}}else if(X.visible){let K=E(b,X,F,I);b.onBeforeShadow(i,b,_,T,k,K,null),i.renderBufferDirect(T,null,k,K,b,null),b.onAfterShadow(i,b,_,T,k,K,null)}}let D=b.children;for(let k=0,X=D.length;k<X;k++)M(D[k],_,T,F,L,I)}function A(b){b.target.removeEventListener("dispose",A);for(let T in c){let F=c[T],L=b.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function im(i,t){function e(){let U=!1,rt=new Ze,vt=null,Ct=new Ze(0,0,0,0);return{setMask:function(Lt){vt!==Lt&&!U&&(i.colorMask(Lt,Lt,Lt,Lt),vt=Lt)},setLocked:function(Lt){U=Lt},setClear:function(Lt,Ut,ne,pt,ge){ge===!0&&(Lt*=pt,Ut*=pt,ne*=pt),rt.set(Lt,Ut,ne,pt),Ct.equals(rt)===!1&&(i.clearColor(Lt,Ut,ne,pt),Ct.copy(rt))},reset:function(){U=!1,vt=null,Ct.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,vt=null,Ct=null,Lt=null;return{setReversed:function(Ut){if(rt!==Ut){let ne=t.get("EXT_clip_control");Ut?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),rt=Ut;let pt=Lt;Lt=null,this.setClear(pt)}},getReversed:function(){return rt},setTest:function(Ut){Ut?Et(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(Ut){vt!==Ut&&!U&&(i.depthMask(Ut),vt=Ut)},setFunc:function(Ut){if(rt&&(Ut=Ru[Ut]),Ct!==Ut){switch(Ut){case Pa:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Ut}},setLocked:function(Ut){U=Ut},setClear:function(Ut){Lt!==Ut&&(Lt=Ut,rt&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){U=!1,vt=null,Ct=null,Lt=null,rt=!1}}}function s(){let U=!1,rt=null,vt=null,Ct=null,Lt=null,Ut=null,ne=null,pt=null,ge=null;return{setTest:function(ie){U||(ie?Et(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(ie){rt!==ie&&!U&&(i.stencilMask(ie),rt=ie)},setFunc:function(ie,Nt,kt){(vt!==ie||Ct!==Nt||Lt!==kt)&&(i.stencilFunc(ie,Nt,kt),vt=ie,Ct=Nt,Lt=kt)},setOp:function(ie,Nt,kt){(Ut!==ie||ne!==Nt||pt!==kt)&&(i.stencilOp(ie,Nt,kt),Ut=ie,ne=Nt,pt=kt)},setLocked:function(ie){U=ie},setClear:function(ie){ge!==ie&&(i.clearStencil(ie),ge=ie)},reset:function(){U=!1,rt=null,vt=null,Ct=null,Lt=null,Ut=null,ne=null,pt=null,ge=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],v=null,p=!1,g=null,S=null,E=null,M=null,A=null,b=null,_=null,T=new pe(0,0,0),F=0,L=!1,I=null,z=null,D=null,k=null,X=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,w=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=w>=1):H.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=w>=2);let V=null,J={},Y=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),tt=new Ze().fromArray(Y),ot=new Ze().fromArray(St);function wt(U,rt,vt,Ct){let Lt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(U,Ut),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<vt;ne++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(rt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Ut}let Ot={};Ot[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Et(i.DEPTH_TEST),o.setFunc(or),ut(!1),Xt(eh),Et(i.CULL_FACE),nt(Zi);function Et(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function qt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ce(U,rt){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===rt&&u[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),u[i.DRAW_FRAMEBUFFER]=rt,u[i.READ_FRAMEBUFFER]=rt,!0):u[U]===rt?!1:(i.bindFramebuffer(U,rt),u[U]=rt,!0)}function Qt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function ue(U,rt){let vt=m,Ct=!1;if(U){vt=d.get(rt),vt===void 0&&(vt=[],d.set(rt,vt));let Lt=U.textures;if(vt.length!==Lt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,ne=Lt.length;Ut<ne;Ut++)vt[Ut]=i.COLOR_ATTACHMENT0+Ut;vt.length=Lt.length,Ct=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(vt)}function Se(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let N={[Is]:i.FUNC_ADD,[K0]:i.FUNC_SUBTRACT,[Q0]:i.FUNC_REVERSE_SUBTRACT};N[j0]=i.MIN,N[tu]=i.MAX;let st={[eu]:i.ZERO,[nu]:i.ONE,[iu]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[cu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[ru]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[lu]:i.ONE_MINUS_DST_COLOR,[ou]:i.ONE_MINUS_DST_ALPHA,[hu]:i.CONSTANT_COLOR,[uu]:i.ONE_MINUS_CONSTANT_COLOR,[fu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(U,rt,vt,Ct,Lt,Ut,ne,pt,ge,ie){if(U===Zi){p===!0&&(qt(i.BLEND),p=!1);return}if(p===!1&&(Et(i.BLEND),p=!0),U!==$0){if(U!==g||ie!==L){if((S!==Is||A!==Is)&&(i.blendEquation(i.FUNC_ADD),S=Is,A=Is),ie)switch(U){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",U);break}else switch(U){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",U);break}E=null,M=null,b=null,_=null,T.set(0,0,0),F=0,g=U,L=ie}return}Lt=Lt||rt,Ut=Ut||vt,ne=ne||Ct,(rt!==S||Lt!==A)&&(i.blendEquationSeparate(N[rt],N[Lt]),S=rt,A=Lt),(vt!==E||Ct!==M||Ut!==b||ne!==_)&&(i.blendFuncSeparate(st[vt],st[Ct],st[Ut],st[ne]),E=vt,M=Ct,b=Ut,_=ne),(pt.equals(T)===!1||ge!==F)&&(i.blendColor(pt.r,pt.g,pt.b,ge),T.copy(pt),F=ge),g=U,L=!1}function ft(U,rt){U.side===Cn?qt(i.CULL_FACE):Et(i.CULL_FACE);let vt=U.side===Mn;rt&&(vt=!vt),ut(vt),U.blending===Ar&&U.transparent===!1?nt(Zi):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ct=U.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function Xt(U){U!==Y0?(Et(i.CULL_FACE),U!==z&&(U===eh?i.cullFace(i.BACK):U===J0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),z=U}function Ht(U){U!==D&&(q&&i.lineWidth(U),D=U)}function le(U,rt,vt){U?(Et(i.POLYGON_OFFSET_FILL),(k!==rt||X!==vt)&&(k=rt,X=vt,o.getReversed()&&(rt=-rt,vt=-vt),i.polygonOffset(rt,vt))):qt(i.POLYGON_OFFSET_FILL)}function Zt(U){U?Et(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function fe(U){U===void 0&&(U=i.TEXTURE0+K-1),V!==U&&(i.activeTexture(U),V=U)}function O(U,rt,vt){vt===void 0&&(V===null?vt=i.TEXTURE0+K-1:vt=V);let Ct=J[vt];Ct===void 0&&(Ct={type:void 0,texture:void 0},J[vt]=Ct),(Ct.type!==U||Ct.texture!==rt)&&(V!==vt&&(i.activeTexture(vt),V=vt),i.bindTexture(U,rt||Ot[U]),Ct.type=U,Ct.texture=rt)}function ke(){let U=J[V];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function dt(){try{i.texSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Te(){try{i.texSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function y(){try{i.texStorage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function $(){try{i.texImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function xt(){try{i.texImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function at(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function Pt(U,rt){f[U]!==rt&&(i.pixelStorei(U,rt),f[U]=rt)}function Tt(U){tt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),tt.copy(U))}function ht(U){ot.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ot.copy(U))}function ct(U,rt){let vt=c.get(rt);vt===void 0&&(vt=new WeakMap,c.set(rt,vt));let Ct=vt.get(U);Ct===void 0&&(Ct=i.getUniformBlockIndex(rt,U.name),i.uniformBlockBinding(rt,Ct,Ct),vt.set(U,Ct))}function Rt(U,rt,vt){let Lt=c.get(rt).get(U);l[Lt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,vt),l[Lt]=vt)}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},V=null,J={},u={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,S=null,E=null,M=null,A=null,b=null,_=null,T=new pe(0,0,0),F=0,L=!1,I=null,z=null,D=null,k=null,X=null,tt.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Et,disable:qt,bindFramebuffer:Ce,getBoundFramebuffer:Qt,drawBuffers:ue,useProgram:Se,setBlending:nt,setMaterial:ft,setFlipSided:ut,setCullFace:Xt,setLineWidth:Ht,setPolygonOffset:le,setScissorTest:Zt,activeTexture:fe,bindTexture:O,unbindTexture:ke,compressedTexImage2D:Mt,compressedTexImage3D:ce,texImage2D:$,texImage3D:xt,pixelStorei:Pt,getParameter:at,updateUBOMapping:ct,uniformBlockBinding:Rt,texStorage2D:P,texStorage3D:y,texSubImage2D:dt,texSubImage3D:Te,compressedTexSubImage2D:Kt,compressedTexSubImage3D:oe,scissor:Tt,viewport:ht,reset:Yt}}function sm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,y){return p?new OffscreenCanvas(P,y):lr("canvas")}function S(P,y,$){let xt=1,at=oe(P);if((at.width>$||at.height>$)&&(xt=$/Math.max(at.width,at.height)),xt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Pt=Math.floor(xt*at.width),Tt=Math.floor(xt*at.height);u===void 0&&(u=g(Pt,Tt));let ht=y?g(Pt,Tt):u;return ht.width=Pt,ht.height=Tt,ht.getContext("2d").drawImage(P,0,0,Pt,Tt),de("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Pt+"x"+Tt+")."),ht}else return"data"in P&&de("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function E(P){return P.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,y,$,xt,at,Pt=!1){if(P!==null){if(i[P]!==void 0)return i[P];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Tt;xt&&(Tt=t.get("EXT_texture_norm16"),Tt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=y;if(y===i.RED&&($===i.FLOAT&&(ht=i.R32F),$===i.HALF_FLOAT&&(ht=i.R16F),$===i.UNSIGNED_BYTE&&(ht=i.R8),$===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.R16_EXT),$===i.SHORT&&Tt&&(ht=Tt.R16_SNORM_EXT)),y===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.R8UI),$===i.UNSIGNED_SHORT&&(ht=i.R16UI),$===i.UNSIGNED_INT&&(ht=i.R32UI),$===i.BYTE&&(ht=i.R8I),$===i.SHORT&&(ht=i.R16I),$===i.INT&&(ht=i.R32I)),y===i.RG&&($===i.FLOAT&&(ht=i.RG32F),$===i.HALF_FLOAT&&(ht=i.RG16F),$===i.UNSIGNED_BYTE&&(ht=i.RG8),$===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.RG16_EXT),$===i.SHORT&&Tt&&(ht=Tt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.RG8UI),$===i.UNSIGNED_SHORT&&(ht=i.RG16UI),$===i.UNSIGNED_INT&&(ht=i.RG32UI),$===i.BYTE&&(ht=i.RG8I),$===i.SHORT&&(ht=i.RG16I),$===i.INT&&(ht=i.RG32I)),y===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),$===i.UNSIGNED_INT&&(ht=i.RGB32UI),$===i.BYTE&&(ht=i.RGB8I),$===i.SHORT&&(ht=i.RGB16I),$===i.INT&&(ht=i.RGB32I)),y===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),$===i.UNSIGNED_INT&&(ht=i.RGBA32UI),$===i.BYTE&&(ht=i.RGBA8I),$===i.SHORT&&(ht=i.RGBA16I),$===i.INT&&(ht=i.RGBA32I)),y===i.RGB&&($===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGB16_EXT),$===i.SHORT&&Tt&&(ht=Tt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),y===i.RGBA){let ct=Pt?so:Oe.getTransfer(at);$===i.FLOAT&&(ht=i.RGBA32F),$===i.HALF_FLOAT&&(ht=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ht=ct===Ve?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGBA16_EXT),$===i.SHORT&&Tt&&(ht=Tt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function _(P,y){let $;return P?y===null||y===pi||y===Us?$=i.DEPTH24_STENCIL8:y===Un?$=i.DEPTH32F_STENCIL8:y===wr&&($=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===pi||y===Us?$=i.DEPTH_COMPONENT24:y===Un?$=i.DEPTH_COMPONENT32F:y===wr&&($=i.DEPTH_COMPONENT16),$}function T(P,y){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==In?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function F(P){let y=new WeakRef(P);n.get(P).__ref=y,m.add(y),v.register(P,y,y)}function L(P){let y=n.get(P).__ref;y!==void 0&&(m.delete(y),v.unregister(y))}function I(P){D(P.target)}function z(P){k(P.target)}function D(P){P.removeEventListener("dispose",I),L(P),K(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function k(P){P.removeEventListener("dispose",z),L(P),w(P)}function X(){for(let P of m){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?k(y):D(y))}m.clear(),f.clear()}function K(P){let y=n.get(P);if(y.__webglInit===void 0)return;let $=P.source,xt=d.get($);if(xt){let at=xt[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&q(P),Object.keys(xt).length===0&&d.delete($)}n.remove(P)}function q(P){let y=n.get(P);i.deleteTexture(y.__webglTexture);let $=P.source,xt=d.get($);delete xt[y.__cacheKey],o.memory.textures--}function w(P){let y=n.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let $=P.depthTexture;if($&&$.renderTarget===P&&D($),P.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(y.__webglFramebuffer[at]))for(let Pt=0;Pt<y.__webglFramebuffer[at].length;Pt++)i.deleteFramebuffer(y.__webglFramebuffer[at][Pt]);else i.deleteFramebuffer(y.__webglFramebuffer[at]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[at])}else{if(Array.isArray(y.__webglFramebuffer))for(let at=0;at<y.__webglFramebuffer.length;at++)i.deleteFramebuffer(y.__webglFramebuffer[at]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let at=0;at<y.__webglColorRenderbuffer.length;at++)y.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[at]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let xt=P.textures;for(let at=0,Pt=xt.length;at<Pt;at++){let Tt=n.get(xt[at]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(xt[at])}n.remove(P)}let H=0;function V(){H=0}function J(){return H}function Y(P){H=P}function St(){let P=H;return P>=s.maxTextures&&de("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,P}function tt(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function ot(P,y){let $=n.get(P);if(P.isVideoTexture&&Te(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){let xt=P.image;if(xt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{nt($,P,y);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+y)}function wt(P,y){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){nt($,P,y);return}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+y)}function Ot(P,y){let $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){nt($,P,y);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+y)}function Et(P,y){let $=n.get(P);if(P.version>0&&$.__version!==P.version){ft($,P,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+y)}let qt={[ls]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},Ce={[rn]:i.NEAREST,[dl]:i.NEAREST_MIPMAP_NEAREST,[ph]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[gu]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},Qt={[yu]:i.NEVER,[bh]:i.ALWAYS,[Mu]:i.LESS,[Mh]:i.LEQUAL,[Su]:i.EQUAL,[Sh]:i.GEQUAL,[bu]:i.GREATER,[Cu]:i.NOTEQUAL};function ue(P,y){let $=y.magFilter,xt=y.minFilter;if(y.type===Un&&y.format!==Ti&&y.format!==Ii&&t.has("OES_texture_float_linear")===!1&&(($!==rn||xt!==rn&&xt!==dl)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=rn,xt=xt!==rn&&xt!==In&&y.mipmaps.length>0?dl:rn),i.texParameteri(P,i.TEXTURE_WRAP_S,qt[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,qt[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,qt[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ce[$]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ce[xt]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Qt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===rn||y.minFilter!==ph&&y.minFilter!==Ds||y.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Se(P,y){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",I),F(y));let xt=y.source,at=d.get(xt);at===void 0&&(at={},d.set(xt,at));let Pt=tt(y);if(Pt!==P.__cacheKey){at[Pt]===void 0&&(at[Pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),at[Pt].usedTimes++;let Tt=at[P.__cacheKey];Tt!==void 0&&(at[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&q(y)),P.__cacheKey=Pt,P.__webglTexture=at[Pt].texture}return $}function N(P,y,$){return Math.floor(Math.floor(P/$)/y)}function st(P,y,$,xt){let Pt=P.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,$,xt,y.data);else{Pt.sort((Yt,U)=>Yt.start-U.start);let Tt=0;for(let Yt=1;Yt<Pt.length;Yt++){let U=Pt[Tt],rt=Pt[Yt],vt=U.start+U.count,Ct=N(rt.start,y.width,4),Lt=N(U.start,y.width,4);rt.start<=vt+1&&Ct===Lt&&N(rt.start+rt.count-1,y.width,4)===Ct?U.count=Math.max(U.count,rt.start+rt.count-U.start):(++Tt,Pt[Tt]=rt)}Pt.length=Tt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Yt=0,U=Pt.length;Yt<U;Yt++){let rt=Pt[Yt],vt=Math.floor(rt.start/4),Ct=Math.ceil(rt.count/4),Lt=vt%y.width,Ut=Math.floor(vt/y.width),ne=Ct,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Ut,ne,pt,$,xt,y.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function nt(P,y,$){let xt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(xt=i.TEXTURE_3D);let at=Se(P,y),Pt=y.source;e.bindTexture(xt,P.__webglTexture,i.TEXTURE0+$);let Tt=n.get(Pt);if(Pt.version!==Tt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let pt=Oe.getPrimaries(Oe.workingColorSpace),ge=y.colorSpace===Ki?null:Oe.getPrimaries(y.colorSpace),ie=y.colorSpace===Ki||pt===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ct=S(y.image,!1,s.maxTextureSize);ct=Kt(y,ct);let Rt=r.convert(y.format,y.colorSpace),Yt=r.convert(y.type),U=b(y.internalFormat,Rt,Yt,y.normalized,y.colorSpace,y.isVideoTexture);ue(xt,y);let rt,vt=y.mipmaps,Ct=y.isVideoTexture!==!0,Lt=Tt.__version===void 0||at===!0,Ut=Pt.dataReady,ne=T(y,ct);if(y.isDepthTexture)U=_(y.format===Ii,y.type),Lt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,U,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,U,ct.width,ct.height,0,Rt,Yt,null));else if(y.isDataTexture)if(vt.length>0){Ct&&Lt&&e.texStorage2D(i.TEXTURE_2D,ne,U,vt[0].width,vt[0].height);for(let pt=0,ge=vt.length;pt<ge;pt++)rt=vt[pt],Ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,rt.width,rt.height,Rt,Yt,rt.data):e.texImage2D(i.TEXTURE_2D,pt,U,rt.width,rt.height,0,Rt,Yt,rt.data);y.generateMipmaps=!1}else Ct?(Lt&&e.texStorage2D(i.TEXTURE_2D,ne,U,ct.width,ct.height),Ut&&st(y,ct,Rt,Yt)):e.texImage2D(i.TEXTURE_2D,0,U,ct.width,ct.height,0,Rt,Yt,ct.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ct&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,U,vt[0].width,vt[0].height,ct.depth);for(let pt=0,ge=vt.length;pt<ge;pt++)if(rt=vt[pt],y.format!==gi)if(Rt!==null)if(Ct){if(Ut)if(y.layerUpdates.size>0){let ie=Ih(rt.width,rt.height,y.format,y.type);for(let Nt of y.layerUpdates){let kt=rt.data.subarray(Nt*ie/rt.data.BYTES_PER_ELEMENT,(Nt+1)*ie/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Nt,rt.width,rt.height,1,Rt,kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,rt.width,rt.height,ct.depth,Rt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,U,rt.width,rt.height,ct.depth,0,rt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,rt.width,rt.height,ct.depth,Rt,Yt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,U,rt.width,rt.height,ct.depth,0,Rt,Yt,rt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ct&&Lt&&e.texStorage2D(i.TEXTURE_2D,ne,U,vt[0].width,vt[0].height);for(let pt=0,ge=vt.length;pt<ge;pt++)rt=vt[pt],y.format!==gi?Rt!==null?Ct?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,rt.width,rt.height,Rt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,U,rt.width,rt.height,0,rt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,rt.width,rt.height,Rt,Yt,rt.data):e.texImage2D(i.TEXTURE_2D,pt,U,rt.width,rt.height,0,Rt,Yt,rt.data)}else if(y.isDataArrayTexture)if(Ct){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,U,ct.width,ct.height,ct.depth),Ut)if(y.layerUpdates.size>0){let pt=Ih(ct.width,ct.height,y.format,y.type);for(let ge of y.layerUpdates){let ie=ct.data.subarray(ge*pt/ct.data.BYTES_PER_ELEMENT,(ge+1)*pt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,ct.width,ct.height,1,Rt,Yt,ie)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Rt,Yt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,ct.width,ct.height,ct.depth,0,Rt,Yt,ct.data);else if(y.isData3DTexture)Ct?(Lt&&e.texStorage3D(i.TEXTURE_3D,ne,U,ct.width,ct.height,ct.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Rt,Yt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,U,ct.width,ct.height,ct.depth,0,Rt,Yt,ct.data);else if(y.isFramebufferTexture){if(Lt)if(Ct)e.texStorage2D(i.TEXTURE_2D,ne,U,ct.width,ct.height);else{let pt=ct.width,ge=ct.height;for(let ie=0;ie<ne;ie++)e.texImage2D(i.TEXTURE_2D,ie,U,pt,ge,0,Rt,Yt,null),pt>>=1,ge>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==pt){pt.appendChild(ct),f.add(y),pt.onpaint=kt=>{let Re=kt.changedElements;for(let qe of f)Re.includes(qe.image)&&(qe.needsUpdate=!0)},pt.requestPaint();return}let ge;try{ge=pt.getElementImageDefaultSize(ct)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;pt.requestPaint();return}let ie=Math.ceil(ge.width),Nt=Math.ceil(ge.height);if(ie===0||Nt===0)return;(Lt||P.__width!==ie||P.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ie,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=ie,P.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:ie,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Ct&&Lt){let pt=oe(vt[0]);e.texStorage2D(i.TEXTURE_2D,ne,U,pt.width,pt.height)}for(let pt=0,ge=vt.length;pt<ge;pt++)rt=vt[pt],Ct?Ut&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Rt,Yt,rt):e.texImage2D(i.TEXTURE_2D,pt,U,Rt,Yt,rt);y.generateMipmaps=!1}else if(Ct){if(Lt){let pt=oe(ct);e.texStorage2D(i.TEXTURE_2D,ne,U,pt.width,pt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Yt,ct)}else e.texImage2D(i.TEXTURE_2D,0,U,Rt,Yt,ct);E(y)&&y.mipmapsAutoUpdate===!0&&M(xt),Tt.__version=Pt.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function ft(P,y,$){if(y.image.length!==6)return;let xt=Se(P,y),at=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);let Pt=n.get(at);if(at.version!==Pt.__version||xt===!0){e.activeTexture(i.TEXTURE0+$);let Tt=Oe.getPrimaries(Oe.workingColorSpace),ht=y.colorSpace===Ki?null:Oe.getPrimaries(y.colorSpace),ct=y.colorSpace===Ki||Tt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Rt=y.isCompressedTexture||y.image[0].isCompressedTexture,Yt=y.image[0]&&y.image[0].isDataTexture,U=[];for(let Nt=0;Nt<6;Nt++)!Rt&&!Yt?U[Nt]=S(y.image[Nt],!0,s.maxCubemapSize):U[Nt]=Yt?y.image[Nt].image:y.image[Nt],U[Nt]=Kt(y,U[Nt]);let rt=U[0],vt=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),Lt=b(y.internalFormat,vt,Ct,y.normalized,y.colorSpace),Ut=y.isVideoTexture!==!0,ne=Pt.__version===void 0||xt===!0,pt=at.dataReady,ge=T(y,rt);ue(i.TEXTURE_CUBE_MAP,y);let ie;if(y.isDepthTexture){if(Lt=_(y.format===Ii,y.type),ne)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,rt.width,rt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Lt,rt.width,rt.height,0,vt,Ct,null)}else if(Rt){Ut&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Lt,rt.width,rt.height);for(let Nt=0;Nt<6;Nt++){ie=U[Nt].mipmaps;for(let kt=0;kt<ie.length;kt++){let Re=ie[kt];y.format!==gi?vt!==null?Ut?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,kt,0,0,Re.width,Re.height,vt,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,kt,Lt,Re.width,Re.height,0,Re.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,kt,0,0,Re.width,Re.height,vt,Ct,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,kt,Lt,Re.width,Re.height,0,vt,Ct,Re.data)}}}else{if(ie=y.mipmaps,Ut&&ne){ie.length>0&&ge++;let Nt=oe(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Lt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Yt){Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,U[Nt].width,U[Nt].height,vt,Ct,U[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Lt,U[Nt].width,U[Nt].height,0,vt,Ct,U[Nt].data);for(let kt=0;kt<ie.length;kt++){let qe=ie[kt].image[Nt].image;Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,kt+1,0,0,qe.width,qe.height,vt,Ct,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,kt+1,Lt,qe.width,qe.height,0,vt,Ct,qe.data)}}else{Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,vt,Ct,U[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Lt,vt,Ct,U[Nt]);for(let kt=0;kt<ie.length;kt++){let Re=ie[kt];Ut?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,kt+1,0,0,vt,Ct,Re.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,kt+1,Lt,vt,Ct,Re.image[Nt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Pt.__version=at.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function ut(P,y,$,xt,at,Pt){let Tt=r.convert($.format,$.colorSpace),ht=r.convert($.type),ct=b($.internalFormat,Tt,ht,$.normalized,$.colorSpace),Rt=n.get(y),Yt=n.get($);if(Yt.__renderTarget=y,!Rt.__hasExternalTextures){let U=Math.max(1,y.width>>Pt),rt=Math.max(1,y.height>>Pt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Pt,ct,U,rt,y.depth,0,Tt,ht,null):e.texImage2D(at,Pt,ct,U,rt,0,Tt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),dt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,at,Yt.__webglTexture,0,ce(y)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,at,Yt.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(P,y,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){let xt=y.depthTexture,at=xt&&xt.isDepthTexture?xt.type:null,Pt=_(y.stencilBuffer,at),Tt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;dt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(y),Pt,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(y),Pt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,P)}else{let xt=y.textures;for(let at=0;at<xt.length;at++){let Pt=xt[at],Tt=r.convert(Pt.format,Pt.colorSpace),ht=r.convert(Pt.type),ct=b(Pt.internalFormat,Tt,ht,Pt.normalized,Pt.colorSpace);dt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(y),ct,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(y),ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ct,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(P,y,$){let xt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(y.depthTexture);at.__renderTarget=y;let Pt=xt?y.depthTexture.image[0]:y.depthTexture.image;(!at.__webglTexture||Pt.width!==y.width||Pt.height!==y.height)&&(Pt.width=y.width,Pt.height=y.height,y.depthTexture.needsUpdate=!0),xt?Et(y.depthTexture,0):ot(y.depthTexture,0);let Tt=at.__webglTexture,ht=ce(y),ct=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Rt=y.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ti)dt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ct,Tt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ct,Tt,0);else if(y.depthTexture.format===Ii)dt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ct,Tt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ct,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(P){let y=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let xt=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),xt){let at=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,xt.removeEventListener("dispose",at)};xt.addEventListener("dispose",at),y.__depthDisposeCallback=at}y.__boundDepthTexture=xt}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if($)for(let xt=0;xt<6;xt++)Ht(y.__webglFramebuffer[xt],P,xt);else P.texture.mipmaps.length>0?Ht(y.__webglFramebuffer[0],P,0):Ht(y.__webglFramebuffer,P,0);else if($){y.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[xt]),y.__webglDepthbuffer[xt]===void 0)y.__webglDepthbuffer[xt]=i.createRenderbuffer(),Xt(y.__webglDepthbuffer[xt],P,!1);else{let at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=y.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Xt(y.__webglDepthbuffer,P,!1);else{let at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(P,y,$){let xt=n.get(P);y!==void 0&&ut(xt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&le(P)}function fe(P){let y=P.texture,$=n.get(P),xt=n.get(y);P.addEventListener("dispose",z),F(P);let at=P.textures,Pt=P.isWebGLCubeRenderTarget===!0,Tt=at.length>1;if(Tt||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=y.version,o.memory.textures++),Pt){$.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps.length>0){$.__webglFramebuffer[ht]=[];for(let ct=0;ct<y.mipmaps.length;ct++)$.__webglFramebuffer[ht][ct]=i.createFramebuffer()}else $.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(y.mipmaps.length>0){$.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)$.__webglFramebuffer[ht]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ht=0,ct=at.length;ht<ct;ht++){let Rt=n.get(at[ht]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&dt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ht=0;ht<at.length;ht++){let ct=at[ht];$.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ht]);let Rt=r.convert(ct.format,ct.colorSpace),Yt=r.convert(ct.type),U=b(ct.internalFormat,Rt,Yt,ct.normalized,ct.colorSpace,P.isXRRenderTarget===!0),rt=ce(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,$.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),ue(i.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps.length>0)for(let ct=0;ct<y.mipmaps.length;ct++)ut($.__webglFramebuffer[ht][ct],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ct);else ut($.__webglFramebuffer[ht],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);E(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ht=0,ct=at.length;ht<ct;ht++){let Rt=at[ht],Yt=n.get(Rt),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Yt.__webglTexture),ue(U,Rt),ut($.__webglFramebuffer,P,Rt,i.COLOR_ATTACHMENT0+ht,U,0),E(Rt)&&M(U)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,xt.__webglTexture),ue(ht,y),y.mipmaps.length>0)for(let ct=0;ct<y.mipmaps.length;ct++)ut($.__webglFramebuffer[ct],P,y,i.COLOR_ATTACHMENT0,ht,ct);else ut($.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,ht,0);E(y)?M(ht):y.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&le(P)}function O(P){let y=P.textures;for(let $=0,xt=y.length;$<xt;$++){let at=y[$];if(E(at)&&at.mipmapsAutoUpdate===!0){let Pt=A(P),Tt=n.get(at).__webglTexture;e.bindTexture(Pt,Tt),M(Pt),e.unbindTexture()}}}let ke=[];function Mt(P){if(P.samples>0){if(dt(P)===!1){let y=P.textures,$=P.width,xt=P.height,at=i.COLOR_BUFFER_BIT,Pt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(P),ht=y.length>1;if(ht)for(let Rt=0;Rt<y.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Rt=0;Rt<y.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Rt]);let Yt=n.get(y[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,$,xt,0,0,$,xt,at,i.NEAREST),l===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ke.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Rt=0;Rt<y.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Rt]);let Yt=n.get(y[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ce(P){return Math.min(s.maxSamples,P.samples)}function dt(P){let y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Te(P){let y=o.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function Kt(P,y){let $=P.colorSpace,xt=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==io&&$!==Ki&&(Oe.getTransfer($)===Ve?(xt!==gi||at!==zn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",$)),y}function oe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=V,this.getTextureUnits=J,this.setTextureUnits=Y,this.setTexture2D=ot,this.setTexture2DArray=wt,this.setTexture3D=Ot,this.setTextureCube=Et,this.rebindTextures=Zt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=dt,this.dispose=X}function rm(i,t){function e(n,s=Ki){let r,o=Oe.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===yh)return i.RGB;if(n===gi)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Uo||n===No||n===Fo||n===Oo)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===bl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===wl||n===El||n===Rl||n===Bo||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Il||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===ql||n===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Zl||n===zo||n===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var om=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,am=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:om,fragmentShader:am,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new Vh,g={},S=e.getContextAttributes(),E=null,M=null,A=[],b=[],_=new bt,T=null,F=null,L=new wn;L.viewport=new Ze;let I=new wn;I.viewport=new Ze;let z=[L,I],D=new fl,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ot=A[tt];return ot===void 0&&(ot=new dr,A[tt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(tt){let ot=A[tt];return ot===void 0&&(ot=new dr,A[tt]=ot),ot.getGripSpace()},this.getHand=function(tt){let ot=A[tt];return ot===void 0&&(ot=new dr,A[tt]=ot),ot.getHandSpace()};function K(tt){let ot=b.indexOf(tt.inputSource);if(ot===-1)return;let wt=A[ot];wt!==void 0&&(wt.update(tt.inputSource,tt.frame,c||o),wt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",w);for(let tt=0;tt<A.length;tt++){let ot=b[tt];ot!==null&&(b[tt]=null,A[tt].disconnect(ot))}k=null,X=null,p.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(E),d=null,u=null,f=null,s=null,M=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),F!==null){let tt=F.camera;tt.fov=F.fov,tt.zoom=F.zoom,tt.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",q),s.addEventListener("inputsourceschange",w),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ot=null,Et=null;S.depth&&(Et=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=S.stencil?Ii:Ti,Ot=S.stencil?Us:pi);let qt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Xn(u.textureWidth,u.textureHeight,{format:gi,type:zn,depthTexture:new qi(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Xn(d.framebufferWidth,d.framebufferHeight,{format:gi,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function w(tt){for(let ot=0;ot<tt.removed.length;ot++){let wt=tt.removed[ot],Ot=b.indexOf(wt);Ot>=0&&(b[Ot]=null,A[Ot].disconnect(wt))}for(let ot=0;ot<tt.added.length;ot++){let wt=tt.added[ot],Ot=b.indexOf(wt);if(Ot===-1){for(let qt=0;qt<A.length;qt++)if(qt>=b.length){b.push(wt),Ot=qt;break}else if(b[qt]===null){b[qt]=wt,Ot=qt;break}if(Ot===-1)break}let Et=A[Ot];Et&&Et.connect(wt)}}function H(tt,ot){ot===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ot.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ot=tt.near,wt=tt.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),D.near=I.near=L.near=ot,D.far=I.far=L.far=wt,(k!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,X=D.far),D.layers.mask=tt.layers.mask|6,L.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Ot=tt.parent,Et=D.cameras;H(D,Ot);for(let qt=0;qt<Et.length;qt++)H(Et[qt],Ot);D.projectionMatrix.copy(L.projectionMatrix),D.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&tt.isPerspectiveCamera&&(F={camera:tt,fov:tt.fov,zoom:tt.zoom}),V(tt,D,Ot)};function V(tt,ot,wt){wt===null?tt.matrix.copy(ot.matrixWorld):(tt.matrix.copy(wt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ot.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=hr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(tt){return g[tt]};let J=null;function Y(tt,ot){if(h=ot.getViewerPose(c||o),m=ot,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ot=!1;wt.length!==D.cameras.length&&(D.cameras.length=0,Ot=!0);for(let Qt=0;Qt<wt.length;Qt++){let ue=wt[Qt],Se=null;if(d!==null)Se=d.getViewport(ue);else{let st=f.getViewSubImage(u,ue);Se=st.viewport,Qt===0&&(t.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(M))}let N=z[Qt];N===void 0&&(N=new wn,N.layers.enable(Qt),N.viewport=new Ze,z[Qt]=N),N.matrix.fromArray(ue.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(ue.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Se.x,Se.y,Se.width,Se.height),Qt===0&&(D.matrix.copy(N.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ot===!0&&D.cameras.push(N)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Qt=f.getDepthInformation(wt[0]);Qt&&Qt.isValid&&Qt.texture&&p.init(Qt,s.renderState)}if(Et&&Et.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Qt=0;Qt<wt.length;Qt++){let ue=wt[Qt].camera;if(ue){let Se=g[ue];Se||(Se=new fo,g[ue]=Se);let N=f.getCameraImage(ue);Se.sourceTexture=N}}}}for(let wt=0;wt<A.length;wt++){let Ot=b[wt],Et=A[wt];Ot!==null&&Et!==void 0&&Et.update(Ot,ot,c||o)}J&&J(tt,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),m=null}let St=new lf;St.setAnimationLoop(Y),this.setAnimationLoop=function(tt){J=tt},this.dispose=function(){}}},lm=new Ge,xf=new be;xf.set(-1,0,0,0,1,0,0,0,1);function cm(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Rh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,S,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Mn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Mn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=t.get(g),E=S.envMap,M=S.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(lm.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hm(i,t,e,n){let s={},r={};function o(S,E){let M=E.program;n.uniformBlockBinding(S,M,s[S.id])}function a(S,E){let M=s[S.id];M===void 0&&(m(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(S,A);let b=t.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){let E=i.createBuffer(),M=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],M=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=M.length;b<_;b++){let T=M[b];if(Array.isArray(T))for(let F=0,L=T.length;F<L;F++)h(T[F],b,F,A);else h(T,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,E,M,A){if(u(S,E,M,A)===!0){let b=S.__offset,_=S.value;if(Array.isArray(_)){let T=0;for(let F=0;F<_.length;F++){let L=_[F],I=v(L,!0);f(L,S.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,S.__data)}}function f(S,E,M){typeof S=="number"||typeof S=="boolean"?E[M]=S:S.isMatrix3?(E[M]=S.elements[0],E[M+1]=S.elements[1],E[M+2]=S.elements[2],E[M+3]=0,E[M+4]=S.elements[3],E[M+5]=S.elements[4],E[M+6]=S.elements[5],E[M+7]=0,E[M+8]=S.elements[6],E[M+9]=S.elements[7],E[M+10]=S.elements[8],E[M+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-M),M):S.toArray(E,M)}function u(S,E,M,A){let b=S.value,_=E+"_"+M;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);let T=A[_],F=!1;for(let L=0;L<b.length;L++)d(b[L],T,L)===!0&&(F=!0);return F}return d(b,A,_)}function d(S,E,M){if(E[M]===void 0)return typeof S=="number"||typeof S=="boolean"?E[M]=S:ArrayBuffer.isView(S)?E[M]=S.slice():E[M]=S.clone(),!0;{let A=E[M];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function m(S){let E=S.uniforms,M=0,A=16;for(let _=0,T=E.length;_<T;_++){let F=Array.isArray(E[_])?E[_]:[E[_]];for(let L=0,I=F.length;L<I;L++){let z=F[L],D=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(E[_])||Array.isArray(z.value),X=M;for(let q=0,w=D.length;q<w;q++){let H=D[q],V=v(H,k),J=M%A,Y=J%V.boundary,St=J+Y;M+=Y,St!==0&&A-St<V.storage&&(M+=A-St),q===0&&(X=M),M+=V.storage}let K=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new K((M-X)/Float32Array.BYTES_PER_ELEMENT),z.__offset=X}}let b=M%A;return b>0&&(M+=A-b),S.__size=M,S.__cache={},this}function v(S,E){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):de("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let E=S.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var um=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function fm(){return Di===null&&(Di=new ao(um,16,16,gs,mi),Di.name="DFG_LUT",Di.minFilter=In,Di.magFilter=In,Di.wrapS=bi,Di.wrapT=bi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var nc=class{constructor(t={}){let{canvas:e=Au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=zn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,p=new Set([yl,vl,xl]),g=new Set([zn,pi,wr,Us,ml,gl]),S=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,_=[],T=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,I=!1,z=null,D=null,k=null,X=null;this._outputColorSpace=Sn;let K=0,q=0,w=null,H=-1,V=null,J=new Ze,Y=new Ze,St=null,tt=new pe(0),ot=0,wt=e.width,Ot=e.height,Et=1,qt=null,Ce=null,Qt=new Ze(0,0,wt,Ot),ue=new Ze(0,0,wt,Ot),Se=!1,N=new cs,st=new Va,nt=!1,ft=!1,ut=new Ge,Xt=new B,Ht=new Ze,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function fe(){return w===null?Et:1}let O=n;function ke(C,G){return e.getContext(C,G)}let Mt,ce,dt,Te,Kt,oe,P,y,$,xt,at,Pt,Tt,ht,ct,Rt,Yt,U,rt,vt,Ct,Lt,Ut;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),O===null){let G="webgl2";if(O=ke(G,C),O===null)throw ke(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(C){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ve("WebGLRenderer: "+C.message),C}function ne(){Mt=new b2(O),Mt.init(),Ct=new rm(O,Mt),ce=new f2(O,Mt,t,Ct),dt=new im(O,Mt),ce.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),D=O.createFramebuffer(),k=O.createFramebuffer(),X=O.createFramebuffer(),Te=new A2(O),Kt=new H4,oe=new sm(O,Mt,dt,Kt,ce,Ct,Te),P=new S2(L),y=new T1(O),Lt=new h2(O,y),$=new C2(O,y,Te,Lt),xt=new E2(O,$,y,Lt,Te),U=new w2(O,ce,oe),ct=new d2(Kt),at=new V4(L,P,Mt,ce,Lt,ct),Pt=new cm(L,Kt),Tt=new X4,ht=new K4(Mt),Yt=new c2(L,P,dt,xt,m,l),Rt=new nm(L,xt,ce),Ut=new hm(O,Te,ce,dt),rt=new u2(O,Mt,Te),vt=new T2(O,Mt,Te),Te.programs=at.programs,L.capabilities=ce,L.extensions=Mt,L.properties=Kt,L.renderLists=Tt,L.shadowMap=Rt,L.state=dt,L.info=Te}v!==zn&&(F=new P2(v,e.width,e.height,a,s,r));let pt=new Hh(L,O);this.xr=pt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=Mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(C){C===void 0||C===Et||(Et=C,this.setSize(wt,Ot,!1))},this.getSize=function(C){return C.set(wt,Ot)},this.setSize=function(C,G,it=!0){if(pt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=C,Ot=G,e.width=Math.floor(C*Et),e.height=Math.floor(G*Et),it===!0&&(e.style.width=C+"px",e.style.height=G+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(wt*Et,Ot*Et).floor()},this.setDrawingBufferSize=function(C,G,it){wt=C,Ot=G,Et=it,e.width=Math.floor(C*it),e.height=Math.floor(G*it),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(v===zn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(J)},this.getViewport=function(C){return C.copy(Qt)},this.setViewport=function(C,G,it,j){C.isVector4?Qt.set(C.x,C.y,C.z,C.w):Qt.set(C,G,it,j),dt.viewport(J.copy(Qt).multiplyScalar(fe()).round())},this.getScissor=function(C){return C.copy(ue)},this.setScissor=function(C,G,it,j){C.isVector4?ue.set(C.x,C.y,C.z,C.w):ue.set(C,G,it,j),dt.scissor(Y.copy(ue).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){dt.setScissorTest(Se=C)},this.setOpaqueSort=function(C){qt=C},this.setTransparentSort=function(C){Ce=C},this.getClearColor=function(C){return C.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,it=!0){let j=0;if(C){let et=!1;if(w!==null){let It=w.texture.format;et=p.has(It)}if(et){let It=w.texture.type,Jt=g.has(It),At=Yt.getClearColor(),Gt=Yt.getClearAlpha(),he=At.r,ye=At.g,Pe=At.b;Jt?(S[0]=he,S[1]=ye,S[2]=Pe,S[3]=Gt,O.clearBufferuiv(O.COLOR,0,S)):(E[0]=he,E[1]=ye,E[2]=Pe,E[3]=Gt,O.clearBufferiv(O.COLOR,0,E))}else j|=O.COLOR_BUFFER_BIT}G&&(j|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),z=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),F!==null&&F.dispose(),Yt.dispose(),Tt.dispose(),ht.dispose(),oe.dispose(),Kt.dispose(),P.dispose(),xt.dispose(),$.dispose(),Lt.dispose(),Ut.dispose(),at.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Gn),pt.removeEventListener("sessionend",xs),ni.stop()};function ge(C){C.preventDefault(),Th("WebGLRenderer: Context Lost."),I=!0}function ie(){Th("WebGLRenderer: Context Restored."),I=!1;let C=Te.autoReset,G=Rt.enabled,it=Rt.autoUpdate,j=Rt.needsUpdate,et=Rt.type;ne(),Te.autoReset=C,Rt.enabled=G,Rt.autoUpdate=it,Rt.needsUpdate=j,Rt.type=et}function Nt(C){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function kt(C){let G=C.target;G.removeEventListener("dispose",kt),Re(G)}function Re(C){qe(C),Kt.remove(C)}function qe(C){let G=Kt.get(C).programs;G!==void 0&&(G.forEach(function(it){at.releaseProgram(it)}),(C.isShaderMaterial||C.isNodeMaterial)&&at.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,it,j,et,It){G===null&&(G=le);let Jt=et.isMesh&&et.matrixWorld.determinantAffine()<0,At=Jn(C,G,it,j,et);dt.setMaterial(j,Jt);let Gt=it.index,he=1;if(j.wireframe===!0){if(Gt=$.getWireframeAttribute(it),Gt===void 0)return;he=2}let ye=it.drawRange,Pe=it.attributes.position,se=ye.start*he,Me=(ye.start+ye.count)*he;It!==null&&(se=Math.max(se,It.start*he),Me=Math.min(Me,(It.start+It.count)*he)),Gt!==null?(se=Math.max(se,0),Me=Math.min(Me,Gt.count)):Pe!=null&&(se=Math.max(se,0),Me=Math.min(Me,Pe.count));let en=Me-se;if(en<0||en===1/0)return;Lt.setup(et,j,At,it,Gt);let Ye,He=rt;if(Gt!==null&&(Ye=y.get(Gt),He=vt,He.setIndex(Ye)),et.isMesh)j.wireframe===!0?(dt.setLineWidth(j.wireframeLinewidth*fe()),He.setMode(O.LINES)):He.setMode(O.TRIANGLES);else if(et.isLine){let vn=j.linewidth;vn===void 0&&(vn=1),dt.setLineWidth(vn*fe()),et.isLineSegments?He.setMode(O.LINES):et.isLineLoop?He.setMode(O.LINE_LOOP):He.setMode(O.LINE_STRIP)}else et.isPoints?He.setMode(O.POINTS):et.isSprite&&He.setMode(O.TRIANGLES);if(et.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))He.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let vn=et._multiDrawStarts,zt=et._multiDrawCounts,mn=et._multiDrawCount,Ne=Gt?y.get(Gt).bytesPerElement:1,Zn=Kt.get(j).currentProgram.getUniforms();for(let cn=0;cn<mn;cn++)Zn.setValue(O,"_gl_DrawID",cn),He.render(vn[cn]/Ne,zt[cn])}else if(et.isInstancedMesh)He.renderInstances(se,en,et.count);else if(it.isInstancedBufferGeometry){let vn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,zt=Math.min(it.instanceCount,vn);He.renderInstances(se,en,zt)}else He.render(se,en)};function tn(C,G,it,j){z!==null&&C.isNodeMaterial&&z.setObject(j,C),nt===!0&&ct.setState(C,it,!1),C.transparent===!0&&C.side===Cn&&C.forceSinglePass===!1?(C.side=Mn,C.needsUpdate=!0,Fi(C,G,j),C.side=di,C.needsUpdate=!0,Fi(C,G,j),C.side=Cn):Fi(C,G,j)}this.compile=function(C,G,it=null){it===null&&(it=C),z!==null&&z.renderStart(C,G,it),b=ht.get(it),b.init(G),T.push(b),it.traverseVisible(function(et){et.isLight&&et.layers.test(G.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),C!==it&&C.traverseVisible(function(et){et.isLight&&et.layers.test(G.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),ft=this.localClippingEnabled,nt=ct.init(this.clippingPlanes,ft),nt===!0&&ct.setGlobalState(this.clippingPlanes,G),z!==null&&Rt.render(b.state.shadowsArray,it,G);let j=new Set;return C.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let Jt=0;Jt<It.length;Jt++){let At=It[Jt];tn(At,it,G,et),j.add(At)}else tn(It,it,G,et),j.add(It)}),b=T.pop(),z!==null&&z.renderEnd(),j},this.compileAsync=function(C,G,it=null){let j=this.compile(C,G,it);return new Promise(et=>{function It(){if(j.forEach(function(Jt){let Gt=Kt.get(Jt).currentProgram;(Gt===void 0||Gt.isReady())&&j.delete(Jt)}),j.size===0){et(C);return}setTimeout(It,10)}Mt.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Bn=null;function es(C){Bn&&Bn(C)}function Gn(){ni.stop()}function xs(){ni.start()}let ni=new lf;ni.setAnimationLoop(es),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(C){Bn=C,pt.setAnimationLoop(C),C===null?ni.stop():ni.start()},pt.addEventListener("sessionstart",Gn),pt.addEventListener("sessionend",xs),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;z!==null&&z.renderStart(C,G);let it=pt.enabled===!0&&pt.isPresenting===!0,j=F!==null&&(w===null||it)&&F.begin(L,w);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(G),G=pt.getCamera()),C.isScene===!0&&C.onBeforeRender(L,C,G,w),b=ht.get(C,T.length),b.init(G),b.state.textureUnits=oe.getTextureUnits(),T.push(b),ut.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?st.setFromArrayCamera(G):N.setFromProjectionMatrix(ut,Kn,G.reversedDepth),ft=this.localClippingEnabled,nt=ct.init(this.clippingPlanes,ft),A=Tt.get(C,_.length),A.init(),_.push(A),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Jt=L.xr.getDepthSensingMesh();Jt!==null&&Wo(Jt,G,-1/0,L.sortObjects)}Wo(C,G,0,L.sortObjects),A.finish(),z!==null&&z.updateLights(b.state.lightsArray),L.sortObjects===!0&&A.sort(qt,Ce),Zt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Zt&&Yt.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),nt===!0&&ct.beginShadows();let et=b.state.shadowsArray;if(Rt.render(et,C,G),nt===!0&&ct.endShadows(),(j&&F.hasRenderPass())===!1){let Jt=A.opaque,At=A.transmissive;if(b.setupLights(),G.isArrayCamera){let Gt=G.cameras;if(At.length>0)for(let he=0,ye=Gt.length;he<ye;he++){let Pe=Gt[he];Nr(Jt,At,C,Pe)}Zt&&Yt.render(C);for(let he=0,ye=Gt.length;he<ye;he++){let Pe=Gt[he];Ur(A,C,Pe,Pe.viewport)}}else At.length>0&&Nr(Jt,At,C,G),Zt&&Yt.render(C),Ur(A,C,G)}w!==null&&q===0&&(oe.updateMultisampleRenderTarget(w),oe.updateRenderTargetMipmap(w)),j&&F.end(L),C.isScene===!0&&C.onAfterRender(L,C,G),Lt.resetDefaultState(),H=-1,V=null,T.pop(),T.length>0?(b=T[T.length-1],oe.setTextureUnits(b.state.textureUnits),nt===!0&&ct.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,z!==null&&z.renderEnd()};function Wo(C,G,it,j){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)it=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Jt=G.isArrayCamera?st:N;if(!C.frustumCulled||C.intersectsFrustum(Jt)){j&&Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);let At=xt.update(C),Gt=C.material;Gt.visible&&A.push(C,At,Gt,it,Ht.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let Jt=G.isArrayCamera?st:N;if(!C.frustumCulled||C.intersectsFrustum(Jt)){let At=xt.update(C),Gt=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ht.copy(C.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ht.copy(At.boundingSphere.center)),Ht.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(Gt)){let he=At.groups;for(let ye=0,Pe=he.length;ye<Pe;ye++){let se=he[ye],Me=Gt[se.materialIndex];Me&&Me.visible&&A.push(C,At,Me,it,Ht.z,se,G)}}else Gt.visible&&A.push(C,At,Gt,it,Ht.z,null,G)}}}let It=C.children;for(let Jt=0,At=It.length;Jt<At;Jt++)Wo(It[Jt],G,it,j)}function Ur(C,G,it,j){let{opaque:et,transmissive:It,transparent:Jt}=C;b.setupLightsView(it),nt===!0&&ct.setGlobalState(L.clippingPlanes,it),j&&dt.viewport(J.copy(j)),et.length>0&&Gs(et,G,it),It.length>0&&Gs(It,G,it),Jt.length>0&&Gs(Jt,G,it),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Nr(C,G,it,j){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let se=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Xn(1,1,{generateMipmaps:!0,type:se?mi:zn,minFilter:Ds,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let It=b.state.transmissionRenderTarget[j.id],Jt=j.viewport||J;It.setSize(Jt.z*L.transmissionResolutionScale,Jt.w*L.transmissionResolutionScale);let At=L.getRenderTarget(),Gt=L.getActiveCubeFace(),he=L.getActiveMipmapLevel();L.setRenderTarget(It),L.getClearColor(tt),ot=L.getClearAlpha(),ot<1&&L.setClearColor(16777215,.5),L.clear(),Zt&&Yt.render(it);let ye=L.toneMapping;L.toneMapping=Li;let Pe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),nt===!0&&ct.setGlobalState(L.clippingPlanes,j),Gs(C,it,j),oe.updateMultisampleRenderTarget(It),oe.updateRenderTargetMipmap(It),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Me=0,en=G.length;Me<en;Me++){let Ye=G[Me],{object:He,geometry:vn,material:zt,group:mn}=Ye;if(zt.side===Cn&&He.layers.test(j.layers)){let Ne=zt.side;zt.side=Mn,zt.needsUpdate=!0,Fr(He,it,j,vn,zt,mn),zt.side=Ne,zt.needsUpdate=!0,se=!0}}se===!0&&(oe.updateMultisampleRenderTarget(It),oe.updateRenderTargetMipmap(It))}L.setRenderTarget(At,Gt,he),L.setClearColor(tt,ot),Pe!==void 0&&(j.viewport=Pe),L.toneMapping=ye}function Gs(C,G,it){let j=G.isScene===!0?G.overrideMaterial:null;for(let et=0,It=C.length;et<It;et++){let Jt=C[et],{object:At,geometry:Gt,group:he}=Jt,ye=Jt.material;ye.allowOverride===!0&&j!==null&&(ye=j),At.layers.test(it.layers)&&Fr(At,G,it,Gt,ye,he)}}function Fr(C,G,it,j,et,It){z!==null&&et.isNodeMaterial&&z.setObject(C,et),C.onBeforeRender(L,G,it,j,et,It),C.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),et.onBeforeRender(L,G,it,j,C,It),et.transparent===!0&&et.side===Cn&&et.forceSinglePass===!1?(et.side=Mn,et.needsUpdate=!0,L.renderBufferDirect(it,G,j,et,C,It),et.side=di,et.needsUpdate=!0,L.renderBufferDirect(it,G,j,et,C,It),et.side=Cn):L.renderBufferDirect(it,G,j,et,C,It),C.onAfterRender(L,G,it,j,et,It)}function Vs(C){let G=0;for(let it of C)it.texture!==null&&G++;return G}function Fi(C,G,it){G.isScene!==!0&&(G=le);let j=Kt.get(C),et=b.state.lights,It=b.state.shadowsArray,Jt=et.state.version,At=at.getParameters(C,et.state,It,G,it,b.state.lightProbeGridArray),Gt=at.getProgramCacheKey(At),he=j.programs;j.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,j.fog=G.fog;let ye=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;j.envMap=P.get(C.envMap||j.environment,ye),j.envMapRotation=j.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,he===void 0&&(C.addEventListener("dispose",kt),he=new Map,j.programs=he,j.programVariants=new Map);let Pe=he.get(Gt);if(Pe!==void 0){if(j.currentProgram===Pe&&j.lightsStateVersion===Jt)return Hs(C,At),Pe}else At.uniforms=at.getUniforms(C),z!==null&&C.isNodeMaterial&&z.build(C,it,At),C.onBeforeCompile(At,L),Pe=at.acquireProgram(At,Gt),he.set(Gt,Pe),j.uniforms=At.uniforms;let se=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(se.clippingPlanes=ct.uniform),Hs(C,At),j.needsLights=ns(C),j.lightsStateVersion=Jt,j.needsLights&&(se.ambientLightColor.value=et.state.ambient,se.sunLights.value=et.state.sun,se.sunLightShadows.value=et.state.sunShadow,se.directionalLights.value=et.state.directional,se.directionalLightShadows.value=et.state.directionalShadow,se.spotLights.value=et.state.spot,se.spotLightShadows.value=et.state.spotShadow,se.rectAreaLights.value=et.state.rectArea,se.ltc_1.value=et.state.rectAreaLTC1,se.ltc_2.value=et.state.rectAreaLTC2,se.pointLights.value=et.state.point,se.pointLightShadows.value=et.state.pointShadow,se.hemisphereLights.value=et.state.hemi,se.sunShadowMatrix.value=et.state.sunShadowMatrix,se.sunShadowCascade.value=et.state.sunShadowCascade,se.directionalShadowMatrix.value=et.state.directionalShadowMatrix,se.spotLightMatrix.value=et.state.spotLightMatrix,se.spotLightMap.value=et.state.spotLightMap,se.pointShadowMatrix.value=et.state.pointShadowMatrix),j.numLightProbeGrids=Vs(b.state.lightProbeGridArray),j.currentProgram=Pe,j.uniformsList=null,Pe}function Or(C,G,it,j,et){let It=Kt.get(C),Jt=It.currentProgram.id+","+j+","+et,At=It.programVariants.get(Jt);return At===void 0?(At=Fi(C,G,it),It.programVariants.set(Jt,At)):(It.currentProgram=At,It.uniformsList=null,It.outputColorSpace=j,It.toneMapping=et),At}function Xo(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Er.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Hs(C,G){let it=Kt.get(C);it.outputColorSpace=G.outputColorSpace,it.batching=G.batching,it.batchingColor=G.batchingColor,it.instancing=G.instancing,it.instancingColor=G.instancingColor,it.instancingMorph=G.instancingMorph,it.skinning=G.skinning,it.morphTargets=G.morphTargets,it.morphNormals=G.morphNormals,it.morphColors=G.morphColors,it.morphTargetsCount=G.morphTargetsCount,it.numClippingPlanes=G.numClippingPlanes,it.numIntersection=G.numClipIntersection,it.vertexAlphas=G.vertexAlphas,it.vertexTangents=G.vertexTangents,it.toneMapping=G.toneMapping}function Jn(C,G,it,j,et){G.isScene!==!0&&(G=le),oe.resetTextureUnits();let It=G.fog,Jt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?G.environment:null,At=w===null?L.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Oe.workingColorSpace,Gt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,he=P.get(j.envMap||Jt,Gt),ye=j.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Pe=!!it.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),se=!!it.morphAttributes.position,Me=!!it.morphAttributes.normal,en=!!it.morphAttributes.color,Ye=Li;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ye=L.toneMapping);let He=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,vn=He!==void 0?He.length:0,zt=Kt.get(j),mn=b.state.lights;if(nt===!0&&(ft===!0||C!==V)){let We=C===V&&j.id===H;ct.setState(j,C,We)}let Ne=!1,Zn=!1;j.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==mn.state.version||et.isBatchedMesh&&zt.batching===!1||!et.isBatchedMesh&&zt.batching===!0||et.isBatchedMesh&&zt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&zt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&zt.instancing===!1||!et.isInstancedMesh&&zt.instancing===!0||et.isSkinnedMesh&&zt.skinning===!1||!et.isSkinnedMesh&&zt.skinning===!0||et.isInstancedMesh&&zt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&zt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&zt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&zt.instancingMorph===!1&&et.morphTexture!==null||zt.envMap!==he||j.fog===!0&&zt.fog!==It||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ct.numPlanes||zt.numIntersection!==ct.numIntersection)||zt.vertexAlphas!==ye||zt.vertexTangents!==Pe||zt.morphTargets!==se||zt.morphNormals!==Me||zt.morphColors!==en||zt.morphTargetsCount!==vn||zt.numLightProbeGrids!==Vs(b.state.lightProbeGridArray)?Ne=!0:(zt.outputColorSpace!==At||zt.toneMapping!==Ye)&&(Zn=!0):(Ne=!0,zt.__version=j.version);let cn=zt.currentProgram;(Ne===!0||Zn===!0)&&(cn=Zn===!0?Or(j,G,et,At,Ye):Fi(j,G,et),z&&j.isNodeMaterial&&z.onUpdateProgram(j,cn,zt));let vs=!1,ii=!1,vi=!1,Fe=cn.getUniforms(),nn=zt.uniforms;if(dt.useProgram(cn.program)&&(vs=!0,ii=!0,vi=!0),j.id!==H&&(H=j.id,ii=!0),vs||V!==C){dt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Fe.setValue(O,"projectionMatrix",C.projectionMatrix),Fe.setValue(O,"viewMatrix",C.matrixWorldInverse);let on=Fe.map.cameraPosition;on!==void 0&&on.setValue(O,Xt.setFromMatrixPosition(C.matrixWorld)),ce.logarithmicDepthBuffer&&Fe.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Fe.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,ii=!0,vi=!0)}if(zt.needsLights&&(mn.state.sunShadowMap.length>0&&Fe.setValue(O,"sunShadowMap",mn.state.sunShadowMap,oe),mn.state.directionalShadowMap.length>0&&Fe.setValue(O,"directionalShadowMap",mn.state.directionalShadowMap,oe),mn.state.spotShadowMap.length>0&&Fe.setValue(O,"spotShadowMap",mn.state.spotShadowMap,oe),mn.state.pointShadowMap.length>0&&Fe.setValue(O,"pointShadowMap",mn.state.pointShadowMap,oe)),et.isSkinnedMesh){Fe.setOptional(O,et,"bindMatrix"),Fe.setOptional(O,et,"bindMatrixInverse");let We=et.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Fe.setValue(O,"boneTexture",We.boneTexture,oe))}et.isBatchedMesh&&(Fe.setOptional(O,et,"batchingTexture"),Fe.setValue(O,"batchingTexture",et._matricesTexture,oe),Fe.setOptional(O,et,"batchingIdTexture"),Fe.setValue(O,"batchingIdTexture",et._indirectTexture,oe),Fe.setOptional(O,et,"batchingColorTexture"),et._colorsTexture!==null&&Fe.setValue(O,"batchingColorTexture",et._colorsTexture,oe));let hn=it.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&U.update(et,it,cn),(ii||zt.receiveShadow!==et.receiveShadow)&&(zt.receiveShadow=et.receiveShadow,Fe.setValue(O,"receiveShadow",et.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&G.environment!==null&&(nn.envMapIntensity.value=G.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=fm()),ii){if(Fe.setValue(O,"toneMappingExposure",L.toneMappingExposure),zt.needsLights&&qo(nn,vi),It&&j.fog===!0&&Pt.refreshFogUniforms(nn,It),Pt.refreshMaterialUniforms(nn,j,Et,Ot,b.state.transmissionRenderTarget[C.id]),zt.needsLights&&zt.numLightProbeGrids>0){let We=M,on=0;for(let Vn of b.state.lightProbeGridArray)Vn.texture!==null&&(We.textures[on]=Vn.texture,We.min[on]=Vn.boundingBox.min,We.max[on]=Vn.boundingBox.max,We.resolution[on]=Vn.resolution,We.intensity[on]=Vn.intensity,on++);for(let Vn in We)We[Vn].length=on;nn.probesSH.value=We.textures,nn.probesMin.value=We.min,nn.probesMax.value=We.max,nn.probesResolution.value=We.resolution,nn.probesIntensity.value=We.intensity}Er.upload(O,Xo(zt),nn,oe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Er.upload(O,Xo(zt),nn,oe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Fe.setValue(O,"center",et.center),Fe.setValue(O,"modelViewMatrix",et.modelViewMatrix),Fe.setValue(O,"normalMatrix",et.normalMatrix),Fe.setValue(O,"modelMatrix",et.matrixWorld),j.uniformsGroups!==void 0){let We=j.uniformsGroups;for(let on=0,Vn=We.length;on<Vn;on++){let Br=We[on];Ut.update(Br,cn),Ut.bind(Br,cn)}}return cn}function qo(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function ns(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,G,it){let j=Kt.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Kt.get(C.texture).__webglTexture=G,Kt.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:it,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let it=Kt.get(C);it.__webglFramebuffer=G,it.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,it=0){w=C,K=G,q=it;let j=null,et=!1,It=!1;if(C){let At=Kt.get(C);if(At.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(O.FRAMEBUFFER,At.__webglFramebuffer),J.copy(C.viewport),Y.copy(C.scissor),St=C.scissorTest,dt.viewport(J),dt.scissor(Y),dt.setScissorTest(St),H=-1;return}else if(At.__webglFramebuffer===void 0)oe.setupRenderTarget(C);else if(At.__hasExternalTextures)oe.rebindTextures(C,Kt.get(C.texture).__webglTexture,Kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ye=C.depthTexture;if(At.__boundDepthTexture!==ye){if(ye!==null&&Kt.has(ye)&&(C.width!==ye.image.width||C.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(C)}}let Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(It=!0);let he=Kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(he[G])?j=he[G][it]:j=he[G],et=!0):C.samples>0&&oe.useMultisampledRTT(C)===!1?j=Kt.get(C).__webglMultisampledFramebuffer:Array.isArray(he)?j=he[it]:j=he,J.copy(C.viewport),Y.copy(C.scissor),St=C.scissorTest}else J.copy(Qt).multiplyScalar(Et).round(),Y.copy(ue).multiplyScalar(Et).round(),St=Se;if(it!==0&&(j=D),dt.bindFramebuffer(O.FRAMEBUFFER,j)&&dt.drawBuffers(C,j),dt.viewport(J),dt.scissor(Y),dt.setScissorTest(St),et){let At=Kt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,At.__webglTexture,it)}else if(It){let At=G;for(let Gt=0;Gt<C.textures.length;Gt++){let he=Kt.get(C.textures[Gt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Gt,he.__webglTexture,it,At)}}else if(C!==null&&it!==0){let At=Kt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,At.__webglTexture,it)}H=-1};function Yo(C){let G=Kt.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=ce.textureFormatReadable(C.format),G.__typeReadable=ce.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,it,j,et,It,Jt,At=0){if(!(C&&C.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Jt!==void 0&&(Gt=Gt[Jt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt){let he=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,Gt);try{let ye=C.textures[At],Pe=ye.format,se=ye.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+At);let Me=Yo(ye);if(Me.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-j&&it>=0&&it<=C.height-et&&O.readPixels(G,it,j,et,Ct.convert(Pe),Ct.convert(se),It)}finally{dt.bindFramebuffer(O.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(C,G,it,j,et,It,Jt,At=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Jt!==void 0&&(Gt=Gt[Jt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt)if(G>=0&&G<=C.width-j&&it>=0&&it<=C.height-et){let he=dt.getBoundFramebuffer(O.READ_FRAMEBUFFER);dt.bindFramebuffer(O.READ_FRAMEBUFFER,Gt);let ye=C.textures[At],Pe=ye.format,se=ye.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+At);let Me=Yo(ye);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,en),O.bufferData(O.PIXEL_PACK_BUFFER,It.byteLength,O.STREAM_READ),O.readPixels(G,it,j,et,Ct.convert(Pe),Ct.convert(se),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(O.READ_FRAMEBUFFER,he);let Ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Eu(O,Ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,en),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,It),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(en),O.deleteSync(Ye),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,it=0){let j=Math.pow(2,-it),et=Math.floor(C.image.width*j),It=Math.floor(C.image.height*j),Jt=G!==null?G.x:0,At=G!==null?G.y:0;oe.setTexture2D(C,0),dt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,it,0,0,Jt,At,et,It),dt.unbindTexture()},this.copyTextureToTexture=function(C,G,it=null,j=null,et=0,It=0){let Jt,At,Gt,he,ye,Pe,se,Me,en,Ye=C.isCompressedTexture?C.mipmaps[It]:C.image;if(it!==null)Jt=it.max.x-it.min.x,At=it.max.y-it.min.y,Gt=it.isBox3?it.max.z-it.min.z:1,he=it.min.x,ye=it.min.y,Pe=it.isBox3?it.min.z:0;else{let Fe=Math.pow(2,-et);Jt=Math.floor(C.width*Fe),At=Math.floor(C.height*Fe),C.isDataArrayTexture?Gt=Ye.depth:C.isData3DTexture?Gt=Math.floor(Ye.depth*Fe):Gt=1,he=0,ye=0,Pe=0}j!==null?(se=j.x,Me=j.y,en=j.z):(se=0,Me=0,en=0);let He=Ct.convert(G.format),vn=Ct.convert(G.type),zt;G.isData3DTexture?(oe.setTexture3D(G,0),zt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(oe.setTexture2DArray(G,0),zt=O.TEXTURE_2D_ARRAY):(oe.setTexture2D(G,0),zt=O.TEXTURE_2D),dt.activeTexture(O.TEXTURE0),dt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),dt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),dt.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let mn=dt.getParameter(O.UNPACK_ROW_LENGTH),Ne=dt.getParameter(O.UNPACK_IMAGE_HEIGHT),Zn=dt.getParameter(O.UNPACK_SKIP_PIXELS),cn=dt.getParameter(O.UNPACK_SKIP_ROWS),vs=dt.getParameter(O.UNPACK_SKIP_IMAGES);dt.pixelStorei(O.UNPACK_ROW_LENGTH,Ye.width),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ye.height),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,he),dt.pixelStorei(O.UNPACK_SKIP_ROWS,ye),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,Pe);let ii=C.isDataArrayTexture||C.isData3DTexture,vi=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let Fe=Kt.get(C),nn=Kt.get(G),hn=Kt.get(Fe.__renderTarget),We=Kt.get(nn.__renderTarget);dt.bindFramebuffer(O.READ_FRAMEBUFFER,hn.__webglFramebuffer),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let on=0;on<Gt;on++)ii&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.get(C).__webglTexture,et,Pe+on),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.get(G).__webglTexture,It,en+on)),O.blitFramebuffer(he,ye,he+Jt,ye+At,se,Me,se+Jt,Me+At,O.DEPTH_BUFFER_BIT,O.NEAREST);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(et!==0||C.isRenderTargetTexture||Kt.has(C)){let Fe=Kt.get(C),nn=Kt.get(G);dt.bindFramebuffer(O.READ_FRAMEBUFFER,k),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let hn=0;hn<Gt;hn++)ii?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.__webglTexture,et,Pe+hn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fe.__webglTexture,et),vi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nn.__webglTexture,It,en+hn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nn.__webglTexture,It),et!==0?O.blitFramebuffer(he,ye,he+Jt,ye+At,se,Me,se+Jt,Me+At,O.COLOR_BUFFER_BIT,O.NEAREST):vi?O.copyTexSubImage3D(zt,It,se,Me,en+hn,he,ye,Jt,At):O.copyTexSubImage2D(zt,It,se,Me,he,ye,Jt,At);dt.bindFramebuffer(O.READ_FRAMEBUFFER,null),dt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else vi?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(zt,It,se,Me,en,Jt,At,Gt,He,vn,Ye.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,It,se,Me,en,Ye.width,Ye.height,Gt,He,Ye.data):O.texSubImage3D(zt,It,se,Me,en,Jt,At,Gt,He,vn,Ye):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,It,se,Me,Jt,At,He,vn,Ye.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,It,se,Me,Ye.width,Ye.height,He,Ye.data):O.texSubImage2D(O.TEXTURE_2D,It,se,Me,Jt,At,He,vn,Ye);dt.pixelStorei(O.UNPACK_ROW_LENGTH,mn),dt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ne),dt.pixelStorei(O.UNPACK_SKIP_PIXELS,Zn),dt.pixelStorei(O.UNPACK_SKIP_ROWS,cn),dt.pixelStorei(O.UNPACK_SKIP_IMAGES,vs),It===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&O.generateMipmap(zt),dt.unbindTexture()},this.initRenderTarget=function(C){Kt.get(C).__webglFramebuffer===void 0&&oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?oe.setTextureCube(C,0):C.isData3DTexture?oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?oe.setTexture2DArray(C,0):oe.setTexture2D(C,0),dt.unbindTexture()},this.resetState=function(){K=0,q=0,w=null,dt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};function yf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Qe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=vf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let m=vf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function vf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Un:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new bn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let v=h.getComponent(u,m);a.setComponent(u+f,m,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var dm=new Float64Array(1),T6=new Int32Array(dm.buffer);function Mf(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let A=0;A<r;A++)o[3*A+0]=s.getX(A),o[3*A+1]=s.getY(A),o[3*A+2]=s.getZ(A)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let A=0;A<c;A++){let b=9*A,_=o[b+0],T=o[b+1],F=o[b+2],L=o[b+3],I=o[b+4],z=o[b+5],D=o[b+6],k=o[b+7],X=o[b+8],K=D-L,q=k-I,w=X-z,H=_-L,V=T-I,J=F-z,Y=q*J-w*V,St=w*H-K*J,tt=K*V-q*H,ot=1/(Math.sqrt(Y*Y+St*St+tt*tt)||1);h[3*A+0]=Y*ot,h[3*A+1]=St*ot,h[3*A+2]=tt*ot}let f=new Int32Array(r),u=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let m=d-1,v=new Int32Array(d),p=0;for(let A=0;A<r;A++){let b=3*A,_=Math.trunc(o[b+0]*l),T=Math.trunc(o[b+1]*l),F=Math.trunc(o[b+2]*l),L=(Math.imul(_,73856093)^Math.imul(T,19349663)^Math.imul(F,83492791))&m;for(;;){let I=v[L];if(I===0){let D=3*p;u[D+0]=_,u[D+1]=T,u[D+2]=F,v[L]=p+1,f[A]=p++;break}let z=3*(I-1);if(u[z+0]===_&&u[z+1]===T&&u[z+2]===F){f[A]=I-1;break}L=L+1&m}}let g=new Int32Array(p+1);for(let A=0;A<r;A++)g[f[A]+1]++;for(let A=0;A<p;A++)g[A+1]+=g[A];let S=new Int32Array(r),E=g.slice(0,p);for(let A=0;A<c;A++){let b=3*A;S[E[f[b+0]]++]=A,S[E[f[b+1]]++]=A,S[E[f[b+2]]++]=A}let M=new Float32Array(r*3);for(let A=0;A<c;A++){let b=3*A,_=h[b+0],T=h[b+1],F=h[b+2];for(let L=0;L<3;L++){let I=b+L,z=f[I],D=0,k=0,X=0;for(let q=g[z],w=g[z+1];q<w;q++){let H=3*S[q],V=h[H+0],J=h[H+1],Y=h[H+2];_*V+T*J+F*Y>a&&(D+=V,k+=J,X+=Y)}let K=1/(Math.sqrt(D*D+k*k+X*X)||1);M[3*I+0]=D*K,M[3*I+1]=k*K,M[3*I+2]=X*K}}return n.setAttribute("normal",new bn(M,3,!1)),n}var Bs=[["C2547",550.12,343.72,2.32,4.63,0],["R2517",549.8,337.07,2.32,4.64,0],["C0191",553.89,434.87,2.32,4.63,0],["A0169",553.91,450.09,2.32,4.63,0],["A0195",553.89,443.42,2.32,4.63,0],["C0180",553.91,456.75,2.32,4.63,0],["FL2506",543.74,302.75,12.36,6.18,0],["L2503",534.57,302.57,2.32,4.63,0],["C2557",536.95,309.67,2.32,4.63,0],["C2559",540.47,309.67,2.32,4.63,0],["C2548",547.28,309.23,4.63,2.32,0],["C2540",533.1,309.61,2.78,5.1,0],["R2526",530.73,302.58,2.32,4.63,0],["U2501",535.11,329.13,23.17,30.9,0],["C2546",549.57,330.43,2.32,4.63,0],["C2549",549.52,323.7,2.32,4.63,0],["R2518",549.56,316.1,2.32,4.63,0],["C2554",537.86,348.7,2.32,4.63,0],["C2556",541.5,348.74,2.32,4.63,0],["C2545",532.03,347.46,5.1,2.78,0],["FL2509",547.58,353.7,6.18,12.36,0],["C2533",541.72,357.38,2.32,4.63,0],["C2534",534.66,357.41,2.32,4.63,0],["R2534",538.2,357.42,2.32,4.63,0],["J0130",546.92,376.92,16,9,0],["R3213",551.16,408.97,4.63,2.32,0],["R3212",551.16,405.11,4.63,2.32,0],["C7394",551.34,412.89,4.79,2.47,0],["C6249",534.17,408.2,2.32,4.63,0],["C7396",544.38,420.01,4.63,2.32,0],["C7393",551.31,416.53,4.63,2.32,0],["C7391",551.17,420.06,4.63,2.32,0],["C7390",535.18,426.06,7.72,3.86,0],["C7395",535.18,420.43,8.5,4.63,0],["C0138",548.58,435.4,4.63,2.32,0],["A0171",548.58,454.97,4.63,2.32,0],["J0131",538.42,443.73,16,9,0],["J0128",546.92,466.56,16,9,0],["C1801",532.21,510.93,2.32,4.63,0],["C2542",529.35,309.61,2.32,4.63,0],["C2532",526.91,302.37,2.32,4.63,0],["C2543",525.03,347.24,4.63,2.32,0],["R2516",524.19,354.55,3.86,7.72,0],["C2537",529.87,354.45,4.63,8.5,0],["C1838",531.13,492.48,4.63,2.32,0],["Y1800",520.57,509.38,12.36,9.27,0],["U1802",521.04,494.79,10.81,10.81,0],["C1853",531.08,496.18,4.63,2.32,0],["C1839",531.01,499.71,4.63,2.32,0],["C6766",511.87,528.5,2.32,4.63,0],["R6112",517.56,530.67,4.63,2.32,0],["R6703",517.59,526.72,4.63,2.32,0],["C6110",517.48,538.39,3.09,1.54,0],["R6110",517.48,541.9,4.63,2.32,0],["R6111",517.48,548.93,4.63,2.32,0],["C6112",517.48,534.88,4.63,2.32,0],["C6111",517.48,545.42,4.63,2.32,0],["J6101",532.24,542.59,20.08,32.44,0],["C1841",510.09,499.24,4.79,2.47,0],["C1840",510.09,495,5.1,2.78,0],["TP6106",500.79,557.77,1.8,1.8,0],["TP6103",503.42,570.03,1.8,1.8,0],["C6103",505.53,574.51,4.63,2.32,0],["C6102",505.46,578.59,4.63,2.32,0],["J0138",474.32,271.23,16,9,-90],["U6106",488.41,570.78,23.17,19.31,0],["TP6105",472.16,563.24,1.8,1.8,0],["TP6104",472.8,567.51,1.8,1.8,0],["TP5306",472.58,571.92,1.8,1.8,0],["TP6107",478.28,583.59,1.8,1.8,0],["C0192",460.58,274.85,4.63,2.32,0],["A0192",457.3,271.27,4.63,2.32,0],["C0100",453.93,274.85,4.63,2.32,0],["A0190",464.02,271.27,4.63,2.32,0],["A0181",466.42,276.46,2.32,4.63,0],["R7346",459.25,568.08,2.32,4.63,0],["TP6108",470.22,559.42,1.8,1.8,0],["C5334",458.87,574.65,1.54,3.09,0],["R3221",471.63,580.07,4.63,2.32,0],["R3220",471.63,576.2,4.63,2.32,0],["A0188",443.75,271.27,4.63,2.32,0],["C0113",448.85,273.07,2.32,4.63,0],["TP6005",434.73,429.27,1.8,1.8,0],["C6020",434.15,437.36,2.32,4.63,0],["U5303",444.53,570.74,23.17,15.45,0],["C6018",428.94,428.28,4.63,2.32,0],["C6017",428.94,431.95,4.79,2.47,0],["R3225",428.94,439.16,4.63,2.32,0],["R3224",428.94,435.62,4.63,2.32,0],["L6005",420.5,454.66,6.56,12.74,0],["L6006",411.87,454.62,6.56,12.74,0],["C6065",419.75,465.06,4.63,2.32,0],["C5388",428.64,567.07,4.63,8.5,0],["C5336",421.08,571.66,6.95,13.13,0],["C5330",427.6,576.31,2.32,4.63,0],["C6250",392.64,278.27,2.32,4.63,0],["L6004",397.47,436.97,12.36,15.45,0],["U6005",415.39,437.07,19.04,17.67,0],["C6024",398.31,450.7,13.13,6.95,0],["C6025",398.43,459.49,13.13,6.95,0],["C6026",398.24,468.25,13.13,6.95,0],["C6023",410.46,468.62,4.64,2.32,0],["C6066",411.86,464.97,4.63,2.32,0],["C4805",396.14,480.34,6.95,13.13,0],["C4804",406.09,480.24,6.95,13.13,0],["U4800",402.99,508.93,9.35,15.52,0],["L4804",401.6,494.71,15.45,9.27,0],["C5332",394.43,505.65,3.09,1.55,0],["C5331",394.43,502.7,3.09,1.55,0],["R4600",410.63,508.27,2.32,4.63,0],["C5333",406.84,523.42,8.88,5.02,0],["C6401",398.51,526.91,5.02,8.88,0],["C4803",406.88,529.81,8.88,5.02,0],["L6401",403.4,543.91,15.45,19.31,0],["L5301",407.45,572.09,15.45,12.36,0],["C5335",405.99,559.64,13.13,6.95,0],["DS6200",391.72,255.81,4.63,2.32,0],["R6204",391.63,268.52,4.63,2.32,0],["Q6200",383.32,266.81,7.61,4.52,0],["J6201",379.31,291.57,20.08,32.44,0],["C5108",384.84,314.65,8.5,4.63,0],["L2300",374.48,330.46,2.32,4.63,0],["FL2333",380.49,332.08,6.95,8.5,0],["C2523",380.16,351.95,4.63,2.32,0],["C2524",380.38,344.89,4.63,2.32,0],["R2512",380.25,348.41,4.63,2.32,0],["C2311",380.95,338.87,4.63,2.32,0],["FL2513",382.02,358.75,6.95,8.5,0],["C2511",372.48,357.05,2.32,4.63,0],["C2583",375.25,370.87,2.32,4.63,0],["C2582",380.41,365.56,4.63,2.32,0],["R2535",380.43,369.09,4.63,2.32,0],["C2522",376.31,379.6,4.63,2.32,0],["C2521",376.33,376.01,4.63,2.32,0],["C2564",376.72,385.24,4.63,2.32,0],["C2536",382.57,390.01,4.63,2.32,0],["R2528",375.2,391.47,2.32,4.64,0],["FL2510",377.1,403.35,8.5,6.95,0],["C2535",383.81,402.46,2.32,4.63,0],["C2565",376.34,397.12,4.63,2.32,0],["R2531",383.84,395.69,2.32,4.63,0],["C6021",385.42,424.98,4.63,2.32,0],["C6022",384.45,430.11,8.88,5.02,0],["TP2203",372.8,423.22,1.8,1.8,0],["TP2201",378.18,423.64,1.8,1.8,0],["C3866",382.26,453.49,2.47,4.79,0],["C5106",387.25,451.07,4.63,8.5,0],["R3133",384.37,472.17,4.63,2.32,0],["C5105",387.14,463.28,4.63,8.5,0],["R4706",384.33,475.78,4.63,2.32,0],["R3301",384.45,483.38,4.63,2.32,0],["R3302",384.53,487.95,4.63,2.32,0],["R3303",384.53,491.62,4.63,2.32,0],["C3988",384.06,479.43,4.79,2.47,0],["R3304",384.53,495.28,4.63,2.32,0],["C5100",384.53,498.95,4.79,2.47,0],["C3981",384.53,502.81,4.79,2.47,0],["RT4204",386.74,507.12,4.63,2.32,0],["TP6004",388.77,514.55,1.8,1.8,0],["TP3104",372.92,533.92,1.8,1.8,0],["TP3102",381.54,533.63,1.8,1.8,0],["TP3101",382.84,529.42,1.8,1.8,0],["C6406",384.63,544.85,13.13,6.95,0],["C6408",390.04,531.89,6.95,13.13,0],["C6438",372.23,544.39,6.18,12.36,0],["TP3103",377.22,533.91,1.8,1.8,0],["TP2402",378.63,537.92,1.8,1.8,0],["R6414",381.54,569.59,4.63,2.32,0],["L6403",387.25,557.94,12.36,15.45,0],["C6416",389.81,575.7,13.13,6.95,0],["RT4205",372.13,271.91,4.63,2.32,0],["R3215",364.65,286.24,4.63,2.32,0],["R3214",364.65,289.75,4.63,2.32,0],["R3226",364.65,282.72,4.63,2.32,0],["R3227",364.65,279.21,4.63,2.32,0],["R6210",364.65,293.27,4.63,2.32,0],["R6209",366.04,308.12,2.32,4.63,0],["C6243",374.05,314.7,7.72,3.86,0],["C2712",351.99,334.86,1.54,3.09,0],["C2356",369.38,327.25,4.63,2.32,0],["C2300",360.39,334.59,4.63,2.32,0],["C6251",365.98,315.09,2.32,4.64,0],["R2300",362.08,327.31,4.63,2.32,0],["R2333",360.51,330.99,4.63,2.32,0],["U2300",367.6,336.32,5.41,8.5,0],["R2511",365.33,347.53,7.72,3.86,0],["C2500",365.42,353.28,8.5,4.63,0],["RT2402",358.28,348.98,2.32,4.63,0],["L2303",360.58,340.61,4.63,2.32,0],["C2517",358.6,358.6,4.63,2.32,0],["C2518",366.87,358.87,5.1,2.78,0],["U2500",360.94,377.2,23.17,30.89,0],["C2574",355.98,395.28,4.63,2.32,0],["L2507",357.33,402.96,2.32,4.63,0],["C2576",369.51,396.98,2.32,4.63,0],["C2515",365.08,396.7,2.32,4.63,0],["C2513",361.16,396.68,2.78,5.1,0],["C3995",354.44,430.66,8.88,5.02,0],["R3124",358.41,533.22,4.63,2.32,0],["TP3109",364.04,533.71,1.8,1.8,0],["TP3108",368.5,533.77,1.8,1.8,0],["C3853",353.13,534.57,2.47,4.79,0],["C6459",364.22,544.35,6.18,12.36,0],["U6401",368.63,561.33,15.99,15.99,0],["C6418",373.1,575.75,13.13,6.95,0],["C6423",356.37,574.37,13.13,6.95,0],["C6030",334.63,312.71,4.63,2.32,0],["R6025",339.82,310.88,2.32,4.63,0],["J6202",353.83,307.79,16,9,0],["C2714",337.55,332.88,3.09,1.55,0],["C2713",339.79,335.97,3.09,1.54,0],["C2717",349.97,330.96,3.09,1.55,0],["C2704",341.79,329.71,2.32,4.63,0],["R2704",345.33,329.03,2.32,4.63,0],["R6069",334.6,316.31,4.63,2.32,0],["C2705",350.74,327.49,5.1,2.78,0],["C2703",347.28,335.75,5.1,2.78,0],["C2715",333.53,340.32,3.09,1.54,0],["R2520",342.14,347.23,4.63,2.32,0],["R2519",341.94,352.67,4.63,2.32,0],["R2525",340.76,340.65,2.32,4.63,0],["R2523",345.88,341.72,4.63,2.32,0],["R2524",351.16,340.94,2.32,4.63,0],["R2521",349.91,349.7,2.32,4.63,0],["L2504",341.96,375.53,4.64,2.32,0],["L2505",341.89,369.98,4.63,2.32,0],["L2501",341.59,364.52,4.63,2.32,0],["R2522",340.37,359.4,2.32,4.63,0],["R2502",345.47,357.85,4.63,2.32,0],["L2500",342.38,381,4.63,2.32,0],["L2508",346.71,393.93,2.32,4.63,0],["C2419",341.21,385.6,4.63,2.32,0],["C2596",346.72,387.06,2.32,4.63,0],["L2506",340.04,393.12,2.32,4.64,0],["C2726",332.34,397.4,3.09,1.55,0],["C2725",332.44,400.11,3.09,1.55,0],["C2579",333.4,404.86,2.32,4.63,0],["C2578",337.32,404.7,2.32,4.63,0],["C2519",338.36,398.72,4.63,2.32,0],["S2505",348.79,403.21,7.72,7.72,0],["C4808",339.39,430.15,8.11,5.02,0],["R3129",331.69,430.22,2.32,4.63,0],["C3705",347.05,430.93,2.47,4.79,0],["C6430",346.12,541.92,13.13,6.95,0],["C5523",334.22,543.53,4.63,2.32,0],["C3706",347.06,534.22,2.47,4.79,0],["C3710",337.14,534.4,2.78,5.1,0],["C3712",333.06,534.4,2.78,5.1,0],["TP6001",331.3,539.66,1.8,1.8,0],["L6404",351.55,567.26,7.72,3.86,0],["C5505",332.76,553.86,6.95,13.13,0],["L6402",348.79,555.27,19.31,15.45,0],["C2200",311.88,314.46,2.32,4.63,0],["C6031",327.77,312.72,4.63,2.32,0],["L6007",320.96,312.71,4.64,2.32,0],["C2731",324.74,335.81,5.1,2.78,0],["C2727",331.67,333.09,5.1,2.78,0],["C2721",325.82,331.41,1.54,3.09,0],["C2718",320.15,331.39,1.55,3.09,0],["C2724",322.88,331.39,1.55,3.09,0],["R2413",314.84,330.05,3.09,1.55,0],["C6032",327.73,316.32,4.63,2.32,0],["R6024",320.98,316.32,4.63,2.32,0],["C2710",333.58,328.07,8.5,4.63,0],["C2711",315.85,340,3.09,1.54,0],["C2719",319.89,338.89,1.54,3.09,0],["C2619",311.99,339.6,1.55,3.09,0],["R2711",332.15,336.87,4.63,2.32,0],["C2729",316.55,335.3,2.78,5.1,0],["C2707",324.69,339.81,5.1,2.78,0],["C2709",313.4,405.15,3.09,1.55,0],["C2723",323.42,404.52,1.55,3.09,0],["C2720",323.49,397.82,3.09,1.55,0],["C2730",328.54,405.82,3.09,1.55,0],["C2722",323.49,400.59,3.09,1.55,0],["C2403",315.41,399.37,2.32,4.63,0],["R2406",319.07,399.32,2.32,4.64,0],["C2716",327.74,399.26,2.78,5.1,0],["C3868",323.69,430.11,2.47,4.79,0],["C3709",317.39,429.99,2.47,4.79,0],["U3100",325.66,482.51,108.13,95.77,0],["TP4204",323.98,534.01,1.8,1.8,0],["R3130",328.28,534.26,2.32,4.63,0],["C3708",320.09,534.18,2.47,4.79,0],["TP6006",318.22,543.4,1.8,1.8,0],["TP6003",328.66,543,1.8,1.8,0],["TP6002",324.17,541.27,1.8,1.8,0],["C5506",315.27,555.53,6.95,13.13,0],["C5507",324.05,553.8,6.95,13.13,0],["C2202",301.02,314.3,2.32,4.64,0],["C2203",304.67,314.3,2.32,4.64,0],["C2213",295.78,312.6,4.63,2.32,0],["R2202",308.29,314.3,2.32,4.64,0],["C2615",292.54,331.88,1.54,3.09,0],["R2601",299.69,332.08,1.55,3.09,0],["R2414",310.91,331.2,1.55,3.09,0],["R2401",308.06,331.22,1.55,3.09,0],["C2205",295.74,316.17,4.63,2.32,0],["C2622",295.93,331.29,2.78,5.1,0],["C2621",304.14,331.05,2.78,5.1,0],["R2621",301.66,337.55,1.54,3.09,0],["R2612",298.9,337.55,1.54,3.09,0],["C2706",295.4,338.3,2.78,5.1,0],["C2708",305.72,338.35,2.78,5.1,0],["U2400",311.13,368.94,52.91,52.91,0],["C2618",297.44,398.93,1.54,3.09,0],["R2419",294.35,398.93,1.55,3.09,0],["C2728",307.37,405.15,4.63,2.32,0],["TP2406",298.63,404.31,1.8,1.8,0],["TP2405",304.26,398.76,1.8,1.8,0],["TP2404",308.47,398.12,1.8,1.8,0],["TP2403",293.21,404.71,1.8,1.8,0],["C3704",302.96,429.83,2.47,4.79,0],["C3711",309.42,429.83,2.78,5.1,0],["TP3106",297.17,533.86,1.8,1.8,0],["C4807",312.74,535.23,8.11,5.02,0],["C5522",303.08,543.51,2.32,4.63,0],["C5521",299.52,543.53,2.32,4.63,0],["R3128",292.78,534.52,2.32,4.63,0],["C3854",301.3,536.44,2.47,4.79,0],["C3703",305.27,534.77,2.47,4.79,0],["C5503",310.16,543.81,8.88,5.02,0],["TP3111",297.26,538.09,1.8,1.8,0],["R5504",303.55,575.88,2.32,4.63,0],["R5503",307.09,575.9,2.32,4.63,0],["C2218",290.54,314.31,2.32,4.63,0],["C2217",283.31,314.35,2.32,4.63,0],["C2216",279.39,314.35,2.32,4.63,0],["C2215",275.74,314.26,2.32,4.63,0],["C2211",272.2,314.32,2.32,4.64,0],["R2206",287,314.31,2.32,4.63,0],["C2616",282.98,333.73,3.09,1.55,0],["C2600",278.79,330.65,8.5,4.6,-45],["C2614",288.22,329.85,4.63,8.5,0],["C2702",291.38,338.62,2.78,5.1,0],["C2701",287.34,338.65,2.78,5.1,0],["C2625",276.7,344.04,5.1,2.78,0],["C2610",275.87,348.04,5.1,2.78,0],["C2609",283.34,338.4,2.78,5.1,0],["C2612",277.91,353.03,8.5,4.63,0],["C2623",282,361.47,2.78,5.1,0],["C2608",282,368.42,2.32,4.63,0],["C3601",280.5,375.1,4.63,2.32,0],["C2604",277.75,361.47,2.78,5.1,0],["C2607",277.75,368.42,2.78,5.1,0],["C2405",280.5,385.64,4.63,2.32,0],["C2406",280.5,382.13,4.63,2.32,0],["C3602",280.5,378.61,4.63,2.32,0],["R2410",280.5,392.67,4.63,2.32,0],["R2411",280.5,389.16,4.63,2.32,0],["TP4209",273.18,380.96,1.8,1.8,0],["R2408",287.02,400.86,3.09,1.55,0],["R2416",291.27,398.93,1.55,3.09,0],["R2415",287.02,397.77,3.09,1.55,0],["R2407",287.84,404.58,4.63,2.32,0],["TP2400",281.45,399.16,1.8,1.8,0],["R3123",289.55,431.59,4.63,2.32,0],["TP3105",287.82,423.06,1.8,1.8,0],["TP1611",271.67,428.57,1.8,1.8,0],["C3101",287.55,533.29,4.63,2.32,0],["C5610",284.52,538.91,4.63,2.32,0],["C5518",288.66,543.87,8.88,5.02,0],["C5605",278.31,534.08,8.5,4.63,0],["C5603",275.49,540.85,8.5,4.63,0],["U5503",297.29,558.47,25.73,21.5,0],["C5514",279.16,560.57,6.95,13.13,0],["C5509",276.23,571.16,4.63,2.32,0],["C5504",293.37,575.73,13.13,6.95,0],["RT5501",277.93,576.6,2.32,4.63,0],["C5511",282.51,575.09,4.25,8.11,0],["R2620",268.92,349.36,4.64,2.32,0],["C2601",274.95,338.99,8.5,4.63,0],["C2613",270.71,354.58,2.78,5.1,0],["C2620",270.53,373.98,5.1,2.78,0],["R2602",264.23,362.63,3.09,1.55,0],["R2428",264.23,366.11,3.09,1.55,0],["R2427",264.23,369.2,3.09,1.55,0],["R2409",264.23,375.38,3.09,1.55,0],["R2418",264.23,372.29,3.09,1.55,0],["R2613",264.23,359.54,3.09,1.55,0],["C2605",271.16,365.66,4.63,2.32,0],["C2624",266.52,354.64,2.47,4.79,0],["C2611",270.07,359.81,5.1,2.78,0],["C2606",271.15,369.46,5.1,2.78,0],["R2417",264.23,378.46,3.09,1.55,0],["TP2401",265.2,382.07,1.8,1.8,0],["R1609",262.16,412.94,4.63,2.32,0],["R1608",262.1,416.59,4.63,2.32,0],["R1612",262.03,432.39,4.63,2.32,0],["C1763",269.04,420.36,4.79,2.47,0],["C1754",262.19,420.33,4.79,2.47,0],["TP1615",266.38,428.9,1.8,1.8,0],["TP1614",261.31,424.19,1.8,1.8,0],["TP1610",265.91,424.55,1.8,1.8,0],["C1601",261.88,452.09,4.63,2.32,0],["C1766",262.1,447.88,4.79,2.47,0],["C1764",262.1,443.8,4.79,2.47,0],["C1762",262.08,436.39,4.79,2.47,0],["C1760",262.08,440.07,4.79,2.47,0],["C3605",262.04,473.59,4.63,2.32,0],["C3604",261.91,469.83,4.63,2.32,0],["C3603",261.86,466.27,4.63,2.32,0],["C1604",261.88,459.11,4.63,2.32,0],["C1603",261.88,462.63,4.63,2.32,0],["C1602",261.88,455.6,4.63,2.32,0],["R3134",269.02,465.14,2.32,4.63,0],["C3606",262.07,477.11,4.63,2.32,0],["R3126",268.68,479.26,2.32,4.63,0],["R1615",262.1,481.12,4.63,2.32,0],["C1774",261.76,485.85,4.79,2.47,0],["C1750",255,485.85,4.79,2.47,0],["TP5601",268.6,486.99,1.8,1.8,0],["C5601",267.76,508.68,2.47,4.79,0],["TP7307",268.6,500.79,6,6,0],["TP3303",268.53,495.99,1.8,1.8,0],["C5606",267.76,515.48,2.32,4.63,0],["C5609",267.74,529.77,2.47,4.79,0],["C5608",267.76,522.22,2.47,4.79,0],["C5502",274.43,548.28,13.13,6.95,0],["C5604",269.55,535.25,4.63,2.32,0],["C5607",267.75,540.8,2.47,4.79,0],["C5517",270.34,560.57,6.95,13.13,0],["C5524",269.05,571.13,4.63,2.32,0],["C5513",270.84,576.06,8.5,4.63,0],["C0529",236.03,369.12,3.09,1.54,0],["C0535",238.34,381.02,2.32,4.63,0],["L0537",235.28,387.87,2.32,4.63,0],["R1611",247.34,405.91,4.63,2.32,0],["C1773",254.11,405.88,4.79,2.47,0],["C1748",240.58,405.93,4.79,2.47,0],["TP1613",249.74,485.74,1.8,1.8,0],["TP1612",245.37,485.74,1.8,1.8,0],["TP1607",241.09,485.71,1.8,1.8,0],["L1100",224.23,343.67,1.54,3.09,0],["C1104",220.73,337.72,3.09,1.55,0],["C1106",215.63,337.73,3.09,1.55,0],["C1103",224.23,348.69,1.54,3.09,0],["C1109",230.07,355.4,3.09,1.55,0],["L1112",225.44,360.95,3.09,1.55,0],["C0517",221.82,365.62,1.54,3.09,0],["C0528",225.84,369.18,3.09,1.55,0],["C0508",217.88,367.65,3.09,1.55,0],["C0584",217.91,361.39,3.09,1.55,0],["C1175",224.22,357.05,1.54,3.09,0],["C0543",221.82,368.09,1.54,3.09,0],["S0501",233.72,373.84,8.5,5.41,0],["FL0528",232.65,362.4,6.95,8.5,0],["L0566",230.84,369.1,3.09,1.55,0],["L0565",224.69,365.23,1.55,3.09,0],["FL0525",218.22,381.05,15.45,19.31,0],["C0536",229.43,380.24,2.32,4.63,0],["C0537",229.95,385.96,4.63,2.32,0],["C1784",227.18,405.92,4.79,2.47,0],["C1780",233.83,405.8,4.79,2.47,0],["C1779",220.28,405.8,4.79,2.47,0],["R6401",233.54,485.66,4.63,2.32,0],["C1711",219.12,485.71,4.79,2.47,0],["C1710",225.99,485.71,4.79,2.47,0],["TP1602",213.85,485.83,1.8,1.8,0],["L1176",199.62,350.53,3.09,1.54,0],["L1101",194.92,346.75,3.09,1.54,0],["C1102",199.9,346.76,3.09,1.55,0],["C1105",210.28,337.67,3.09,1.55,0],["C1107",205.31,337.67,3.09,1.54,0],["C1157",195.64,350.89,1.54,3.09,0],["C0554",196.34,354.76,3.09,1.55,0],["C0553",193.87,354.76,3.09,1.55,0],["C0412",199.46,343.34,3.09,1.55,0],["L0419",199.46,340.31,3.09,1.55,0],["L0508",196.13,357.56,3.09,1.54,0],["C0542",207.41,371.79,1.55,3.09,0],["C0594",200.79,373.82,3.09,1.55,0],["S0502",212.19,364.86,5.41,8.5,0],["C0523",198.32,373.82,3.09,1.54,0],["C0533",194.1,375.03,1.54,3.09,0],["C0534",207.41,369.32,1.55,3.09,0],["L0511",204.45,369.33,1.55,3.09,0],["FL0527",196.67,365.71,8.5,11.58,0],["L0564",208,378.72,1.54,3.09,0],["L0543",200.79,376.79,3.09,1.54,0],["C0539",208.01,383.72,1.55,3.09,0],["C0505",197.94,389.66,3.09,1.55,0],["FL0512",201.88,383.09,6.95,8.5,0],["L0501",208.02,388.69,1.54,3.09,0],["L0542",203,389.64,3.09,1.55,0],["R1614",193.83,406.67,1.55,3.09,0],["C1783",213.59,405.82,4.79,2.47,0],["C1778",206.81,405.75,4.79,2.47,0],["C1749",199.83,405.84,4.79,2.47,0],["U1601",227.13,445.51,61.02,74.15,0],["TP1606",193.47,444.04,1.8,1.8,0],["C1755",204.05,485.61,4.79,2.47,0],["C1747",197.2,485.59,4.79,2.47,0],["TP1601",209.51,485.83,1.8,1.8,0],["C1136",183.2,350.83,3.09,1.55,0],["C1137",188.26,350.84,3.09,1.54,0],["C1129",179.56,342.99,1.54,3.09,0],["C1131",179.57,337.99,1.55,3.09,0],["C1142",188.24,348.02,3.09,1.55,0],["C1135",176.54,337.99,1.55,3.09,0],["C0418",182.47,343.69,1.54,3.09,0],["C1162",188.29,353.67,3.09,1.55,0],["FL0406",191.68,340.51,8.5,6.95,0],["C0419",182.47,341.22,1.54,3.09,0],["C1139",183.22,348.03,3.09,1.55,0],["L1110",173.74,338.03,1.54,3.09,0],["C1133",176.54,342.99,1.55,3.09,0],["L1107",173.73,342.99,1.54,3.09,0],["L0418",185.19,341.2,1.55,3.09,0],["L1160",183.15,353.68,3.09,1.55,0],["C1146",183.15,356.61,3.09,1.55,0],["C1125",173.21,371.13,1.55,3.09,0],["C0552",187.51,366.75,1.54,3.09,0],["C1119",181.1,369.02,1.55,3.09,0],["C1121",184.46,363.41,1.54,3.09,0],["C0551",187.51,369.22,1.54,3.09,0],["C1141",188.3,356.56,3.09,1.54,0],["L0529",191.37,375.06,1.54,3.09,0],["C1114",177.14,373.28,1.55,3.09,0],["C1118",181.65,363.46,1.54,3.09,0],["C1120",183.07,359.48,3.09,1.55,0],["L0554",190.27,366.76,1.54,3.09,0],["L0534",191.54,384.48,1.54,3.09,0],["L0589",174.63,381.17,1.54,3.09,0],["C0540",191.54,382.01,1.55,3.09,0],["C0545",177.46,380.35,1.55,3.09,0],["L0586",173.06,376.2,1.55,3.09,0],["L0574",176.51,386.79,3.09,1.54,0],["C0502",177.46,382.82,1.55,3.09,0],["FL0523",184.81,376,8.5,6.95,0],["L0562",176.54,389.54,3.09,1.55,0],["R1613",191.01,406.65,1.54,3.09,0],["C1782",192.7,411.58,4.79,2.47,0],["C1742",192.65,415.28,4.79,2.47,0],["C1741",192.65,418.95,4.79,2.47,0],["C1829",190.67,425.44,8.88,5.02,0],["C1827",190.81,431.82,8.88,5.02,0],["C1815",186.57,416.41,4.63,8.5,0],["C1770",192.14,454.37,4.79,2.47,0],["C1777",191.97,463.47,4.79,2.47,0],["C1776",192.03,467.34,4.79,2.47,0],["C1769",192.09,458.47,4.79,2.47,0],["TP1609",185.53,471.12,1.8,1.8,0],["R1310",190.71,482.96,3.09,1.55,0],["R1311",190.71,486.04,3.09,1.55,0],["C0131",190.14,479.2,4.79,2.47,0],["R0123",185.03,475.14,4.63,2.32,0],["U0102",182.39,482.48,7.72,7.72,0],["U5600",214.83,533.37,100.41,88.82,0],["C1158",155.31,344.02,3.09,1.55,0],["L1150",160.25,343.82,3.09,1.55,0],["L1151",156.91,349.62,3.09,1.54,0],["C1150",156.89,352.36,3.09,1.54,0],["C1110",169.56,338.2,3.09,1.54,0],["C1153",152.95,350.59,1.54,3.09,0],["C1159",155.33,346.74,3.09,1.54,0],["C1147",164.09,343.06,1.54,3.09,0],["C1144",166.79,342.17,1.55,3.09,0],["C1149",156.85,355.21,3.09,1.55,0],["L1104",169.52,342.29,1.54,3.09,0],["C1174",158.12,359.32,1.54,3.09,0],["C1124",173.45,367.27,3.09,1.54,0],["C1122",166.43,368.1,1.55,3.09,0],["C1123",169.17,368.08,1.54,3.09,0],["L0582",156.57,369.2,3.09,1.54,0],["C0571",164.25,371.96,3.09,1.55,0],["C1145",160.88,368.14,1.54,3.09,0],["C1130",158.05,364.68,1.54,3.09,0],["C1155",156.77,357.97,3.09,1.55,0],["L1111",153.97,360.82,3.09,1.55,0],["C1143",163.68,368.12,1.55,3.09,0],["C1128",155.12,364.69,1.54,3.09,0],["C0574",159.17,372,3.09,1.55,0],["L0576",169.25,371.96,3.09,1.55,0],["U1101",169.92,355.55,19.31,19.31,0],["C0562",171.11,389.21,3.09,1.55,0],["L0578",171.11,392.05,3.09,1.55,0],["C0580",170.73,383.54,3.09,1.54,0],["C0570",171.11,386.38,3.09,1.54,0],["C0572",171.11,394.89,3.09,1.55,0],["C0576",170.21,376.19,1.55,3.09,0],["L0567",162.68,410.68,3.09,1.55,0],["L0584",162.1,406.67,1.55,3.09,0],["L0588",165,406.67,1.54,3.09,0],["C0582",158.18,400.85,3.09,1.55,0],["C1231",163.12,414.31,4.63,2.32,0],["C1230",168.25,411.43,2.32,4.64,0],["C1235",159.56,414.31,4.63,2.32,0],["C1229",168.25,407.88,2.32,4.63,0],["C0575",162.1,401.65,1.55,3.09,0],["C0577",165,401.65,1.54,3.09,0],["C1402",166.92,426.74,5.1,2.78,0],["R1465",168.41,432.23,2.32,4.63,0],["R1420",164.04,431.92,2.32,4.63,0],["C1434",165.93,447.54,5.1,2.78,0],["C1404",157.75,445.19,2.78,5.1,0],["C1403",157.97,452.54,2.78,5.1,0],["C1406",152.61,453.86,1.54,3.09,0],["C1405",158.63,437.22,1.54,3.09,0],["R1417",166.09,443.14,4.63,2.32,0],["C1816",165.48,438.38,8.5,4.63,0],["L1301",155.18,461.68,3.09,1.54,0],["C1456",166.2,457.34,5.1,2.78,0],["C1414",154.36,457.96,3.09,1.55,0],["R1459",166.2,461.2,4.63,2.32,0],["R0122",173.95,486.01,4.63,2.32,0],["C0130",174.15,481.95,4.79,2.47,0],["TP1617",160.75,506.18,1.8,1.8,0],["TP1605",160.73,510.45,1.8,1.8,0],["TP1604",160.73,514.7,1.8,1.8,0],["TP5703",160.73,527.44,1.8,1.8,0],["TP5702",160.73,531.69,1.8,1.8,0],["TP5602",160.73,523.19,1.8,1.8,0],["TP1603",160.73,518.95,1.8,1.8,0],["TP5704",160.73,535.94,1.8,1.8,0],["TP5701",160.73,540.19,1.8,1.8,0],["J6005",139.11,284.62,16,9,0],["J6006",139.11,297.75,16,9,0],["C1151",151.51,355.28,3.09,1.55,0],["L0505",138.84,354.85,1.55,3.09,0],["C0589",151.48,345.48,1.54,3.09,0],["L0594",142.97,353.83,3.09,1.54,0],["FL0502",143.47,347.31,11.58,8.5,0],["L0503",142.86,356.8,3.09,1.54,0],["L0598",145.89,371.08,1.54,3.09,0],["L0580",149.93,366.67,3.09,1.54,0],["C1156",151.19,358.05,3.09,1.55,0],["L0509",140.19,371.19,1.54,3.09,0],["C0541",142.89,371.19,1.54,3.09,0],["C0573",151.38,371.05,1.54,3.09,0],["C0595",148.6,371.08,1.55,3.09,0],["L0523",137.1,380.5,1.54,3.09,0],["L0531",137.16,386.62,1.54,3.09,0],["C0550",137.17,393.09,1.54,3.09,0],["C0514",134.43,392.86,1.55,3.09,0],["C0561",134.37,386.54,1.55,3.09,0],["C0504",134.38,380.5,1.54,3.09,0],["U0506",153.47,386.4,28.58,24.72,0],["C0549",135.33,397.11,3.09,1.55,0],["C0531",135.33,399.94,3.09,1.55,0],["C1115",140.48,400.83,3.09,1.55,0],["C1111",145.37,409.15,1.54,3.09,0],["L0599",153.16,400.85,3.09,1.55,0],["C2333",133.56,404.63,2.32,4.63,0],["C1218",149.37,413.24,2.32,4.63,0],["C1217",148.82,405.94,2.32,4.63,0],["C1219",151.34,415.21,4.63,2.32,0],["C1216",148.82,402.39,2.32,4.63,0],["S1100",140.55,407.22,5.41,8.5,0],["C1407",153.47,433.39,5.1,2.78,0],["C1453",133.88,420,3.09,1.54,0],["C1459",138.08,418.8,1.55,3.09,0],["C1410",142.02,419.73,3.09,1.55,0],["R1430",133.92,417.22,3.09,1.55,0],["R1409",140.87,415.9,1.54,3.09,0],["C1446",153.56,450.02,3.09,1.55,0],["C1445",153.48,442.23,3.09,1.54,0],["C1411",153.5,439.44,3.09,1.54,0],["R1440",152.46,446.12,1.54,3.09,0],["R1403",153.5,436.74,3.09,1.55,0],["C1309",151.31,463.05,1.54,3.09,0],["C1460",134.89,479.28,1.54,3.09,0],["C1454",137.91,479.28,1.54,3.09,0],["C1415",140.96,479.28,1.55,3.09,0],["C1425",136.07,483.22,3.09,1.55,0],["R1410",143.73,479.29,1.55,3.09,0],["C0636",142.28,506.54,2.32,4.63,0],["L0613",138.48,509.79,2.32,4.63,0],["C0621",140.65,532.5,4.63,2.32,0],["C0620",140.65,528.95,4.63,2.32,0],["R0602",140.65,525.4,4.63,2.32,0],["C0616",142.22,513.39,2.32,4.63,0],["C0623",140.61,541.24,4.63,2.32,0],["C0625",140.62,537.2,4.64,2.32,0],["C0617",140.79,550.55,4.63,2.32,0],["L0610",140.78,546.42,4.63,2.32,0],["R0601",139.3,567.06,2.32,4.63,0],["C0627",139.3,560.33,2.32,4.63,0],["L0633",140.78,554.43,4.64,2.32,0],["C0626",139.28,574,2.32,4.63,0],["A0142",116.17,273.44,4.63,2.32,-105],["A0107",115.7,286.04,1.55,3.09,0],["C0193",121.87,278.79,4.63,2.32,45],["A0148",125.77,285.33,2.32,4.63,0],["A0187",125.77,291.97,2.32,4.63,0],["L0156",120.42,284.87,4.63,2.32,0],["L0127",116.5,299.57,2.32,4.63,0],["A0106",125.93,304.64,4.64,2.32,0],["C0137",121.13,299.57,2.32,4.63,0],["A0141",125.77,298.62,2.32,4.64,0],["C0827",130.85,319.08,2.32,4.63,0],["C0819",129.47,332.7,4.63,2.32,0],["C0826",130.86,326.25,2.32,4.63,0],["L0803",122.52,332.7,4.63,2.32,0],["L0804",117.1,334.44,2.32,4.63,0],["FL2104",121.88,349.11,15.45,19.31,0],["C2120",122.51,336.49,4.63,2.32,0],["C2121",126.06,336.49,4.63,2.32,0],["S0810",121.25,368.32,8.5,8.5,0],["C0830",128.07,361.82,1.55,3.09,0],["C0829",128.56,367.69,1.55,3.09,0],["R0808",117.88,361.4,4.63,2.32,0],["L0839",124.09,361.43,3.09,1.55,0],["L0415",126.51,383.07,1.54,3.09,0],["L0532",131.25,387.28,1.55,3.09,0],["L0533",130.37,381.89,3.09,1.54,0],["C2302",123.03,391.92,4.63,2.32,0],["C2306",117.44,391.45,2.32,4.63,0],["C2399",129.69,392.43,4.63,2.32,0],["FL0405",116.53,384.05,8.5,6.95,0],["C0410",125.08,386.98,3.09,1.55,0],["L0416",123.74,383.09,1.55,3.09,0],["C2301",126.05,408.26,2.32,4.63,0],["C2334",118.76,410,4.63,2.32,0],["C2397",119.05,396.59,4.63,2.32,0],["L2302",129.89,408.23,2.32,4.63,0],["FL2300",127.42,399.34,6.95,8.5,0],["FL2301",118.84,403.31,6.95,8.5,0],["C1470",124.28,418.8,1.55,3.09,0],["C1443",121.5,418.83,1.55,3.09,0],["C1422",127.06,418.8,1.55,3.09,0],["C1431",129.84,418.8,1.55,3.09,0],["C1462",113.19,418.87,1.55,3.09,0],["C1423",116.05,418.87,1.54,3.09,0],["R1438",118.76,418.87,1.55,3.09,0],["C1461",123.47,479.33,1.55,3.09,0],["C1401",126.17,479.33,1.55,3.09,0],["C1442",121.14,483.16,3.09,1.55,0],["C1471",129.22,479.28,1.55,3.09,0],["C1432",132.07,479.28,1.55,3.09,0],["C1424",115.26,479.25,1.55,3.09,0],["C1455",118.02,479.28,1.55,3.09,0],["C1408",120.77,479.33,1.55,3.09,0],["C1463",115.78,483.15,3.09,1.55,0],["R1431",126.09,483.16,3.09,1.55,0],["R1439",131.03,483.22,3.09,1.55,0],["C0635",115.23,509.04,2.32,4.63,0],["C0632",120.93,510.62,4.64,2.32,0],["C0618",120.93,507,4.64,2.32,0],["L0611",120.93,503.33,4.64,2.32,0],["L0635",120.91,499.63,4.63,2.32,0],["C0653",120.78,578.6,4.63,2.32,0],["C0642",129.94,576.9,2.32,4.63,0],["L0601",115.57,576.82,2.32,4.63,0],["L0636",126.42,576.9,2.32,4.63,0],["L0602",120.78,575.05,4.63,2.32,0],["C0103",94.58,259.48,2.32,4.63,0],["A0165",98.02,293.1,1.55,3.09,0],["A0160",105.97,290.5,4.63,2.32,0],["A0164",111.33,289.19,2.32,4.63,0],["J0146",106.07,280.66,16,9,-20],["C0126",97.47,300.75,3.09,1.54,0],["C0127",97.47,297.97,3.09,1.55,0],["C0176",99.06,305.49,4.64,2.32,0],["A0162",106.54,305.49,4.63,2.32,0],["A0163",114.88,305.49,4.63,2.32,0],["C0805",104.83,326.26,4.63,2.32,0],["C0806",104.8,329.93,4.63,2.32,0],["C0807",104.79,322.54,4.63,2.32,0],["C0828",95.27,317.1,2.32,4.63,0],["L0813",103,317.1,2.32,4.63,0],["L0815",99.13,317.1,2.32,4.63,0],["FL0803",106.94,337.92,8.5,10.81,0],["C0825",102.91,351.37,1.55,3.09,0],["C0831",102.91,353.84,1.55,3.09,0],["C0818",109.8,345.44,3.09,1.55,0],["C2123",111.52,354.28,2.32,4.63,0],["L0801",96.92,354.91,4.63,2.32,0],["L2123",110.3,348.79,4.63,2.32,0],["C2126",109.55,352.31,4.63,2.32,0],["C0820",102.9,346.3,1.55,3.09,0],["L0806",105.62,346.28,1.55,3.09,0],["U2102",105.34,363.78,6.18,12.36,0],["L2136",113.34,368.12,3.09,1.54,0],["C2124",112.26,361.78,1.55,3.09,0],["R2105",98.15,363.31,1.55,3.09,0],["C2125",112.26,364.25,1.55,3.09,0],["L0519",95.02,381.58,3.09,1.55,0],["C0519",103.35,385.81,1.55,3.09,0],["C0411",107.46,383.62,1.55,3.09,0],["S0503",97.02,386.38,8.5,5.41,0],["C0415",107.46,386.09,1.55,3.09,0],["C0501",107.15,390.93,3.09,1.54,0],["C0507",100,381.58,3.09,1.55,0],["C0532",95.14,391.1,3.09,1.55,0],["L0417",110.27,386.18,1.55,3.09,0],["L0527",95.14,393.88,3.09,1.55,0],["L0553",112.15,390.89,3.09,1.54,0],["L0550",112.15,405.04,1.54,3.09,0],["L0452",98.72,407.54,1.54,3.09,0],["L0512",102.1,404.92,1.55,3.09,0],["L2306",111.24,410,4.63,2.32,0],["FL0511",96.26,400.17,6.95,8.5,0],["L0552",104.99,404.92,1.55,3.09,0],["L0551",109.33,405.04,1.55,3.09,0],["FL0507",107.09,397.58,11.58,8.5,0],["C1444",96.23,418.39,1.55,3.09,0],["C1449",99.13,416.63,1.55,3.09,0],["C1457",104.62,418.89,1.55,3.09,0],["C1448",107.67,418.89,1.54,3.09,0],["C1409",110.39,418.87,1.55,3.09,0],["R1455",101.88,418.89,1.55,3.09,0],["U1301",113.6,449.11,71.21,53.99,0],["C1419",94.62,479.3,1.55,3.09,0],["C1458",97.47,479.3,1.55,3.09,0],["C1452",100.52,479.23,1.55,3.09,0],["C1421",103.38,479.23,1.55,3.09,0],["C1469",106.41,479.11,1.55,3.09,0],["C1430",109.23,479.11,1.55,3.09,0],["C1412",112.06,479.11,1.55,3.09,0],["R1456",110.82,483.15,3.09,1.55,0],["C0619",109.75,507.34,4.63,2.32,0],["L0607",108.52,501.01,2.32,4.63,0],["C0611",113.86,499.52,4.63,2.32,0],["L0615",109.75,511.01,4.63,2.32,0],["FL0601",100.31,504.95,10.81,13.9,0],["U0600",113.47,543.04,46.34,58.7,0],["C0608",108.54,576.82,2.32,4.63,0],["C0643",99.35,578.23,4.63,2.32,0],["C0631",93.48,576.33,2.32,4.63,0],["L0604",105.03,576.82,2.32,4.63,0],["L0600",112.06,576.82,2.32,4.63,0],["C0156",90.93,273.91,2.32,4.63,30],["C0142",91,259.48,2.32,4.63,0],["L0102",95.58,270.23,4.63,2.32,30],["J0145",82.49,264.54,16,9,-90],["A0140",76.92,277.38,4.63,2.32,45],["A0157",84.37,286.08,2.32,4.63,0],["C0106",94.43,275.87,2.32,4.63,30],["A0145",90.07,280.89,4.63,2.32,0],["A0105",88.23,292.98,2.32,4.63,0],["L0103",83.38,280.93,4.63,2.32,0],["A0155",94.31,286.21,4.63,2.32,45],["A0156",88.24,286.12,2.32,4.63,0],["R0801",76.32,317.12,2.32,4.63,0],["C0811",81.48,318.01,4.64,2.32,0],["C0809",80.05,354.82,4.63,2.32,0],["C0822",89.98,354.91,4.63,2.32,0],["L0817",93.13,371.71,4.63,2.32,0],["C0835",91.56,362.9,2.32,4.63,0],["L0816",93.07,368.17,4.63,2.32,0],["L1005",74.08,382.38,1.54,3.09,0],["L1000",82.9,382.42,1.54,3.09,0],["C0586",90.66,382.68,1.55,3.09,0],["C1004",90.75,393.32,1.55,3.09,0],["C1005",90.75,388.23,1.55,3.09,0],["C1020",76.79,382.38,1.55,3.09,0],["C1000",80.19,382.4,1.54,3.09,0],["C1009",75.98,408.35,1.55,3.09,0],["C1001",84.93,411.2,1.54,3.09,0],["L1001",86.18,407.33,3.09,1.55,0],["C0836",81.64,408.35,1.55,3.09,0],["C1002",90.71,403.37,1.55,3.09,0],["C1003",90.71,398.29,1.55,3.09,0],["C1011",78.78,408.35,1.55,3.09,0],["C1211",90.45,410.46,4.63,2.32,0],["C1201",90.44,414.09,4.63,2.32,0],["C1212",93.99,414.09,4.63,2.32,0],["C1209",94,410.46,4.63,2.32,0],["C1203",79.84,412.81,4.63,2.32,0],["L0451",93.5,407.31,3.09,1.55,0],["C1441",85.73,418.89,1.55,3.09,0],["C1465",74.4,434,3.09,1.55,0],["C1464",74.4,431.18,3.09,1.54,0],["C1413",76.62,419.87,3.09,1.55,0],["R1432",89.64,419.88,3.09,1.55,0],["R1441",81.73,419.99,3.09,1.55,0],["C1207",77.87,414.78,2.32,4.63,0],["C1467",74.4,454.23,3.09,1.54,0],["C1438",74.4,445.46,3.09,1.55,0],["C1417",74.4,442.6,3.09,1.55,0],["C1466",74.35,451.35,3.09,1.55,0],["C1428",74.4,456.94,3.09,1.55,0],["C1447",74.36,473.54,3.09,1.55,0],["C1435",74.38,470.67,3.09,1.55,0],["C1429",74.38,467.95,3.09,1.55,0],["C1468",74.41,465.24,3.09,1.54,0],["C1436",74.4,459.8,3.09,1.55,0],["C1416",74.39,462.5,3.09,1.54,0],["C1420",91.83,479.27,1.55,3.09,0],["C1418",88.73,479.29,1.55,3.09,0],["C1451",85.81,479.35,1.55,3.09,0],["R1309",74.21,481.48,2.32,4.63,0],["C0610",81.66,499.46,4.63,2.32,0],["C0651",82.39,503.15,4.63,2.32,0],["L0608",90.39,501.51,2.32,4.63,0],["C0633",90.71,510.59,4.63,2.32,0],["C0622",84.36,505.12,2.32,4.63,0],["C0612",90.71,506.92,4.63,2.32,0],["C0650",81.95,520.4,4.63,2.32,0],["L0603",76.07,522.2,2.32,4.63,0],["L0606",87.64,522.22,2.32,4.63,0],["C0624",83.92,518.44,2.32,4.64,0],["R0603",85.59,550.8,4.63,2.32,0],["C0603",78.72,549.17,4.63,8.5,0],["RT0701",75.08,540.14,2.32,4.63,0],["C0604",84.03,538.21,2.32,4.63,0],["C0606",80.52,538.21,2.32,4.63,0],["C0605",87.55,538.21,2.32,4.63,0],["C0629",87.58,571.33,2.32,4.63,0],["C0602",83.73,556.74,2.32,4.63,0],["C0601",87.29,556.7,2.32,4.63,0],["C0630",83.86,564.36,2.47,4.79,0],["C0628",87.52,564.36,2.32,4.63,0],["R0121",72.88,260.92,2.32,4.63,45],["J0147",63.75,270.43,16,9,-45],["U6202",72.65,291.4,5.87,5.87,0],["C0150",70.32,276.83,3.09,1.54,-45],["R0107",72.64,279.22,3.09,1.54,135],["C6206",72.58,285.67,4.63,2.32,0],["R0108",66.16,280.99,2.32,4.63,45],["C0824",60.7,317,2.32,4.64,0],["C0812",68.91,317.08,2.47,4.79,0],["C0801",72.8,317.08,2.32,4.63,0],["L0805",57.18,317,2.32,4.63,0],["U0800",74.38,336.75,52.52,30.89,0],["C0808",72.98,355.39,4.79,2.47,0],["A0126",58.11,372.72,4.63,2.32,45],["C0816",55.74,356.75,2.32,4.63,0],["C0814",67.69,356.81,2.32,4.63,0],["R0807",62.94,358.61,2.32,4.63,0],["L0800",59.25,356.75,2.32,4.63,0],["A0113",57.1,379.11,2.32,4.63,0],["A0125",58.32,384.31,4.63,2.32,0],["C1008",73.09,408.25,1.54,3.09,0],["C1007",70.19,408.16,1.54,3.09,0],["A0197",58.45,402.19,4.63,2.32,0],["C1439",73.2,422.61,3.09,1.54,0],["C1440",73.97,425.37,3.09,1.55,0],["C1450",74.02,428.36,3.09,1.55,0],["C1206",72.33,416.19,4.63,2.32,0],["C1205",70.36,414.22,2.32,4.63,0],["C1433",72.91,436.82,3.09,1.55,0],["C1437",73.54,439.77,3.09,1.55,0],["C1305",70.66,478.56,2.32,4.63,0],["C0609",75.39,503.27,4.63,2.32,0],["A0175",57.12,531.51,2.32,4.63,0],["C0716",71.54,540.16,2.32,4.63,0],["A0178",57.11,538.34,2.32,4.63,0],["CR0602",72.29,549.17,4.63,7.72,0],["C0155",53.88,565.49,2.32,4.63,0],["A0134",59.61,563.71,4.63,2.32,0],["CR0601",76.37,561.74,8.5,4.6,-135],["C0821",53.67,317,2.32,4.64,0],["C0800",45.33,331.62,2.32,4.63,0],["C0802",45.35,324.75,2.32,4.63,0],["C0837",48.43,355.01,4.63,2.32,0],["C0803",45.33,338.34,2.32,4.63,0],["C0817",45.31,345.38,2.32,4.63,0],["C0195",45.43,370.36,3.09,1.55,0],["C0196",51.4,370.36,3.09,1.55,0],["C0815",46.46,356.98,2.32,4.63,0],["S0101",50.15,378.26,8.5,11.59,0],["A0124",41.06,381.83,4.63,2.32,0],["A0123",43.2,376.54,2.32,4.63,0],["J0101",48.36,393.91,16,9,0],["A0183",42,448.13,4.63,2.32,0],["A0184",48.64,448.13,4.63,2.32,0],["A0180",55.8,448.13,4.63,2.32,0],["A0196",55.8,451.84,4.63,2.32,0],["J0100",48.42,440.19,16,9,0],["A0159",45.71,453.66,2.32,4.63,0],["A0110",50.73,453.66,2.32,4.63,0],["A0104",40.69,453.66,2.32,4.63,0],["C0197",46.07,522.56,1.55,3.09,0],["C0198",48.78,522.56,1.55,3.09,0],["A0179",54.48,522.88,4.64,2.32,0],["A0176",42.21,531.19,2.32,4.63,0],["S0103",49.61,531.95,9.27,12.36,0],["A0177",40.85,536.55,4.63,2.32,0],["A0133",51.48,540.95,4.63,2.32,0],["J0105",48.36,549.31,16,9,0],["A0128",51.34,558.58,4.63,2.32,45],["L1102",226.26,352.69,3.09,1.55,0],["C1161",228.74,352.69,3.09,1.54,0]],Qi=[["A0186",42.65,348.43,2.32,4.63,0],["A0101",42.65,341.63,2.32,4.63,0],["C0139",42.65,355.22,2.32,4.63,0],["A0185",42.65,362.02,2.32,4.63,0],["A0191",42.65,368.82,2.32,4.63,0],["R7349",42.95,397,4.63,2.32,0],["R3208",42.95,393.14,4.63,2.32,0],["C2510",59.16,339.03,4.64,2.32,0],["A0116",48.34,346.67,4.64,2.32,0],["R2532",64.43,337.81,2.32,4.63,0],["A0193",48.33,367.04,4.63,2.32,0],["C7397",49.9,397,4.63,2.32,0],["R3209",49.9,393.14,4.63,2.32,0],["J6801",50.29,428.67,16.99,56.38,0],["TP6709",64.52,420.1,1.8,1.8,0],["C2571",77.34,283.88,4.63,2.32,0],["C2570",75.04,289.63,2.32,4.63,0],["C2569",75.44,294.76,4.64,2.32,0],["FL2512",67.82,299.9,7.72,3.86,0],["FL2514",73.11,337.41,3.86,7.72,0],["C2527",78.24,330.46,2.32,4.63,0],["C2526",78.16,337.37,2.32,4.63,0],["C2514",67.98,337.75,2.32,4.64,0],["J0127",61.1,352.98,15.45,16.22,0],["TP7506",64.9,437.25,1.8,1.8,0],["TP7505",64.9,432.6,1.8,1.8,0],["TP7508",69.34,462.77,1.8,1.8,0],["TP7507",69.52,457.97,1.8,1.8,0],["TP4201",79.46,476,1.8,1.8,0],["TP1817",83.5,474.16,1.8,1.8,0],["C6767",76.27,483.3,2.32,4.63,0],["C6769",72.46,483.37,2.32,4.63,0],["R3207",83.99,483.3,2.32,4.63,0],["R3206",80.14,483.3,2.32,4.63,0],["C6770",68.68,483.4,2.47,4.79,0],["J6701",77.75,516.32,16.99,56.38,0],["C6765",70.52,548.01,4.63,2.32,0],["R6113",80.12,551.65,2.32,4.63,0],["CR6102",83.84,551.6,2.32,4.63,0],["CR6104",82.35,557.16,4.63,2.32,0],["C6762",75.39,555.3,3.86,7.72,0],["C6764",69.78,555.07,4.63,8.5,0],["A0166",102.08,269.4,4.63,2.32,0],["J0133",81.57,268.02,15.45,16.22,0],["A0158",95.93,273.68,5.02,8.11,0],["C2538",84,281.45,4.63,2.32,0],["C6771",87.71,483.26,2.32,4.63,0],["TP6706",91.72,516.86,1.8,1.8,0],["TP6705",91.72,512.61,1.8,1.8,0],["TP6704",91.72,508.36,1.8,1.8,0],["TP6707",91.72,521.11,1.8,1.8,0],["R6114",87.48,551.63,2.32,4.63,0],["CR6103",91.11,551.58,2.32,4.63,0],["R6116",93.72,561.29,4.63,2.32,0],["R6115",89.65,557.17,4.64,2.32,0],["CR6105",100.73,561.28,4.63,2.32,0],["J0111",114.01,261.27,15.5,9.6,0],["A0167",108.79,269.39,4.63,2.32,0],["A0143",115.66,269.39,4.63,2.32,0],["A0100",115.5,276.13,2.32,4.63,0],["A0154",111.86,276.16,2.32,4.63,0],["A0144",104.52,275.41,8.11,5.02,0],["R6117",107.7,561.24,4.63,2.32,0],["CR6101",121.87,561.19,4.79,2.47,0],["CR6106",114.66,561.2,4.79,2.47,0],["J6102",105.13,576.19,34.76,19.46,0],["J0137",128.68,276.51,16.22,15.45,0],["C0146",140.31,473.19,2.32,4.63,0],["L0157",136.63,473.21,2.32,4.63,0],["R6118",128.85,561.19,4.63,2.32,0],["C6113",129.64,588.54,2.32,4.63,0],["C6461",138.39,574.92,2.32,4.63,0],["R6406",142.78,587,2.32,4.63,0],["R6120",137.43,581.79,2.32,4.63,0],["C6114",133.32,588.55,2.47,4.79,0],["J0120",144.13,261.27,15.5,9.6,0],["C6455",143.55,562.87,4.63,2.32,0],["C6453",143.55,570.2,4.63,2.32,0],["R6410",143.55,566.54,4.63,2.32,0],["R6403",143.55,573.87,4.63,2.32,0],["C6457",161.36,586.96,2.32,4.63,0],["C6454",153.98,587,2.32,4.63,0],["R6409",157.84,587,2.32,4.63,0],["R6407",150.31,587,2.32,4.63,0],["R6402",143.55,581.4,4.63,2.32,0],["FL2511",172.49,269.84,6.18,12.36,0],["C2304",179.76,266.32,2.32,4.63,0],["C2303",179.79,273.15,2.32,4.63,0],["C2586",163.88,265.91,4.63,2.32,0],["L2502",163.66,269.56,4.63,2.32,0],["C2505",163.64,273.16,4.63,2.32,0],["C5016",178.1,434.69,8.88,5.02,0],["C5022",176.9,452.49,4.64,2.32,0],["C5015",178.18,441.12,8.88,5.02,0],["C5017",178.13,447.5,8.88,5.02,0],["R5003",181.34,463.98,2.32,4.63,0],["C4701",173.3,464,2.47,4.79,0],["C5004",178.28,470.36,8.88,5.02,0],["C5014",178.17,457.56,8.88,5.02,0],["C5107",184.26,489.11,2.78,5.1,0],["R5055",184.05,495.93,2.32,4.64,0],["R6211",180.9,519.4,2.32,4.63,0],["C6208",180.9,526.15,2.32,4.63,0],["R6212",180.9,539.3,2.32,4.63,0],["C6207",180.9,546.48,2.32,4.63,0],["C6422",184.43,557.75,2.32,4.63,0],["C6431",183.91,586.04,2.32,4.63,0],["C6419",180.05,586.04,2.32,4.63,0],["C6458",176.22,586.08,2.32,4.63,0],["R6408",168.65,586.23,2.32,4.63,0],["R6412",164.98,586.23,2.32,4.63,0],["U2301",200.42,263.74,5.41,8.5,0],["C2308",200.51,272.29,2.32,4.63,0],["R2302",196.6,272.43,2.32,4.63,0],["C2310",185.48,274.1,4.63,2.32,0],["L2304",193.07,261.81,4.63,2.32,0],["FL2334",189.24,268,8.5,6.95,0],["C5018",193.65,434.07,8.88,5.02,0],["L5003",192.37,443.34,15.45,9.27,0],["C4903",201.98,487.44,4.79,2.47,0],["C4905",191.36,490.74,8.88,5.02,0],["C4904",191.17,497.13,8.88,5.02,0],["C5102",194.76,509.92,5.1,2.78,0],["J6200",194.2,531.6,19,33,0],["C6247",192.14,552.21,4.63,2.32,0],["CR6201",184.88,552.22,4.79,2.47,0],["C6414",190.31,557.95,2.32,4.63,0],["C6456",193.95,557.85,2.32,4.63,0],["R6404",201.29,557.65,2.32,4.63,0],["C6434",187.58,586.04,2.32,4.63,0],["C2305",205.66,265.9,2.32,4.63,0],["J0139",208.24,293.5,16,9,0],["C0144",216.02,301.54,4.63,2.32,0],["C6761",207,316.97,2.32,4.63,0],["TP6703",206.52,331.2,1.8,1.8,0],["TP6702",206.52,335.44,1.8,1.8,0],["TP5309",206.25,326.72,1.8,1.8,0],["J6708",219.5,341.2,18,60,0],["TP6701",206.52,339.69,1.8,1.8,0],["R3228",210.22,386.43,2.32,4.63,0],["R3229",213.76,386.36,2.32,4.63,0],["C7025",211.51,395.38,4.79,2.47,0],["C7015",211.51,391.71,4.79,2.47,0],["C6740",218.59,388.5,4.64,8.5,0],["C7018",220.36,410.46,2.47,4.79,0],["C7020",224.02,410.46,2.47,4.79,0],["C7021",216.68,410.45,2.47,4.79,0],["C7024",211.51,399.05,4.79,2.47,0],["C7014",211.51,410.05,4.79,2.47,0],["C7012",211.51,402.72,4.79,2.47,0],["C7011",211.51,406.38,4.79,2.47,0],["C3805",211.7,425.84,13.13,6.95,0],["L4902",213.88,439.19,9.27,15.45,0],["C4902",204.76,447.59,4.79,2.47,0],["C5013",204.73,435.92,5.02,8.88,0],["C5101",204.56,443.44,5.1,2.78,0],["U4700",205.21,467.59,42.17,34.68,0],["C4700",202.27,509.85,4.63,2.32,0],["C3982",221.69,514.76,4.79,2.47,0],["C5003",223.1,494.71,5.02,8.88,0],["L4903",206.39,495.35,15.45,9.65,0],["C6245",221.69,521.87,4.63,2.32,0],["C6246",221.69,525.38,4.63,2.32,0],["L6201",221.69,518.36,4.63,2.32,0],["R6206",221.69,528.9,4.63,2.32,0],["R6207",221.69,535.93,4.63,2.32,0],["R6208",221.69,532.41,4.63,2.32,0],["C6242",203.05,552.33,4.63,2.32,0],["C6244",221.69,539.44,4.63,2.32,0],["R6413",216.46,557.32,2.32,4.63,0],["R6411",204.95,557.65,2.32,4.63,0],["CR6400",223.86,557.2,2.47,4.79,0],["CR6402",220.1,557.41,2.47,4.79,0],["J6400",195.7,572,92,18,0],["J0136",224.42,289.68,16,9,90],["C6725",240.05,317.34,4.63,2.32,0],["A0115",222.77,301.54,4.63,2.32,0],["C0145",228.27,302.89,2.32,4.63,0],["C6759",240.31,323.29,4.63,2.32,0],["R3211",233.56,334.45,4.63,2.32,0],["C6726",240.31,326.88,4.79,2.47,0],["C6773",241.42,334.45,3.86,7.72,0],["C6745",234,349.29,4.63,2.32,0],["R6702",234,345.77,4.63,2.32,0],["R3210",233.66,338.19,4.63,2.32,0],["C6775",241.47,345.15,4.63,8.5,0],["CR6706",233.91,341.99,4.79,2.47,0],["CR6707",233.99,352.92,4.79,2.47,0],["C6760",233.26,365.18,2.32,4.63,0],["C6776",233.33,358.4,2.32,4.63,0],["C7022",233.1,397.06,4.79,2.47,0],["C4303",238.86,392.01,8.88,5.02,0],["C4306",238.86,385.64,8.88,5.02,0],["C6742",224.21,388.59,3.86,7.72,0],["C7016",229.87,388.63,4.64,8.5,0],["U7006",222.35,400.22,14.21,11.66,0],["C7019",232.86,411.08,4.63,2.32,0],["R7001",240.41,413.38,4.63,2.32,0],["C7013",227.69,410.46,2.47,4.79,0],["C7017",233.09,404,4.63,8.5,0],["C4210",240.06,403.33,6.18,12.36,0],["C3804",228.76,425.73,13.13,6.95,0],["C5109",240.04,431.77,2.47,4.79,0],["L4901",225.8,439.08,9.27,15.45,0],["C3870",238.84,455.32,4.79,2.47,0],["C4900",229.01,451.33,2.47,4.79,0],["C4806",234.94,436.2,5.02,8.88,0],["C3859",236.73,471.41,4.79,2.47,0],["C4802",230,471.35,4.79,2.47,0],["C4800",222.35,487.43,4.79,2.47,0],["L4801",235.56,491.8,15.45,9.65,0],["C3848",239.08,511.83,2.47,4.79,0],["C3731",240.51,503.03,5.02,8.11,0],["L4800",227.38,506.23,15.45,9.65,0],["C5855",235.48,518.78,2.32,4.63,0],["R5803",236.21,524.76,7.72,3.86,0],["C5856",239.08,518.76,2.47,4.79,0],["C3714",228.47,518,5.02,8.88,0],["C3740",228.31,528.9,5.02,8.88,0],["R6004",232.19,543.11,4.63,2.32,0],["R6029",238.95,543.12,4.63,2.32,0],["R6030",230.24,538.56,7.72,3.86,0],["C6005",224.74,543.04,4.63,2.32,0],["TP5811",242.4,537.92,1.8,1.8,0],["TP5806",238.15,537.92,1.8,1.8,0],["C6432",234.95,557.15,2.32,4.63,0],["C6433",227.64,557.15,2.32,4.63,0],["C6417",231.36,557.15,2.47,4.79,0],["CR6401",238.94,556.73,2.47,4.79,0],["C6460",239.03,585.71,2.32,4.63,0],["R6405",235.25,585.75,2.32,4.63,0],["U6002",239.52,264.16,21.24,14.29,0],["J0135",254.58,316.68,10.81,9.27,0],["C6248",253.72,348.63,4.63,2.32,0],["R6205",250.18,336.82,9.65,15.45,0],["C4506",252.98,361.18,5.1,2.78,0],["C4505",252.97,365.16,5.1,2.78,0],["C4502",252.53,369.53,4.79,2.47,0],["C4590",245.29,369.53,4.79,2.47,0],["C4511",245.74,362.56,4.64,8.5,0],["L4304",253.13,389.93,15.45,9.27,0],["C4311",258.9,375.16,5.02,8.88,0],["C4308",252.41,376.76,5.02,8.88,0],["C4309",246.01,376.96,5.02,8.88,0],["L4303",253.15,401.71,15.45,9.27,0],["C4200",245.87,410.79,2.47,4.79,0],["L4401",253.79,416.61,9.27,15.45,0],["R4705",245.75,417.92,2.32,4.63,0],["C3857",254.83,448.01,4.79,2.47,0],["C3847",254.48,442.45,2.47,4.79,0],["C3802",243.74,438.13,8.88,5.02,0],["C3910",261.44,453.45,5.02,8.11,0],["L4900",241.64,447.4,15.45,9.66,0],["C3914",251.47,466.29,6.95,9.27,0],["L4803",237.32,463.24,15.45,9.27,0],["C3874",243.46,471.37,4.79,2.47,0],["C3994",254.03,455.05,5.02,8.88,0],["C3991",258.81,467.23,5.02,8.88,0],["C3729",251.49,490.55,9.27,6.95,0],["C3913",254.15,475.93,2.47,4.79,0],["C3864",252.45,484.52,4.79,2.47,0],["L4802",239.28,479.64,15.45,9.65,0],["C5858",251.04,512.55,2.32,4.63,0],["C5860",261.45,510.83,3.86,7.72,0],["C3856",247.89,507.41,4.79,2.47,0],["C5857",255.82,510.9,4.63,8.5,0],["C3730",248.98,500.24,5.02,8.11,0],["C3724",255.54,500.26,5.02,8.11,0],["U5800",262.02,528.89,23.17,24.1,0],["L5825",245.08,517.74,6.56,12.74,0],["L5823",240.52,531.52,12.74,6.57,0],["C5852",261.15,543.34,4.63,2.32,0],["C5853",254.47,543.41,4.79,2.47,0],["R6086",246.84,543.28,4.63,2.32,0],["TP5804",246.65,537.92,1.8,1.8,0],["TP7303",253.85,560.47,6,6,0],["TP7302",253.9,575.13,6,6,0],["C0194",276.95,317.19,4.63,2.32,0],["L0116",270.06,316.56,4.63,2.32,0],["L0117",264.07,318.4,2.32,4.63,0],["TP6600",283.26,323.96,1.8,1.8,0],["C6608",262.56,348.7,4.63,2.32,0],["C6605",261.03,337.85,7.72,3.86,0],["C6606",261.06,343.7,8.5,4.63,0],["L4400",265.11,363.7,15.45,9.27,0],["C4400",263.95,375.81,2.47,4.79,0],["C4401",279.33,360.65,8.88,5.02,0],["C4402",279.29,367.07,8.88,5.02,0],["C4305",264.01,389.49,2.47,4.79,0],["C4403",263.98,409.3,2.47,4.79,0],["L4403",278.12,422.51,9.65,15.45,0],["L4402",265.95,422.51,9.65,15.45,0],["C3808",264.18,443.35,9.27,6.95,0],["C3924",273.92,447.12,6.95,13.13,0],["C3876",266.68,453.74,2.47,4.79,0],["C3875",275.15,457.86,4.79,2.47,0],["C3909",265.24,466.91,5.02,8.88,0],["C3742",273.55,462.92,8.88,5.02,0],["C3747",274.15,469.36,8.88,5.02,0],["C3922",261.57,475.88,8.11,5.02,0],["C3725",274.52,475.76,8.11,5.02,0],["C3915",280.21,483.51,9.27,6.95,0],["C3715",267.51,492.38,13.13,6.95,0],["C3921",265.92,483.44,13.13,6.95,0],["C3916",279.49,494.13,5.02,8.11,0],["C3726",267.55,501.1,13.13,6.95,0],["C5859",271.07,512.5,2.32,4.63,0],["C5851",274.6,512.51,2.32,4.64,0],["R5805",279.77,513.38,4.63,2.32,0],["R5804",266.68,510.98,3.86,7.72,0],["C3996",272.79,507.31,4.79,2.47,0],["C3989",279.59,502.28,4.79,2.47,0],["C3986",279.69,509.74,4.79,2.47,0],["C3979",279.68,505.96,4.79,2.47,0],["C5861",277.31,528.94,4.63,2.32,0],["C5854",277.54,532.55,4.63,2.32,0],["R6079",282.67,528.62,2.32,4.63,0],["C5862",277.28,521.09,3.86,7.72,0],["C6074",281.88,521.55,2.32,4.63,0],["C5800",267.92,543.7,4.63,2.32,0],["C5819",277.43,540.01,4.63,2.32,0],["C5817",277.43,543.52,4.63,2.32,0],["C5801",277.43,536.49,4.63,2.32,0],["R6078",282.67,535.55,2.32,4.63,0],["C6075",282.67,542.26,2.32,4.63,0],["TP7310",268.31,560.23,6,6,0],["C6602",302.08,320.92,2.32,4.63,0],["TP6601",287.51,323.96,1.8,1.8,0],["C6658",299.47,348.91,4.64,2.32,0],["TP6603",290.19,348.91,1.8,1.8,0],["TP6602",285.89,348.95,1.8,1.8,0],["C4509",286.4,368.1,2.78,5.1,0],["C4208",291.5,369.45,4.63,2.32,0],["C4201",298.51,359.08,4.79,2.47,0],["C4504",286.46,361.04,2.47,4.79,0],["C4207",299.05,366.09,5.02,8.88,0],["C4512",291.41,362.5,4.63,8.5,0],["U4200",283.83,391.48,34.68,39.16,0],["C4405",286.04,414.71,2.47,4.79,0],["L4404",293.95,422.75,9.27,15.45,0],["C3728",286.78,442.84,13.13,6.95,0],["C3749",285.94,451.53,13.13,6.95,0],["C3858",296.03,451.43,2.47,4.79,0],["C3745",287.03,460.36,13.13,6.95,0],["C3720",296.08,474.82,8.88,5.02,0],["C3723",285.36,475.05,8.11,5.02,0],["C3739",296.09,468.36,8.11,5.02,0],["C3734",285.13,468.22,8.11,5.02,0],["C3732",293.58,483.06,5.02,8.11,0],["C3719",288.32,483.26,2.47,4.79,0],["C3718",299.08,481.31,2.47,4.79,0],["C3713",290.19,496.4,4.79,2.47,0],["C3920",297.06,494.13,5.02,8.11,0],["C3984",285.05,498.5,2.47,4.79,0],["C3983",286.8,507.75,4.79,2.47,0],["C3878",287.14,503.79,4.79,2.47,0],["C3702",290.3,500.11,4.79,2.47,0],["C6078",299.55,513.34,2.47,4.79,0],["C3926",296.97,501.28,4.79,2.47,0],["C3803",288.59,512.9,8.11,5.02,0],["C3806",296.04,506.31,8.11,5.02,0],["L6009",287.15,525.22,3.86,7.72,0],["C6077",287.9,532.19,4.63,2.32,0],["C3861",287.03,518.34,4.79,2.47,0],["S6000",300.4,526.91,17.61,17.3,0],["L6008",287.19,539.94,3.86,7.72,0],["C6076",291.75,540.83,2.32,4.63,0],["C6072",295.68,540.75,2.32,4.63,0],["TP5809",290.07,554.21,1.8,1.8,0],["TP5808",294.32,554.21,1.8,1.8,0],["TP5805",298.54,554.19,1.8,1.8,0],["R7301",287.77,561.84,4.63,2.32,0],["CR7309",286.65,566.59,7.88,4.79,0],["CR7306",299.2,583.82,2.32,4.63,0],["CR7305",295.49,583.84,2.32,4.63,0],["CR7307",288.18,574.84,4.63,7.72,0],["CR7308",288.18,585.26,4.63,7.72,0],["R3219",306.33,320.92,2.32,4.63,0],["R3218",310.19,320.92,2.32,4.63,0],["C6600",319.61,348.85,4.63,2.32,0],["R6610",312.85,348.88,4.63,2.32,0],["C6603",306.19,348.89,4.79,2.47,0],["J6600",296.4,336.9,52,16,0],["C4507",310.83,367.67,2.78,5.1,0],["C4558",309.36,373.71,4.63,2.32,0],["C4589",314.64,360.56,2.47,4.79,0],["C4510",318.31,360.56,2.47,4.79,0],["C4209",305.43,359.21,4.63,2.32,0],["C4202",318.17,372.72,8.88,5.02,0],["C4204",305.6,366.14,5.02,8.88,0],["C4557",310.8,360.92,2.78,5.1,0],["C4501",318.37,366.54,8.5,4.63,0],["C4508",303.82,378.68,2.78,5.1,0],["L4302",314.65,392.03,15.45,9.27,0],["C4205",320.16,377.74,4.79,2.47,0],["C4302",303.68,388.05,2.47,4.79,0],["C4313",318.4,382.76,8.88,5.02,0],["C4312",309.47,380.83,5.02,8.88,0],["L4301",315.05,404.2,15.45,9.27,0],["C4300",304.01,406.76,2.47,4.79,0],["L4300",312.08,416.36,15.45,9.27,0],["C3917",303.58,427.6,5.02,8.88,0],["C3918",309.95,427.6,5.02,8.88,0],["C3727",304.76,442.84,13.13,6.95,0],["C3741",306.43,451.58,13.13,6.95,0],["C4500",317.79,441.48,4.79,2.47,0],["C3869",316.63,446.85,2.47,4.79,0],["C3871",307.89,460.33,2.47,4.79,0],["C3867",318.9,463.24,2.47,4.79,0],["C3860",318.91,456.47,2.47,4.79,0],["C3872",312.1,470.46,2.32,4.63,0],["C5405",319.31,476.23,8.88,5.02,0],["C5406",319.3,469.81,8.88,5.02,0],["C3798",300.74,459.69,8.11,5.02,0],["C3736",312.99,460.84,5.02,8.11,0],["C3919",316.37,494.05,13.13,6.95,0],["C3722",305.72,477.27,6.95,13.13,0],["C3701",306.47,487.52,4.63,2.32,0],["C3987",311.96,484.49,2.47,4.79,0],["C3865",312.14,477.14,2.47,4.79,0],["C3925",316.18,502.74,13.13,6.95,0],["R6081",316.42,509.69,7.72,3.86,0],["R6080",316.43,515.04,7.72,3.86,0],["C3902",304.83,494.45,5.02,8.88,0],["C3997",304.24,504.93,5.02,8.88,0],["FL6001",307.48,513.97,3.86,5.02,0],["R6084",312.5,528.3,2.32,4.63,0],["R6085",312.51,521.52,2.32,4.63,0],["R6090",317.93,524.45,4.63,2.32,0],["R6089",317.9,528.11,4.63,2.32,0],["C5403",313.64,540.55,4.63,2.32,0],["R6082",316.01,535.03,2.32,4.63,0],["R6074",302.9,539.93,7.72,3.86,0],["C6073",312.38,535.05,2.32,4.63,0],["TP6000",319.98,541.7,1.8,1.8,0],["TP7306",309.24,584.94,6,6,0],["C2225",337.96,360.7,2.32,4.63,0],["C2226",341.52,360.7,2.32,4.63,0],["C2263",338.94,367.15,4.79,2.47,0],["C2219",326.86,372.52,2.47,4.79,0],["C2231",329.64,363.98,4.63,8.5,0],["R2209",334.41,360.46,2.32,4.63,0],["TP2200",324.16,361.69,1.8,1.8,0],["C2277",331.42,389.6,4.63,2.32,0],["C2270",331.42,393.24,4.63,2.32,0],["C2269",325.99,389.57,2.32,4.63,0],["C2207",326.56,382.72,2.32,4.63,0],["L2202",336.57,378.29,12.36,15.45,0],["TP2205",326.15,394.9,1.8,1.8,0],["TP2202",326.71,377.6,1.8,1.8,0],["C2291",329.14,403.1,4.63,2.32,-135],["C2280",331.89,400.52,4.63,2.32,-135],["R2204",329.01,413.42,4.63,2.32,-45],["R3205",325.63,411.7,4.63,2.32,135],["C2275",340,397.86,8.88,5.02,0],["C2201",334.42,406.66,8.5,4.6,135],["R3204",324.31,418.17,4.63,2.32,135],["R4502",326.91,433.84,4.63,2.32,0],["TP3112",337.96,420.6,1.8,1.8,0],["C1702",334.52,433.3,6.95,13.13,0],["C4503",326.94,441.32,5.1,2.78,0],["R4501",326.92,437.47,4.63,2.32,0],["C5407",328.41,448.67,5.02,8.88,0],["C1889",336.72,444.71,8.5,4.63,0],["C1809",335.05,461.79,5.02,8.88,0],["C1823",324.28,461.49,5.02,8.88,0],["C5479",337.76,470.72,2.32,4.63,0],["C1735",341.46,461.77,5.02,8.88,0],["TP5402",342.37,472.57,1.8,1.8,0],["C5458",339.15,487.56,4.63,2.32,0],["C5480",334.17,477.07,2.32,4.63,0],["C5413",339.15,479.84,5.02,8.88,0],["CR5401",322.35,484.6,12.36,7.72,0],["C5404",331.62,513.24,4.63,2.32,0],["L5400",333.55,500.31,15.45,19.31,0],["R3203",326.35,529.56,4.63,2.32,0],["R3202",326.35,533.19,4.63,2.32,0],["C5417",330.16,521.02,5.02,8.88,0],["C5401",336.62,521.02,5.02,8.88,0],["R6077",326.35,537,4.63,2.32,0],["R6072",326.29,542.34,4.63,2.32,0],["C5519",334.15,536.53,6.18,12.36,0],["J6501",329.7,569,73,16,0],["TP7308",337.05,584.95,6,6,0],["TP7305",323.14,584.94,6,6,0],["C2273",356.66,360.56,2.32,4.63,0],["C2272",360.22,360.6,2.32,4.63,0],["C2220",348.93,360.75,2.47,4.79,0],["C2274",352.91,360.57,2.78,5.1,0],["R2211",345.27,360.88,2.32,4.63,0],["U2200",358.92,376.12,27.34,23.09,0],["C2276",356.31,392.49,2.32,4.63,0],["C2279",359.84,392.71,2.32,4.63,0],["R2203",351.23,394.03,4.63,2.32,0],["C2290",340.07,391.48,8.88,5.02,0],["TP2207",347.82,409.29,1.8,1.8,0],["C1707",343.99,432.13,8.11,5.02,0],["C1706",344.56,420.17,6.95,13.13,0],["C1785",356.72,431.59,4.79,2.47,0],["C1701",345.55,442.2,5.02,8.11,0],["C1736",341.58,452.16,13.13,6.95,0],["C1708",360.58,462.8,5.02,8.11,0],["R5404",346.43,471.93,2.32,4.63,0],["C1740",353.95,471.81,2.47,4.79,0],["C1738",357.82,471.81,2.47,4.79,0],["C1703",361.68,471.81,2.47,4.79,0],["C5201",350.21,471.81,2.47,4.79,0],["C1734",348.03,461.78,5.02,8.88,0],["U5200",357.21,496.47,27.19,39.7,0],["C5481",360.33,523.74,4.63,2.32,0],["C5482",360.4,519.82,4.63,2.32,0],["C5400",345.7,519.91,8.11,4.25,0],["Q5501",348.17,537.06,15.45,15.45,0],["R7303",348.79,585.69,4.64,2.32,0],["C2289",363.77,360.53,2.32,4.63,0],["C2212",367.46,360.53,2.32,4.63,0],["C2271",371.23,360.52,2.32,4.63,0],["C2208",376.2,366.66,3.86,7.72,0],["TP2204",376.35,359.28,1.8,1.8,0],["L2201",376.19,376.51,4.63,8.11,0],["L2200",376.21,386.04,4.63,8.11,0],["C2288",366.89,392.2,2.32,4.63,0],["C2278",363.37,392.78,2.32,4.63,0],["C2204",373.9,393.39,7.72,3.86,0],["L1805",360.29,408.43,15.45,9.27,0],["C1832",372.6,407.64,4.79,2.47,0],["C1811",366.35,431.59,4.79,2.47,0],["L1804",358.57,422.04,15.45,12.36,0],["L1803",358.87,439.51,15.45,9.27,0],["C1806",372.04,449.04,2.47,4.79,0],["C1804",376.24,449.53,2.47,4.79,0],["C1803",380.47,453.38,2.47,4.79,0],["L1802",360.25,451.67,15.45,9.66,0],["C1737",372.07,471.58,13.13,6.95,0],["C1709",374.45,460.93,5.02,8.11,0],["C1713",367.62,462.5,5.02,8.11,0],["R1899",374.74,481.77,4.63,2.32,0],["R1808",374.74,493.49,4.63,2.32,0],["R7302",374.79,489.62,4.63,2.32,0],["C5200",374.8,485.71,4.79,2.47,0],["C1768",374.63,478.01,5.1,2.78,0],["C5410",374.68,508.61,4.63,2.32,0],["C5402",374.68,504.75,4.63,2.32,0],["C1802",374.74,497.23,4.79,2.47,0],["C5202",374.68,501.08,4.79,2.47,0],["TP5201",381.04,498.02,1.8,1.8,0],["R5507",370.1,521.81,2.32,4.63,0],["C5520",375.74,526.43,3.86,7.72,0],["C5411",366.19,522.4,2.47,4.79,0],["C5414",367.42,530.18,8.88,5.02,0],["C5409",374.87,515.75,4.63,8.5,0],["R6502",371.34,554.04,4.63,2.32,0],["R5405",368.23,539.68,15.68,9.81,0],["C6501",371.39,568.65,4.63,2.32,0],["C6502",371.34,561.31,4.63,2.32,0],["C6503",371.36,565.01,4.63,2.32,0],["R6501",371.25,557.61,4.63,2.32,0],["CR5424",380.38,559.84,7.72,12.36,0],["C5422",380.31,586.45,5.02,8.88,0],["TP7309",362.87,585.63,6,6,0],["TP7301",380.81,573.82,6,6,0],["R2213",393.9,349.25,4.63,2.32,0],["CR2202",386.75,349.24,4.79,2.47,0],["J2200",392.83,341,16,9,0],["C0919",390.5,363.38,4.79,2.47,0],["C0915",390.9,370.7,5.02,8.88,0],["C0916",397.22,363.61,4.63,8.5,0],["L0905",390.28,384.35,6.95,13.13,0],["C0912",398.47,391.97,5.1,2.78,0],["C1817",393.25,406.28,2.78,5.1,0],["C1805",389.48,406.26,2.32,4.63,0],["R1807",385.53,406.29,2.32,4.63,0],["U1801",387.81,427.51,33.98,34.76,0],["C1821",381.44,447.59,5.1,2.78,0],["C1818",395.53,447.59,5.1,2.78,0],["C1835",390.9,453.96,13.13,6.95,0],["C1819",388.78,447.59,4.63,2.32,0],["U6001",396.3,468.41,17.68,19.04,0],["C6039",383.15,464.06,4.63,2.32,0],["C6038",382.98,460.34,4.79,2.47,0],["C6011",383.61,471.11,5.02,8.88,0],["C6013",402.15,487.16,6.95,13.13,0],["C6009",382.26,478.27,4.63,2.32,0],["L6001",388.39,487.73,15.45,12.36,0],["C0903",391.05,514.75,2.78,5.1,0],["L0900",390.31,530.59,4.63,2.32,0],["C0904",390.05,523.43,5.02,8.88,0],["C0905",395.32,539.38,2.32,4.63,0],["R0903",400.48,541.31,4.63,2.32,0],["C0901",391.25,535.74,2.78,5.1,0],["C0902",400.47,537.55,5.1,2.78,0],["J0129",416,340.23,16.22,15.45,0],["L0904",411.27,363.37,15.45,9.27,0],["U0901",407.37,379.72,22.55,18.77,0],["L0903",414.31,392.71,2.32,4.63,0],["C0913",407.14,392.97,8.88,5.02,0],["C0910",419.48,392.8,5.1,2.78,0],["C0911",421.27,383.8,2.78,5.1,0],["C1834",409.91,412,6.95,13.13,0],["C1814",400.47,406.47,8.5,4.63,0],["L1806",420.25,411.68,9.27,15.45,0],["C1831",408.83,427.96,2.47,4.79,0],["L1807",408.41,451.58,15.45,9.27,0],["C1810",407.36,441.92,2.47,4.79,0],["L1808",418.51,435.04,12.36,15.45,0],["C1836",421.79,452.81,6.95,13.13,0],["C6040",409.24,459.37,4.63,2.32,0],["L6003",414.6,473.85,12.74,6.56,0],["L6002",414.6,465.35,12.74,6.56,0],["C6015",416.21,491.14,13.13,6.95,0],["C6012",408.26,480.93,2.32,4.63,0],["L0901",398.69,506.62,13.13,6.95,0],["C0900",419.9,506.5,2.47,4.79,0],["C0906",412.43,507.22,8.88,5.02,0],["U0900",403.3,523.65,18.77,22.55,0],["L0902",419.24,527.83,9.27,15.45,0],["C0909",420.36,540.46,2.47,4.79,0],["C0908",413.02,539.99,8.5,4.63,0],["J5400",409.05,574.65,38.62,20.08,0],["C5469",405.39,588.99,4.64,2.32,0],["R5425",418.83,588.51,4.63,2.32,0],["CR5455",412.17,588.5,4.71,2.39,0],["L0110",430.07,344.4,2.32,4.63,0],["C0122",428.53,349.97,4.63,2.32,0],["L0111",430.07,337.76,2.32,4.63,0],["C0918",423.3,363.14,4.79,2.47,0],["C0917",423.68,370.1,4.63,8.5,0],["C0914",423.06,389.05,4.63,2.32,0],["R0905",425.05,383.79,2.32,4.64,0],["C0300",440.72,410.13,1.55,3.09,0],["L0319",441.68,423.45,1.54,3.09,0],["C0328",441.29,442.31,1.55,3.09,0],["C6069",424.69,466.24,2.32,4.63,0],["C6068",424.75,474.39,2.32,4.63,0],["C6016",418.42,482.41,13.13,6.95,0],["C1888",426.72,490.87,2.47,4.79,0],["C0907",419.4,513.51,8.5,4.63,0],["R0700",440.04,545.16,2.32,4.63,0],["CR5404",425.82,588.51,4.79,2.47,0],["TP7304",437.85,588.33,6,6,0],["TP5415",437.24,574.73,1.8,1.8,0],["C1910",460.87,318.79,3.09,1.55,0],["R1915",447.22,336.25,2.32,4.63,0],["C1920",447.24,322.5,2.47,4.79,0],["L1902",447.14,329.2,2.32,4.63,0],["C1916",447.19,344.08,2.32,4.63,0],["C1914",445.09,357.43,4.63,2.32,0],["R1910",446.86,351.97,2.32,4.63,0],["C1918",459.09,363,1.55,3.09,0],["C1919",455.75,363.82,2.32,4.63,0],["C2022",443.63,370.7,2.32,4.63,0],["C2023",447.32,370.7,2.32,4.63,0],["C1913",451.88,363.82,2.47,4.79,0],["L2023",452.58,370.55,2.32,4.63,0],["C2025",457.81,371.97,4.63,2.32,0],["U2000",453.46,385.8,15.45,22.4,0],["L2020",442.65,392.37,2.32,4.63,0],["C2024",442.65,385.03,2.32,4.63,0],["L2021",442.65,378.08,2.32,4.63,0],["S0301",450.83,412.57,15.45,15.45,0],["C2133",458.48,430.47,1.55,3.09,0],["L0320",447.48,423.46,1.55,3.09,0],["C0319",454.04,423.46,1.55,3.09,0],["L0316",451.34,423.46,1.55,3.09,0],["C0327",444.58,423.46,1.54,3.09,0],["FL0306",443.03,432.72,6.18,12.36,0],["FL0304",452.5,432.92,6.18,12.36,0],["L0318",446.69,442.31,1.55,3.09,0],["C0310",456.94,442.57,1.54,3.09,0],["C0321",454.23,442.57,1.54,3.09,0],["C0326",443.99,442.31,1.55,3.09,0],["L0317",451.34,442.57,1.55,3.09,0],["C0453",447.49,465.78,1.54,3.09,0],["L0455",460.5,468.86,1.55,3.09,0],["C0455",456.43,473.25,4.63,2.32,0],["C0456",449.13,473.26,4.63,2.32,0],["L0453",447.5,460.79,1.54,3.09,0],["S0402",453.96,464.8,8.5,11.59,0],["C0513",449.69,482.5,3.09,1.54,0],["R0705",449.35,485.82,4.63,2.32,0],["L0700",456.27,485.91,4.63,2.32,0],["FL0517",457.29,479.47,8.5,6.95,0],["L0502",449.69,479.71,3.09,1.55,0],["C0726",442.21,520.63,4.63,2.32,0],["C0733",442.21,533.76,4.63,2.32,0],["L0710",442.23,530.12,4.63,2.32,0],["C0725",442.21,524.49,4.63,2.32,0],["C0718",443.59,545.1,2.32,4.63,0],["C0711",440.83,539.55,4.63,2.32,0],["C0712",443.55,551.78,2.32,4.63,0],["C0722",443.48,558.49,2.32,4.63,0],["C0701",450.67,559.35,2.32,4.63,0],["C0720",455.62,559.72,2.32,4.63,0],["L0702",447.07,559.19,2.32,4.63,0],["TP5412",449.22,581.13,1.8,1.8,0],["J0109",458.7,263,20.4,20.4,0],["L0123",465.47,286.32,4.63,2.32,45],["R0117",470.06,291.75,2.32,4.63,0],["R6002",478.86,298.28,2.32,4.63,0],["L1930",477.8,315.46,4.63,2.32,0],["L0122",472.17,298.71,2.32,4.63,0],["J0110",456.51,297.35,15.45,16.22,45],["L1901",477.79,326.72,4.63,2.32,0],["R1939",475.86,332.12,2.32,4.63,0],["R1913",477.79,318.99,4.63,2.32,0],["C1905",477.79,322.85,4.63,2.32,0],["U1901",461.57,340.33,23.17,38.62,0],["R1917",475.86,339.07,2.32,4.63,0],["C1909",475.86,355.68,2.32,4.63,0],["L2022",463.84,373.56,2.32,4.63,0],["R1907",464.15,363.48,2.32,4.63,0],["L2006",469.58,373.87,4.63,2.32,0],["L1915",467.91,363.46,2.32,4.63,0],["C2004",473.8,392.48,1.54,3.09,0],["C2005",476.61,392.45,1.54,3.09,0],["C2021",464.74,379.51,3.09,1.54,0],["C2020",463.54,383.52,1.55,3.09,0],["C2013",471.15,379.07,2.32,4.63,0],["C2027",465.08,391.8,4.63,2.32,0],["L2015",469.6,384.35,4.63,2.32,0],["L2027",465.08,388.13,4.63,2.32,0],["L2026",465.08,395.51,4.63,2.32,0],["L2007",481.8,393.17,2.32,4.63,0],["L0309",467.86,410.6,1.55,3.09,0],["C0313",463.75,409.46,3.09,1.55,0],["C0318",461.57,415.73,3.09,1.55,0],["C0512",467.17,405.69,3.09,1.55,0],["L0513",466.98,415.54,3.09,1.54,0],["S0515",477.79,412.45,15.45,15.45,0],["L0310",461.57,418.63,3.09,1.55,0],["L2122",478.39,432.68,1.55,3.09,0],["C0588",479.29,422.82,3.09,1.55,0],["L0590",474.04,422.2,3.09,1.55,0],["L2135",478.42,427.02,1.55,3.09,0],["C0522",467.41,419.41,1.55,3.09,0],["S2100",468.44,432.32,15.45,15.45,0],["L2102",469.47,442.38,3.09,1.54,0],["L2134",462.87,443.04,1.54,3.09,0],["L2139",478.48,440.07,1.54,3.09,0],["C2140",465.63,443.07,1.55,3.09,0],["C2141",474.45,442.36,3.09,1.54,0],["S0403",476.01,462.1,8.5,8.5,0],["C0461",463.46,468.88,1.54,3.09,0],["C0460",463.46,466.41,1.54,3.09,0],["C0459",467.36,458.78,3.09,1.55,0],["L0705",470.81,473.12,4.63,2.32,0],["C0454",462.14,462.39,3.09,1.54,0],["C0515",463.93,474.27,1.55,3.09,0],["L0454",462.14,459.67,3.09,1.54,0],["C0731",471.61,478.78,2.32,4.63,0],["C0723",469.64,476.81,4.63,2.32,0],["C0700",463.29,485.91,4.63,2.32,0],["L0707",478.37,485.92,4.63,2.32,0],["L0515",463.91,479.26,1.55,3.09,0],["U0700",471.33,522.06,50.2,66.42,0],["C0705",477.67,559.32,2.78,5.1,0],["C0707",469.95,559.32,2.32,4.63,0],["C0719",481.5,559.32,2.32,4.63,0],["C0706",473.81,559.32,2.32,4.63,0],["R5406",464.12,572.03,4.63,2.32,0],["Q5401",470.74,574.16,4.52,7.61,0],["CR0701",462.61,559.29,7.72,4.63,0],["CR5454",464.1,575.63,4.71,2.39,0],["C0189",480.14,576.87,2.32,4.63,0],["L0128",480.15,583.72,2.32,4.63,0],["TP5403",461.33,587.46,1.8,1.8,0],["J0112",488.22,259.52,16,9,90],["C6059",493.53,290.36,4.63,2.32,0],["C6063",481.1,290.31,4.63,2.32,0],["C0119",489.84,278.42,2.32,4.63,0],["R6065",481.04,285.53,7.72,3.86,0],["R6066",493.62,285.5,7.72,3.86,0],["L0113",493.36,278.42,2.32,4.63,0],["C0151",496.87,278.42,2.32,4.63,0],["L0118",500.39,278.42,2.32,4.63,0],["R6001",495.78,298.57,2.32,4.63,0],["C2137",499.34,316.97,4.63,2.32,0],["L2137",499.34,313.11,4.63,2.32,0],["L1931",488.52,311.79,4.63,2.32,0],["C1930",481.39,311.79,4.63,2.32,0],["S1901",486.29,318.61,8.5,8.5,0],["C1929",493.22,317.3,2.32,4.63,0],["C2116",488.14,334.55,4.64,2.32,0],["C2114",488.17,326.24,4.63,2.32,0],["C2113",488.17,329.89,4.63,2.32,0],["L2109",499.09,320.83,4.63,2.32,0],["C2117",488.14,338.07,4.64,2.32,0],["C2130",488.35,352.92,4.63,2.32,0],["R2101",488.22,342.94,4.63,2.32,0],["L2131",488.35,348.99,4.63,2.32,0],["L2130",488.3,356.69,4.63,2.32,0],["C2006",491.63,376.21,1.54,3.09,0],["C2010",496.78,370.33,4.63,2.32,0],["L2002",496.78,374.04,4.63,2.32,0],["L2008",496.78,366.5,4.63,2.32,0],["U2002",481.69,378.14,15.45,22.4,0],["C2007",492.48,380.24,3.09,1.55,0],["C2000",497.64,381.74,3.09,1.55,0],["C2001",497.68,378.91,3.09,1.54,0],["C2014",485.57,393.19,2.32,4.63,0],["L2004",498.44,392.58,2.32,4.63,0],["L2013",491.12,394.8,4.63,2.32,0],["L2012",493.28,384.99,4.63,2.32,0],["C2009",493.28,388.85,4.63,2.32,0],["S1900",498.06,414.57,8.5,8.5,0],["L0595",487.67,411.64,1.55,3.09,0],["C0587",487.67,406.42,1.55,3.09,0],["C1900",496.9,408.09,3.09,1.55,0],["R1906",491.41,417.01,1.55,3.09,0],["R1905",491.42,406.99,1.55,3.09,0],["R1904",491.41,412.05,1.55,3.09,0],["L2121",487.7,433.3,3.09,1.54,0],["C2143",482.5,428.18,3.09,1.54,0],["C2134",482.71,433.32,3.09,1.54,0],["C1907",492.48,430.27,1.54,3.09,0],["C1901",492.52,425.15,1.55,3.09,0],["R1902",497.04,421.26,3.09,1.54,0],["R1900",497.55,425.13,1.55,3.09,0],["R1901",500.26,429.66,1.54,3.09,0],["C1915",491.25,421.19,3.09,1.55,0],["C2145",495.56,440.51,1.55,3.09,0],["L2138",501.25,440.51,1.55,3.09,0],["C2144",498.54,440.5,1.55,3.09,0],["FL2105",487.14,439.87,12.36,6.18,0],["L0450",494.25,466.28,2.32,4.63,0],["C0452",492.72,459.93,4.63,2.32,0],["C0729",489.15,464.38,4.63,2.32,0],["C0708",485.59,464.38,4.63,2.32,0],["L0709",486.64,469.32,4.63,2.32,0],["C0737",483.62,462.41,2.32,4.64,0],["S0401",499.5,462.79,5.41,8.5,0],["C0717",499.07,493.18,2.32,4.64,0],["L0726",494.52,485.95,4.63,2.32,0],["C0728",485.29,485.9,4.63,2.32,0],["FL0702",481.03,477.45,12.36,9.27,0],["L0729",499.06,525.59,2.32,4.63,0],["C0703",492.12,557.98,4.63,2.32,0],["C0704",497.83,559.32,2.32,4.63,0],["J0106",493.62,580.44,16.22,15.45,0],["J0113",511.78,268.4,15.45,16.22,45],["R0104",518.51,282.93,2.32,4.63,0],["R0100",514.66,282.92,2.32,4.63,0],["J0143",506.3,292.35,16,9,90],["C2111",506,318.32,2.32,4.63,0],["C2109",512.05,320.6,4.63,2.32,0],["R2103",518.34,327.49,2.32,4.63,0],["C2108",518.34,338.3,2.32,4.63,0],["U2001",508.49,377.53,15.45,22.4,0],["L2010",519.22,392.99,2.32,4.63,0],["C2002",503.26,392.91,2.32,4.63,0],["C2003",506.79,392.91,2.32,4.63,0],["L2003",511.98,392.96,2.32,4.63,0],["C2015",515.58,392.96,2.32,4.63,0],["L0311",508.95,405.74,3.09,1.55,0],["C0301",521.7,416.4,1.54,3.09,0],["C0314",521.7,410.42,1.54,3.09,0],["C1908",503.43,408.1,3.09,1.55,0],["C0305",519.15,405.74,3.09,1.55,0],["C1927",504.51,416.98,1.54,3.09,0],["C0315",514.01,405.76,3.09,1.55,0],["C1903",504.54,411.99,1.55,3.09,0],["S0300",513.88,412.31,11.59,8.5,0],["C1906",504.32,428.1,1.55,3.09,0],["C1917",503.5,421.24,3.09,1.54,0],["C0404",516.23,420.52,2.32,4.63,0],["C0403",509.12,420.52,2.32,4.63,0],["L0401",512.67,420.52,2.32,4.63,0],["C1902",503.49,424,3.09,1.55,0],["FL0401",520.47,442.34,15.45,19.31,0],["L0155",515.42,454.66,4.63,2.32,0],["C0451",499.84,469.48,4.63,2.32,0],["L0107",513.67,459.84,2.32,4.63,0],["C0713",502.62,493.21,2.32,4.64,0],["C0332",517.3,493.88,4.63,2.32,0],["L0322",517.47,490.2,4.63,2.32,0],["L0727",501.16,486.01,4.63,2.32,0],["FL0701",496.65,478.03,13.9,10.81,0],["R0701",500.99,498.34,4.63,2.32,0],["C0709",500.91,514.64,4.63,2.32,0],["C0736",500.95,507.2,4.63,2.32,0],["C0735",500.95,510.8,4.63,2.32,0],["C0732",500.88,533.83,4.63,2.32,0],["C0710",500.91,518.51,4.63,2.32,0],["C0312",519.18,523.54,2.32,4.63,0],["C0730",502.73,525.58,2.32,4.63,0],["L0725",500.85,546.28,4.63,2.32,0],["L0703",500.93,537.38,4.63,2.32,0],["C0727",500.85,542.65,4.63,2.32,0],["C0190",505.41,571.06,3.09,1.54,0],["R0119",506.61,574.9,1.55,3.09,0],["R0120",509.82,571.87,2.32,4.63,0],["C0188",507.86,578.78,3.09,1.55,0],["J0142",533.29,273.03,16,9,45],["C0184",528.14,280.93,4.63,2.32,45],["C0187",530.72,283.42,2.32,4.63,45],["C0104",524.3,290.24,3.86,7.72,0],["L0124",525.61,278.46,2.32,4.63,45],["C0123",524.36,298.82,2.32,4.63,0],["C0185",533.86,326.82,2.32,4.63,0],["C0186",533.89,334.13,2.32,4.63,0],["C2115",519.88,322.08,4.63,2.32,0],["C2107",519.88,332.9,4.63,2.32,0],["C0120",533.92,319.96,2.32,4.63,0],["A0103",535.99,343.87,2.32,4.63,0],["R2100",519.86,357,4.63,2.32,0],["L2108",519.86,353.36,4.63,2.32,0],["R2214",534.22,367.68,2.32,4.63,0],["C0715",520.22,368.54,4.63,2.32,0],["CR2203",534.24,360.53,2.47,4.79,0],["RT0700",520.31,372.16,4.63,2.32,0],["L2107",519.86,360.69,4.63,2.32,0],["L2000",520.36,376.99,4.63,2.32,0],["L2011",520.36,384.1,4.63,2.32,0],["C2011",520.36,380.54,4.63,2.32,0],["R0401",531.04,437.05,2.32,4.63,0],["R0102",538.44,442.89,4.63,2.32,0],["C0405",531.14,445.05,2.32,4.63,0],["C0406",531.27,451.8,2.32,4.63,0],["J0102",524.99,470.4,16.22,15.45,0],["L0321",527.11,488.38,2.32,4.63,0],["C0331",528.86,494.06,4.63,2.32,0],["L0306",534.7,491.39,2.32,4.63,0],["FL0302",521.34,506.4,19.31,15.45,0],["C0333",525.16,528.62,4.63,2.32,0],["C0316",520.97,518.22,4.63,2.32,0],["L0300",523.34,523.49,2.32,4.63,0],["J0301",523.75,546.07,15.45,15.45,0],["J0141",547.69,324.78,15.45,16.22,0],["J0144",547.69,345.64,16,9,0],["J2201",547.69,366.1,16,9,0],["J0124",545.76,390.44,15.45,16.22,0],["J0125",548.46,451.45,16,9,0],["A0198",546.59,459.82,4.63,2.32,0],["C0125",539.94,459.82,4.63,2.32,0],["C0109",553.4,459.82,4.63,2.32,0],["J0123",548.46,468.06,16,9,0],["C0329",540.01,493.1,4.63,2.32,0],["L0323",545.28,491.28,2.32,4.63,0],["J0132",548.46,481.19,16,9,0],["J0300",545.37,510.54,15.45,15.45,0]],Ir=[["C7600",113.89,349.34,4.64,2.32,0],["FL7600",115.24,361.47,19.31,15.45,0],["A7605",114.73,373.45,4.63,2.32,0],["A7606",121.45,373.43,4.63,2.32,0],["J7604",112.9,341.4,16,9,0],["J7600",113.7,391.6,15.4,15.4,0]],Sf=[[[[515.4,358.35],[515.87,361.03],[516.49,362.35],[517.36,363.57],[518.41,364.58],[519.64,365.4],[521,365.97],[522.48,366.29],[550.81,366.31],[552.71,365.88],[554.44,365.01],[555.65,364.04],[556.86,362.51],[557.68,360.71],[558.05,358.32],[558.05,301.52],[557.74,299.32],[556.97,297.51],[555.76,295.92],[554.22,294.69],[552.44,293.87],[550.48,293.51],[522.93,293.51],[520.97,293.88],[519.16,294.72],[517.91,295.69],[516.64,297.24],[515.66,299.5],[515.39,301.52]],[[520.68,359.11],[520.67,301.6],[520.98,300.27],[522.01,299.17],[523.36,298.77],[549.93,298.77],[551.35,299.12],[552.42,300.19],[552.78,301.61],[552.82,358.46],[552.55,359.68],[551.61,360.73],[550.37,361.12],[523.07,361.12],[522.05,360.85],[521.12,360.07]]],[[[500.26,510.89],[500.4,512.7],[500.92,514.71],[501.5,516.06],[502.62,517.84],[504.04,519.39],[505.7,520.64],[507.01,521.34],[508.99,522.03],[511.78,522.37],[535.05,522.37],[538.2,521.92],[540.81,520.81],[543.04,519.12],[544.46,517.46],[545.77,514.99],[546.46,512.25],[546.49,489.99],[546.08,487.84],[544.98,485.28],[543.27,483.04],[541.1,481.29],[539.14,480.32],[536.42,479.65],[511.09,479.58],[508.26,480.11],[506.22,480.99],[503.92,482.65],[502.46,484.3],[501.34,486.2],[500.46,488.91],[500.26,491.09]],[[506.3,491.15],[506.66,489.15],[507.61,487.53],[509.08,486.32],[511.01,485.66],[535.27,485.62],[536.75,485.89],[538.1,486.56],[539,487.32],[539.78,488.38],[540.25,489.48],[540.47,490.66],[540.49,511.1],[540.21,512.58],[539.54,513.94],[538.66,514.94],[537.57,515.69],[536.31,516.17],[535.09,516.32],[511.53,516.32],[510.04,516.04],[508.69,515.37],[507.8,514.61],[507.09,513.67],[506.6,512.62],[506.34,511.48]]],[[[38.02,319.18],[38,356.07],[38.21,358.28],[38.84,360.46],[39.84,362.43],[41.19,364.18],[42.87,365.67],[44.19,366.51],[45.55,367.15],[48.02,367.9],[49.55,369.14],[52.91,369.27],[53.31,369.74],[53.55,371.09],[54.7,371.61],[55.48,371.48],[56.97,370.1],[57.75,370.17],[60.67,373.09],[60.81,373.61],[60.45,374.45],[60.52,375.04],[62.27,376.35],[62.85,377.75],[62.77,381.13],[62.3,382.05],[61.12,383.15],[61.03,385.06],[61.25,385.68],[62.54,386.92],[62.87,388.19],[62.89,479.2],[63.44,482.12],[64.35,484.24],[66.1,486.65],[69.23,489.24],[69.64,489.98],[69.78,490.9],[69.63,491.73],[69.14,492.56],[66.48,494.67],[64.65,496.94],[63.44,499.56],[62.96,501.76],[62.87,557.22],[63.11,559.66],[63.78,562.12],[65.83,565.14],[82.92,582.26],[84.87,583.85],[87.59,585.16],[90.63,585.75],[139.08,585.75],[141.97,585.21],[144.09,584.3],[146.5,582.54],[149.1,579.41],[149.85,579],[150.78,578.86],[151.61,579.03],[152.42,579.52],[154.38,582.03],[156.7,583.94],[159.37,585.19],[162.33,585.76],[306.86,585.74],[308.83,585.38],[310.68,584.67],[312.36,583.65],[313.83,582.32],[314.68,581.27],[315.65,579.62],[316.87,576.12],[317.9,574.1],[319.35,572.18],[320.65,570.94],[322.51,569.63],[324.69,568.63],[327.04,568.03],[328.83,567.87],[331.1,568.01],[333.43,568.59],[335.76,569.66],[337.14,570.59],[338.9,572.21],[340.36,574.16],[341.36,576.15],[342.67,579.84],[344.17,582.07],[345.57,583.42],[347.23,584.52],[349.03,585.27],[351,585.7],[456.62,585.77],[459.41,585.37],[461.75,584.38],[463.78,582.84],[465.38,580.84],[466.42,578.58],[466.84,576.65],[466.86,565.11],[466.32,562.71],[465.5,560.93],[464,558.95],[462.5,557.67],[459.73,556.29],[457.2,555.81],[427.27,555.79],[425.59,555.64],[424.65,555.4],[422.44,554.4],[421.15,553.43],[419.27,550.96],[418.66,549.52],[418.25,546.79],[418.25,484.74],[418.44,482.87],[419.24,480.59],[420.34,478.93],[428.87,470.3],[430.58,467.71],[431.36,465.6],[431.67,464.04],[431.77,459.25],[432.22,452.29],[433.06,450.45],[434.14,449.01],[435.67,447.69],[439.24,445.39],[440.74,443.83],[441.96,441.98],[442.8,439.99],[443.27,437.84],[443.35,432.59],[443.21,430.68],[442.39,427.83],[441.38,425.96],[440.48,424.77],[439.43,423.7],[437.74,422.42],[435.05,421.18],[433.61,420.82],[431.5,420.63],[404.84,420.63],[403.23,420.49],[400.49,419.53],[397.61,417.39],[395.72,416.3],[392.96,415.42],[389.63,415.1],[388.75,414.64],[388.1,413.86],[387.8,412.86],[387.96,411.7],[389.83,409.25],[390.91,407.37],[391.63,405.31],[391.97,403.12],[391.99,331.35],[391.52,328.05],[389.03,323.83],[385.69,321.05],[381.43,319.8],[329.01,319.8],[328.07,319.45],[281.04,319.45],[279.28,319.57],[277.1,320.1],[274.99,321.06],[273.09,322.43],[264.31,331.18],[262.37,333.73],[261.45,335.79],[261.04,337.34],[260.85,338.95],[261.08,339.91],[260.79,343.28],[260.34,345.46],[259.64,347.01],[256.24,352.96],[255.65,354.41],[255.13,356.68],[255.02,361.02],[254.83,361.81],[253.88,362.97],[252.43,363.41],[251.44,363.21],[250.59,362.65],[233.93,345.96],[233.12,344.85],[231.67,340.61],[231.26,338.57],[230.77,337.19],[229.32,334.68],[227.84,333.06],[226.65,332.1],[224.78,331.03],[222.72,330.31],[219.78,329.95],[170.74,329.98],[168.46,330.35],[165.68,331.48],[163.79,332.8],[160.96,335.38],[158.34,336.58],[156.46,336.88],[150.21,336.9],[147.21,336.46],[144.1,334.97],[143.03,334.11],[141.61,332.49],[140.43,330.34],[139.75,327.68],[139.51,318.05],[138.97,315.91],[138.03,313.91],[136.75,312.12],[134.61,310.19],[132.69,309.08],[129.96,308.22],[127.74,308.01],[119.22,308],[118.41,307.81],[117.14,307.06],[112.82,307.04],[112.23,306.57],[112,305.09],[111.26,304.67],[110.09,304.65],[109.57,304.89],[109.28,305.38],[109.2,306.54],[108.7,307.01],[104.53,307.04],[103.88,306.54],[103.67,304.89],[102.86,304.46],[102.33,304.55],[101.93,304.9],[101.74,306.5],[101.27,306.99],[96.86,307.05],[95.78,306.76],[94.45,307.69],[93.41,308],[48.7,308.08],[46.59,308.48],[44.55,309.28],[42.7,310.44],[41.11,311.9],[39.79,313.64],[39.07,314.99],[38.36,317.03]],[[156.43,496.83],[156.88,494.74],[157.96,492.92],[179.05,471.73],[180.73,469.34],[181.92,466.66],[182.55,463.91],[182.68,461.94],[182.69,406.56],[182.85,405.71],[183.33,404.88],[183.96,404.32],[184.78,403.97],[257.18,404],[258.94,404.58],[260.37,405.54],[271.16,416.31],[272.71,417.66],[275.9,419.46],[278.46,420.22],[280.28,420.46],[391.08,420.5],[392.46,420.72],[393.84,421.25],[396.6,423.32],[398.86,424.61],[400.51,425.24],[403.03,425.79],[431.38,425.9],[433.14,426.12],[434.64,426.72],[435.85,427.57],[436.79,428.6],[437.58,430],[438.05,431.97],[438.09,435.92],[438.64,437.46],[438.39,438.97],[437.54,440.59],[436.44,441.85],[435.36,442.45],[433.93,442.59],[432.12,443.74],[430.18,445.52],[428.59,447.64],[427.17,450.74],[426.6,453.35],[426.54,454.61],[427.13,455.78],[427.27,456.62],[427.24,463.06],[426.68,465.4],[425.91,466.67],[424.14,467.62],[415.85,476.1],[414.03,479.3],[413.1,482.8],[412.98,546.82],[413.23,549.48],[414.34,552.91],[415.67,555.16],[416.82,556.56],[418.15,557.81],[420.31,559.28],[423.67,560.62],[427.2,561.06],[455.95,561.06],[457.79,560.55],[459.4,561.03],[461.17,562.55],[462.11,564.45],[462.1,565.39],[461.64,566.74],[461.64,574.85],[462.1,576.17],[462.05,577.38],[461.38,578.72],[460.33,579.89],[458.93,580.77],[457.85,581.02],[455.96,580.5],[352.89,580.5],[351.61,580.97],[350.67,581.02],[348.76,580.18],[347.19,578.63],[346.73,577.48],[346.8,575.84],[345.38,572.3],[343.5,569.47],[341.12,567.02],[338.37,565.07],[335.28,563.65],[331.99,562.81],[328.63,562.59],[326.31,562.8],[323.02,563.62],[319.96,565.01],[317.2,566.94],[315.52,568.55],[313.47,571.23],[312.38,573.22],[310.99,577.12],[310.23,578.43],[308.58,579.82],[306.53,580.47],[163.12,580.5],[161.33,580.27],[159.43,579.42],[157.89,578.03],[156.86,576.23],[156.43,574.21]],[[263.98,348.43],[264.64,346.79],[265.21,344.29],[265.31,343.04],[264.95,341.82],[265.04,340.81],[266.05,339.24],[266.47,337.42],[267.22,335.91],[276.55,326.42],[277.95,325.45],[279.55,324.88],[281.05,324.72],[327.8,324.72],[328.13,324.57],[328.34,324.21],[328.39,321.61],[328.68,321.24],[329.13,321.1],[381.21,321.1],[385.01,322.19],[387.95,324.59],[389.26,327.07],[389.14,327.5],[388.78,327.81],[386.54,327.9],[386.12,328.48],[386.57,329.99],[386.72,331.45],[386.72,402.32],[386.59,403.71],[386.09,405.23],[385.05,406.8],[383.7,407.96],[382.01,408.75],[380.13,409.04],[282.9,409.04],[281.48,408.9],[280.02,408.41],[278.1,407.06],[262.24,391.19],[261.17,389.77],[260.53,388.2],[260.31,386.43],[260.33,357.66],[261,355.16],[261.14,353.5]],[[250.12,395.01],[252.37,392.06],[253.1,391.46],[254.28,391.14],[255.35,391.34],[256.33,392.05],[258.26,394.77],[258.57,395.95],[258.36,397.03],[257.63,398.02],[256.48,398.56],[252.51,398.61],[251.5,398.4],[250.4,397.51],[249.94,396.3]],[[43.27,319.93],[43.74,317.47],[45.04,315.42],[46.99,313.96],[49.33,313.32],[105.59,313.29],[107.61,312.67],[128.66,312.71],[130.33,313.36],[132.26,315.06],[133.3,316.29],[133.97,317.62],[134.4,319.54],[134.95,320.47],[135.15,321.28],[135.14,325.16],[134.41,326.98],[134.66,329.34],[135.5,332.23],[137.52,336.03],[137.75,337.9],[138.29,338.32],[140.07,338.6],[143.41,340.66],[146.24,341.68],[149.47,342.15],[150.87,341.53],[151.66,341.4],[154.9,341.45],[156.58,342.15],[159.6,341.71],[161.37,341.11],[163.77,339.85],[168.31,336.06],[169.51,335.54],[171.01,335.25],[219.77,335.22],[221.9,335.56],[224.02,336.73],[224.77,337.42],[225.58,338.57],[226.21,340.09],[226.71,343.08],[227.52,345.58],[228.35,347.24],[229.89,349.35],[246.49,366],[248.01,366.74],[248.81,367.74],[249.43,369.76],[248.85,371.66],[248.85,385.82],[248.51,387.88],[247.69,389.55],[246.48,390.88],[244.89,391.87],[242.98,392.39],[192.11,392.43],[190.52,392.8],[182.31,392.81],[179.03,393.97],[176.87,395.32],[175.51,396.49],[173.83,398.46],[172.52,400.73],[171.66,403.2],[171.26,405.78],[171.23,460.59],[170.99,462.43],[170.41,463.86],[169.56,465.06],[151.89,482.75],[151.25,484.14],[150.31,484.99],[149.12,485.51],[148.11,485.69],[146.18,485.12],[74.84,485.12],[72.66,484.77],[70.93,483.89],[69.46,482.45],[68.5,480.62],[68.15,478.81],[68.14,408.06],[67.47,406.63],[67.33,405.8],[67.31,384.71],[67.49,383.74],[68.11,382.65],[68.34,380.77],[69.26,379.64],[70.53,379.18],[123.09,379.17],[125.16,379.01],[126.75,378.65],[129.77,377.36],[131.74,375.95],[133.41,374.23],[134.76,372.19],[135.43,370.69],[135.27,369.39],[135.27,358.14],[135.46,357.16],[136.34,355.66],[136.34,340.45],[136.02,339.9],[135.42,339.68],[134.16,339.93],[132.61,339.7],[132.16,339.92],[131.88,340.36],[131.76,367.06],[131.22,369.14],[130.2,371],[128.75,372.58],[127.08,373.7],[125.08,374.44],[123.15,374.67],[92.13,374.67],[90.72,375.34],[89.87,375.48],[77.22,375.48],[76.39,375.33],[75.09,374.67],[69.52,374.62],[68.6,374.24],[67.88,373.54],[66.61,370.5],[64.71,367.65],[63.45,366.36],[61.38,364.81],[59.01,363.64],[55.68,362.81],[54.38,362.74],[52.65,363.46],[50.69,363.35],[49.56,362.73],[47.78,362.35],[46.28,361.62],[44.85,360.36],[43.94,358.96],[43.46,357.62],[43.27,356.09]],[[146.42,494.4],[145.98,493.43],[145.98,492.37],[146.46,491.3],[147.27,490.6],[148.79,490.21],[149.78,490.24],[150.74,490.66],[151.51,491.53],[151.82,492.52],[151.72,493.52],[151.24,494.8],[150.34,495.67],[149.36,496],[148.2,495.88],[147.34,495.38]],[[67.42,506.82],[68.12,505.11],[68.33,501.64],[69.18,499.65],[70.09,498.51],[71.18,497.63],[72.49,496.98],[74.02,496.62],[121.63,496.57],[123.01,495.99],[123.74,495.88],[137.02,495.9],[141.01,497.13],[142.85,498.34],[143.8,499.45],[144.46,500.65],[144.82,501.84],[144.97,503.28],[144.97,573.9],[144.83,575.19],[144.47,576.39],[143.12,578.46],[142.16,579.29],[141.06,579.92],[139.67,580.37],[138.38,580.5],[91.97,580.5],[90.05,581.08],[88.63,580.75],[87.24,579.95],[86.24,578.13],[69.84,561.72],[68.99,560.53],[68.36,558.98],[68.14,557.2],[68.14,517.79],[67.41,515.82]]]],bf=[[[[162.26,468],[162.94,469.32],[163.06,470.1],[163.05,472.68],[162.48,474.28],[162.7,474.96],[163.25,475.28],[164.48,475.22],[165.46,475.51],[168.47,478.49],[173.29,480.87],[174.95,482.42],[176.31,484.66],[176.73,485.9],[177,487.56],[177.16,500.43],[178.02,502.83],[180.12,505.66],[180.31,506.81],[179.99,508.28],[180.71,509.61],[181.51,509.95],[182.16,509.79],[183.1,507.97],[184.36,507.11],[188.91,507],[190.07,507.28],[191.47,508.25],[197.17,508.15],[197.59,508.39],[198.05,509.09],[198.57,509.3],[199.13,509.17],[199.72,508.48],[200.23,508.29],[204.44,508.3],[204.85,508.51],[205.33,509.16],[205.84,509.35],[207.25,508.84],[208.28,508.81],[209.45,509.33],[210.62,510.6],[211.11,511.34],[212.15,513.9],[212.36,515.17],[212.4,538.72],[212.8,541.89],[213.96,544.82],[215.85,547.42],[218.3,549.45],[219.7,550.21],[221.88,551],[225.1,551.41],[286.21,551.42],[287.24,551.73],[288.04,552.4],[288.5,553.32],[288.72,554.8],[289.5,555.55],[290.25,555.64],[292.22,555.08],[294.37,555.65],[296.43,555.08],[298.57,555.66],[299.25,555.5],[299.77,555.04],[300.16,553.21],[300.68,552.3],[301.43,551.7],[302.42,551.42],[365.56,551.41],[366.6,551.63],[367.8,552.55],[368.3,552.7],[369.14,552.48],[373.56,552.48],[374.52,552.67],[375.92,551.69],[377.09,551.41],[417.95,551.41],[420.68,551.11],[422.92,550.39],[424.99,549.26],[427.65,547.07],[429.1,546.75],[430.55,547.32],[431.41,548.62],[431.6,556.9],[432.01,558.69],[432.75,560.35],[433.79,561.86],[437.33,565.94],[439.24,567.27],[441.4,568.11],[443.78,568.4],[498.61,568.4],[501.05,568.14],[503.03,567.5],[504.28,566.87],[505.91,565.7],[506.91,564.72],[508.1,563.14],[508.78,561.87],[509.43,560.01],[509.78,557.23],[509.73,460.61],[509.39,458.81],[508.48,456.68],[507.04,454.79],[504.34,452.6],[503.89,451.67],[503.85,450.5],[504.38,449.38],[506.56,447.09],[507.6,445.15],[508.16,442.91],[508.26,437.68],[508.69,435.49],[509.99,433],[512.26,430.76],[512.65,429.1],[513.16,428.2],[514.48,427.39],[517.41,427.03],[518.84,427.5],[519.9,428.81],[520.58,429.28],[521.9,429.15],[523.51,428.63],[525.48,427.48],[527.39,425.5],[528.47,423.49],[529.02,421.27],[529.08,381.53],[528.57,380.66],[527.23,379.58],[526.89,378.88],[526.77,378.08],[526.78,375.69],[526.96,374.93],[527.49,374.1],[528.86,373.02],[529.09,372.4],[529.09,314.56],[528.81,312.02],[528.15,309.96],[526.74,307.54],[524.75,305.51],[522.37,304.04],[519.65,303.18],[517.53,302.99],[494.34,302.99],[492.82,302.66],[488.75,302.67],[487.31,302.96],[486.04,302.67],[481.82,302.68],[480.39,302.99],[473.25,303.02],[470.42,303.7],[467.91,305.26],[463.49,309.52],[462.03,310.42],[460.42,311.02],[458.14,311.33],[449.95,311.38],[447.9,311.74],[445.92,312.48],[444.1,313.57],[442.49,315],[440.87,317.22],[440,319.19],[438.16,326.01],[438.37,327.74],[437.71,329.42],[437.68,333.19],[437.37,335.04],[436.75,336.67],[433.98,341.56],[433.24,343.79],[433.06,345.53],[433,354.5],[432.28,355.8],[430.9,356.51],[429.38,356.31],[426.82,354.23],[425.49,353.4],[423.36,352.49],[421.79,352.1],[419.47,351.89],[398.16,351.87],[397.31,351.65],[396.06,350.84],[391.71,350.8],[390.39,350.07],[389.88,350.21],[389.08,350.86],[384.3,350.89],[382.99,351.68],[381.96,351.88],[310.76,351.88],[309.55,351.59],[308.16,350.55],[303.91,350.52],[302.76,350.05],[301.64,350.47],[296.36,350.35],[294.84,351.58],[293.63,351.88],[244.18,351.89],[242.43,352.07],[240.98,352.54],[238.91,353.83],[237,355.92],[235.38,356.55],[234.95,357.05],[234.88,360.62],[234.32,361.76],[234.82,363.05],[234.82,367.4],[234.38,368.52],[235.25,370.14],[235.35,371.36],[235.1,372.15],[234.42,373.26],[232.52,375.2],[231.74,375.72],[229.26,376.72],[227.95,376.95],[210.6,376.99],[208.84,377.17],[207.4,377.63],[206.07,378.35],[204.63,379.59],[203.72,380.8],[202.89,382.59],[202.53,384.55],[202.51,410.07],[202.38,412.17],[201.79,414.84],[201.02,416.84],[199.57,419.34],[197.78,421.44],[196.29,422.74],[194.54,423.91],[192.06,425.07],[190.19,425.62],[188.18,425.95],[171.81,426.13],[170.37,426.51],[168.67,427.36],[167.49,428.31],[166.51,429.45],[165.44,431.6],[165.07,433.59],[165.04,464.62],[164.83,465.4],[164.29,466.2],[162.38,467.35]],[[438.25,345.34],[438.51,344.04],[441.53,338.91],[442.5,336.31],[442.94,333.58],[442.95,328.38],[444.7,322.03],[445.49,320.89],[445.83,319.94],[446.26,319.72],[447.6,319.7],[448.07,319.51],[448.89,317.72],[450.03,316.81],[451.02,316.61],[459.2,316.57],[462.77,315.82],[466.04,314.18],[467.49,313.06],[470.32,310.29],[472.78,308.48],[473.54,308.29],[517.56,308.27],[519.13,308.47],[520.79,309.16],[521.99,310.11],[523,311.44],[523.58,312.85],[523.81,314.48],[523.79,318.62],[523.52,319.53],[522.63,320.77],[522.6,323.09],[522.74,323.62],[523.55,324.64],[523.81,325.76],[523.81,349.47],[523.52,350.67],[522.59,352],[522.57,354.48],[522.4,355.18],[522.57,355.88],[522.57,358.07],[522.39,358.84],[522.57,359.57],[522.6,362.13],[523.61,363.58],[523.81,364.91],[523.63,365.87],[522.93,367.16],[522.81,370.29],[523.02,371.05],[523.01,373.23],[522.34,374.07],[522.2,374.56],[522.35,375.09],[523.05,375.87],[523.01,378.74],[523.62,379.9],[523.8,380.66],[523.81,396.01],[523.4,397.42],[522.44,398.3],[521.19,398.61],[440.96,398.61],[439.53,398.2],[438.64,397.24],[438.33,396.01]],[[439.36,412.5],[439.56,411.96],[439.55,408.65],[439.96,407.63],[439.45,406.22],[439.5,405.02],[440.35,403.71],[441.74,403.13],[519.15,403.13],[520.3,403.53],[521.08,404.3],[521.48,405.45],[521.47,407.85],[521.81,408.29],[522.61,408.66],[522.85,409.07],[522.8,411.88],[522.43,412.28],[521.29,412.63],[520.99,413.55],[521.35,414.25],[522.43,414.54],[522.83,415.01],[522.74,418.66],[523.5,420.11],[523.59,421.17],[523.38,421.93],[522.89,422.7],[521.37,423.81],[519.84,424.06],[519.08,423.86],[517.92,423.2],[515.03,423.28],[513.64,424.47],[511.57,425.26],[509.33,426.47],[507.27,428.13],[505.1,430.81],[503.91,433.21],[502.97,436.91],[502.29,438.18],[502.42,439.06],[502.34,442.02],[501.92,442.4],[501.08,442.48],[500.64,442.72],[499.88,444.63],[499.23,445.27],[498.51,445.62],[444.53,445.71],[443.39,445.32],[442.28,444.33],[440.77,444.24],[440.31,443.97],[440.12,443.52],[440.06,441.05],[438.81,439.79],[438.38,438.76],[438.33,414.58],[438.62,413.41]],[[436.51,506.68],[437,506.01],[438.05,505.2],[442.25,497.92],[442.33,496.32],[443.28,493.63],[443.75,491.01],[444.49,489.61],[444.53,462.59],[444.78,461.31],[445.27,460.16],[445.92,459.23],[446.88,458.34],[448.5,457.49],[450.4,457.18],[499.59,457.18],[501.45,456.71],[502.45,456.94],[503.43,457.57],[504.62,459.01],[504.97,460.27],[504.5,462.07],[504.5,557.26],[504.14,559.3],[503.17,560.99],[502.25,561.88],[501.19,562.54],[500,562.96],[498.58,563.13],[443.75,563.12],[442.29,562.87],[441,562.13],[437.58,558.13],[437.04,557.11],[436.81,556.04],[436.79,509.98],[436.19,507.96]],[[434.44,453.18],[434.32,451.88],[434.83,450.72],[435.82,449.93],[437.06,449.71],[441.9,451.26],[442.81,452.23],[443.12,453.65],[442.7,454.9],[440.66,457.46],[439.77,458.05],[438.61,458.24],[437.58,457.94],[436.79,457.3]],[[170.35,472.24],[170.37,460.61],[171.02,459.33],[172.57,458.41],[172.91,457.76],[172.92,433.9],[173.31,432.26],[173.71,431.83],[175.5,431.31],[188.7,431.2],[191.28,430.78],[194.92,429.61],[197.3,428.41],[200.46,426.15],[203.15,423.35],[205.76,419.37],[207.08,418.59],[207.88,418.53],[208.77,418.76],[210.09,419.92],[210.58,420.1],[230.23,420.11],[230.89,419.83],[231.44,418.91],[232.12,418.29],[233.59,417.89],[235.79,418.51],[237.88,419.74],[238.54,421.12],[238.29,422.89],[238.5,423.49],[249.62,434.6],[250.13,434.79],[250.69,434.65],[252.87,432.58],[253.02,431.97],[252.76,431.39],[241.03,419.66],[238.83,417.87],[236.48,416.64],[233.94,415.87],[232.11,415.63],[209.94,415.59],[209.02,415.31],[208.36,414.83],[207.88,414.16],[207.62,413.27],[207.78,410.11],[207.78,385.45],[208.22,384.01],[209.12,383.18],[210.18,382.86],[233.86,382.85],[236.65,382.73],[237.13,382.54],[237.51,381.72],[236.82,380.14],[236.88,378.84],[239.71,374.73],[240.71,372.37],[241.15,370.62],[241.35,368.57],[240.74,367.33],[240.61,366.54],[240.68,360.93],[241.95,358.25],[242.65,357.61],[243.5,357.24],[253.76,357.17],[254.76,357.49],[255.86,358.51],[256.41,358.69],[256.98,358.51],[258.11,357.47],[259.33,357.16],[326.27,357.16],[328.31,356.48],[333.63,357.17],[371.71,357.16],[377.13,356.55],[378.17,356.81],[379.48,357.74],[379.95,358.49],[380.15,359.51],[380.15,392.53],[380.31,394.55],[380.16,395.34],[379.72,396.13],[378.87,396.79],[377.73,397.07],[354.48,397.11],[351.05,397.82],[348.56,398.96],[345.75,401.13],[315.43,431.45],[315.21,432.02],[315.39,432.61],[317.81,434.76],[318.32,434.76],[318.73,434.51],[348.23,405.01],[348.49,404.36],[348.23,403.32],[348.27,402.41],[349,401.1],[350.33,400.27],[352.31,399.51],[353.41,399.35],[354.4,399.61],[355.2,400.21],[355.91,401.31],[356.47,401.56],[377.72,401.57],[378.47,401.18],[378.92,399.84],[379.55,399.05],[380.42,398.56],[381.4,398.44],[382.56,398.8],[383.9,399.87],[385.35,400.72],[388.06,401.5],[424.49,401.58],[425.93,402.16],[426.78,403.45],[426.88,445.81],[427.62,447.36],[427.98,449.83],[427.98,487.52],[428.35,488.56],[428.36,493.11],[427.85,494.9],[427.02,496.12],[425.58,496.69],[394.99,496.7],[392.47,496.9],[390.5,497.34],[387.81,498.4],[385.34,499.93],[383.81,501.24],[381.94,503.42],[380.88,505.15],[379.75,507.82],[379.12,510.66],[378.98,543.74],[378.4,545.18],[377.11,546.03],[224.86,546.13],[222.42,545.74],[220.52,544.77],[219.15,543.52],[218.13,541.95],[217.54,540.18],[217.39,538.68],[217.39,521.73],[216.9,519.91],[216.91,517.83],[217.39,516.35],[217.39,515.53],[217.15,513.72],[216.63,512.03],[216.66,510.71],[215.25,508.02],[213.6,505.99],[210.94,503.86],[208.57,502.68],[206.09,501.97],[203.42,501.72],[184.99,501.72],[184.13,501.56],[183.36,501.13],[182.67,500.34],[182.33,499.35],[182.25,487.06],[181.8,484.44],[180.88,481.96],[179.47,479.64],[177.68,477.65],[174.79,475.6],[171.45,474.13],[170.72,473.32]],[[383.79,393.82],[384.66,391.85],[384.66,359.75],[384.94,358.58],[385.61,357.75],[386.46,357.29],[387.26,357.16],[419.87,357.17],[421.36,357.41],[422.91,358],[424.17,358.84],[425.32,360.02],[426.48,362.16],[426.88,364.65],[426.88,394.47],[426.59,395.65],[425.92,396.48],[425.08,396.94],[424.28,397.07],[389.84,397.07],[388.35,397.82],[387.18,397.94],[386.4,397.72],[385.49,397.12],[384.61,396.25],[384.01,395.32]],[[387.29,531.65],[385.43,531.39],[384.64,531.04],[383.94,530.34],[383.54,529.35],[383.52,512.02],[383.87,509.77],[384.83,507.31],[386.08,505.42],[387.96,503.59],[389.28,502.71],[391.18,501.85],[393.08,501.36],[394.91,501.21],[421.2,501.2],[422.38,501.49],[423.21,502.16],[423.78,503.55],[423.82,508.17],[424.94,509.49],[425.33,510.67],[425.33,538.74],[425.13,540.45],[424.62,541.9],[423.67,543.41],[422.48,544.57],[420.51,545.67],[418.54,546.1],[393.38,546.13],[392.6,546.01],[391.8,545.6],[390.78,544.17],[390.32,543.86],[386.07,543.82],[385.15,543.63],[384.23,543.02],[383.6,541.93],[383.5,539.31],[383.7,538.3],[384.25,537.49],[384.91,537],[387.49,536.53],[388.27,536.03],[388.9,535.1],[389.08,534.19],[388.93,533.17],[388.49,532.43]]],[[[256.76,433.8],[256.71,437.19],[257.02,437.66],[257.56,437.87],[310.61,437.87],[311.18,437.69],[311.54,437.19],[311.64,434.31],[311.36,433.64],[310.69,433.37],[257.57,433.37]]],[[[154.56,264.96],[154.57,274.58],[154.95,276.61],[155.79,278.39],[156.76,279.64],[158.28,280.91],[160.11,281.77],[162.62,282.16],[207.43,282.14],[209.49,281.69],[211.73,280.46],[218.88,273.34],[219.93,272.05],[220.81,270.24],[221.17,268.66],[221.2,260.31],[220.58,257.9],[219.28,255.81],[217.41,254.22],[215.13,253.26],[213.15,253.02],[190.76,253.04],[188.19,253.66],[184.97,255.63],[182.76,256.53],[181.59,256.77],[162.61,256.88],[159.92,257.35],[157.73,258.52],[156.03,260.3],[154.93,262.49]],[[159.87,274.58],[159.87,264.03],[160.32,263.12],[161.04,262.48],[161.99,262.14],[181.25,262.12],[183.28,261.83],[186.12,260.94],[187.97,260.01],[190.03,258.57],[190.82,258.3],[206.03,258.35],[207.4,259.09],[207.91,259.86],[208.11,260.6],[208.07,274.8],[207.71,275.69],[207.17,276.3],[206.48,276.71],[205.55,276.89],[162.03,276.83],[160.63,276.06],[160.14,275.39]]]],Cf=[[[545.76,590.09],[545.53,591.39],[544.97,592.43],[544.12,593.25],[543.51,593.6],[542.84,593.84],[541.9,593.95],[531.86,593.95],[531.8,589.26],[531.42,587.8],[530.9,586.79],[529.94,585.62],[528.72,584.72],[527.33,584.14],[525.83,583.91],[524.32,584.06],[522.9,584.57],[521.64,585.41],[520.85,586.23],[520.42,586.85],[519.79,588.23],[519.55,589.34],[519.5,593.95],[97.06,593.95],[96.29,593.88],[95.56,593.65],[94.89,593.29],[93.91,592.44],[93.26,592.04],[92.55,591.77],[91.55,591.64],[75.18,591.65],[74.43,591.78],[73.72,592.05],[71.88,593.43],[71.19,593.75],[70.45,593.92],[55.31,593.95],[54.08,593.86],[53.16,593.65],[51.84,593.13],[51.02,592.65],[49.59,591.42],[48.73,590.28],[47.95,588.56],[47.6,586.7],[47.54,488.74],[47.37,488.03],[47.07,487.37],[46.48,486.6],[45.93,486.13],[45.07,485.68],[42.95,485.14],[41.21,484.39],[40.15,483.72],[38.73,482.47],[37.57,480.98],[36.71,479.29],[36.18,477.47],[36.02,476.22],[36,291.27],[36.07,290.54],[36.36,289.64],[51.41,257.46],[52.03,256.71],[52.81,256.14],[53.71,255.78],[54.68,255.66],[182.23,255.65],[183.38,255.39],[184.21,254.95],[184.91,254.31],[185.9,252.97],[186.64,252.38],[187.72,251.91],[188.67,251.8],[257.51,251.85],[258.63,252.21],[259.59,252.89],[260.05,253.43],[260.41,254.05],[260.73,255.19],[260.76,305.71],[260.91,306.78],[261.41,307.85],[262.03,308.57],[263.01,309.22],[263.91,309.51],[264.62,309.57],[324.48,309.57],[325.55,309.72],[326.42,310.09],[327.34,310.84],[327.88,311.61],[328.27,312.72],[328.34,313.43],[328.34,324.01],[328.56,325.31],[329.13,326.35],[329.79,327.03],[330.59,327.52],[331.73,327.85],[433.77,327.88],[435.07,327.65],[436.11,327.09],[436.92,326.24],[437.45,325.18],[437.63,324.01],[437.64,314.72],[437.77,314.02],[438.03,313.36],[438.55,312.57],[439.44,311.79],[440.3,311.39],[442.01,310.95],[443.01,310.33],[443.5,309.82],[444,309.01],[444.23,308.34],[444.34,307.64],[444.35,284.01],[444.26,283.19],[444.05,282.51],[443.71,281.88],[443.27,281.33],[442.73,280.86],[441.68,280.33],[439.97,279.9],[439.34,279.56],[438.79,279.11],[438.08,278.17],[437.81,277.51],[437.66,276.82],[437.63,251.8],[444.1,251.85],[444.85,252.05],[445.56,252.38],[446.57,253.19],[447.28,254.28],[447.6,255.27],[447.67,256.04],[447.67,263],[447.77,264.5],[448.23,266.51],[449.06,268.4],[450.21,270.1],[451.15,271.11],[452.2,271.99],[453.35,272.74],[454.58,273.34],[455.88,273.79],[457.23,274.08],[458.59,274.19],[459.97,274.14],[461.32,273.92],[462.64,273.54],[463.9,273],[465.09,272.31],[466.18,271.48],[467.61,269.99],[468.4,268.87],[469.32,267.03],[469.73,265.72],[469.98,264.37],[470.07,263],[470.07,256.04],[470.24,254.86],[470.65,253.91],[471.28,253.08],[472.31,252.3],[473.28,251.92],[474.32,251.8],[479.34,251.8],[480.17,252.34],[481.54,252.95],[482.5,253.2],[483.97,253.34],[484.01,258.55],[484.19,259],[484.5,259.37],[484.91,259.63],[485.38,259.75],[491,259.75],[491.46,259.65],[491.94,259.35],[492.29,258.9],[492.44,258.36],[492.47,253.34],[497.1,253.34],[497.88,254.04],[499.18,254.85],[500.6,255.39],[502.11,255.64],[526.01,255.66],[527.03,255.8],[528.16,256.31],[528.74,256.79],[558.14,286.2],[558.89,287.24],[559.15,287.94],[559.27,288.68],[559.28,557.65],[559.12,558.73],[558.62,559.8],[558.01,560.51],[557.02,561.16],[556.35,561.4],[555.65,561.51],[549.62,561.52],[548.77,561.61],[547.88,561.93],[547.1,562.45],[546.46,563.15],[546.02,563.99],[545.82,564.67],[545.76,565.38]],[[158.42,405.5],[158.43,408.96],[158.67,410.16],[159.04,411.01],[159.56,411.77],[160.7,412.79],[161.52,413.22],[162.7,413.55],[163.62,413.6],[164.54,413.48],[165.42,413.2],[166.23,412.76],[167.16,411.96],[167.71,411.22],[168.12,410.39],[168.42,409.2],[168.41,404.82],[168.1,403.63],[167.68,402.81],[167.12,402.08],[166.18,401.29],[165.07,400.75],[163.56,400.48],[162.34,400.6],[160.91,401.16],[159.93,401.9],[159.17,402.86],[158.65,403.98]],[[100.11,488.4],[99.99,489.35],[99.53,490.44],[98.93,491.17],[97.58,492.17],[96.95,492.87],[96.5,493.7],[96.25,494.86],[96.24,552.25],[96.34,553.09],[96.56,553.77],[97.03,554.58],[97.51,555.11],[98.08,555.53],[98.72,555.85],[99.4,556.04],[100.11,556.11],[168.07,556.11],[169.77,555.92],[171.12,555.48],[172.37,554.81],[173.8,553.57],[174.39,552.83],[175.1,551.6],[175.57,550.26],[175.78,548.86],[175.8,488.14],[175.61,486.45],[175.17,485.1],[174.5,483.85],[173.26,482.42],[172.13,481.56],[170.85,480.93],[169.49,480.55],[168.07,480.42],[103.59,480.43],[102.67,480.64],[101.63,481.2],[100.95,481.86],[100.46,482.67],[100.22,483.34],[100.11,484.04]],[[83.5,387.74],[83.42,388.51],[83.11,389.43],[82.59,390.24],[82.07,390.75],[81.46,391.15],[80.79,391.43],[79.31,391.66],[78.39,391.96],[77.57,392.48],[76.9,393.18],[76.44,394.03],[76.19,394.97],[76.15,400.17],[76.03,400.87],[75.78,401.53],[75.27,402.33],[74.39,403.11],[73.76,403.44],[72.11,403.98],[71.15,404.66],[70.69,405.2],[70.34,405.82],[70.1,406.49],[69.99,407.19],[70.02,450.46],[70.19,451.15],[70.48,451.8],[71.21,452.73],[72.18,453.39],[73.6,453.84],[74.45,454.26],[75.16,454.88],[75.71,455.66],[76.05,456.54],[76.16,457.24],[76.21,462.49],[76.48,463.4],[77.1,464.4],[77.61,464.89],[78.42,465.39],[79.32,465.68],[80.02,465.74],[146.45,465.74],[147.75,465.52],[148.39,465.22],[148.97,464.8],[149.61,464.1],[149.96,463.49],[150.24,462.59],[150.31,461.88],[150.31,399.32],[150.46,398.24],[150.84,397.37],[151.41,396.62],[152.15,396.03],[153.01,395.64],[153.93,395.46],[188.54,395.46],[189.39,395.36],[190.28,395.04],[191.06,394.52],[191.7,393.82],[192.14,392.98],[192.37,392.07],[192.4,377.69],[192.5,376.85],[192.82,375.96],[193.19,375.35],[193.67,374.83],[194.24,374.4],[194.88,374.09],[196.03,373.84],[198.42,373.78],[199.11,373.6],[199.75,373.3],[200.33,372.89],[200.97,372.19],[201.32,371.58],[201.56,370.91],[201.67,369.97],[201.65,311.66],[201.45,310.74],[201.02,309.9],[200.4,309.18],[199.84,308.75],[199.2,308.44],[198.52,308.24],[195.89,308.16],[194.74,307.87],[194.12,307.53],[193.57,307.08],[193.11,306.54],[192.75,305.93],[192.47,305.02],[192.4,304.32],[192.38,290.04],[192.25,289.34],[191.99,288.68],[191.31,287.72],[190.77,287.26],[189.93,286.81],[189.25,286.62],[188.54,286.55],[87.36,286.55],[86.52,286.65],[85.84,286.87],[85.22,287.2],[84.67,287.65],[84.2,288.19],[83.85,288.81],[83.57,289.71],[83.5,290.41]],[[441.68,259.14],[441.71,266.35],[441.89,266.81],[442.23,267.17],[442.67,267.39],[443.25,267.42],[443.64,267.29],[443.98,267.05],[444.23,266.72],[444.38,266.25],[444.36,258.87],[444.18,258.41],[443.84,258.05],[443.4,257.83],[442.9,257.79],[442.43,257.93],[442.03,258.23],[441.77,258.65]],[[473.35,259.14],[473.38,266.35],[473.56,266.81],[473.9,267.17],[474.34,267.39],[474.92,267.42],[475.31,267.29],[475.7,266.99],[475.93,266.65],[476.04,266.25],[476.03,258.87],[475.84,258.41],[475.51,258.05],[475.06,257.83],[474.57,257.79],[474.09,257.93],[473.7,258.23],[473.44,258.65]],[[484.93,268.4],[484.89,263.04],[484.68,262.59],[484.25,262.21],[483.7,262.04],[483.21,262.08],[482.83,262.26],[482.53,262.54],[482.24,263.22],[482.28,268.75],[482.49,269.2],[482.85,269.54],[483.3,269.72],[483.8,269.74],[484.26,269.57],[484.64,269.25],[484.85,268.89]],[[494.2,268.4],[494.16,263.04],[493.9,262.52],[493.52,262.21],[492.97,262.04],[492.48,262.08],[491.85,262.47],[491.62,262.82],[491.51,263.22],[491.55,268.75],[491.76,269.2],[492.12,269.54],[492.57,269.72],[493.07,269.74],[493.53,269.57],[493.91,269.25],[494.14,268.81]]],Tf=[[[100.96,441.8],[99.66,441.57],[99.01,441.27],[98.43,440.86],[97.94,440.35],[97.55,439.76],[97.28,439.1],[97.12,438.41],[97.1,407.57],[97.32,406.55],[100.25,399.76],[100.54,398.74],[100.57,383.49],[102.07,383.47],[102.9,383.28],[103.83,382.78],[104.57,382.01],[104.97,381.26],[105.18,380.44],[105.2,376.92],[105.09,376.06],[104.77,375.24],[104.26,374.54],[103.77,374.11],[103.2,373.77],[102.38,373.51],[100.57,373.44],[100.57,324.64],[100.35,323.34],[99.42,321.19],[98.96,319.6],[98.7,317.96],[98.69,315.48],[99.14,313.03],[100.31,309.94],[100.5,308.36],[100.78,307.26],[101.08,306.56],[101.68,305.6],[102.74,304.52],[104.03,303.72],[105.1,303.35],[105.84,303.21],[113.17,303.2],[114.81,303.42],[116.42,303.85],[118.69,304.85],[120.75,306.24],[122.51,307.99],[123.83,309.77],[125.11,311.68],[126.29,313.66],[127.34,315.71],[128.26,317.83],[128.88,319.56],[129.52,321.77],[130.02,324.02],[130.48,327.21],[130.69,330.89],[130.69,369.75],[130.5,370.44],[130.08,371.01],[129.49,371.39],[128.11,371.69],[127.28,372.14],[126.62,372.82],[126.15,373.85],[126.06,374.6],[126.07,390.31],[126.37,391.4],[127.04,392.31],[127.99,392.92],[129.3,393.2],[129.73,393.39],[130.27,393.85],[130.6,394.47],[130.69,395.06],[130.69,411.56],[132.37,413.01],[133.46,414.26],[134.38,415.63],[135.13,417.11],[135.7,418.67],[136.07,420.28],[136.24,421.93],[136.21,423.59],[135.78,426.03],[135.25,427.6],[134.53,429.1],[133.63,430.49],[132.57,431.76],[130.69,433.42],[130.69,437.94],[130.6,438.78],[130.28,439.67],[129.9,440.28],[129.42,440.8],[128.65,441.34],[127.77,441.68],[126.83,441.8]]],Af=[[[49.86,490.18],[49.37,490.85],[49.13,491.88],[49.13,583.8],[49.27,585.29],[50.05,587.53],[51.16,589.11],[52.76,590.45],[54.57,591.27],[57,591.64],[66.51,591.64],[69.19,591.36],[71.5,590.67],[73.68,589.53],[75.57,588.05],[77.6,585.61],[78.73,583.44],[79.43,581.13],[79.69,578.73],[79.36,575.57],[78.61,573.29],[77.59,571.3],[76.42,569.58],[75.02,568.02],[73.43,566.62],[71.52,565.34],[69.66,564.41],[66.87,563.39],[65.22,562.39],[64.22,561.45],[63.4,560.34],[62.43,557.88],[62.26,556.14],[62.4,547.13],[62.64,546.56],[63.07,546.13],[63.64,545.89],[64.74,545.72],[65.43,545.22],[65.76,544.62],[65.97,543.47],[66.64,542.38],[66.73,541.53],[66.27,540.01],[66.39,539.41],[66.93,538.28],[66.94,537.76],[66.64,536.34],[67.11,534.9],[67.12,533.03],[66.91,531.07],[66.24,529.35],[65.85,528.97],[65.37,528.72],[63.69,528.6],[63.1,528.41],[62.54,527.89],[62.28,527.17],[62.26,492.16],[62.1,491.25],[61.65,490.49],[60.63,489.67],[60.23,489.13],[60.08,488.51],[59.91,486.09],[59.66,485.43],[58.94,484.62],[57.98,484.29],[53.04,484.29],[51.9,484.7],[51.37,485.27],[51.09,486],[50.87,488.96],[50.56,489.52]]],wf=[[[329.41,329.81],[327.81,334.6],[327.19,339.51],[327.31,342.75],[327.84,345.99],[329.42,350.67],[375.95,350.6],[377.51,345.91],[378.14,341],[378.03,337.75],[377.5,334.51],[375.92,329.81]]],Ef=[[[[462.81,277.79],[465.62,277.35],[467.46,276.64],[468.72,275.91],[469.81,275.08],[471.21,273.62],[472.72,271.14],[473.38,269.15],[473.66,266.94],[473.1,266.76],[472.83,266.26],[472.83,254.03],[469.52,254.03],[469.52,266.58],[469.3,268.35],[468.46,270.33],[467.06,271.96],[464.88,273.23],[462.79,273.63]]],[[[441.46,266.4],[441.73,267.05],[442.2,267.49],[442.84,267.74],[443.64,267.75],[444.07,268.04],[444.72,270.38],[445.46,272.03],[446.64,273.76],[448.11,275.23],[449.39,276.15],[451.23,277.05],[453.15,277.6],[454.94,277.79],[454.95,273.63],[452.73,273.18],[450.87,272.12],[449.42,270.54],[448.49,268.56],[448.22,266.6],[448.22,254.03],[444.9,254.03],[444.9,258.76],[444.63,259.26],[444.13,259.44],[444.09,266.36],[443.74,266.89],[443.11,267.12],[442.47,266.9],[442.11,266.37]]]],Wh=[[516.85,511.86,4.24,1],[363.36,555.89,4.24,1],[538.94,406.77,2.32,0],[74.38,293.13,2.32,0],[479.47,564.14,4.24,1],[408.14,443.36,4.24,1],[241.39,508.15,4.24,1],[307.52,550.29,4.24,1],[452.11,565.28,4.24,1],[399.83,502.71,2.32,0],[376.25,526.37,4.24,1],[544.36,316.31,4.24,1],[370.19,364.39,4.24,1],[335.05,345.05,4.24,1],[366.11,333.31,2.32,0],[107.19,368.59,2.32,0],[525.28,499.02,2.32,0],[199.18,479.85,4.24,1],[80.72,425.24,4.24,1],[177.18,362.63,4.24,1],[205.29,342.49,4.24,1],[85.96,387.97,4.24,1],[50.46,349.15,4.24,1],[93.05,516.23,4.24,1],[141.81,396.66,4.24,1],[179.73,485.11,2.32,0],[351.49,405.91,2.32,0],[139.06,404.22,2.32,0],[124.29,371.36,2.32,0],[94.01,387.87,2.32,0],[210.69,361.85,2.32,0],[236.73,372.34,2.32,0],[121.92,290.18,2.32,0],[111.4,295.13,2.32,0],[52.44,536.6,2.32,0],[53.22,382.82,2.32,0],[385.88,267.89,2.32,0],[382.44,564.05,2.32,0],[393.5,442.07,4.24,1],[412.55,576.06,4.24,1],[406.81,497.13,4.24,1],[58.95,275.24,7.1,0],[99.57,282.99,3.95,0],[382.03,361.68,2.32,0],[374.17,403.36,2.32,0],[545.66,348.67,2.32,0],[548.77,300.83,2.32,0],[380.56,329,2.32,0],[118.92,400.24,2.32,0],[127.5,396.27,2.32,0],[126.81,354.74,4.24,1],[106.94,341.82,2.32,0],[80.63,360.94,4.24,1],[111.67,316.85,4.24,1],[133.62,509.5,4.24,1],[103.26,509.74,4.24,1],[79.49,513.01,2.32,0],[232.57,365.47,2.32,0],[199.74,370.33,2.32,0],[223.15,386.67,4.24,1],[187.88,376.07,2.32,0],[201.8,386.17,2.32,0],[96.34,397.09,2.32,0],[156,404.13,2.32,0],[181.73,386.46,2.32,0],[141.65,366.35,2.32,0],[111.71,394.5,2.32,0],[138.96,350.26,2.32,0],[194.76,340.59,2.32,0],[119.61,384.12,2.32,0],[385.08,258.32,1,0],[78.31,563.81,3.5,0],[80.72,425.24,4.24,1]],Xh=[[216.62,395.83,2.32,0],[231.39,259.8,4.24,1],[402.59,475.66,4.24,1],[270.87,538.05,4.24,1],[368.27,479.03,4.24,1],[223.84,482.29,4.24,1],[298.47,374.3,4.24,1],[201.91,266.74,2.32,0],[347.52,385.09,4.24,1],[512.92,359.79,4.24,1],[476.69,369.31,4.24,1],[503.5,368.7,4.24,1],[458.46,394.63,4.24,1],[452.62,323.53,4.24,1],[373.43,412.49,4.24,1],[416.04,372.53,4.24,1],[410.49,532.32,4.24,1],[449.01,491.32,4.24,1],[514.39,298.28,2.32,0],[293.93,533.03,4.24,1],[463.24,437.39,4.24,1],[489.33,315.57,2.32,0],[495.03,411.53,2.32,0],[482.86,417.66,4.24,1],[472.97,459.06,2.32,0],[457.03,469.36,2.32,0],[501,465.79,2.32,0],[456.04,407.5,4.24,1],[518.34,409.4,2.32,0],[353.36,542.35,4.24,1],[471.82,571.6,2.32,0],[330.96,507.12,4.24,1],[197.59,445.76,4.24,1],[211.46,444.4,4.24,1],[223.38,444.29,4.24,1],[232.11,460.81,4.24,1],[296.38,417.53,4.24,1],[256.21,411.39,4.24,1],[259.9,361.28,4.24,1],[258.34,392.35,4.24,1],[258.37,404.14,4.24,1],[309.43,389.61,4.24,1],[309.83,401.77,4.24,1],[306.87,413.94,4.24,1],[413.62,454.01,4.24,1],[417.83,416.89,4.24,1],[365.51,410.86,4.24,1],[364.09,441.93,4.24,1],[392.4,379.13,2.32,0],[416.48,365.79,4.24,1],[416.81,533.05,4.24,1],[403.91,508.74,2.32,0],[372.49,278.59,4.24,1],[113.71,387.86,4.24,1],[56.24,412.71,4.24,1],[83.7,500.35,4.24,1],[281.74,333.98,4.24,1],[355.82,574.83,4.24,1],[162.78,565.96,4.24,1],[110.63,582.94,4.24,1],[402.43,567.53,4.24,1],[523.76,542.33,4.24,1],[545.38,506.8,4.24,1],[528.93,268.67,6.24,0],[547.66,329.76,4.24,1],[133.66,276.55,4.24,1],[258.74,319.11,2.32,0],[81.54,272.99,4.24,1],[420.98,340.27,4.24,1],[61.13,348,4.24,1],[545.79,385.46,4.24,1],[509.1,271.03,4.73,1],[459.18,294.72,4.73,1],[488.65,580.4,4.24,1],[520.02,470.37,4.24,1],[351.58,283.04,4.24,1],[109.25,366.95,4.24,1],[73.07,334.71,2.32,0],[70.53,299.86,2.32,0],[174.35,264.99,2.32,0],[186.16,267.93,2.32,0],[482.12,437.94,2.32,0],[485.84,474.14,2.32,0],[501.05,474.91,4.24,1],[454.22,479.39,2.32,0],[525.13,448.49,4.24,1],[444.96,427.7,2.32,0],[454.42,427.9,2.32,0],[515.35,511.88,4.24,1],[383.08,554.87,2.32,0],[317.38,481.9,2.32,0],[447.17,363.17,2.32,0],[510.9,315.04,2.32,0]],qh={FL0527:"SAWFD1G84",FL0507:"SAWFD1G84",FL0517:"SAFFB2G59",FL0405:"SAFFB2G35",FL0406:"SAFFB2G35",FL0401:"TPX255925",FL0302:"DPX252690",FL0601:"D5FC773M0",S0103:"QM13124C",U0506:"QDM2310|LGA28D",U0600:"QM77042",Q6200:"PMZ600UNE",Q5401:"PMZ600UNE",FL6001:"EXCX4CE",FL7600:"DP2520",U3100:"SM8250|MPSP1099",U5600:"KLUDG4UHDB|B2D1",U2400:"QCA6391|NSP265",U1301:"SDR865|PSP486",U1601:"SDX55M|PSP547",U1801:"PMX55|FOWPSP145",U1802:"PMK8002",U4200:"PM8250|FOWPSP161",U4700:"PM8150A|FOWPSP177",U5200:"PM8150B|FOWPSP126",U4800:"PM3003A",U7006:"PM8008",U5800:"WCD9380|FOWPSP60",U2200:"SN100TUK1|B201AW",U0700:"QM77048E",U0800:"VC7643|63HM",U0901:"QET5100",U0900:"QET5100",U1101:"QLN5030",U1901:"QM78200A",U2000:"QDM5577",U2001:"QDM5577",U2002:"QDM5577",U2500:"QM42391",U2501:"QM45391",U5303:"AW8697FCR",U5503:"BQ25968",U6001:"CS35L41B",U6005:"CS35L41B",U6106:"LSM6DSO",U6401:"SM3010B",U6002:"S15OB381",U6202:"AK09918C",U0102:"NCP163",U2102:"LDJ18829M",U2300:"MXDLN14TC",U2301:"MXDLN14TC",S6000:"FSA4480",S0101:"QM13346",S0300:"MXD8546C",S0301:"MXD8539S",S0515:"MXD8539S",S0402:"QM11122A",S0401:"MXD8625EH",S0501:"MXD8625EH",S0502:"MXD8625EH",S0503:"MXD8625EH",S1100:"MXD8625EH",S0403:"QM12114",S1900:"QM12114",S1901:"QM12114",S0810:"MXD8645M",S2100:"QM11033A",S2505:"MXD8723E",Q5501:"WNM3060A",FL0525:"DP2520",FL2104:"DP2520",FL0502:"SAFFB2G59",FL0523:"SAFFB1G90",FL0511:"SAFFB1G90",FL0512:"SAFFB2G59",FL0528:"SAFFB2G59",FL0701:"D6DA1G960",FL0702:"SAYRV2G53",FL0803:"QM23341",FL2511:"LFD181G58",FL2513:"QM22545",FL2510:"QM22545",FL2512:"LFD152G45",FL2514:"LFD152G45",FL2506:"LFB185G55",FL2509:"LFB185G55",FL2300:"SAFFB1G18",FL2333:"SAFFB1G18",FL2301:"SAFFB1G56",FL2334:"SAFFB1G56",FL2105:"168L2200",FL0304:"168L2200",FL0306:"168L2200",Y1800:"38.4M"},Yh=[[55.4,280.5],[245.8,289.9],[70.2,383.7],[183.8,410.6],[543.9,295.3],[546.1,419],[266.1,583.8]],Rf=[["351K11AM0A",109.8,472.3,7,0],["7MV-2",159.2,435.6,7,-90],["A7",173.7,419.7,8,-90],["94V-0",198.4,399.1,7,-90],["11-01",535,416,7,-90],["UMT",59,373.8,7,-90],["GL 8+256",551.8,541,6,90]],Pf=[[66.3,472.6,3.6],[532.9,576.1,4.8]],Lf="C2547 C2548 C2533 C2534 C6249 C7390 C2532 C6110 C6112 C6111 A0181 C6065 C6066 C2523 C2524 C2582 C2564 C2536 C2565 C2574 C2596 C2519 R2612 R2416 R2415 C3101 C5610 R2613 R2417 L1100 C1104 C1106 C1103 C1109 L1112 C1175 C0543 L1176 L1101 C1102 C1105 C1107 C1157 C0554 L0508 C0542 C0594 L0564 L0543 C1142 C1135 C0418 C1162 C1119 C1121 C0551 L0534 L0589 C0502 R0123 C1110 C1153 C1159 C1145 C1130 C1155 L0567 C1235 C1229 L1301 C1151 L0503 L0598 C1156 L0523 C1219 C1216 C0636 L0613 C0616 C0617 L0610 C0627 L0633 C0626 A0142 C0137 C0827 C0819 C0826 L0803 L0804 C2121 C0829 L0415 L0532 L0533 C2399 C2397 C0632 C0618 L0611 L0601 L0636 C0103 A0160 C0126 C0127 A0162 C0805 C0806 C0807 C0828 L0813 L0815 C0831 C0818 C2123 L0801 L2123 L2136 C2124 C0411 L0550 L0452 L2306 L0604 C0156 C0142 C0811 C0835 L0816 L1005 L1000 C1004 C1005 C1020 C1000 C1009 C1001 L1001 C0836 C1002 C1003 C1011 C1212 C1209 C1203 C0610 C0651 L0608 C0650 L0603 L0606 C0628 C0801 L0800 C1008 C1007 A0197 C1205 C1305 C0609 C0716 A0134 C0800 C0802 C0803 C0195 C0196 C0815 A0159 A0110 A0104 C0197 C0198 L1102 C2510 A0116 C2571 C2527 C6762 C2538 A0100 C0146 L0157 C2304 C2303 C2586 C6208 C6207 C0144 C0145 C6773 C6742 C6005 R6086 C0194 L0117 C6605 C6074 C6075 C6072 C4209 C3872 C6073 R2209 R4502 R2211 L0319 C0328 L1902 L2023 L2020 L0320 L0700 C0711 C0712 L0702 L0123 L1930 L0122 R1939 R1913 L2006 L1915 L2015 L2027 L2026 L0309 L0310 L2122 L2102 L2134 L2139 C0460 C0459 L0705 C0723 L0113 C2137 L2137 L1931 C2116 C2114 C2113 L2109 C2117 C2130 R2101 L2131 L2130 L2002 L2008 L2004 L2013 L0595 R1906 R1905 L2121 C1907 C1901 C2145 C0708 C0704 R0104 R0100 C2111 C2109 R2103 C2108 L2003 L0311 C0305 C1927 C1917 C0404 C0403 L0155 C0332 C0709 C0736 C0312 L0703 C0187 C0104 L0124 C0123 C0186 C2115 C2107 R2100 L2108 C0715 L2107 C0331 C0333 C0125 C0109 A7606 A7611 A7615 A7616 C7610 C7611 C7612 C7613 L7610 L7611 L7613 R7610 L7601",rc=[["A7601",481.52,339.39,4.63,2.32,0],["C7601",474.13,401.53,2.32,4.63,0],["C7602",478.69,400.37,4.63,2.32,0],["C7603",487.69,340.54,2.32,4.63,0],["L7600",488.7,335.75,4.63,2.32,0],["L7601",488.8,346.73,4.63,2.32,0],["L7603",478.72,396.71,4.63,2.32,0],["R7600",474.13,394.29,2.32,4.63,0],["J7602",472,343.35,9.27,16.99,0],["J7603",483.1,383.45,9.27,16.99,0]],Jh=[["CR0100",144,473.21,2.51,4.83,0,1],["CR0801",72.91,363.35,5.25,8.34,0,-1],["CR1901",513.44,314.96,8.11,5.02,0,1],["CR2102",444.62,363.25,8.11,5.02,0,1],["CR6013",490.83,297.46,5.25,8.34,0,1],["CR6014",483.9,297.49,5.25,8.34,0,1],["CR6202",180.91,513.05,2.51,4.83,0,1],["CR6203",180.95,532.69,2.51,4.83,0,1],["CR6403",197.62,558.04,2.51,4.83,0,1],["CR6404",143.74,577.73,4.83,2.51,0,1],["CR6405",146.64,586.62,2.51,4.83,0,1],["CR6406",172.52,585.84,2.51,4.83,0,1],["FL0508",141.73,363.28,7.72,9.27,0,-1],["FL0509",184.81,386.53,8.88,7.34,0,-1],["FL0510",154.58,407.79,10.03,10.07,0,-1],["FL0600",75.46,511.36,13.13,6.95,0,-1],["FL0602",130.38,504.99,11.59,14.68,0,-1],["FL0800",118.57,322.19,20.08,16.22,0,-1],["FL0801",83.56,365.73,11.2,14.29,0,-1],["J0148",155.66,471.15,15.45,7.72,0,1],["J0149",48.36,471.92,16.99,9.27,0,1],["K7301",64.42,537.96,30.57,107.36,0,1],["K7302",352.66,340.24,50.95,20.86,0,1],["S0105",106.75,297.95,12.97,9.89,0,-1],["S0108",118.87,291.72,9.27,6.18,0,-1],["SH6201",72.55,291.15,18.2,10.5,0,-1],["SH6202",540.67,408.51,6.1,6.1,0,-1],["SH7300",323.55,366.95,136.3,94.1,0,-1],["SH7301",187.85,267.55,65.9,28.5,0,1],["SH7302",309.05,492.25,315.1,186.5,0,-1],["SH7303",470.7,510.15,77.6,115.9,0,1],["SH7304",536.7,329.9,42,72.2,0,-1],["SH7305",523.4,501,45.6,42.2,0,-1],["SH7306",146.05,399.25,215.5,181.7,0,-1],["SH7307",481.1,377,88.4,140.4,0,1],["SH7308",301.7,451.65,272.6,198.9,0,1],["SH7309",106.55,538.55,86.7,93.9,0,-1],["U0101",516.74,292.98,7.34,13.28,0,1],["U1000",78.88,395.23,19.69,19.7,0,-1],["U1100",212.55,349.57,19.7,19.7,0,-1],["U2101",503.96,342.99,23.94,39.39,0,1],["U6203",540.67,408.51,6.1,6.1,0,-1]],If=[["A7611",270.62,276.61,2.32,4.63,0],["A7615",357.43,277.57,2.32,4.63,0],["A7616",357.41,270.85,2.32,4.63,0],["C7610",333.33,278.41,2.32,4.63,0],["C7611",207.18,269.23,4.63,2.32,0],["C7612",209.63,273.78,2.32,4.63,0],["C7613",268.17,282.78,4.63,2.32,0],["L7610",274.26,283.79,2.32,4.63,0],["L7611",263.28,283.89,2.32,4.63,0],["L7613",213.3,273.82,2.32,4.63,0],["R7610",214.43,269.23,4.63,2.32,0]];var zs={views:{main:[[.56,-.5,43,.04,-.42,-.13],[-.45,0,38,.03,.5,-.03],[.38,-4.9,21,.12,3.661592653589793,-.1],[-.42,.7,42,.02,6.623185307179586,0],[.37,0,61,.12,9.92477796076938,.05]],tools:[[.42,0,66,.14,3.641592653589793,.06]]},layers:{front:[3.6,.5,6],frame:[1.9,.3,3.4],inside:[0,0,-.2],cover:[-5.5,-.3,-2.6],back:[-10.6,-.7,-4.6]},parts:{},labels:{}};var Zh=new Map,Df={move:[0,0,0],turn:[0,0,0],size:1};function mm(i){let{object:t,at:e,turn:n,size:s}=Zh.get(i),r={...Df,...zs.parts[i]};t.position.set(...e.map((o,a)=>o+r.move[a])),t.rotation.set(...n.map((o,a)=>o+r.turn[a]*Math.PI/180)),t.scale.set(...s.map(o=>o*r.size))}function _i(i,t){return Zh.set(i,{object:t,at:t.position.toArray(),turn:t.rotation.toArray().slice(0,3),size:t.scale.toArray()}),t.userData.tune=i,mm(i),t}function Uf(i){let{at:t}=Zh.get(i.userData.tune),e=zs.parts[i.userData.tune]?.move??Df.move;return{x:t[0]+e[0],y:t[1]+e[1],z:t[2]+e[2]}}var ln=(i,t)=>[(i-481)/108.9,8.185-(t-186)/108.9],dn=(i,t)=>[(i-491)/109.7,-8.185+(778-t)/109.7],oc=dn(829,622),Fn=(i,t)=>[(i-506.2)/110,8.092-(t-92)/110],Nn=(i,t)=>[(i-452)/92.3,-8.185+(560-t)/92.3];function $h(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n);let s=(o,a)=>{i.fillStyle=a,i.beginPath(),i.arc(0,0,o,0,Math.PI*2),i.fill()},r=i.createRadialGradient(-.12,-.1,.02,0,0,1);for(let[o,a]of[[0,"#020609"],[.36,"#071922"],[.62,"#10343e"],[.84,"#091016"],[1,"#010305"]])r.addColorStop(o,a);s(1,r);for(let[o,a,l,c]of[[-.41,-.39,.58,"#29a0b2"],[.42,.46,.54,"#1e7889"],[.25,-.38,.37,"#112c52"]]){let h=i.createRadialGradient(o,a,0,o,a,l);h.addColorStop(0,c),h.addColorStop(1,c+"00"),s(1,h)}s(.34,"#03090d");for(let[o,a,l,c]of[[.68,3.38,1.2,"#71ccdb"],[.48,.15,1.3,"#388393"],[.78,.6,.7,"#66b7c5"],[.35,2.9,1,"#155c68"]])i.beginPath(),i.arc(0,0,o,a,a+l),i.strokeStyle=c,i.lineWidth=.048,i.stroke();i.restore()}var Ni={main:Fn(272,262),macro:Fn(237,391),wide:Fn(273,518),mic:Fn(308,391),flash:Fn(416,242)},Kh=!1,N6=()=>{Kh=!0},Of=(i,t)=>{for(let e=i;e&&e!==t;e=e.parent)if(e.userData.part)return e.userData.part};function ks(i,t,e){if(Kh){let n=new Set;i.traverse(s=>{s.isMesh&&n.add(Of(s,i))});for(let s of n)Nf(i,t,e,s)}else Nf(i,t,e)}function Nf(i,t,e,n){let s=new Map(t.map(o=>[o,[]])),r=o=>{for(let a of o.children)a!==e&&(a.isGroup&&r(a),a.isMesh&&!a.isInstancedMesh&&(!Kh||Of(a,i)===n)&&s.get(a.material)?.push(a))};r(i);for(let[o,a]of s){if(a.length<2)continue;let l=a.map(f=>{let u=f.geometry.index?f.geometry.toNonIndexed():f.geometry.clone();for(let d=f;d!==i;d=d.parent)d.updateMatrix(),u.applyMatrix4(d.matrix);return u}),c=yf(l);if(!c)continue;for(let f of a)f.removeFromParent();let h=new gn(c,o);n&&(h.userData.part=n),i.add(h)}}var Ff=(i,t,e=new fi)=>(i.map(n=>t(...n)).forEach(([n,s],r)=>r?e.lineTo(n,s):e.moveTo(n,s)),e.closePath(),e),me=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]],Dt=(i,t,e,n=.02,s=[])=>{let r=Ff(i,t);for(let a of s)r.holes.push(Ff(a,t,new hs));return new us(r,{depth:Math.max(e-n*2,.002),bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelOffset:-n,bevelSegments:2}).translate(0,0,n)},pn=(i,t,[e,n,s,r],o)=>{let[a,l]=t(e,n),[c,h]=t(s,r),f=i.attributes.position,u=i.attributes.uv,d=o&&t(...o),m=i.attributes.normal;for(let v=0;v<f.count;v++){let p=d&&m.getZ(v)<-.5;u.setXY(v,((p?d[0]:f.getX(v))-a)/(c-a),((p?d[1]:f.getY(v))-h)/(l-h))}return i};function Bf(i,t,e,{canvasTexture:n,physical:s,standard:r,add:o,slab:a,grain:l,brushed:c,art:h}){let f=x=>{for(let R of[i,t,e])for(let W of R.children)W.userData.part??=x},u=41,d=()=>((u=u*16807%2147483647)-1)/2147483646,m=(x,R,W)=>n((x[2]-x[0])*R,(x[3]-x[1])*R,Q=>{Q.scale(R,R),Q.translate(-x[0],-x[1]),W(Q)}),v=x=>r({roughness:.6,metalness:.12,bumpMap:l,bumpScale:.5,...x}),p=r({color:11842216,roughness:.5,metalness:1,envMapIntensity:1,roughnessMap:c,studio:.55}),g=r({color:9606298,roughness:.42,metalness:1,envMapIntensity:1,roughnessMap:c,studio:.6}),S=r({color:14263361,roughness:.3,metalness:1,envMapIntensity:1.2}),E=r({color:12614226,roughness:.42,metalness:1,studio:.6}),M=v({color:1382171}),A=(x,R,W,Q,Z=17,lt="#cfd3d8")=>{x.fillStyle=lt;let yt=Q/Z;for(let _t=0;_t<Z;_t++)for(let Ft=0;Ft<Z;Ft++){let Bt=(mt,gt)=>mt>=0&&mt<5&&gt>=0&&gt<5&&(mt%4===0||gt%4===0||mt===2&&gt===2);(Bt(_t,Ft)||Bt(Z-1-_t,Ft)||Bt(_t,Z-1-Ft)||d()>.52&&!(_t<6&&Ft<6||_t>Z-7&&Ft<6||_t<6&&Ft>Z-7))&&x.fillRect(R+_t*yt,W+Ft*yt,yt*.96,yt*.96)}},b=(x,R,W,Q,Z,lt,yt=500,_t=0)=>{x.save(),x.translate(W,Q),x.rotate(_t),x.fillStyle=lt,x.font=`${yt} ${Z}px "Segoe UI", Roboto, system-ui, sans-serif`,x.fillText(R,0,0),x.restore()},_=r({roughness:.39,metalness:.95,studio:.65}),T=5418371,F=13289141,L=14197582,I=(x,R)=>{let W=[new bt(0,0),new bt(x*.62,0),new bt(x*.8,.02)],Q=Math.round(R/.026);for(let Z=1;Z<Q;Z++)W.push(new bt(Z%2?x:x*.8,.02+(R-.02)*Z/Q));return W.push(new bt(x*.8,R)),new yr(W,14)},z=(x,R,W,Q,Z=.115,lt=.3)=>{let yt=new fn,_t=new Pi(new an(Z,Z,.07,20),_,R.length),Ft=new Pi(new $e(Z*1.15,.024,.01),M,R.length*2),Bt=new Pi(I(Z*.45,lt),_,R.length);R.forEach(([mt,gt,jt=L],$t)=>{let[Ie,te]=W(mt,gt);yt.position.set(Ie,te,Q),yt.rotation.set(Math.PI/2,0,0),yt.updateMatrix(),_t.setMatrixAt($t,yt.matrix),_t.setColorAt($t,new pe(jt)),yt.position.z=Q-lt,yt.updateMatrix(),Bt.setMatrixAt($t,yt.matrix),Bt.setColorAt($t,new pe(jt));for(let De of[0,1])yt.position.z=Q+.035,yt.rotation.set(0,0,$t*.7+De*Math.PI/2),yt.updateMatrix(),Ft.setMatrixAt($t*2+De,yt.matrix)}),x.add(_t,Ft,Bt)},D=1.43/108.9,k=(x,R)=>[(x-297.6375)*D,ln(481,233)[1]-(R-251.8)*D],X=(x,R)=>k(595.275-x,R+1.931),K=(x,R,W)=>Array.from({length:20},(Q,Z)=>[x+W*Math.cos(Z*Math.PI/10),R+W*Math.sin(Z*Math.PI/10)]),q=(x,R,W,Q=.1,Z=.02)=>o(i,Dt(x,ln,R,Z),W,0,0,Q),[w,...H]=[...Cf,...Yh.map(([x,R])=>K(x,R,4))];o(i,Dt(w,k,.1,.004,H),r({color:1644827,roughness:.55,metalness:.28}));let V={J6400:25,J6501:20,J6708:15,J6600:12,J6701:12,J6801:12,J6200:5,J6102:5,J5400:4},J=r({color:16777215,roughness:.62}),Y=r({color:12170664,roughness:.46,metalness:.42}),St=new Set(Lf.split(" ")),tt=[Qi,Bs,Ir].map(x=>x.filter(R=>!St.has(R[0])&&!R[0].startsWith("TP"))),ot=(x,R,W)=>tt.some((Q,Z)=>[Qi,Bs,Ir][Z].some(lt=>lt[0]===x)&&Q.some(([,lt,yt,_t,Ft,Bt])=>{let mt=Math.cos(Bt*Math.PI/180),gt=Math.sin(Bt*Math.PI/180),jt=R-lt,$t=W-yt;return Math.abs(jt*mt+$t*gt)<_t/2+.35&&Math.abs($t*mt-jt*gt)<Ft/2+.35})),wt=x=>(qh[x]??"").startsWith("DP2520");function Ot(x,R,W,Q,Z,lt=[],yt=[]){let _t=[],Ft=[],Bt=[],mt=(gt,jt,$t,Ie,te,De,Vt,ae=0)=>_t.push([gt,jt,Z+Q*(te+De/2),$t,Ie,De,Vt,ae]);for(let[gt,...jt]of lt){let $t=o(x,Dt(gt,W,.088,0,jt),Y);$t.position.z=Q>0?Z:Z-.088}for(let[gt,jt,$t,Ie,te,De]of R){let[Vt,ae]=W(jt,$t),re=Ie*D,_e=te*D,Ue=-Q*De*Math.PI/180,Ln=gt[0];if(gt.startsWith("TP"))Ft.push([Vt,ae,Z+Q*.004,re,_e,.009,15187569,0]);else if(V[gt]){let ee=_e>re,Ee=V[gt],ze=ee?_e:re,xe=ze*.82/Ee;mt(Vt,ae,re,_e,0,.03,12236718),mt(Vt,ae,re-.03,_e-.03,.03,.044,1315608),mt(Vt,ae,ee?re*.2:ze*.8,ee?ze*.8:_e*.2,.074,.012,2368554);for(let Je=0;Je<Ee;Je++)for(let Xe of[-1,1])for(let[si,Oi,yi]of[[.29,.2,15249746],[.5,.1,14207396]]){let Bi=(Je-(Ee-1)/2)*xe,is=Xe*si;mt(Vt+(ee?re*is:Bi),ae+(ee?Bi:_e*is),ee?re*Oi:xe*.52,ee?xe*.52:_e*Oi,si>.4?.012:.074,.009,yi)}}else if(gt==="J0109"){let ee=o(x,Dt(K(jt,$t,10.2),W,.05,.004,[K(jt,$t,6.4)]),Y);ee.position.z=Z+(Q>0?0:-.05)}else if(gt==="J6101"||gt==="J6201"){mt(Vt,ae,re,_e,0,.05,1513243);for(let ee of[-1,1])for(let Ee of[-1,1])mt(Vt+ee*re*.23,ae+Ee*_e*.4,re*.22,_e*.13,.05,.03,15056230)}else if(Ln==="J"){let ee=Math.cos(Ue),Ee=Math.sin(Ue),ze=(xe,Je)=>[Vt+xe*ee-Je*Ee,ae+xe*Ee+Je*ee];if(Math.abs(re-_e)<.04){mt(Vt,ae,re*.96,_e*.96,0,.035,10129527,Ue);for(let[xe,Je,Xe]of[[.77,.044,15186785],[.51,.06,1315605],[.21,.074,15060881]])Ft.push([Vt,ae,Z+Q*Je,Math.min(re,_e)*xe,Math.min(re,_e)*xe,.021,Xe,0])}else{let xe=_e>re;mt(Vt,ae,re*.94,_e*.94,0,.018,10326652,Ue),mt(...ze(xe?0:-re*.1,xe?_e*.1:0),xe?re*.7:re*.66,xe?_e*.66:_e*.7,.018,.03,14464104,Ue),mt(...ze(xe?0:re*.2,xe?-_e*.2:0),xe?re*.42:re*.4,xe?_e*.4:_e*.42,.048,.02,15781253,Ue)}}else if("USQY".includes(Ln)||gt.startsWith("FL")){let ee=Math.min(.115,.027+Math.min(re,_e)*.21);mt(Vt,ae,re,_e,0,.016,7694427,Ue),mt(Vt,ae,re*.97,_e*.97,.016,ee,Ln==="Y"?10066313:wt(gt)?11841188:2566449,Ue),Bt.push([gt,Vt,ae,re*.95,_e*.95,Z+Q*(ee+.0175),Ue,Ln==="Y"||wt(gt)])}else if(St.has(gt)){let ee=_e>re,Ee=De*Math.PI/180;for(let ze of[-1,1]){let xe=ee?0:re*.3*ze,Je=ee?_e*.3*ze:0,Xe=ee?0:Ie*.3*ze*Q,si=ee?-te*.3*ze:0;ot(gt,jt+Xe*Math.cos(Ee)-si*Math.sin(Ee),$t+Xe*Math.sin(Ee)+si*Math.cos(Ee))||mt(Vt+xe*Math.cos(Ue)-Je*Math.sin(Ue),ae+xe*Math.sin(Ue)+Je*Math.cos(Ue),ee?re*.86:re*.34,ee?_e*.34:_e*.86,0,.006,12168588,Ue)}}else{let ee=_e>re,Ee=Math.min(.072,.012+Math.min(re,_e)*.58),ze=Ln==="C"?10585191:Ln==="L"?5394514:2170918;mt(Vt,ae,re*.94,_e*.94,0,Ee,ze,Ue);for(let xe of[-1,1]){let Je=ee?0:re*.37*xe,Xe=ee?_e*.37*xe:0;mt(Vt+Je*Math.cos(Ue)-Xe*Math.sin(Ue),ae+Je*Math.sin(Ue)+Xe*Math.cos(Ue),ee?re*.98:re*.21,ee?_e*.21:_e*.98,0,Ee+.003,12039336,Ue)}}}qt(x,new $e(1,1,1),_t),qt(x,new an(.5,.5,1,28).rotateX(Math.PI/2),Ft),Bt.length&&Et(x,Bt,yt.map(([gt,jt,$t,Ie])=>[...W(gt,jt),$t*D,Ie]),Q)}function Et(x,R,W,Q){let yt=R.reduce((te,De)=>te+De[3]*De[4],0),_t=Math.sqrt(2048*2048*.66/yt),Ft;for(R.sort((te,De)=>De[4]-te[4]);;_t*=.96){let te=6,De=6,Vt=0;Ft=[];for(let ae of R){let re=ae[3]*_t,_e=ae[4]*_t;te+re+6>2048&&(te=6,De+=Vt+6,Vt=0),Ft.push([te,De,re,_e]),te+=re+6,Vt=Math.max(Vt,_e)}if(De+Vt+6<=2048)break}let Bt=n(2048,2048,te=>{te.fillStyle="#24262c",te.fillRect(0,0,2048,2048),te.textAlign="center",te.textBaseline="middle",R.forEach(([De,Vt,ae,re,_e,,,Ue],Ln)=>{let[ee,Ee,ze,xe]=Ft[Ln],Je=xe>ze*1.12,Xe=Je?xe:ze,si=Je?ze:xe,[Oi,yi]=(qh[De]??"").split("|");te.save(),te.beginPath(),te.rect(ee-2,Ee-2,ze+4,xe+4),te.clip();let Bi=te.createLinearGradient(ee,Ee,ee+ze,Ee+xe);if(Bi.addColorStop(0,Ue?"#a9a99c":"#2b2d34"),Bi.addColorStop(1,Ue?"#8d8d82":"#212329"),te.fillStyle=Bi,te.fillRect(ee-2,Ee-2,ze+4,xe+4),te.translate(ee+ze/2,Ee+xe/2),Je&&te.rotate(-Math.PI/2),te.fillStyle=Ue?"#34352f":"#c4c2ba",Oi){let is=(kr,lc,Gr)=>(te.font='600 100px "Segoe UI", Roboto, sans-serif',Math.min(lc,100*Gr/te.measureText(kr).width)),ys=is(Oi,si*(yi?.27:.42),Xe*.8);if(te.font=`600 ${ys}px "Segoe UI", Roboto, sans-serif`,te.fillText(Oi,0,yi?-ys*.42:0),yi){let kr=is(yi,ys*.66,Xe*.6);te.fillStyle="#8f9094",te.font=`500 ${kr}px "Segoe UI", Roboto, sans-serif`,te.fillText(yi,0,ys*.6)}}te.restore();for(let[is,ys,kr,lc]of W)if(Math.abs(is-Vt)<re/2+.02&&Math.abs(ys-ae)<_e/2+.02){let Gr=ze/re,Vr=ee+ze/2+(is-Vt)*Gr*Q,Hr=Ee+xe/2-(ys-ae)*Gr,Ms=Math.max(1.6,Math.min(kr*Gr*.3,si*.09));if(te.fillStyle=Ue?"#34352f":"#b9b7ae",te.beginPath(),lc){let cc=Math.sign(Vr-ee-ze/2)||1,hc=Math.sign(Hr-Ee-xe/2)||1;te.moveTo(Vr+cc*Ms,Hr+hc*Ms),te.lineTo(Vr-cc*Ms,Hr+hc*Ms),te.lineTo(Vr+cc*Ms,Hr-hc*Ms)}else te.arc(Vr,Hr,Ms,0,7);te.fill()}})}),mt=[],gt=[],jt=[];R.forEach(([,te,De,Vt,ae,re,_e],Ue)=>{let[Ln,ee,Ee,ze]=Ft[Ue],xe=Math.cos(_e),Je=Math.sin(_e);for(let[si,Oi]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let yi=si*Vt/2,Bi=Oi*ae/2;mt.push(te+yi*xe-Bi*Je,De+yi*Je+Bi*xe,re),gt.push((Ln+Ee*(si*Q+1)/2)/2048,1-(ee+ze*(1-Oi)/2)/2048)}let Xe=Ue*4;jt.push(...Q>0?[Xe,Xe+1,Xe+2,Xe,Xe+2,Xe+3]:[Xe,Xe+2,Xe+1,Xe,Xe+3,Xe+2])});let $t=new Qe;$t.setAttribute("position",new we(mt,3)),$t.setAttribute("uv",new we(gt,2)),$t.setIndex(jt),$t.computeVertexNormals();let Ie=J.clone();Ie.map=Bt,o(x,$t,Ie)}function qt(x,R,W){if(!W.length)return;let Q=new Pi(R,r({metalness:.43,roughness:.48}),W.length),Z=new fn,lt=new pe;W.forEach(([yt,_t,Ft,Bt,mt,gt,jt,$t],Ie)=>{Z.position.set(yt,_t,Ft),Z.rotation.z=$t,Z.scale.set(Bt,mt,gt),Z.updateMatrix(),Q.setMatrixAt(Ie,Z.matrix),Q.setColorAt(Ie,lt.setHex(jt))}),x.add(Q)}Ot(i,Qi,k,1,.1,bf,Xh),Ot(i,Bs,X,-1,0,Sf,Wh);{let[x,R,W,Q]=[36,250,560,594],Z=2048/(W-x),lt=n(2048,Math.round((Q-R)*Z),mt=>{mt.scale(Z,Z),mt.translate(-x,-R),mt.strokeStyle="#8f7440",mt.lineWidth=1.3;for(let[gt,jt]of Yh)mt.beginPath(),mt.arc(gt,jt,5,0,7),mt.stroke();mt.fillStyle="#d9b264";for(let[gt,jt,$t]of Pf)mt.beginPath(),mt.arc(gt,jt,$t,0,7),mt.fill();mt.textAlign="center",mt.textBaseline="middle";for(let[gt,jt,$t,Ie,te]of Rf)mt.save(),mt.translate(jt,$t),mt.rotate(te*Math.PI/180),mt.font=`500 ${Ie*1.3}px "Segoe UI", Roboto, sans-serif`,mt.fillStyle=gt.startsWith("GL")?"#c9c7bf":"#b88a56",mt.fillText(gt,0,0),mt.restore()}),[yt,_t]=k(x,Q),[Ft,Bt]=k(W,R);o(i,new yn(Ft-yt,Bt-_t),r({map:lt,transparent:!0,roughness:.5,metalness:.35,polygonOffset:!0,polygonOffsetFactor:-2}),(yt+Ft)/2,(_t+Bt)/2,.1012)}o(i,Dt(Af[0],k,.045,.006,[K(63.05,580,7.4)]),Y,0,0,.102),o(i,Dt(wf[0],k,.022,.004),Y,0,0,.101),o(i,Dt(K(352.7,340.1,7.35),k,.111,.004,[K(352.7,340.1,4.6)]),Y,0,0,.101);for(let[x,...R]of Ef)o(i,Dt(x,k,.13,.006,R),Y,0,0,.101);f("board");let Ce=m([440,215,534,305],3,x=>{x.fillStyle="#17191d",x.fillRect(440,215,94,90),x.fillStyle="#c59751",x.beginPath(),x.roundRect(451,229,66,64,5),x.fill(),x.fillStyle="#272628";for(let[R,W,Q]of[[462,237,4],[470,242,5],[506,236,5],[499,241,4],[460,257,5],[482,254,7],[488,245,6],[481,265,5],[509,273,5],[464,282,6],[501,286,4]])x.beginPath(),x.arc(R,W,Q,0,7),x.fill()});o(i,pn(Dt(me(442,220,530,304),ln,.3,.02),ln,[440,215,534,305]),r({map:Ce,roughness:.44,metalness:.55}),0,0,-.02),f("selfie");let Qt=[534,212,689,342],ue=m(Qt,3,x=>{x.fillStyle="#111419",x.fillRect(534,212,155,130),x.fillStyle="#181b20",x.fillRect(541,222,140,107),x.fillStyle="#d3cfc0";for(let R=0;R<16;R++)for(let W=0;W<16;W++)(!W||R===15||(R===0||W===15?(R+W)%2===0:d()>.5))&&x.fillRect(582+W*3.15,231+R*3.15,3.2,3.2);b(x,"GA11A811",657,284,13,"#999a99",400,-Math.PI/2),x.fillStyle="#a48346",x.fillRect(681,256,5,38)});o(i,pn(Dt(me(536,214,686,340),ln,.29,.025),ln,Qt),r({map:ue,roughness:.56,metalness:.33}),0,0,-.045),q(me(584,209,641,216),.062,M,.123,.008),o(i,Dt([[545,310],[583,310],[586,302],[638,302],[641,310],[675,310],[675,332],[625,332],[622,328],[617,328],[614,332],[562,332],[560,328],[554,328],[551,332],[545,332]],ln,.017,.003,[[570,322],[598,311],[626,311],[651,322]].map(([x,R])=>K(x,R,5))),g,0,0,.245);for(let[x,R]of[[556.4,358],[698,344]])o(i,Dt(K(x,R,15),ln,.02,.004,[K(x,R,7)]),g,0,0,-.09);o(i,Dt(me(547,318,566,345),ln,.02,.004),g,0,0,-.09),o(i,Dt(me(676,336,686,353),ln,.02,.004),g,0,0,-.09);let N=i.children.length;z(i,[[556.4,358,T],[698,344,T]],ln,-.045,.1);for(let x of i.children.slice(N))x.userData.part="earScrews";let st=(x,R,W,Q,Z)=>[[W-Z,Q-Z,0],[x+Z,Q-Z,1],[x+Z,R+Z,2],[W-Z,R+Z,3]].flatMap(([lt,yt,_t])=>Array.from({length:7},(Ft,Bt)=>[lt+Z*Math.cos((_t+Bt/6)*Math.PI/2),yt+Z*Math.sin((_t+Bt/6)*Math.PI/2)]));o(i,Dt(me(543,226,679,330),ln,.02,.004),r({color:2434602,roughness:1}),0,0,-.062),o(i,Dt(st(552,235,670,322,14),ln,.022,.006),p,0,0,-.076),o(i,Dt(st(556,239,666,318,11),ln,.012,.002),r({color:3421498,roughness:.9}),0,0,-.08);for(let x of[562,615])for(let R of[244,282])o(i,Dt(st(x,R,x+45,R+31,5),ln,.01,.002),M,0,0,-.086);q([[683,260],[689,260],[689,281],[699,283],[716,278],[727,279],[728,265],[747,267],[751,273],[751,305],[741,305],[740,311],[727,309],[726,299],[713,296],[693,301],[684,301]],.016,E,.226,.002);for(let x of[272,289])q(me(728,x,749,x+14),.011,S,.243,.002),q([[687,x+14],[699,x+13],[714,x+9],[730,x+10],[730,x+13],[714,x+12],[699,x+16],[687,x+17]],.006,S,.243,0);f("earpiece");let ft=n(128,128,x=>{x.fillStyle="#c07a2a",x.fillRect(0,0,128,128),x.strokeStyle="#8f5618",x.lineWidth=3;for(let R=-8;R<16;R++)x.beginPath(),x.moveTo(R*12,0),x.lineTo(R*12+128,128),x.moveTo(R*12+128,0),x.lineTo(R*12,128),x.stroke()});ft.wrapS=ft.wrapT=ls,ft.repeat.set(1.6,1.6);let ut=(x,R,W,Q,Z,lt,yt,_t=220)=>{let Ft=a(R,W,.015,.006,0),Bt=Ft.attributes.position;for(let mt=0;mt<Bt.count;mt++)Ft.attributes.uv.setXY(mt,Bt.getX(mt)/R+.5,Bt.getY(mt)/W+.5);return o(x,Ft,new Ji({transparent:!0,roughness:.5,map:n(R*_t,W*_t,mt=>yt(mt,R*_t,W*_t))}),Q,Z,lt)},Xt=(x,R,W,Q,Z,lt,yt=12)=>{let _t=Q>Z,Ft=Math.max(Q,Z),Bt=Math.min(Q,Z);o(x,new $e(Q,Z,.034),M,R,W,lt-.017);for(let mt=0;mt<yt;mt++)for(let gt of[-1,1]){let jt=(mt-(yt-1)/2)*Ft*.8/yt,$t=gt*Bt*.33;o(x,new $e(..._t?[Ft*.4/yt,Bt*.22]:[Bt*.22,Ft*.4/yt],.01),S,R+(_t?jt:$t),W+(_t?$t:jt),lt-.038)}},Ht=(x,[R,W],Q,Z,[lt,yt],[_t,Ft],Bt)=>{let[mt,gt]=ln(lt,yt),jt=Dt(me(-_t/2,-Ft/2,_t/2,Ft/2),(ee,Ee)=>[ee,Ee],.054,.012);o(i,jt,g,mt,gt,.184),Xt(i,mt,gt,_t*.84,Ft*.84,.184),ut(i,_t*.66,Ft*.66,mt,gt,.241,(ee,Ee,ze)=>{ee.fillStyle="#363639",ee.fillRect(0,0,Ee,ze);let xe=Math.min(Ee,ze)/10;ee.fillStyle="#c3c1b7";for(let Je=0;Je<Ee/xe;Je++)for(let Xe=0;Xe<ze/xe;Xe++)d()>.49&&ee.fillRect(Je*xe,Xe*xe,xe,xe)});let $t=n(256,192,(ee,Ee,ze)=>{ee.fillStyle="#713a17",ee.fillRect(0,0,Ee,ze);for(let xe=4;xe<Ee;xe+=9)ee.fillStyle="#af6225",ee.fillRect(xe,0,3,ze),ee.fillStyle="#df954645",ee.fillRect(xe+3,0,1,ze);ee.fillStyle="#371e0dc0",ee.fillRect(0,56,Ee,Bt.length*44+8),ee.textAlign="center",Bt.forEach((xe,Je)=>b(ee,xe,Ee/2,92+Je*44,39,"#f7e7cd",700))}),Ie=(R?_t:Ft)*.42,te=[x[0]+R*(Q-.018),x[1]+W*(Q-.018)],De=[mt-R*Ie,gt-W*Ie],Vt=new Yi([new B(...te,.155),new B(te[0]+R*.045,te[1]+W*.045,.245),new B(De[0]-R*.045,De[1]-W*.045,.265),new B(...De,.216)]),ae=12,re=new yn(1,1,1,ae),_e=re.attributes.position,Ue=new B;for(let ee=0;ee<=ae;ee++){Vt.getPoint(ee/ae,Ue);let Ee=Z*.5;_e.setXYZ(ee*2,Ue.x+W*Ee,Ue.y-R*Ee,Ue.z),_e.setXYZ(ee*2+1,Ue.x-W*Ee,Ue.y+R*Ee,Ue.z)}re.computeVertexNormals();let Ln=re.attributes.normal.getZ(ae)>0;o(i,re,r({map:$t,roughness:.46,metalness:.24,side:Ln?di:Mn})),o(i,re.clone(),r({color:8209440,roughness:.5,metalness:.24,side:Ln?Mn:di}))},le=r({color:1842465,roughness:.52,metalness:.28}),Zt=r({color:1447964,roughness:.39,metalness:.4,side:Cn,studio:.28}),fe=s({map:n(192,192,x=>$h(x,96,96,96)),roughness:.48,metalness:.15,clearcoat:.5,clearcoatRoughness:.12,studio:.15}),O=(x,R,W,Q,Z,lt,yt)=>{let _t=Ni[x],Ft=R/2,Bt=x!=="macro",mt=new Be;mt.position.set(..._t,-.065),i.add(_i("camera-"+x,mt));let gt=(Vt,ae)=>[[-Vt+ae,-Vt],[Vt-ae,-Vt],[Vt,-Vt+ae],[Vt,Vt-ae],[Vt-ae,Vt],[-Vt+ae,Vt],[-Vt,Vt-ae],[-Vt,-Vt+ae]],jt=(Vt,ae)=>[Vt,ae],$t=x==="main"?.465:.39;o(mt,Dt(gt(Ft,.04),jt,$t-.045,.017),le);let Ie=Ft*(Bt?.854:.93);if(o(mt,Dt(gt(Ft-.008,W),jt,.065,.012),Bt?g:le,0,0,$t-.06),Bt){o(mt,Dt(gt(Ft-.021,W),jt,.021,.004,[gt(Ft-.045,W-.009)]),p,0,0,$t);for(let Vt of[-1,1])o(mt,new $e(.023,R*.39,.12),p,Vt*(Ft-.004),0,$t-.095)}let te=[[1,0],[1,.034],[.96,.052],[.88,.052],[.86,.048],[.83,.084],[.8,.094],[.73,.094],[.695,.14],[.64,.155],[.57,.155],[.51,.129],[Q+.055,.092],[Q,.092],[Q,.071]],De=new yr(te.map(([Vt,ae])=>new bt(Vt*Ie,ae)),48);o(mt,De.rotateX(Math.PI/2),Zt,0,0,$t);for(let Vt=0;Vt<8;Vt++){let ae=Vt*Math.PI/4+Math.PI/8,re=o(mt,new $e(.04,Ie*.22,.028),le,Math.cos(ae)*Ie*.97,Math.sin(ae)*Ie*.97,$t+.052);re.rotation.z=ae}o(mt,new ui(Ie*Q,40),fe,0,0,$t+.075),Ht(_t,[yt,0],Ft,R*.6,lt,[.34,yt>0?.9:.86],Z)};O("main",1.17,.26,.348,["A48N03J"],[369,361],1),f("cameraMain"),O("macro",.84,.055,.24,["OFF2406","YL353 A0"],[127,486],-1),f("cameraMacro"),O("wide",.84,.14,.39,["F5S07D","R1331"],[167,611],-1),f("cameraWide"),Ht(ln(486,262),[0,-1],.4,.54,[479,355],[.72,.28],["R1305"]);{let[x,R]=ln(486,262),W=new Be;W.position.set(x,R,-.04),W.rotation.y=Math.PI,i.add(_i("selfie",W)),o(W,new an(.36,.4,.1,8).rotateX(Math.PI/2).rotateZ(Math.PI/8),M),o(W,new an(.22,.25,.14,40).rotateX(Math.PI/2),r({color:723983,roughness:.3,metalness:.4}),0,0,.06),o(W,new ui(.09,24),s({color:660770,roughness:.05,clearcoat:1}),0,0,.132),o(W,new $e(.54,.17,.012),r({color:4336412,roughness:.6}),0,-.55,.008),ut(W,.53,.16,0,-.55,.02,(Q,Z,lt)=>{Q.fillStyle="#422b1c",Q.fillRect(0,0,Z,lt),Q.textAlign="center",b(Q,"A20S11N",Z/2,lt*.75,lt*.7,"#f3e6d2",700)})}f("selfie");let ke=n(512,512,x=>{x.fillStyle="#808080",x.fillRect(0,0,512,512);for(let R=0;R<120;R++){let W=d()*512,Q=d()*512,Z=d()*7,lt=60+d()*190;x.strokeStyle=d()>.5?"#9a9a9a30":"#66666630",x.lineWidth=8+d()*34,x.beginPath(),x.moveTo(W,Q),x.quadraticCurveTo(W+Math.cos(Z)*lt*.5+12,Q+Math.sin(Z)*lt*.5,W+Math.cos(Z)*lt,Q+Math.sin(Z)*lt),x.stroke()}}),Mt=s({color:921362,roughness:.3,metalness:.55,clearcoat:.7,clearcoatRoughness:.25,bumpMap:ke,bumpScale:.8,envMapIntensity:1.25}),ce=[220,390,780,1010];o(t,pn(Dt([[470,640],[690,640],[690,762],[704,770],[704,850],[668,905],[668,1e3],[236,1e3],[232,762],[470,762]],ln,.02,.004),ln,ce),Mt,0,0,-.16),f("graphite");let dt=6.6,Te=8.5,Kt=.1,oe=-1.3;o(i,a(dt,Te,.16,.5,.1,4),r({color:1710879,roughness:.42,metalness:.35,bumpMap:l,bumpScale:.3}),Kt,oe,.24),o(i,a(dt-.12,.22,.06,.34,.04,3),r({color:1052948,roughness:.3,metalness:.4}),Kt,oe+Te/2+.075,-.012);for(let x of[-1,1])o(i,new an(.075,.075,Te-.1,14),r({color:1316120,roughness:.3,metalness:.45}),Kt+x*(dt/2-.02),oe,.13);for(let x of[-1,1])o(i,new an(.06,.06,dt-.2,14).rotateZ(Math.PI/2),r({color:1316120,roughness:.3,metalness:.45}),Kt,oe+x*(Te/2-.02),.15);let P=a(dt-.16,Te-.16,.1,.004,0),y=P.attributes.position;for(let x=0;x<y.count;x++)P.attributes.uv.setXY(x,y.getX(x)/(dt-.16)+.5,y.getY(x)/(Te-.16)+.5);o(i,P,s({map:h.battery,roughness:.5,metalness:.1,clearcoat:.35,clearcoatRoughness:.32,bumpMap:l,bumpScale:.15,studio:.7}),Kt,oe,.246);let $=n(600,780,x=>{x.fillStyle="#17191d",x.fillRect(0,0,600,780);let R=x.createLinearGradient(0,0,600,0);R.addColorStop(0,"#555a63"),R.addColorStop(.08,"#999da6"),R.addColorStop(.42,"#646a74"),R.addColorStop(.94,"#989ba2"),R.addColorStop(1,"#5f636b"),x.fillStyle=R,x.fillRect(17,47,570,706),x.fillStyle="#111419",x.fillRect(100,47,230,40);for(let W=0;W<32;W++)for(let Q=0;Q<39;Q++){let Z=27+W*17.7,lt=58+Q*18;Z>97&&Z<332&&lt<90||(x.beginPath(),x.arc(Z,lt,5.6,0,Math.PI*2),x.fill())}x.fillStyle="#ffffff28",x.fillRect(17,47,12,706),x.fillRect(564,47,16,706)}),xt=o(i,new yn(dt-.18,Te-.19),r({map:$,roughness:.58,metalness:.34,studio:.4}),Kt,oe,-.263);xt.rotation.y=Math.PI;let at=new yn(1,1,8,1);for(let x=0;x<18;x++){let R=x%9/8,W=R*Math.PI*.95;at.attributes.position.setXYZ(x,Kt+dt/2-.09+.159*Math.sin(W),oe+(x<9?4.11:-3.68),.075+.17*Math.cos(W)),at.attributes.uv.setXY(x,.986+R*.014,x<9?.996:.058)}at.computeVertexNormals(),o(i,at,r({map:h.battery,roughness:.46,metalness:.13,side:Cn}));let Pt=[[628,695],[693,695],[693,744],[736,744],[773,773],[773,806],[700,806],[685,789],[642,789],[628,779]],Tt=[620,680,780,810],ht=m(Tt,3,x=>{x.fillStyle="#151619",x.fillRect(620,680,160,130);for(let R=0;R<5;R++)x.strokeStyle="#393a3f",x.lineWidth=1.7,x.beginPath(),x.moveTo(650+R*5,709),x.lineTo(650+R*5,750),x.quadraticCurveTo(650+R*5,782-R*5,685,782-R*5),x.lineTo(751,782-R*5),x.stroke();x.fillStyle="#d8d3c6",x.beginPath(),x.arc(641,765,7,0,7),x.fill(),b(x,"TH  B+",637,739,8,"#c5c7c9"),b(x,"BS  ID",637,748,8,"#c5c7c9")});o(i,pn(Dt(Pt,ln,.032,.006),ln,Tt),r({map:ht,roughness:.48}),-.185,.064,.25),o(i,Dt(me(-.31,-.15,.31,.15),(x,R)=>[x,R],.098,.01),g,...k(409.05,574.65),.193),f("battery");let ct=k(329.7,569),Rt=dn(523,638),Yt=(x,R)=>{let W=(R-30)/525.5;return[ct[0]+(x-125)/54+W*(Rt[0]-ct[0]+10/54),ct[1]+(Rt[1]-ct[1])*W]},U=[85,16,160,570],rt=m(U,5,x=>{x.fillStyle="#15171b",x.fillRect(85,16,75,554),x.strokeStyle="#1f2228",x.lineWidth=.7;for(let R=0;R<30;R++)x.beginPath(),x.moveTo(95+R*2,20),x.lineTo(95+R*2,570),x.stroke();b(x,"MAIN",105,94,11,"#e8ebef",500),b(x,"SUB",113,474,11,"#e8ebef",500),b(x,"3610K11M0A",101,200,10,"#dfe3e8",500,Math.PI/2),b(x,"FPV01",101,264,5,"#dfe3e8",500,Math.PI/2),x.strokeStyle="#e8ebef",x.lineWidth=1,x.strokeRect(114,184,6,106),x.beginPath(),x.moveTo(108,184),x.lineTo(117,168),x.lineTo(126,184),x.closePath(),x.fillStyle="#15171b",x.fill(),x.stroke(),x.fillStyle="#30343b",x.fillRect(98,494,48,8),x.fillRect(98,507,48,2)}),vt={left:[[36,97],[384,97],[395,100],[530,100],[545,94]],right:[[36,151],[94,151],[137,156],[408,156],[465,145],[535,145],[545,138]]},Ct=[[3.6,.256],[3.1,.256],[2.9,.28],[-5.42,.28],[-5.76,.42],[-6.58,.42],[-6.7,.3],[-6.76,.256],[-7.2,.256]],Lt=(x,R)=>{let W=1;for(;W<x.length-1&&(x[0][0]<x[1][0]?R>x[W][0]:R<x[W][0]);)W++;let[Q,Z]=[x[W-1],x[W]];return Q[1]+(Z[1]-Q[1])*Math.max(0,Math.min(1,(R-Q[0])/(Z[0]-Q[0])))},Ut=[...new Set([...Array.from({length:60},(x,R)=>36+R*509/59),...vt.left.map(x=>x[0]),...vt.right.map(x=>x[0]),...Array.from({length:34},(x,R)=>440+R*3.2)])].sort((x,R)=>x-R);for(let x of[1,-1]){let R=[],W=[],Q=[];Ut.forEach((lt,yt)=>{for(let _t of[vt.left,vt.right]){let Ft=Lt(_t,lt),[Bt,mt]=Yt(Ft,lt);R.push(Bt,mt,Lt(Ct,mt)+(x>0?.012:0)),W.push((Ft-U[0])/(U[2]-U[0]),1-(lt-U[1])/(U[3]-U[1]))}if(yt){let _t=yt*2-2;Q.push(...x>0?[_t,_t+2,_t+1,_t+1,_t+2,_t+3]:[_t,_t+1,_t+2,_t+1,_t+3,_t+2])}});let Z=new Qe;Z.setAttribute("position",new we(R,3)),Z.setAttribute("uv",new we(W,2)),Z.setIndex(Q),Z.computeVertexNormals(),o(i,Z,r(x>0?{map:rt,roughness:.4,metalness:.3}:{color:1513757,roughness:.5,metalness:.25}))}for(let[x,R,W,Q]of[[97,22,153,38],[90,543,140,568]]){o(i,Dt(me(x,R,W,Q),Yt,.07,.012),g,0,0,.19);let[Z,lt]=Yt(x,R),[yt,_t]=Yt(W,Q);Xt(i,(Z+yt)/2,(lt+_t)/2,Math.abs(yt-Z)*.9,Math.abs(_t-lt)*.8,.19,16)}f("mainCable");let ne=new Be;_i("displayFlex",ne);let pt=(x,R,W,Q=0,Z=.015)=>o(ne,Dt(x,dn,R,Z),W,0,0,Q),ge=(x,R)=>dn(352+x*.36,588+R*.37),ie=[[0,288],[9,279],[91,279],[110,266],[110,202],[120,192],[164,192],[177,179],[177,55],[188,40],[427,40],[428,55],[436,65],[449,69],[462,64],[469,53],[469,40],[664,40],[682,32],[696,6],[765,6],[779,20],[779,110],[750,143],[750,348],[730,366],[730,386],[619,386],[600,405],[560,405],[545,372],[269,372],[246,407],[131,407],[112,390],[8,390],[0,370]],Nt=[[61,333],[708,182]],kt=(x,R)=>Array.from({length:20},(W,Q)=>[x+25*Math.cos(Q*Math.PI/10),R+25*Math.sin(Q*Math.PI/10)]),Re=[0,0,780,445],qe=m(Re,1,x=>{x.fillStyle="#19191d",x.fillRect(0,0,780,445),x.lineWidth=3,x.strokeStyle="#383438";for(let R=0;R<5;R++)x.beginPath(),x.moveTo(270,55+R*11),x.lineTo(315,55+R*11),x.lineTo(337,77+R*11),x.lineTo(605,77+R*11),x.lineTo(700,22+R*11),x.stroke();for(let[R,W]of Nt)x.strokeStyle="#c8a571",x.lineWidth=11,x.beginPath(),x.arc(R,W,36,.15,5.85),x.stroke();for(let[R,W,Q,Z]of[[194,163,3,2],[140,341,6,4],[610,194,2,3],[611,264,5,4],[267,194,4,1],[308,78,1,7]])for(let lt=0;lt<Q;lt++)for(let yt=0;yt<Z;yt++)x.fillStyle="#786858",x.fillRect(R+13*lt,W+14*yt,9,10),x.fillStyle="#dad7c9",x.fillRect(R+13*lt+2,W+14*yt+1,5,5);b(x,"4\u20136",197,314,31,"#d8be91",600),b(x,"MCHMK40\u20135G",715,226,18,"#d8be91",600,Math.PI/2),b(x,"CY2106C",689,241,19,"#d8be91",600,Math.PI/2)});o(i,pn(Dt(ie,ge,.1,.005,Nt.map(x=>kt(...x))),ge,Re,[420,250]),r({map:qe,roughness:.52,metalness:.3}));let tn=(x,R,W,Q,Z,lt,yt)=>o(i,new $e(W*.36/109.7,Q*.37/109.7,lt),yt,...ge(x,R),Z+lt/2);tn(476,133,291,71,.1,.046,g),tn(476,133,268,59,.146,.038,M);for(let x of[341,612])tn(x,133,19,63,.145,.055,p);for(let x=0;x<20;x++)for(let R of[112,154])tn(374+10.7*x,R,5,19,.184,.009,S);tn(159,263,58,84,.1,.07,g),tn(159,263,42,66,.17,.027,p);for(let x of[79,131])tn(235,x,71,34,.1,.022,p),tn(239,x,55,21,.124,.023,S).rotation.y=-.23;for(let[x,R]of[[235,238],[235,361],[581,238],[581,361]])tn(x,R,39,66,.1,.02,S),o(i,Dt(me(x-15,R-27,x+15,R+27),ge,.061,.018),p,0,0,.12);tn(724,68,72,60,.1,.035,g),o(i,new an(.082,.082,.04,18).rotateX(Math.PI/2),S,...ge(724,68),.152),pt([[635,548],[649,535],[773,535],[792,552],[792,728],[636,728]],.2,M,0,.015),pt(me(645,545,784,722),.036,p,.2,.007),pt(me(657,550,776,661),.015,le,.236,.003);for(let x=0;x<6;x++){let R=655+x*23;pt(me(R,666,R+9,680),.006,M,.237,.001),o(ne,new an(.027,.027,.012,10).rotateX(Math.PI/2),M,...dn(R+4,692),.24),x%2&&pt(me(R-4,703,R+10,716),.008,g,.237,.002)}for(let x of[641,786])for(let R of[566,615,681])pt(me(x-4,R-12,x+4,R+12),.06,g,.192,.008);let Bn=k(195.7,572),es=dn(714,535),Gn=(x,R)=>[Bn[0]+(x-75)*(es[0]-Bn[0])/136,Bn[1]+(R-58)*(es[1]-Bn[1])/420],xs=[50,50,232,481],ni=m(xs,3,x=>{x.fillStyle="#11151d",x.fillRect(50,50,182,431),x.strokeStyle="#232833",x.lineWidth=.35;for(let R=0;R<14;R++)x.beginPath(),x.moveTo(60+2.2*R,70),x.lineTo(60+2.2*R,342-R*1.45),x.lineTo(196+R*2,463),x.stroke();b(x,"3650K11M0A  >  FS2  \u2022  L",69,181,13,"#c4c8d0",500,Math.PI/2),x.fillStyle="#343844",x.fillRect(183,446,48,4)}),Ur=pn(Dt([[57,76],[93,76],[93,320],[95,326],[215,439],[227,457],[227,465],[195,465],[191,458],[161,445],[60,350],[56,341]],Gn,.03,.004),Gn,xs),{normal:Nr,uv:Gs}=Ur.attributes;for(let x=0;x<Nr.count;x++)Nr.getZ(x)<-.99&&Gs.setXY(x,.04,.02);o(ne,Ur,r({map:ni,roughness:.47,metalness:.21}),0,0,-.313),o(ne,Dt(me(57,120,59,145),Gn,.006,0),S,0,0,-.319);let Fr=(x,R,W)=>{let Q=Dt(W,(Z,lt)=>[-lt,Gn(75,Z)[1]],Gn(R,0)[0]-Gn(x,0)[0],0);o(ne,Q.rotateY(Math.PI/2),M,Gn(x,0)[0],0,0)};Fr(57,93,[[76,-.313],[73,-.266],[71,.155],[68,.19],[61,.19],[61,.22],[69,.22],[72.3,.161],[74.4,-.256],[76,-.283]]),o(ne,Dt(me(51,52,99,64),Gn,.065,.009),g,0,0,.186),Fr(195,227,[[465,-.313],[468,-.295],[473,-.048],[476,-.025],[482,-.025],[482,.005],[475,.005],[472,-.028],[467,-.267],[465,-.283]]),pt([[639,549],[653,537],[773,537],[787,552],[787,701],[779,702],[779,721],[652,721],[652,706],[639,706]],.032,p,-.032,.006),pt([[785,552],[812,552],[819,563],[851,563],[851,682],[785,682]],.063,M,.006,.006),pt(me(813,569,845,675),.035,g,.069,.004),pt(me(817,573,841,671),.024,M,.104,.003);for(let x=0;x<20;x++)for(let R of[-1,1])o(ne,new $e(.046,.019,.009),S,oc[0]+R*.073,oc[1]+(x-9.5)*.041,.132);f("usbBoard");{let[x,R]=dn(555,559),W=new Be;W.position.set(x,R,0),i.add(_i("motor",W)),o(W,a(.86,.78,.07,.32,.035,4),g,0,0,.32),o(W,a(.76,.7,.03,.008,.002,1),v({color:1711393,roughness:.8}),.02,0,.328),ut(W,.4,.4,.02,.02,.332,(Q,Z,lt)=>{Q.beginPath(),Q.arc(Z/2,lt/2,Z/2,0,7),Q.clip(),Q.fillStyle="#c6c9cc",Q.fillRect(0,0,Z,lt);for(let yt=0;yt<16;yt++)for(let _t=0;_t<16;_t++)d()>.52&&(Q.fillStyle="#4c5055",Q.fillRect(yt*Z/16,_t*lt/16,Z/16,lt/16))});for(let Q of[.17,.35])o(W,a(.16,.2,.02,.04,.008,2),S,Q,-.47,.12),o(W,new an(.018,.018,.01,12).rotateX(Math.PI/2),M,Q,-.47,.122)}f("motor");{let[x,R]=dn(497,714),W=new Be;W.position.set(x,R,.16),i.add(_i("usb",W));let Q=(lt,yt,_t)=>{let Ft=new fi,Bt=yt/2,mt=lt/2-Bt;if(Ft.absarc(mt,0,Bt,-Math.PI/2,Math.PI/2),Ft.absarc(-mt,0,Bt,Math.PI/2,Math.PI*1.5),_t){let gt=new hs,jt=_t/2,$t=lt/2-Bt;gt.absarc($t,0,jt,-Math.PI/2,Math.PI/2),gt.absarc(-$t,0,jt,Math.PI/2,Math.PI*1.5),Ft.holes.push(gt)}return Ft},Z=(lt,yt)=>new us(lt,{depth:yt,bevelEnabled:!1,curveSegments:16}).rotateX(Math.PI/2);o(W,Z(Q(.92,.34,.26),.54),g,0,.3,0),o(W,Z(Q(1.02,.39,.34),.055),M,0,-.237,0),o(W,new $e(.62,.5,.06),v({color:855568}),0,-.1,0);for(let lt=0;lt<8;lt++)o(W,new $e(.03,.16,.066),S,-.24+lt*.069,-.27,0);o(W,new $e(.79,.19,.024),p,0,.19,.176),o(W,new $e(.83,.018,.011),g,0,.09,.188);for(let lt=0;lt<5;lt++)o(W,new an(.018,.018,.009,10).rotateX(Math.PI/2),g,(lt-2)*.065,.195,.189);for(let lt of[-.505,.505])for(let yt of[.2,-.12])o(W,new $e(.13,.1,.03),g,lt,yt,-.05);for(let[lt,yt,_t,Ft,Bt]of[[430,612,30,14,0],[466,612,30,14,0],[584,614,36,14,1],[598,634,26,14,0],[455,634,26,24,2],[512,632,14,12,2],[530,632,14,12,2],[548,630,14,12,2],[402,712,16,20,2]]){let[mt,gt]=dn(lt,yt);o(i,new $e(_t/110,Ft/110,.06),[S,p,M][Bt],mt,gt,-.03)}for(let lt=0;lt<12;lt++)tn(296+lt*20,223,10,36,-.055,.055,S);for(let[lt,yt,_t]of[[197,88,5],[310,126,6],[575,82,4],[672,267,3]])for(let Ft=0;Ft<_t;Ft++)tn(lt+Ft*14,yt,8,16,-.035,.035,p)}f("usbBoard");let Vs,Fi=(x,R)=>Vs(595.275-x,R+1.931);{let[x,R]=dn(132,617),[W,Q]=[116.55,372.65],Z=Vs=(yt,_t)=>[x+(yt-W)*D,R-(_t-Q)*D],lt=[[111.15,317.6],[121.1,422.6]];o(e,Dt(Tf[0],Z,.1,.006,lt.map(([yt,_t])=>K(yt,_t,6.1))),r({color:1776928,roughness:.55,metalness:.25}));for(let[yt,_t]of lt)o(e,new Rs(.083,.012,8,28),g,...Z(yt,_t),.1),o(e,new an(.05,.05,.02,20).rotateX(Math.PI/2),M,...Z(yt,_t),.07);Ot(e,Ir,Z,1,.1),Ot(e,rc,Fi,-1,0),o(e,new Rs(.115,.014,8,32),Y,...Fi(471.6,421.4),-.004)}f("antennaBoard");let Or=[ge(724,68),dn(604,585),dn(622,540),dn(660,516),dn(800,512),dn(866,505),dn(874,470),[3.5,-4],[3.5,0],[3.5,2.6],[3.47,3.4],[3.36,3.98],k(545.37,510.54)],Xo=new Yi(Or.map(([x,R])=>new B(x,R,.19)));o(i,new bo(Xo,120,.033,8),r({color:15330028,roughness:.45,metalness:.05}));let Hs=k(523.75,546.07);for(let[x,R]of[[Or[0],0],[Or.at(-1),.24],[Hs,.62]]){let W=new Be;x===Hs&&(W.userData.part="coaxBlack"),W.position.set(...x,.17),W.rotation.z=R,i.add(W),o(W,new an(.092,.092,.05,24).rotateX(Math.PI/2),Y,0,0,.03),o(W,new $e(.13,.15,.045),Y,0,-.11,.03),o(W,new $e(.1,.08,.06),Y,0,-.215,.03)}f("coax");{let[x,R]=k(105.13,576.19),W=_i("keyFlex",new Be),Q=(Vt,ae)=>[Vt,ae];i.add(W);let Z=s({map:ft,roughness:.4,metalness:.25,clearcoat:.6,side:Cn}),lt=r({color:15784360,roughness:.5}),yt=[[-.25,.13],[-.21,.13],[-.19,.155],[.19,.155],[.21,.13],[.25,.13],[.25,.08],[.235,.06],[.235,-.06],[.25,-.08],[.25,-.13],[.21,-.13],[.19,-.155],[-.19,-.155],[-.21,-.13],[-.25,-.13],[-.25,-.08],[-.235,-.06],[-.235,.06],[-.25,.08]].map(([Vt,ae])=>[x+Vt,R+ae]);o(W,Dt(yt,Q,.04,.008),r({color:10985358,roughness:.56,metalness:.75,bumpMap:l,bumpScale:.25,studio:.5}),0,0,.17),o(W,Dt(yt,Q,.012,.003),Z,0,0,.158);let _t=(Vt,ae,re,_e,Ue,Ln,ee)=>o(W,Dt(me(x+Vt-re/2,R+ae-_e/2,x+Vt+re/2,R+ae+_e/2),Q,Ln,.002),ee,0,0,Ue);for(let Vt of[-.062,.062])_t(0,Vt,.3,.036,.118,.04,M);for(let Vt of[-.155,.155])_t(Vt,0,.05,.175,.112,.046,M);_t(0,0,.3,.1,.143,.015,r({color:526603,roughness:.7}));for(let Vt=0;Vt<5;Vt++)for(let ae of[-1,1]){let re=(Vt-2)*.05;_t(re,ae*.062,.021,.042,.1145,.03,S),_t(re,ae*.102,.017,.034,.15,.008,p)}let Ft=x+.02,Bt=x+.17,mt=[[R-.13,.185],[R-.2,.188],[R-.25,.175],[R-.29,.14],[R-.31,.09],[R-.33,.055],[R-.37,.045]],gt=new yn(1,1,1,mt.length-1),jt=gt.attributes.position;mt.forEach(([Vt,ae],re)=>{jt.setXYZ(re*2,Ft,Vt,ae),jt.setXYZ(re*2+1,Bt,Vt,ae)}),gt.computeVertexNormals(),o(W,gt,Z);let $t=R-.34,Ie=$t-.13,te=-3.43,De=-3.3;o(W,Dt([[Bt,$t],[Bt,Ie],[De,Ie],[De,1.98],[De-.07,1.9],[De-.07,1.62],[-3.62,1.62],[-3.62,.28],[-3.7,.28],[-3.7,1.74],[te-.07,1.74],[te-.07,1.94],[te,2.02],[te,$t]],Q,.016,.003),Z,0,0,.035),o(W,Dt(me(-3.1,Ie+.035,-2.72,$t-.035),Q,.006,.001),lt,0,0,.05),o(W,Dt(me(te+.03,2.2,De-.03,2.6),Q,.006,.001),lt,0,0,.05)}f("powerCable");{let R=(Q,Z)=>[-3.52+(480-Z)/243*.5,3.4-(Q-332)/243],W=r({color:2895668,roughness:.5,metalness:.25});o(e,Dt([[126,238],[173,238],[178,150],[240,150],[248,122],[470,122],[488,140],[490,186],[690,190],[706,206],[706,440],[690,466],[606,468],[596,498],[462,498],[430,496],[424,474],[236,474],[226,504],[84,504],[82,446],[430,440],[654,438],[656,242],[450,240],[440,172],[278,170],[276,314],[126,314]],R,.02,.004),W,0,0,.2);for(let[Q,Z,lt,yt]of[[136,240,178,278],[224,240,270,272],[224,276,270,308]])o(e,Dt(me(Q,Z,lt,yt),R,.008,.001),S,0,0,.22);for(let Q of[150,515])o(e,Dt(me(Q-52,458,Q+52,502),R,.03,.004),p,0,0,.22),o(e,new an(.05,.05,.03,20).rotateX(Math.PI/2),M,...R(Q,480),.255)}f("volumeCable");let Jn=new Be,qo=[80,8,460,592],ns=(x,R)=>[(x-268)/245,(300-R)/245];{let[x,R]=dn(714,640);Jn.position.set(x,R,.07),i.add(_i("tray",Jn))}let Yo=m(qo,1.5,x=>{x.fillStyle="#17191c",x.fillRect(80,8,380,584)});o(Jn,pn(Dt([[80,40],[100,16],[400,16],[440,40],[440,60],[425,80],[425,240],[445,262],[445,470],[92,470],[92,262],[110,240],[110,80],[80,60]],ns,.1,.012,[me(150,92,356,168),me(150,260,356,350)]),ns,qo),r({map:Yo,roughness:.5,metalness:.15,bumpMap:l,bumpScale:.5}),0,0,0);let C=m([105,45,408,420],3,x=>{x.fillStyle="#c3bcae",x.fillRect(105,45,303,375),x.save(),x.translate(256,212),x.rotate(Math.PI),x.textAlign="center",b(x,"SIM1",0,20,62,"#938c7f",700),x.restore(),x.save(),x.translate(256,378),x.rotate(Math.PI),x.textAlign="center",b(x,"Face To Screen",0,10,32,"#857e72",600),x.restore()});o(Jn,pn(Dt([[112,52],[400,52],[400,412],[142,412],[112,384]],ns,.012,.003,[me(148,90,358,170),me(148,258,358,352)]),ns,[105,45,408,420]),r({map:C,roughness:.42,metalness:.85,roughnessMap:c,studio:.5}),0,0,.1),o(Jn,Dt(me(78,470,448,512),ns,.13,.02),M,0,0,-.015),o(Jn,Dt(me(68,512,456,542),ns,.16,.05),r({color:11740716,roughness:.55}),0,0,-.03),o(Jn,a(1.98,.2,.09,.22,.06,5),s({color:1382429,roughness:.3,metalness:.7,clearcoat:.6}),0,-266/245,.16),f("simTray");let G=[125,110,895,640],it=[[156,173],[432,184],[736,147],[863,193],[177,320],[340,356,T],[587,259,T],[865,371],[164,605],[458,607],[831,613]],j=m(G,2,x=>{x.fillStyle="#23262d",x.fillRect(125,110,770,530);let R="#b9b2a4",W=Z=>{x.beginPath(),Z.forEach(([lt,yt],_t)=>_t?x.lineTo(lt,yt):x.moveTo(lt,yt)),x.closePath(),x.fill()};x.fillStyle=R,W([[358,138],[480,140],[480,232],[456,232],[450,208],[392,204],[386,230],[386,330],[368,338],[368,405],[358,405]]),W([[795,140],[842,140],[866,172],[866,222],[852,236],[852,282],[842,282],[842,230],[830,226],[838,372],[782,372],[782,232],[795,228]]),W([[788,382],[866,382],[866,396],[852,402],[852,538],[788,538],[788,510],[820,510],[820,420],[836,414],[836,402],[788,398]]);let Q=(Z,lt,yt,_t,Ft,Bt,mt)=>{x.beginPath(),x.roundRect(Z,lt,yt,_t,Ft),x.fillStyle=Bt,x.fill(),x.lineWidth=2,x.strokeStyle=mt,x.stroke()};Q(490,146,262,477,15,"#191c22","#0e0f12"),Q(526,221,176,369,[8,8,50,24],"#0b0d11","#34373d"),Q(530,245,168,340,[6,6,46,22],"#292d34","#3f434b"),Q(598,250,61,24,3,"#1a1d23","#353a42"),Q(602,247,53,21,3,"#272b31","#16181b");for(let[Z,lt]of[[564,324],[665,324],[614,356],[564,424],[665,424],[652,474],[614,490],[564,524],[665,524],[692,356],[692,422],[692,490],[570,559],[609,559],[648,557]])Q(Z-5,lt-5,10,11,5,"#101217","#3b3f45"),x.fillStyle="#25282d",x.fillRect(Z-3,lt,6,4);for(let Z=0;Z<4;Z++)Q(371,503+Z*15,97,6,2,"#1f2227","#292c31");b(x,"DM F0595 DG A 2021 10",513,208,17.5,"#e9ecef",500),b(x,"K11A0X5",582,382,13,"#a9b0ba",600),b(x,"1105",582,398,13,"#a9b0ba",600),A(x,580,412,56,17,"#9aa1ab");for(let[Z,lt]of it)Q(Z-18,lt-18,36,36,18,"#0c0d10","#595a5b");for(let[Z,lt]of[[176,451],[271,608],[394,150],[821,154],[721,597],[796,350]])Q(Z-6,lt-6,12,12,6,"#0d0f12","#383a3d");x.fillStyle="#aeb1b5";for(let[Z,lt]of[[465,368],[445,441],[395,484],[434,540],[384,580],[766,358],[766,414],[766,470],[766,526],[832,578]])x.fillRect(Z-6,lt-7,12,14);x.fillStyle="#9c9c98",W([[178,578],[226,576],[232,584],[262,584],[268,562],[350,562],[350,622],[240,618],[178,606]]),x.strokeStyle="#1b1d22",x.lineWidth=2,x.beginPath(),x.moveTo(353,230),x.lineTo(353,620),x.stroke()});o(t,pn(Dt([[150,140],[360,138],[450,118],[552,118],[552,146],[700,146],[716,128],[800,134],[858,142],[888,190],[888,600],[862,628],[460,628],[366,622],[150,622],[136,600],[136,180]],Fn,.12,.015,[[[199,181],[351,181],[351,338],[293,338],[293,423],[272,445],[208,445],[208,436],[181,436],[181,347],[189,347],[189,332],[199,332]],[[218,459],[326,459],[326,478],[339,478],[339,549],[322,549],[322,569],[220,569],[220,548],[205,548],[205,478],[218,478]]]),Fn,G),r({map:j,roughness:.56,metalness:.15,bumpMap:l,bumpScale:.6}),0,0,0),f("cover"),o(t,Dt([[294,350],[312,346],[344,350],[344,418],[294,418]],Fn,.055,.009),Y,0,0,.116).userData.part="micContact",o(t,new an(.06,.06,.022,24).rotateX(Math.PI/2),Y,...Ni.mic,.174).userData.part="micContact",o(t,new an(.035,.035,.025,24).rotateX(Math.PI/2),Zt,...Ni.mic,.177).userData.part="micContact",o(t,Dt(me(388,205,444,320),Fn,.045,.011),g,0,0,.12),o(t,Dt(me(396,213,436,273),Fn,.024,.006),p,0,0,.165),o(t,Dt(me(398,277,434,311),Fn,.035,.006),M,0,0,.165);for(let x=0;x<4;x++)for(let R of[279,304])o(t,Dt(me(402+8*x,R,406+8*x,R+7),Fn,.01,0),S,0,0,.2);o(t,Dt(me(408,287,424,302),Fn,.012,.002),E,0,0,.2),o(t,new ui(.12,24),new jn({color:16107635}),...Ni.flash,.192),f("flash"),z(t,it,Fn,.15,.102,.31);let It=(x,R,W,Q)=>o(t,Dt(x,Fn,Q,.003),R,0,0,W);It(me(351,151,857,613),M,-.015,.014);{let x=(gt,jt)=>[136+(jt-62)*1.0027,181+(gt-805)],R=(gt,jt,$t,Ie)=>It(gt.map(([te,De])=>x(te,De)),jt,$t,Ie),W=(gt,jt,$t,Ie)=>[[gt,jt],[$t,jt],[$t,Ie],[gt,Ie]],Q=r({color:2434602,roughness:1,metalness:0,bumpMap:l,bumpScale:1.4}),Z=r({color:4935252,roughness:.42,metalness:.1});R([[890,452],[940,452],[940,426],[974,426],[974,412],[1098,412],[1098,306],[1122,306],[1122,402],[1150,412],[1185,412],[1185,628],[888,628],[888,532],[902,522],[908,510],[902,496],[890,488]],g,-.03,.014);for(let[gt,jt,$t]of[[922,462,612],[955,436,610],[990,424,606],[1022,420,622],[1052,420,622],[1088,420,622],[1120,420,622],[1160,420,622]])R(W(gt-4,jt,gt+4,$t),p,-.037,.009);for(let[gt,jt,$t,Ie]of[[975,445,1007,466],[1073,446,1106,468],[1070,570,1104,594],[970,607,1002,628]])R(W(gt,jt,$t,Ie),M,-.04,.012);R(W(837,305,938,368),p,-.046,.014);for(let[gt,jt]of[[851,318],[886,353]])R(W(gt-6,jt-6,gt+6,jt+6),M,-.05,.006);let lt=new Yi([[930,323],[1e3,325],[1085,326],[1114,334],[1118,350],[1092,363],[1010,363],[976,373],[976,391],[1010,400],[1120,400],[1158,396],[1171,372],[1168,330],[1166,290]].map(([gt,jt])=>new B(gt,jt,0))),yt=[],_t=[],Ft=90,Bt=new B,mt=new B;for(let gt=0;gt<=Ft;gt++)lt.getPoint(gt/Ft,Bt),lt.getTangent(gt/Ft,mt),yt.push([Bt.x-mt.y*10,Bt.y+mt.x*10]),_t.push([Bt.x+mt.y*10,Bt.y-mt.x*10]);for(let gt=0;gt<Ft;gt+=15)R([...yt.slice(gt,gt+16),..._t.slice(gt,gt+16).reverse()],Z,-.05-gt*8e-5,.006);R(W(1135,252,1192,295),le,-.064,.016),R(W(1146,260,1183,285),p,-.076,.012),R(W(1150,266,1179,279),M,-.079,.005);for(let gt=0;gt<5;gt++)for(let jt of[262,280])R(W(1151+gt*6,jt,1154+gt*6,jt+4),S,-.081,.006);for(let gt of[[740,385,828,466],[858,376,896,466],[1090,104,1194,129],[1197,142,1236,370],[1128,290,1150,318]])R(W(...gt),Q,-.05,.036);R(W(1170,645,1194,738),r({color:9276035,roughness:1}),-.034,.02),R([[767,470],[840,470],[840,528],[856,534],[856,584],[840,590],[840,628],[796,628],[772,616],[765,598]],M,-.03,.016);for(let gt of[[865,547,882,572],[895,768,912,790]])R(W(...gt),S,-.036,.02);R(W(889,668,928,800),le,-.026,.012);for(let gt of[1027,1049,1070])R(W(gt-7,750,gt+7,803),p,-.024,.01);for(let gt of[[785,288,820,305],[766,320,812,334],[786,722,806,754],[836,770,884,790]])R(W(...gt),p,-.024,.01)}f("cover");let Jt=new Be,At=new Be,Gt=Nn(452,424)[1];At.position.y=-Gt,Jt.add(_i("speaker",At));let he=[118,325,795,520],ye=m(he,2,x=>{x.fillStyle="#1b1d21",x.fillRect(118,325,677,195),x.fillStyle="#8f8e88",x.beginPath(),[[196,336],[440,334],[440,374],[360,380],[360,464],[326,474],[192,472]].forEach(([R,W],Q)=>Q?x.lineTo(R,W):x.moveTo(R,W)),x.fill(),x.fillStyle="#b9b2a4",x.beginPath(),[[138,450],[168,452],[174,478],[350,482],[356,498],[350,512],[176,510],[150,500],[140,480]].forEach(([R,W],Q)=>Q?x.lineTo(R,W):x.moveTo(R,W)),x.fill();for(let[R,W,Q]of[[136,358,17],[428,350,17],[738,350,17],[148,490,17],[342,502,17],[738,498,17],[550,455,14],[732,394,7],[730,434,11]])x.fillStyle="#101115",x.beginPath(),x.arc(R,W,Q,0,7),x.fill(),x.strokeStyle="#46474c",x.lineWidth=2,x.stroke();x.fillStyle="#e4e6e8",x.beginPath(),x.roundRect(586,360,112,54,4),x.fill(),A(x,592,368,38,17,"#15171b"),A(x,496,364,38,13,"#7d828b"),b(x,"AAC 2108",468,424,12,"#a2a4aa",500),b(x,"IMEI1",638,378,10,"#212226"),b(x,"\u2022\u2022\u2022\u2022\u2022\u2022\u2022",638,391,9,"#212226"),b(x,"\u2022\u2022\u2022\u2022\u2022\u2022\u2022",638,403,9,"#212226")});o(At,pn(Dt([[124,336],[440,330],[750,330],[772,350],[780,420],[772,500],[740,512],[150,512],[128,480]],Nn,.3,.03),Nn,he),r({map:ye,roughness:.5,metalness:.15,bumpMap:l,bumpScale:.6}),0,0,-.05),o(At,pn(Dt([[226,312],[376,312],[370,316],[360,440],[330,470],[215,468],[192,440],[192,350]],Nn,.02,.004),Nn,[190,188,408,472]),Mt,0,0,.26);let Pe=new Be,se=Nn(226,314)[1];Pe.position.set(0,se,.27),At.add(Pe),o(Pe,pn(Dt([[242,190],[404,190],[404,300],[376,314],[226,314]],Nn,.02,.004),Nn,[190,188,408,472]),Mt,0,-se,-.01),z(At,[[136,358,F],[428,350,F],[738,350,F],[148,490],[342,502],[550,455,F],[738,498,F]],Nn,.27,.115,.46);let Me=(x,R,W,Q)=>o(At,Dt(x,Nn,Q,.003),R,0,0,W);Me([[131,347],[746,341],[768,362],[769,490],[741,504],[155,504],[137,481]],M,-.066,.015),Me([[171,349],[379,349],[394,374],[408,374],[408,461],[359,461],[333,489],[187,489],[172,467]],p,-.089,.024),Me(me(701,369,738,471),g,-.086,.02);for(let x of[406,428])Me(me(406,x,433,x+17),S,-.1,.035);Me(me(177,355,332,480),g,-.098,.011),Me(me(250,350,319,376),p,-.104,.009),Me(me(446,366,689,482),le,-.08,.016),Me(me(703,374,737,466),p,-.095,.011);for(let[x,R]of[[146,358],[428,350],[738,350],[148,490],[342,497],[738,489],[550,455]])o(At,new an(.139,.139,.041,16).rotateX(Math.PI/2),g,...Nn(x,R),-.088),o(At,new an(.089,.089,.042,16).rotateX(Math.PI/2),M,...Nn(x,R),-.093);o(At,new yn(.64,.24),r({map:n(128,48,x=>{x.fillStyle="#202229",x.fillRect(0,0,128,48),b(x,"h K8",23,39,40,"#cdcaba",600)})}),...Nn(613,378),-.084).rotation.set(Math.PI,0,Math.PI);let[Ye,He]=Nn(755,343),vn=new B(...Hs,.19),zt=new B,mn=new Yi([vn,new B(3.2,3.52,.19),new B,new B,new B,new B,zt]),Ne=48,Zn=6,cn=new yn(1,1,Zn,Ne),vs=o(i,cn,r({color:2764342,roughness:.42}));vs.frustumCulled=!1,vs.userData.part="coaxBlack";let ii=cn.attributes.position,vi=cn.attributes.normal,Fe=new B,nn=new B,hn=new B,We=new B,on=new B,Vn,Br;function e0(x){let R=i.position.x-t.position.x;if(Br===x&&Vn===R)return;Vn=R,Br=x,Jt.rotation.x=Math.PI*x,Jt.position.set(0,Gt+.45*x,.16+1.42*Math.sin(Math.PI*x)+.47*x),Pe.rotation.x=-Math.PI*x,Jt.updateMatrix(),zt.set(Ye,He-Gt,0).applyMatrix4(Jt.matrix),zt.x+=R,zt.y+=t.position.y-i.position.y,zt.z+=(i.position.z-t.position.z)/i.scale.z;let W=mn.points,Q=x*(2.15-.17*R);W[2].set(3.5+.24*R,3,.19+.24*(zt.z-.19)),W[3].set(3.57+.72*R+Q,.5*(zt.y+3),.19+.76*(zt.z-.19)),W[4].set(zt.x+.31+Q,zt.y+.8-.89*x,zt.z),W[5].set(zt.x+.22+.46*Q,zt.y+.19-.49*x,zt.z);for(let Z=0;Z<=Ne;Z++){mn.getPoint(Z/Ne,Fe),mn.getTangent(Z/Ne,nn),We.set(nn.y,-nn.x,0).normalize(),on.crossVectors(We,nn);for(let lt=0;lt<=Zn;lt++){let yt=2*Math.PI*lt/Zn,_t=Z*(Zn+1)+lt;hn.copy(We).multiplyScalar(Math.cos(yt)).addScaledVector(on,Math.sin(yt)),vi.setXYZ(_t,hn.x,hn.y,hn.z),hn.multiplyScalar(.032).add(Fe),ii.setXYZ(_t,hn.x,hn.y,hn.z)}}ii.needsUpdate=vi.needsUpdate=!0}e0(0),f("speaker"),ne.userData.part="displayCable",Jt.userData.part="speaker",ks(i,[g,p,S,M,le,Zt,fe,E],Jn),ks(ne,[g,p,S,M,le]),i.add(ne),ks(t,[g,p,M,S,E,le]),ks(At,[g,p,M,S,le]),t.add(Jt),ks(e,[g,p,M,S]);let Jo=new Be;Jo.visible=!1,e.add(Jo);{let x=(Z,lt)=>[-3.52+(480-lt)/243,3.4-(Z-332)/243],R=(Z,lt,yt)=>{o(Jo,Z,lt,0,0,yt).userData.part="volumeFlat"},W=r({color:2895668,roughness:.5,metalness:.25}),Q=r({color:3817029,roughness:.5,metalness:.3});R(Dt([[12,171],[53,170],[58,160],[60,149],[66,147],[116,146],[122,140],[124,121],[472,120],[484,126],[489,138],[489,182],[497,189],[684,190],[698,196],[706,210],[706,452],[701,462],[690,466],[603,466],[599,474],[598,494],[590,499],[580,500],[568,505],[454,505],[446,498],[434,497],[430,490],[429,471],[244,470],[234,475],[231,484],[230,502],[222,508],[92,508],[83,501],[81,450],[90,442],[430,440],[648,438],[655,432],[655,250],[648,240],[464,239],[450,232],[442,218],[440,180],[432,172],[172,171],[162,180],[160,242],[153,250],[15,251],[7,243],[6,180]],x,.02,.004),W,0),R(Dt([[134,160],[146,148],[440,148],[452,156],[466,206],[476,216],[668,217],[680,228],[680,430],[676,430],[676,230],[666,221],[474,220],[462,208],[448,160],[438,152],[148,152],[138,162]],x,.003,0),Q,.02);for(let[Z,lt,yt,_t]of[[17,178,61,210],[105,178,149,208],[105,212,149,243]])R(Dt(me(Z,lt,yt,_t),x,.008,.001),S,.02);for(let Z of[148,515]){R(Dt(me(Z-40,454,Z+40,505),x,.024,.004),M,.02),R(Dt([[Z-31,462],[Z-26,458],[Z+26,458],[Z+31,462],[Z+31,498],[Z+26,502],[Z-26,502],[Z-31,498]],x,.012,.005),p,.042);for(let lt of[-1,1])R(Dt(me(Z+lt*46-6,458,Z+lt*46+6,497),x,.014,.003),p,.02);R(new an(.04,.043,.012,28).rotateX(Math.PI/2).translate(...x(Z,480),.06),M,0)}}let zr=(x,R,W,Q)=>[...x(R,W),Q],Wf=x=>{let R=[...Qi,...Bs,...Ir,...rc,...If].find(mt=>mt[0]===x),W=new Be;if(!R)return null;let[,Q,Z,lt,yt]=R,_t=Qi.includes(R),Ft=_t?0:1,Bt=(_t?Xh:Wh).filter(mt=>Math.abs(mt[0]-Q)<lt/2+1&&Math.abs(mt[1]-Z)<yt/2+1).map(mt=>[mt[0]-Q,mt[1]-Z,mt[2],mt[3]]);return Ot(W,[[x,0,0,lt,yt,0]],(mt,gt)=>[(Ft?-mt:mt)*D,-gt*D],1,0,[],Bt),W},n0=x=>{let R=[...Qi,...Bs,...Jh].find(lt=>lt[0]===x);if(!R)return null;let W=R[6]?R[6]>0:Qi.includes(R),[Q,Z]=(W?k:X)(R[1],R[2]);return{x:Q,y:Z,w:R[3]*D,h:R[4]*D,turn:(W?-1:1)*R[5]*Math.PI/180,side:W?1:-1}},Xf=Jh.filter(x=>!/^(SH|K)/.test(x[0]));return{tray:Jn,poseSpeaker:e0,component:Wf,place:n0,hit:(x,R,W,Q=0)=>{let Z=null,lt=1e9,yt=null,_t=Q;for(let[Ft]of[...W>0?Qi:Bs,...Xf.filter(Bt=>Bt[6]===W)]){let Bt=n0(Ft),mt=Math.cos(-Bt.turn),gt=Math.sin(-Bt.turn),jt=x-Bt.x,$t=R-Bt.y,Ie=Math.abs(jt*mt-$t*gt),te=Math.abs(jt*gt+$t*mt);Ie<Bt.w/2+.012&&te<Bt.h/2+.012&&Bt.w*Bt.h<lt&&(Z=Ft,lt=Bt.w*Bt.h);let De=Math.hypot(Math.max(0,Ie-Bt.w/2),Math.max(0,te-Bt.h/2));De<_t&&(yt=Ft,_t=De)}return Z??yt},hitAntenna:(x,R,W,Q=0)=>{let Z=null,lt=Q+.012;for(let[yt,_t,Ft,Bt,mt]of W>0?Ir:rc){let[gt,jt]=(W>0?Vs:Fi)(_t,Ft),$t=Math.hypot(Math.max(0,Math.abs(x-gt)-Bt*D/2),Math.max(0,Math.abs(R-jt)-mt*D/2));$t<lt&&(Z=yt,lt=$t)}return Z},volumeFlat:Jo,points:{soc:[i,...zr(X,325.66,482.51,-.134)],battery:[i,-1.2,-4.7,.26],motor:[i,...zr(dn,557,558,.32)],sim:[Jn,0,-.9,.1],antenna:[e,...zr(dn,132,617,.15)],usb:[i,...zr(dn,497,700,.32)],speaker:[At,...zr(Nn,280,400,-.1)]}}}function zf(i,{canvasTexture:t,standard:e,physical:n,add:s}){let r=[306,14,578,588],o=(u,d)=>[(u-442)/37.6,(301-d)/36.3],a=t(1088,2296,u=>{u.scale(4,4),u.translate(-306,-14),u.fillStyle="#17181b",u.fillRect(306,14,272,574),u.fillStyle="#6a6a68",u.beginPath(),u.moveTo(328,38),u.lineTo(552,38),u.lineTo(552,446),u.lineTo(500,450),u.lineTo(468,470),u.lineTo(392,462),u.lineTo(384,440),u.lineTo(328,440),u.closePath(),u.fill();let d=9,m=()=>(d=d*16807%2147483647)/2147483647;for(let v=0;v<5200;v++){let p=84+m()*44|0;u.fillStyle=`rgba(${p},${p},${p-2},.35)`,u.fillRect(328+m()*224,38+m()*402,1.4,1.4)}u.strokeStyle="#77777533",u.lineWidth=1,u.beginPath(),u.moveTo(432,90),u.lineTo(429,352),u.quadraticCurveTo(448,420,468,384),u.stroke(),u.fillStyle="#c98a2e",u.beginPath(),[[322,458],[332,446],[384,444],[392,466],[470,474],[498,450],[552,446],[556,500],[562,530],[574,530],[574,560],[548,562],[540,572],[322,570]].forEach(([v,p],g)=>g?u.lineTo(v,p):u.moveTo(v,p)),u.fill(),u.strokeStyle="#a96d1c",u.lineWidth=.8;for(let v=0;v<34;v++)u.beginPath(),u.moveTo(326+v*6.6,470),u.lineTo(330+v*6.4,566),u.stroke();for(let v=0;v<60;v++)u.fillStyle=["#2a2118","#d9c9a4","#6b4a1c"][v%3],u.fillRect((v%2?336:528)+m()*30,466+m()*90,2+m()*3,1.5+m()*2);u.fillStyle="#f2d9ae",u.font="600 6px system-ui",u.fillText("HW 2012.1.01",482,494),u.fillText("REV1",512,486)}),l=(u,d,m)=>Array.from({length:8},(v,p)=>[u+Math.cos(m+p/7*Math.PI/2)*34,d+Math.sin(m+p/7*Math.PI/2)*34]),c=Dt([...l(544,48,-Math.PI/2),...l(544,554,0),...l(340,554,Math.PI/2),...l(340,48,Math.PI)],o,.012,0);pn(c,o,r);let h=new Be;h.rotation.y=Math.PI,h.position.z=.2,i.add(h),s(h,c,e({map:a,roughness:.62,metalness:.2,studio:.5}));let f=e({color:12894390,roughness:.5,metalness:.95,studio:.5});s(h,Dt([[334,502],[410,500],[412,489],[434,489],[434,502],[524,502],[524,556],[506,584],[334,584]],o,.03,.006),f,0,0,.012);for(let[u,d]of[[478,538],[380,566]])s(h,Dt([[u-5,d-5],[u+5,d-5],[u+5,d+5],[u-5,d+5]],o,.006,.001),e({color:3881527,roughness:.6}),0,0,.042);s(h,Dt([[507,453],[540,453],[540,478],[507,478]],o,.04,.008),e({color:10116395,roughness:.4,metalness:.4}),0,0,.012),s(h,Dt([[536,514],[560,514],[560,540],[536,540]],o,.04,.008),e({color:1710878,roughness:.5}),0,0,.012)}function kf(i,{canvasTexture:t,standard:e,physical:n,add:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,a=(w,H)=>[(w-143)/34.3,8.185-(H-11)/35.4],l=(w,H)=>[(w-151)/34.8,8.185-(H-10)/35.3],c=(w,H)=>{w.beginPath(),H.forEach(([V,J],Y)=>Y?w.lineTo(V,J):w.moveTo(V,J)),w.closePath()},h=(w,H,V="#a89f93")=>{w.save(),c(w,H),w.clip();let J=H.map(Ot=>Ot[0]),Y=H.map(Ot=>Ot[1]),St=Math.min(...J),tt=Math.min(...Y),ot=Math.max(...J)-St,wt=Math.max(...Y)-tt;w.fillStyle=V,w.fillRect(St,tt,ot,wt);for(let Ot=0;Ot<ot*wt*1.6;Ot++)w.fillStyle=Ot%2?"#d8d0c455":"#5e574e55",w.fillRect(St+o()*ot,tt+o()*wt,.7,.7);w.restore()},f=(w,H,V)=>Array.from({length:28},(Y,St)=>[w+Math.cos(St/28*Math.PI*2)*V,H+Math.sin(St/28*Math.PI*2)*V]),u=(w,H,V,J,Y=4)=>[[w+Y,H],[V-Y,H],[V,H+Y],[V,J-Y],[V-Y,J],[w+Y,J],[w,J-Y],[w,H+Y]],d=new Be;d.rotation.y=Math.PI,i.add(d);let m=(w,H=.32)=>w.flatMap(([V,J],Y)=>{let St=w.at(Y-1),tt=w[(Y+1)%w.length],ot=Math.hypot(St[0]-V,St[1]-J),wt=Math.hypot(tt[0]-V,tt[1]-J),Ot=Math.min(ot*H,wt*H,5),Et=[V+(St[0]-V)/ot*Ot,J+(St[1]-J)/ot*Ot],qt=[V+(tt[0]-V)/wt*Ot,J+(tt[1]-J)/wt*Ot];return[0,.33,.67,1].map(Ce=>[0,1].map(Qt=>(1-Ce)**2*Et[Qt]+2*Ce*(1-Ce)*[V,J][Qt]+Ce*Ce*qt[Qt]))}),v=(w,H)=>[(w-276)/62.5,8.185-(H-58)/62.5],p=(w,H,V,J,Y,St=12)=>Array.from({length:St+1},(tt,ot)=>{let wt=J+(Y-J)*ot/St;return[w+Math.cos(wt)*V,H+Math.sin(wt)*V]}),g=[[118,191],[160,191],[183,350],...p(163,367,20,-.11,Math.PI-.13)],S=t(262*5,579*5,w=>{w.scale(5,5),w.translate(-12,-11),w.fillStyle="#b3b5b9",w.fillRect(12,11,262,579);for(let J=0;J<9e3;J++)w.fillStyle=J%2?"#ffffff14":"#00000012",w.fillRect(12+o()*262,11+o()*579,1.6,.7);w.fillStyle="#1b1c1f",w.fillRect(12,11,262,20),w.fillRect(12,11,15,579),w.fillRect(260,11,14,579),w.fillRect(12,574,262,16);for(let J=0;J<46;J++)w.fillStyle=J%3?"#3a3c40":"#c79a45",w.fillRect(J%2?19:262,30+o()*530,5,4+o()*9);let H=(J,Y=2.4)=>{w.lineJoin="round",w.lineWidth=Y+1.6,w.strokeStyle="#6f727899",w.save(),w.translate(.9,1.2),c(w,J),w.stroke(),w.restore(),w.lineWidth=Y,w.strokeStyle="#dfe1e4",c(w,J),w.stroke()};H(g,2),w.fillStyle="#c3c5cb",c(w,[[76,190],[112,190],[114,380],[164,432],[206,476],[166,496],[76,404]]),w.fill(),H([[76,190],[112,190],[114,380],[206,476],[166,496],[76,404]],1.2),w.fillStyle="#cfd1d6",c(w,[[150,115],[176,115],[196,146],[196,181],[110,181],[110,115]]),w.fill(),H(u(40,98,82,124),1.4),H(u(40,126,84,167),1.4),H(u(232,67,246,92),1),H(u(224,98,246,118),1),h(w,u(47,102,74,121,2),"#c3beb0"),h(w,[[90,112],[97,112],[97,181],[90,181]]),h(w,[[110,107],[204,106],[205,163],[246,163],[240,179],[197,179],[197,146],[177,115],[110,114]]),h(w,u(81,220,110,246,1),"#c9c4b2"),h(w,u(145,504,171,526,2),"#8c867d"),h(w,u(191,503,220,530,1),"#b3ab9d"),h(w,u(242,512,252,550,1),"#aaa294"),h(w,u(42,565,92,574,1),"#8a8171"),w.fillStyle="#985838",c(w,m([[107,99],[145,94],[160,181],[117,181]])),w.fill();let V=w.createLinearGradient(108,106,160,180);V.addColorStop(0,"#e4ae90"),V.addColorStop(.55,"#bd7959"),V.addColorStop(1,"#da9977"),w.fillStyle=V,c(w,m([[108,100],[144,95],[159,180],[118,180]])),w.fill(),h(w,[[109,102],[201,102],[201,117],[185,117],[177,110],[109,110]],"#a89f93");for(let J of[[94,494,237,501],[160,507,208,545],[199,541,234,572],[56,514,92,553]])H(u(...J),1);w.fillStyle="#15171b",c(w,u(91,509,112,530,8)),w.fill(),h(w,u(94,510,109,528,6),"#827566");for(let[J,Y]of[[24,341],[24,361],[24,382],[24,404],[26,443],[26,474]])w.fillStyle="#08090b",w.beginPath(),w.roundRect(J,Y,6,13,2),w.fill();w.fillStyle="#f0f1f2",c(w,u(211,126,246,159,2)),w.fill(),w.fillStyle="#16181b";for(let J=0;J<21;J++)for(let Y=0;Y<21;Y++){let St=(ot,wt)=>ot>=0&&ot<7&&wt>=0&&wt<7&&(ot%6===0||wt%6===0||ot>1&&ot<5&&wt>1&&wt<5),tt=J<8&&Y<8||J>12&&Y<8||J<8&&Y>12;(St(J,Y)||St(20-J,Y)||St(J,20-Y)||!tt&&o()>.5)&&w.fillRect(217+J*1.1,131+Y*1.1,1.12,1.12)}w.fillStyle="#e9ebee",w.font="600 7px system-ui",w.globalAlpha=.55,w.fillText("K11A  MW2 M4",101,88),w.globalAlpha=1;for(let[J,Y]of[[34,45],[213,34],[253,48],[165,70],[207,65],[92,103],[128,179],[244,181],[134,508],[28,511],[256,508],[102,565],[250,565],[253,105]])w.fillStyle="#d5d7da",w.beginPath(),w.arc(J,Y,5,0,7),w.fill(),w.strokeStyle="#7d8085",w.lineWidth=.8,w.stroke(),w.fillStyle="#0c0d0f",w.beginPath(),w.arc(J,Y,2.3,0,7),w.fill();w.fillStyle="#121316",c(w,u(163,24,198,60)),w.fill(),c(w,u(187,532,233,571)),w.fill(),c(w,u(126,562,178,582)),w.fill();for(let[J,Y]of[[101,42],[101,55],[34,154],[34,166],[236,36],[254,92],[254,113],[254,160],[24,545]])w.fillStyle="#c4902f",w.fillRect(J,Y,8,7)}),E=Dt(u(14,13,272,588,26),a,.07,.01,[f(142,43,6.4),f(221,89,8.6),u(51,454,93,485,4),u(197,443,245,468,3),u(207,486,254,497,3),u(41,510,60,550,4),u(221,506,233,532,3)]);s(d,pn(E,a,[12,11,274,590]),e({map:S,roughness:.5,metalness:.62,studio:.4}),0,0,-.19);let M=n({color:789776,roughness:.34,metalness:.4,clearcoat:.8,clearcoatRoughness:.1,studio:.16}),A=e({color:12172224,roughness:.45,metalness:.85,studio:.5}),b=e({color:1381914,roughness:.55,metalness:.1}),_=e({color:13208162,roughness:.42,metalness:1,studio:.5});for(let w of[g,[[142,419],[165,441],[142,463],[119,441]]])s(d,Dt(w,a,.008,.001),M,0,0,-.118);let T=(w,H,V,J,Y=.16,St=A)=>s(d,Dt([[w,H],[V,H],[V,J],[w,J]],a,Y,.015),St,0,0,-.13);T(27,184,256,188),T(27,496,258,500),T(26,188,29.5,496),T(254,188,257.5,496),T(120,24,124,58,.1),T(158,24,161,62,.1),T(124,57,206,60,.1),T(50,48,98,52.5,.14,b),T(50,91,98,95.5,.14,b),T(50,48,54.5,95,.14,b),T(94,48,98.5,95,.14,b),s(d,Dt(u(56,55,93,89,2),a,.03,.006),_,0,0,-.12);let F=[80,810,522,1024],L=t(1326,642,w=>{w.scale(3,3),w.translate(-80,-810),w.fillStyle="#ab4907",w.fillRect(80,810,442,214),w.fillStyle="#d3760e",w.fillRect(90,838,63,167),w.fillRect(482,943,31,74),w.lineWidth=1;let H=(V,J)=>{w.strokeStyle=J,w.beginPath(),V.forEach(([Y,St],tt)=>tt?w.lineTo(Y,St):w.moveTo(Y,St)),w.stroke()};for(let V=0;V<24;V++){let J=386+V*2.55;H([[J,829],[J,845],[J+(V-12)*.32,852],[J+(V-12)*.32,869]],"#76330a"),w.fillStyle="#ffce77",w.fillRect(J,827,1.23,19)}w.fillStyle="#261c19";for(let V of[[375,826,8,32],[380,822,72,6],[450,826,8,32],[389,896,19,9],[480,944,12,76]])w.fillRect(...V);for(let V=0;V<10;V++)H([[388,907+V*1.3],[417,907+V*1.3],[428,916+V*1.3],[460,916+V*1.3]],"#612f15"),H([[493,959+V*5],[504,953+V*5],[514,953+V*5]],"#f4af48");for(let[V,J]of[[103,841],[87,940]]){for(let Y=0;Y<7;Y++)H([[V+Y*4,J],[V+Y*4,J+14],[V+10+Y*4,J+24],[V+10+Y*4,J+57]],"#f4af48");for(let[Y,St,tt,ot,wt,Ot]of[[6,8,10,4,2,2],[3,21,5,3,4,3],[11,36,10,8,2,2],[27,26,5,3,5,3]])for(let Et=0;Et<wt;Et++)for(let qt=0;qt<Ot;qt++){let Ce=V+Y+Et*(tt+3),Qt=J+St+qt*(ot+2);w.fillStyle="#b6aa86",w.fillRect(Ce,Qt,tt,ot),w.fillStyle="#282429",w.fillRect(Ce+1,Qt,tt-2,ot)}}w.fillStyle="#17161b",w.fillRect(498,951,15,62);for(let V=0;V<20;V++)for(let J of[499,509])w.fillStyle="#e6c38a",w.fillRect(J,958+V*2.56,3.4,1.25);w.fillStyle="#f4ebde",w.font="bold 5px monospace",w.fillText("18",431,864),w.fillText("40",481,970),w.fillText("39",481,1e3),w.fillStyle="#2a201a";for(let V of[398,432])w.beginPath(),w.arc(V,856,2.5,0,7),w.fill()}),I=e({map:L,roughness:.43,metalness:.32,studio:.35}),z=(w,H=-.106)=>s(d,pn(Dt(w,v,.024,.004),v,F),I,0,0,H);z([[101,845],[107,839],[143,839],[151,846],[151,856],[179,856],[186,863],[186,899],[181,904],[102,904]]),z(u(369,819,466,868,6)),z(u(388,896,481,921)),z([[87,936],[117,936],[128,945],[128,966],[114,980],[114,1009],[104,1016],[87,1016]]),z([[416,930],[438,930],[449,954],[491,954],[491,1010],[457,1010],[457,982],[416,982]]);let D=(w,H)=>[oc[0]+(505.5-w)/62.5,oc[1]+(982.5-H)/62.5],X=Dt([[484,952],[493,952],[493,948],[515,948],[515,1017],[493,1017],[493,1012],[484,1012]],D,.024,.004);s(d,pn(X,D,F),I,0,0,.068),s(d,Dt(me(488,961,491,1010),v,.194,.006),b,0,0,-.104);for(let w of[497,512])s(d,Dt(me(w,952,w+2,1013),D,.014,.002),A,0,0,.092);ks(d,[I,A,b,M]);let K=t(780,260,w=>{w.scale(5,5),w.translate(-82,-500),w.fillStyle="#e8b400",w.fillRect(82,500,156,52),w.fillStyle="#f7efcf";for(let[H,V]of[[90,1],[100,2],[112,1],[126,1],[141,4],[161,4],[178,1],[192,1],[205,4],[216,4],[227,4]])for(let J=0;J<V;J++)w.beginPath(),w.arc(H,512+J*8,2,0,7),w.fill()}),q=(w,H,V=.207)=>s(i,Dt(w,l,.008,.001),H,0,0,V);q([...p(54,52,29,Math.PI,Math.PI*1.5),...p(248,52,29,-Math.PI/2,0),[277,188],[256,188],[256,39],[196,39],[190,58],[50,58],[50,252],[25,252]],_),q([[196,41],[251,41],[251,399],[52,399],[52,98],[80,96],[82,62],[190,62]],M,.209),s(i,pn(Dt([[82,505],[110,505],[112,513],[126,513],[126,505],[174,505],[174,528],[196,528],[196,505],[236,505],[236,540],[126,540],[126,530],[90,530]],l,.008,.001),l,[82,500,238,552]),e({map:K,roughness:.45,metalness:.3}),0,0,.209),q([[60,545],[90,545],[90,558],[216,558],[216,545],[242,545],[262,570],[262,580],[50,580]],M,.209),s(i,new Rs(.33,.07,10,40),A,...l(151,33),.21)}var Qh=i=>{let t=i(128,128,e=>{e.clearRect(0,0,128,128),e.fillStyle="rgba(190,205,225,.07)",e.fillRect(0,0,128,128),e.fillStyle="rgba(225,235,250,.2)",e.beginPath(),e.moveTo(22,128),e.lineTo(74,0),e.lineTo(96,0),e.lineTo(44,128),e.fill()});return new jn({map:t,transparent:!0,blending:Zi,premultipliedAlpha:!0,toneMapped:!1})};function Gf(i,{canvasTexture:t,standard:e,add:n,grain:s}){let r=Qh(t),o=new Be;o.rotation.y=Math.PI,o.position.z=-.011,o.visible=!1,i.add(o);let a=(I,z)=>[(I-309)/75,(625-z)/75],l=(I,z,D,k,X,K=8)=>Array.from({length:K+1},(q,w)=>{let H=Math.PI*(k+(X-k)*w/K);return[I+D*Math.cos(H),z+D*Math.sin(H)]}),c=(I,z,D,k,X)=>[...l(I+X,z+X,X,1,1.5),...l(D-X,z+X,X,1.5,2),...l(D-X,k-X,X,0,.5),...l(I+X,k-X,X,.5,1)],h=(I,z,D=11.5)=>l(I,z,D,0,1.9,19),f=(I,z,D,k,X=[],K=.002)=>n(o,Dt(I,a,k,K,X),z,0,0,D),u=e({color:1383200,roughness:.75,studio:.2}),d=e({color:1053720,roughness:.56,studio:.32}),m=e({color:11585229,roughness:.52,metalness:.24}),v=t(620,1250,I=>{I.fillStyle="#293335",I.fillRect(0,0,620,1250),I.strokeStyle="#11171b",I.lineWidth=9,I.beginPath(),I.roundRect(48,35,522,1180,39),I.stroke(),I.save(),I.translate(455,550),I.rotate(Math.PI/2),I.font="500 24px monospace",I.fillStyle="#a9bdc4",I.fillText("BN11AM11WH",0,0);let z=23;for(let D=0;D<16;D++)for(let k=0;k<16;k++)z=z*16807%2147483647,z%2&&I.fillRect(215+D*3,-13+k*3,2,2);I.restore(),I.fillStyle="#202629";for(let[D,k,X,K]of[[60,56,66,111],[62,1128,79,77],[526,1102,35,56]])I.beginPath(),I.roundRect(D,k,X,K,6),I.fill()}),p=c(42,30,575,1220,55);n(o,pn(Dt(p,a,.009,0),a,[0,0,620,1250]),e({map:v,roughness:.78,studio:.2})),f(c(39,27,578,1223,58),u,.005,.022,[c(52,41,565,1209,41)],0);let g=[105,181,273,364].map(I=>h(217,I));for(let I of[455,546,637,728,819,910])for(let z of[194,339])g.push(h(z,I));let S=e({color:3161410,roughness:.93,map:s,studio:.15});f([[141,48],[305,48],[305,395],[385,395],[385,922],[137,922],[137,425],[107,425],[107,178],[141,178]],S,.01,.038,g,0),f(me(137,922,481,1071),e({color:5594443,roughness:.81,bumpMap:s,bumpScale:.4}),.01,.033,[194,340,432].map(I=>h(I,1003)),.003),f(c(312,36,554,390,75),m,.01,.02,[],0),f(c(319,41,551,385,70),u,.03,.035,[],0),f(c(412,72,519,352,45),d,.065,.014,[],0);for(let[I,z,D]of[["main",42,!1],["macro",30,!0],["wide",30,!1]]){let[k,X]=Ni[I],K=309-k*75,q=625-X*75,w=V=>D?h(K,q,V):c(K-V,q-V,K+V,q+V,9),H=z*(D?.7:I==="main"?.55:.53);f(w(z),S,.08,.018,[h(K,q,H)],0),n(o,pn(Dt(l(K,q,H+1,0,2,40),a,.004,0),a,[K-H,q-H,K+H,q+H]),r,0,0,.086),f(w(z+5),d,.078,.086,[w(z)],.003);for(let V of[-1,1])for(let J of[-.57,.57]){let Y=z+4,St=J*z;f(me(K+St-4,q+V*Y-3,K+St+4,q+V*Y+3),u,.16,.045),D||f(me(K+V*Y-3,q+St-4,K+V*Y+3,q+St+4),u,.16,.045)}}let[E,M]=Ni.mic,A=309-E*75,b=625-M*75;f(me(A-12,b-12,A+12,b+12),S,.08,.038,[h(A,b,6)],0);let[_,T]=Ni.flash,F=309-_*75,L=625-T*75;return f(c(F-20,L-31,F+20,L+55,6),d,.065,.04,[c(F-12,L-24,F+12,L+46,10)],0),n(o,pn(Dt(c(F-10,L-21,F+10,L+21,9),a,.004,0),a,[F-10,L-21,F+10,L+21]),r,0,0,.086),f(h(F,L+33,8),u,.067,.018,[],0),ks(o,[d,u,m,S]),o}function Vf(i,t,{canvasTexture:e,standard:n,physical:s,add:r,slab:o}){let a=new Be,l=n({color:3487547,roughness:.4,metalness:.9,studio:.8}),c=n({color:1052947,roughness:.7}),h=n({color:12106432,roughness:.36,metalness:1,studio:.6});i.add(a);let f=(d,m,v)=>{let p=r(a,o(.21,m,.1,.13,.045,6),v,t/2+.05,d,.05);p.rotation.y=Math.PI/2};f(3.4,2.1,l);for(let d of[-1,1])r(a,o(.16,.2,.03,.16,.02,2),c,t/2-.13,3.4+d*.75,.12),r(a,o(.1,.3,.03,.1,.02,2),c,t/2-.09,3.4+d*.67,.1);let u=new Set(a.children);f(.94,1.43,s({color:2369323,roughness:.55,metalness:.3,clearcoat:.5,clearcoatRoughness:.3,studio:.7})),r(a,o(.09,1.36,.02,.19,.01,2),h,t/2-.11,.94,.145),r(a,o(.05,.3,.01,.2,.006,1),c,t/2-.165,.94,.15);for(let d of a.children)u.has(d)||(d.userData.part="powerKey");return a}var Hf=i=>async t=>{for(let e=0;;e++)try{return await i.loadAsync(t)}catch(n){if(e===2)throw n;await new Promise(s=>setTimeout(s,500*(e+1)))}},Pn=7.64,On=16.37;var ac=Fs.clamp,xi=Fs.lerp,Dr=Fs.smoothstep,jh=7,ts=()=>((jh=jh*16807%2147483647)-1)/2147483646,kn=(i,t,e,n=new fi)=>{let s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n},gm=(i,t,e)=>{let n=new fi,s=-i/2,r=-t/2,o=.05;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,5.75),n.bezierCurveTo(s,5.3,s+o,5.25,s+o,4.8),n.lineTo(s+o,.2),n.bezierCurveTo(s+o,-.25,s,-.3,s,-.75),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n},ji=(i,t,e,n,s,r=5,o,a)=>{let l=(a?gm:kn)(i-s*2,t-s*2,Math.max(e-s,.01));o&&l.holes.push(kn(o[0],o[1],o[2]));let c=Math.min(s,n/2-.001),h=new us(l,{depth:n-c*2,bevelEnabled:s>0,bevelSize:s,bevelThickness:c,bevelSegments:r,curveSegments:i<3?i<1?5:14:r>5?40:20});if(h.translate(0,0,c-n),r<4)return h;let f=Mf(h,.75),u=f.attributes.position,d=f.attributes.normal;for(let m=0;m<u.count;m+=3){let v=u.getZ(m);if(Math.abs(u.getZ(m+1)-v)<1e-5&&Math.abs(u.getZ(m+2)-v)<1e-5)for(let p=0;p<3;p++)d.setXYZ(m+p,0,0,v>-n/2?1:-1)}return f},ei=(i,t,e)=>{let n=document.createElement("canvas"),s=innerWidth<860&&Math.max(i,t)>700?.5:1;n.width=Math.round(i*s),n.height=Math.round(t*s);let r=n.getContext("2d");r.scale(s,s),e(r,i,t);let o=new ho(n);return o.colorSpace=Sn,o.anisotropy=8,o},je=(i,t,e,n=0,s=0,r=0)=>{let o=new gn(t,e);return o.position.set(n,s,r),i.add(o),o};function _m(i){let t=new pr;t.background=new pe(131846);let e=(r,o,a,l,c,h,f,u=.5)=>{je(t,new yn(r,o),new Dn({side:Cn,transparent:!0,blending:Ls,depthWrite:!1,uniforms:{c:{value:new pe(a).multiplyScalar(l)},s:{value:u}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 c; uniform float s; void main(){ vec2 d = smoothstep(vec2(0.), vec2(s), min(v, 1. - v)); gl_FragColor = vec4(c * d.x * d.y, 1.); }"}),c,h,f).lookAt(0,0,0)};e(7,34,15988479,12.24,-20,3,1),e(4,34,16777215,23.4,20,4,-3),e(30,9,16777215,9.36,0,22,2),e(9,26,16767446,11.52,13,-4,-18),e(8,26,13228287,10.8,-14,5,-18),e(12,44,15331071,3.2,-15,6,19,1),e(16,12,16771556,1.5,12,-12,20,1),e(9,9,16777215,3.4,8,15,18,1);let n=new Rr(i),s=n.fromScene(t,.025).texture;return n.dispose(),s}var xm=`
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
  return c; }`,vm=i=>{let t={value:+(i.userData.studio??1)};return i.onBeforeCompile=e=>{e.uniforms.STUDIO=t,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float STUDIO;
`+xm).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float sf = pow(1. - saturate(dot(geometryNormal, geometryViewDir)), 5.);
        reflectedLight.directSpecular += studio(reflect(-geometryViewDir, geometryNormal), geometryPosition, material.roughness) * mix(material.specularColorBlended, vec3(1.), sf * (1. - material.roughness)) * STUDIO;
        #ifdef USE_CLEARCOAT
          float cf = pow(1. - saturate(dot(geometryClearcoatNormal, geometryViewDir)), 5.);
          clearcoatSpecularDirect += studio(reflect(-geometryViewDir, geometryClearcoatNormal), geometryPosition, material.clearcoatRoughness) * mix(.045, 1., cf) * STUDIO;
        #endif
      }`)},i.customProgramCacheKey=()=>"lit",i},ym=()=>new Dn({uniforms:{from:{value:null},to:{value:null},mixing:{value:0},power:{value:1}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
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
      float hole = length((v - vec2(.5, .9775)) * vec2(${(Pn-.58).toFixed(3)}, ${(On-.66).toFixed(3)}));
      c *= smoothstep(.135, .15, hole);
      gl_FragColor = vec4(c * power, 1.);
      #include <colorspace_fragment>
    }`});function Mm(i,t){let e=new Be,n={},s=(N,{studio:st,...nt})=>{let ft=new N({envMap:i,...nt});return st&&(ft.userData.studio=st),vm(ft)},r=N=>s(Co,N),o=N=>s(Ji,N),a=(N,st,nt)=>{let ft=ei(N,N,st);return ft.colorSpace="",ft.wrapS=ft.wrapT=ls,ft.repeat.set(nt,nt),ft},l=a(256,N=>{let st=N.createImageData(256,256);for(let nt=0;nt<65536;nt++){let ft=118+ts()*26;st.data.set([ft,ft,ft,255],nt*4)}N.putImageData(st,0,0)},2.2),c=a(512,N=>{N.fillStyle="#8c8c8c",N.fillRect(0,0,512,512);for(let st=0;st<2600;st++){let nt=110+ts()*70|0;N.fillStyle=`rgba(${nt},${nt},${nt},.35)`,N.fillRect(ts()*512,ts()*512,30+ts()*190,.8)}},.6),h=r({color:658449,roughness:.2,metalness:.35,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.8,studio:.6}),f=r({color:460810,roughness:1,specularIntensity:0,metalness:0,clearcoat:1,clearcoatRoughness:.008,envMapIntensity:.9,studio:1}),u=o({color:3816254,roughness:.34,metalness:1,envMapIntensity:.9,studio:.8}),d=o({color:2303533,roughness:.36,metalness:1,envMapIntensity:1.3}),m=o({color:14212582,roughness:.12,metalness:1,envMapIntensity:1.3}),v=o({color:724242,roughness:.75,metalness:.1}),p=N=>{let st=n[N]=new Be;return e.add(st),st},g=p("front");je(g,ji(Pn-.06,On-.06,1,.12,.05,4),h,0,0,.39);let S=Pn-.58,E=On-.66,M=new ti(kn(S,E,.74),20),A=M.attributes.position,b=M.attributes.uv;for(let N=0;N<A.count;N++)b.setXY(N,A.getX(N)/S+.5,A.getY(N)/E+.5);let _=ym();je(g,M,_,0,-.02,.393),je(g,new ti(kn(Pn-.2,On-.2,.92),20),r({color:0,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.02,studio:.16,blending:Ls,transparent:!0,depthWrite:!1,envMapIntensity:.07}),0,0,.396),je(g,new ui(.085,24),r({color:66e4,roughness:.05,clearcoat:1,iridescence:1}),0,E*.4775-.02,.3965),je(g,ji(2.5,.05,.025,.01,0),d,0,On/2-.13,.397),zf(g,{canvasTexture:ei,standard:o,physical:r,add:je});let T=p("frame");je(T,ji(Pn,On,1.05,.44,.13,7,[Pn-.52,On-.52,.82]),u,0,0,.27),kf(T,{canvasTexture:ei,standard:o,physical:r,add:je}),n.keys=Vf(T,Pn,{canvasTexture:ei,standard:o,physical:r,add:je,slab:ji});let F=(N,st)=>{let nt=je(T,ji(st,.15,.075,.04,0),v,N,-On/2-.002,.05);nt.rotation.x=Math.PI/2};F(0,.92);for(let N=0;N<6;N++)F(1.25+N*.27,.15);for(let N of[On/2-2.1,-On/2+2.1])for(let st of[-1,1])je(T,new $e(.02,.1,.4),v,st*(Pn/2-.003),N,.05);let L=p("inside"),I=p("cover"),z=n.seat=new Be;L.rotation.y=I.rotation.y=z.rotation.y=Math.PI,z.position.z=.1,T.add(z);let{points:D,tray:k,poseSpeaker:X,component:K,place:q,hit:w,hitAntenna:H,volumeFlat:V}=Bf(L,I,z,{canvasTexture:ei,physical:r,standard:o,add:je,slab:ji,grain:l,brushed:c,art:t});L.scale.z=I.scale.z=z.scale.z=.5;let J=p("back");J.rotation.y=Math.PI,je(J,ji(Pn-.05,On-.05,1.02,.4,.3,18,null,!0),f,0,0,.39),je(J,new yn(Pn,On),o({map:t.back,transparent:!0,depthWrite:!1,roughness:.3,metalness:.35,color:16777215,emissive:2764083,emissiveMap:t.back,polygonOffset:!0,polygonOffsetFactor:-2}),0,0,.3925),n.liner=Gf(J,{canvasTexture:ei,standard:o,add:je,grain:l});let Y=new Be;Y.position.set(-1.715,5.454,.385),J.add(Y),n.cam=_i("cameraBlock",Y);let St=(N,st)=>[(N-274.5)/120.4,(345-st)/120.4],tt=N=>[Ni[N][0]-Y.position.x,Ni[N][1]-Y.position.y],ot=(N,st)=>ei(64,512,(nt,ft,ut)=>{let Xt=nt.createLinearGradient(0,0,ft*.6,ut);Xt.addColorStop(0,N),Xt.addColorStop(.42,st),Xt.addColorStop(1,st),nt.fillStyle=Xt,nt.fillRect(0,0,ft,ut)}),wt=(N,st,nt)=>{let ft=N.attributes.position;for(let ut=0;ut<ft.count;ut++)N.attributes.uv.setXY(ut,ft.getX(ut)/st+.5,ft.getY(ut)/nt+.5);return N},Ot=(N,st)=>r({map:N,roughness:1,specularIntensity:0,clearcoat:1,clearcoatRoughness:.008,envMapIntensity:.7,studio:st}),Et=(N,st,nt,ft,ut)=>{let Xt=kn(N,st,nt);return Xt.holes.push(kn(N-ft*2,st-ft*2,nt-ft)),new gn(new ti(Xt,48),o({color:ut,roughness:.3,metalness:1,studio:.7}))},qt=(N,st,nt,ft,ut,Xt,Ht,le,Zt,fe,O)=>{je(Y,wt(ji(N,st,nt,ft,ut,8),N,st),Ot(Xt,fe),Ht,le,Zt);let ke=Et(N-ut*.7,st-ut*.7,nt-ut*.35,.026,O);ke.position.set(Ht,le,Zt+.0012),Y.add(ke)};qt(2.77,4.28,.93,.1,.035,ot("#33353a","#0a0b0d"),0,0,.075,.3,7040628),qt(1.71,4.04,.855,.1,.04,ot("#2c2e32","#070809"),...St(231,343.5),.15,.14,7040628);let Ce=ei(128,1024,(N,st,nt)=>{N.translate(st/2,nt/2),N.rotate(-Math.PI/2),N.textBaseline="middle",N.fillStyle="#eceef1",N.save(),N.translate(-500,0),N.scale(1.22,1),N.font='700 66px "Segoe UI", Roboto, system-ui, sans-serif',N.fillText("48MP",0,0),N.restore(),N.font='400 66px "Segoe UI", Roboto, system-ui, sans-serif',N.fillText("AI TRIPLE CAMERA",-215,0,700)});je(Y,new yn(.262,2.1),new jn({map:Ce,transparent:!0}),...St(388,409),.077),je(Y,new ti(kn(.3,.88,.15),24),new jn({color:131587}),tt("flash")[0],tt("flash")[1]-.13,.0765),n.flash=je(Y,wt(new ti(kn(.2,.53,.1),24),.2,.53),new jn({map:ei(96,256,(N,st,nt)=>{N.fillStyle="#e4dccb",N.fillRect(0,0,st,nt);let ft=N.createRadialGradient(st/2,nt*.52,2,st/2,nt*.52,nt*.36);ft.addColorStop(0,"#ffc266"),ft.addColorStop(.45,"#f0c98b"),ft.addColorStop(1,"#e8e1d200"),N.fillStyle=ft,N.fillRect(0,0,st,nt),N.strokeStyle="#a8987a66",N.lineWidth=2;for(let ut=1;ut<14;ut++)N.beginPath(),N.arc(st/2,nt*.52,ut*9,0,7),N.stroke()})}),...tt("flash"),.0772);let Qt=(N,st,nt,ft=!1)=>{let ut=new Be;ut.position.set(...tt(N),.151),Y.add(ut);let Xt=ei(N==="macro"?192:448,N==="macro"?192:448,(Ht,le)=>{let Zt=le/2,fe=(O,ke,Mt)=>{let ce=Ht.createLinearGradient(Zt-O*Zt*.6,Zt-O*Zt*.8,Zt+O*Zt*.6,Zt+O*Zt*.8);ce.addColorStop(0,ke),ce.addColorStop(.52,Mt),ce.addColorStop(1,ke),Ht.beginPath(),Ht.arc(Zt,Zt,O*Zt,0,Math.PI*2),Ht.fillStyle=ce,Ht.fill()};fe(1,"#4b4c50","#16171a"),fe(.95,"#0c0c0e","#030405"),fe(nt*1.9,"#404145","#16171a"),fe(nt*1.64,"#101113","#020203"),fe(nt*1.38,"#232529","#08090a"),fe(nt*1.17,"#030406","#090a0b"),$h(Ht,Zt,Zt,nt*Zt)});return je(ut,new ui(st,80),Ot(Xt,.045),0,0,.002),ft&&je(ut,new So(st-.036,st,96),o({color:15922165,roughness:.28,metalness:.9,envMapIntensity:1.4,emissive:10132898,emissiveIntensity:.52}),0,0,.004),ut};n.main=Qt("main",.71,.29,!0),n.macro=Qt("macro",.27,.48),n.wide=Qt("wide",.699,.26);let ue=Y.inner=new Be;ue.visible=!1,Y.add(ue);{let N=Qh(ei),st=o({color:1382171,roughness:.5,metalness:.4}),nt=(ft,ut,Xt,Ht)=>{let le=je(ue,new ti(ut,40),st,Xt,Ht,-.0265),Zt=new ti(ft,40),fe=je(ue,Zt,N,Xt,Ht,-.028);{Zt.computeBoundingBox();let O=Zt.boundingBox,ke=O.max.x-O.min.x,Mt=O.max.y-O.min.y;wt(Zt,ke,Mt)}le.rotation.y=fe.rotation.y=Math.PI};for(let[ft,ut]of[["main",.95],["macro",.58],["wide",.84],["mic",.2]])nt(kn(ut,ut,ut/2),kn(ut+.1,ut+.1,ut/2+.05),...tt(ft));nt(kn(.24,.56,.12),kn(.34,.66,.17),...tt("flash"))}let Se=new Be;return Se.position.set(...tt("mic"),.151),Y.add(Se),je(Se,new ui(.262,64),Ot(ei(384,384,(N,st)=>{let nt=st/2;N.fillStyle="#0b0c0e",N.fillRect(0,0,st,st);let ft=N.createLinearGradient(0,0,st,st);ft.addColorStop(0,"#34363a"),ft.addColorStop(1,"#0a0b0c"),N.fillStyle=ft,N.beginPath(),N.arc(nt,nt,nt,0,7),N.fill(),N.fillStyle="#0c0d0f",N.beginPath(),N.arc(nt,nt,nt*.94,0,7),N.fill(),N.strokeStyle="#26282c",N.lineWidth=5,N.beginPath(),N.arc(nt,nt,nt*.6,0,7),N.stroke(),N.save(),N.beginPath(),N.arc(nt,nt,nt*.52,0,7),N.clip(),N.fillStyle="#85888d",N.fillRect(0,0,st,st),N.fillStyle="#050506";for(let ut=0;ut<24;ut++)for(let Xt=0;Xt<27;Xt++)N.beginPath(),N.arc(ut*17+Xt%2*8.5,Xt*15,6.6,0,7),N.fill();N.restore()}),.2),0,0,.002),n.tray=k,{phone:e,parts:n,display:_,poseSpeaker:X,component:K,place:q,hit:w,hitAntenna:H,volumeFlat:V,points:{...D,volume:[n.keys,Pn/2+.1,3.4,0],finger:[n.keys,Pn/2+.1,.94,0],panel:[g,Pn/2-.5,6.2,.2],main:[Y,...St(289,172),.17],macro:[Y,...St(212,324),.17],wide:[Y,...St(286,518),.17],mic:[Y,...St(287,361),.17]}}}var Sm=i=>{let t=new Qe,e=new Float32Array(i*3),n=new Float32Array(i);jh=5;for(let o=0;o<i;o++)e[o*3]=(ts()-.5)*62,e[o*3+1]=(ts()-.5)*34,e[o*3+2]=(ts()-.6)*36,n[o]=ts();t.setAttribute("position",new bn(e,3)),t.setAttribute("k",new bn(n,1));let s=new Dn({transparent:!0,depthWrite:!1,blending:Ls,uniforms:{time:{value:0},heat:{value:0},size:{value:1}},vertexShader:`attribute float k; uniform float time, heat, size; varying float o; varying float w; void main(){ vec3 p = position; float t = time * (.25 + k * .5) * (1. + heat * 1.6);
      p.y = mod(p.y + t + 17., 34.) - 17.; p.x += sin(time * .22 + k * 40.) * 1.4; p.z += cos(time * .17 + k * 23.); vec4 q = modelViewMatrix * vec4(p,1.);
      o = (.22 + .78 * pow(.5 + .5 * sin(time * (.6 + k) + k * 90.), 2.)) * smoothstep(17., 11., abs(p.y)); w = k; gl_PointSize = size * (18. + 46. * k * k) * (1. + heat * .5) / -q.z * 2.2; gl_Position = projectionMatrix * q; }`,fragmentShader:`uniform float heat; varying float o, w; void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, 0., d); a = a * a * a + smoothstep(.12, 0., d) * .6;
      vec3 c = mix(mix(vec3(.62,.7,.9), vec3(1.,.42,.44), step(.45, w)), vec3(1.,.5,.26), heat * .75); gl_FragColor = vec4(c, a * o * (.22 + heat * .3)); }`}),r=new lo(t,s);return r.frustumCulled=!1,r},bm=()=>new gn(new yn(64,64),new Dn({transparent:!0,depthWrite:!1,uniforms:{color:{value:new pe(16734819)},power:{value:.3}},vertexShader:"varying vec2 v; void main(){ v = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 color; uniform float power; float h(vec2 p){ return fract(sin(dot(p, vec2(12.98,78.23))) * 43758.5); } void main(){ float d = length(v) * 2.; float a = pow(max(1. - d, 0.), 2.4) * power; gl_FragColor = vec4(color, a + (h(gl_FragCoord.xy) - .5) / 200.); }"})),Cm=()=>{let i=new Be;for(let t=0;t<6;t++){let e=kn(Pn+.1,On+.1,1.1);e.holes.push(kn(Pn,On,1.05)),i.add(new gn(new ti(e,24),new jn({transparent:!0,depthWrite:!1,side:Cn})))}return i},_s=20,Tm=i=>{let t=new Pi(ji(.42,1,.2,.42,.06,3).translate(0,.5,.21),new Ji({color:16777215,roughness:.38,metalness:.1,envMap:i,envMapIntensity:.3,transparent:!0}),_s*2),e=new pe;for(let n=0;n<_s*2;n++)t.setColorAt(n,e.setHSL(xi(.985,.64,n%_s/(_s-1)),.9,.6));return t.frustumCulled=!1,t},Am=Math.PI*2,t0={main:[{open:0,screen:"home",heat:0,bars:0,halo:.13,color:9279923},{open:0,screen:"thermal",heat:1,bars:0,halo:.13,color:11569792},{open:0,screen:"thermal",heat:0,bars:0,halo:.13,color:8362664},{open:0,screen:"dolby",heat:0,bars:1,halo:.13,color:9146564},{open:1,screen:"home",heat:0,bars:0,halo:.13,color:9279923}],tools:[{open:1,screen:"home",heat:0,bars:0,halo:.13,color:9279923}]},wm={main:{2:["main","macro","mic","wide"],4:["soc","battery","motor","speaker","sim","panel","volume","finger","antenna","usb"]},tools:{0:["soc","battery"]}},Em=()=>{for(let i in t0)t0[i].forEach((t,e)=>{let[n,s,r,...o]=zs.views[i][e];Object.assign(t,{x:n,y:s,d:r,r:o})})};Em();async function W6(i,t,e){let n=i.querySelector("canvas"),s=i.dataset.scene,r=t0[s],o=matchMedia("(prefers-reduced-motion: reduce)"),a=new nc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});a.toneMapping=Lo,a.toneMappingExposure=1.05;let l=new pr,c=new wn(28,1,1,140),h=_m(a),f=new Ao,u={};await Promise.all(["battery","back"].map(async Mt=>{let ce=u[Mt]=await Hf(f)(`${e}img/part-${Mt}.webp`);ce.colorSpace=Sn,ce.anisotropy=a.capabilities.getMaxAnisotropy()}));let{phone:d,parts:m,display:v,points:p,poseSpeaker:g}=Mm(h,u),S=new Be;S.add(d),l.add(S);let E=s==="main"?new Be().add(d.clone(!0)):null;if(E){let Mt=E.children[0],ce=Object.keys(m).filter(dt=>m[dt].parent===d).map(dt=>[dt,d.children.indexOf(m[dt])]);for(let[dt,Te]of ce.sort((Kt,oe)=>oe[1]-Kt[1]))(dt==="inside"||dt==="cover")&&Mt.remove(Mt.children[Te]);l.add(E)}let M=new br(16777215,1.5);M.position.set(-15,17,24),l.add(M,M.target),innerWidth>=860&&(a.shadowMap.enabled=!0,a.shadowMap.autoUpdate=!1,a.shadowMap.type=Ps,M.castShadow=!0,M.shadow.mapSize.set(2048,2048),M.shadow.bias=-6e-4,M.shadow.normalBias=.02,M.shadow.radius=5,Object.assign(M.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:4,far:70}),d.traverse(Mt=>{Mt.isMesh&&!Mt.material.transparent&&Mt.material!==v&&(Mt.castShadow=Mt.receiveShadow=!0)}));let A=new Ro(15922687,0,60,1.7);A.position.set(4,5,17),l.add(A);let b=new br(16770272,1.2);b.position.set(14,-4,-14),l.add(b);let _=bm(),T=Sm(innerWidth<760?60:130),F=Tm(h),L=Cm();_.position.z=-14,l.add(_,T,F,L);let I={};for(let Mt of s==="main"?["home","thermal","dolby"]:["home"])I[Mt]=await Hf(f)(`${e}img/screen-${Mt}.webp`),I[Mt].colorSpace=Sn,I[Mt].anisotropy=a.capabilities.getMaxAnisotropy();let z=[...i.querySelectorAll("[data-point]")],D=0,k=0,X=!1,K=1,q=()=>{D=i.clientWidth,k=i.clientHeight,X=D<860&&innerHeight>innerWidth*.8,p.battery[2]=X?-1.65:-4.7;for(let Mt of z)Mt.dataset.point==="motor"&&Mt.classList.toggle("low",X);K=Math.min(devicePixelRatio,X?1.75:2)*w,a.setPixelRatio(K),a.setSize(D,k,!1),c.aspect=D/k,c.updateProjectionMatrix(),T.material.uniforms.size.value=K*k/900,H=!1},w=1,H=!1,V=null,J=()=>{if(V!==null)return V;if(!t.length)return 0;let Mt=innerHeight/2,ce=0,dt=t.map(Te=>{let Kt=Te.getBoundingClientRect();return Kt.top+Kt.height/2-Mt});for(let Te=0;Te<dt.length-1;Te++)dt[Te]<=0&&(ce=Te+ac(-dt[Te]/(dt[Te+1]-dt[Te]),0,1));return ce},Y={x:0,y:0,vx:0,on:!1,px:0},St={x:0,y:0,sx:0,sy:0};addEventListener("pointermove",Mt=>{Mt.pointerType==="mouse"&&(St.x=Mt.clientX/innerWidth-.5,St.y=Mt.clientY/innerHeight-.5),Y.on&&(Y.vx=(Mt.clientX-Y.px)*.008,Y.x+=Y.vx,Y.px=Mt.clientX)});let tt=i.closest(".journey")??i.parentElement;tt.addEventListener("pointerdown",Mt=>{Mt.target.closest("a, button, p, h1, h2, input, .panel")||(Y.on=!0,Y.px=Mt.clientX,tt.classList.add("dragging"))});for(let Mt of["pointerup","pointercancel"])addEventListener(Mt,()=>{Y.on=!1,tt.classList.remove("dragging")});let ot={at:J(),speed:0,from:"home",to:"home",mixing:1},wt=new pe,Ot=new pe,Et=new B,qt=new fn,Ce=(Mt,ce)=>{v.uniforms[Mt].value=I[ce]};Ce("from","home"),Ce("to","home");let Qt=null,ue=(Mt,ce)=>{let dt=o.matches||!1,Te=J(),Kt=dt?1:1-Math.exp(-ce*6.5);if(dt||!ce)ot.at=Te,ot.speed=0;else for(let kt=0;kt<4;kt++){let Re=ce/4;ot.speed+=(200*(Te-ot.at)-2*.8*Math.sqrt(200)*ot.speed)*Re,ot.at+=ot.speed*Re}ot.at=ac(ot.at,0,r.length-1);let oe=Math.min(Math.floor(ot.at),r.length-1),P=r[oe],y=r[Math.min(oe+1,r.length-1)],$=Dr(ot.at-oe,.16,.84),xt=kt=>xi(P[kt],y[kt],$),at=dt?0:Mt,Pt=X?1:0,Tt=xt("open"),ht=xi(1.42,Math.max(1.78,.84/c.aspect),Tt),ct=xt("d")*(X?ht:Math.max(1,1.5/c.aspect)),Rt=Math.tan(Fs.degToRad(14))*ct,Yt=Rt*c.aspect;c.position.z=ct,St.sx=xi(St.sx,dt?0:St.x,Kt*.5),St.sy=xi(St.sy,dt?0:St.y,Kt*.5),Y.on||(Y.x+=Y.vx,Y.vx*=Math.exp(-ce*3),Y.x*=Math.exp(-ce*1.1)),S.position.set(X?-1.67*Tt:xt("x")*Yt,xt("y")*(X?.9:1)+Pt*Rt*.36+Math.sin(at*.8)*.16,0);let U=Math.sin($*Math.PI);if(S.rotation.set(xi(P.r[0],y.r[0],$)+St.sy*.22+Math.sin(at*.55)*.02,xi(P.r[1],y.r[1],$)+0+St.sx*.4+Y.x+Math.sin(at*.42)*.05,xi(P.r[2],y.r[2],$)+U*.1),S.position.z=U*2.2,E){let kt=Dr(ot.at,.04,.62);E.visible=kt<1,E.position.set(X?3.4:S.position.x-5.6+kt*2,S.position.y+1.1+kt*26,-5.5-kt*6),E.rotation.set(.06+St.sy*.16,Math.PI-.42+St.sx*.3+Y.x*.6+kt*1.6,.2+Math.sin(at*.5+1)*.015)}let rt=(kt,Re)=>Dr(Tt,kt,Re),vt=X?.84:1,Ct=(kt,Re)=>{let[qe,tn,Bn]=zs.layers[kt];m[kt].position.set(Re*qe*vt,Re*tn,Re*Bn)};Ct("front",rt(0,.9)),Ct("frame",rt(.08,.92)),Ct("inside",rt(.2,1)),Ct("cover",rt(.12,1)),Ct("back",rt(0,.8)),m.inside.visible=m.cover.visible=Tt>.002,a.shadowMap.needsUpdate=Tt>.002,M.target.position.copy(S.position),M.position.set(S.position.x-15,S.position.y+17,24),m.keys.position.x=rt(.45,1)*1.15,m.tray.position.y=Uf(m.tray).y-rt(.55,1)*2.5,m.back.rotation.y=Math.PI-rt(.15,1)*.2,m.liner.visible=Tt>.002,m.inside.scale.z=m.cover.scale.z=m.seat.scale.z=xi(.5,1,rt(.3,1)),m.seat.visible=Tt>.002,Tt>.002&&g(rt(.23,1)),A.intensity=Tt*300;let Lt=($>.5?y:P).screen;Lt!==ot.to&&(ot.from=ot.mixing>.5?ot.to:ot.from,Ce("from",ot.from),ot.to=Lt,Ce("to",Lt),ot.mixing=dt?1:0),ot.mixing=Math.min(1,ot.mixing+ce*1.25),v.uniforms.mixing.value=ot.mixing;let Ut=xt("heat");T.material.uniforms.time.value=at,T.material.uniforms.heat.value=Ut,_.position.x=S.position.x*1.2,_.position.y=Pt*Rt*.36,_.material.uniforms.power.value=xt("halo")*(1+Math.sin(at*.9)*.06),_.material.uniforms.color.value.copy(wt.set(P.color).lerp(Ot.set(y.color),$)),L.visible=Ut>.01,L.visible&&(L.position.copy(S.position),L.rotation.copy(S.rotation),L.children.forEach((kt,Re)=>{let qe=(Re/6+at*.09)%1;kt.scale.set(1+qe*.85,1+qe*.4,1),kt.position.z=-.6-qe*5,kt.material.opacity=Ut*Math.sin(Math.min(qe*5,1)*Math.PI/2)*Math.pow(1-qe,1.6)*.75,kt.material.color.setHSL((xi(.085,-.015,qe)+1)%1,1,xi(.68,.56,qe))}));let ne=ot.at-oe,pt=Math.max(P.bars*(1-Dr(ne,.08,.3)),y.bars*Dr(ne,.68,.95));if(F.visible=pt>.01,F.material.opacity=Math.min(1,pt*1.6),F.visible){F.position.copy(S.position),F.rotation.y=S.rotation.y-Am;for(let kt=0;kt<_s*2;kt++){let Re=kt%_s,qe=kt<_s?1:-1,tn=Re/(_s-1),Bn=Math.pow(.5+.5*Math.sin(at*3.6),6)*Math.exp(-tn*4)*2.2,es=(.5+Bn+(1.1+Math.sin(at*(1.6+tn*2.3)+Re*1.7)*.9)*(1.1-tn*.45)+Math.sin(at*5.1+Re*2.9)*.28)*pt;qt.position.set(qe*(Pn/2+1),(tn-.5)*(On-1.4),-.2),qt.rotation.set(0,0,qe>0?-Math.PI/2:Math.PI/2),qt.scale.set(1,Math.max(es,.02),1),qt.updateMatrix(),F.setMatrixAt(kt,qt.matrix)}F.instanceMatrix.needsUpdate=!0}if(a.render(l,c),V!==null)return;let ge=Math.round(ot.at),ie=wm[s][ge]??[],Nt=ac(1-Math.abs(ot.at-ge)*5,0,1)*(1-Dr(Math.abs(Y.x),.08,.38));for(let kt of z){let Re=ie.includes(kt.dataset.point)&&Nt>0&&!(X&&kt.dataset.wide!==void 0);if(Re){let[qe,tn,Bn,es]=p[kt.dataset.point],[Gn,xs,ni]=zs.labels[kt.dataset.point]??[0,0,0];qe.localToWorld(Et.set(tn+Gn,Bn+xs,es+ni)).project(c),kt.style.transform=`translate(${((Et.x+1)/2*D).toFixed(1)}px, ${((1-Et.y)/2*k).toFixed(1)}px)`}kt.style.opacity=Re?Nt:0}},Se=!1,N=0,st=0,nt=0,ft=0,ut=!0,Xt=null,Ht=()=>{let Mt={...ot};V=Xt++,Xt===r.length&&(Xt=null),a.setViewport(0,0,32,32),a.setScissor(0,0,32,32),a.setScissorTest(!0),ue(nt,0),a.setScissorTest(!1),a.setViewport(0,0,D,k),V=null,Object.assign(ot,Mt),Ce("from",ot.from),Ce("to",ot.to)},le=Mt=>{N=0;let ce=(Mt-st)/1e3,dt=ac(ce,0,.05);st=Mt,nt+=dt,Xt!==null&&Ht(),ue(nt,dt||.016),ce<.2&&ce>.019?ft++:ft>0&&(ft-=.5),ft>40&&w>.5&&(w-=.2,ft=0,q()),Se&&ut&&!document.hidden&&(N=requestAnimationFrame(le))},Zt=()=>{Se&&!N&&ut&&!document.hidden&&(st=performance.now(),N=requestAnimationFrame(le))};new IntersectionObserver(Mt=>{ut=Mt[0].isIntersecting,Zt()},{rootMargin:"80px"}).observe(i),document.addEventListener("visibilitychange",Zt),new ResizeObserver(()=>{q(),Se&&ue(nt,0)}).observe(i),n.addEventListener("webglcontextlost",Mt=>{Mt.preventDefault(),Se=!1,document.documentElement.classList.remove("has3d","ready")}),n.addEventListener("webglcontextrestored",()=>{document.documentElement.classList.add("has3d","ready"),Se=!0,q(),ue(nt,0),Zt()}),q();for(let Mt of[...Object.values(I),...Object.values(u)])a.initTexture(Mt);let fe=[m.inside,m.cover,m.liner,F,L];if(s==="main"&&J()<.5){for(let Mt of fe)Mt.visible=!1;await a.compileAsync(l,c)}else{for(let Mt of fe)Mt.visible=!0;await a.compileAsync(l,c)}Se=!0,ue(0,0),document.documentElement.classList.add("ready"),Zt();let O=fe.map(Mt=>Mt.visible);for(let Mt of fe)Mt.visible=!0;F.material.opacity=1;let ke=a.compileAsync(l,c);fe.forEach((Mt,ce)=>{Mt.visible=O[ce]}),await ke,s==="main"&&(Xt=1)}export{qf as a,Yf as b,Lo as c,Sn as d,Fs as e,bt as f,Ai as g,B as h,Be as i,pr as j,wi as k,we as l,Qe as m,ci as n,ws as o,jn as p,gn as q,Ha as r,Gc as s,yn as t,Ao as u,wn as v,br as w,Jc as x,$c as y,Qc as z,th as A,nc as B,zs as C,Uf as D,N6 as E,Hf as F,je as G,_m as H,Mm as I,W6 as J};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
