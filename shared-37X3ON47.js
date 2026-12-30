var Pd={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Id={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},wu=0,_0=1,Tu=2;var Os=1,Au=2,Pr=3,Mi=0,An=1,In=2,os=0,Ir=1,Bs=2,y0=3,v0=4,Eu=5;var zs=100,Ru=101,Pu=102,Iu=103,Lu=104,Du=200,Uu=201,Nu=202,Fu=203,M0=204,S0=205,Ou=206,Bu=207,zu=208,ku=209,Gu=210,Vu=211,Hu=212,Wu=213,Xu=214,Ua=0,Na=1,Fa=2,pr=3,Oa=4,Ba=5,za=6,ka=7,b0=0,qu=1,Yu=2,Hi=0,C0=1,w0=2,T0=3,Io=4,A0=5,E0=6,R0=7;var P0=300,as=301,Ts=302,Lo=303,Do=304,ys=1e3,Ni=1001,Ga=1002,cn=1003,xl=1004;var I0=1005;var Vn=1006,Ju=1007;var ks=1008;var Zn=1009,L0=1010,D0=1011,Lr=1012,_l=1013,Si=1014,Wn=1015,bi=1016,yl=1017,vl=1018,Gs=1020,U0=35902,N0=35899,F0=1021,O0=1022,Ci=1023,Oi=1026,Wi=1027,Ml=1028,Sl=1029,As=1030,bl=1031;var Cl=1033,Uo=33776,No=33777,Fo=33778,Oo=33779,wl=35840,Tl=35841,Al=35842,El=35843,Rl=36196,Pl=37492,Il=37496,Ll=37488,Dl=37489,Bo=37490,Ul=37491,Nl=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,kl=37813,Gl=37814,Vl=37815,Hl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Jl=37821,Zl=36492,$l=36494,Kl=36495,Ql=36283,jl=36284,zo=36285,tc=36286;var eo=2300,Va=2301,La=2302,t0=2303,e0=2400,n0=2401,i0=2402;var Zu=3200;var ec=0,$u=1,ls="",Fn="srgb",no="srgb-linear",io="linear",Ze="srgb";var Da=7680;var Ku=519,Qu=512,ju=513,tf=514,B0=515,ef=516,nf=517,z0=518,k0=519,sf=35044;var G0="300 es",ri=2e3,mr=2001;function Ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Dd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dd.Float16Array=Float16Array);function Ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=so("canvas");return i.style.display="block",i}var Fh={},gr=null;function V0(...i){let t="THREE."+i.shift();gr?gr("log",t,...i):console.log(t,...i)}function of(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ve(...i){i=of(i);let t="THREE."+i.shift();if(gr)gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function be(...i){i=of(i);let t="THREE."+i.shift();if(gr)gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function oi(...i){let t=i.join(" ");t in Fh||(Fh[t]=!0,ve(...i))}function af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lf={[Ua]:Ua,[Fa]:za,[Oa]:Oa,[pr]:Ba,[Na]:Na,[za]:Fa,[ka]:ka,[Ba]:pr},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oh=1234567,Kr=Math.PI/180,xr=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function H0(i,t){return(i%t+t)%t}function Nd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fd(i,t,e){return i!==t?(e-i)/(t-i):0}function Qr(i,t,e){return(1-e)*i+e*t}function Od(i,t,e,n){return Qr(i,t,1-Math.exp(-e*n))}function Bd(i,t=1){return t-Math.abs(H0(i,t*2)-t)}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vd(i,t){return i+Math.random()*(t-i)}function Hd(i){return i*(.5-Math.random())}function Wd(i){i!==void 0&&(Oh=i);let t=Oh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Xd(i){return i*Kr}function qd(i){return i*xr}function Yd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*m,a*h,a*c);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function W0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=W0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=W0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Hs={DEG2RAD:Kr,RAD2DEG:xr,generateUUID:Vs,clamp:De,euclideanModulo:H0,mapLinear:Nd,inverseLerp:Fd,lerp:Qr,damp:Od,pingpong:Bd,smoothstep:zd,smootherstep:kd,randInt:Gd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Wd,degToRad:Xd,radToDeg:qd,isPowerOfTwo:Yd,ceilPowerOfTwo:Jd,floorPowerOfTwo:ko,setQuaternionFromProperEuler:Zd,normalize:hf,denormalize:cf},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],p=r[o+2],y=r[o+3];if(d!==y||l!==f||c!==m||h!==p){let x=l*f+c*m+h*p+d*y;x<0&&(f=-f,m=-m,p=-p,y=-y,x=-x);let g=1-a;if(x<.9995){let v=Math.acos(x),R=Math.sin(v);g=Math.sin(g*v)/R,a=Math.sin(a*v)/R,l=l*g+f*a,c=c*g+m*a,h=h*g+p*a,d=d*g+y*a}else{l=l*g+f*a,c=c*g+m*a,h=h*g+p*a,d=d*g+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*m-c*f,t[e+1]=l*p+h*f+c*d-a*m,t[e+2]=c*p+h*m+a*f-l*d,t[e+3]=h*p-a*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*p,this._y=c*m*d-f*h*p,this._z=c*h*p+f*m*d,this._w=c*h*d-f*m*p;break;case"YXZ":this._x=f*h*d+c*m*p,this._y=c*m*d-f*h*p,this._z=c*h*p-f*m*d,this._w=c*h*d+f*m*p;break;case"ZXY":this._x=f*h*d-c*m*p,this._y=c*m*d+f*h*p,this._z=c*h*p+f*m*d,this._w=c*h*d-f*m*p;break;case"ZYX":this._x=f*h*d-c*m*p,this._y=c*m*d+f*h*p,this._z=c*h*p-f*m*d,this._w=c*h*d+f*m*p;break;case"YZX":this._x=f*h*d+c*m*p,this._y=c*m*d+f*h*p,this._z=c*h*p-f*m*d,this._w=c*h*d-f*m*p;break;case"XZY":this._x=f*h*d-c*m*p,this._y=c*m*d-f*h*p,this._z=c*h*p+f*m*d,this._w=c*h*d+f*m*p;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ec=new H,Bh=new Bi,Re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],p=n[8],y=s[0],x=s[3],g=s[6],v=s[1],R=s[4],T=s[7],C=s[2],A=s[5],_=s[8];return r[0]=o*y+a*v+l*C,r[3]=o*x+a*R+l*A,r[6]=o*g+a*T+l*_,r[1]=c*y+h*v+d*C,r[4]=c*x+h*R+d*A,r[7]=c*g+h*T+d*_,r[2]=f*y+m*v+p*C,r[5]=f*x+m*R+p*A,r[8]=f*g+m*T+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,p=e*d+n*f+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=m*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rc=new Re,zh=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let i={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ze&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ze&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[no]:{primaries:t,whitePoint:n,transfer:io,toXYZ:zh,fromXYZ:kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:Ze,toXYZ:zh,fromXYZ:kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var ke=$d();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,Ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=so("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kd=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pc(s[o].image)):r.push(Pc(s[o]))}else r=Pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}var Qd=0,Ic=new H,Pn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=Vn,o=ks,a=Ci,l=Zn,c=i.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Vs(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==P0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=P0;Pn.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=De(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],p=l[9],y=l[2],x=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+x)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,T=(m+1)/2,C=(g+1)/2,A=(h+f)/4,_=(d+y)/4,E=(p+x)/4;return R>T&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=A/n,r=_/n):T>C?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=E/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-p)*(x-p)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(d-y)/v,this.z=(f-h)/v,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ro=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var We=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,f,m,p,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,m,p,y,x)}set(t,e,n,s,r,o,a,l,c,h,d,f,m,p,y,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=m,g[7]=p,g[11]=y,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*d,p=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+p*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=p+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,m=l*d,p=c*h,y=c*d;e[0]=f+y*a,e[4]=p*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-p,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,m=l*d,p=c*h,y=c*d;e[0]=f-y*a,e[4]=-o*d,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,m=o*d,p=a*h,y=a*d;e[0]=l*h,e[4]=p*c-m,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=m*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-f*d,e[8]=p*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+p,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*l,m=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=o*h,e[9]=m*d-p,e[2]=p*d-m,e[6]=a*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,t1)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),ms.crossVectors(n,Kn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),ms.crossVectors(n,Kn)),ms.normalize(),ta.crossVectors(Kn,ms),s[0]=ms.x,s[4]=ta.x,s[8]=Kn.x,s[1]=ms.y,s[5]=ta.y,s[9]=Kn.y,s[2]=ms.z,s[6]=ta.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],p=n[2],y=n[6],x=n[10],g=n[14],v=n[3],R=n[7],T=n[11],C=n[15],A=s[0],_=s[4],E=s[8],B=s[12],I=s[1],L=s[5],Z=s[9],F=s[13],k=s[2],J=s[6],st=s[10],K=s[14],j=s[3],b=s[7],V=s[11],Q=s[15];return r[0]=o*A+a*I+l*k+c*j,r[4]=o*_+a*L+l*J+c*b,r[8]=o*E+a*Z+l*st+c*V,r[12]=o*B+a*F+l*K+c*Q,r[1]=h*A+d*I+f*k+m*j,r[5]=h*_+d*L+f*J+m*b,r[9]=h*E+d*Z+f*st+m*V,r[13]=h*B+d*F+f*K+m*Q,r[2]=p*A+y*I+x*k+g*j,r[6]=p*_+y*L+x*J+g*b,r[10]=p*E+y*Z+x*st+g*V,r[14]=p*B+y*F+x*K+g*Q,r[3]=v*A+R*I+T*k+C*j,r[7]=v*_+R*L+T*J+C*b,r[11]=v*E+R*Z+T*st+C*V,r[15]=v*B+R*F+T*K+C*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],p=t[3],y=t[7],x=t[11],g=t[15],v=l*m-c*f,R=a*m-c*d,T=a*f-l*d,C=o*m-c*h,A=o*f-l*h,_=o*d-a*h;return e*(y*v-x*R+g*T)-n*(p*v-x*C+g*A)+s*(p*R-y*C+g*_)-r*(p*T-y*A+x*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],p=t[12],y=t[13],x=t[14],g=t[15],v=e*a-n*o,R=e*l-s*o,T=e*c-r*o,C=n*l-s*a,A=n*c-r*a,_=s*c-r*l,E=h*y-d*p,B=h*x-f*p,I=h*g-m*p,L=d*x-f*y,Z=d*g-m*y,F=f*g-m*x,k=v*F-R*Z+T*L+C*I-A*B+_*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/k;return t[0]=(a*F-l*Z+c*L)*J,t[1]=(s*Z-n*F-r*L)*J,t[2]=(y*_-x*A+g*C)*J,t[3]=(f*A-d*_-m*C)*J,t[4]=(l*I-o*F-c*B)*J,t[5]=(e*F-s*I+r*B)*J,t[6]=(x*T-p*_-g*R)*J,t[7]=(h*_-f*T+m*R)*J,t[8]=(o*Z-a*I+c*E)*J,t[9]=(n*I-e*Z-r*E)*J,t[10]=(p*A-y*T+g*v)*J,t[11]=(d*T-h*A-m*v)*J,t[12]=(a*B-o*L-l*E)*J,t[13]=(e*L-n*B+s*E)*J,t[14]=(y*R-p*C-x*v)*J,t[15]=(h*C-d*R+f*v)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,p=r*d,y=o*h,x=o*d,g=a*d,v=l*c,R=l*h,T=l*d,C=n.x,A=n.y,_=n.z;return s[0]=(1-(y+g))*C,s[1]=(m+T)*C,s[2]=(p-R)*C,s[3]=0,s[4]=(m-T)*A,s[5]=(1-(f+g))*A,s[6]=(x+v)*A,s[7]=0,s[8]=(p+R)*_,s[9]=(x-v)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=tr.set(s[0],s[1],s[2]).length(),a=tr.set(s[4],s[5],s[6]).length(),l=tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);let c=1/o,h=1/a,d=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=d,ui.elements[9]*=d,ui.elements[10]*=d,e.setFromRotationMatrix(ui),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===ri)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===mr)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===ri)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===mr)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},tr=new H,ui=new We,jd=new H(0,0,0),t1=new H(1,1,1),ms=new H,ta=new H,Kn=new H,Gh=new We,Vh=new Bi,ns=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e1=0,Hh=new H,er=new Bi,$i=new We,ea=new H,Hr=new H,n1=new H,i1=new Bi,Wh=new H(1,0,0),Xh=new H(0,1,0),qh=new H(0,0,1),Yh={type:"added"},s1={type:"removed"},nr={type:"childadded",child:null},Lc={type:"childremoved",child:null},Dc=!0,Uc=!0,fn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ns,n=new Bi,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Re}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=Dc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Hh.copy(t).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Hr,ea,this.up):$i.lookAt(ea,Hr,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),er.setFromRotationMatrix($i),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),nr.child=t,this.dispatchEvent(nr),nr.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s1),Lc.child=t,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,n1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,i1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=t}};fn.DEFAULT_UP=new H(0,1,0);var Le=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},r1={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let x=e.getJointPose(y,n),g=this._getHandJoint(c,y);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,p=.005;c.inputState.pinching&&f>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Nc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ke.workingColorSpace){if(t=H0(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nc(o,r,t+1/3),this.g=Nc(o,r,t),this.b=Nc(o,r,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return ke.workingToColorSpace(Nn.copy(this),t),Math.round(De(Nn.r*255,0,255))*65536+Math.round(De(Nn.g*255,0,255))*256+Math.round(De(Nn.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Nn.copy(this),e);let n=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Fn){ke.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,n=Nn.g,s=Nn.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Ps),fi.s===0&&(fi.h=Ps.h),Ps.s===0&&(Ps.h=fi.h);let n=Qr(fi.h,Ps.h,e),s=Qr(fi.s,Ps.s,e),r=Qr(fi.l,Ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new ge;ge.NAMES=uf;var Mr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new H,Ki=new H,Fc=new H,Qi=new H,ir=new H,sr=new H,Jh=new H,Oc=new H,Bc=new H,zc=new H,kc=new en,Gc=new en,Vc=new en,oo=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Ki.subVectors(n,e),Fc.subVectors(t,e);let o=di.dot(di),a=di.dot(Ki),l=di.dot(Fc),c=Ki.dot(Ki),h=Ki.dot(Fc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return kc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),kc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kc,r.x),o.addScaledVector(Gc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Ki.subVectors(t,e),di.cross(Ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),di.cross(Ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),Oc.subVectors(t,n);let l=ir.dot(Oc),c=sr.dot(Oc);if(l<=0&&c<=0)return e.copy(n);Bc.subVectors(t,s);let h=ir.dot(Bc),d=sr.dot(Bc);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ir,o);zc.subVectors(t,r);let m=ir.dot(zc),p=sr.dot(zc);if(p>=0&&m<=p)return e.copy(r);let y=m*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(sr,a);let x=h*p-m*d;if(x<=0&&d-h>=0&&m-p>=0)return Jh.subVectors(r,s),a=(d-h)/(d-h+(m-p)),e.copy(s).addScaledVector(Jh,a);let g=1/(x+y+f);return o=y*g,a=f*g,e.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wr),ia.subVectors(this.max,Wr),rr.subVectors(t.a,Wr),or.subVectors(t.b,Wr),ar.subVectors(t.c,Wr),!Hc(o1,rr,or,ar,ia)))return!1;gs.subVectors(or,rr),xs.subVectors(ar,or),Is.subVectors(rr,ar);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Is.z,Is.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Is.z,0,-Is.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Is.y,Is.x,0];return Hc(e,rr,or,ar,ia)?(sa.crossVectors(gs,xs),e=[sa.x,sa.y,sa.z],Hc(e,rr,or,ar,ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new H,new H,new H,new H,new H,new H,new H,new H],pi=new H,na=new zi,rr=new H,or=new H,ar=new H,gs=new H,xs=new H,Is=new H,Wr=new H,ia=new H,sa=new H,Ls=new H,o1=[1,0,0,0,1,0,0,0,1];function Hc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var xn=new H,ra=new Et,a1=0,Rn=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?W0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hf(t,this.array)}};var Sr=class extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ue=class extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},l1=new zi,Xr=new H,Wc=new H,ki=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):l1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Wc)),this.expandByPoint(Xr.copy(t.center).sub(Wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},c1=0,si=new We,Xc=new fn,lr=new H,Qn=new zi,qr=new zi,Di=new H,oa=new H,aa=new H,on=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,Qn.min),aa.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(oa.addVectors(Qn.min,qr.min),aa.addVectors(Qn.max,qr.max),Qn.expandByPoint(oa),Qn.expandByPoint(aa)):(Qn.expandByPoint(qr.min),Qn.expandByPoint(qr.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Di.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(t,c),Di.add(lr)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new H,l[B]=new H;let h=new H,d=new H,f=new H,m=new Et,p=new Et,y=new Et,x=new H,g=new H;function v(B,I,L){c[B]=c[I]=c[L]=1,h.fromBufferAttribute(n,B),d.fromBufferAttribute(n,I),f.fromBufferAttribute(n,L),m.fromBufferAttribute(r,B),p.fromBufferAttribute(r,I),y.fromBufferAttribute(r,L),d.sub(h),f.sub(h),p.sub(m),y.sub(m);let Z=1/(p.x*y.y-y.x*p.y);isFinite(Z)&&(x.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(Z),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(Z),a[B].add(x),a[I].add(x),a[L].add(x),l[B].add(g),l[I].add(g),l[L].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let B=0,I=R.length;B<I;++B){let L=R[B],Z=L.start,F=L.count;for(let k=Z,J=Math.min(t.count,Z+F);k<J;k+=3)v(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let T=new H,C=new H,A=new H,_=new H;function E(B){A.fromBufferAttribute(s,B),_.copy(A);let I=a[B];T.copy(I),T.sub(A.multiplyScalar(A.dot(I))).normalize(),T.lengthSq()===0&&(Math.abs(_.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(_,T).normalize()),C.crossVectors(_,I);let Z=C.dot(l[B])<0?-1:1;o.setXYZW(B,T.x,T.y,T.z,Z)}for(let B=0,I=n.count;B<I;++B)c[B]&&E(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let f=0,m=t.count;f<m;f+=3){let p=t.getX(f+0),y=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,x),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),m=0,p=0;for(let y=0,x=l.length;y<x;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*h;for(let g=0;g<h;g++)f[p++]=c[m++]}return new Rn(f,h,d)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qc=new H,h1=new H,u1=new Re,mi=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qc.subVectors(n,e).cross(h1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||u1.getNormalMatrix(t),s=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},f1=0,Gi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Ir,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=M0,this.blendDst=S0,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new H,Yc=new H,la=new H,ca=new H,Ns=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yc.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(Yc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),a=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),h=Math.abs(1-o*o),d,f,m,p;if(h>0)if(d=o*l-a,f=o*a-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let y=1/h;d*=y,f*=y,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yc).addScaledVector(la,f),m}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,m=t.z-o.z,p=e.x-o.x,y=e.y-o.y,x=e.z-o.z,g=n.x-o.x,v=n.y-o.y,R=n.z-o.z,T=Math.abs(l),C=Math.abs(c),A=Math.abs(h),_,E,B,I,L,Z,F,k,J,st,K,j;if(T>=C&&T>=A?(B=l,Z=d,J=p,j=g,l>=0?(_=c,E=h,I=f,L=m,F=y,k=x,st=v,K=R):(_=h,E=c,I=m,L=f,F=x,k=y,st=R,K=v)):C>=A?(B=c,Z=f,J=y,j=v,c>=0?(_=h,E=l,I=m,L=d,F=x,k=p,st=R,K=g):(_=l,E=h,I=d,L=m,F=p,k=x,st=g,K=R)):(B=h,Z=m,J=x,j=R,h>=0?(_=l,E=c,I=d,L=f,F=p,k=y,st=g,K=v):(_=c,E=l,I=f,L=d,F=y,k=p,st=v,K=g)),B===0)return null;let b=_/B,V=E/B,Q=1/B,tt=I-b*Z,it=L-V*Z,z=F-b*J,rt=k-V*J,O=st-b*j,$=K-V*j,ht=O*rt-$*z,Tt=tt*$-it*O,re=z*it-rt*tt;if(s){if(ht<0||Tt<0||re<0)return null}else if((ht<0||Tt<0||re<0)&&(ht>0||Tt>0||re>0))return null;let Ut=ht+Tt+re;if(Ut===0)return null;let jt=Q*(ht*Z+Tt*J+re*j);return(Ut>0?jt<0:jt>0)?null:this.at(jt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=b0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zh=new We,Ds=new Ns,ha=new ki,$h=new H,ua=new H,fa=new H,da=new H,Kh=new H,Qh=new H,jh=new H,pa=new Et,ma=new Et,ga=new Et,Jc=new en,xa=new en,tu=new H,_a=new H,Sn=class extends fn{constructor(t=new on,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){xa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Jc.fromBufferAttribute(o[c],e),a?xa.addScaledVector(Jc,d):xa.addScaledVector(Jc.sub(n),d))}n.add(xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(ha.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(ha,$h)===null||Ds.origin.distanceToSquared($h)>(t.far-t.near)**2))&&(Zh.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let x=f[p],g=o[x.materialIndex],v=Math.max(x.start,m.start),R=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let T=v,C=R;T<C;T+=3){let A=a.getX(T),_=a.getX(T+1),E=a.getX(T+2);s=ya(this,g,t,n,c,h,d,A,_,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let x=p,g=y;x<g;x+=3){let v=a.getX(x),R=a.getX(x+1),T=a.getX(x+2);s=ya(this,o,t,n,c,h,d,v,R,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let x=f[p],g=o[x.materialIndex],v=Math.max(x.start,m.start),R=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let T=v,C=R;T<C;T+=3){let A=T,_=T+1,E=T+2;s=ya(this,g,t,n,c,h,d,A,_,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let x=p,g=y;x<g;x+=3){let v=x,R=x+1,T=x+2;s=ya(this,o,t,n,c,h,d,v,R,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function d1(i,t,e,n,s,r,o,a){let l;if(t.side===An?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Mi,a),l===null)return null;_a.copy(a),_a.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:i}}function ya(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ua),i.getVertexAttribute("position",l,fa),i.getVertexAttribute("position",c,da);let h=d1(i,t,e,n,ua,fa,da,tu);if(h){let d=new H;oo.getBarycoord(tu,ua,fa,da,d),s&&(i.getVertexAttribute("uv",a,pa),i.getVertexAttribute("uv",l,ma),i.getVertexAttribute("uv",c,ga),h.uv=new Et().addScaledVector(pa,d.x).addScaledVector(ma,d.y).addScaledVector(ga,d.z)),r&&(i.getVertexAttribute("uv1",a,pa),i.getVertexAttribute("uv1",l,ma),i.getVertexAttribute("uv1",c,ga),h.uv1=new Et().addScaledVector(pa,d.x).addScaledVector(ma,d.y).addScaledVector(ga,d.z)),o&&(i.getVertexAttribute("normal",a,Kh),i.getVertexAttribute("normal",l,Qh),i.getVertexAttribute("normal",c,jh),h.normal=new H().addScaledVector(Kh,d.x).addScaledVector(Qh,d.y).addScaledVector(jh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};oo.getNormal(ua,fa,da,f.normal),h.face=f,h.barycoord=d}return h}var ao=class extends Pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=cn,h=cn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new We,eu=new We,va=[],nu=new zi,p1=new We,Yr=new Sn,Jr=new ki,xi=class extends Sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),nu.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(nu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Jr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),eu.multiplyMatrices(n,cr),Yr.matrixWorld=eu,Yr.raycast(t,va);for(let o=0,a=va.length;o<a;o++){let l=va[o];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ao(new Float32Array(s*this.count),s,this.count,Ml,Wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new ki,m1=new Et(.5,.5),Ma=new H,vs=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],m=r[7],p=r[8],y=r[9],x=r[10],g=r[11],v=r[12],R=r[13],T=r[14],C=r[15];if(s[0].setComponents(c-o,m-h,g-p,C-v).normalize(),s[1].setComponents(c+o,m+h,g+p,C+v).normalize(),s[2].setComponents(c+a,m+d,g+y,C+R).normalize(),s[3].setComponents(c-a,m-d,g-y,C-R).normalize(),n)s[4].setComponents(l,f,x,T).normalize(),s[5].setComponents(c-l,m-f,g-x,C-T).normalize();else if(s[4].setComponents(c-l,m-f,g-x,C-T).normalize(),e===ri)s[5].setComponents(c+l,m+f,g+x,C+T).normalize();else if(e===mr)s[5].setComponents(l,f,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=m1.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new We,qa=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ya=class extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ja=new H,Za=new H,su=new We,Zr=new Ns,Sa=new ki,Zc=new H,ru=new H,$a=class extends fn{constructor(t=new on,e=new Ya){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ja.fromBufferAttribute(e,s-1),Za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Za);t.setAttribute("lineDistance",new Ue(n,1))}else ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;su.copy(s).invert(),Zr.copy(t.ray).applyMatrix4(su);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let y=m,x=p-1;y<x;y+=c){let g=h.getX(y),v=h.getX(y+1),R=ba(this,t,Zr,l,g,v,y);R&&e.push(R)}if(this.isLineLoop){let y=h.getX(p-1),x=h.getX(m),g=ba(this,t,Zr,l,y,x,p-1);g&&e.push(g)}}else{let m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let y=m,x=p-1;y<x;y+=c){let g=ba(this,t,Zr,l,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=ba(this,t,Zr,l,p-1,m,p-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ba(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),Za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ja,Za,Zc,ru)>n)return;Zc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zc);if(!(c<t.near||c>t.far))return{distance:c,point:ru.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ou=new H,au=new H,s0=class extends $a{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ou.fromBufferAttribute(e,s),au.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ou.distanceTo(au);t.setAttribute("lineDistance",new Ue(n,1))}else ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ka=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lu=new We,r0=new Ns,Ca=new ki,wa=new H,lo=class extends fn{constructor(t=new on,e=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;lu.copy(s).invert(),r0.copy(t.ray).applyMatrix4(lu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let p=f,y=m;p<y;p++){let x=c.getX(p);wa.fromBufferAttribute(d,x),cu(wa,x,l,s,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let p=f,y=m;p<y;p++)wa.fromBufferAttribute(d,p),cu(wa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cu(i,t,e,n,s,r,o){let a=r0.distanceSqToPoint(i);if(a<e){let l=new H;r0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var co=class extends Pn{constructor(t=[],e=as,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ho=class extends Pn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends Pn{constructor(t,e,n=Si,s,r,o,a=cn,l=cn,c,h=Oi,d=1){if(h!==Oi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},uo=class extends is{constructor(t,e=Si,n=as,s,r,o=cn,a=cn,l,c=Oi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fo=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ne=class i extends on{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(d,2));function p(y,x,g,v,R,T,C,A,_,E,B){let I=T/_,L=C/E,Z=T/2,F=C/2,k=A/2,J=_+1,st=E+1,K=0,j=0,b=new H;for(let V=0;V<st;V++){let Q=V*L-F;for(let tt=0;tt<J;tt++){let it=tt*I-Z;b[y]=it*v,b[x]=Q*R,b[g]=k,c.push(b.x,b.y,b.z),b[y]=0,b[x]=0,b[g]=A>0?1:-1,h.push(b.x,b.y,b.z),d.push(tt/_),d.push(1-V/E),K+=1}}for(let V=0;V<E;V++)for(let Q=0;Q<_;Q++){let tt=f+Q+J*V,it=f+Q+J*(V+1),z=f+(Q+1)+J*(V+1),rt=f+(Q+1)+J*V;l.push(tt,it,rt),l.push(it,z,rt),j+=6}a.addGroup(m,j,B),m+=j,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _i=class i extends on{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new H,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$e=class i extends on{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],p=0,y=[],x=n/2,g=0;v(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(m,2));function v(){let T=new H,C=new H,A=0,_=(e-t)/n;for(let E=0;E<=r;E++){let B=[],I=E/r,L=I*(e-t)+t;for(let Z=0;Z<=s;Z++){let F=Z/s,k=F*l+a,J=Math.sin(k),st=Math.cos(k);C.x=L*J,C.y=-I*n+x,C.z=L*st,d.push(C.x,C.y,C.z),T.set(J,_,st).normalize(),f.push(T.x,T.y,T.z),m.push(F,1-I),B.push(p++)}y.push(B)}for(let E=0;E<s;E++)for(let B=0;B<r;B++){let I=y[B][E],L=y[B+1][E],Z=y[B+1][E+1],F=y[B][E+1];(t>0||B!==0)&&(h.push(I,L,F),A+=3),(e>0||B!==r-1)&&(h.push(L,Z,F),A+=3)}c.addGroup(g,A,0),g+=A}function R(T){let C=p,A=new Et,_=new H,E=0,B=T===!0?t:e,I=T===!0?1:-1;for(let Z=1;Z<=s;Z++)d.push(0,x*I,0),f.push(0,I,0),m.push(.5,.5),p++;let L=p;for(let Z=0;Z<=s;Z++){let k=Z/s*l+a,J=Math.cos(k),st=Math.sin(k);_.x=B*st,_.y=x*I,_.z=B*J,d.push(_.x,_.y,_.z),f.push(0,I,0),A.x=J*.5+.5,A.y=st*.5*I+.5,m.push(A.x,A.y),p++}for(let Z=0;Z<s;Z++){let F=C+Z,k=L+Z;T===!0?h.push(k,k+1,F):h.push(k+1,k,F),E+=3}c.addGroup(g,E,T===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new We;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(De(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(De(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},wr=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qa=class extends wr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function X0(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var hu=new H,uu=new H,$c=new X0,Kc=new X0,Qc=new X0,ss=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(uu.subVectors(s[0],s[1]).add(s[0]),c=uu);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(h),m);y<1e-4&&(y=1),p<1e-4&&(p=y),x<1e-4&&(x=y),$c.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,y,x),Kc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,y,x),Qc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,y,x)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Kc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Qc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set($c.calc(l),Kc.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function g1(i,t){let e=1-i;return e*e*t}function x1(i,t){return 2*(1-i)*i*t}function _1(i,t){return i*i*t}function jr(i,t,e,n){return g1(i,t)+x1(i,e)+_1(i,n)}function y1(i,t){let e=1-i;return e*e*e*t}function v1(i,t){let e=1-i;return 3*e*e*i*t}function M1(i,t){return 3*(1-i)*i*i*t}function S1(i,t){return i*i*i*t}function to(i,t,e,n,s){return y1(i,t)+v1(i,e)+M1(i,n)+S1(i,s)}var po=class extends ei{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends ei{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y),to(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends ei{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends ei{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends ei{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends ei{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y),jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(fu(a,l.x,c.x,h.x,d.x),fu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},el=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:ss,CubicBezierCurve:po,CubicBezierCurve3:ja,EllipseCurve:wr,LineCurve:mo,LineCurve3:tl,QuadraticBezierCurve:go,QuadraticBezierCurve3:xo,SplineCurve:_o}),nl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new el[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new el[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vi=class extends nl{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new mo(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new go(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new po(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _o(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new wr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yi=class extends Vi{constructor(t){super(t),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Vi().fromJSON(s))}return this}};function b1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ff(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=E1(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let f=e;f<s;f+=e){let m=i[f],p=i[f+1];m<a&&(a=m),p<l&&(l=p),m>h&&(h=m),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return yo(r,o,e,a,l,c,0),o}function ff(i,t,e,n,s){let r;if(s===z1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=du(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=du(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(Mo(r),r=r.next),r}function Fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||ln(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&D1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?w1(i,n,s,r):C1(i)){t.push(l.i,i.i,c.i),Mo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=T1(Fs(i),t),yo(i,t,e,n,s,r,2)):o===2&&A1(i,t,e,n,s,r):yo(Fs(i),t,e,n,s,r,1);break}}}function C1(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),m=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=m&&$r(s,a,r,l,o,c,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function w1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,m=Math.min(a,l,c),p=Math.min(h,d,f),y=Math.max(a,l,c),x=Math.max(h,d,f),g=o0(m,p,t,e,n),v=o0(y,x,t,e,n),R=i.prevZ,T=i.nextZ;for(;R&&R.z>=g&&T&&T.z<=v;){if(R.x>=m&&R.x<=y&&R.y>=p&&R.y<=x&&R!==s&&R!==o&&$r(a,h,l,d,c,f,R.x,R.y)&&ln(R.prev,R,R.next)>=0||(R=R.prevZ,T.x>=m&&T.x<=y&&T.y>=p&&T.y<=x&&T!==s&&T!==o&&$r(a,h,l,d,c,f,T.x,T.y)&&ln(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;R&&R.z>=g;){if(R.x>=m&&R.x<=y&&R.y>=p&&R.y<=x&&R!==s&&R!==o&&$r(a,h,l,d,c,f,R.x,R.y)&&ln(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;T&&T.z<=v;){if(T.x>=m&&T.x<=y&&T.y>=p&&T.y<=x&&T!==s&&T!==o&&$r(a,h,l,d,c,f,T.x,T.y)&&ln(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function T1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Tr(n,s)&&pf(n,e,e.next,s)&&vo(n,s)&&vo(s,n)&&(t.push(n.i,e.i,s.i),Mo(e),Mo(e.next),e=i=s),e=e.next}while(e!==i);return Fs(e)}function A1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&F1(o,a)){let l=mf(o,a);o=Fs(o,o.next),l=Fs(l,l.next),yo(o,t,e,n,s,r,0),yo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function E1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=ff(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(N1(c))}s.sort(R1);for(let r=0;r<s.length;r++)e=P1(s[r],e);return e}function R1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function P1(i,t){let e=I1(i,t);if(!e)return t;let n=mf(e,i);return Fs(n,n.next),Fs(e,e.next)}function I1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&df(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);vo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&L1(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function L1(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function D1(i,t,e,n){let s=i;do s.z===0&&(s.z=o0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,U1(s)}function U1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function o0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function N1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function df(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $r(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&df(i,t,e,n,s,r,o,a)}function F1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!O1(i,t)&&(vo(i,t)&&vo(t,i)&&B1(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||Tr(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function pf(i,t,e,n){let s=Aa(ln(i,t,e)),r=Aa(ln(i,t,n)),o=Aa(ln(e,n,i)),a=Aa(ln(e,n,t));return!!(s!==r&&o!==a||s===0&&Ta(i,e,t)||r===0&&Ta(i,n,t)||o===0&&Ta(e,i,n)||a===0&&Ta(e,t,n))}function Ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Aa(i){return i>0?1:i<0?-1:0}function O1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vo(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function B1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mf(i,t){let e=a0(i.i,i.x,i.y),n=a0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function du(i,t,e,n){let s=a0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function a0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var l0=class{static triangulate(t,e,n=2){return b1(t,e,n)}},Fi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];pu(t),mu(n,t);let o=t.length;e.forEach(pu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,mu(n,e[l]);let a=l0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function mu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ms=class i extends on{constructor(t=new yi([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:k1,R,T=!1,C,A,_,E;if(g){R=g.getSpacedPoints(h),T=!0,f=!1;let N=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(h,N),A=new H,_=new H,E=new H}f||(x=0,m=0,p=0,y=0);let B=a.extractPoints(c),I=B.shape,L=B.holes;!Fi.isClockWise(I)&&(I=I.reverse());for(let N=0,at=L.length;N<at;N++){let et=L[N];Fi.isClockWise(et)&&(L[N]=et.reverse())}function F(N){let et=10000000000000001e-36,yt=N[0];for(let gt=1;gt<=N.length;gt++){let Bt=gt%N.length,Dt=N[Bt],pe=Dt.x-yt.x,ie=Dt.y-yt.y,xe=pe*pe+ie*ie,G=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(yt.x),Math.abs(yt.y)),Be=et*G*G;if(xe<=Be){N.splice(Bt,1),gt--;continue}yt=Dt}}F(I),L.forEach(F);let k=L.length,J=I;for(let N=0;N<k;N++){let at=L[N];I=I.concat(at)}function st(N,at,et){return at||be("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(at,et)}let K=I.length;function j(N,at,et){let yt,gt,Bt,Dt=N.x-at.x,pe=N.y-at.y,ie=et.x-N.x,xe=et.y-N.y,G=Dt*Dt+pe*pe,Be=Dt*xe-pe*ie;if(Math.abs(Be)>Number.EPSILON){let _e=Math.sqrt(G),Pe=Math.sqrt(ie*ie+xe*xe),wt=at.x-pe/_e,Xe=at.y+Dt/_e,ae=et.x-xe/Pe,ce=et.y+ie/Pe,P=((ae-wt)*xe-(ce-Xe)*ie)/(Dt*xe-pe*ie);yt=wt+Dt*P-N.x,gt=Xe+pe*P-N.y;let S=yt*yt+gt*gt;if(S<=2)return new Et(yt,gt);Bt=Math.sqrt(S/2)}else{let _e=!1;Dt>Number.EPSILON?ie>Number.EPSILON&&(_e=!0):Dt<-Number.EPSILON?ie<-Number.EPSILON&&(_e=!0):Math.sign(pe)===Math.sign(xe)&&(_e=!0),_e?(yt=-pe,gt=Dt,Bt=Math.sqrt(G)):(yt=Dt,gt=pe,Bt=Math.sqrt(G/2))}return new Et(yt/Bt,gt/Bt)}let b=[];for(let N=0,at=J.length,et=at-1,yt=N+1;N<at;N++,et++,yt++)et===at&&(et=0),yt===at&&(yt=0),b[N]=j(J[N],J[et],J[yt]);let V=[],Q,tt=b.concat();for(let N=0,at=k;N<at;N++){let et=L[N];Q=[];for(let yt=0,gt=et.length,Bt=gt-1,Dt=yt+1;yt<gt;yt++,Bt++,Dt++)Bt===gt&&(Bt=0),Dt===gt&&(Dt=0),Q[yt]=j(et[yt],et[Bt],et[Dt]);V.push(Q),tt=tt.concat(Q)}let it;if(x===0)it=Fi.triangulateShape(J,L);else{let N=[],at=[];for(let et=0;et<x;et++){let yt=et/x,gt=m*Math.cos(yt*Math.PI/2),Bt=p*Math.sin(yt*Math.PI/2)+y;for(let Dt=0,pe=J.length;Dt<pe;Dt++){let ie=st(J[Dt],b[Dt],Bt);Tt(ie.x,ie.y,-gt),yt===0&&N.push(ie)}for(let Dt=0,pe=k;Dt<pe;Dt++){let ie=L[Dt];Q=V[Dt];let xe=[];for(let G=0,Be=ie.length;G<Be;G++){let _e=st(ie[G],Q[G],Bt);Tt(_e.x,_e.y,-gt),yt===0&&xe.push(_e)}yt===0&&at.push(xe)}}it=Fi.triangulateShape(N,at)}let z=it.length,rt=p+y;for(let N=0;N<K;N++){let at=f?st(I[N],tt[N],rt):I[N];T?(_.copy(C.normals[0]).multiplyScalar(at.x),A.copy(C.binormals[0]).multiplyScalar(at.y),E.copy(R[0]).add(_).add(A),Tt(E.x,E.y,E.z)):Tt(at.x,at.y,0)}for(let N=1;N<=h;N++)for(let at=0;at<K;at++){let et=f?st(I[at],tt[at],rt):I[at];T?(_.copy(C.normals[N]).multiplyScalar(et.x),A.copy(C.binormals[N]).multiplyScalar(et.y),E.copy(R[N]).add(_).add(A),Tt(E.x,E.y,E.z)):Tt(et.x,et.y,d/h*N)}for(let N=x-1;N>=0;N--){let at=N/x,et=m*Math.cos(at*Math.PI/2),yt=p*Math.sin(at*Math.PI/2)+y;for(let gt=0,Bt=J.length;gt<Bt;gt++){let Dt=st(J[gt],b[gt],yt);Tt(Dt.x,Dt.y,d+et)}for(let gt=0,Bt=L.length;gt<Bt;gt++){let Dt=L[gt];Q=V[gt];for(let pe=0,ie=Dt.length;pe<ie;pe++){let xe=st(Dt[pe],Q[pe],yt);T?Tt(xe.x,xe.y+R[h-1].y,R[h-1].x+et):Tt(xe.x,xe.y,d+et)}}}O(),$();function O(){let N=s.length/3;if(f){let at=0,et=K*at;for(let yt=0;yt<z;yt++){let gt=it[yt];re(gt[2]+et,gt[1]+et,gt[0]+et)}at=h+x*2,et=K*at;for(let yt=0;yt<z;yt++){let gt=it[yt];re(gt[0]+et,gt[1]+et,gt[2]+et)}}else{for(let at=0;at<z;at++){let et=it[at];re(et[2],et[1],et[0])}for(let at=0;at<z;at++){let et=it[at];re(et[0]+K*h,et[1]+K*h,et[2]+K*h)}}n.addGroup(N,s.length/3-N,0)}function $(){let N=s.length/3,at=0;ht(J,at),at+=J.length;for(let et=0,yt=L.length;et<yt;et++){let gt=L[et];ht(gt,at),at+=gt.length}n.addGroup(N,s.length/3-N,1)}function ht(N,at){let et=N.length;for(;--et>=0;){let yt=et,gt=et-1;gt<0&&(gt=N.length-1);for(let Bt=0,Dt=h+x*2;Bt<Dt;Bt++){let pe=K*Bt,ie=K*(Bt+1),xe=at+yt+pe,G=at+gt+pe,Be=at+gt+ie,_e=at+yt+ie;Ut(xe,G,Be,_e)}}}function Tt(N,at,et){l.push(N),l.push(at),l.push(et)}function re(N,at,et){jt(N),jt(at),jt(et);let yt=s.length/3,gt=v.generateTopUV(n,s,yt-3,yt-2,yt-1);Ae(gt[0]),Ae(gt[1]),Ae(gt[2])}function Ut(N,at,et,yt){jt(N),jt(at),jt(yt),jt(at),jt(et),jt(yt);let gt=s.length/3,Bt=v.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);Ae(Bt[0]),Ae(Bt[1]),Ae(Bt[3]),Ae(Bt[1]),Ae(Bt[2]),Ae(Bt[3])}function jt(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function Ae(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return G1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new el[s.type]().fromJSON(s)),new i(n,t.options)}},k1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],m=t[s*3+1],p=t[s*3+2],y=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-d),new Et(f,1-p),new Et(y,1-g)]:[new Et(a,1-l),new Et(h,1-d),new Et(m,1-p),new Et(x,1-g)]}};function G1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ss=class i extends on{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new H,f=new Et,m=new H,p=new H,y=new H,x=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:x=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,m.x=g*1,m.y=-x,m.z=g*0,y.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:x=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,m.x=g*1,m.y=-x,m.z=g*0,p.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),l.push(m.x,m.y,m.z),y.copy(p)}for(let v=0;v<=e;v++){let R=n+v*h*s,T=Math.sin(R),C=Math.cos(R);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*T,d.y=t[A].y,d.z=t[A].x*C,o.push(d.x,d.y,d.z),f.x=v/e,f.y=A/(t.length-1),a.push(f.x,f.y);let _=l[3*A+0]*T,E=l[3*A+1],B=l[3*A+0]*C;c.push(_,E,B)}}for(let v=0;v<e;v++)for(let R=0;R<t.length-1;R++){let T=R+v*t.length,C=T,A=T+t.length,_=T+t.length+1,E=T+1;r.push(C,A,E),r.push(_,E,A)}this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("uv",new Ue(a,2)),this.setAttribute("normal",new Ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _n=class i extends on{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,m=[],p=[],y=[],x=[];for(let g=0;g<h;g++){let v=g*f-o;for(let R=0;R<c;R++){let T=R*d-r;p.push(T,-v,0),y.push(0,0,1),x.push(R/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let R=v+c*g,T=v+c*(g+1),C=v+1+c*(g+1),A=v+1+c*g;m.push(R,T,A),m.push(T,C,A)}this.setIndex(m),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(y,3)),this.setAttribute("uv",new Ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},So=class i extends on{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,m=new H,p=new Et;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let g=r+x/n*o;m.x=d*Math.cos(g),m.y=d*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let y=0;y<s;y++){let x=y*(n+1);for(let g=0;g<n;g++){let v=g+x,R=v,T=v+n+1,C=v+n+2,A=v+1;a.push(R,T,A),a.push(T,C,A)}}this.setIndex(a),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vi=class i extends on{constructor(t=new yi([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(r,3)),this.setAttribute("uv",new Ue(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),m=f.shape,p=f.holes;Fi.isClockWise(m)===!1&&(m=m.reverse());for(let x=0,g=p.length;x<g;x++){let v=p[x];Fi.isClockWise(v)===!0&&(p[x]=v.reverse())}let y=Fi.triangulateShape(m,p);for(let x=0,g=p.length;x<g;x++){let v=p[x];m=m.concat(v)}for(let x=0,g=m.length;x<g;x++){let v=m[x];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let x=0,g=y.length;x<g;x++){let v=y[x],R=v[0]+d,T=v[1]+d,C=v[2]+d;n.push(R,T,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return V1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function V1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var bo=class i extends on{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new H,m=new H,p=new H;for(let y=0;y<=n;y++){let x=o+y/n*a;for(let g=0;g<=s;g++){let v=g/s*r;m.x=(t+e*Math.cos(x))*Math.cos(v),m.y=(t+e*Math.cos(x))*Math.sin(v),m.z=e*Math.sin(x),c.push(m.x,m.y,m.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(m,f).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let g=(s+1)*y+x-1,v=(s+1)*(y-1)+x-1,R=(s+1)*(y-1)+x,T=(s+1)*y+x;l.push(g,v,T),l.push(v,R,T)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Co=class i extends on{constructor(t=new xo(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Et,h=new H,d=[],f=[],m=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(m,2));function y(){for(let R=0;R<e;R++)x(R);x(r===!1?e:0),v(),g()}function x(R){h=t.getPointAt(R/e,h);let T=o.normals[R],C=o.binormals[R];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,E=Math.sin(_),B=-Math.cos(_);l.x=B*T.x+E*C.x,l.y=B*T.y+E*C.y,l.z=B*T.z+E*C.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let R=1;R<=e;R++)for(let T=1;T<=s;T++){let C=(s+1)*(R-1)+(T-1),A=(s+1)*R+(T-1),_=(s+1)*R+T,E=(s+1)*(R-1)+T;p.push(C,A,E),p.push(A,_,E)}}function v(){for(let R=0;R<=e;R++)for(let T=0;T<=s;T++)c.x=R/e,c.y=T/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new el[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gu(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ws(i[e]);for(let s in n)t[s]=n[s]}return t}function gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function H1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function q0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var gf={clone:Ws,merge:Bn},W1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W1,this.fragmentShader=X1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=H1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rs=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wo=class extends rs{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return De(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var sl=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:e0,endingEnd:e0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case n0:r=t,a=2*e-n;break;case i0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case n0:o=t,l=2*n-e;break;case i0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),y=p*p,x=y*p,g=-f*x+2*f*y-f*p,v=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*p+1,R=(-1-m)*x+(1.5+m)*y+.5*p,T=m*x-m*y;for(let C=0;C!==a;++C)r[C]=g*o[h+C]+v*o[c+C]+R*o[l+C]+T*o[d+C];return r}},al=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},ll=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends bs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),y=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*y+o[l+x]*p;return r}let f=a*2,m=t-1;for(let p=0;p!==a;++p){let y=o[c+p],x=o[l+p],g=m*f+p*2,v=d[g],R=d[g+1],T=t*f+p*2,C=h[T],A=h[T+1],_=Y1(n,e,v,C,s);r[p]=xf(_,y,R,A,x)}return r}};function xf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function q1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Y1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=xf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=q1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hr(e,this.TimeBufferType),this.values=hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hr(t.times,Array),values:hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ea(t.settings)&&(n.settings={inTangents:hr(t.settings.inTangents,Array),outTangents:hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case t0:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ve("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return t0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ea(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ea(this.settings)&&(_u(this.settings.inTangents,t),_u(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(be("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(be("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){be("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){be("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ud(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){be("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,m=d+n;for(let p=0;p!==n;++p){let y=e[d+p];if(y!==e[f+p]||y!==e[m+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Va;var Cs=class extends ni{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=eo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="color";var ul=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="number";var fl=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},To=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ni{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=eo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],p=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_f=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var jc=new We,yu=new H,vu=new H,Ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ra=new H,Pa=new Bi,Ui=new H,Eo=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Pa,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Pa,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ra,Pa,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Pa,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new H,Mu=new Et,Su=new Et,On=class extends Eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,Su),e.subVectors(Su,Mu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var c0=class extends Ao{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Ro=class extends Ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new c0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Po=class extends Eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},h0=class extends Ao{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new h0}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},u0=class extends Ar{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ur=-90,fr=1,Rr=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(ur,fr,t,e);s.layers=this.layers,this.add(s);let r=new On(ur,fr,t,e);r.layers=this.layers,this.add(r);let o=new On(ur,fr,t,e);o.layers=this.layers,this.add(o);let a=new On(ur,fr,t,e);a.layers=this.layers,this.add(a);let l=new On(ur,fr,t,e);l.layers=this.layers,this.add(l);let c=new On(ur,fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Y0="\\[\\]\\.:\\/",J1=new RegExp("["+Y0+"]","g"),J0="[^"+Y0+"]",Z1="[^"+Y0.replace("\\.","")+"]",$1=/((?:WC+[\/:])*)/.source.replace("WC",J0),K1=/(WCOD+)?/.source.replace("WCOD",Z1),Q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",J0),j1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",J0),t2=new RegExp("^"+$1+K1+Q1+j1+"$"),e2=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],f0=class{constructor(t,e,n){let s=n||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},rn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(J1,"")}static parseTrackName(t){let e=t2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(n)||Ia.includes(e.objectIndex)||Ia.includes(s)||Ia.includes(r)){be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=f0;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _5=new Float32Array(1);var bu=new We,d0=class{constructor(t,e,n=0,s=1/0){this.ray=new Ns(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bu),this}intersectObject(t,e=!0,n=[]){return p0(t,this,n,e),n.sort(Cu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)p0(t[s],this,n,e);return n.sort(Cu),n}};function Cu(i,t){return i.distance-t.distance}function p0(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)p0(r[o],t,e,!0)}}var m0=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=De(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(De(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var g0=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var x0=class extends gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Z0(i,t,e,n){let s=n2(n);switch(e){case F0:return i*t;case Ml:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case As:return i*t*2/s.components*s.byteLength;case bl:return i*t*2/s.components*s.byteLength;case O0:return i*t*3/s.components*s.byteLength;case Ci:return i*t*4/s.components*s.byteLength;case Cl:return i*t*4/s.components*s.byteLength;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:case El:return Math.max(i,16)*Math.max(t,8)/4;case wl:case Al:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Pl:case Ll:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:case Bo:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zl:case $l:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ql:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n2(i){switch(i){case Zn:case L0:return{byteLength:1,components:1};case Lr:case D0:case bi:return{byteLength:2,components:1};case yl:case vl:return{byteLength:2,components:4};case Si:case _l:case Wn:return{byteLength:4,components:1};case U0:case N0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function c2(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let m=0;for(let p=1;p<f.length;p++){let y=f[m],x=f[p];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++m,f[m]=x)}f.length=m+1;for(let p=0,y=f.length;p<y;p++){let x=f[p];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var h2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u2=`#ifdef USE_ALPHAHASH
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
#endif`,f2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g2=`#ifdef USE_AOMAP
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
#endif`,x2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_2=`#ifdef USE_BATCHING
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
#endif`,y2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b2=`#ifdef USE_IRIDESCENCE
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
#endif`,C2=`#ifdef USE_BUMPMAP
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
#endif`,w2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D2=`#define PI 3.141592653589793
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
} // validated`,U2=`vec3 transformedNormal = objectNormal;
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
#endif`,N2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z2="gl_FragColor = linearToOutputTexel( gl_FragColor );",k2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G2=`#ifdef USE_ENVMAP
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
#endif`,V2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H2=`#ifdef USE_ENVMAP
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
#endif`,W2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X2=`#ifdef USE_ENVMAP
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
#endif`,q2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$2=`#ifdef USE_GRADIENTMAP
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
}`,K2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e3=`#ifdef USE_ANISOTROPY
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
#endif`,n3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o3=`PhysicalMaterial material;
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
#endif`,a3=`uniform sampler2D dfgLUT;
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
}`,l3=`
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
#endif`,c3=`#if defined( RE_IndirectDiffuse )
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
#endif`,h3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y3=`#if defined( USE_POINTS_UV )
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
#endif`,v3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b3=`#if defined( USE_MORPHCOLORS )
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
#endif`,C3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w3=`#ifdef USE_MORPHTARGETS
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
#endif`,T3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L3=`#ifdef USE_NORMALMAP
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
#endif`,D3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J3=`float getShadowMask() {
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
}`,Z3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$3=`#ifdef USE_SKINNING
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
#endif`,K3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q3=`#ifdef USE_SKINNING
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
#endif`,j3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform float backgroundBlurriness;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,xp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Cp=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Ip=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:h2,alphahash_pars_fragment:u2,alphamap_fragment:f2,alphamap_pars_fragment:d2,alphatest_fragment:p2,alphatest_pars_fragment:m2,aomap_fragment:g2,aomap_pars_fragment:x2,batching_pars_vertex:_2,batching_vertex:y2,begin_vertex:v2,beginnormal_vertex:M2,bsdfs:S2,iridescence_fragment:b2,bumpmap_pars_fragment:C2,clipping_planes_fragment:w2,clipping_planes_pars_fragment:T2,clipping_planes_pars_vertex:A2,clipping_planes_vertex:E2,color_fragment:R2,color_pars_fragment:P2,color_pars_vertex:I2,color_vertex:L2,common:D2,defaultnormal_vertex:U2,displacementmap_pars_vertex:N2,displacementmap_vertex:F2,emissivemap_fragment:O2,emissivemap_pars_fragment:B2,colorspace_fragment:z2,colorspace_pars_fragment:k2,envmap_fragment:G2,envmap_common_pars_fragment:V2,envmap_pars_fragment:H2,envmap_pars_vertex:W2,envmap_physical_pars_fragment:e3,envmap_vertex:X2,fog_vertex:q2,fog_pars_vertex:Y2,fog_fragment:J2,fog_pars_fragment:Z2,gradientmap_pars_fragment:$2,lightmap_pars_fragment:K2,lights_lambert_fragment:Q2,lights_lambert_pars_fragment:j2,lights_pars_begin:t3,lights_toon_fragment:n3,lights_toon_pars_fragment:i3,lights_phong_fragment:s3,lights_phong_pars_fragment:r3,lights_physical_fragment:o3,lights_physical_pars_fragment:a3,lights_fragment_begin:l3,lights_fragment_maps:c3,lights_fragment_end:h3,lightprobes_pars_fragment:u3,logdepthbuf_fragment:f3,logdepthbuf_pars_fragment:d3,logdepthbuf_pars_vertex:p3,logdepthbuf_vertex:m3,map_fragment:g3,map_pars_fragment:x3,map_particle_fragment:_3,map_particle_pars_fragment:y3,metalnessmap_fragment:v3,metalnessmap_pars_fragment:M3,morphinstance_vertex:S3,morphcolor_vertex:b3,morphnormal_vertex:C3,morphtarget_pars_vertex:w3,morphtarget_vertex:T3,normal_fragment_begin:A3,normal_fragment_maps:E3,normal_pars_fragment:R3,normal_pars_vertex:P3,normal_vertex:I3,normalmap_pars_fragment:L3,clearcoat_normal_fragment_begin:D3,clearcoat_normal_fragment_maps:U3,clearcoat_pars_fragment:N3,iridescence_pars_fragment:F3,opaque_fragment:O3,packing:B3,premultiplied_alpha_fragment:z3,project_vertex:k3,dithering_fragment:G3,dithering_pars_fragment:V3,roughnessmap_fragment:H3,roughnessmap_pars_fragment:W3,shadowmap_pars_fragment:X3,shadowmap_pars_vertex:q3,shadowmap_vertex:Y3,shadowmask_pars_fragment:J3,skinbase_vertex:Z3,skinning_pars_vertex:$3,skinning_vertex:K3,skinnormal_vertex:Q3,specularmap_fragment:j3,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:op,uv_vertex:ap,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:fp,cube_vert:dp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distance_vert:xp,distance_frag:_p,equirect_vert:yp,equirect_frag:vp,linedashed_vert:Mp,linedashed_frag:Sp,meshbasic_vert:bp,meshbasic_frag:Cp,meshlambert_vert:wp,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:Ep,meshnormal_vert:Rp,meshnormal_frag:Pp,meshphong_vert:Ip,meshphong_frag:Lp,meshphysical_vert:Dp,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Op,points_frag:Bp,shadow_vert:zp,shadow_frag:kp,sprite_vert:Gp,sprite_frag:Vp},Ho=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ne(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:os});r.uniforms.tEquirect.value=e;let o=new Sn(s,r),a=e.minFilter;return e.minFilter===ks&&(e.minFilter=Vn),new Rr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new Sn(new Ne(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===as||t.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(i,t,e){return new Ho(i,{minFilter:ks,generateMipmaps:t,type:bi,colorSpace:no,depthBuffer:e})}function Nr(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:e,side:An,blending:os,depthTest:!1,depthWrite:!1})}function yf(i){return Nr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vf(i){return Nr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hp=256,Mf=256,Wp=512,Q0=class{constructor(t){this._cubeMapGenerator=new sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ko(6/r),16),Hp),a=Math.min(2*o,Mf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=rc(o,!1,!1),n.texture.minFilter=Vn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xp());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===as||t.mapping===Ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ko(s),Mf),Wp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xp(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Yt={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},qi={basic:{uniforms:Bn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Bn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Bn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Bn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Bn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ge(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Bn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Bn([Yt.points,Yt.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Bn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Bn([Yt.common,Yt.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Bn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Bn([Yt.sprite,Yt.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Bn([Yt.common,Yt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Bn([Yt.lights,Yt.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};qi.physical={uniforms:Bn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var nc={r:0,b:0,g:0},qp=new We,Gf=new Re;Gf.set(-1,0,0,0,1,0,0,0,1);function Yp(i,t,e,n,s,r){let o=new ge(0),a=s===!0?0:1,l,c,h=null,d=0,f=null,m=new WeakMap,p=null;function y(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let _=A.mapping;(_===as||_===Ts||_===Lo||_===Do)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=x(C):A=t.get(A)}return A}function x(C){let A=C.background,_=m.get(C);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(C,_));let E=C.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==E){let B=A.image;if(!(B&&(A.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;p===null&&(p=new Q0(i)),_.renderTarget=p.fromTexture(A,E,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(C){let A=!1,_=y(C);_===null?R(o,a):_&&_.isColor&&(R(_,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,A){let _=y(A);_&&_.isCubeTexture?(c===void 0&&(c=new Sn(new Ne(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ws(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,B,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gf),c.material.toneMapped=ke.getTransfer(_.colorSpace)!==Ze,(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Sn(new _n(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ws(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ke.getTransfer(_.colorSpace)!==Ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,A){C.getRGB(nc,q0(i)),e.buffers.color.setClear(nc.r,nc.g,nc.b,A,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,A=1){o.set(C),a=A,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,R(o,a)},render:g,addToRenderList:v,dispose:T}}function Jp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(L,Z,F,k,J){let st=!1,K=d(L,k,F,Z);r!==K&&(r=K,c(r.object)),st=m(L,k,F,J),st&&p(L,k,F,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,T(L,Z,F,k),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,Z,F,k){let J=k.wireframe===!0,st=n[Z.id];st===void 0&&(st={},n[Z.id]=st);let K=L.isInstancedMesh===!0?L.id:0,j=st[K];j===void 0&&(j={},st[K]=j);let b=j[F.id];b===void 0&&(b={},j[F.id]=b);let V=b[J];return V===void 0&&(V=f(l()),b[J]=V),V}function f(L){let Z=[],F=[],k=[];for(let J=0;J<e;J++)Z[J]=0,F[J]=0,k[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:F,attributeDivisors:k,object:L,attributes:{},index:null}}function m(L,Z,F,k){let J=r.attributes,st=Z.attributes,K=0,j=F.getAttributes();for(let b in j)if(j[b].location>=0){let Q=J[b],tt=st[b];if(tt===void 0&&(b==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),b==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),Q===void 0||Q.attribute!==tt||tt&&Q.data!==tt.data)return!0;K++}return r.attributesNum!==K||r.index!==k}function p(L,Z,F,k){let J={},st=Z.attributes,K=0,j=F.getAttributes();for(let b in j)if(j[b].location>=0){let Q=st[b];Q===void 0&&(b==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),b==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let tt={};tt.attribute=Q,Q&&Q.data&&(tt.data=Q.data),J[b]=tt,K++}r.attributes=J,r.attributesNum=K,r.index=k}function y(){let L=r.newAttributes;for(let Z=0,F=L.length;Z<F;Z++)L[Z]=0}function x(L){g(L,0)}function g(L,Z){let F=r.newAttributes,k=r.enabledAttributes,J=r.attributeDivisors;F[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),J[L]!==Z&&(i.vertexAttribDivisor(L,Z),J[L]=Z)}function v(){let L=r.newAttributes,Z=r.enabledAttributes;for(let F=0,k=Z.length;F<k;F++)Z[F]!==L[F]&&(i.disableVertexAttribArray(F),Z[F]=0)}function R(L,Z,F,k,J,st,K){K===!0?i.vertexAttribIPointer(L,Z,F,J,st):i.vertexAttribPointer(L,Z,F,k,J,st)}function T(L,Z,F,k){y();let J=k.attributes,st=F.getAttributes(),K=Z.defaultAttributeValues;for(let j in st){let b=st[j];if(b.location>=0){let V=J[j];if(V===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){let Q=V.normalized,tt=V.itemSize,it=t.get(V);if(it===void 0)continue;let z=it.buffer,rt=it.type,O=it.bytesPerElement,$=rt===i.INT||rt===i.UNSIGNED_INT||V.gpuType===_l;if(V.isInterleavedBufferAttribute){let ht=V.data,Tt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,re=V.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Ut=0;Ut<b.locationSize;Ut++)g(b.location+Ut,ht.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ut=0;Ut<b.locationSize;Ut++)x(b.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Ut=0;Ut<b.locationSize;Ut++)R(b.location+Ut,tt/b.locationSize,rt,Q,Tt*O,(re+tt/b.locationSize*Ut)*O,$)}else{if(V.isInstancedBufferAttribute){for(let ht=0;ht<b.locationSize;ht++)g(b.location+ht,V.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ht=0;ht<b.locationSize;ht++)x(b.location+ht);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ht=0;ht<b.locationSize;ht++)R(b.location+ht,tt/b.locationSize,rt,Q,tt*O,tt/b.locationSize*ht*O,$)}}else if(K!==void 0){let Q=K[j];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(b.location,Q);break;case 3:i.vertexAttrib3fv(b.location,Q);break;case 4:i.vertexAttrib4fv(b.location,Q);break;default:i.vertexAttrib1fv(b.location,Q)}}}}v()}function C(){B();for(let L in n){let Z=n[L];for(let F in Z){let k=Z[F];for(let J in k){let st=k[J];for(let K in st)h(st[K].object),delete st[K];delete k[J]}}delete n[L]}}function A(L){if(n[L.id]===void 0)return;let Z=n[L.id];for(let F in Z){let k=Z[F];for(let J in k){let st=k[J];for(let K in st)h(st[K].object),delete st[K];delete k[J]}}delete n[L.id]}function _(L){for(let Z in n){let F=n[Z];for(let k in F){let J=F[k];if(J[L.id]===void 0)continue;let st=J[L.id];for(let K in st)h(st[K].object),delete st[K];delete J[L.id]}}}function E(L){for(let Z in n){let F=n[Z],k=L.isInstancedMesh===!0?L.id:0,J=F[k];if(J!==void 0){for(let st in J){let K=J[st];for(let j in K)h(K[j].object),delete K[j];delete J[st]}delete F[k],Object.keys(F).length===0&&delete n[Z]}}}function B(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:x,disableUnusedAttributes:v}}function Zp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function $p(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ci&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==Wn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:v,maxVaryings:R,maxFragmentUniforms:T,maxSamples:C,samples:A}}function Kp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mi,a=new Re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let p=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,R=v*4,T=g.clippingState||null;l.value=T,T=h(p,f,R,m);for(let C=0;C!==R;++C)T[C]=e[C];g.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,p){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=l.value,p!==!0||x===null){let g=m+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<g)&&(x=new Float32Array(g));for(let R=0,T=m;R!==y;++R,T+=4)o.copy(d[R]).applyMatrix4(v,a),o.normal.toArray(x,T),x[T+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,x}}var Sf=256,Qp=3,jp=20,Vf=256,Hf=16,t4=3,e4=new H,n4=new ge,Ur=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=e4}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(n4));let x=new Rr(n,s,h);return x.position.copy(a),x.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sf,ko(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Ts?this._setSize(t.image.length===0?Sf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rc(t,!1,!1),n=Math.log2(t)-Qp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i4(),this._integrationMaterial=s4());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-t4)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Vf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=r4());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function i4(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vf}u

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
	`)}function s4(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function r4(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jp}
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
	`)}function o4(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?o(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Lo||m===Do)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Ho(p.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,p=m===Lo||m===Do,y=m===as||m===Ts;if(p||y){let x=e.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ur(i)),x=p?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let v=f.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Ur(i)),x=p?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function a(f,m){return m===Lo?f.mapping=as:m===Do&&(f.mapping=Ts),f}function l(f){let m=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&m++;return m===p}function c(f){let m=f.target;m.removeEventListener("dispose",c);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function a4(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function l4(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let x in y)t.update(y[x],i.ARRAY_BUFFER)}function d(p){let y=p.index,x=p.attributes.position,g=0;if(x===void 0)return;let v=y!==null?y.count:x.count-1,R=x.count>=65535?br:Sr,T=new R(Math.ceil(v/3)*6,1),C=T.array;if(y!==null){let _=y.array;g=y.version;for(let E=0,B=0;E<v;E+=3){let I=_[E+0],L=_[E+1],Z=_[E+2];C[B++]=I,C[B++]=L,C[B++]=L,C[B++]=Z,C[B++]=Z,C[B++]=I}}else{g=x.version;for(let _=0,E=0;_<v;_+=3){let B=_+0,I=_+1,L=_+2;C[E++]=B,C[E++]=I,C[E++]=I,C[E++]=L,C[E++]=L,C[E++]=B}}T.version=g;let A=r.get(p);A&&t.remove(A),r.set(p,T)}function f(p){let y=r.get(p);if(y){let x=p.index;x!==null&&y.version<x.version&&d(p)}else d(p);return r.get(p)}function m(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function c4(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let y=0;for(let x=0;x<m;x++)y+=f[x];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function h4(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:be("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function u4(i,t,e){let n=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let B=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",B)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],R=0;m===!0&&(R=1),p===!0&&(R=2),y===!0&&(R=3);let T=a.attributes.position.count*R,C=1;T>t.maxTextureSize&&(C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let A=new Float32Array(T*C*4*d),_=new ro(A,T,C,d);_.type=Wn,_.needsUpdate=!0;let E=R*4;for(let I=0;I<d;I++){let L=x[I],Z=g[I],F=v[I],k=T*C*4*I;for(let J=0;J<L.count;J++){let st=J*E;m===!0&&(s.fromBufferAttribute(L,J),A[k+st+0]=s.x,A[k+st+1]=s.y,A[k+st+2]=s.z,A[k+st+3]=0),p===!0&&(s.fromBufferAttribute(Z,J),A[k+st+4]=s.x,A[k+st+5]=s.y,A[k+st+6]=s.z,A[k+st+7]=0),y===!0&&(s.fromBufferAttribute(F,J),A[k+st+8]=s.x,A[k+st+9]=s.y,A[k+st+10]=s.z,A[k+st+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new Et(T,C)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let p=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function f4(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var d4={[C0]:"LINEAR_TONE_MAPPING",[w0]:"REINHARD_TONE_MAPPING",[T0]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[E0]:"AGX_TONE_MAPPING",[R0]:"NEUTRAL_TONE_MAPPING",[A0]:"CUSTOM_TONE_MAPPING"};function p4(i,t,e,n,s,r){let o=new jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new on;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let d=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Sn(h,d),m=new Po(-1,1,1,-1,0,1),p=null,y=null,x=!1,g,v=null,R=[],T=!1,C=performance.now();this.setSize=function(A,_){o.setSize(A,_),a!==null&&a.setSize(A,_),l!==null&&l.setSize(A,_);for(let E=0;E<R.length;E++){let B=R[E];B.setSize&&B.setSize(A,_)}},this.setEffects=function(A){R=A,T=R.length>0&&R[0].isRenderPass===!0;let _=o.width,E=o.height;R.length>0&&a===null&&(a=new jn(_,E,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new jn(_,E,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&R.some(I=>I.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&c===null&&(c=new is(_,E),r===!0&&(c.format=Wi,c.type=Gs)),o.dispose(),o.depthTexture=B?c:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let I=0;I<R.length;I++){let L=R[I];L.setSize&&L.setSize(_,E),B&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(A,_){if(x||A.toneMapping===Hi&&R.length===0)return!1;if(v=_,_!==null){let E=_.width,B=_.height;(o.width!==E||o.height!==B)&&this.setSize(E,B)}return T===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=Hi,!0},this.hasRenderPass=function(){return T},this.end=function(A){A.toneMapping=g,x=!0;let _=performance.now(),E=(_-C)/1e3;C=_;let B=o,I=a;for(let L=0;L<R.length;L++){let Z=R[L];Z.enabled!==!1&&(Z.render(A,I,B,E),Z.needsSwap!==!1&&(B=I,I=I===a?l:a))}if(p!==A.outputColorSpace||y!==A.toneMapping){p=A.outputColorSpace,y=A.toneMapping,d.defines={},ke.getTransfer(p)===Ze&&(d.defines.SRGB_TRANSFER="");let L=d4[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,A.setRenderTarget(v),A.render(f,m),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Wf=new Pn,Xf=new is(1,1),qf=new uo(1),Yf=new ro,Jf=new Xa,Zf=new co,bf=[],Cf=[],wf=new Float32Array(16),Tf=new Float32Array(9),Af=new Float32Array(4);function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=Cf[t];e===void 0&&(e=new Int32Array(t),Cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function x4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function _4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function y4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(bn(e,n))return;Af.set(n),i.uniformMatrix2fv(this.addr,!1,Af),Cn(e,n)}}function v4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(bn(e,n))return;Tf.set(n),i.uniformMatrix3fv(this.addr,!1,Tf),Cn(e,n)}}function M4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(bn(e,n))return;wf.set(n),i.uniformMatrix4fv(this.addr,!1,wf),Cn(e,n)}}function S4(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function C4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function w4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function T4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function E4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function R4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function lc(i){return i.version===0&&(i.compareFunction=k0,i.needsUpdate=!0),i}function P4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(Xf):r=Wf,e.setTexture2D(t||r,s)}function I4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jf,s)}function L4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(qf):r=Zf,e.setTextureCube(t||r,s)}function D4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function U4(i){switch(i){case 5126:return m4;case 35664:return g4;case 35665:return x4;case 35666:return _4;case 35674:return y4;case 35675:return v4;case 35676:return M4;case 5124:case 35670:return S4;case 35667:case 35671:return b4;case 35668:case 35672:return C4;case 35669:case 35673:return w4;case 5125:return T4;case 36294:return A4;case 36295:return E4;case 36296:return R4;case 35678:case 36198:case 36298:case 36306:case 35682:return P4;case 35679:case 36299:case 36307:return I4;case 35680:case 36300:case 36308:case 36293:return L4;case 36289:case 36303:case 36311:case 36292:return D4}}function N4(i,t){i.uniform1fv(this.addr,t)}function F4(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function O4(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function B4(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function z4(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function k4(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G4(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V4(i,t){i.uniform1iv(this.addr,t)}function H4(i,t){i.uniform2iv(this.addr,t)}function W4(i,t){i.uniform3iv(this.addr,t)}function X4(i,t){i.uniform4iv(this.addr,t)}function q4(i,t){i.uniform1uiv(this.addr,t)}function Y4(i,t){i.uniform2uiv(this.addr,t)}function J4(i,t){i.uniform3uiv(this.addr,t)}function Z4(i,t){i.uniform4uiv(this.addr,t)}function $4(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lc(Xf):o=Wf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function K4(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jf,r[o])}function Q4(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lc(qf):o=Zf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function j4(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yf,r[o])}function tm(i){switch(i){case 5126:return N4;case 35664:return F4;case 35665:return O4;case 35666:return B4;case 35674:return z4;case 35675:return k4;case 35676:return G4;case 5124:case 35670:return V4;case 35667:case 35671:return H4;case 35668:case 35672:return W4;case 35669:case 35673:return X4;case 5125:return q4;case 36294:return Y4;case 36295:return J4;case 36296:return Z4;case 35678:case 36198:case 36298:case 36306:case 35682:return $4;case 35679:case 36299:case 36307:return K4;case 35680:case 36300:case 36308:case 36293:return Q4;case 36289:case 36303:case 36311:case 36292:return j4}}var j0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U4(e.type)}},th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tm(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},$0=/(\w+)(\])?(\[|\.)?/g;function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function em(i,t,e){let n=i.name,s=n.length;for($0.lastIndex=0;;){let r=$0.exec(n),o=$0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ef(e,c===void 0?new j0(a,i,t):new th(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new eh(a),Ef(e,d)),e=d}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);em(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Rf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var nm=37297,im=0;function sm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Pf=new Re;function rm(i){ke._getMatrix(Pf,ke.workingColorSpace,i);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+sm(i.getShaderSource(t),a)}else return r}function om(i,t){let e=rm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var am={[C0]:"Linear",[w0]:"Reinhard",[T0]:"Cineon",[Io]:"ACESFilmic",[E0]:"AgX",[R0]:"Neutral",[A0]:"Custom"};function lm(i,t){let e=am[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new H;function cm(){ke.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function um(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vo(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(dm,pm)}function pm(i,t){let e=Oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nh(e)}var mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(mm,gm)}function gm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var xm={[Os]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function _m(i){return xm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ym={[Ts]:"ENVMAP_MODE_REFRACTION"};function vm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ym[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mm={[b0]:"ENVMAP_BLENDING_MULTIPLY",[qu]:"ENVMAP_BLENDING_MIX",[Yu]:"ENVMAP_BLENDING_ADD"};function Sm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mm[i.combine]||"ENVMAP_BLENDING_NONE"}function bm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_m(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vm(e),d=Sm(e),f=hm(e),m=um(r),p=s.createProgram(),y,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vo).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Vo).join(`
`),x.length>0&&(x+=`
`)):(y=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),x=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?Oe.tonemapping_pars_fragment:"",e.toneMapping!==Hi?lm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,om("linearToOutputTexel",e.outputColorSpace),cm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vo).join(`
`)),o=nh(o),o=Lf(o,e),o=Df(o,e),a=nh(a),a=Lf(a,e),a=Df(a,e),o=Uf(o),a=Uf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",e.glslVersion===G0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===G0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=g+y+o,R=g+x+a,T=Rf(s,s.VERTEX_SHADER,v),C=Rf(s,s.FRAGMENT_SHADER,R);s.attachShader(p,T),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(I){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",Z=s.getShaderInfoLog(T)||"",F=s.getShaderInfoLog(C)||"",k=L.trim(),J=Z.trim(),st=F.trim(),K=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,C);else{let b=If(s,T,"vertex"),V=If(s,C,"fragment");be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+b+`
`+V)}else k!==""?ve("WebGLProgram: Program Info Log:",k):(J===""||st==="")&&(j=!1);j&&(I.diagnostics={runnable:K,programLog:k,vertexShader:{log:J,prefix:y},fragmentShader:{log:st,prefix:x}})}s.deleteShader(T),s.deleteShader(C),_=new Dr(s,p),E=fm(s,p)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,nm)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=im++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=C,this}var Cm=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sh(t),e.set(t,n)),n}},sh=class{constructor(t){this.id=Cm++,this.code=t,this.usedTimes=0}};function wm(i){return i===As||i===Bo||i===zo}function Tm(i,t,e,n,s,r){let o=new yr,a=new ih,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,B,I,L,Z){let F=I.fog,k=L.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,st=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,K=t.get(_.envMap||J,st),j=f[_.type],b=n.precision;_.precision!==null&&(b=n.getMaxPrecision(_.precision),b!==_.precision&&ve("WebGLProgram.getParameters:",_.precision,"not supported, using",b,"instead."));let V=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Q=V!==void 0?V.length:0,tt=0;k.morphAttributes.position!==void 0&&(tt=1),k.morphAttributes.normal!==void 0&&(tt=2),k.morphAttributes.color!==void 0&&(tt=3);let it,z,rt,O;if(j){let zt=qi[j];it=zt.vertexShader,z=zt.fragmentShader}else{it=_.vertexShader,z=_.fragmentShader;let zt=a.getVertexShaderStage(_),Me=a.getFragmentShaderStage(_);a.update(_,zt,Me),rt=zt.id,O=Me.id}let $=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),Tt=L.isInstancedMesh===!0,re=L.isBatchedMesh===!0,Ut=!!_.map,jt=!!_.matcap,Ae=!!K,N=Ae&&K.isPMREMTexture===!0,at=!!_.aoMap,et=!!_.lightMap,yt=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,Bt=!!_.displacementMap,Dt=!!_.emissiveMap,pe=!!_.metalnessMap,ie=!!_.roughnessMap,xe=_.anisotropy>0,G=_.clearcoat>0,Be=_.diffuseRoughness>0,_e=_.dispersion>0,Pe=_.retroreflectivity>0,wt=_.iridescence>0,Xe=_.sheen>0,ae=_.transmission>0,ce=xe&&!!_.anisotropyMap,P=G&&!!_.clearcoatMap,S=G&&!!_.clearcoatNormalMap,W=G&&!!_.clearcoatRoughnessMap,xt=Be&&!!_.diffuseRoughnessMap,ut=wt&&!!_.iridescenceMap,bt=wt&&!!_.iridescenceThicknessMap,At=Xe&&!!_.sheenColorMap,pt=Xe&&!!_.sheenRoughnessMap,mt=!!_.specularMap,It=!!_.specularColorMap,Jt=!!_.specularIntensityMap,U=ae&&!!_.transmissionMap,dt=ae&&!!_.thicknessMap,Ct=!!_.gradientMap,Rt=!!_.alphaMap,Ft=_.alphaTest>0,Vt=!!_.alphaHash,le=!!_.extensions,Mt=Hi;_.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Ce=N?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Kt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:it,fragmentShader:z,defines:_.defines,customVertexShaderID:rt,customFragmentShaderID:O,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:b,batching:re,batchingColor:re&&L._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&L.instanceColor!==null,instancingMorph:Tt&&L.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ut,matcap:jt,envMap:Ae,envMapMode:Ae&&K.mapping,envMapPMREM:N,envMapMaxLod:N?Ce.length-1:null,envMapSize:N?Ce[0].width:null,aoMap:at,lightMap:et,bumpMap:yt,normalMap:gt,displacementMap:Bt,emissiveMap:Dt,normalMapObjectSpace:gt&&_.normalMapType===$u,normalMapTangentSpace:gt&&_.normalMapType===ec,packedNormalMap:gt&&_.normalMapType===ec&&wm(_.normalMap.format),metalnessMap:pe,roughnessMap:ie,anisotropy:xe,anisotropyMap:ce,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Be,diffuseRoughnessMap:xt,dispersion:_e,retroreflection:Pe,iridescence:wt,iridescenceMap:ut,iridescenceThicknessMap:bt,sheen:Xe,sheenColorMap:At,sheenRoughnessMap:pt,specularMap:mt,specularColorMap:It,specularIntensityMap:Jt,transmission:ae,transmissionMap:U,thicknessMap:dt,gradientMap:Ct,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Ft,alphaHash:Vt,combine:_.combine,mapUv:Ut&&m(_.map.channel),aoMapUv:at&&m(_.aoMap.channel),lightMapUv:et&&m(_.lightMap.channel),bumpMapUv:yt&&m(_.bumpMap.channel),normalMapUv:gt&&m(_.normalMap.channel),displacementMapUv:Bt&&m(_.displacementMap.channel),emissiveMapUv:Dt&&m(_.emissiveMap.channel),metalnessMapUv:pe&&m(_.metalnessMap.channel),roughnessMapUv:ie&&m(_.roughnessMap.channel),anisotropyMapUv:ce&&m(_.anisotropyMap.channel),clearcoatMapUv:P&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:pt&&m(_.sheenRoughnessMap.channel),specularMapUv:mt&&m(_.specularMap.channel),specularColorMapUv:It&&m(_.specularColorMap.channel),specularIntensityMapUv:Jt&&m(_.specularIntensityMap.channel),transmissionMapUv:U&&m(_.transmissionMap.channel),thicknessMapUv:dt&&m(_.thicknessMap.channel),alphaMapUv:Rt&&m(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(gt||xe),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Ut||Rt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:tt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Ut&&_.map.isVideoTexture===!0&&ke.getTransfer(_.map.colorSpace)===Ze,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&ke.getTransfer(_.emissiveMap.colorSpace)===Ze,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:le&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&_.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function y(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)E.push(B),E.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(x(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function x(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let E=f[_.type],B;if(E){let I=qi[E];B=gf.clone(I.uniforms)}else B=_.uniforms;return B}function R(_,E){let B=h.get(E);return B!==void 0?++B.usedTimes:(B=new bm(i,E,_,s),c.push(B),h.set(E,B)),B}function T(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function C(_){a.remove(_)}function A(){a.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:A}}function Am(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Em(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Of(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,p,y,x,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:m,material:p,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=m,v.material=p,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=x,v.group=g),t++,v}function l(f,m,p,y,x,g,v){v.reversedDepth===!0&&(x=-x);let R=a(f,m,p,y,x,g);p.transmission>0?n.push(R):p.transparent===!0?s.push(R):e.push(R)}function c(f,m,p,y,x,g){let v=a(f,m,p,y,x,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,m){e.length>1&&e.sort(f||Em),n.length>1&&n.sort(m||Ff),s.length>1&&s.sort(m||Ff)}function d(){for(let f=t,m=i.length;f<m;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Rm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Of,i.set(n,[o])):s>=r.length?(o=new Of,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new ge};break;case"SpotLight":e={position:new H,direction:new H,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Im(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lm=0;function Dm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Um(i){let t=new Pm,e=Im(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new We,o=new We;function a(c){let h=0,d=0,f=0,m=0,p=0,y=0,x=0,g=0,v=0,R=0,T=0,C=0,A=0,_=0,E=0,B=0;c.sort(Dm);for(let L=0,Z=c.length;L<Z;L++){let F=c[L],k=F.color,J=F.intensity,st=F.distance,K=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===As?K=F.shadow.map.texture:K=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=k.r*J,d+=k.g*J,f+=k.b*J;else if(F.isSunLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let b=F.shadow,V=e.get(F);V.shadowIntensity=b.intensity,V.shadowBias=b.bias,V.shadowNormalBias=b.normalBias,V.shadowRadius=b.radius,V.shadowMapSize.copy(b.mapSize).multiply(b.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=K;let Q=b.getViewportCount();for(let tt=0;tt<Q;tt++)n.sunShadowMatrix[y+tt]=b.getMatrix(tt),n.sunShadowCascade[y+tt]=b._cascadeData[tt];y+=Q,p++}n.sun[m]=j,m++}else if(F.isDirectionalLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let b=F.shadow,V=e.get(F);V.shadowIntensity=b.intensity,V.shadowBias=b.bias,V.shadowNormalBias=b.normalBias,V.shadowRadius=b.radius,V.shadowMapSize=b.mapSize,n.directionalShadow[x]=V,n.directionalShadowMap[x]=K,n.directionalShadowMatrix[x]=F.shadow.matrix,C++}n.directional[x]=j,x++}else if(F.isSpotLight){let j=t.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(k).multiplyScalar(J),j.distance=st,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,n.spot[v]=j;let b=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,b.updateMatrices(F),F.castShadow&&B++),n.spotLightMatrix[v]=b.matrix,F.castShadow){let V=e.get(F);V.shadowIntensity=b.intensity,V.shadowBias=b.bias,V.shadowNormalBias=b.normalBias,V.shadowRadius=b.radius,V.shadowMapSize=b.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=K,_++}v++}else if(F.isRectAreaLight){let j=t.get(F);j.color.copy(k).multiplyScalar(J),j.halfWidth.set(F.width*.5,0,0),j.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=j,R++}else if(F.isPointLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){let b=F.shadow,V=e.get(F);V.shadowIntensity=b.intensity,V.shadowBias=b.bias,V.shadowNormalBias=b.normalBias,V.shadowRadius=b.radius,V.shadowMapSize=b.mapSize,V.shadowCameraNear=b.camera.near,V.shadowCameraFar=b.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=F.shadow.matrix,A++}n.point[g]=j,g++}else if(F.isHemisphereLight){let j=t.get(F);j.skyColor.copy(F.color).multiplyScalar(J),j.groundColor.copy(F.groundColor).multiplyScalar(J),n.hemi[T]=j,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.sunLength!==m||I.directionalLength!==x||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==R||I.hemiLength!==T||I.numSunShadows!==p||I.numDirectionalShadows!==C||I.numPointShadows!==A||I.numSpotShadows!==_||I.numSpotMaps!==E)&&(n.sun.length=m,n.directional.length=x,n.spot.length=v,n.rectArea.length=R,n.point.length=g,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-B,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=B,I.sunLength=m,I.directionalLength=x,I.pointLength=g,I.spotLength=v,I.rectAreaLength=R,I.hemiLength=T,I.numSunShadows=p,I.numDirectionalShadows=C,I.numPointShadows=A,I.numSpotShadows=_,I.numSpotMaps=E,n.version=Lm++)}function l(c,h){let d=0,f=0,m=0,p=0,y=0,x=0,g=h.matrixWorldInverse;for(let v=0,R=c.length;v<R;v++){let T=c[v];if(T.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),d++}else if(T.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(T.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),y++}else if(T.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(g),m++}else if(T.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Bf(i){let t=new Um(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Nm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bf(i),t.set(s,[a])):r>=o.length?(a=new Bf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Om=`uniform sampler2D shadow_pass;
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
}`,Bm=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],zm=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],zf=new We,Go=new H,K0=new H;function km(i,t,e){let n=new vs,s=new Et,r=new Et,o=new en,a=new sl,l=new rl,c={},h=e.maxTextureSize,d={[Mi]:An,[An]:Mi,[In]:In},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Fm,fragmentShader:Om}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let p=new on;p.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Sn(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let g=this.type;this.render=function(A,_,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===Au&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let B=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(os),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let F=g!==this.type;F&&_.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(J=>J.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,J=A.length;k<J;k++){let st=A[k],K=st.shadow;if(K===void 0){ve("WebGLShadowMap:",st,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let j=K.getFrameExtents();s.multiply(j),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,K.mapSize.y=r.y));let b=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=b,K.map===null||F===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Pr){if(st.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new jn(s.x,s.y,{format:As,type:bi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),K.map.texture.name=st.name+".shadowMap",K.map.depthTexture=new is(s.x,s.y,Wn),K.map.depthTexture.name=st.name+".shadowMapDepth",K.map.depthTexture.format=Oi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=cn,K.map.depthTexture.magFilter=cn}else st.isPointLight?(K.map=new Ho(s.x),K.map.depthTexture=new uo(s.x,Si)):(K.map=new jn(s.x,s.y),K.map.depthTexture=new is(s.x,s.y,Si)),K.map.depthTexture.name=st.name+".shadowMap",K.map.depthTexture.format=Oi,this.type===Os?(K.map.depthTexture.compareFunction=b?z0:B0,K.map.depthTexture.minFilter=Vn,K.map.depthTexture.magFilter=Vn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=cn,K.map.depthTexture.magFilter=cn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let V=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();st.isPointLight!==!0&&K.updateMatrices(st,E);let Q=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:E.layers;for(let tt=0;tt<V;tt++){let it=K.getCamera(tt);if(st.isPointLight){let z=K.camera,rt=K.matrix,O=st.distance||z.far;O!==z.far&&(z.far=O,z.updateProjectionMatrix()),Go.setFromMatrixPosition(st.matrixWorld),z.position.copy(Go),K0.copy(z.position),K0.add(Bm[tt]),z.up.copy(zm[tt]),z.lookAt(K0),z.updateMatrixWorld(),rt.makeTranslation(-Go.x,-Go.y,-Go.z),zf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K._frustum.setFromProjectionMatrix(zf,z.coordinateSystem,z.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(K.map),i.clear());let z=K.getViewport(tt);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),Z.viewport(o)}n=K.getFrustum(tt),T(_,E,it,st,Q,this.type)}K.isPointLightShadow!==!0&&this.type===Pr&&v(K,E),K.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(B,I,L)};function v(A,_){let E=t.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new jn(s.x,s.y,{format:As,type:bi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,E,f,y,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,E,m,y,null)}function R(A,_,E,B){let I=null,L=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)I=L;else if(I=E.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let Z=I.uuid,F=_.uuid,k=c[Z];k===void 0&&(k={},c[Z]=k);let J=k[F];J===void 0&&(J=I.clone(),k[F]=J,_.addEventListener("dispose",C)),I=J}if(I.visible=_.visible,I.wireframe=_.wireframe,B===Pr?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let Z=i.properties.get(I);Z.light=E}return I}function T(A,_,E,B,I,L){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===Pr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let k=t.update(A),J=A.material;if(Array.isArray(J)){let st=k.groups;for(let K=0,j=st.length;K<j;K++){let b=st[K],V=J[b.materialIndex];if(V&&V.visible){let Q=R(A,V,B,L);A.onBeforeShadow(i,A,_,E,k,Q,b),i.renderBufferDirect(E,null,k,Q,A,b),A.onAfterShadow(i,A,_,E,k,Q,b)}}}else if(J.visible){let st=R(A,J,B,L);A.onBeforeShadow(i,A,_,E,k,st,null),i.renderBufferDirect(E,null,k,st,A,null),A.onAfterShadow(i,A,_,E,k,st,null)}}let F=A.children;for(let k=0,J=F.length;k<J;k++)T(F[k],_,E,B,I,L)}function C(A){A.target.removeEventListener("dispose",C);for(let E in c){let B=c[E],I=A.target.uuid;I in B&&(B[I].dispose(),delete B[I])}}}function Gm(i,t){function e(){let U=!1,dt=new en,Ct=null,Rt=new en(0,0,0,0);return{setMask:function(Ft){Ct!==Ft&&!U&&(i.colorMask(Ft,Ft,Ft,Ft),Ct=Ft)},setLocked:function(Ft){U=Ft},setClear:function(Ft,Vt,le,Mt,Ce){Ce===!0&&(Ft*=Mt,Vt*=Mt,le*=Mt),dt.set(Ft,Vt,le,Mt),Rt.equals(dt)===!1&&(i.clearColor(Ft,Vt,le,Mt),Rt.copy(dt))},reset:function(){U=!1,Ct=null,Rt.set(-1,0,0,0)}}}function n(){let U=!1,dt=!1,Ct=null,Rt=null,Ft=null;return{setReversed:function(Vt){if(dt!==Vt){let le=t.get("EXT_clip_control");Vt?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),dt=Vt;let Mt=Ft;Ft=null,this.setClear(Mt)}},getReversed:function(){return dt},setTest:function(Vt){Vt?ht(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(Vt){Ct!==Vt&&!U&&(i.depthMask(Vt),Ct=Vt)},setFunc:function(Vt){if(dt&&(Vt=lf[Vt]),Rt!==Vt){switch(Vt){case Ua:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Vt}},setLocked:function(Vt){U=Vt},setClear:function(Vt){Ft!==Vt&&(Ft=Vt,dt&&(Vt=1-Vt),i.clearDepth(Vt))},reset:function(){U=!1,Ct=null,Rt=null,Ft=null,dt=!1}}}function s(){let U=!1,dt=null,Ct=null,Rt=null,Ft=null,Vt=null,le=null,Mt=null,Ce=null;return{setTest:function(Kt){U||(Kt?ht(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Kt){dt!==Kt&&!U&&(i.stencilMask(Kt),dt=Kt)},setFunc:function(Kt,zt,Me){(Ct!==Kt||Rt!==zt||Ft!==Me)&&(i.stencilFunc(Kt,zt,Me),Ct=Kt,Rt=zt,Ft=Me)},setOp:function(Kt,zt,Me){(Vt!==Kt||le!==zt||Mt!==Me)&&(i.stencilOp(Kt,zt,Me),Vt=Kt,le=zt,Mt=Me)},setLocked:function(Kt){U=Kt},setClear:function(Kt){Ce!==Kt&&(i.clearStencil(Kt),Ce=Kt)},reset:function(){U=!1,dt=null,Ct=null,Rt=null,Ft=null,Vt=null,le=null,Mt=null,Ce=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},m=new WeakMap,p=[],y=null,x=!1,g=null,v=null,R=null,T=null,C=null,A=null,_=null,E=new ge(0,0,0),B=0,I=!1,L=null,Z=null,F=null,k=null,J=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,j=0,b=i.getParameter(i.VERSION);b.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(b)[1]),K=j>=1):b.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),K=j>=2);let V=null,Q={},tt=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),z=new en().fromArray(tt),rt=new en().fromArray(it);function O(U,dt,Ct,Rt){let Ft=new Uint8Array(4),Vt=i.createTexture();i.bindTexture(U,Vt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<Ct;le++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(dt+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Vt}let $={};$[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(pr),gt(!1),Bt(_0),ht(i.CULL_FACE),et(os);function ht(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Tt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function re(U,dt){return U===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===dt&&f[i.READ_FRAMEBUFFER]===dt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,dt),f[i.DRAW_FRAMEBUFFER]=dt,f[i.READ_FRAMEBUFFER]=dt,!0):f[U]===dt?!1:(i.bindFramebuffer(U,dt),f[U]=dt,!0)}function Ut(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),f[U]||null}function jt(U,dt){let Ct=p,Rt=!1;if(U){Ct=m.get(dt),Ct===void 0&&(Ct=[],m.set(dt,Ct));let Ft=U.textures;if(Ct.length!==Ft.length||Ct[0]!==i.COLOR_ATTACHMENT0){for(let Vt=0,le=Ft.length;Vt<le;Vt++)Ct[Vt]=i.COLOR_ATTACHMENT0+Vt;Ct.length=Ft.length,Rt=!0}}else Ct[0]!==i.BACK&&(Ct[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(Ct)}function Ae(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let N={[zs]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};N[Iu]=i.MIN,N[Lu]=i.MAX;let at={[Du]:i.ZERO,[Uu]:i.ONE,[Nu]:i.SRC_COLOR,[M0]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[S0]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Xu]:i.ONE_MINUS_CONSTANT_ALPHA};function et(U,dt,Ct,Rt,Ft,Vt,le,Mt,Ce,Kt){if(U===os){x===!0&&(Tt(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),U!==Eu){if(U!==g||Kt!==I){if((v!==zs||C!==zs)&&(i.blendEquation(i.FUNC_ADD),v=zs,C=zs),Kt)switch(U){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bs:i.blendFunc(i.ONE,i.ONE);break;case y0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case v0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:be("WebGLState: Invalid blending: ",U);break}else switch(U){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case y0:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case v0:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",U);break}R=null,T=null,A=null,_=null,E.set(0,0,0),B=0,g=U,I=Kt}return}Ft=Ft||dt,Vt=Vt||Ct,le=le||Rt,(dt!==v||Ft!==C)&&(i.blendEquationSeparate(N[dt],N[Ft]),v=dt,C=Ft),(Ct!==R||Rt!==T||Vt!==A||le!==_)&&(i.blendFuncSeparate(at[Ct],at[Rt],at[Vt],at[le]),R=Ct,T=Rt,A=Vt,_=le),(Mt.equals(E)===!1||Ce!==B)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Ce),E.copy(Mt),B=Ce),g=U,I=!1}function yt(U,dt){U.side===In?Tt(i.CULL_FACE):ht(i.CULL_FACE);let Ct=U.side===An;dt&&(Ct=!Ct),gt(Ct),U.blending===Ir&&U.transparent===!1?et(os):et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Rt=U.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Bt(U){U!==wu?(ht(i.CULL_FACE),U!==Z&&(U===_0?i.cullFace(i.BACK):U===Tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),Z=U}function Dt(U){U!==F&&(K&&i.lineWidth(U),F=U)}function pe(U,dt,Ct){U?(ht(i.POLYGON_OFFSET_FILL),(k!==dt||J!==Ct)&&(k=dt,J=Ct,o.getReversed()&&(dt=-dt,Ct=-Ct),i.polygonOffset(dt,Ct))):Tt(i.POLYGON_OFFSET_FILL)}function ie(U){U?ht(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function xe(U){U===void 0&&(U=i.TEXTURE0+st-1),V!==U&&(i.activeTexture(U),V=U)}function G(U,dt,Ct){Ct===void 0&&(V===null?Ct=i.TEXTURE0+st-1:Ct=V);let Rt=Q[Ct];Rt===void 0&&(Rt={type:void 0,texture:void 0},Q[Ct]=Rt),(Rt.type!==U||Rt.texture!==dt)&&(V!==Ct&&(i.activeTexture(Ct),V=Ct),i.bindTexture(U,dt||$[U]),Rt.type=U,Rt.texture=dt)}function Be(){let U=Q[V];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function wt(){try{i.texSubImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function P(){try{i.texStorage2D(...arguments)}catch(U){be("WebGLState:",U)}}function S(){try{i.texStorage3D(...arguments)}catch(U){be("WebGLState:",U)}}function W(){try{i.texImage2D(...arguments)}catch(U){be("WebGLState:",U)}}function xt(){try{i.texImage3D(...arguments)}catch(U){be("WebGLState:",U)}}function ut(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function bt(U,dt){d[U]!==dt&&(i.pixelStorei(U,dt),d[U]=dt)}function At(U){z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),z.copy(U))}function pt(U){rt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),rt.copy(U))}function mt(U,dt){let Ct=c.get(dt);Ct===void 0&&(Ct=new WeakMap,c.set(dt,Ct));let Rt=Ct.get(U);Rt===void 0&&(Rt=i.getUniformBlockIndex(dt,U.name),i.uniformBlockBinding(dt,Rt,Rt),Ct.set(U,Rt))}function It(U,dt,Ct){let Ft=c.get(dt).get(U);l[Ft]!==Ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,Ct),l[Ft]=Ct)}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,Q={},f={},l={},m=new WeakMap,p=[],y=null,x=!1,g=null,v=null,R=null,T=null,C=null,A=null,_=null,E=new ge(0,0,0),B=0,I=!1,L=null,Z=null,F=null,k=null,J=null,z.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:Tt,bindFramebuffer:re,getBoundFramebuffer:Ut,drawBuffers:jt,useProgram:Ae,setBlending:et,setMaterial:yt,setFlipSided:gt,setCullFace:Bt,setLineWidth:Dt,setPolygonOffset:pe,setScissorTest:ie,activeTexture:xe,bindTexture:G,unbindTexture:Be,compressedTexImage2D:_e,compressedTexImage3D:Pe,texImage2D:W,texImage3D:xt,pixelStorei:bt,getParameter:ut,updateUBOMapping:mt,uniformBlockBinding:It,texStorage2D:P,texStorage3D:S,texSubImage2D:wt,texSubImage3D:Xe,compressedTexSubImage2D:ae,compressedTexSubImage3D:ce,scissor:At,viewport:pt,reset:Jt}}function Vm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,d=new Set,f,m=new WeakMap,p=new Set,y=new FinalizationRegistry(P=>p.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return x?new OffscreenCanvas(P,S):so("canvas")}function v(P,S,W){let xt=1,ut=ce(P);if((ut.width>W||ut.height>W)&&(xt=W/Math.max(ut.width,ut.height)),xt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let bt=Math.floor(xt*ut.width),At=Math.floor(xt*ut.height);f===void 0&&(f=g(bt,At));let pt=S?g(bt,At):f;return pt.width=bt,pt.height=At,pt.getContext("2d").drawImage(P,0,0,bt,At),ve("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+bt+"x"+At+")."),pt}else return"data"in P&&ve("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function R(P){return P.type===Wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function T(P){i.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,S,W,xt,ut,bt=!1){if(P!==null){if(i[P]!==void 0)return i[P];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let At;xt&&(At=t.get("EXT_texture_norm16"),At||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=S;if(S===i.RED&&(W===i.FLOAT&&(pt=i.R32F),W===i.HALF_FLOAT&&(pt=i.R16F),W===i.UNSIGNED_BYTE&&(pt=i.R8),W===i.UNSIGNED_SHORT&&At&&(pt=At.R16_EXT),W===i.SHORT&&At&&(pt=At.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(pt=i.R8UI),W===i.UNSIGNED_SHORT&&(pt=i.R16UI),W===i.UNSIGNED_INT&&(pt=i.R32UI),W===i.BYTE&&(pt=i.R8I),W===i.SHORT&&(pt=i.R16I),W===i.INT&&(pt=i.R32I)),S===i.RG&&(W===i.FLOAT&&(pt=i.RG32F),W===i.HALF_FLOAT&&(pt=i.RG16F),W===i.UNSIGNED_BYTE&&(pt=i.RG8),W===i.UNSIGNED_SHORT&&At&&(pt=At.RG16_EXT),W===i.SHORT&&At&&(pt=At.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(pt=i.RG8UI),W===i.UNSIGNED_SHORT&&(pt=i.RG16UI),W===i.UNSIGNED_INT&&(pt=i.RG32UI),W===i.BYTE&&(pt=i.RG8I),W===i.SHORT&&(pt=i.RG16I),W===i.INT&&(pt=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),W===i.UNSIGNED_INT&&(pt=i.RGB32UI),W===i.BYTE&&(pt=i.RGB8I),W===i.SHORT&&(pt=i.RGB16I),W===i.INT&&(pt=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),W===i.UNSIGNED_INT&&(pt=i.RGBA32UI),W===i.BYTE&&(pt=i.RGBA8I),W===i.SHORT&&(pt=i.RGBA16I),W===i.INT&&(pt=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&At&&(pt=At.RGB16_EXT),W===i.SHORT&&At&&(pt=At.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(pt=i.R11F_G11F_B10F)),S===i.RGBA){let mt=bt?io:ke.getTransfer(ut);W===i.FLOAT&&(pt=i.RGBA32F),W===i.HALF_FLOAT&&(pt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(pt=mt===Ze?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&At&&(pt=At.RGBA16_EXT),W===i.SHORT&&At&&(pt=At.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function _(P,S){let W;return P?S===null||S===Si||S===Gs?W=i.DEPTH24_STENCIL8:S===Wn?W=i.DEPTH32F_STENCIL8:S===Lr&&(W=i.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Si||S===Gs?W=i.DEPTH_COMPONENT24:S===Wn?W=i.DEPTH_COMPONENT32F:S===Lr&&(W=i.DEPTH_COMPONENT16),W}function E(P,S){return R(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function B(P){let S=new WeakRef(P);n.get(P).__ref=S,p.add(S),y.register(P,S,S)}function I(P){let S=n.get(P).__ref;S!==void 0&&(p.delete(S),y.unregister(S))}function L(P){F(P.target)}function Z(P){k(P.target)}function F(P){P.removeEventListener("dispose",L),I(P),st(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function k(P){P.removeEventListener("dispose",Z),I(P),j(P)}function J(){for(let P of p){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):F(S))}p.clear(),d.clear()}function st(P){let S=n.get(P);if(S.__webglInit===void 0)return;let W=P.source,xt=m.get(W);if(xt){let ut=xt[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&K(P),Object.keys(xt).length===0&&m.delete(W)}n.remove(P)}function K(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let W=P.source,xt=m.get(W);delete xt[S.__cacheKey],o.memory.textures--}function j(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&F(W),P.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(S.__webglFramebuffer[ut]))for(let bt=0;bt<S.__webglFramebuffer[ut].length;bt++)i.deleteFramebuffer(S.__webglFramebuffer[ut][bt]);else i.deleteFramebuffer(S.__webglFramebuffer[ut]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ut])}else{if(Array.isArray(S.__webglFramebuffer))for(let ut=0;ut<S.__webglFramebuffer.length;ut++)i.deleteFramebuffer(S.__webglFramebuffer[ut]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ut=0;ut<S.__webglColorRenderbuffer.length;ut++)S.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ut]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let xt=P.textures;for(let ut=0,bt=xt.length;ut<bt;ut++){let At=n.get(xt[ut]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(xt[ut])}n.remove(P)}let b=0;function V(){b=0}function Q(){return b}function tt(P){b=P}function it(){let P=b;return P>=s.maxTextures&&ve("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),b+=1,P}function z(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function rt(P,S){let W=n.get(P);if(P.isVideoTexture&&Xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let xt=P.image;if(xt===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{et(W,P,S);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function O(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){et(W,P,S);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function $(P,S){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){et(W,P,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function ht(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){yt(W,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let Tt={[ys]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},re={[cn]:i.NEAREST,[xl]:i.NEAREST_MIPMAP_NEAREST,[I0]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[ks]:i.LINEAR_MIPMAP_LINEAR},Ut={[Qu]:i.NEVER,[k0]:i.ALWAYS,[ju]:i.LESS,[B0]:i.LEQUAL,[tf]:i.EQUAL,[z0]:i.GEQUAL,[ef]:i.GREATER,[nf]:i.NOTEQUAL};function jt(P,S){let W=S.magFilter,xt=S.minFilter;if(S.type===Wn&&S.format!==Oi&&S.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((W!==cn||xt!==cn&&xt!==xl)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=cn,xt=xt!==cn&&xt!==Vn&&S.mipmaps.length>0?xl:cn),i.texParameteri(P,i.TEXTURE_WRAP_S,Tt[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Tt[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Tt[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[xt]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===cn||S.minFilter!==I0&&S.minFilter!==ks||S.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ae(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L),B(S));let xt=S.source,ut=m.get(xt);ut===void 0&&(ut={},m.set(xt,ut));let bt=z(S);if(bt!==P.__cacheKey){ut[bt]===void 0&&(ut[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ut[bt].usedTimes++;let At=ut[P.__cacheKey];At!==void 0&&(ut[P.__cacheKey].usedTimes--,At.usedTimes===0&&K(S)),P.__cacheKey=bt,P.__webglTexture=ut[bt].texture}return W}function N(P,S,W){return Math.floor(Math.floor(P/W)/S)}function at(P,S,W,xt){let bt=P.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,xt,S.data);else{bt.sort((Jt,U)=>Jt.start-U.start);let At=0;for(let Jt=1;Jt<bt.length;Jt++){let U=bt[At],dt=bt[Jt],Ct=U.start+U.count,Rt=N(dt.start,S.width,4),Ft=N(U.start,S.width,4);dt.start<=Ct+1&&Rt===Ft&&N(dt.start+dt.count-1,S.width,4)===Rt?U.count=Math.max(U.count,dt.start+dt.count-U.start):(++At,bt[At]=dt)}bt.length=At+1;let pt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Jt=0,U=bt.length;Jt<U;Jt++){let dt=bt[Jt],Ct=Math.floor(dt.start/4),Rt=Math.ceil(dt.count/4),Ft=Ct%S.width,Vt=Math.floor(Ct/S.width),le=Rt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,Ft,Vt,le,Mt,W,xt,S.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,pt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function et(P,S,W){let xt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(xt=i.TEXTURE_3D);let ut=Ae(P,S),bt=S.source;e.bindTexture(xt,P.__webglTexture,i.TEXTURE0+W);let At=n.get(bt);if(bt.version!==At.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Mt=ke.getPrimaries(ke.workingColorSpace),Ce=S.colorSpace===ls?null:ke.getPrimaries(S.colorSpace),Kt=S.colorSpace===ls||Mt===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let mt=v(S.image,!1,s.maxTextureSize);mt=ae(S,mt);let It=r.convert(S.format,S.colorSpace),Jt=r.convert(S.type),U=A(S.internalFormat,It,Jt,S.normalized,S.colorSpace,S.isVideoTexture);jt(xt,S);let dt,Ct=S.mipmaps,Rt=S.isVideoTexture!==!0,Ft=At.__version===void 0||ut===!0,Vt=bt.dataReady,le=E(S,mt);if(S.isDepthTexture)U=_(S.format===Wi,S.type),Ft&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,U,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,U,mt.width,mt.height,0,It,Jt,null));else if(S.isDataTexture)if(Ct.length>0){Rt&&Ft&&e.texStorage2D(i.TEXTURE_2D,le,U,Ct[0].width,Ct[0].height);for(let Mt=0,Ce=Ct.length;Mt<Ce;Mt++)dt=Ct[Mt],Rt?Vt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,dt.width,dt.height,It,Jt,dt.data):e.texImage2D(i.TEXTURE_2D,Mt,U,dt.width,dt.height,0,It,Jt,dt.data);S.generateMipmaps=!1}else Rt?(Ft&&e.texStorage2D(i.TEXTURE_2D,le,U,mt.width,mt.height),Vt&&at(S,mt,It,Jt)):e.texImage2D(i.TEXTURE_2D,0,U,mt.width,mt.height,0,It,Jt,mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Rt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,U,Ct[0].width,Ct[0].height,mt.depth);for(let Mt=0,Ce=Ct.length;Mt<Ce;Mt++)if(dt=Ct[Mt],S.format!==Ci)if(It!==null)if(Rt){if(Vt)if(S.layerUpdates.size>0){let Kt=Z0(dt.width,dt.height,S.format,S.type);for(let zt of S.layerUpdates){let Me=dt.data.subarray(zt*Kt/dt.data.BYTES_PER_ELEMENT,(zt+1)*Kt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,zt,dt.width,dt.height,1,It,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,dt.width,dt.height,mt.depth,It,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,U,dt.width,dt.height,mt.depth,0,dt.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,dt.width,dt.height,mt.depth,It,Jt,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,U,dt.width,dt.height,mt.depth,0,It,Jt,dt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Rt&&Ft&&e.texStorage2D(i.TEXTURE_2D,le,U,Ct[0].width,Ct[0].height);for(let Mt=0,Ce=Ct.length;Mt<Ce;Mt++)dt=Ct[Mt],S.format!==Ci?It!==null?Rt?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,dt.width,dt.height,It,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,U,dt.width,dt.height,0,dt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Vt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,dt.width,dt.height,It,Jt,dt.data):e.texImage2D(i.TEXTURE_2D,Mt,U,dt.width,dt.height,0,It,Jt,dt.data)}else if(S.isDataArrayTexture)if(Rt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,U,mt.width,mt.height,mt.depth),Vt)if(S.layerUpdates.size>0){let Mt=Z0(mt.width,mt.height,S.format,S.type);for(let Ce of S.layerUpdates){let Kt=mt.data.subarray(Ce*Mt/mt.data.BYTES_PER_ELEMENT,(Ce+1)*Mt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,mt.width,mt.height,1,It,Jt,Kt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,It,Jt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,mt.width,mt.height,mt.depth,0,It,Jt,mt.data);else if(S.isData3DTexture)Rt?(Ft&&e.texStorage3D(i.TEXTURE_3D,le,U,mt.width,mt.height,mt.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,It,Jt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,U,mt.width,mt.height,mt.depth,0,It,Jt,mt.data);else if(S.isFramebufferTexture){if(Ft)if(Rt)e.texStorage2D(i.TEXTURE_2D,le,U,mt.width,mt.height);else{let Mt=mt.width,Ce=mt.height;for(let Kt=0;Kt<le;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,U,Mt,Ce,0,It,Jt,null),Mt>>=1,Ce>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==Mt){Mt.appendChild(mt),d.add(S),Mt.onpaint=Me=>{let nn=Me.changedElements;for(let yn of d)nn.includes(yn.image)&&(yn.needsUpdate=!0)},Mt.requestPaint();return}let Ce;try{Ce=Mt.getElementImageDefaultSize(mt)}catch(Me){if(Me.name!=="InvalidStateError")throw Me;Mt.requestPaint();return}let Kt=Math.ceil(Ce.width),zt=Math.ceil(Ce.height);if(Kt===0||zt===0)return;(Ft||P.__width!==Kt||P.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Kt,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Kt,P.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,mt,{width:Kt,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Rt&&Ft){let Mt=ce(Ct[0]);e.texStorage2D(i.TEXTURE_2D,le,U,Mt.width,Mt.height)}for(let Mt=0,Ce=Ct.length;Mt<Ce;Mt++)dt=Ct[Mt],Rt?Vt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,It,Jt,dt):e.texImage2D(i.TEXTURE_2D,Mt,U,It,Jt,dt);S.generateMipmaps=!1}else if(Rt){if(Ft){let Mt=ce(mt);e.texStorage2D(i.TEXTURE_2D,le,U,Mt.width,Mt.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Jt,mt)}else e.texImage2D(i.TEXTURE_2D,0,U,It,Jt,mt);R(S)&&S.mipmapsAutoUpdate===!0&&T(xt),At.__version=bt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function yt(P,S,W){if(S.image.length!==6)return;let xt=Ae(P,S),ut=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let bt=n.get(ut);if(ut.version!==bt.__version||xt===!0){e.activeTexture(i.TEXTURE0+W);let At=ke.getPrimaries(ke.workingColorSpace),pt=S.colorSpace===ls?null:ke.getPrimaries(S.colorSpace),mt=S.colorSpace===ls||At===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,Jt=S.image[0]&&S.image[0].isDataTexture,U=[];for(let zt=0;zt<6;zt++)!It&&!Jt?U[zt]=v(S.image[zt],!0,s.maxCubemapSize):U[zt]=Jt?S.image[zt].image:S.image[zt],U[zt]=ae(S,U[zt]);let dt=U[0],Ct=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),Ft=A(S.internalFormat,Ct,Rt,S.normalized,S.colorSpace),Vt=S.isVideoTexture!==!0,le=bt.__version===void 0||xt===!0,Mt=ut.dataReady,Ce=E(S,dt);jt(i.TEXTURE_CUBE_MAP,S);let Kt;if(S.isDepthTexture){if(Ft=_(S.format===Wi,S.type),le)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,dt.width,dt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ft,dt.width,dt.height,0,Ct,Rt,null)}else if(It){Vt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ft,dt.width,dt.height);for(let zt=0;zt<6;zt++){Kt=U[zt].mipmaps;for(let Me=0;Me<Kt.length;Me++){let nn=Kt[Me];S.format!==Ci?Ct!==null?Vt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me,0,0,nn.width,nn.height,Ct,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me,Ft,nn.width,nn.height,0,nn.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me,0,0,nn.width,nn.height,Ct,Rt,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me,Ft,nn.width,nn.height,0,Ct,Rt,nn.data)}}}else{if(Kt=S.mipmaps,Vt&&le){Kt.length>0&&Ce++;let zt=ce(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ft,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(Jt){Vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,U[zt].width,U[zt].height,Ct,Rt,U[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ft,U[zt].width,U[zt].height,0,Ct,Rt,U[zt].data);for(let Me=0;Me<Kt.length;Me++){let yn=Kt[Me].image[zt].image;Vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me+1,0,0,yn.width,yn.height,Ct,Rt,yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me+1,Ft,yn.width,yn.height,0,Ct,Rt,yn.data)}}else{Vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Ct,Rt,U[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ft,Ct,Rt,U[zt]);for(let Me=0;Me<Kt.length;Me++){let nn=Kt[Me];Vt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me+1,0,0,Ct,Rt,nn.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Me+1,Ft,Ct,Rt,nn.image[zt])}}}R(S)&&S.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),bt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function gt(P,S,W,xt,ut,bt){let At=r.convert(W.format,W.colorSpace),pt=r.convert(W.type),mt=A(W.internalFormat,At,pt,W.normalized,W.colorSpace),It=n.get(S),Jt=n.get(W);if(Jt.__renderTarget=S,!It.__hasExternalTextures){let U=Math.max(1,S.width>>bt),dt=Math.max(1,S.height>>bt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,bt,mt,U,dt,S.depth,0,At,pt,null):e.texImage2D(ut,bt,mt,U,dt,0,At,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ut,Jt.__webglTexture,0,Pe(S)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,ut,Jt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(P,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let xt=S.depthTexture,ut=xt&&xt.isDepthTexture?xt.type:null,bt=_(S.stencilBuffer,ut),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(S),bt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(S),bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,P)}else{let xt=S.textures;for(let ut=0;ut<xt.length;ut++){let bt=xt[ut],At=r.convert(bt.format,bt.colorSpace),pt=r.convert(bt.type),mt=A(bt.internalFormat,At,pt,bt.normalized,bt.colorSpace);wt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(S),mt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(S),mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(P,S,W){let xt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(S.depthTexture);ut.__renderTarget=S;let bt=xt?S.depthTexture.image[0]:S.depthTexture.image;(!ut.__webglTexture||bt.width!==S.width||bt.height!==S.height)&&(bt.width=S.width,bt.height=S.height,S.depthTexture.needsUpdate=!0),xt?ht(S.depthTexture,0):rt(S.depthTexture,0);let At=ut.__webglTexture,pt=Pe(S),mt=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,It=S.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Oi)wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,mt,At,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,It,mt,At,0);else if(S.depthTexture.format===Wi)wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,mt,At,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,It,mt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(P){let S=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let xt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),xt){let ut=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,xt.removeEventListener("dispose",ut)};xt.addEventListener("dispose",ut),S.__depthDisposeCallback=ut}S.__boundDepthTexture=xt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let xt=0;xt<6;xt++)Dt(S.__webglFramebuffer[xt],P,xt);else P.texture.mipmaps.length>0?Dt(S.__webglFramebuffer[0],P,0):Dt(S.__webglFramebuffer,P,0);else if(W){S.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[xt]),S.__webglDepthbuffer[xt]===void 0)S.__webglDepthbuffer[xt]=i.createRenderbuffer(),Bt(S.__webglDepthbuffer[xt],P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,bt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Bt(S.__webglDepthbuffer,P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(P,S,W){let xt=n.get(P);S!==void 0&&gt(xt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&pe(P)}function xe(P){let S=P.texture,W=n.get(P),xt=n.get(S);P.addEventListener("dispose",Z),B(P);let ut=P.textures,bt=P.isWebGLCubeRenderTarget===!0,At=ut.length>1;if(At||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=S.version,o.memory.textures++),bt){W.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps.length>0){W.__webglFramebuffer[pt]=[];for(let mt=0;mt<S.mipmaps.length;mt++)W.__webglFramebuffer[pt][mt]=i.createFramebuffer()}else W.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)W.__webglFramebuffer[pt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(At)for(let pt=0,mt=ut.length;pt<mt;pt++){let It=n.get(ut[pt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&wt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pt=0;pt<ut.length;pt++){let mt=ut[pt];W.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pt]);let It=r.convert(mt.format,mt.colorSpace),Jt=r.convert(mt.type),U=A(mt.internalFormat,It,Jt,mt.normalized,mt.colorSpace,P.isXRRenderTarget===!0),dt=Pe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,U,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,W.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),jt(i.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)gt(W.__webglFramebuffer[pt][mt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,mt);else gt(W.__webglFramebuffer[pt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);R(S)?T(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(At){for(let pt=0,mt=ut.length;pt<mt;pt++){let It=ut[pt],Jt=n.get(It),U=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Jt.__webglTexture),jt(U,It),gt(W.__webglFramebuffer,P,It,i.COLOR_ATTACHMENT0+pt,U,0),R(It)&&T(U)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,xt.__webglTexture),jt(pt,S),S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)gt(W.__webglFramebuffer[mt],P,S,i.COLOR_ATTACHMENT0,pt,mt);else gt(W.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,pt,0);R(S)?T(pt):S.mipmaps.length>0&&i.texParameteri(pt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&pe(P)}function G(P){let S=P.textures;for(let W=0,xt=S.length;W<xt;W++){let ut=S[W];if(R(ut)&&ut.mipmapsAutoUpdate===!0){let bt=C(P),At=n.get(ut).__webglTexture;e.bindTexture(bt,At),T(bt),e.unbindTexture()}}}let Be=[];function _e(P){if(P.samples>0){if(wt(P)===!1){let S=P.textures,W=P.width,xt=P.height,ut=i.COLOR_BUFFER_BIT,bt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(P),pt=S.length>1;if(pt)for(let It=0;It<S.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let It=0;It<S.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);let Jt=n.get(S[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,W,xt,0,0,W,xt,ut,i.NEAREST),l===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Be.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let It=0;It<S.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);let Jt=n.get(S[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Pe(P){return Math.min(s.maxSamples,P.samples)}function wt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Xe(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function ae(P,S){let W=P.colorSpace,xt=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==no&&W!==ls&&(ke.getTransfer(W)===Ze?(xt!==Ci||ut!==Zn)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",W)),S}function ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=V,this.getTextureUnits=Q,this.setTextureUnits=tt,this.setTexture2D=rt,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=ht,this.rebindTextures=ie,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=wt,this.dispose=J}function Hm(i,t){function e(n,s=ls){let r,o=ke.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===U0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===N0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===L0)return i.BYTE;if(n===D0)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===F0)return i.ALPHA;if(n===O0)return i.RGB;if(n===Ci)return i.RGBA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===As)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===Uo||n===No||n===Fo||n===Oo)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Tl||n===Al||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Bo||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Pl)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===$l||n===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===jl||n===zo||n===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xm=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:Wm,fragmentShader:Xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Sn(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,p=null,y=typeof XRWebGLBinding<"u",x=new rh,g={},v=e.getContextAttributes(),R=null,T=null,C=[],A=[],_=new Et,E=null,B=null,I=new On;I.viewport=new en;let L=new On;L.viewport=new en;let Z=[I,L],F=new gl,k=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let rt=C[z];return rt===void 0&&(rt=new vr,C[z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(z){let rt=C[z];return rt===void 0&&(rt=new vr,C[z]=rt),rt.getGripSpace()},this.getHand=function(z){let rt=C[z];return rt===void 0&&(rt=new vr,C[z]=rt),rt.getHandSpace()};function st(z){let rt=A.indexOf(z.inputSource);if(rt===-1)return;let O=C[rt];O!==void 0&&(O.update(z.inputSource,z.frame,c||o),O.dispatchEvent({type:z.type,data:z.inputSource}))}function K(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",j);for(let z=0;z<C.length;z++){let rt=A[z];rt!==null&&(A[z]=null,C[z].disconnect(rt))}k=null,J=null,x.reset();for(let z in g)delete g[z];if(t.setRenderTarget(R),m=null,f=null,d=null,s=null,T=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),B!==null){let z=B.camera;z.fov=B.fov,z.zoom=B.zoom,z.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",K),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,$=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=v.stencil?Wi:Oi,$=v.stencil?Gs:Si);let Tt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new jn(f.textureWidth,f.textureHeight,{format:Ci,type:Zn,depthTexture:new is(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let O={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new jn(m.framebufferWidth,m.framebufferHeight,{format:Ci,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(z){for(let rt=0;rt<z.removed.length;rt++){let O=z.removed[rt],$=A.indexOf(O);$>=0&&(A[$]=null,C[$].disconnect(O))}for(let rt=0;rt<z.added.length;rt++){let O=z.added[rt],$=A.indexOf(O);if($===-1){for(let Tt=0;Tt<C.length;Tt++)if(Tt>=A.length){A.push(O),$=Tt;break}else if(A[Tt]===null){A[Tt]=O,$=Tt;break}if($===-1)break}let ht=C[$];ht&&ht.connect(O)}}function b(z,rt){rt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(rt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let rt=z.near,O=z.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(O=x.depthFar)),F.near=L.near=I.near=rt,F.far=L.far=I.far=O,(k!==F.near||J!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,J=F.far),F.layers.mask=z.layers.mask|6,I.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let $=z.parent,ht=F.cameras;b(F,$);for(let Tt=0;Tt<ht.length;Tt++)b(ht[Tt],$);F.projectionMatrix.copy(I.projectionMatrix),F.projectionMatrixInverse.copy(I.projectionMatrixInverse),B===null&&z.isPerspectiveCamera&&(B={camera:z,fov:z.fov,zoom:z.zoom}),V(z,F,$)};function V(z,rt,O){O===null?z.matrix.copy(rt.matrixWorld):(z.matrix.copy(O.matrixWorld),z.matrix.invert(),z.matrix.multiply(rt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(rt.projectionMatrix),z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=xr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(z){return g[z]};let Q=null;function tt(z,rt){if(h=rt.getViewerPose(c||o),p=rt,h!==null){let O=h.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let $=!1;O.length!==F.cameras.length&&(F.cameras.length=0,$=!0);for(let Ut=0;Ut<O.length;Ut++){let jt=O[Ut],Ae=null;if(m!==null)Ae=m.getViewport(jt);else{let at=d.getViewSubImage(f,jt);Ae=at.viewport,Ut===0&&(t.setRenderTargetTextures(T,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(T))}let N=Z[Ut];N===void 0&&(N=new On,N.layers.enable(Ut),N.viewport=new en,Z[Ut]=N),N.matrix.fromArray(jt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(jt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Ut===0&&(F.matrix.copy(N.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),$===!0&&F.cameras.push(N)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ut=d.getDepthInformation(O[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(Ut,s.renderState)}if(ht&&ht.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Ut=0;Ut<O.length;Ut++){let jt=O[Ut].camera;if(jt){let Ae=g[jt];Ae||(Ae=new fo,g[jt]=Ae);let N=d.getCameraImage(jt);Ae.sourceTexture=N}}}}for(let O=0;O<C.length;O++){let $=A[O],ht=C[O];$!==null&&ht!==void 0&&ht.update($,rt,c||o)}Q&&Q(z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),p=null}let it=new kf;it.setAnimationLoop(tt),this.setAnimationLoop=function(z){Q=z},this.dispose=function(){}}},qm=new We,$f=new Re;$f.set(-1,0,0,0,1,0,0,0,1);function Ym(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,q0(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,v,R,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),d(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&m(x,g,T)):g.isMeshMatcapMaterial?(r(x,g),p(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),y(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,v,R):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===An&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===An&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let v=t.get(g),R=v.envMap,T=v.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(qm.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply($f),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,v,R){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*v,x.scale.value=R*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function d(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,v){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function y(x,g){let v=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jm(i,t,e,n){let s={},r={};function o(v,R){let T=R.program;n.uniformBlockBinding(v,T,s[v.id])}function a(v,R){let T=s[v.id];T===void 0&&(p(v),T=l(v),s[v.id]=T,v.addEventListener("dispose",x));let C=R.program;n.updateUBOMapping(v,C);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let R=i.createBuffer(),T=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(v){let R=s[v.id],T=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let A=0,_=T.length;A<_;A++){let E=T[A];if(Array.isArray(E))for(let B=0,I=E.length;B<I;B++)h(E[B],A,B,C);else h(E,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,R,T,C){if(f(v,R,T,C)===!0){let A=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let B=0;B<_.length;B++){let I=_[B],L=y(I,!0);d(I,v.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function d(v,R,T){typeof v=="number"||typeof v=="boolean"?R[T]=v:v.isMatrix3?(R[T]=v.elements[0],R[T+1]=v.elements[1],R[T+2]=v.elements[2],R[T+3]=0,R[T+4]=v.elements[3],R[T+5]=v.elements[4],R[T+6]=v.elements[5],R[T+7]=0,R[T+8]=v.elements[6],R[T+9]=v.elements[7],R[T+10]=v.elements[8],R[T+11]=0):ArrayBuffer.isView(v)?R.set(v.subarray(0,R.length-T),T):v.toArray(R,T)}function f(v,R,T,C){let A=v.value,_=R+"_"+T;if(Array.isArray(A)){C[_]===void 0&&(C[_]=[]);let E=C[_],B=!1;for(let I=0;I<A.length;I++)m(A[I],E,I)===!0&&(B=!0);return B}return m(A,C,_)}function m(v,R,T){if(R[T]===void 0)return typeof v=="number"||typeof v=="boolean"?R[T]=v:ArrayBuffer.isView(v)?R[T]=v.slice():R[T]=v.clone(),!0;{let C=R[T];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return R[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function p(v){let R=v.uniforms,T=0,C=16;for(let _=0,E=R.length;_<E;_++){let B=Array.isArray(R[_])?R[_]:[R[_]];for(let I=0,L=B.length;I<L;I++){let Z=B[I],F=Array.isArray(Z.value)?Z.value:[Z.value],k=Array.isArray(R[_])||Array.isArray(Z.value),J=T;for(let K=0,j=F.length;K<j;K++){let b=F[K],V=y(b,k),Q=T%C,tt=Q%V.boundary,it=Q+tt;T+=tt,it!==0&&C-it<V.storage&&(T+=C-it),K===0&&(J=T),T+=V.storage}let st=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new st((T-J)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=J}}let A=T%C;return A>0&&(T+=C-A),v.__size=T,v.__cache={},this}function y(v,R){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=16,T.storage=48):v.isMatrix4?(T.boundary=16,T.storage=64):v.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",v),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(v){let R=v.target;R.removeEventListener("dispose",x),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:g}}var Zm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function $m(){return Xi===null&&(Xi=new ao(Zm,16,16,As,bi),Xi.name="DFG_LUT",Xi.minFilter=Vn,Xi.magFilter=Vn,Xi.wrapS=Ni,Xi.wrapT=Ni,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var oc=class{constructor(t={}){let{canvas:e=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let y=m,x=new Set([Cl,bl,Sl]),g=new Set([Zn,Si,Lr,Gs,yl,vl]),v=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,A=null,_=[],E=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,Z=null,F=null,k=null,J=null;this._outputColorSpace=Fn;let st=0,K=0,j=null,b=-1,V=null,Q=new en,tt=new en,it=null,z=new ge(0),rt=0,O=e.width,$=e.height,ht=1,Tt=null,re=null,Ut=new en(0,0,O,$),jt=new en(0,0,O,$),Ae=!1,N=new vs,at=new qa,et=!1,yt=!1,gt=new We,Bt=new H,Dt=new en,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function xe(){return j===null?ht:1}let G=n;function Be(w,Y){return e.getContext(w,Y)}let _e,Pe,wt,Xe,ae,ce,P,S,W,xt,ut,bt,At,pt,mt,It,Jt,U,dt,Ct,Rt,Ft,Vt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ce,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),G===null){let Y="webgl2";if(G=Be(Y,w),G===null)throw Be(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(w){throw e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),be("WebGLRenderer: "+w.message),w}function le(){_e=new a4(G),_e.init(),Rt=new Hm(G,_e),Pe=new $p(G,_e,t,Rt),wt=new Gm(G,_e),Pe.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),F=G.createFramebuffer(),k=G.createFramebuffer(),J=G.createFramebuffer(),Xe=new h4(G),ae=new Am,ce=new Vm(G,_e,wt,ae,Pe,Rt,Xe),P=new o4(I),S=new c2(G),Ft=new Jp(G,S),W=new l4(G,S,Xe,Ft),xt=new f4(G,W,S,Ft,Xe),U=new u4(G,Pe,ce),mt=new Kp(ae),ut=new Tm(I,P,_e,Pe,Ft,mt),bt=new Ym(I,ae),At=new Rm,pt=new Nm(_e),Jt=new Yp(I,P,wt,xt,p,l),It=new km(I,xt,Pe),Vt=new Jm(G,Xe,Pe,wt),dt=new Zp(G,_e,Xe),Ct=new c4(G,_e,Xe),Xe.programs=ut.programs,I.capabilities=Pe,I.extensions=_e,I.properties=ae,I.renderLists=At,I.shadowMap=It,I.state=wt,I.info=Xe}y!==Zn&&(B=new p4(y,e.width,e.height,a,s,r));let Mt=new oh(I,G);this.xr=Mt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=_e.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=_e.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(w){w===void 0||w===ht||(ht=w,this.setSize(O,$,!1))},this.getSize=function(w){return w.set(O,$)},this.setSize=function(w,Y,ft=!0){if(Mt.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,$=Y,e.width=Math.floor(w*ht),e.height=Math.floor(Y*ht),ft===!0&&(e.style.width=w+"px",e.style.height=Y+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(O*ht,$*ht).floor()},this.setDrawingBufferSize=function(w,Y,ft){O=w,$=Y,ht=ft,e.width=Math.floor(w*ft),e.height=Math.floor(Y*ft),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,w,Y)},this.setEffects=function(w){if(y===Zn){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Y=0;Y<w.length;Y++)if(w[Y].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Q)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,Y,ft,nt){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,Y,ft,nt),wt.viewport(Q.copy(Ut).multiplyScalar(xe()).round())},this.getScissor=function(w){return w.copy(jt)},this.setScissor=function(w,Y,ft,nt){w.isVector4?jt.set(w.x,w.y,w.z,w.w):jt.set(w,Y,ft,nt),wt.scissor(tt.copy(jt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(w){wt.setScissorTest(Ae=w)},this.setOpaqueSort=function(w){Tt=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(w=!0,Y=!0,ft=!0){let nt=0;if(w){let ot=!1;if(j!==null){let Ot=j.texture.format;ot=x.has(Ot)}if(ot){let Ot=j.texture.type,Qt=g.has(Ot),kt=Jt.getClearColor(),Xt=Jt.getClearAlpha(),he=kt.r,Se=kt.g,ye=kt.b;Qt?(v[0]=he,v[1]=Se,v[2]=ye,v[3]=Xt,G.clearBufferuiv(G.COLOR,0,v)):(R[0]=he,R[1]=Se,R[2]=ye,R[3]=Xt,G.clearBufferiv(G.COLOR,0,R))}else nt|=G.COLOR_BUFFER_BIT}Y&&(nt|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(nt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&G.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ce,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),B!==null&&B.dispose(),Jt.dispose(),At.dispose(),pt.dispose(),ce.dispose(),ae.dispose(),P.dispose(),xt.dispose(),W.dispose(),Ft.dispose(),Vt.dispose(),ut.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",je),Mt.removeEventListener("sessionend",qe),Dn.stop()};function Ce(w){w.preventDefault(),V0("WebGLRenderer: Context Lost."),L=!0}function Kt(){V0("WebGLRenderer: Context Restored."),L=!1;let w=Xe.autoReset,Y=It.enabled,ft=It.autoUpdate,nt=It.needsUpdate,ot=It.type;le(),Xe.autoReset=w,It.enabled=Y,It.autoUpdate=ft,It.needsUpdate=nt,It.type=ot}function zt(w){be("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Me(w){let Y=w.target;Y.removeEventListener("dispose",Me),nn(Y)}function nn(w){yn(w),ae.remove(w)}function yn(w){let Y=ae.get(w).programs;Y!==void 0&&(Y.forEach(function(ft){ut.releaseProgram(ft)}),(w.isShaderMaterial||w.isNodeMaterial)&&ut.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,ft,nt,ot,Ot){Y===null&&(Y=pe);let Qt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,kt=Ei(w,Y,ft,nt,ot);wt.setMaterial(nt,Qt);let Xt=ft.index,he=1;if(nt.wireframe===!0){if(Xt=W.getWireframeAttribute(ft),Xt===void 0)return;he=2}let Se=ft.drawRange,ye=ft.attributes.position,$t=Se.start*he,Ie=(Se.start+Se.count)*he;Ot!==null&&($t=Math.max($t,Ot.start*he),Ie=Math.min(Ie,(Ot.start+Ot.count)*he)),Xt!==null?($t=Math.max($t,0),Ie=Math.min(Ie,Xt.count)):ye!=null&&($t=Math.max($t,0),Ie=Math.min(Ie,ye.count));let tn=Ie-$t;if(tn<0||tn===1/0)return;Ft.setup(ot,nt,kt,ft,Xt);let Ye,Je=dt;if(Xt!==null&&(Ye=S.get(Xt),Je=Ct,Je.setIndex(Ye)),ot.isMesh)nt.wireframe===!0?(wt.setLineWidth(nt.wireframeLinewidth*xe()),Je.setMode(G.LINES)):Je.setMode(G.TRIANGLES);else if(ot.isLine){let vn=nt.linewidth;vn===void 0&&(vn=1),wt.setLineWidth(vn*xe()),ot.isLineSegments?Je.setMode(G.LINES):ot.isLineLoop?Je.setMode(G.LINE_LOOP):Je.setMode(G.LINE_STRIP)}else ot.isPoints?Je.setMode(G.POINTS):ot.isSprite&&Je.setMode(G.TRIANGLES);if(ot.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Je.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let vn=ot._multiDrawStarts,te=ot._multiDrawCounts,Mn=ot._multiDrawCount,Ge=Xt?S.get(Xt).bytesPerElement:1,Ri=ae.get(nt).currentProgram.getUniforms();for(let pn=0;pn<Mn;pn++)Ri.setValue(G,"_gl_DrawID",pn),Je.render(vn[pn]/Ge,te[pn])}else if(ot.isInstancedMesh)Je.renderInstances($t,tn,ot.count);else if(ft.isInstancedBufferGeometry){let vn=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,te=Math.min(ft.instanceCount,vn);Je.renderInstances($t,tn,te)}else Je.render($t,tn)};function Ys(w,Y,ft,nt){Z!==null&&w.isNodeMaterial&&Z.setObject(nt,w),et===!0&&mt.setState(w,ft,!1),w.transparent===!0&&w.side===In&&w.forceSinglePass===!1?(w.side=An,w.needsUpdate=!0,Tn(w,Y,nt),w.side=Mi,w.needsUpdate=!0,Tn(w,Y,nt),w.side=In):Tn(w,Y,nt)}this.compile=function(w,Y,ft=null){ft===null&&(ft=w),Z!==null&&Z.renderStart(w,Y,ft),A=pt.get(ft),A.init(Y),E.push(A),ft.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Y.layers)&&(A.pushLight(ot),ot.castShadow&&A.pushShadow(ot))}),w!==ft&&w.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Y.layers)&&(A.pushLight(ot),ot.castShadow&&A.pushShadow(ot))}),A.setupLights(),Z!==null&&Z.updateLights(A.state.lightsArray),yt=this.localClippingEnabled,et=mt.init(this.clippingPlanes,yt),et===!0&&mt.setGlobalState(this.clippingPlanes,Y),Z!==null&&It.render(A.state.shadowsArray,ft,Y);let nt=new Set;return w.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ot=ot.material;if(Ot)if(Array.isArray(Ot))for(let Qt=0;Qt<Ot.length;Qt++){let kt=Ot[Qt];Ys(kt,ft,Y,ot),nt.add(kt)}else Ys(Ot,ft,Y,ot),nt.add(Ot)}),A=E.pop(),Z!==null&&Z.renderEnd(),nt},this.compileAsync=function(w,Y,ft=null){let nt=this.compile(w,Y,ft);return new Promise(ot=>{function Ot(){if(nt.forEach(function(Qt){let Xt=ae.get(Qt).currentProgram;(Xt===void 0||Xt.isReady())&&nt.delete(Qt)}),nt.size===0){ot(w);return}setTimeout(Ot,10)}_e.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Zi=null;function He(w){Zi&&Zi(w)}function je(){Dn.stop()}function qe(){Dn.start()}let Dn=new kf;Dn.setAnimationLoop(He),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(w){Zi=w,Mt.setAnimationLoop(w),w===null?Dn.stop():Dn.start()},Mt.addEventListener("sessionstart",je),Mt.addEventListener("sessionend",qe),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;Z!==null&&Z.renderStart(w,Y);let ft=Mt.enabled===!0&&Mt.isPresenting===!0,nt=B!==null&&(j===null||ft)&&B.begin(I,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(Y),Y=Mt.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,Y,j),A=pt.get(w,E.length),A.init(Y),A.state.textureUnits=ce.getTextureUnits(),E.push(A),gt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?at.setFromArrayCamera(Y):N.setFromProjectionMatrix(gt,ri,Y.reversedDepth),yt=this.localClippingEnabled,et=mt.init(this.clippingPlanes,yt),C=At.get(w,_.length),C.init(),_.push(C),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Qt=I.xr.getDepthSensingMesh();Qt!==null&&Ti(Qt,Y,-1/0,I.sortObjects)}Ti(w,Y,0,I.sortObjects),C.finish(),Z!==null&&Z.updateLights(A.state.lightsArray),I.sortObjects===!0&&C.sort(Tt,re),ie=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,ie&&Jt.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),et===!0&&mt.beginShadows();let ot=A.state.shadowsArray;if(It.render(ot,w,Y),et===!0&&mt.endShadows(),(nt&&B.hasRenderPass())===!1){let Qt=C.opaque,kt=C.transmissive;if(A.setupLights(),Y.isArrayCamera){let Xt=Y.cameras;if(kt.length>0)for(let he=0,Se=Xt.length;he<Se;he++){let ye=Xt[he];Js(Qt,kt,w,ye)}ie&&Jt.render(w);for(let he=0,Se=Xt.length;he<Se;he++){let ye=Xt[he];hs(C,w,ye,ye.viewport)}}else kt.length>0&&Js(Qt,kt,w,Y),ie&&Jt.render(w),hs(C,w,Y)}j!==null&&K===0&&(ce.updateMultisampleRenderTarget(j),ce.updateRenderTargetMipmap(j)),nt&&B.end(I),w.isScene===!0&&w.onAfterRender(I,w,Y),Ft.resetDefaultState(),b=-1,V=null,E.pop(),E.length>0?(A=E[E.length-1],ce.setTextureUnits(A.state.textureUnits),et===!0&&mt.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,Z!==null&&Z.renderEnd()};function Ti(w,Y,ft,nt){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)ft=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Qt=Y.isArrayCamera?at:N;if(!w.frustumCulled||w.intersectsFrustum(Qt)){nt&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(gt);let kt=xt.update(w),Xt=w.material;Xt.visible&&C.push(w,kt,Xt,ft,Dt.z,null,Y)}}else if(w.isMesh||w.isLine||w.isPoints){let Qt=Y.isArrayCamera?at:N;if(!w.frustumCulled||w.intersectsFrustum(Qt)){let kt=xt.update(w),Xt=w.material;if(nt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Dt.copy(kt.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(gt)),Array.isArray(Xt)){let he=kt.groups;for(let Se=0,ye=he.length;Se<ye;Se++){let $t=he[Se],Ie=Xt[$t.materialIndex];Ie&&Ie.visible&&C.push(w,kt,Ie,ft,Dt.z,$t,Y)}}else Xt.visible&&C.push(w,kt,Xt,ft,Dt.z,null,Y)}}}let Ot=w.children;for(let Qt=0,kt=Ot.length;Qt<kt;Qt++)Ti(Ot[Qt],Y,ft,nt)}function hs(w,Y,ft,nt){let{opaque:ot,transmissive:Ot,transparent:Qt}=w;A.setupLightsView(ft),et===!0&&mt.setGlobalState(I.clippingPlanes,ft),nt&&wt.viewport(Q.copy(nt)),ot.length>0&&Ai(ot,Y,ft),Ot.length>0&&Ai(Ot,Y,ft),Qt.length>0&&Ai(Qt,Y,ft),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Js(w,Y,ft,nt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[nt.id]===void 0){let $t=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[nt.id]=new jn(1,1,{generateMipmaps:!0,type:$t?bi:Zn,minFilter:ks,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let Ot=A.state.transmissionRenderTarget[nt.id],Qt=nt.viewport||Q;Ot.setSize(Qt.z*I.transmissionResolutionScale,Qt.w*I.transmissionResolutionScale);let kt=I.getRenderTarget(),Xt=I.getActiveCubeFace(),he=I.getActiveMipmapLevel();I.setRenderTarget(Ot),I.getClearColor(z),rt=I.getClearAlpha(),rt<1&&I.setClearColor(16777215,.5),I.clear(),ie&&Jt.render(ft);let Se=I.toneMapping;I.toneMapping=Hi;let ye=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),A.setupLightsView(nt),et===!0&&mt.setGlobalState(I.clippingPlanes,nt),Ai(w,ft,nt),ce.updateMultisampleRenderTarget(Ot),ce.updateRenderTargetMipmap(Ot),_e.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Ie=0,tn=Y.length;Ie<tn;Ie++){let Ye=Y[Ie],{object:Je,geometry:vn,material:te,group:Mn}=Ye;if(te.side===In&&Je.layers.test(nt.layers)){let Ge=te.side;te.side=An,te.needsUpdate=!0,Zs(Je,ft,nt,vn,te,Mn),te.side=Ge,te.needsUpdate=!0,$t=!0}}$t===!0&&(ce.updateMultisampleRenderTarget(Ot),ce.updateRenderTargetMipmap(Ot))}I.setRenderTarget(kt,Xt,he),I.setClearColor(z,rt),ye!==void 0&&(nt.viewport=ye),I.toneMapping=Se}function Ai(w,Y,ft){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let ot=0,Ot=w.length;ot<Ot;ot++){let Qt=w[ot],{object:kt,geometry:Xt,group:he}=Qt,Se=Qt.material;Se.allowOverride===!0&&nt!==null&&(Se=nt),kt.layers.test(ft.layers)&&Zs(kt,Y,ft,Xt,Se,he)}}function Zs(w,Y,ft,nt,ot,Ot){Z!==null&&ot.isNodeMaterial&&Z.setObject(w,ot),w.onBeforeRender(I,Y,ft,nt,ot,Ot),w.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ot.onBeforeRender(I,Y,ft,nt,w,Ot),ot.transparent===!0&&ot.side===In&&ot.forceSinglePass===!1?(ot.side=An,ot.needsUpdate=!0,I.renderBufferDirect(ft,Y,nt,ot,w,Ot),ot.side=Mi,ot.needsUpdate=!0,I.renderBufferDirect(ft,Y,nt,ot,w,Ot),ot.side=In):I.renderBufferDirect(ft,Y,nt,ot,w,Ot),w.onAfterRender(I,Y,ft,nt,ot,Ot)}function zr(w){let Y=0;for(let ft of w)ft.texture!==null&&Y++;return Y}function Tn(w,Y,ft){Y.isScene!==!0&&(Y=pe);let nt=ae.get(w),ot=A.state.lights,Ot=A.state.shadowsArray,Qt=ot.state.version,kt=ut.getParameters(w,ot.state,Ot,Y,ft,A.state.lightProbeGridArray),Xt=ut.getProgramCacheKey(kt),he=nt.programs;nt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Y.environment:null,nt.fog=Y.fog;let Se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;nt.envMap=P.get(w.envMap||nt.environment,Se),nt.envMapRotation=nt.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,he===void 0&&(w.addEventListener("dispose",Me),he=new Map,nt.programs=he,nt.programVariants=new Map);let ye=he.get(Xt);if(ye!==void 0){if(nt.currentProgram===ye&&nt.lightsStateVersion===Qt)return kr(w,kt),ye}else kt.uniforms=ut.getUniforms(w),Z!==null&&w.isNodeMaterial&&Z.build(w,ft,kt),w.onBeforeCompile(kt,I),ye=ut.acquireProgram(kt,Xt),he.set(Xt,ye),nt.uniforms=kt.uniforms;let $t=nt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($t.clippingPlanes=mt.uniform),kr(w,kt),nt.needsLights=_c(w),nt.lightsStateVersion=Qt,nt.needsLights&&($t.ambientLightColor.value=ot.state.ambient,$t.sunLights.value=ot.state.sun,$t.sunLightShadows.value=ot.state.sunShadow,$t.directionalLights.value=ot.state.directional,$t.directionalLightShadows.value=ot.state.directionalShadow,$t.spotLights.value=ot.state.spot,$t.spotLightShadows.value=ot.state.spotShadow,$t.rectAreaLights.value=ot.state.rectArea,$t.ltc_1.value=ot.state.rectAreaLTC1,$t.ltc_2.value=ot.state.rectAreaLTC2,$t.pointLights.value=ot.state.point,$t.pointLightShadows.value=ot.state.pointShadow,$t.hemisphereLights.value=ot.state.hemi,$t.sunShadowMatrix.value=ot.state.sunShadowMatrix,$t.sunShadowCascade.value=ot.state.sunShadowCascade,$t.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,$t.spotLightMatrix.value=ot.state.spotLightMatrix,$t.spotLightMap.value=ot.state.spotLightMap,$t.pointShadowMatrix.value=ot.state.pointShadowMatrix),nt.numLightProbeGrids=zr(A.state.lightProbeGridArray),nt.currentProgram=ye,nt.uniformsList=null,ye}function Xo(w,Y,ft,nt,ot){let Ot=ae.get(w),Qt=Ot.currentProgram.id+","+nt+","+ot,kt=Ot.programVariants.get(Qt);return kt===void 0?(kt=Tn(w,Y,ft),Ot.programVariants.set(Qt,kt)):(Ot.currentProgram=kt,Ot.uniformsList=null,Ot.outputColorSpace=nt,Ot.toneMapping=ot),kt}function us(w){if(w.uniformsList===null){let Y=w.currentProgram.getUniforms();w.uniformsList=Dr.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function kr(w,Y){let ft=ae.get(w);ft.outputColorSpace=Y.outputColorSpace,ft.batching=Y.batching,ft.batchingColor=Y.batchingColor,ft.instancing=Y.instancing,ft.instancingColor=Y.instancingColor,ft.instancingMorph=Y.instancingMorph,ft.skinning=Y.skinning,ft.morphTargets=Y.morphTargets,ft.morphNormals=Y.morphNormals,ft.morphColors=Y.morphColors,ft.morphTargetsCount=Y.morphTargetsCount,ft.numClippingPlanes=Y.numClippingPlanes,ft.numIntersection=Y.numClipIntersection,ft.vertexAlphas=Y.vertexAlphas,ft.vertexTangents=Y.vertexTangents,ft.toneMapping=Y.toneMapping}function Ei(w,Y,ft,nt,ot){Y.isScene!==!0&&(Y=pe),ce.resetTextureUnits();let Ot=Y.fog,Qt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?Y.environment:null,kt=j===null?I.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ke.workingColorSpace,Xt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,he=P.get(nt.envMap||Qt,Xt),Se=nt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,ye=!!ft.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),$t=!!ft.morphAttributes.position,Ie=!!ft.morphAttributes.normal,tn=!!ft.morphAttributes.color,Ye=Hi;nt.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ye=I.toneMapping);let Je=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,vn=Je!==void 0?Je.length:0,te=ae.get(nt),Mn=A.state.lights;if(et===!0&&(yt===!0||w!==V)){let Ke=w===V&&nt.id===b;mt.setState(nt,w,Ke)}let Ge=!1,Ri=!1;nt.version===te.__version?te.needsLights&&te.lightsStateVersion!==Mn.state.version||ot.isBatchedMesh&&te.batching===!1||!ot.isBatchedMesh&&te.batching===!0||ot.isBatchedMesh&&te.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&te.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&te.instancing===!1||!ot.isInstancedMesh&&te.instancing===!0||ot.isSkinnedMesh&&te.skinning===!1||!ot.isSkinnedMesh&&te.skinning===!0||ot.isInstancedMesh&&te.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&te.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&te.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&te.instancingMorph===!1&&ot.morphTexture!==null||te.envMap!==he||nt.fog===!0&&te.fog!==Ot||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==mt.numPlanes||te.numIntersection!==mt.numIntersection)||te.vertexAlphas!==Se||te.vertexTangents!==ye||te.morphTargets!==$t||te.morphNormals!==Ie||te.morphColors!==tn||te.morphTargetsCount!==vn||te.numLightProbeGrids!==zr(A.state.lightProbeGridArray)?Ge=!0:(te.outputColorSpace!==kt||te.toneMapping!==Ye)&&(Ri=!0):(Ge=!0,te.__version=nt.version);let pn=te.currentProgram;(Ge===!0||Ri===!0)&&(pn=Ri===!0?Xo(nt,Y,ot,kt,Ye):Tn(nt,Y,ot),Z&&nt.isNodeMaterial&&Z.onUpdateProgram(nt,pn,te));let $s=!1,Yn=!1,Pi=!1,ze=pn.getUniforms(),mn=te.uniforms;if(wt.useProgram(pn.program)&&($s=!0,Yn=!0,Pi=!0),nt.id!==b&&(b=nt.id,Yn=!0),$s||V!==w){wt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ze.setValue(G,"projectionMatrix",w.projectionMatrix),ze.setValue(G,"viewMatrix",w.matrixWorldInverse);let sn=ze.map.cameraPosition;sn!==void 0&&sn.setValue(G,Bt.setFromMatrixPosition(w.matrixWorld)),Pe.logarithmicDepthBuffer&&ze.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&ze.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,Yn=!0,Pi=!0)}if(te.needsLights&&(Mn.state.sunShadowMap.length>0&&ze.setValue(G,"sunShadowMap",Mn.state.sunShadowMap,ce),Mn.state.directionalShadowMap.length>0&&ze.setValue(G,"directionalShadowMap",Mn.state.directionalShadowMap,ce),Mn.state.spotShadowMap.length>0&&ze.setValue(G,"spotShadowMap",Mn.state.spotShadowMap,ce),Mn.state.pointShadowMap.length>0&&ze.setValue(G,"pointShadowMap",Mn.state.pointShadowMap,ce)),ot.isSkinnedMesh){ze.setOptional(G,ot,"bindMatrix"),ze.setOptional(G,ot,"bindMatrixInverse");let Ke=ot.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ze.setValue(G,"boneTexture",Ke.boneTexture,ce))}ot.isBatchedMesh&&(ze.setOptional(G,ot,"batchingTexture"),ze.setValue(G,"batchingTexture",ot._matricesTexture,ce),ze.setOptional(G,ot,"batchingIdTexture"),ze.setValue(G,"batchingIdTexture",ot._indirectTexture,ce),ze.setOptional(G,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ze.setValue(G,"batchingColorTexture",ot._colorsTexture,ce));let ii=ft.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&U.update(ot,ft,pn),(Yn||te.receiveShadow!==ot.receiveShadow)&&(te.receiveShadow=ot.receiveShadow,ze.setValue(G,"receiveShadow",ot.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&Y.environment!==null&&(mn.envMapIntensity.value=Y.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=$m()),Yn){if(ze.setValue(G,"toneMappingExposure",I.toneMappingExposure),te.needsLights&&qo(mn,Pi),Ot&&nt.fog===!0&&bt.refreshFogUniforms(mn,Ot),bt.refreshMaterialUniforms(mn,nt,ht,$,A.state.transmissionRenderTarget[w.id]),te.needsLights&&te.numLightProbeGrids>0){let Ke=T,sn=0;for(let Qe of A.state.lightProbeGridArray)Qe.texture!==null&&(Ke.textures[sn]=Qe.texture,Ke.min[sn]=Qe.boundingBox.min,Ke.max[sn]=Qe.boundingBox.max,Ke.resolution[sn]=Qe.resolution,Ke.intensity[sn]=Qe.intensity,sn++);for(let Qe in Ke)Ke[Qe].length=sn;mn.probesSH.value=Ke.textures,mn.probesMin.value=Ke.min,mn.probesMax.value=Ke.max,mn.probesResolution.value=Ke.resolution,mn.probesIntensity.value=Ke.intensity}Dr.upload(G,us(te),mn,ce)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Dr.upload(G,us(te),mn,ce),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&ze.setValue(G,"center",ot.center),ze.setValue(G,"modelViewMatrix",ot.modelViewMatrix),ze.setValue(G,"normalMatrix",ot.normalMatrix),ze.setValue(G,"modelMatrix",ot.matrixWorld),nt.uniformsGroups!==void 0){let Ke=nt.uniformsGroups;for(let sn=0,Qe=Ke.length;sn<Qe;sn++){let Ks=Ke[sn];Vt.update(Ks,pn),Vt.bind(Ks,pn)}}return pn}function qo(w,Y){w.ambientLightColor.needsUpdate=Y,w.sunLights.needsUpdate=Y,w.sunLightShadows.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function _c(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,Y,ft){let nt=ae.get(w);nt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),ae.get(w.texture).__webglTexture=Y,ae.get(w.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ft,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Y){let ft=ae.get(w);ft.__webglFramebuffer=Y,ft.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(w,Y=0,ft=0){j=w,st=Y,K=ft;let nt=null,ot=!1,Ot=!1;if(w){let kt=ae.get(w);if(kt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(G.FRAMEBUFFER,kt.__webglFramebuffer),Q.copy(w.viewport),tt.copy(w.scissor),it=w.scissorTest,wt.viewport(Q),wt.scissor(tt),wt.setScissorTest(it),b=-1;return}else if(kt.__webglFramebuffer===void 0)ce.setupRenderTarget(w);else if(kt.__hasExternalTextures)ce.rebindTextures(w,ae.get(w.texture).__webglTexture,ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Se=w.depthTexture;if(kt.__boundDepthTexture!==Se){if(Se!==null&&ae.has(Se)&&(w.width!==Se.image.width||w.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(w)}}let Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Ot=!0);let he=ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(he[Y])?nt=he[Y][ft]:nt=he[Y],ot=!0):w.samples>0&&ce.useMultisampledRTT(w)===!1?nt=ae.get(w).__webglMultisampledFramebuffer:Array.isArray(he)?nt=he[ft]:nt=he,Q.copy(w.viewport),tt.copy(w.scissor),it=w.scissorTest}else Q.copy(Ut).multiplyScalar(ht).round(),tt.copy(jt).multiplyScalar(ht).round(),it=Ae;if(ft!==0&&(nt=F),wt.bindFramebuffer(G.FRAMEBUFFER,nt)&&wt.drawBuffers(w,nt),wt.viewport(Q),wt.scissor(tt),wt.setScissorTest(it),ot){let kt=ae.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,ft)}else if(Ot){let kt=Y;for(let Xt=0;Xt<w.textures.length;Xt++){let he=ae.get(w.textures[Xt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Xt,he.__webglTexture,ft,kt)}}else if(w!==null&&ft!==0){let kt=ae.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,kt.__webglTexture,ft)}b=-1};function yc(w){let Y=ae.get(w);return(Y.__readFormat!==w.format||Y.__readType!==w.type)&&(Y.__readFormat=w.format,Y.__readType=w.type,Y.__formatReadable=Pe.textureFormatReadable(w.format),Y.__typeReadable=Pe.textureTypeReadable(w.type)),Y}this.readRenderTargetPixels=function(w,Y,ft,nt,ot,Ot,Qt,kt=0){if(!(w&&w.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Qt!==void 0&&(Xt=Xt[Qt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let he=wt.getBoundFramebuffer(G.READ_FRAMEBUFFER);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);try{let Se=w.textures[kt],ye=Se.format,$t=Se.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+kt);let Ie=yc(Se);if(Ie.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-nt&&ft>=0&&ft<=w.height-ot&&G.readPixels(Y,ft,nt,ot,Rt.convert(ye),Rt.convert($t),Ot)}finally{wt.bindFramebuffer(G.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(w,Y,ft,nt,ot,Ot,Qt,kt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Qt!==void 0&&(Xt=Xt[Qt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(Y>=0&&Y<=w.width-nt&&ft>=0&&ft<=w.height-ot){let he=wt.getBoundFramebuffer(G.READ_FRAMEBUFFER);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Xt);let Se=w.textures[kt],ye=Se.format,$t=Se.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+kt);let Ie=yc(Se);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,tn),G.bufferData(G.PIXEL_PACK_BUFFER,Ot.byteLength,G.STREAM_READ),G.readPixels(Y,ft,nt,ot,Rt.convert(ye),Rt.convert($t),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(G.READ_FRAMEBUFFER,he);let Ye=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await af(G,Ye,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,tn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ot),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(tn),G.deleteSync(Ye),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Y=null,ft=0){let nt=Math.pow(2,-ft),ot=Math.floor(w.image.width*nt),Ot=Math.floor(w.image.height*nt),Qt=Y!==null?Y.x:0,kt=Y!==null?Y.y:0;ce.setTexture2D(w,0),wt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,ft,0,0,Qt,kt,ot,Ot),wt.unbindTexture()},this.copyTextureToTexture=function(w,Y,ft=null,nt=null,ot=0,Ot=0){let Qt,kt,Xt,he,Se,ye,$t,Ie,tn,Ye=w.isCompressedTexture?w.mipmaps[Ot]:w.image;if(ft!==null)Qt=ft.max.x-ft.min.x,kt=ft.max.y-ft.min.y,Xt=ft.isBox3?ft.max.z-ft.min.z:1,he=ft.min.x,Se=ft.min.y,ye=ft.isBox3?ft.min.z:0;else{let ze=Math.pow(2,-ot);Qt=Math.floor(w.width*ze),kt=Math.floor(w.height*ze),w.isDataArrayTexture?Xt=Ye.depth:w.isData3DTexture?Xt=Math.floor(Ye.depth*ze):Xt=1,he=0,Se=0,ye=0}nt!==null?($t=nt.x,Ie=nt.y,tn=nt.z):($t=0,Ie=0,tn=0);let Je=Rt.convert(Y.format),vn=Rt.convert(Y.type),te;Y.isData3DTexture?(ce.setTexture3D(Y,0),te=G.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ce.setTexture2DArray(Y,0),te=G.TEXTURE_2D_ARRAY):(ce.setTexture2D(Y,0),te=G.TEXTURE_2D),wt.activeTexture(G.TEXTURE0),wt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),wt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),wt.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);let Mn=wt.getParameter(G.UNPACK_ROW_LENGTH),Ge=wt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ri=wt.getParameter(G.UNPACK_SKIP_PIXELS),pn=wt.getParameter(G.UNPACK_SKIP_ROWS),$s=wt.getParameter(G.UNPACK_SKIP_IMAGES);wt.pixelStorei(G.UNPACK_ROW_LENGTH,Ye.width),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ye.height),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,he),wt.pixelStorei(G.UNPACK_SKIP_ROWS,Se),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,ye);let Yn=w.isDataArrayTexture||w.isData3DTexture,Pi=Y.isDataArrayTexture||Y.isData3DTexture;if(w.isDepthTexture){let ze=ae.get(w),mn=ae.get(Y),ii=ae.get(ze.__renderTarget),Ke=ae.get(mn.__renderTarget);wt.bindFramebuffer(G.READ_FRAMEBUFFER,ii.__webglFramebuffer),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let sn=0;sn<Xt;sn++)Yn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ae.get(w).__webglTexture,ot,ye+sn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ae.get(Y).__webglTexture,Ot,tn+sn)),G.blitFramebuffer(he,Se,he+Qt,Se+kt,$t,Ie,$t+Qt,Ie+kt,G.DEPTH_BUFFER_BIT,G.NEAREST);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ot!==0||w.isRenderTargetTexture||ae.has(w)){let ze=ae.get(w),mn=ae.get(Y);wt.bindFramebuffer(G.READ_FRAMEBUFFER,k),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,J);for(let ii=0;ii<Xt;ii++)Yn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.__webglTexture,ot,ye+ii):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ze.__webglTexture,ot),Pi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mn.__webglTexture,Ot,tn+ii):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mn.__webglTexture,Ot),ot!==0?G.blitFramebuffer(he,Se,he+Qt,Se+kt,$t,Ie,$t+Qt,Ie+kt,G.COLOR_BUFFER_BIT,G.NEAREST):Pi?G.copyTexSubImage3D(te,Ot,$t,Ie,tn+ii,he,Se,Qt,kt):G.copyTexSubImage2D(te,Ot,$t,Ie,he,Se,Qt,kt);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Pi?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(te,Ot,$t,Ie,tn,Qt,kt,Xt,Je,vn,Ye.data):Y.isCompressedArrayTexture?G.compressedTexSubImage3D(te,Ot,$t,Ie,tn,Ye.width,Ye.height,Xt,Je,Ye.data):G.texSubImage3D(te,Ot,$t,Ie,tn,Qt,kt,Xt,Je,vn,Ye):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ot,$t,Ie,Qt,kt,Je,vn,Ye.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ot,$t,Ie,Ye.width,Ye.height,Je,Ye.data):G.texSubImage2D(G.TEXTURE_2D,Ot,$t,Ie,Qt,kt,Je,vn,Ye);wt.pixelStorei(G.UNPACK_ROW_LENGTH,Mn),wt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ge),wt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ri),wt.pixelStorei(G.UNPACK_SKIP_ROWS,pn),wt.pixelStorei(G.UNPACK_SKIP_IMAGES,$s),Ot===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&G.generateMipmap(te),wt.unbindTexture()},this.initRenderTarget=function(w){ae.get(w).__webglFramebuffer===void 0&&ce.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ce.setTextureCube(w,0):w.isData3DTexture?ce.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ce.setTexture2DArray(w,0):ce.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){st=0,K=0,j=null,wt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};function ah(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new on;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0,m=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let p=0;p<m.count;++p)d.push(m.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Kf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let m=[];for(let y=0;y<o[h].length;++y)m.push(o[h][y][f]);let p=Kf(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Kf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Wn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Rn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,m=h.count;f<m;f++)for(let p=0;p<e;p++){let y=h.getComponent(f,p);a.setComponent(f+d,p,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Km=new Float64Array(1),m8=new Int32Array(Km.buffer);function cc(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let C=0;C<r;C++)o[3*C+0]=s.getX(C),o[3*C+1]=s.getY(C),o[3*C+2]=s.getZ(C)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let C=0;C<c;C++){let A=9*C,_=o[A+0],E=o[A+1],B=o[A+2],I=o[A+3],L=o[A+4],Z=o[A+5],F=o[A+6],k=o[A+7],J=o[A+8],st=F-I,K=k-L,j=J-Z,b=_-I,V=E-L,Q=B-Z,tt=K*Q-j*V,it=j*b-st*Q,z=st*V-K*b,rt=1/(Math.sqrt(tt*tt+it*it+z*z)||1);h[3*C+0]=tt*rt,h[3*C+1]=it*rt,h[3*C+2]=z*rt}let d=new Int32Array(r),f=new Float64Array(r*3),m=1;for(;m<r*2;)m<<=1;let p=m-1,y=new Int32Array(m),x=0;for(let C=0;C<r;C++){let A=3*C,_=Math.trunc(o[A+0]*l),E=Math.trunc(o[A+1]*l),B=Math.trunc(o[A+2]*l),I=(Math.imul(_,73856093)^Math.imul(E,19349663)^Math.imul(B,83492791))&p;for(;;){let L=y[I];if(L===0){let F=3*x;f[F+0]=_,f[F+1]=E,f[F+2]=B,y[I]=x+1,d[C]=x++;break}let Z=3*(L-1);if(f[Z+0]===_&&f[Z+1]===E&&f[Z+2]===B){d[C]=L-1;break}I=I+1&p}}let g=new Int32Array(x+1);for(let C=0;C<r;C++)g[d[C]+1]++;for(let C=0;C<x;C++)g[C+1]+=g[C];let v=new Int32Array(r),R=g.slice(0,x);for(let C=0;C<c;C++){let A=3*C;v[R[d[A+0]]++]=C,v[R[d[A+1]]++]=C,v[R[d[A+2]]++]=C}let T=new Float32Array(r*3);for(let C=0;C<c;C++){let A=3*C,_=h[A+0],E=h[A+1],B=h[A+2];for(let I=0;I<3;I++){let L=A+I,Z=d[L],F=0,k=0,J=0;for(let K=g[Z],j=g[Z+1];K<j;K++){let b=3*v[K],V=h[b+0],Q=h[b+1],tt=h[b+2];_*V+E*Q+B*tt>a&&(F+=V,k+=Q,J+=tt)}let st=1/(Math.sqrt(F*F+k*k+J*J)||1);T[3*L+0]=F*st,T[3*L+1]=k*st,T[3*L+2]=J*st}}return n.setAttribute("normal",new Rn(T,3,!1)),n}var Wo=[["C2547",550.12,343.72,2.32,4.63,0],["R2517",549.8,337.07,2.32,4.64,0],["C0191",553.89,434.87,2.32,4.63,0],["A0169",553.91,450.09,2.32,4.63,0],["A0195",553.89,443.42,2.32,4.63,0],["C0180",553.91,456.75,2.32,4.63,0],["FL2506",543.74,302.75,12.36,6.18,0],["L2503",534.57,302.57,2.32,4.63,0],["C2557",536.95,309.67,2.32,4.63,0],["C2559",540.47,309.67,2.32,4.63,0],["C2548",547.28,309.23,4.63,2.32,0],["C2540",533.1,309.61,2.78,5.1,0],["R2526",530.73,302.58,2.32,4.63,0],["U2501",535.11,329.13,23.17,30.9,0],["C2546",549.57,330.43,2.32,4.63,0],["C2549",549.52,323.7,2.32,4.63,0],["R2518",549.56,316.1,2.32,4.63,0],["C2554",537.86,348.7,2.32,4.63,0],["C2556",541.5,348.74,2.32,4.63,0],["C2545",532.03,347.46,5.1,2.78,0],["FL2509",547.58,353.7,6.18,12.36,0],["C2533",541.72,357.38,2.32,4.63,0],["C2534",534.66,357.41,2.32,4.63,0],["R2534",538.2,357.42,2.32,4.63,0],["J0130",546.92,376.92,16.99,9.27,0],["R3213",551.16,408.97,4.63,2.32,0],["R3212",551.16,405.11,4.63,2.32,0],["C7394",551.34,412.89,4.79,2.47,0],["C6249",534.17,408.2,2.32,4.63,0],["C7396",544.38,420.01,4.63,2.32,0],["C7393",551.31,416.53,4.63,2.32,0],["C7391",551.17,420.06,4.63,2.32,0],["C7390",535.18,426.06,7.72,3.86,0],["C7395",535.18,420.43,8.5,4.63,0],["C0138",548.58,435.4,4.63,2.32,0],["A0171",548.58,454.97,4.63,2.32,0],["J0131",538.42,443.73,16.99,9.27,0],["J0128",546.92,466.56,16.99,9.27,0],["C1801",532.21,510.93,2.32,4.63,0],["C2542",529.35,309.61,2.32,4.63,0],["C2532",526.91,302.37,2.32,4.63,0],["C2543",525.03,347.24,4.63,2.32,0],["R2516",524.19,354.55,3.86,7.72,0],["C2537",529.87,354.45,4.63,8.5,0],["C1838",531.13,492.48,4.63,2.32,0],["Y1800",520.57,509.38,12.36,9.27,0],["U1802",521.04,494.79,10.81,10.81,0],["C1853",531.08,496.18,4.63,2.32,0],["C1839",531.01,499.71,4.63,2.32,0],["C6766",511.87,528.5,2.32,4.63,0],["R6112",517.56,530.67,4.63,2.32,0],["R6703",517.59,526.72,4.63,2.32,0],["C6110",517.48,538.39,3.09,1.54,0],["R6110",517.48,541.9,4.63,2.32,0],["R6111",517.48,548.93,4.63,2.32,0],["C6112",517.48,534.88,4.63,2.32,0],["C6111",517.48,545.42,4.63,2.32,0],["J6101",532.24,542.59,20.08,32.44,0],["C1841",510.09,499.24,4.79,2.47,0],["C1840",510.09,495,5.1,2.78,0],["TP6106",500.79,557.77,1.8,1.8,0],["TP6103",503.42,570.03,1.8,1.8,0],["C6103",505.53,574.51,4.63,2.32,0],["C6102",505.46,578.59,4.63,2.32,0],["J0138",474.32,271.23,16,9,-90],["U6106",488.41,570.78,23.17,19.31,0],["TP6105",472.16,563.24,1.8,1.8,0],["TP6104",472.8,567.51,1.8,1.8,0],["TP5306",472.58,571.92,1.8,1.8,0],["TP6107",478.28,583.59,1.8,1.8,0],["C0192",460.58,274.85,4.63,2.32,0],["A0192",457.3,271.27,4.63,2.32,0],["C0100",453.93,274.85,4.63,2.32,0],["A0190",464.02,271.27,4.63,2.32,0],["A0181",466.42,276.46,2.32,4.63,0],["R7346",459.25,568.08,2.32,4.63,0],["TP6108",470.22,559.42,1.8,1.8,0],["C5334",458.87,574.65,1.54,3.09,0],["R3221",471.63,580.07,4.63,2.32,0],["R3220",471.63,576.2,4.63,2.32,0],["A0188",443.75,271.27,4.63,2.32,0],["C0113",448.85,273.07,2.32,4.63,0],["TP6005",434.73,429.27,1.8,1.8,0],["C6020",434.15,437.36,2.32,4.63,0],["U5303",444.53,570.74,23.17,15.45,0],["C6018",428.94,428.28,4.63,2.32,0],["C6017",428.94,431.95,4.79,2.47,0],["R3225",428.94,439.16,4.63,2.32,0],["R3224",428.94,435.62,4.63,2.32,0],["L6005",420.5,454.66,6.56,12.74,0],["L6006",411.87,454.62,6.56,12.74,0],["C6065",419.75,465.06,4.63,2.32,0],["C5388",428.64,567.07,4.63,8.5,0],["C5336",421.08,571.66,6.95,13.13,0],["C5330",427.6,576.31,2.32,4.63,0],["C6250",392.64,278.27,2.32,4.63,0],["L6004",397.47,436.97,12.36,15.45,0],["U6005",415.39,437.07,19.04,17.67,0],["C6024",398.31,450.7,13.13,6.95,0],["C6025",398.43,459.49,13.13,6.95,0],["C6026",398.24,468.25,13.13,6.95,0],["C6023",410.46,468.62,4.64,2.32,0],["C6066",411.86,464.97,4.63,2.32,0],["C4805",396.14,480.34,6.95,13.13,0],["C4804",406.09,480.24,6.95,13.13,0],["U4800",402.99,508.93,9.35,15.52,0],["L4804",401.6,494.71,15.45,9.27,0],["C5332",394.43,505.65,3.09,1.55,0],["C5331",394.43,502.7,3.09,1.55,0],["R4600",410.63,508.27,2.32,4.63,0],["C5333",406.84,523.42,8.88,5.02,0],["C6401",398.51,526.91,5.02,8.88,0],["C4803",406.88,529.81,8.88,5.02,0],["L6401",403.4,543.91,15.45,19.31,0],["L5301",407.45,572.09,15.45,12.36,0],["C5335",405.99,559.64,13.13,6.95,0],["DS6200",391.72,255.81,4.63,2.32,0],["R6204",391.63,268.52,4.63,2.32,0],["Q6200",383.32,266.81,7.61,4.52,0],["J6201",379.31,291.57,20.08,32.44,0],["C5108",384.84,314.65,8.5,4.63,0],["L2300",374.48,330.46,2.32,4.63,0],["FL2333",380.49,332.08,6.95,8.5,0],["C2523",380.16,351.95,4.63,2.32,0],["C2524",380.38,344.89,4.63,2.32,0],["R2512",380.25,348.41,4.63,2.32,0],["C2311",380.95,338.87,4.63,2.32,0],["FL2513",382.02,358.75,6.95,8.5,0],["C2511",372.48,357.05,2.32,4.63,0],["C2583",375.25,370.87,2.32,4.63,0],["C2582",380.41,365.56,4.63,2.32,0],["R2535",380.43,369.09,4.63,2.32,0],["C2522",376.31,379.6,4.63,2.32,0],["C2521",376.33,376.01,4.63,2.32,0],["C2564",376.72,385.24,4.63,2.32,0],["C2536",382.57,390.01,4.63,2.32,0],["R2528",375.2,391.47,2.32,4.64,0],["FL2510",377.1,403.35,8.5,6.95,0],["C2535",383.81,402.46,2.32,4.63,0],["C2565",376.34,397.12,4.63,2.32,0],["R2531",383.84,395.69,2.32,4.63,0],["C6021",385.42,424.98,4.63,2.32,0],["C6022",384.45,430.11,8.88,5.02,0],["TP2203",372.8,423.22,1.8,1.8,0],["TP2201",378.18,423.64,1.8,1.8,0],["C3866",382.26,453.49,2.47,4.79,0],["C5106",387.25,451.07,4.63,8.5,0],["R3133",384.37,472.17,4.63,2.32,0],["C5105",387.14,463.28,4.63,8.5,0],["R4706",384.33,475.78,4.63,2.32,0],["R3301",384.45,483.38,4.63,2.32,0],["R3302",384.53,487.95,4.63,2.32,0],["R3303",384.53,491.62,4.63,2.32,0],["C3988",384.06,479.43,4.79,2.47,0],["R3304",384.53,495.28,4.63,2.32,0],["C5100",384.53,498.95,4.79,2.47,0],["C3981",384.53,502.81,4.79,2.47,0],["RT4204",386.74,507.12,4.63,2.32,0],["TP6004",388.77,514.55,1.8,1.8,0],["TP3104",372.92,533.92,1.8,1.8,0],["TP3102",381.54,533.63,1.8,1.8,0],["TP3101",382.84,529.42,1.8,1.8,0],["C6406",384.63,544.85,13.13,6.95,0],["C6408",390.04,531.89,6.95,13.13,0],["C6438",372.23,544.39,6.18,12.36,0],["TP3103",377.22,533.91,1.8,1.8,0],["TP2402",378.63,537.92,1.8,1.8,0],["R6414",381.54,569.59,4.63,2.32,0],["L6403",387.25,557.94,12.36,15.45,0],["C6416",389.81,575.7,13.13,6.95,0],["RT4205",372.13,271.91,4.63,2.32,0],["R3215",364.65,286.24,4.63,2.32,0],["R3214",364.65,289.75,4.63,2.32,0],["R3226",364.65,282.72,4.63,2.32,0],["R3227",364.65,279.21,4.63,2.32,0],["R6210",364.65,293.27,4.63,2.32,0],["R6209",366.04,308.12,2.32,4.63,0],["C6243",374.05,314.7,7.72,3.86,0],["C2712",351.99,334.86,1.54,3.09,0],["C2356",369.38,327.25,4.63,2.32,0],["C2300",360.39,334.59,4.63,2.32,0],["C6251",365.98,315.09,2.32,4.64,0],["R2300",362.08,327.31,4.63,2.32,0],["R2333",360.51,330.99,4.63,2.32,0],["U2300",367.6,336.32,5.41,8.5,0],["R2511",365.33,347.53,7.72,3.86,0],["C2500",365.42,353.28,8.5,4.63,0],["RT2402",358.28,348.98,2.32,4.63,0],["L2303",360.58,340.61,4.63,2.32,0],["C2517",358.6,358.6,4.63,2.32,0],["C2518",366.87,358.87,5.1,2.78,0],["U2500",360.94,377.2,23.17,30.89,0],["C2574",355.98,395.28,4.63,2.32,0],["L2507",357.33,402.96,2.32,4.63,0],["C2576",369.51,396.98,2.32,4.63,0],["C2515",365.08,396.7,2.32,4.63,0],["C2513",361.16,396.68,2.78,5.1,0],["C3995",354.44,430.66,8.88,5.02,0],["R3124",358.41,533.22,4.63,2.32,0],["TP3109",364.04,533.71,1.8,1.8,0],["TP3108",368.5,533.77,1.8,1.8,0],["C3853",353.13,534.57,2.47,4.79,0],["C6459",364.22,544.35,6.18,12.36,0],["U6401",368.63,561.33,15.99,15.99,0],["C6418",373.1,575.75,13.13,6.95,0],["C6423",356.37,574.37,13.13,6.95,0],["C6030",334.63,312.71,4.63,2.32,0],["R6025",339.82,310.88,2.32,4.63,0],["J6202",353.83,307.79,16,9,0],["C2714",337.55,332.88,3.09,1.55,0],["C2713",339.79,335.97,3.09,1.54,0],["C2717",349.97,330.96,3.09,1.55,0],["C2704",341.79,329.71,2.32,4.63,0],["R2704",345.33,329.03,2.32,4.63,0],["R6069",334.6,316.31,4.63,2.32,0],["C2705",350.74,327.49,5.1,2.78,0],["C2703",347.28,335.75,5.1,2.78,0],["C2715",333.53,340.32,3.09,1.54,0],["R2520",342.14,347.23,4.63,2.32,0],["R2519",341.94,352.67,4.63,2.32,0],["R2525",340.76,340.65,2.32,4.63,0],["R2523",345.88,341.72,4.63,2.32,0],["R2524",351.16,340.94,2.32,4.63,0],["R2521",349.91,349.7,2.32,4.63,0],["L2504",341.96,375.53,4.64,2.32,0],["L2505",341.89,369.98,4.63,2.32,0],["L2501",341.59,364.52,4.63,2.32,0],["R2522",340.37,359.4,2.32,4.63,0],["R2502",345.47,357.85,4.63,2.32,0],["L2500",342.38,381,4.63,2.32,0],["L2508",346.71,393.93,2.32,4.63,0],["C2419",341.21,385.6,4.63,2.32,0],["C2596",346.72,387.06,2.32,4.63,0],["L2506",340.04,393.12,2.32,4.64,0],["C2726",332.34,397.4,3.09,1.55,0],["C2725",332.44,400.11,3.09,1.55,0],["C2579",333.4,404.86,2.32,4.63,0],["C2578",337.32,404.7,2.32,4.63,0],["C2519",338.36,398.72,4.63,2.32,0],["S2505",348.79,403.21,7.72,7.72,0],["C4808",339.39,430.15,8.11,5.02,0],["R3129",331.69,430.22,2.32,4.63,0],["C3705",347.05,430.93,2.47,4.79,0],["C6430",346.12,541.92,13.13,6.95,0],["C5523",334.22,543.53,4.63,2.32,0],["C3706",347.06,534.22,2.47,4.79,0],["C3710",337.14,534.4,2.78,5.1,0],["C3712",333.06,534.4,2.78,5.1,0],["TP6001",331.3,539.66,1.8,1.8,0],["L6404",351.55,567.26,7.72,3.86,0],["C5505",332.76,553.86,6.95,13.13,0],["L6402",348.79,555.27,19.31,15.45,0],["C2200",311.88,314.46,2.32,4.63,0],["C6031",327.77,312.72,4.63,2.32,0],["L6007",320.96,312.71,4.64,2.32,0],["C2731",324.74,335.81,5.1,2.78,0],["C2727",331.67,333.09,5.1,2.78,0],["C2721",325.82,331.41,1.54,3.09,0],["C2718",320.15,331.39,1.55,3.09,0],["C2724",322.88,331.39,1.55,3.09,0],["R2413",314.84,330.05,3.09,1.55,0],["C6032",327.73,316.32,4.63,2.32,0],["R6024",320.98,316.32,4.63,2.32,0],["C2710",333.58,328.07,8.5,4.63,0],["C2711",315.85,340,3.09,1.54,0],["C2719",319.89,338.89,1.54,3.09,0],["C2619",311.99,339.6,1.55,3.09,0],["R2711",332.15,336.87,4.63,2.32,0],["C2729",316.55,335.3,2.78,5.1,0],["C2707",324.69,339.81,5.1,2.78,0],["C2709",313.4,405.15,3.09,1.55,0],["C2723",323.42,404.52,1.55,3.09,0],["C2720",323.49,397.82,3.09,1.55,0],["C2730",328.54,405.82,3.09,1.55,0],["C2722",323.49,400.59,3.09,1.55,0],["C2403",315.41,399.37,2.32,4.63,0],["R2406",319.07,399.32,2.32,4.64,0],["C2716",327.74,399.26,2.78,5.1,0],["C3868",323.69,430.11,2.47,4.79,0],["C3709",317.39,429.99,2.47,4.79,0],["U3100",325.66,482.51,108.13,95.77,0],["TP4204",323.98,534.01,1.8,1.8,0],["R3130",328.28,534.26,2.32,4.63,0],["C3708",320.09,534.18,2.47,4.79,0],["TP6006",318.22,543.4,1.8,1.8,0],["TP6003",328.66,543,1.8,1.8,0],["TP6002",324.17,541.27,1.8,1.8,0],["C5506",315.27,555.53,6.95,13.13,0],["C5507",324.05,553.8,6.95,13.13,0],["C2202",301.02,314.3,2.32,4.64,0],["C2203",304.67,314.3,2.32,4.64,0],["C2213",295.78,312.6,4.63,2.32,0],["R2202",308.29,314.3,2.32,4.64,0],["C2615",292.54,331.88,1.54,3.09,0],["R2601",299.69,332.08,1.55,3.09,0],["R2414",310.91,331.2,1.55,3.09,0],["R2401",308.06,331.22,1.55,3.09,0],["C2205",295.74,316.17,4.63,2.32,0],["C2622",295.93,331.29,2.78,5.1,0],["C2621",304.14,331.05,2.78,5.1,0],["R2621",301.66,337.55,1.54,3.09,0],["R2612",298.9,337.55,1.54,3.09,0],["C2706",295.4,338.3,2.78,5.1,0],["C2708",305.72,338.35,2.78,5.1,0],["U2400",311.13,368.94,52.91,52.91,0],["C2618",297.44,398.93,1.54,3.09,0],["R2419",294.35,398.93,1.55,3.09,0],["C2728",307.37,405.15,4.63,2.32,0],["TP2406",298.63,404.31,1.8,1.8,0],["TP2405",304.26,398.76,1.8,1.8,0],["TP2404",308.47,398.12,1.8,1.8,0],["TP2403",293.21,404.71,1.8,1.8,0],["C3704",302.96,429.83,2.47,4.79,0],["C3711",309.42,429.83,2.78,5.1,0],["TP3106",297.17,533.86,1.8,1.8,0],["C4807",312.74,535.23,8.11,5.02,0],["C5522",303.08,543.51,2.32,4.63,0],["C5521",299.52,543.53,2.32,4.63,0],["R3128",292.78,534.52,2.32,4.63,0],["C3854",301.3,536.44,2.47,4.79,0],["C3703",305.27,534.77,2.47,4.79,0],["C5503",310.16,543.81,8.88,5.02,0],["TP3111",297.26,538.09,1.8,1.8,0],["R5504",303.55,575.88,2.32,4.63,0],["R5503",307.09,575.9,2.32,4.63,0],["C2218",290.54,314.31,2.32,4.63,0],["C2217",283.31,314.35,2.32,4.63,0],["C2216",279.39,314.35,2.32,4.63,0],["C2215",275.74,314.26,2.32,4.63,0],["C2211",272.2,314.32,2.32,4.64,0],["R2206",287,314.31,2.32,4.63,0],["C2616",282.98,333.73,3.09,1.55,0],["C2600",278.79,330.65,8.5,4.6,-45],["C2614",288.22,329.85,4.63,8.5,0],["C2702",291.38,338.62,2.78,5.1,0],["C2701",287.34,338.65,2.78,5.1,0],["C2625",276.7,344.04,5.1,2.78,0],["C2610",275.87,348.04,5.1,2.78,0],["C2609",283.34,338.4,2.78,5.1,0],["C2612",277.91,353.03,8.5,4.63,0],["C2623",282,361.47,2.78,5.1,0],["C2608",282,368.42,2.32,4.63,0],["C3601",280.5,375.1,4.63,2.32,0],["C2604",277.75,361.47,2.78,5.1,0],["C2607",277.75,368.42,2.78,5.1,0],["C2405",280.5,385.64,4.63,2.32,0],["C2406",280.5,382.13,4.63,2.32,0],["C3602",280.5,378.61,4.63,2.32,0],["R2410",280.5,392.67,4.63,2.32,0],["R2411",280.5,389.16,4.63,2.32,0],["TP4209",273.18,380.96,1.8,1.8,0],["R2408",287.02,400.86,3.09,1.55,0],["R2416",291.27,398.93,1.55,3.09,0],["R2415",287.02,397.77,3.09,1.55,0],["R2407",287.84,404.58,4.63,2.32,0],["TP2400",281.45,399.16,1.8,1.8,0],["R3123",289.55,431.59,4.63,2.32,0],["TP3105",287.82,423.06,1.8,1.8,0],["TP1611",271.67,428.57,1.8,1.8,0],["C3101",287.55,533.29,4.63,2.32,0],["C5610",284.52,538.91,4.63,2.32,0],["C5518",288.66,543.87,8.88,5.02,0],["C5605",278.31,534.08,8.5,4.63,0],["C5603",275.49,540.85,8.5,4.63,0],["U5503",297.29,558.47,25.73,21.5,0],["C5514",279.16,560.57,6.95,13.13,0],["C5509",276.23,571.16,4.63,2.32,0],["C5504",293.37,575.73,13.13,6.95,0],["RT5501",277.93,576.6,2.32,4.63,0],["C5511",282.51,575.09,4.25,8.11,0],["R2620",268.92,349.36,4.64,2.32,0],["C2601",274.95,338.99,8.5,4.63,0],["C2613",270.71,354.58,2.78,5.1,0],["C2620",270.53,373.98,5.1,2.78,0],["R2602",264.23,362.63,3.09,1.55,0],["R2428",264.23,366.11,3.09,1.55,0],["R2427",264.23,369.2,3.09,1.55,0],["R2409",264.23,375.38,3.09,1.55,0],["R2418",264.23,372.29,3.09,1.55,0],["R2613",264.23,359.54,3.09,1.55,0],["C2605",271.16,365.66,4.63,2.32,0],["C2624",266.52,354.64,2.47,4.79,0],["C2611",270.07,359.81,5.1,2.78,0],["C2606",271.15,369.46,5.1,2.78,0],["R2417",264.23,378.46,3.09,1.55,0],["TP2401",265.2,382.07,1.8,1.8,0],["R1609",262.16,412.94,4.63,2.32,0],["R1608",262.1,416.59,4.63,2.32,0],["R1612",262.03,432.39,4.63,2.32,0],["C1763",269.04,420.36,4.79,2.47,0],["C1754",262.19,420.33,4.79,2.47,0],["TP1615",266.38,428.9,1.8,1.8,0],["TP1614",261.31,424.19,1.8,1.8,0],["TP1610",265.91,424.55,1.8,1.8,0],["C1601",261.88,452.09,4.63,2.32,0],["C1766",262.1,447.88,4.79,2.47,0],["C1764",262.1,443.8,4.79,2.47,0],["C1762",262.08,436.39,4.79,2.47,0],["C1760",262.08,440.07,4.79,2.47,0],["C3605",262.04,473.59,4.63,2.32,0],["C3604",261.91,469.83,4.63,2.32,0],["C3603",261.86,466.27,4.63,2.32,0],["C1604",261.88,459.11,4.63,2.32,0],["C1603",261.88,462.63,4.63,2.32,0],["C1602",261.88,455.6,4.63,2.32,0],["R3134",269.02,465.14,2.32,4.63,0],["C3606",262.07,477.11,4.63,2.32,0],["R3126",268.68,479.26,2.32,4.63,0],["R1615",262.1,481.12,4.63,2.32,0],["C1774",261.76,485.85,4.79,2.47,0],["C1750",255,485.85,4.79,2.47,0],["TP5601",268.6,486.99,1.8,1.8,0],["C5601",267.76,508.68,2.47,4.79,0],["TP7307",268.6,500.79,6,6,0],["TP3303",268.53,495.99,1.8,1.8,0],["C5606",267.76,515.48,2.32,4.63,0],["C5609",267.74,529.77,2.47,4.79,0],["C5608",267.76,522.22,2.47,4.79,0],["C5502",274.43,548.28,13.13,6.95,0],["C5604",269.55,535.25,4.63,2.32,0],["C5607",267.75,540.8,2.47,4.79,0],["C5517",270.34,560.57,6.95,13.13,0],["C5524",269.05,571.13,4.63,2.32,0],["C5513",270.84,576.06,8.5,4.63,0],["C0529",236.03,369.12,3.09,1.54,0],["C0535",238.34,381.02,2.32,4.63,0],["L0537",235.28,387.87,2.32,4.63,0],["R1611",247.34,405.91,4.63,2.32,0],["C1773",254.11,405.88,4.79,2.47,0],["C1748",240.58,405.93,4.79,2.47,0],["TP1613",249.74,485.74,1.8,1.8,0],["TP1612",245.37,485.74,1.8,1.8,0],["TP1607",241.09,485.71,1.8,1.8,0],["L1100",224.23,343.67,1.54,3.09,0],["C1104",220.73,337.72,3.09,1.55,0],["C1106",215.63,337.73,3.09,1.55,0],["C1103",224.23,348.69,1.54,3.09,0],["C1109",230.07,355.4,3.09,1.55,0],["L1112",225.44,360.95,3.09,1.55,0],["C0517",221.82,365.62,1.54,3.09,0],["C0528",225.84,369.18,3.09,1.55,0],["C0508",217.88,367.65,3.09,1.55,0],["C0584",217.91,361.39,3.09,1.55,0],["C1175",224.22,357.05,1.54,3.09,0],["C0543",221.82,368.09,1.54,3.09,0],["S0501",233.72,373.84,8.5,5.41,0],["FL0528",232.65,362.4,6.95,8.5,0],["L0566",230.84,369.1,3.09,1.55,0],["L0565",224.69,365.23,1.55,3.09,0],["FL0525",218.22,381.05,15.45,19.31,0],["C0536",229.43,380.24,2.32,4.63,0],["C0537",229.95,385.96,4.63,2.32,0],["C1784",227.18,405.92,4.79,2.47,0],["C1780",233.83,405.8,4.79,2.47,0],["C1779",220.28,405.8,4.79,2.47,0],["R6401",233.54,485.66,4.63,2.32,0],["C1711",219.12,485.71,4.79,2.47,0],["C1710",225.99,485.71,4.79,2.47,0],["TP1602",213.85,485.83,1.8,1.8,0],["L1176",199.62,350.53,3.09,1.54,0],["L1101",194.92,346.75,3.09,1.54,0],["C1102",199.9,346.76,3.09,1.55,0],["C1105",210.28,337.67,3.09,1.55,0],["C1107",205.31,337.67,3.09,1.54,0],["C1157",195.64,350.89,1.54,3.09,0],["C0554",196.34,354.76,3.09,1.55,0],["C0553",193.87,354.76,3.09,1.55,0],["C0412",199.46,343.34,3.09,1.55,0],["L0419",199.46,340.31,3.09,1.55,0],["L0508",196.13,357.56,3.09,1.54,0],["C0542",207.41,371.79,1.55,3.09,0],["C0594",200.79,373.82,3.09,1.55,0],["S0502",212.19,364.86,5.41,8.5,0],["C0523",198.32,373.82,3.09,1.54,0],["C0533",194.1,375.03,1.54,3.09,0],["C0534",207.41,369.32,1.55,3.09,0],["L0511",204.45,369.33,1.55,3.09,0],["FL0527",196.67,365.71,8.5,11.58,0],["L0564",208,378.72,1.54,3.09,0],["L0543",200.79,376.79,3.09,1.54,0],["C0539",208.01,383.72,1.55,3.09,0],["C0505",197.94,389.66,3.09,1.55,0],["FL0512",201.88,383.09,6.95,8.5,0],["L0501",208.02,388.69,1.54,3.09,0],["L0542",203,389.64,3.09,1.55,0],["R1614",193.83,406.67,1.55,3.09,0],["C1783",213.59,405.82,4.79,2.47,0],["C1778",206.81,405.75,4.79,2.47,0],["C1749",199.83,405.84,4.79,2.47,0],["U1601",227.13,445.51,61.02,74.15,0],["TP1606",193.47,444.04,1.8,1.8,0],["C1755",204.05,485.61,4.79,2.47,0],["C1747",197.2,485.59,4.79,2.47,0],["TP1601",209.51,485.83,1.8,1.8,0],["C1136",183.2,350.83,3.09,1.55,0],["C1137",188.26,350.84,3.09,1.54,0],["C1129",179.56,342.99,1.54,3.09,0],["C1131",179.57,337.99,1.55,3.09,0],["C1142",188.24,348.02,3.09,1.55,0],["C1135",176.54,337.99,1.55,3.09,0],["C0418",182.47,343.69,1.54,3.09,0],["C1162",188.29,353.67,3.09,1.55,0],["FL0406",191.68,340.51,8.5,6.95,0],["C0419",182.47,341.22,1.54,3.09,0],["C1139",183.22,348.03,3.09,1.55,0],["L1110",173.74,338.03,1.54,3.09,0],["C1133",176.54,342.99,1.55,3.09,0],["L1107",173.73,342.99,1.54,3.09,0],["L0418",185.19,341.2,1.55,3.09,0],["L1160",183.15,353.68,3.09,1.55,0],["C1146",183.15,356.61,3.09,1.55,0],["C1125",173.21,371.13,1.55,3.09,0],["C0552",187.51,366.75,1.54,3.09,0],["C1119",181.1,369.02,1.55,3.09,0],["C1121",184.46,363.41,1.54,3.09,0],["C0551",187.51,369.22,1.54,3.09,0],["C1141",188.3,356.56,3.09,1.54,0],["L0529",191.37,375.06,1.54,3.09,0],["C1114",177.14,373.28,1.55,3.09,0],["C1118",181.65,363.46,1.54,3.09,0],["C1120",183.07,359.48,3.09,1.55,0],["L0554",190.27,366.76,1.54,3.09,0],["L0534",191.54,384.48,1.54,3.09,0],["L0589",174.63,381.17,1.54,3.09,0],["C0540",191.54,382.01,1.55,3.09,0],["C0545",177.46,380.35,1.55,3.09,0],["L0586",173.06,376.2,1.55,3.09,0],["L0574",176.51,386.79,3.09,1.54,0],["C0502",177.46,382.82,1.55,3.09,0],["FL0523",184.81,376,8.5,6.95,0],["L0562",176.54,389.54,3.09,1.55,0],["R1613",191.01,406.65,1.54,3.09,0],["C1782",192.7,411.58,4.79,2.47,0],["C1742",192.65,415.28,4.79,2.47,0],["C1741",192.65,418.95,4.79,2.47,0],["C1829",190.67,425.44,8.88,5.02,0],["C1827",190.81,431.82,8.88,5.02,0],["C1815",186.57,416.41,4.63,8.5,0],["C1770",192.14,454.37,4.79,2.47,0],["C1777",191.97,463.47,4.79,2.47,0],["C1776",192.03,467.34,4.79,2.47,0],["C1769",192.09,458.47,4.79,2.47,0],["TP1609",185.53,471.12,1.8,1.8,0],["R1310",190.71,482.96,3.09,1.55,0],["R1311",190.71,486.04,3.09,1.55,0],["C0131",190.14,479.2,4.79,2.47,0],["R0123",185.03,475.14,4.63,2.32,0],["U0102",182.39,482.48,7.72,7.72,0],["U5600",214.83,533.37,100.41,88.82,0],["C1158",155.31,344.02,3.09,1.55,0],["L1150",160.25,343.82,3.09,1.55,0],["L1151",156.91,349.62,3.09,1.54,0],["C1150",156.89,352.36,3.09,1.54,0],["C1110",169.56,338.2,3.09,1.54,0],["C1153",152.95,350.59,1.54,3.09,0],["C1159",155.33,346.74,3.09,1.54,0],["C1147",164.09,343.06,1.54,3.09,0],["C1144",166.79,342.17,1.55,3.09,0],["C1149",156.85,355.21,3.09,1.55,0],["L1104",169.52,342.29,1.54,3.09,0],["C1174",158.12,359.32,1.54,3.09,0],["C1124",173.45,367.27,3.09,1.54,0],["C1122",166.43,368.1,1.55,3.09,0],["C1123",169.17,368.08,1.54,3.09,0],["L0582",156.57,369.2,3.09,1.54,0],["C0571",164.25,371.96,3.09,1.55,0],["C1145",160.88,368.14,1.54,3.09,0],["C1130",158.05,364.68,1.54,3.09,0],["C1155",156.77,357.97,3.09,1.55,0],["L1111",153.97,360.82,3.09,1.55,0],["C1143",163.68,368.12,1.55,3.09,0],["C1128",155.12,364.69,1.54,3.09,0],["C0574",159.17,372,3.09,1.55,0],["L0576",169.25,371.96,3.09,1.55,0],["U1101",169.92,355.55,19.31,19.31,0],["C0562",171.11,389.21,3.09,1.55,0],["L0578",171.11,392.05,3.09,1.55,0],["C0580",170.73,383.54,3.09,1.54,0],["C0570",171.11,386.38,3.09,1.54,0],["C0572",171.11,394.89,3.09,1.55,0],["C0576",170.21,376.19,1.55,3.09,0],["L0567",162.68,410.68,3.09,1.55,0],["L0584",162.1,406.67,1.55,3.09,0],["L0588",165,406.67,1.54,3.09,0],["C0582",158.18,400.85,3.09,1.55,0],["C1231",163.12,414.31,4.63,2.32,0],["C1230",168.25,411.43,2.32,4.64,0],["C1235",159.56,414.31,4.63,2.32,0],["C1229",168.25,407.88,2.32,4.63,0],["C0575",162.1,401.65,1.55,3.09,0],["C0577",165,401.65,1.54,3.09,0],["C1402",166.92,426.74,5.1,2.78,0],["R1465",168.41,432.23,2.32,4.63,0],["R1420",164.04,431.92,2.32,4.63,0],["C1434",165.93,447.54,5.1,2.78,0],["C1404",157.75,445.19,2.78,5.1,0],["C1403",157.97,452.54,2.78,5.1,0],["C1406",152.61,453.86,1.54,3.09,0],["C1405",158.63,437.22,1.54,3.09,0],["R1417",166.09,443.14,4.63,2.32,0],["C1816",165.48,438.38,8.5,4.63,0],["L1301",155.18,461.68,3.09,1.54,0],["C1456",166.2,457.34,5.1,2.78,0],["C1414",154.36,457.96,3.09,1.55,0],["R1459",166.2,461.2,4.63,2.32,0],["R0122",173.95,486.01,4.63,2.32,0],["C0130",174.15,481.95,4.79,2.47,0],["TP1617",160.75,506.18,1.8,1.8,0],["TP1605",160.73,510.45,1.8,1.8,0],["TP1604",160.73,514.7,1.8,1.8,0],["TP5703",160.73,527.44,1.8,1.8,0],["TP5702",160.73,531.69,1.8,1.8,0],["TP5602",160.73,523.19,1.8,1.8,0],["TP1603",160.73,518.95,1.8,1.8,0],["TP5704",160.73,535.94,1.8,1.8,0],["TP5701",160.73,540.19,1.8,1.8,0],["J6005",139.11,284.62,16,9,0],["J6006",139.11,297.75,16,9,0],["C1151",151.51,355.28,3.09,1.55,0],["L0505",138.84,354.85,1.55,3.09,0],["C0589",151.48,345.48,1.54,3.09,0],["L0594",142.97,353.83,3.09,1.54,0],["FL0502",143.47,347.31,11.58,8.5,0],["L0503",142.86,356.8,3.09,1.54,0],["L0598",145.89,371.08,1.54,3.09,0],["L0580",149.93,366.67,3.09,1.54,0],["C1156",151.19,358.05,3.09,1.55,0],["L0509",140.19,371.19,1.54,3.09,0],["C0541",142.89,371.19,1.54,3.09,0],["C0573",151.38,371.05,1.54,3.09,0],["C0595",148.6,371.08,1.55,3.09,0],["L0523",137.1,380.5,1.54,3.09,0],["L0531",137.16,386.62,1.54,3.09,0],["C0550",137.17,393.09,1.54,3.09,0],["C0514",134.43,392.86,1.55,3.09,0],["C0561",134.37,386.54,1.55,3.09,0],["C0504",134.38,380.5,1.54,3.09,0],["U0506",153.47,386.4,28.58,24.72,0],["C0549",135.33,397.11,3.09,1.55,0],["C0531",135.33,399.94,3.09,1.55,0],["C1115",140.48,400.83,3.09,1.55,0],["C1111",145.37,409.15,1.54,3.09,0],["L0599",153.16,400.85,3.09,1.55,0],["C2333",133.56,404.63,2.32,4.63,0],["C1218",149.37,413.24,2.32,4.63,0],["C1217",148.82,405.94,2.32,4.63,0],["C1219",151.34,415.21,4.63,2.32,0],["C1216",148.82,402.39,2.32,4.63,0],["S1100",140.55,407.22,5.41,8.5,0],["C1407",153.47,433.39,5.1,2.78,0],["C1453",133.88,420,3.09,1.54,0],["C1459",138.08,418.8,1.55,3.09,0],["C1410",142.02,419.73,3.09,1.55,0],["R1430",133.92,417.22,3.09,1.55,0],["R1409",140.87,415.9,1.54,3.09,0],["C1446",153.56,450.02,3.09,1.55,0],["C1445",153.48,442.23,3.09,1.54,0],["C1411",153.5,439.44,3.09,1.54,0],["R1440",152.46,446.12,1.54,3.09,0],["R1403",153.5,436.74,3.09,1.55,0],["C1309",151.31,463.05,1.54,3.09,0],["C1460",134.89,479.28,1.54,3.09,0],["C1454",137.91,479.28,1.54,3.09,0],["C1415",140.96,479.28,1.55,3.09,0],["C1425",136.07,483.22,3.09,1.55,0],["R1410",143.73,479.29,1.55,3.09,0],["C0636",142.28,506.54,2.32,4.63,0],["L0613",138.48,509.79,2.32,4.63,0],["C0621",140.65,532.5,4.63,2.32,0],["C0620",140.65,528.95,4.63,2.32,0],["R0602",140.65,525.4,4.63,2.32,0],["C0616",142.22,513.39,2.32,4.63,0],["C0623",140.61,541.24,4.63,2.32,0],["C0625",140.62,537.2,4.64,2.32,0],["C0617",140.79,550.55,4.63,2.32,0],["L0610",140.78,546.42,4.63,2.32,0],["R0601",139.3,567.06,2.32,4.63,0],["C0627",139.3,560.33,2.32,4.63,0],["L0633",140.78,554.43,4.64,2.32,0],["C0626",139.28,574,2.32,4.63,0],["A0142",116.17,273.44,4.63,2.32,-105],["A0107",115.7,286.04,1.55,3.09,0],["C0193",121.87,278.79,4.63,2.32,45],["A0148",125.77,285.33,2.32,4.63,0],["A0187",125.77,291.97,2.32,4.63,0],["L0156",120.42,284.87,4.63,2.32,0],["L0127",116.5,299.57,2.32,4.63,0],["A0106",125.93,304.64,4.64,2.32,0],["C0137",121.13,299.57,2.32,4.63,0],["A0141",125.77,298.62,2.32,4.64,0],["C0827",130.85,319.08,2.32,4.63,0],["C0819",129.47,332.7,4.63,2.32,0],["C0826",130.86,326.25,2.32,4.63,0],["L0803",122.52,332.7,4.63,2.32,0],["L0804",117.1,334.44,2.32,4.63,0],["FL2104",121.88,349.11,15.45,19.31,0],["C2120",122.51,336.49,4.63,2.32,0],["C2121",126.06,336.49,4.63,2.32,0],["S0810",121.25,368.32,8.5,8.5,0],["C0830",128.07,361.82,1.55,3.09,0],["C0829",128.56,367.69,1.55,3.09,0],["R0808",117.88,361.4,4.63,2.32,0],["L0839",124.09,361.43,3.09,1.55,0],["L0415",126.51,383.07,1.54,3.09,0],["L0532",131.25,387.28,1.55,3.09,0],["L0533",130.37,381.89,3.09,1.54,0],["C2302",123.03,391.92,4.63,2.32,0],["C2306",117.44,391.45,2.32,4.63,0],["C2399",129.69,392.43,4.63,2.32,0],["FL0405",116.53,384.05,8.5,6.95,0],["C0410",125.08,386.98,3.09,1.55,0],["L0416",123.74,383.09,1.55,3.09,0],["C2301",126.05,408.26,2.32,4.63,0],["C2334",118.76,410,4.63,2.32,0],["C2397",119.05,396.59,4.63,2.32,0],["L2302",129.89,408.23,2.32,4.63,0],["FL2300",127.42,399.34,6.95,8.5,0],["FL2301",118.84,403.31,6.95,8.5,0],["C1470",124.28,418.8,1.55,3.09,0],["C1443",121.5,418.83,1.55,3.09,0],["C1422",127.06,418.8,1.55,3.09,0],["C1431",129.84,418.8,1.55,3.09,0],["C1462",113.19,418.87,1.55,3.09,0],["C1423",116.05,418.87,1.54,3.09,0],["R1438",118.76,418.87,1.55,3.09,0],["C1461",123.47,479.33,1.55,3.09,0],["C1401",126.17,479.33,1.55,3.09,0],["C1442",121.14,483.16,3.09,1.55,0],["C1471",129.22,479.28,1.55,3.09,0],["C1432",132.07,479.28,1.55,3.09,0],["C1424",115.26,479.25,1.55,3.09,0],["C1455",118.02,479.28,1.55,3.09,0],["C1408",120.77,479.33,1.55,3.09,0],["C1463",115.78,483.15,3.09,1.55,0],["R1431",126.09,483.16,3.09,1.55,0],["R1439",131.03,483.22,3.09,1.55,0],["C0635",115.23,509.04,2.32,4.63,0],["C0632",120.93,510.62,4.64,2.32,0],["C0618",120.93,507,4.64,2.32,0],["L0611",120.93,503.33,4.64,2.32,0],["L0635",120.91,499.63,4.63,2.32,0],["C0653",120.78,578.6,4.63,2.32,0],["C0642",129.94,576.9,2.32,4.63,0],["L0601",115.57,576.82,2.32,4.63,0],["L0636",126.42,576.9,2.32,4.63,0],["L0602",120.78,575.05,4.63,2.32,0],["C0103",94.58,259.48,2.32,4.63,0],["A0165",98.02,293.1,1.55,3.09,0],["A0160",105.97,290.5,4.63,2.32,0],["A0164",111.33,289.19,2.32,4.63,0],["J0146",106.07,280.66,16.99,9.27,-20],["C0126",97.47,300.75,3.09,1.54,0],["C0127",97.47,297.97,3.09,1.55,0],["C0176",99.06,305.49,4.64,2.32,0],["A0162",106.54,305.49,4.63,2.32,0],["A0163",114.88,305.49,4.63,2.32,0],["C0805",104.83,326.26,4.63,2.32,0],["C0806",104.8,329.93,4.63,2.32,0],["C0807",104.79,322.54,4.63,2.32,0],["C0828",95.27,317.1,2.32,4.63,0],["L0813",103,317.1,2.32,4.63,0],["L0815",99.13,317.1,2.32,4.63,0],["FL0803",106.94,337.92,8.5,10.81,0],["C0825",102.91,351.37,1.55,3.09,0],["C0831",102.91,353.84,1.55,3.09,0],["C0818",109.8,345.44,3.09,1.55,0],["C2123",111.52,354.28,2.32,4.63,0],["L0801",96.92,354.91,4.63,2.32,0],["L2123",110.3,348.79,4.63,2.32,0],["C2126",109.55,352.31,4.63,2.32,0],["C0820",102.9,346.3,1.55,3.09,0],["L0806",105.62,346.28,1.55,3.09,0],["U2102",105.34,363.78,6.18,12.36,0],["L2136",113.34,368.12,3.09,1.54,0],["C2124",112.26,361.78,1.55,3.09,0],["R2105",98.15,363.31,1.55,3.09,0],["C2125",112.26,364.25,1.55,3.09,0],["L0519",95.02,381.58,3.09,1.55,0],["C0519",103.35,385.81,1.55,3.09,0],["C0411",107.46,383.62,1.55,3.09,0],["S0503",97.02,386.38,8.5,5.41,0],["C0415",107.46,386.09,1.55,3.09,0],["C0501",107.15,390.93,3.09,1.54,0],["C0507",100,381.58,3.09,1.55,0],["C0532",95.14,391.1,3.09,1.55,0],["L0417",110.27,386.18,1.55,3.09,0],["L0527",95.14,393.88,3.09,1.55,0],["L0553",112.15,390.89,3.09,1.54,0],["L0550",112.15,405.04,1.54,3.09,0],["L0452",98.72,407.54,1.54,3.09,0],["L0512",102.1,404.92,1.55,3.09,0],["L2306",111.24,410,4.63,2.32,0],["FL0511",96.26,400.17,6.95,8.5,0],["L0552",104.99,404.92,1.55,3.09,0],["L0551",109.33,405.04,1.55,3.09,0],["FL0507",107.09,397.58,11.58,8.5,0],["C1444",96.23,418.39,1.55,3.09,0],["C1449",99.13,416.63,1.55,3.09,0],["C1457",104.62,418.89,1.55,3.09,0],["C1448",107.67,418.89,1.54,3.09,0],["C1409",110.39,418.87,1.55,3.09,0],["R1455",101.88,418.89,1.55,3.09,0],["U1301",113.6,449.11,71.21,53.99,0],["C1419",94.62,479.3,1.55,3.09,0],["C1458",97.47,479.3,1.55,3.09,0],["C1452",100.52,479.23,1.55,3.09,0],["C1421",103.38,479.23,1.55,3.09,0],["C1469",106.41,479.11,1.55,3.09,0],["C1430",109.23,479.11,1.55,3.09,0],["C1412",112.06,479.11,1.55,3.09,0],["R1456",110.82,483.15,3.09,1.55,0],["C0619",109.75,507.34,4.63,2.32,0],["L0607",108.52,501.01,2.32,4.63,0],["C0611",113.86,499.52,4.63,2.32,0],["L0615",109.75,511.01,4.63,2.32,0],["FL0601",100.31,504.95,10.81,13.9,0],["U0600",113.47,543.04,46.34,58.7,0],["C0608",108.54,576.82,2.32,4.63,0],["C0643",99.35,578.23,4.63,2.32,0],["C0631",93.48,576.33,2.32,4.63,0],["L0604",105.03,576.82,2.32,4.63,0],["L0600",112.06,576.82,2.32,4.63,0],["C0156",90.93,273.91,2.32,4.63,30],["C0142",91,259.48,2.32,4.63,0],["L0102",95.58,270.23,4.63,2.32,30],["J0145",82.49,264.54,16.99,9.27,-90],["A0140",76.92,277.38,4.63,2.32,45],["A0157",84.37,286.08,2.32,4.63,0],["C0106",94.43,275.87,2.32,4.63,30],["A0145",90.07,280.89,4.63,2.32,0],["A0105",88.23,292.98,2.32,4.63,0],["L0103",83.38,280.93,4.63,2.32,0],["A0155",94.31,286.21,4.63,2.32,45],["A0156",88.24,286.12,2.32,4.63,0],["R0801",76.32,317.12,2.32,4.63,0],["C0811",81.48,318.01,4.64,2.32,0],["C0809",80.05,354.82,4.63,2.32,0],["C0822",89.98,354.91,4.63,2.32,0],["L0817",93.13,371.71,4.63,2.32,0],["C0835",91.56,362.9,2.32,4.63,0],["L0816",93.07,368.17,4.63,2.32,0],["L1005",74.08,382.38,1.54,3.09,0],["L1000",82.9,382.42,1.54,3.09,0],["C0586",90.66,382.68,1.55,3.09,0],["C1004",90.75,393.32,1.55,3.09,0],["C1005",90.75,388.23,1.55,3.09,0],["C1020",76.79,382.38,1.55,3.09,0],["C1000",80.19,382.4,1.54,3.09,0],["C1009",75.98,408.35,1.55,3.09,0],["C1001",84.93,411.2,1.54,3.09,0],["L1001",86.18,407.33,3.09,1.55,0],["C0836",81.64,408.35,1.55,3.09,0],["C1002",90.71,403.37,1.55,3.09,0],["C1003",90.71,398.29,1.55,3.09,0],["C1011",78.78,408.35,1.55,3.09,0],["C1211",90.45,410.46,4.63,2.32,0],["C1201",90.44,414.09,4.63,2.32,0],["C1212",93.99,414.09,4.63,2.32,0],["C1209",94,410.46,4.63,2.32,0],["C1203",79.84,412.81,4.63,2.32,0],["L0451",93.5,407.31,3.09,1.55,0],["C1441",85.73,418.89,1.55,3.09,0],["C1465",74.4,434,3.09,1.55,0],["C1464",74.4,431.18,3.09,1.54,0],["C1413",76.62,419.87,3.09,1.55,0],["R1432",89.64,419.88,3.09,1.55,0],["R1441",81.73,419.99,3.09,1.55,0],["C1207",77.87,414.78,2.32,4.63,0],["C1467",74.4,454.23,3.09,1.54,0],["C1438",74.4,445.46,3.09,1.55,0],["C1417",74.4,442.6,3.09,1.55,0],["C1466",74.35,451.35,3.09,1.55,0],["C1428",74.4,456.94,3.09,1.55,0],["C1447",74.36,473.54,3.09,1.55,0],["C1435",74.38,470.67,3.09,1.55,0],["C1429",74.38,467.95,3.09,1.55,0],["C1468",74.41,465.24,3.09,1.54,0],["C1436",74.4,459.8,3.09,1.55,0],["C1416",74.39,462.5,3.09,1.54,0],["C1420",91.83,479.27,1.55,3.09,0],["C1418",88.73,479.29,1.55,3.09,0],["C1451",85.81,479.35,1.55,3.09,0],["R1309",74.21,481.48,2.32,4.63,0],["C0610",81.66,499.46,4.63,2.32,0],["C0651",82.39,503.15,4.63,2.32,0],["L0608",90.39,501.51,2.32,4.63,0],["C0633",90.71,510.59,4.63,2.32,0],["C0622",84.36,505.12,2.32,4.63,0],["C0612",90.71,506.92,4.63,2.32,0],["C0650",81.95,520.4,4.63,2.32,0],["L0603",76.07,522.2,2.32,4.63,0],["L0606",87.64,522.22,2.32,4.63,0],["C0624",83.92,518.44,2.32,4.64,0],["R0603",85.59,550.8,4.63,2.32,0],["C0603",78.72,549.17,4.63,8.5,0],["RT0701",75.08,540.14,2.32,4.63,0],["C0604",84.03,538.21,2.32,4.63,0],["C0606",80.52,538.21,2.32,4.63,0],["C0605",87.55,538.21,2.32,4.63,0],["C0629",87.58,571.33,2.32,4.63,0],["C0602",83.73,556.74,2.32,4.63,0],["C0601",87.29,556.7,2.32,4.63,0],["C0630",83.86,564.36,2.47,4.79,0],["C0628",87.52,564.36,2.32,4.63,0],["R0121",72.88,260.92,2.32,4.63,45],["J0147",63.75,270.43,16.99,9.27,-45],["U6202",72.65,291.4,5.87,5.87,0],["C0150",70.32,276.83,3.09,1.54,-45],["R0107",72.64,279.22,3.09,1.54,135],["C6206",72.58,285.67,4.63,2.32,0],["R0108",66.16,280.99,2.32,4.63,45],["C0824",60.7,317,2.32,4.64,0],["C0812",68.91,317.08,2.47,4.79,0],["C0801",72.8,317.08,2.32,4.63,0],["L0805",57.18,317,2.32,4.63,0],["U0800",74.38,336.75,52.52,30.89,0],["C0808",72.98,355.39,4.79,2.47,0],["A0126",58.11,372.72,4.63,2.32,45],["C0816",55.74,356.75,2.32,4.63,0],["C0814",67.69,356.81,2.32,4.63,0],["R0807",62.94,358.61,2.32,4.63,0],["L0800",59.25,356.75,2.32,4.63,0],["A0113",57.1,379.11,2.32,4.63,0],["A0125",58.32,384.31,4.63,2.32,0],["C1008",73.09,408.25,1.54,3.09,0],["C1007",70.19,408.16,1.54,3.09,0],["A0197",58.45,402.19,4.63,2.32,0],["C1439",73.2,422.61,3.09,1.54,0],["C1440",73.97,425.37,3.09,1.55,0],["C1450",74.02,428.36,3.09,1.55,0],["C1206",72.33,416.19,4.63,2.32,0],["C1205",70.36,414.22,2.32,4.63,0],["C1433",72.91,436.82,3.09,1.55,0],["C1437",73.54,439.77,3.09,1.55,0],["C1305",70.66,478.56,2.32,4.63,0],["C0609",75.39,503.27,4.63,2.32,0],["A0175",57.12,531.51,2.32,4.63,0],["C0716",71.54,540.16,2.32,4.63,0],["A0178",57.11,538.34,2.32,4.63,0],["CR0602",72.29,549.17,4.63,7.72,0],["C0155",53.88,565.49,2.32,4.63,0],["A0134",59.61,563.71,4.63,2.32,0],["CR0601",76.37,561.74,8.5,4.6,-135],["C0821",53.67,317,2.32,4.64,0],["C0800",45.33,331.62,2.32,4.63,0],["C0802",45.35,324.75,2.32,4.63,0],["C0837",48.43,355.01,4.63,2.32,0],["C0803",45.33,338.34,2.32,4.63,0],["C0817",45.31,345.38,2.32,4.63,0],["C0195",45.43,370.36,3.09,1.55,0],["C0196",51.4,370.36,3.09,1.55,0],["C0815",46.46,356.98,2.32,4.63,0],["S0101",50.15,378.26,8.5,11.59,0],["A0124",41.06,381.83,4.63,2.32,0],["A0123",43.2,376.54,2.32,4.63,0],["J0101",48.36,393.91,16.99,9.27,0],["A0183",42,448.13,4.63,2.32,0],["A0184",48.64,448.13,4.63,2.32,0],["A0180",55.8,448.13,4.63,2.32,0],["A0196",55.8,451.84,4.63,2.32,0],["J0100",48.42,440.19,16.99,9.27,0],["A0159",45.71,453.66,2.32,4.63,0],["A0110",50.73,453.66,2.32,4.63,0],["A0104",40.69,453.66,2.32,4.63,0],["C0197",46.07,522.56,1.55,3.09,0],["C0198",48.78,522.56,1.55,3.09,0],["A0179",54.48,522.88,4.64,2.32,0],["A0176",42.21,531.19,2.32,4.63,0],["S0103",49.61,531.95,9.27,12.36,0],["A0177",40.85,536.55,4.63,2.32,0],["A0133",51.48,540.95,4.63,2.32,0],["J0105",48.36,549.31,16.99,9.27,0],["A0128",51.34,558.58,4.63,2.32,45],["L1102",226.26,352.69,3.09,1.55,0],["C1161",228.74,352.69,3.09,1.54,0]],Or=[["A0186",42.65,348.43,2.32,4.63,0],["A0101",42.65,341.63,2.32,4.63,0],["C0139",42.65,355.22,2.32,4.63,0],["A0185",42.65,362.02,2.32,4.63,0],["A0191",42.65,368.82,2.32,4.63,0],["R7349",42.95,397,4.63,2.32,0],["R3208",42.95,393.14,4.63,2.32,0],["C2510",59.16,339.03,4.64,2.32,0],["A0116",48.34,346.67,4.64,2.32,0],["R2532",64.43,337.81,2.32,4.63,0],["A0193",48.33,367.04,4.63,2.32,0],["C7397",49.9,397,4.63,2.32,0],["R3209",49.9,393.14,4.63,2.32,0],["J6801",50.29,428.67,16.99,56.38,0],["TP6709",64.52,420.1,1.8,1.8,0],["C2571",77.34,283.88,4.63,2.32,0],["C2570",75.04,289.63,2.32,4.63,0],["C2569",75.44,294.76,4.64,2.32,0],["FL2512",67.82,299.9,7.72,3.86,0],["FL2514",73.11,337.41,3.86,7.72,0],["C2527",78.24,330.46,2.32,4.63,0],["C2526",78.16,337.37,2.32,4.63,0],["C2514",67.98,337.75,2.32,4.64,0],["J0127",61.1,352.98,15.45,16.22,0],["TP7506",64.9,437.25,1.8,1.8,0],["TP7505",64.9,432.6,1.8,1.8,0],["TP7508",69.34,462.77,1.8,1.8,0],["TP7507",69.52,457.97,1.8,1.8,0],["TP4201",79.46,476,1.8,1.8,0],["TP1817",83.5,474.16,1.8,1.8,0],["C6767",76.27,483.3,2.32,4.63,0],["C6769",72.46,483.37,2.32,4.63,0],["R3207",83.99,483.3,2.32,4.63,0],["R3206",80.14,483.3,2.32,4.63,0],["C6770",68.68,483.4,2.47,4.79,0],["J6701",77.75,516.32,16.99,56.38,0],["C6765",70.52,548.01,4.63,2.32,0],["R6113",80.12,551.65,2.32,4.63,0],["CR6102",83.84,551.6,2.32,4.63,0],["CR6104",82.35,557.16,4.63,2.32,0],["C6762",75.39,555.3,3.86,7.72,0],["C6764",69.78,555.07,4.63,8.5,0],["A0166",102.08,269.4,4.63,2.32,0],["J0133",81.57,268.02,15.45,16.22,0],["A0158",95.93,273.68,5.02,8.11,0],["C2538",84,281.45,4.63,2.32,0],["C6771",87.71,483.26,2.32,4.63,0],["TP6706",91.72,516.86,1.8,1.8,0],["TP6705",91.72,512.61,1.8,1.8,0],["TP6704",91.72,508.36,1.8,1.8,0],["TP6707",91.72,521.11,1.8,1.8,0],["R6114",87.48,551.63,2.32,4.63,0],["CR6103",91.11,551.58,2.32,4.63,0],["R6116",93.72,561.29,4.63,2.32,0],["R6115",89.65,557.17,4.64,2.32,0],["CR6105",100.73,561.28,4.63,2.32,0],["J0111",114.01,261.27,15.5,9.6,0],["A0167",108.79,269.39,4.63,2.32,0],["A0143",115.66,269.39,4.63,2.32,0],["A0100",115.5,276.13,2.32,4.63,0],["A0154",111.86,276.16,2.32,4.63,0],["A0144",104.52,275.41,8.11,5.02,0],["R6117",107.7,561.24,4.63,2.32,0],["CR6101",121.87,561.19,4.79,2.47,0],["CR6106",114.66,561.2,4.79,2.47,0],["J6102",105.13,576.19,34.76,19.46,0],["J0137",128.68,276.51,16.22,15.45,0],["C0146",140.31,473.19,2.32,4.63,0],["L0157",136.63,473.21,2.32,4.63,0],["R6118",128.85,561.19,4.63,2.32,0],["C6113",129.64,588.54,2.32,4.63,0],["C6461",138.39,574.92,2.32,4.63,0],["R6406",142.78,587,2.32,4.63,0],["R6120",137.43,581.79,2.32,4.63,0],["C6114",133.32,588.55,2.47,4.79,0],["J0120",144.13,261.27,15.5,9.6,0],["C6455",143.55,562.87,4.63,2.32,0],["C6453",143.55,570.2,4.63,2.32,0],["R6410",143.55,566.54,4.63,2.32,0],["R6403",143.55,573.87,4.63,2.32,0],["C6457",161.36,586.96,2.32,4.63,0],["C6454",153.98,587,2.32,4.63,0],["R6409",157.84,587,2.32,4.63,0],["R6407",150.31,587,2.32,4.63,0],["R6402",143.55,581.4,4.63,2.32,0],["FL2511",172.49,269.84,6.18,12.36,0],["C2304",179.76,266.32,2.32,4.63,0],["C2303",179.79,273.15,2.32,4.63,0],["C2586",163.88,265.91,4.63,2.32,0],["L2502",163.66,269.56,4.63,2.32,0],["C2505",163.64,273.16,4.63,2.32,0],["C5016",178.1,434.69,8.88,5.02,0],["C5022",176.9,452.49,4.64,2.32,0],["C5015",178.18,441.12,8.88,5.02,0],["C5017",178.13,447.5,8.88,5.02,0],["R5003",181.34,463.98,2.32,4.63,0],["C4701",173.3,464,2.47,4.79,0],["C5004",178.28,470.36,8.88,5.02,0],["C5014",178.17,457.56,8.88,5.02,0],["C5107",184.26,489.11,2.78,5.1,0],["R5055",184.05,495.93,2.32,4.64,0],["R6211",180.9,519.4,2.32,4.63,0],["C6208",180.9,526.15,2.32,4.63,0],["R6212",180.9,539.3,2.32,4.63,0],["C6207",180.9,546.48,2.32,4.63,0],["C6422",184.43,557.75,2.32,4.63,0],["C6431",183.91,586.04,2.32,4.63,0],["C6419",180.05,586.04,2.32,4.63,0],["C6458",176.22,586.08,2.32,4.63,0],["R6408",168.65,586.23,2.32,4.63,0],["R6412",164.98,586.23,2.32,4.63,0],["U2301",200.42,263.74,5.41,8.5,0],["C2308",200.51,272.29,2.32,4.63,0],["R2302",196.6,272.43,2.32,4.63,0],["C2310",185.48,274.1,4.63,2.32,0],["L2304",193.07,261.81,4.63,2.32,0],["FL2334",189.24,268,8.5,6.95,0],["C5018",193.65,434.07,8.88,5.02,0],["L5003",192.37,443.34,15.45,9.27,0],["C4903",201.98,487.44,4.79,2.47,0],["C4905",191.36,490.74,8.88,5.02,0],["C4904",191.17,497.13,8.88,5.02,0],["C5102",194.76,509.92,5.1,2.78,0],["J6200",194.33,531.39,16.99,33.98,0],["C6247",192.14,552.21,4.63,2.32,0],["CR6201",184.88,552.22,4.79,2.47,0],["C6414",190.31,557.95,2.32,4.63,0],["C6456",193.95,557.85,2.32,4.63,0],["R6404",201.29,557.65,2.32,4.63,0],["C6434",187.58,586.04,2.32,4.63,0],["C2305",205.66,265.9,2.32,4.63,0],["J0139",208.24,293.5,16.99,9.27,0],["C0144",216.02,301.54,4.63,2.32,0],["C6761",207,316.97,2.32,4.63,0],["TP6703",206.52,331.2,1.8,1.8,0],["TP6702",206.52,335.44,1.8,1.8,0],["TP5309",206.25,326.72,1.8,1.8,0],["J6708",219.62,341.01,16.99,61.02,0],["TP6701",206.52,339.69,1.8,1.8,0],["R3228",210.22,386.43,2.32,4.63,0],["R3229",213.76,386.36,2.32,4.63,0],["C7025",211.51,395.38,4.79,2.47,0],["C7015",211.51,391.71,4.79,2.47,0],["C6740",218.59,388.5,4.64,8.5,0],["C7018",220.36,410.46,2.47,4.79,0],["C7020",224.02,410.46,2.47,4.79,0],["C7021",216.68,410.45,2.47,4.79,0],["C7024",211.51,399.05,4.79,2.47,0],["C7014",211.51,410.05,4.79,2.47,0],["C7012",211.51,402.72,4.79,2.47,0],["C7011",211.51,406.38,4.79,2.47,0],["C3805",211.7,425.84,13.13,6.95,0],["L4902",213.88,439.19,9.27,15.45,0],["C4902",204.76,447.59,4.79,2.47,0],["C5013",204.73,435.92,5.02,8.88,0],["C5101",204.56,443.44,5.1,2.78,0],["U4700",205.21,467.59,42.17,34.68,0],["C4700",202.27,509.85,4.63,2.32,0],["C3982",221.69,514.76,4.79,2.47,0],["C5003",223.1,494.71,5.02,8.88,0],["L4903",206.39,495.35,15.45,9.65,0],["C6245",221.69,521.87,4.63,2.32,0],["C6246",221.69,525.38,4.63,2.32,0],["L6201",221.69,518.36,4.63,2.32,0],["R6206",221.69,528.9,4.63,2.32,0],["R6207",221.69,535.93,4.63,2.32,0],["R6208",221.69,532.41,4.63,2.32,0],["C6242",203.05,552.33,4.63,2.32,0],["C6244",221.69,539.44,4.63,2.32,0],["R6413",216.46,557.32,2.32,4.63,0],["R6411",204.95,557.65,2.32,4.63,0],["CR6400",223.86,557.2,2.47,4.79,0],["CR6402",220.1,557.41,2.47,4.79,0],["J6400",195.48,571.94,91.52,16.84,0],["J0136",224.42,289.68,16.99,9.27,90],["C6725",240.05,317.34,4.63,2.32,0],["A0115",222.77,301.54,4.63,2.32,0],["C0145",228.27,302.89,2.32,4.63,0],["C6759",240.31,323.29,4.63,2.32,0],["R3211",233.56,334.45,4.63,2.32,0],["C6726",240.31,326.88,4.79,2.47,0],["C6773",241.42,334.45,3.86,7.72,0],["C6745",234,349.29,4.63,2.32,0],["R6702",234,345.77,4.63,2.32,0],["R3210",233.66,338.19,4.63,2.32,0],["C6775",241.47,345.15,4.63,8.5,0],["CR6706",233.91,341.99,4.79,2.47,0],["CR6707",233.99,352.92,4.79,2.47,0],["C6760",233.26,365.18,2.32,4.63,0],["C6776",233.33,358.4,2.32,4.63,0],["C7022",233.1,397.06,4.79,2.47,0],["C4303",238.86,392.01,8.88,5.02,0],["C4306",238.86,385.64,8.88,5.02,0],["C6742",224.21,388.59,3.86,7.72,0],["C7016",229.87,388.63,4.64,8.5,0],["U7006",222.35,400.22,14.21,11.66,0],["C7019",232.86,411.08,4.63,2.32,0],["R7001",240.41,413.38,4.63,2.32,0],["C7013",227.69,410.46,2.47,4.79,0],["C7017",233.09,404,4.63,8.5,0],["C4210",240.06,403.33,6.18,12.36,0],["C3804",228.76,425.73,13.13,6.95,0],["C5109",240.04,431.77,2.47,4.79,0],["L4901",225.8,439.08,9.27,15.45,0],["C3870",238.84,455.32,4.79,2.47,0],["C4900",229.01,451.33,2.47,4.79,0],["C4806",234.94,436.2,5.02,8.88,0],["C3859",236.73,471.41,4.79,2.47,0],["C4802",230,471.35,4.79,2.47,0],["C4800",222.35,487.43,4.79,2.47,0],["L4801",235.56,491.8,15.45,9.65,0],["C3848",239.08,511.83,2.47,4.79,0],["C3731",240.51,503.03,5.02,8.11,0],["L4800",227.38,506.23,15.45,9.65,0],["C5855",235.48,518.78,2.32,4.63,0],["R5803",236.21,524.76,7.72,3.86,0],["C5856",239.08,518.76,2.47,4.79,0],["C3714",228.47,518,5.02,8.88,0],["C3740",228.31,528.9,5.02,8.88,0],["R6004",232.19,543.11,4.63,2.32,0],["R6029",238.95,543.12,4.63,2.32,0],["R6030",230.24,538.56,7.72,3.86,0],["C6005",224.74,543.04,4.63,2.32,0],["TP5811",242.4,537.92,1.8,1.8,0],["TP5806",238.15,537.92,1.8,1.8,0],["C6432",234.95,557.15,2.32,4.63,0],["C6433",227.64,557.15,2.32,4.63,0],["C6417",231.36,557.15,2.47,4.79,0],["CR6401",238.94,556.73,2.47,4.79,0],["C6460",239.03,585.71,2.32,4.63,0],["R6405",235.25,585.75,2.32,4.63,0],["U6002",239.52,264.16,21.24,14.29,0],["J0135",254.58,316.68,10.81,9.27,0],["C6248",253.72,348.63,4.63,2.32,0],["R6205",250.18,336.82,9.65,15.45,0],["C4506",252.98,361.18,5.1,2.78,0],["C4505",252.97,365.16,5.1,2.78,0],["C4502",252.53,369.53,4.79,2.47,0],["C4590",245.29,369.53,4.79,2.47,0],["C4511",245.74,362.56,4.64,8.5,0],["L4304",253.13,389.93,15.45,9.27,0],["C4311",258.9,375.16,5.02,8.88,0],["C4308",252.41,376.76,5.02,8.88,0],["C4309",246.01,376.96,5.02,8.88,0],["L4303",253.15,401.71,15.45,9.27,0],["C4200",245.87,410.79,2.47,4.79,0],["L4401",253.79,416.61,9.27,15.45,0],["R4705",245.75,417.92,2.32,4.63,0],["C3857",254.83,448.01,4.79,2.47,0],["C3847",254.48,442.45,2.47,4.79,0],["C3802",243.74,438.13,8.88,5.02,0],["C3910",261.44,453.45,5.02,8.11,0],["L4900",241.64,447.4,15.45,9.66,0],["C3914",251.47,466.29,6.95,9.27,0],["L4803",237.32,463.24,15.45,9.27,0],["C3874",243.46,471.37,4.79,2.47,0],["C3994",254.03,455.05,5.02,8.88,0],["C3991",258.81,467.23,5.02,8.88,0],["C3729",251.49,490.55,9.27,6.95,0],["C3913",254.15,475.93,2.47,4.79,0],["C3864",252.45,484.52,4.79,2.47,0],["L4802",239.28,479.64,15.45,9.65,0],["C5858",251.04,512.55,2.32,4.63,0],["C5860",261.45,510.83,3.86,7.72,0],["C3856",247.89,507.41,4.79,2.47,0],["C5857",255.82,510.9,4.63,8.5,0],["C3730",248.98,500.24,5.02,8.11,0],["C3724",255.54,500.26,5.02,8.11,0],["U5800",262.02,528.89,23.17,24.1,0],["L5825",245.08,517.74,6.56,12.74,0],["L5823",240.52,531.52,12.74,6.57,0],["C5852",261.15,543.34,4.63,2.32,0],["C5853",254.47,543.41,4.79,2.47,0],["R6086",246.84,543.28,4.63,2.32,0],["TP5804",246.65,537.92,1.8,1.8,0],["TP7303",253.85,560.47,6,6,0],["TP7302",253.9,575.13,6,6,0],["C0194",276.95,317.19,4.63,2.32,0],["L0116",270.06,316.56,4.63,2.32,0],["L0117",264.07,318.4,2.32,4.63,0],["TP6600",283.26,323.96,1.8,1.8,0],["C6608",262.56,348.7,4.63,2.32,0],["C6605",261.03,337.85,7.72,3.86,0],["C6606",261.06,343.7,8.5,4.63,0],["L4400",265.11,363.7,15.45,9.27,0],["C4400",263.95,375.81,2.47,4.79,0],["C4401",279.33,360.65,8.88,5.02,0],["C4402",279.29,367.07,8.88,5.02,0],["C4305",264.01,389.49,2.47,4.79,0],["C4403",263.98,409.3,2.47,4.79,0],["L4403",278.12,422.51,9.65,15.45,0],["L4402",265.95,422.51,9.65,15.45,0],["C3808",264.18,443.35,9.27,6.95,0],["C3924",273.92,447.12,6.95,13.13,0],["C3876",266.68,453.74,2.47,4.79,0],["C3875",275.15,457.86,4.79,2.47,0],["C3909",265.24,466.91,5.02,8.88,0],["C3742",273.55,462.92,8.88,5.02,0],["C3747",274.15,469.36,8.88,5.02,0],["C3922",261.57,475.88,8.11,5.02,0],["C3725",274.52,475.76,8.11,5.02,0],["C3915",280.21,483.51,9.27,6.95,0],["C3715",267.51,492.38,13.13,6.95,0],["C3921",265.92,483.44,13.13,6.95,0],["C3916",279.49,494.13,5.02,8.11,0],["C3726",267.55,501.1,13.13,6.95,0],["C5859",271.07,512.5,2.32,4.63,0],["C5851",274.6,512.51,2.32,4.64,0],["R5805",279.77,513.38,4.63,2.32,0],["R5804",266.68,510.98,3.86,7.72,0],["C3996",272.79,507.31,4.79,2.47,0],["C3989",279.59,502.28,4.79,2.47,0],["C3986",279.69,509.74,4.79,2.47,0],["C3979",279.68,505.96,4.79,2.47,0],["C5861",277.31,528.94,4.63,2.32,0],["C5854",277.54,532.55,4.63,2.32,0],["R6079",282.67,528.62,2.32,4.63,0],["C5862",277.28,521.09,3.86,7.72,0],["C6074",281.88,521.55,2.32,4.63,0],["C5800",267.92,543.7,4.63,2.32,0],["C5819",277.43,540.01,4.63,2.32,0],["C5817",277.43,543.52,4.63,2.32,0],["C5801",277.43,536.49,4.63,2.32,0],["R6078",282.67,535.55,2.32,4.63,0],["C6075",282.67,542.26,2.32,4.63,0],["TP7310",268.31,560.23,6,6,0],["C6602",302.08,320.92,2.32,4.63,0],["TP6601",287.51,323.96,1.8,1.8,0],["C6658",299.47,348.91,4.64,2.32,0],["TP6603",290.19,348.91,1.8,1.8,0],["TP6602",285.89,348.95,1.8,1.8,0],["C4509",286.4,368.1,2.78,5.1,0],["C4208",291.5,369.45,4.63,2.32,0],["C4201",298.51,359.08,4.79,2.47,0],["C4504",286.46,361.04,2.47,4.79,0],["C4207",299.05,366.09,5.02,8.88,0],["C4512",291.41,362.5,4.63,8.5,0],["U4200",283.83,391.48,34.68,39.16,0],["C4405",286.04,414.71,2.47,4.79,0],["L4404",293.95,422.75,9.27,15.45,0],["C3728",286.78,442.84,13.13,6.95,0],["C3749",285.94,451.53,13.13,6.95,0],["C3858",296.03,451.43,2.47,4.79,0],["C3745",287.03,460.36,13.13,6.95,0],["C3720",296.08,474.82,8.88,5.02,0],["C3723",285.36,475.05,8.11,5.02,0],["C3739",296.09,468.36,8.11,5.02,0],["C3734",285.13,468.22,8.11,5.02,0],["C3732",293.58,483.06,5.02,8.11,0],["C3719",288.32,483.26,2.47,4.79,0],["C3718",299.08,481.31,2.47,4.79,0],["C3713",290.19,496.4,4.79,2.47,0],["C3920",297.06,494.13,5.02,8.11,0],["C3984",285.05,498.5,2.47,4.79,0],["C3983",286.8,507.75,4.79,2.47,0],["C3878",287.14,503.79,4.79,2.47,0],["C3702",290.3,500.11,4.79,2.47,0],["C6078",299.55,513.34,2.47,4.79,0],["C3926",296.97,501.28,4.79,2.47,0],["C3803",288.59,512.9,8.11,5.02,0],["C3806",296.04,506.31,8.11,5.02,0],["L6009",287.15,525.22,3.86,7.72,0],["C6077",287.9,532.19,4.63,2.32,0],["C3861",287.03,518.34,4.79,2.47,0],["S6000",300.4,526.91,17.61,17.3,0],["L6008",287.19,539.94,3.86,7.72,0],["C6076",291.75,540.83,2.32,4.63,0],["C6072",295.68,540.75,2.32,4.63,0],["TP5809",290.07,554.21,1.8,1.8,0],["TP5808",294.32,554.21,1.8,1.8,0],["TP5805",298.54,554.19,1.8,1.8,0],["R7301",287.77,561.84,4.63,2.32,0],["CR7309",286.65,566.59,7.88,4.79,0],["CR7306",299.2,583.82,2.32,4.63,0],["CR7305",295.49,583.84,2.32,4.63,0],["CR7307",288.18,574.84,4.63,7.72,0],["CR7308",288.18,585.26,4.63,7.72,0],["R3219",306.33,320.92,2.32,4.63,0],["R3218",310.19,320.92,2.32,4.63,0],["C6600",319.61,348.85,4.63,2.32,0],["R6610",312.85,348.88,4.63,2.32,0],["C6603",306.19,348.89,4.79,2.47,0],["J6600",296.23,336.75,51.67,16.99,0],["C4507",310.83,367.67,2.78,5.1,0],["C4558",309.36,373.71,4.63,2.32,0],["C4589",314.64,360.56,2.47,4.79,0],["C4510",318.31,360.56,2.47,4.79,0],["C4209",305.43,359.21,4.63,2.32,0],["C4202",318.17,372.72,8.88,5.02,0],["C4204",305.6,366.14,5.02,8.88,0],["C4557",310.8,360.92,2.78,5.1,0],["C4501",318.37,366.54,8.5,4.63,0],["C4508",303.82,378.68,2.78,5.1,0],["L4302",314.65,392.03,15.45,9.27,0],["C4205",320.16,377.74,4.79,2.47,0],["C4302",303.68,388.05,2.47,4.79,0],["C4313",318.4,382.76,8.88,5.02,0],["C4312",309.47,380.83,5.02,8.88,0],["L4301",315.05,404.2,15.45,9.27,0],["C4300",304.01,406.76,2.47,4.79,0],["L4300",312.08,416.36,15.45,9.27,0],["C3917",303.58,427.6,5.02,8.88,0],["C3918",309.95,427.6,5.02,8.88,0],["C3727",304.76,442.84,13.13,6.95,0],["C3741",306.43,451.58,13.13,6.95,0],["C4500",317.79,441.48,4.79,2.47,0],["C3869",316.63,446.85,2.47,4.79,0],["C3871",307.89,460.33,2.47,4.79,0],["C3867",318.9,463.24,2.47,4.79,0],["C3860",318.91,456.47,2.47,4.79,0],["C3872",312.1,470.46,2.32,4.63,0],["C5405",319.31,476.23,8.88,5.02,0],["C5406",319.3,469.81,8.88,5.02,0],["C3798",300.74,459.69,8.11,5.02,0],["C3736",312.99,460.84,5.02,8.11,0],["C3919",316.37,494.05,13.13,6.95,0],["C3722",305.72,477.27,6.95,13.13,0],["C3701",306.47,487.52,4.63,2.32,0],["C3987",311.96,484.49,2.47,4.79,0],["C3865",312.14,477.14,2.47,4.79,0],["C3925",316.18,502.74,13.13,6.95,0],["R6081",316.42,509.69,7.72,3.86,0],["R6080",316.43,515.04,7.72,3.86,0],["C3902",304.83,494.45,5.02,8.88,0],["C3997",304.24,504.93,5.02,8.88,0],["FL6001",307.48,513.97,3.86,5.02,0],["R6084",312.5,528.3,2.32,4.63,0],["R6085",312.51,521.52,2.32,4.63,0],["R6090",317.93,524.45,4.63,2.32,0],["R6089",317.9,528.11,4.63,2.32,0],["C5403",313.64,540.55,4.63,2.32,0],["R6082",316.01,535.03,2.32,4.63,0],["R6074",302.9,539.93,7.72,3.86,0],["C6073",312.38,535.05,2.32,4.63,0],["TP6000",319.98,541.7,1.8,1.8,0],["TP7306",309.24,584.94,6,6,0],["C2225",337.96,360.7,2.32,4.63,0],["C2226",341.52,360.7,2.32,4.63,0],["C2263",338.94,367.15,4.79,2.47,0],["C2219",326.86,372.52,2.47,4.79,0],["C2231",329.64,363.98,4.63,8.5,0],["R2209",334.41,360.46,2.32,4.63,0],["TP2200",324.16,361.69,1.8,1.8,0],["C2277",331.42,389.6,4.63,2.32,0],["C2270",331.42,393.24,4.63,2.32,0],["C2269",325.99,389.57,2.32,4.63,0],["C2207",326.56,382.72,2.32,4.63,0],["L2202",336.57,378.29,12.36,15.45,0],["TP2205",326.15,394.9,1.8,1.8,0],["TP2202",326.71,377.6,1.8,1.8,0],["C2291",329.14,403.1,4.63,2.32,-135],["C2280",331.89,400.52,4.63,2.32,-135],["R2204",329.01,413.42,4.63,2.32,-45],["R3205",325.63,411.7,4.63,2.32,135],["C2275",340,397.86,8.88,5.02,0],["C2201",334.42,406.66,8.5,4.6,135],["R3204",324.31,418.17,4.63,2.32,135],["R4502",326.91,433.84,4.63,2.32,0],["TP3112",337.96,420.6,1.8,1.8,0],["C1702",334.52,433.3,6.95,13.13,0],["C4503",326.94,441.32,5.1,2.78,0],["R4501",326.92,437.47,4.63,2.32,0],["C5407",328.41,448.67,5.02,8.88,0],["C1889",336.72,444.71,8.5,4.63,0],["C1809",335.05,461.79,5.02,8.88,0],["C1823",324.28,461.49,5.02,8.88,0],["C5479",337.76,470.72,2.32,4.63,0],["C1735",341.46,461.77,5.02,8.88,0],["TP5402",342.37,472.57,1.8,1.8,0],["C5458",339.15,487.56,4.63,2.32,0],["C5480",334.17,477.07,2.32,4.63,0],["C5413",339.15,479.84,5.02,8.88,0],["CR5401",322.35,484.6,12.36,7.72,0],["C5404",331.62,513.24,4.63,2.32,0],["L5400",333.55,500.31,15.45,19.31,0],["R3203",326.35,529.56,4.63,2.32,0],["R3202",326.35,533.19,4.63,2.32,0],["C5417",330.16,521.02,5.02,8.88,0],["C5401",336.62,521.02,5.02,8.88,0],["R6077",326.35,537,4.63,2.32,0],["R6072",326.29,542.34,4.63,2.32,0],["C5519",334.15,536.53,6.18,12.36,0],["J6501",329.88,568.85,73.3,16.99,0],["TP7308",337.05,584.95,6,6,0],["TP7305",323.14,584.94,6,6,0],["C2273",356.66,360.56,2.32,4.63,0],["C2272",360.22,360.6,2.32,4.63,0],["C2220",348.93,360.75,2.47,4.79,0],["C2274",352.91,360.57,2.78,5.1,0],["R2211",345.27,360.88,2.32,4.63,0],["U2200",358.92,376.12,27.34,23.09,0],["C2276",356.31,392.49,2.32,4.63,0],["C2279",359.84,392.71,2.32,4.63,0],["R2203",351.23,394.03,4.63,2.32,0],["C2290",340.07,391.48,8.88,5.02,0],["TP2207",347.82,409.29,1.8,1.8,0],["C1707",343.99,432.13,8.11,5.02,0],["C1706",344.56,420.17,6.95,13.13,0],["C1785",356.72,431.59,4.79,2.47,0],["C1701",345.55,442.2,5.02,8.11,0],["C1736",341.58,452.16,13.13,6.95,0],["C1708",360.58,462.8,5.02,8.11,0],["R5404",346.43,471.93,2.32,4.63,0],["C1740",353.95,471.81,2.47,4.79,0],["C1738",357.82,471.81,2.47,4.79,0],["C1703",361.68,471.81,2.47,4.79,0],["C5201",350.21,471.81,2.47,4.79,0],["C1734",348.03,461.78,5.02,8.88,0],["U5200",357.21,496.47,27.19,39.7,0],["C5481",360.33,523.74,4.63,2.32,0],["C5482",360.4,519.82,4.63,2.32,0],["C5400",345.7,519.91,8.11,4.25,0],["Q5501",348.17,537.06,15.45,15.45,0],["R7303",348.79,585.69,4.64,2.32,0],["C2289",363.77,360.53,2.32,4.63,0],["C2212",367.46,360.53,2.32,4.63,0],["C2271",371.23,360.52,2.32,4.63,0],["C2208",376.2,366.66,3.86,7.72,0],["TP2204",376.35,359.28,1.8,1.8,0],["L2201",376.19,376.51,4.63,8.11,0],["L2200",376.21,386.04,4.63,8.11,0],["C2288",366.89,392.2,2.32,4.63,0],["C2278",363.37,392.78,2.32,4.63,0],["C2204",373.9,393.39,7.72,3.86,0],["L1805",360.29,408.43,15.45,9.27,0],["C1832",372.6,407.64,4.79,2.47,0],["C1811",366.35,431.59,4.79,2.47,0],["L1804",358.57,422.04,15.45,12.36,0],["L1803",358.87,439.51,15.45,9.27,0],["C1806",372.04,449.04,2.47,4.79,0],["C1804",376.24,449.53,2.47,4.79,0],["C1803",380.47,453.38,2.47,4.79,0],["L1802",360.25,451.67,15.45,9.66,0],["C1737",372.07,471.58,13.13,6.95,0],["C1709",374.45,460.93,5.02,8.11,0],["C1713",367.62,462.5,5.02,8.11,0],["R1899",374.74,481.77,4.63,2.32,0],["R1808",374.74,493.49,4.63,2.32,0],["R7302",374.79,489.62,4.63,2.32,0],["C5200",374.8,485.71,4.79,2.47,0],["C1768",374.63,478.01,5.1,2.78,0],["C5410",374.68,508.61,4.63,2.32,0],["C5402",374.68,504.75,4.63,2.32,0],["C1802",374.74,497.23,4.79,2.47,0],["C5202",374.68,501.08,4.79,2.47,0],["TP5201",381.04,498.02,1.8,1.8,0],["R5507",370.1,521.81,2.32,4.63,0],["C5520",375.74,526.43,3.86,7.72,0],["C5411",366.19,522.4,2.47,4.79,0],["C5414",367.42,530.18,8.88,5.02,0],["C5409",374.87,515.75,4.63,8.5,0],["R6502",371.34,554.04,4.63,2.32,0],["R5405",368.23,539.68,15.68,9.81,0],["C6501",371.39,568.65,4.63,2.32,0],["C6502",371.34,561.31,4.63,2.32,0],["C6503",371.36,565.01,4.63,2.32,0],["R6501",371.25,557.61,4.63,2.32,0],["CR5424",380.38,559.84,7.72,12.36,0],["C5422",380.31,586.45,5.02,8.88,0],["TP7309",362.87,585.63,6,6,0],["TP7301",380.81,573.82,6,6,0],["R2213",393.9,349.25,4.63,2.32,0],["CR2202",386.75,349.24,4.79,2.47,0],["J2200",392.83,341,16,9,0],["C0919",390.5,363.38,4.79,2.47,0],["C0915",390.9,370.7,5.02,8.88,0],["C0916",397.22,363.61,4.63,8.5,0],["L0905",390.28,384.35,6.95,13.13,0],["C0912",398.47,391.97,5.1,2.78,0],["C1817",393.25,406.28,2.78,5.1,0],["C1805",389.48,406.26,2.32,4.63,0],["R1807",385.53,406.29,2.32,4.63,0],["U1801",387.81,427.51,33.98,34.76,0],["C1821",381.44,447.59,5.1,2.78,0],["C1818",395.53,447.59,5.1,2.78,0],["C1835",390.9,453.96,13.13,6.95,0],["C1819",388.78,447.59,4.63,2.32,0],["U6001",396.3,468.41,17.68,19.04,0],["C6039",383.15,464.06,4.63,2.32,0],["C6038",382.98,460.34,4.79,2.47,0],["C6011",383.61,471.11,5.02,8.88,0],["C6013",402.15,487.16,6.95,13.13,0],["C6009",382.26,478.27,4.63,2.32,0],["L6001",388.39,487.73,15.45,12.36,0],["C0903",391.05,514.75,2.78,5.1,0],["L0900",390.31,530.59,4.63,2.32,0],["C0904",390.05,523.43,5.02,8.88,0],["C0905",395.32,539.38,2.32,4.63,0],["R0903",400.48,541.31,4.63,2.32,0],["C0901",391.25,535.74,2.78,5.1,0],["C0902",400.47,537.55,5.1,2.78,0],["J0129",416,340.23,16.22,15.45,0],["L0904",411.27,363.37,15.45,9.27,0],["U0901",407.37,379.72,22.55,18.77,0],["L0903",414.31,392.71,2.32,4.63,0],["C0913",407.14,392.97,8.88,5.02,0],["C0910",419.48,392.8,5.1,2.78,0],["C0911",421.27,383.8,2.78,5.1,0],["C1834",409.91,412,6.95,13.13,0],["C1814",400.47,406.47,8.5,4.63,0],["L1806",420.25,411.68,9.27,15.45,0],["C1831",408.83,427.96,2.47,4.79,0],["L1807",408.41,451.58,15.45,9.27,0],["C1810",407.36,441.92,2.47,4.79,0],["L1808",418.51,435.04,12.36,15.45,0],["C1836",421.79,452.81,6.95,13.13,0],["C6040",409.24,459.37,4.63,2.32,0],["L6003",414.6,473.85,12.74,6.56,0],["L6002",414.6,465.35,12.74,6.56,0],["C6015",416.21,491.14,13.13,6.95,0],["C6012",408.26,480.93,2.32,4.63,0],["L0901",398.69,506.62,13.13,6.95,0],["C0900",419.9,506.5,2.47,4.79,0],["C0906",412.43,507.22,8.88,5.02,0],["U0900",403.3,523.65,18.77,22.55,0],["L0902",419.24,527.83,9.27,15.45,0],["C0909",420.36,540.46,2.47,4.79,0],["C0908",413.02,539.99,8.5,4.63,0],["J5400",409.05,574.65,38.62,20.08,0],["C5469",405.39,588.99,4.64,2.32,0],["R5425",418.83,588.51,4.63,2.32,0],["CR5455",412.17,588.5,4.71,2.39,0],["L0110",430.07,344.4,2.32,4.63,0],["C0122",428.53,349.97,4.63,2.32,0],["L0111",430.07,337.76,2.32,4.63,0],["C0918",423.3,363.14,4.79,2.47,0],["C0917",423.68,370.1,4.63,8.5,0],["C0914",423.06,389.05,4.63,2.32,0],["R0905",425.05,383.79,2.32,4.64,0],["C0300",440.72,410.13,1.55,3.09,0],["L0319",441.68,423.45,1.54,3.09,0],["C0328",441.29,442.31,1.55,3.09,0],["C6069",424.69,466.24,2.32,4.63,0],["C6068",424.75,474.39,2.32,4.63,0],["C6016",418.42,482.41,13.13,6.95,0],["C1888",426.72,490.87,2.47,4.79,0],["C0907",419.4,513.51,8.5,4.63,0],["R0700",440.04,545.16,2.32,4.63,0],["CR5404",425.82,588.51,4.79,2.47,0],["TP7304",437.85,588.33,6,6,0],["TP5415",437.24,574.73,1.8,1.8,0],["C1910",460.87,318.79,3.09,1.55,0],["R1915",447.22,336.25,2.32,4.63,0],["C1920",447.24,322.5,2.47,4.79,0],["L1902",447.14,329.2,2.32,4.63,0],["C1916",447.19,344.08,2.32,4.63,0],["C1914",445.09,357.43,4.63,2.32,0],["R1910",446.86,351.97,2.32,4.63,0],["C1918",459.09,363,1.55,3.09,0],["C1919",455.75,363.82,2.32,4.63,0],["C2022",443.63,370.7,2.32,4.63,0],["C2023",447.32,370.7,2.32,4.63,0],["C1913",451.88,363.82,2.47,4.79,0],["L2023",452.58,370.55,2.32,4.63,0],["C2025",457.81,371.97,4.63,2.32,0],["U2000",453.46,385.8,15.45,22.4,0],["L2020",442.65,392.37,2.32,4.63,0],["C2024",442.65,385.03,2.32,4.63,0],["L2021",442.65,378.08,2.32,4.63,0],["S0301",450.83,412.57,15.45,15.45,0],["C2133",458.48,430.47,1.55,3.09,0],["L0320",447.48,423.46,1.55,3.09,0],["C0319",454.04,423.46,1.55,3.09,0],["L0316",451.34,423.46,1.55,3.09,0],["C0327",444.58,423.46,1.54,3.09,0],["FL0306",443.03,432.72,6.18,12.36,0],["FL0304",452.5,432.92,6.18,12.36,0],["L0318",446.69,442.31,1.55,3.09,0],["C0310",456.94,442.57,1.54,3.09,0],["C0321",454.23,442.57,1.54,3.09,0],["C0326",443.99,442.31,1.55,3.09,0],["L0317",451.34,442.57,1.55,3.09,0],["C0453",447.49,465.78,1.54,3.09,0],["L0455",460.5,468.86,1.55,3.09,0],["C0455",456.43,473.25,4.63,2.32,0],["C0456",449.13,473.26,4.63,2.32,0],["L0453",447.5,460.79,1.54,3.09,0],["S0402",453.96,464.8,8.5,11.59,0],["C0513",449.69,482.5,3.09,1.54,0],["R0705",449.35,485.82,4.63,2.32,0],["L0700",456.27,485.91,4.63,2.32,0],["FL0517",457.29,479.47,8.5,6.95,0],["L0502",449.69,479.71,3.09,1.55,0],["C0726",442.21,520.63,4.63,2.32,0],["C0733",442.21,533.76,4.63,2.32,0],["L0710",442.23,530.12,4.63,2.32,0],["C0725",442.21,524.49,4.63,2.32,0],["C0718",443.59,545.1,2.32,4.63,0],["C0711",440.83,539.55,4.63,2.32,0],["C0712",443.55,551.78,2.32,4.63,0],["C0722",443.48,558.49,2.32,4.63,0],["C0701",450.67,559.35,2.32,4.63,0],["C0720",455.62,559.72,2.32,4.63,0],["L0702",447.07,559.19,2.32,4.63,0],["TP5412",449.22,581.13,1.8,1.8,0],["J0109",458.7,263,20.4,20.4,0],["L0123",465.47,286.32,4.63,2.32,45],["R0117",470.06,291.75,2.32,4.63,0],["R6002",478.86,298.28,2.32,4.63,0],["L1930",477.8,315.46,4.63,2.32,0],["L0122",472.17,298.71,2.32,4.63,0],["J0110",456.51,297.35,15.45,16.22,45],["L1901",477.79,326.72,4.63,2.32,0],["R1939",475.86,332.12,2.32,4.63,0],["R1913",477.79,318.99,4.63,2.32,0],["C1905",477.79,322.85,4.63,2.32,0],["U1901",461.57,340.33,23.17,38.62,0],["R1917",475.86,339.07,2.32,4.63,0],["C1909",475.86,355.68,2.32,4.63,0],["L2022",463.84,373.56,2.32,4.63,0],["R1907",464.15,363.48,2.32,4.63,0],["L2006",469.58,373.87,4.63,2.32,0],["L1915",467.91,363.46,2.32,4.63,0],["C2004",473.8,392.48,1.54,3.09,0],["C2005",476.61,392.45,1.54,3.09,0],["C2021",464.74,379.51,3.09,1.54,0],["C2020",463.54,383.52,1.55,3.09,0],["C2013",471.15,379.07,2.32,4.63,0],["C2027",465.08,391.8,4.63,2.32,0],["L2015",469.6,384.35,4.63,2.32,0],["L2027",465.08,388.13,4.63,2.32,0],["L2026",465.08,395.51,4.63,2.32,0],["L2007",481.8,393.17,2.32,4.63,0],["L0309",467.86,410.6,1.55,3.09,0],["C0313",463.75,409.46,3.09,1.55,0],["C0318",461.57,415.73,3.09,1.55,0],["C0512",467.17,405.69,3.09,1.55,0],["L0513",466.98,415.54,3.09,1.54,0],["S0515",477.79,412.45,15.45,15.45,0],["L0310",461.57,418.63,3.09,1.55,0],["L2122",478.39,432.68,1.55,3.09,0],["C0588",479.29,422.82,3.09,1.55,0],["L0590",474.04,422.2,3.09,1.55,0],["L2135",478.42,427.02,1.55,3.09,0],["C0522",467.41,419.41,1.55,3.09,0],["S2100",468.44,432.32,15.45,15.45,0],["L2102",469.47,442.38,3.09,1.54,0],["L2134",462.87,443.04,1.54,3.09,0],["L2139",478.48,440.07,1.54,3.09,0],["C2140",465.63,443.07,1.55,3.09,0],["C2141",474.45,442.36,3.09,1.54,0],["S0403",476.01,462.1,8.5,8.5,0],["C0461",463.46,468.88,1.54,3.09,0],["C0460",463.46,466.41,1.54,3.09,0],["C0459",467.36,458.78,3.09,1.55,0],["L0705",470.81,473.12,4.63,2.32,0],["C0454",462.14,462.39,3.09,1.54,0],["C0515",463.93,474.27,1.55,3.09,0],["L0454",462.14,459.67,3.09,1.54,0],["C0731",471.61,478.78,2.32,4.63,0],["C0723",469.64,476.81,4.63,2.32,0],["C0700",463.29,485.91,4.63,2.32,0],["L0707",478.37,485.92,4.63,2.32,0],["L0515",463.91,479.26,1.55,3.09,0],["U0700",471.33,522.06,50.2,66.42,0],["C0705",477.67,559.32,2.78,5.1,0],["C0707",469.95,559.32,2.32,4.63,0],["C0719",481.5,559.32,2.32,4.63,0],["C0706",473.81,559.32,2.32,4.63,0],["R5406",464.12,572.03,4.63,2.32,0],["Q5401",470.74,574.16,4.52,7.61,0],["CR0701",462.61,559.29,7.72,4.63,0],["CR5454",464.1,575.63,4.71,2.39,0],["C0189",480.14,576.87,2.32,4.63,0],["L0128",480.15,583.72,2.32,4.63,0],["TP5403",461.33,587.46,1.8,1.8,0],["J0112",488.22,259.52,16,9,90],["C6059",493.53,290.36,4.63,2.32,0],["C6063",481.1,290.31,4.63,2.32,0],["C0119",489.84,278.42,2.32,4.63,0],["R6065",481.04,285.53,7.72,3.86,0],["R6066",493.62,285.5,7.72,3.86,0],["L0113",493.36,278.42,2.32,4.63,0],["C0151",496.87,278.42,2.32,4.63,0],["L0118",500.39,278.42,2.32,4.63,0],["R6001",495.78,298.57,2.32,4.63,0],["C2137",499.34,316.97,4.63,2.32,0],["L2137",499.34,313.11,4.63,2.32,0],["L1931",488.52,311.79,4.63,2.32,0],["C1930",481.39,311.79,4.63,2.32,0],["S1901",486.29,318.61,8.5,8.5,0],["C1929",493.22,317.3,2.32,4.63,0],["C2116",488.14,334.55,4.64,2.32,0],["C2114",488.17,326.24,4.63,2.32,0],["C2113",488.17,329.89,4.63,2.32,0],["L2109",499.09,320.83,4.63,2.32,0],["C2117",488.14,338.07,4.64,2.32,0],["C2130",488.35,352.92,4.63,2.32,0],["R2101",488.22,342.94,4.63,2.32,0],["L2131",488.35,348.99,4.63,2.32,0],["L2130",488.3,356.69,4.63,2.32,0],["C2006",491.63,376.21,1.54,3.09,0],["C2010",496.78,370.33,4.63,2.32,0],["L2002",496.78,374.04,4.63,2.32,0],["L2008",496.78,366.5,4.63,2.32,0],["U2002",481.69,378.14,15.45,22.4,0],["C2007",492.48,380.24,3.09,1.55,0],["C2000",497.64,381.74,3.09,1.55,0],["C2001",497.68,378.91,3.09,1.54,0],["C2014",485.57,393.19,2.32,4.63,0],["L2004",498.44,392.58,2.32,4.63,0],["L2013",491.12,394.8,4.63,2.32,0],["L2012",493.28,384.99,4.63,2.32,0],["C2009",493.28,388.85,4.63,2.32,0],["S1900",498.06,414.57,8.5,8.5,0],["L0595",487.67,411.64,1.55,3.09,0],["C0587",487.67,406.42,1.55,3.09,0],["C1900",496.9,408.09,3.09,1.55,0],["R1906",491.41,417.01,1.55,3.09,0],["R1905",491.42,406.99,1.55,3.09,0],["R1904",491.41,412.05,1.55,3.09,0],["L2121",487.7,433.3,3.09,1.54,0],["C2143",482.5,428.18,3.09,1.54,0],["C2134",482.71,433.32,3.09,1.54,0],["C1907",492.48,430.27,1.54,3.09,0],["C1901",492.52,425.15,1.55,3.09,0],["R1902",497.04,421.26,3.09,1.54,0],["R1900",497.55,425.13,1.55,3.09,0],["R1901",500.26,429.66,1.54,3.09,0],["C1915",491.25,421.19,3.09,1.55,0],["C2145",495.56,440.51,1.55,3.09,0],["L2138",501.25,440.51,1.55,3.09,0],["C2144",498.54,440.5,1.55,3.09,0],["FL2105",487.14,439.87,12.36,6.18,0],["L0450",494.25,466.28,2.32,4.63,0],["C0452",492.72,459.93,4.63,2.32,0],["C0729",489.15,464.38,4.63,2.32,0],["C0708",485.59,464.38,4.63,2.32,0],["L0709",486.64,469.32,4.63,2.32,0],["C0737",483.62,462.41,2.32,4.64,0],["S0401",499.5,462.79,5.41,8.5,0],["C0717",499.07,493.18,2.32,4.64,0],["L0726",494.52,485.95,4.63,2.32,0],["C0728",485.29,485.9,4.63,2.32,0],["FL0702",481.03,477.45,12.36,9.27,0],["L0729",499.06,525.59,2.32,4.63,0],["C0703",492.12,557.98,4.63,2.32,0],["C0704",497.83,559.32,2.32,4.63,0],["J0106",493.62,580.44,16.22,15.45,0],["J0113",511.78,268.4,15.45,16.22,45],["R0104",518.51,282.93,2.32,4.63,0],["R0100",514.66,282.92,2.32,4.63,0],["J0143",506.3,292.35,16,9,90],["C2111",506,318.32,2.32,4.63,0],["C2109",512.05,320.6,4.63,2.32,0],["R2103",518.34,327.49,2.32,4.63,0],["C2108",518.34,338.3,2.32,4.63,0],["U2001",508.49,377.53,15.45,22.4,0],["L2010",519.22,392.99,2.32,4.63,0],["C2002",503.26,392.91,2.32,4.63,0],["C2003",506.79,392.91,2.32,4.63,0],["L2003",511.98,392.96,2.32,4.63,0],["C2015",515.58,392.96,2.32,4.63,0],["L0311",508.95,405.74,3.09,1.55,0],["C0301",521.7,416.4,1.54,3.09,0],["C0314",521.7,410.42,1.54,3.09,0],["C1908",503.43,408.1,3.09,1.55,0],["C0305",519.15,405.74,3.09,1.55,0],["C1927",504.51,416.98,1.54,3.09,0],["C0315",514.01,405.76,3.09,1.55,0],["C1903",504.54,411.99,1.55,3.09,0],["S0300",513.88,412.31,11.59,8.5,0],["C1906",504.32,428.1,1.55,3.09,0],["C1917",503.5,421.24,3.09,1.54,0],["C0404",516.23,420.52,2.32,4.63,0],["C0403",509.12,420.52,2.32,4.63,0],["L0401",512.67,420.52,2.32,4.63,0],["C1902",503.49,424,3.09,1.55,0],["FL0401",520.47,442.34,15.45,19.31,0],["L0155",515.42,454.66,4.63,2.32,0],["C0451",499.84,469.48,4.63,2.32,0],["L0107",513.67,459.84,2.32,4.63,0],["C0713",502.62,493.21,2.32,4.64,0],["C0332",517.3,493.88,4.63,2.32,0],["L0322",517.47,490.2,4.63,2.32,0],["L0727",501.16,486.01,4.63,2.32,0],["FL0701",496.65,478.03,13.9,10.81,0],["R0701",500.99,498.34,4.63,2.32,0],["C0709",500.91,514.64,4.63,2.32,0],["C0736",500.95,507.2,4.63,2.32,0],["C0735",500.95,510.8,4.63,2.32,0],["C0732",500.88,533.83,4.63,2.32,0],["C0710",500.91,518.51,4.63,2.32,0],["C0312",519.18,523.54,2.32,4.63,0],["C0730",502.73,525.58,2.32,4.63,0],["L0725",500.85,546.28,4.63,2.32,0],["L0703",500.93,537.38,4.63,2.32,0],["C0727",500.85,542.65,4.63,2.32,0],["C0190",505.41,571.06,3.09,1.54,0],["R0119",506.61,574.9,1.55,3.09,0],["R0120",509.82,571.87,2.32,4.63,0],["C0188",507.86,578.78,3.09,1.55,0],["J0142",533.29,273.03,16,9,45],["C0184",528.14,280.93,4.63,2.32,45],["C0187",530.72,283.42,2.32,4.63,45],["C0104",524.3,290.24,3.86,7.72,0],["L0124",525.61,278.46,2.32,4.63,45],["C0123",524.36,298.82,2.32,4.63,0],["C0185",533.86,326.82,2.32,4.63,0],["C0186",533.89,334.13,2.32,4.63,0],["C2115",519.88,322.08,4.63,2.32,0],["C2107",519.88,332.9,4.63,2.32,0],["C0120",533.92,319.96,2.32,4.63,0],["A0103",535.99,343.87,2.32,4.63,0],["R2100",519.86,357,4.63,2.32,0],["L2108",519.86,353.36,4.63,2.32,0],["R2214",534.22,367.68,2.32,4.63,0],["C0715",520.22,368.54,4.63,2.32,0],["CR2203",534.24,360.53,2.47,4.79,0],["RT0700",520.31,372.16,4.63,2.32,0],["L2107",519.86,360.69,4.63,2.32,0],["L2000",520.36,376.99,4.63,2.32,0],["L2011",520.36,384.1,4.63,2.32,0],["C2011",520.36,380.54,4.63,2.32,0],["R0401",531.04,437.05,2.32,4.63,0],["R0102",538.44,442.89,4.63,2.32,0],["C0405",531.14,445.05,2.32,4.63,0],["C0406",531.27,451.8,2.32,4.63,0],["J0102",524.99,470.4,16.22,15.45,0],["L0321",527.11,488.38,2.32,4.63,0],["C0331",528.86,494.06,4.63,2.32,0],["L0306",534.7,491.39,2.32,4.63,0],["FL0302",521.34,506.4,19.31,15.45,0],["C0333",525.16,528.62,4.63,2.32,0],["C0316",520.97,518.22,4.63,2.32,0],["L0300",523.34,523.49,2.32,4.63,0],["J0301",523.75,546.07,15.45,15.45,0],["J0141",547.69,324.78,15.45,16.22,0],["J0144",547.69,345.64,16.99,9.27,0],["J2201",547.69,366.1,16,9,0],["J0124",545.76,390.44,15.45,16.22,0],["J0125",548.46,451.45,16.99,9.27,0],["A0198",546.59,459.82,4.63,2.32,0],["C0125",539.94,459.82,4.63,2.32,0],["C0109",553.4,459.82,4.63,2.32,0],["J0123",548.46,468.06,16.99,9.27,0],["C0329",540.01,493.1,4.63,2.32,0],["L0323",545.28,491.28,2.32,4.63,0],["J0132",548.46,481.19,16.99,9.27,0],["J0300",545.37,510.54,15.45,15.45,0]],hc=[["C7600",113.89,349.34,4.64,2.32,0],["FL7600",115.24,361.47,19.31,15.45,0],["A7605",114.73,373.45,4.63,2.32,0],["A7606",121.45,373.43,4.63,2.32,0],["J7604",113.32,341.4,16.99,9.27,0],["J7600",113.7,391.6,15.4,15.4,0]],Qf=[[[[515.4,358.35],[515.87,361.03],[516.49,362.35],[517.36,363.57],[518.41,364.58],[519.64,365.4],[521,365.97],[522.48,366.29],[550.81,366.31],[552.71,365.88],[554.44,365.01],[555.65,364.04],[556.86,362.51],[557.68,360.71],[558.05,358.32],[558.05,301.52],[557.74,299.32],[556.97,297.51],[555.76,295.92],[554.22,294.69],[552.44,293.87],[550.48,293.51],[522.93,293.51],[520.97,293.88],[519.16,294.72],[517.91,295.69],[516.64,297.24],[515.66,299.5],[515.39,301.52]],[[520.68,359.11],[520.67,301.6],[520.98,300.27],[522.01,299.17],[523.36,298.77],[549.93,298.77],[551.35,299.12],[552.42,300.19],[552.78,301.61],[552.82,358.46],[552.55,359.68],[551.61,360.73],[550.37,361.12],[523.07,361.12],[522.05,360.85],[521.12,360.07]]],[[[500.26,510.89],[500.4,512.7],[500.92,514.71],[501.5,516.06],[502.62,517.84],[504.04,519.39],[505.7,520.64],[507.01,521.34],[508.99,522.03],[511.78,522.37],[535.05,522.37],[538.2,521.92],[540.81,520.81],[543.04,519.12],[544.46,517.46],[545.77,514.99],[546.46,512.25],[546.49,489.99],[546.08,487.84],[544.98,485.28],[543.27,483.04],[541.1,481.29],[539.14,480.32],[536.42,479.65],[511.09,479.58],[508.26,480.11],[506.22,480.99],[503.92,482.65],[502.46,484.3],[501.34,486.2],[500.46,488.91],[500.26,491.09]],[[506.3,491.15],[506.66,489.15],[507.61,487.53],[509.08,486.32],[511.01,485.66],[535.27,485.62],[536.75,485.89],[538.1,486.56],[539,487.32],[539.78,488.38],[540.25,489.48],[540.47,490.66],[540.49,511.1],[540.21,512.58],[539.54,513.94],[538.66,514.94],[537.57,515.69],[536.31,516.17],[535.09,516.32],[511.53,516.32],[510.04,516.04],[508.69,515.37],[507.8,514.61],[507.09,513.67],[506.6,512.62],[506.34,511.48]]],[[[38.02,319.18],[38,356.07],[38.21,358.28],[38.84,360.46],[39.84,362.43],[41.19,364.18],[42.87,365.67],[44.19,366.51],[45.55,367.15],[48.02,367.9],[49.55,369.14],[52.91,369.27],[53.31,369.74],[53.55,371.09],[54.7,371.61],[55.48,371.48],[56.97,370.1],[57.75,370.17],[60.67,373.09],[60.81,373.61],[60.45,374.45],[60.52,375.04],[62.27,376.35],[62.85,377.75],[62.77,381.13],[62.3,382.05],[61.12,383.15],[61.03,385.06],[61.25,385.68],[62.54,386.92],[62.87,388.19],[62.89,479.2],[63.44,482.12],[64.35,484.24],[66.1,486.65],[69.23,489.24],[69.64,489.98],[69.78,490.9],[69.63,491.73],[69.14,492.56],[66.48,494.67],[64.65,496.94],[63.44,499.56],[62.96,501.76],[62.87,557.22],[63.11,559.66],[63.78,562.12],[65.83,565.14],[82.92,582.26],[84.87,583.85],[87.59,585.16],[90.63,585.75],[139.08,585.75],[141.97,585.21],[144.09,584.3],[146.5,582.54],[149.1,579.41],[149.85,579],[150.78,578.86],[151.61,579.03],[152.42,579.52],[154.38,582.03],[156.7,583.94],[159.37,585.19],[162.33,585.76],[306.86,585.74],[308.83,585.38],[310.68,584.67],[312.36,583.65],[313.83,582.32],[314.68,581.27],[315.65,579.62],[316.87,576.12],[317.9,574.1],[319.35,572.18],[320.65,570.94],[322.51,569.63],[324.69,568.63],[327.04,568.03],[328.83,567.87],[331.1,568.01],[333.43,568.59],[335.76,569.66],[337.14,570.59],[338.9,572.21],[340.36,574.16],[341.36,576.15],[342.67,579.84],[344.17,582.07],[345.57,583.42],[347.23,584.52],[349.03,585.27],[351,585.7],[456.62,585.77],[459.41,585.37],[461.75,584.38],[463.78,582.84],[465.38,580.84],[466.42,578.58],[466.84,576.65],[466.86,565.11],[466.32,562.71],[465.5,560.93],[464,558.95],[462.5,557.67],[459.73,556.29],[457.2,555.81],[427.27,555.79],[425.59,555.64],[424.65,555.4],[422.44,554.4],[421.15,553.43],[419.27,550.96],[418.66,549.52],[418.25,546.79],[418.25,484.74],[418.44,482.87],[419.24,480.59],[420.34,478.93],[428.87,470.3],[430.58,467.71],[431.36,465.6],[431.67,464.04],[431.77,459.25],[432.22,452.29],[433.06,450.45],[434.14,449.01],[435.67,447.69],[439.24,445.39],[440.74,443.83],[441.96,441.98],[442.8,439.99],[443.27,437.84],[443.35,432.59],[443.21,430.68],[442.39,427.83],[441.38,425.96],[440.48,424.77],[439.43,423.7],[437.74,422.42],[435.05,421.18],[433.61,420.82],[431.5,420.63],[404.84,420.63],[403.23,420.49],[400.49,419.53],[397.61,417.39],[395.72,416.3],[392.96,415.42],[389.63,415.1],[388.75,414.64],[388.1,413.86],[387.8,412.86],[387.96,411.7],[389.83,409.25],[390.91,407.37],[391.63,405.31],[391.97,403.12],[391.99,331.35],[391.52,328.05],[389.03,323.83],[385.69,321.05],[381.43,319.8],[329.01,319.8],[328.07,319.45],[281.04,319.45],[279.28,319.57],[277.1,320.1],[274.99,321.06],[273.09,322.43],[264.31,331.18],[262.37,333.73],[261.45,335.79],[261.04,337.34],[260.85,338.95],[261.08,339.91],[260.79,343.28],[260.34,345.46],[259.64,347.01],[256.24,352.96],[255.65,354.41],[255.13,356.68],[255.02,361.02],[254.83,361.81],[253.88,362.97],[252.43,363.41],[251.44,363.21],[250.59,362.65],[233.93,345.96],[233.12,344.85],[231.67,340.61],[231.26,338.57],[230.77,337.19],[229.32,334.68],[227.84,333.06],[226.65,332.1],[224.78,331.03],[222.72,330.31],[219.78,329.95],[170.74,329.98],[168.46,330.35],[165.68,331.48],[163.79,332.8],[160.96,335.38],[158.34,336.58],[156.46,336.88],[150.21,336.9],[147.21,336.46],[144.1,334.97],[143.03,334.11],[141.61,332.49],[140.43,330.34],[139.75,327.68],[139.51,318.05],[138.97,315.91],[138.03,313.91],[136.75,312.12],[134.61,310.19],[132.69,309.08],[129.96,308.22],[127.74,308.01],[119.22,308],[118.41,307.81],[117.14,307.06],[112.82,307.04],[112.23,306.57],[112,305.09],[111.26,304.67],[110.09,304.65],[109.57,304.89],[109.28,305.38],[109.2,306.54],[108.7,307.01],[104.53,307.04],[103.88,306.54],[103.67,304.89],[102.86,304.46],[102.33,304.55],[101.93,304.9],[101.74,306.5],[101.27,306.99],[96.86,307.05],[95.78,306.76],[94.45,307.69],[93.41,308],[48.7,308.08],[46.59,308.48],[44.55,309.28],[42.7,310.44],[41.11,311.9],[39.79,313.64],[39.07,314.99],[38.36,317.03]],[[156.43,496.83],[156.88,494.74],[157.96,492.92],[179.05,471.73],[180.73,469.34],[181.92,466.66],[182.55,463.91],[182.68,461.94],[182.69,406.56],[182.85,405.71],[183.33,404.88],[183.96,404.32],[184.78,403.97],[257.18,404],[258.94,404.58],[260.37,405.54],[271.16,416.31],[272.71,417.66],[275.9,419.46],[278.46,420.22],[280.28,420.46],[391.08,420.5],[392.46,420.72],[393.84,421.25],[396.6,423.32],[398.86,424.61],[400.51,425.24],[403.03,425.79],[431.38,425.9],[433.14,426.12],[434.64,426.72],[435.85,427.57],[436.79,428.6],[437.58,430],[438.05,431.97],[438.09,435.92],[438.64,437.46],[438.39,438.97],[437.54,440.59],[436.44,441.85],[435.36,442.45],[433.93,442.59],[432.12,443.74],[430.18,445.52],[428.59,447.64],[427.17,450.74],[426.6,453.35],[426.54,454.61],[427.13,455.78],[427.27,456.62],[427.24,463.06],[426.68,465.4],[425.91,466.67],[424.14,467.62],[415.85,476.1],[414.03,479.3],[413.1,482.8],[412.98,546.82],[413.23,549.48],[414.34,552.91],[415.67,555.16],[416.82,556.56],[418.15,557.81],[420.31,559.28],[423.67,560.62],[427.2,561.06],[455.95,561.06],[457.79,560.55],[459.4,561.03],[461.17,562.55],[462.11,564.45],[462.1,565.39],[461.64,566.74],[461.64,574.85],[462.1,576.17],[462.05,577.38],[461.38,578.72],[460.33,579.89],[458.93,580.77],[457.85,581.02],[455.96,580.5],[352.89,580.5],[351.61,580.97],[350.67,581.02],[348.76,580.18],[347.19,578.63],[346.73,577.48],[346.8,575.84],[345.38,572.3],[343.5,569.47],[341.12,567.02],[338.37,565.07],[335.28,563.65],[331.99,562.81],[328.63,562.59],[326.31,562.8],[323.02,563.62],[319.96,565.01],[317.2,566.94],[315.52,568.55],[313.47,571.23],[312.38,573.22],[310.99,577.12],[310.23,578.43],[308.58,579.82],[306.53,580.47],[163.12,580.5],[161.33,580.27],[159.43,579.42],[157.89,578.03],[156.86,576.23],[156.43,574.21]],[[263.98,348.43],[264.64,346.79],[265.21,344.29],[265.31,343.04],[264.95,341.82],[265.04,340.81],[266.05,339.24],[266.47,337.42],[267.22,335.91],[276.55,326.42],[277.95,325.45],[279.55,324.88],[281.05,324.72],[327.8,324.72],[328.13,324.57],[328.34,324.21],[328.39,321.61],[328.68,321.24],[329.13,321.1],[381.21,321.1],[385.01,322.19],[387.95,324.59],[389.26,327.07],[389.14,327.5],[388.78,327.81],[386.54,327.9],[386.12,328.48],[386.57,329.99],[386.72,331.45],[386.72,402.32],[386.59,403.71],[386.09,405.23],[385.05,406.8],[383.7,407.96],[382.01,408.75],[380.13,409.04],[282.9,409.04],[281.48,408.9],[280.02,408.41],[278.1,407.06],[262.24,391.19],[261.17,389.77],[260.53,388.2],[260.31,386.43],[260.33,357.66],[261,355.16],[261.14,353.5]],[[250.12,395.01],[252.37,392.06],[253.1,391.46],[254.28,391.14],[255.35,391.34],[256.33,392.05],[258.26,394.77],[258.57,395.95],[258.36,397.03],[257.63,398.02],[256.48,398.56],[252.51,398.61],[251.5,398.4],[250.4,397.51],[249.94,396.3]],[[43.27,319.93],[43.74,317.47],[45.04,315.42],[46.99,313.96],[49.33,313.32],[105.59,313.29],[107.61,312.67],[128.66,312.71],[130.33,313.36],[132.26,315.06],[133.3,316.29],[133.97,317.62],[134.4,319.54],[134.95,320.47],[135.15,321.28],[135.14,325.16],[134.41,326.98],[134.66,329.34],[135.5,332.23],[137.52,336.03],[137.75,337.9],[138.29,338.32],[140.07,338.6],[143.41,340.66],[146.24,341.68],[149.47,342.15],[150.87,341.53],[151.66,341.4],[154.9,341.45],[156.58,342.15],[159.6,341.71],[161.37,341.11],[163.77,339.85],[168.31,336.06],[169.51,335.54],[171.01,335.25],[219.77,335.22],[221.9,335.56],[224.02,336.73],[224.77,337.42],[225.58,338.57],[226.21,340.09],[226.71,343.08],[227.52,345.58],[228.35,347.24],[229.89,349.35],[246.49,366],[248.01,366.74],[248.81,367.74],[249.43,369.76],[248.85,371.66],[248.85,385.82],[248.51,387.88],[247.69,389.55],[246.48,390.88],[244.89,391.87],[242.98,392.39],[192.11,392.43],[190.52,392.8],[182.31,392.81],[179.03,393.97],[176.87,395.32],[175.51,396.49],[173.83,398.46],[172.52,400.73],[171.66,403.2],[171.26,405.78],[171.23,460.59],[170.99,462.43],[170.41,463.86],[169.56,465.06],[151.89,482.75],[151.25,484.14],[150.31,484.99],[149.12,485.51],[148.11,485.69],[146.18,485.12],[74.84,485.12],[72.66,484.77],[70.93,483.89],[69.46,482.45],[68.5,480.62],[68.15,478.81],[68.14,408.06],[67.47,406.63],[67.33,405.8],[67.31,384.71],[67.49,383.74],[68.11,382.65],[68.34,380.77],[69.26,379.64],[70.53,379.18],[123.09,379.17],[125.16,379.01],[126.75,378.65],[129.77,377.36],[131.74,375.95],[133.41,374.23],[134.76,372.19],[135.43,370.69],[135.27,369.39],[135.27,358.14],[135.46,357.16],[136.34,355.66],[136.34,340.45],[136.02,339.9],[135.42,339.68],[134.16,339.93],[132.61,339.7],[132.16,339.92],[131.88,340.36],[131.76,367.06],[131.22,369.14],[130.2,371],[128.75,372.58],[127.08,373.7],[125.08,374.44],[123.15,374.67],[92.13,374.67],[90.72,375.34],[89.87,375.48],[77.22,375.48],[76.39,375.33],[75.09,374.67],[69.52,374.62],[68.6,374.24],[67.88,373.54],[66.61,370.5],[64.71,367.65],[63.45,366.36],[61.38,364.81],[59.01,363.64],[55.68,362.81],[54.38,362.74],[52.65,363.46],[50.69,363.35],[49.56,362.73],[47.78,362.35],[46.28,361.62],[44.85,360.36],[43.94,358.96],[43.46,357.62],[43.27,356.09]],[[146.42,494.4],[145.98,493.43],[145.98,492.37],[146.46,491.3],[147.27,490.6],[148.79,490.21],[149.78,490.24],[150.74,490.66],[151.51,491.53],[151.82,492.52],[151.72,493.52],[151.24,494.8],[150.34,495.67],[149.36,496],[148.2,495.88],[147.34,495.38]],[[67.42,506.82],[68.12,505.11],[68.33,501.64],[69.18,499.65],[70.09,498.51],[71.18,497.63],[72.49,496.98],[74.02,496.62],[121.63,496.57],[123.01,495.99],[123.74,495.88],[137.02,495.9],[141.01,497.13],[142.85,498.34],[143.8,499.45],[144.46,500.65],[144.82,501.84],[144.97,503.28],[144.97,573.9],[144.83,575.19],[144.47,576.39],[143.12,578.46],[142.16,579.29],[141.06,579.92],[139.67,580.37],[138.38,580.5],[91.97,580.5],[90.05,581.08],[88.63,580.75],[87.24,579.95],[86.24,578.13],[69.84,561.72],[68.99,560.53],[68.36,558.98],[68.14,557.2],[68.14,517.79],[67.41,515.82]]]],jf=[[[[162.26,468],[162.94,469.32],[163.06,470.1],[163.05,472.68],[162.48,474.28],[162.7,474.96],[163.25,475.28],[164.48,475.22],[165.46,475.51],[168.47,478.49],[173.29,480.87],[174.95,482.42],[176.31,484.66],[176.73,485.9],[177,487.56],[177.16,500.43],[178.02,502.83],[180.12,505.66],[180.31,506.81],[179.99,508.28],[180.71,509.61],[181.51,509.95],[182.16,509.79],[183.1,507.97],[184.36,507.11],[188.91,507],[190.07,507.28],[191.47,508.25],[197.17,508.15],[197.59,508.39],[198.05,509.09],[198.57,509.3],[199.13,509.17],[199.72,508.48],[200.23,508.29],[204.44,508.3],[204.85,508.51],[205.33,509.16],[205.84,509.35],[207.25,508.84],[208.28,508.81],[209.45,509.33],[210.62,510.6],[211.11,511.34],[212.15,513.9],[212.36,515.17],[212.4,538.72],[212.8,541.89],[213.96,544.82],[215.85,547.42],[218.3,549.45],[219.7,550.21],[221.88,551],[225.1,551.41],[286.21,551.42],[287.24,551.73],[288.04,552.4],[288.5,553.32],[288.72,554.8],[289.5,555.55],[290.25,555.64],[292.22,555.08],[294.37,555.65],[296.43,555.08],[298.57,555.66],[299.25,555.5],[299.77,555.04],[300.16,553.21],[300.68,552.3],[301.43,551.7],[302.42,551.42],[365.56,551.41],[366.6,551.63],[367.8,552.55],[368.3,552.7],[369.14,552.48],[373.56,552.48],[374.52,552.67],[375.92,551.69],[377.09,551.41],[417.95,551.41],[420.68,551.11],[422.92,550.39],[424.99,549.26],[427.65,547.07],[429.1,546.75],[430.55,547.32],[431.41,548.62],[431.6,556.9],[432.01,558.69],[432.75,560.35],[433.79,561.86],[437.33,565.94],[439.24,567.27],[441.4,568.11],[443.78,568.4],[498.61,568.4],[501.05,568.14],[503.03,567.5],[504.28,566.87],[505.91,565.7],[506.91,564.72],[508.1,563.14],[508.78,561.87],[509.43,560.01],[509.78,557.23],[509.73,460.61],[509.39,458.81],[508.48,456.68],[507.04,454.79],[504.34,452.6],[503.89,451.67],[503.85,450.5],[504.38,449.38],[506.56,447.09],[507.6,445.15],[508.16,442.91],[508.26,437.68],[508.69,435.49],[509.99,433],[512.26,430.76],[512.65,429.1],[513.16,428.2],[514.48,427.39],[517.41,427.03],[518.84,427.5],[519.9,428.81],[520.58,429.28],[521.9,429.15],[523.51,428.63],[525.48,427.48],[527.39,425.5],[528.47,423.49],[529.02,421.27],[529.08,381.53],[528.57,380.66],[527.23,379.58],[526.89,378.88],[526.77,378.08],[526.78,375.69],[526.96,374.93],[527.49,374.1],[528.86,373.02],[529.09,372.4],[529.09,314.56],[528.81,312.02],[528.15,309.96],[526.74,307.54],[524.75,305.51],[522.37,304.04],[519.65,303.18],[517.53,302.99],[494.34,302.99],[492.82,302.66],[488.75,302.67],[487.31,302.96],[486.04,302.67],[481.82,302.68],[480.39,302.99],[473.25,303.02],[470.42,303.7],[467.91,305.26],[463.49,309.52],[462.03,310.42],[460.42,311.02],[458.14,311.33],[449.95,311.38],[447.9,311.74],[445.92,312.48],[444.1,313.57],[442.49,315],[440.87,317.22],[440,319.19],[438.16,326.01],[438.37,327.74],[437.71,329.42],[437.68,333.19],[437.37,335.04],[436.75,336.67],[433.98,341.56],[433.24,343.79],[433.06,345.53],[433,354.5],[432.28,355.8],[430.9,356.51],[429.38,356.31],[426.82,354.23],[425.49,353.4],[423.36,352.49],[421.79,352.1],[419.47,351.89],[398.16,351.87],[397.31,351.65],[396.06,350.84],[391.71,350.8],[390.39,350.07],[389.88,350.21],[389.08,350.86],[384.3,350.89],[382.99,351.68],[381.96,351.88],[310.76,351.88],[309.55,351.59],[308.16,350.55],[303.91,350.52],[302.76,350.05],[301.64,350.47],[296.36,350.35],[294.84,351.58],[293.63,351.88],[244.18,351.89],[242.43,352.07],[240.98,352.54],[238.91,353.83],[237,355.92],[235.38,356.55],[234.95,357.05],[234.88,360.62],[234.32,361.76],[234.82,363.05],[234.82,367.4],[234.38,368.52],[235.25,370.14],[235.35,371.36],[235.1,372.15],[234.42,373.26],[232.52,375.2],[231.74,375.72],[229.26,376.72],[227.95,376.95],[210.6,376.99],[208.84,377.17],[207.4,377.63],[206.07,378.35],[204.63,379.59],[203.72,380.8],[202.89,382.59],[202.53,384.55],[202.51,410.07],[202.38,412.17],[201.79,414.84],[201.02,416.84],[199.57,419.34],[197.78,421.44],[196.29,422.74],[194.54,423.91],[192.06,425.07],[190.19,425.62],[188.18,425.95],[171.81,426.13],[170.37,426.51],[168.67,427.36],[167.49,428.31],[166.51,429.45],[165.44,431.6],[165.07,433.59],[165.04,464.62],[164.83,465.4],[164.29,466.2],[162.38,467.35]],[[438.25,345.34],[438.51,344.04],[441.53,338.91],[442.5,336.31],[442.94,333.58],[442.95,328.38],[444.7,322.03],[445.49,320.89],[445.83,319.94],[446.26,319.72],[447.6,319.7],[448.07,319.51],[448.89,317.72],[450.03,316.81],[451.02,316.61],[459.2,316.57],[462.77,315.82],[466.04,314.18],[467.49,313.06],[470.32,310.29],[472.78,308.48],[473.54,308.29],[517.56,308.27],[519.13,308.47],[520.79,309.16],[521.99,310.11],[523,311.44],[523.58,312.85],[523.81,314.48],[523.79,318.62],[523.52,319.53],[522.63,320.77],[522.6,323.09],[522.74,323.62],[523.55,324.64],[523.81,325.76],[523.81,349.47],[523.52,350.67],[522.59,352],[522.57,354.48],[522.4,355.18],[522.57,355.88],[522.57,358.07],[522.39,358.84],[522.57,359.57],[522.6,362.13],[523.61,363.58],[523.81,364.91],[523.63,365.87],[522.93,367.16],[522.81,370.29],[523.02,371.05],[523.01,373.23],[522.34,374.07],[522.2,374.56],[522.35,375.09],[523.05,375.87],[523.01,378.74],[523.62,379.9],[523.8,380.66],[523.81,396.01],[523.4,397.42],[522.44,398.3],[521.19,398.61],[440.96,398.61],[439.53,398.2],[438.64,397.24],[438.33,396.01]],[[439.36,412.5],[439.56,411.96],[439.55,408.65],[439.96,407.63],[439.45,406.22],[439.5,405.02],[440.35,403.71],[441.74,403.13],[519.15,403.13],[520.3,403.53],[521.08,404.3],[521.48,405.45],[521.47,407.85],[521.81,408.29],[522.61,408.66],[522.85,409.07],[522.8,411.88],[522.43,412.28],[521.29,412.63],[520.99,413.55],[521.35,414.25],[522.43,414.54],[522.83,415.01],[522.74,418.66],[523.5,420.11],[523.59,421.17],[523.38,421.93],[522.89,422.7],[521.37,423.81],[519.84,424.06],[519.08,423.86],[517.92,423.2],[515.03,423.28],[513.64,424.47],[511.57,425.26],[509.33,426.47],[507.27,428.13],[505.1,430.81],[503.91,433.21],[502.97,436.91],[502.29,438.18],[502.42,439.06],[502.34,442.02],[501.92,442.4],[501.08,442.48],[500.64,442.72],[499.88,444.63],[499.23,445.27],[498.51,445.62],[444.53,445.71],[443.39,445.32],[442.28,444.33],[440.77,444.24],[440.31,443.97],[440.12,443.52],[440.06,441.05],[438.81,439.79],[438.38,438.76],[438.33,414.58],[438.62,413.41]],[[436.51,506.68],[437,506.01],[438.05,505.2],[442.25,497.92],[442.33,496.32],[443.28,493.63],[443.75,491.01],[444.49,489.61],[444.53,462.59],[444.78,461.31],[445.27,460.16],[445.92,459.23],[446.88,458.34],[448.5,457.49],[450.4,457.18],[499.59,457.18],[501.45,456.71],[502.45,456.94],[503.43,457.57],[504.62,459.01],[504.97,460.27],[504.5,462.07],[504.5,557.26],[504.14,559.3],[503.17,560.99],[502.25,561.88],[501.19,562.54],[500,562.96],[498.58,563.13],[443.75,563.12],[442.29,562.87],[441,562.13],[437.58,558.13],[437.04,557.11],[436.81,556.04],[436.79,509.98],[436.19,507.96]],[[434.44,453.18],[434.32,451.88],[434.83,450.72],[435.82,449.93],[437.06,449.71],[441.9,451.26],[442.81,452.23],[443.12,453.65],[442.7,454.9],[440.66,457.46],[439.77,458.05],[438.61,458.24],[437.58,457.94],[436.79,457.3]],[[170.35,472.24],[170.37,460.61],[171.02,459.33],[172.57,458.41],[172.91,457.76],[172.92,433.9],[173.31,432.26],[173.71,431.83],[175.5,431.31],[188.7,431.2],[191.28,430.78],[194.92,429.61],[197.3,428.41],[200.46,426.15],[203.15,423.35],[205.76,419.37],[207.08,418.59],[207.88,418.53],[208.77,418.76],[210.09,419.92],[210.58,420.1],[230.23,420.11],[230.89,419.83],[231.44,418.91],[232.12,418.29],[233.59,417.89],[235.79,418.51],[237.88,419.74],[238.54,421.12],[238.29,422.89],[238.5,423.49],[249.62,434.6],[250.13,434.79],[250.69,434.65],[252.87,432.58],[253.02,431.97],[252.76,431.39],[241.03,419.66],[238.83,417.87],[236.48,416.64],[233.94,415.87],[232.11,415.63],[209.94,415.59],[209.02,415.31],[208.36,414.83],[207.88,414.16],[207.62,413.27],[207.78,410.11],[207.78,385.45],[208.22,384.01],[209.12,383.18],[210.18,382.86],[233.86,382.85],[236.65,382.73],[237.13,382.54],[237.51,381.72],[236.82,380.14],[236.88,378.84],[239.71,374.73],[240.71,372.37],[241.15,370.62],[241.35,368.57],[240.74,367.33],[240.61,366.54],[240.68,360.93],[241.95,358.25],[242.65,357.61],[243.5,357.24],[253.76,357.17],[254.76,357.49],[255.86,358.51],[256.41,358.69],[256.98,358.51],[258.11,357.47],[259.33,357.16],[326.27,357.16],[328.31,356.48],[333.63,357.17],[371.71,357.16],[377.13,356.55],[378.17,356.81],[379.48,357.74],[379.95,358.49],[380.15,359.51],[380.15,392.53],[380.31,394.55],[380.16,395.34],[379.72,396.13],[378.87,396.79],[377.73,397.07],[354.48,397.11],[351.05,397.82],[348.56,398.96],[345.75,401.13],[315.43,431.45],[315.21,432.02],[315.39,432.61],[317.81,434.76],[318.32,434.76],[318.73,434.51],[348.23,405.01],[348.49,404.36],[348.23,403.32],[348.27,402.41],[349,401.1],[350.33,400.27],[352.31,399.51],[353.41,399.35],[354.4,399.61],[355.2,400.21],[355.91,401.31],[356.47,401.56],[377.72,401.57],[378.47,401.18],[378.92,399.84],[379.55,399.05],[380.42,398.56],[381.4,398.44],[382.56,398.8],[383.9,399.87],[385.35,400.72],[388.06,401.5],[424.49,401.58],[425.93,402.16],[426.78,403.45],[426.88,445.81],[427.62,447.36],[427.98,449.83],[427.98,487.52],[428.35,488.56],[428.36,493.11],[427.85,494.9],[427.02,496.12],[425.58,496.69],[394.99,496.7],[392.47,496.9],[390.5,497.34],[387.81,498.4],[385.34,499.93],[383.81,501.24],[381.94,503.42],[380.88,505.15],[379.75,507.82],[379.12,510.66],[378.98,543.74],[378.4,545.18],[377.11,546.03],[224.86,546.13],[222.42,545.74],[220.52,544.77],[219.15,543.52],[218.13,541.95],[217.54,540.18],[217.39,538.68],[217.39,521.73],[216.9,519.91],[216.91,517.83],[217.39,516.35],[217.39,515.53],[217.15,513.72],[216.63,512.03],[216.66,510.71],[215.25,508.02],[213.6,505.99],[210.94,503.86],[208.57,502.68],[206.09,501.97],[203.42,501.72],[184.99,501.72],[184.13,501.56],[183.36,501.13],[182.67,500.34],[182.33,499.35],[182.25,487.06],[181.8,484.44],[180.88,481.96],[179.47,479.64],[177.68,477.65],[174.79,475.6],[171.45,474.13],[170.72,473.32]],[[383.79,393.82],[384.66,391.85],[384.66,359.75],[384.94,358.58],[385.61,357.75],[386.46,357.29],[387.26,357.16],[419.87,357.17],[421.36,357.41],[422.91,358],[424.17,358.84],[425.32,360.02],[426.48,362.16],[426.88,364.65],[426.88,394.47],[426.59,395.65],[425.92,396.48],[425.08,396.94],[424.28,397.07],[389.84,397.07],[388.35,397.82],[387.18,397.94],[386.4,397.72],[385.49,397.12],[384.61,396.25],[384.01,395.32]],[[387.29,531.65],[385.43,531.39],[384.64,531.04],[383.94,530.34],[383.54,529.35],[383.52,512.02],[383.87,509.77],[384.83,507.31],[386.08,505.42],[387.96,503.59],[389.28,502.71],[391.18,501.85],[393.08,501.36],[394.91,501.21],[421.2,501.2],[422.38,501.49],[423.21,502.16],[423.78,503.55],[423.82,508.17],[424.94,509.49],[425.33,510.67],[425.33,538.74],[425.13,540.45],[424.62,541.9],[423.67,543.41],[422.48,544.57],[420.51,545.67],[418.54,546.1],[393.38,546.13],[392.6,546.01],[391.8,545.6],[390.78,544.17],[390.32,543.86],[386.07,543.82],[385.15,543.63],[384.23,543.02],[383.6,541.93],[383.5,539.31],[383.7,538.3],[384.25,537.49],[384.91,537],[387.49,536.53],[388.27,536.03],[388.9,535.1],[389.08,534.19],[388.93,533.17],[388.49,532.43]]],[[[256.76,433.8],[256.71,437.19],[257.02,437.66],[257.56,437.87],[310.61,437.87],[311.18,437.69],[311.54,437.19],[311.64,434.31],[311.36,433.64],[310.69,433.37],[257.57,433.37]]],[[[154.56,264.96],[154.57,274.58],[154.95,276.61],[155.79,278.39],[156.76,279.64],[158.28,280.91],[160.11,281.77],[162.62,282.16],[207.43,282.14],[209.49,281.69],[211.73,280.46],[218.88,273.34],[219.93,272.05],[220.81,270.24],[221.17,268.66],[221.2,260.31],[220.58,257.9],[219.28,255.81],[217.41,254.22],[215.13,253.26],[213.15,253.02],[190.76,253.04],[188.19,253.66],[184.97,255.63],[182.76,256.53],[181.59,256.77],[162.61,256.88],[159.92,257.35],[157.73,258.52],[156.03,260.3],[154.93,262.49]],[[159.87,274.58],[159.87,264.03],[160.32,263.12],[161.04,262.48],[161.99,262.14],[181.25,262.12],[183.28,261.83],[186.12,260.94],[187.97,260.01],[190.03,258.57],[190.82,258.3],[206.03,258.35],[207.4,259.09],[207.91,259.86],[208.11,260.6],[208.07,274.8],[207.71,275.69],[207.17,276.3],[206.48,276.71],[205.55,276.89],[162.03,276.83],[160.63,276.06],[160.14,275.39]]]],td=[[[545.76,590.09],[545.53,591.39],[544.97,592.43],[544.12,593.25],[543.51,593.6],[542.84,593.84],[541.9,593.95],[531.86,593.95],[531.8,589.26],[531.42,587.8],[530.9,586.79],[529.94,585.62],[528.72,584.72],[527.33,584.14],[525.83,583.91],[524.32,584.06],[522.9,584.57],[521.64,585.41],[520.85,586.23],[520.42,586.85],[519.79,588.23],[519.55,589.34],[519.5,593.95],[97.06,593.95],[96.29,593.88],[95.56,593.65],[94.89,593.29],[93.91,592.44],[93.26,592.04],[92.55,591.77],[91.55,591.64],[75.18,591.65],[74.43,591.78],[73.72,592.05],[71.88,593.43],[71.19,593.75],[70.45,593.92],[55.31,593.95],[54.08,593.86],[53.16,593.65],[51.84,593.13],[51.02,592.65],[49.59,591.42],[48.73,590.28],[47.95,588.56],[47.6,586.7],[47.54,488.74],[47.37,488.03],[47.07,487.37],[46.48,486.6],[45.93,486.13],[45.07,485.68],[42.95,485.14],[41.21,484.39],[40.15,483.72],[38.73,482.47],[37.57,480.98],[36.71,479.29],[36.18,477.47],[36.02,476.22],[36,291.27],[36.07,290.54],[36.36,289.64],[51.41,257.46],[52.03,256.71],[52.81,256.14],[53.71,255.78],[54.68,255.66],[182.23,255.65],[183.38,255.39],[184.21,254.95],[184.91,254.31],[185.9,252.97],[186.64,252.38],[187.72,251.91],[188.67,251.8],[257.51,251.85],[258.63,252.21],[259.59,252.89],[260.05,253.43],[260.41,254.05],[260.73,255.19],[260.76,305.71],[260.91,306.78],[261.41,307.85],[262.03,308.57],[263.01,309.22],[263.91,309.51],[264.62,309.57],[324.48,309.57],[325.55,309.72],[326.42,310.09],[327.34,310.84],[327.88,311.61],[328.27,312.72],[328.34,313.43],[328.34,324.01],[328.56,325.31],[329.13,326.35],[329.79,327.03],[330.59,327.52],[331.73,327.85],[433.77,327.88],[435.07,327.65],[436.11,327.09],[436.92,326.24],[437.45,325.18],[437.63,324.01],[437.64,314.72],[437.77,314.02],[438.03,313.36],[438.55,312.57],[439.44,311.79],[440.3,311.39],[442.01,310.95],[443.01,310.33],[443.5,309.82],[444,309.01],[444.23,308.34],[444.34,307.64],[444.35,284.01],[444.26,283.19],[444.05,282.51],[443.71,281.88],[443.27,281.33],[442.73,280.86],[441.68,280.33],[439.97,279.9],[439.34,279.56],[438.79,279.11],[438.08,278.17],[437.81,277.51],[437.66,276.82],[437.63,251.8],[444.1,251.85],[444.85,252.05],[445.56,252.38],[446.57,253.19],[447.28,254.28],[447.6,255.27],[447.67,256.04],[447.67,263],[447.77,264.5],[448.23,266.51],[449.06,268.4],[450.21,270.1],[451.15,271.11],[452.2,271.99],[453.35,272.74],[454.58,273.34],[455.88,273.79],[457.23,274.08],[458.59,274.19],[459.97,274.14],[461.32,273.92],[462.64,273.54],[463.9,273],[465.09,272.31],[466.18,271.48],[467.61,269.99],[468.4,268.87],[469.32,267.03],[469.73,265.72],[469.98,264.37],[470.07,263],[470.07,256.04],[470.24,254.86],[470.65,253.91],[471.28,253.08],[472.31,252.3],[473.28,251.92],[474.32,251.8],[479.34,251.8],[480.17,252.34],[481.54,252.95],[482.5,253.2],[483.97,253.34],[484.01,258.55],[484.19,259],[484.5,259.37],[484.91,259.63],[485.38,259.75],[491,259.75],[491.46,259.65],[491.94,259.35],[492.29,258.9],[492.44,258.36],[492.47,253.34],[497.1,253.34],[497.88,254.04],[499.18,254.85],[500.6,255.39],[502.11,255.64],[526.01,255.66],[527.03,255.8],[528.16,256.31],[528.74,256.79],[558.14,286.2],[558.89,287.24],[559.15,287.94],[559.27,288.68],[559.28,557.65],[559.12,558.73],[558.62,559.8],[558.01,560.51],[557.02,561.16],[556.35,561.4],[555.65,561.51],[549.62,561.52],[548.77,561.61],[547.88,561.93],[547.1,562.45],[546.46,563.15],[546.02,563.99],[545.82,564.67],[545.76,565.38]],[[158.42,405.5],[158.43,408.96],[158.67,410.16],[159.04,411.01],[159.56,411.77],[160.7,412.79],[161.52,413.22],[162.7,413.55],[163.62,413.6],[164.54,413.48],[165.42,413.2],[166.23,412.76],[167.16,411.96],[167.71,411.22],[168.12,410.39],[168.42,409.2],[168.41,404.82],[168.1,403.63],[167.68,402.81],[167.12,402.08],[166.18,401.29],[165.07,400.75],[163.56,400.48],[162.34,400.6],[160.91,401.16],[159.93,401.9],[159.17,402.86],[158.65,403.98]],[[100.11,488.4],[99.99,489.35],[99.53,490.44],[98.93,491.17],[97.58,492.17],[96.95,492.87],[96.5,493.7],[96.25,494.86],[96.24,552.25],[96.34,553.09],[96.56,553.77],[97.03,554.58],[97.51,555.11],[98.08,555.53],[98.72,555.85],[99.4,556.04],[100.11,556.11],[168.07,556.11],[169.77,555.92],[171.12,555.48],[172.37,554.81],[173.8,553.57],[174.39,552.83],[175.1,551.6],[175.57,550.26],[175.78,548.86],[175.8,488.14],[175.61,486.45],[175.17,485.1],[174.5,483.85],[173.26,482.42],[172.13,481.56],[170.85,480.93],[169.49,480.55],[168.07,480.42],[103.59,480.43],[102.67,480.64],[101.63,481.2],[100.95,481.86],[100.46,482.67],[100.22,483.34],[100.11,484.04]],[[83.5,387.74],[83.42,388.51],[83.11,389.43],[82.59,390.24],[82.07,390.75],[81.46,391.15],[80.79,391.43],[79.31,391.66],[78.39,391.96],[77.57,392.48],[76.9,393.18],[76.44,394.03],[76.19,394.97],[76.15,400.17],[76.03,400.87],[75.78,401.53],[75.27,402.33],[74.39,403.11],[73.76,403.44],[72.11,403.98],[71.15,404.66],[70.69,405.2],[70.34,405.82],[70.1,406.49],[69.99,407.19],[70.02,450.46],[70.19,451.15],[70.48,451.8],[71.21,452.73],[72.18,453.39],[73.6,453.84],[74.45,454.26],[75.16,454.88],[75.71,455.66],[76.05,456.54],[76.16,457.24],[76.21,462.49],[76.48,463.4],[77.1,464.4],[77.61,464.89],[78.42,465.39],[79.32,465.68],[80.02,465.74],[146.45,465.74],[147.75,465.52],[148.39,465.22],[148.97,464.8],[149.61,464.1],[149.96,463.49],[150.24,462.59],[150.31,461.88],[150.31,399.32],[150.46,398.24],[150.84,397.37],[151.41,396.62],[152.15,396.03],[153.01,395.64],[153.93,395.46],[188.54,395.46],[189.39,395.36],[190.28,395.04],[191.06,394.52],[191.7,393.82],[192.14,392.98],[192.37,392.07],[192.4,377.69],[192.5,376.85],[192.82,375.96],[193.19,375.35],[193.67,374.83],[194.24,374.4],[194.88,374.09],[196.03,373.84],[198.42,373.78],[199.11,373.6],[199.75,373.3],[200.33,372.89],[200.97,372.19],[201.32,371.58],[201.56,370.91],[201.67,369.97],[201.65,311.66],[201.45,310.74],[201.02,309.9],[200.4,309.18],[199.84,308.75],[199.2,308.44],[198.52,308.24],[195.89,308.16],[194.74,307.87],[194.12,307.53],[193.57,307.08],[193.11,306.54],[192.75,305.93],[192.47,305.02],[192.4,304.32],[192.38,290.04],[192.25,289.34],[191.99,288.68],[191.31,287.72],[190.77,287.26],[189.93,286.81],[189.25,286.62],[188.54,286.55],[87.36,286.55],[86.52,286.65],[85.84,286.87],[85.22,287.2],[84.67,287.65],[84.2,288.19],[83.85,288.81],[83.57,289.71],[83.5,290.41]],[[441.68,259.14],[441.71,266.35],[441.89,266.81],[442.23,267.17],[442.67,267.39],[443.25,267.42],[443.64,267.29],[443.98,267.05],[444.23,266.72],[444.38,266.25],[444.36,258.87],[444.18,258.41],[443.84,258.05],[443.4,257.83],[442.9,257.79],[442.43,257.93],[442.03,258.23],[441.77,258.65]],[[473.35,259.14],[473.38,266.35],[473.56,266.81],[473.9,267.17],[474.34,267.39],[474.92,267.42],[475.31,267.29],[475.7,266.99],[475.93,266.65],[476.04,266.25],[476.03,258.87],[475.84,258.41],[475.51,258.05],[475.06,257.83],[474.57,257.79],[474.09,257.93],[473.7,258.23],[473.44,258.65]],[[484.93,268.4],[484.89,263.04],[484.68,262.59],[484.25,262.21],[483.7,262.04],[483.21,262.08],[482.83,262.26],[482.53,262.54],[482.24,263.22],[482.28,268.75],[482.49,269.2],[482.85,269.54],[483.3,269.72],[483.8,269.74],[484.26,269.57],[484.64,269.25],[484.85,268.89]],[[494.2,268.4],[494.16,263.04],[493.9,262.52],[493.52,262.21],[492.97,262.04],[492.48,262.08],[491.85,262.47],[491.62,262.82],[491.51,263.22],[491.55,268.75],[491.76,269.2],[492.12,269.54],[492.57,269.72],[493.07,269.74],[493.53,269.57],[493.91,269.25],[494.14,268.81]]],ed=[[[100.96,441.8],[99.66,441.57],[99.01,441.27],[98.43,440.86],[97.94,440.35],[97.55,439.76],[97.28,439.1],[97.12,438.41],[97.1,407.57],[97.32,406.55],[100.25,399.76],[100.54,398.74],[100.57,383.49],[102.07,383.47],[102.9,383.28],[103.83,382.78],[104.57,382.01],[104.97,381.26],[105.18,380.44],[105.2,376.92],[105.09,376.06],[104.77,375.24],[104.26,374.54],[103.77,374.11],[103.2,373.77],[102.38,373.51],[100.57,373.44],[100.57,324.64],[100.35,323.34],[99.42,321.19],[98.96,319.6],[98.7,317.96],[98.69,315.48],[99.14,313.03],[100.31,309.94],[100.5,308.36],[100.78,307.26],[101.08,306.56],[101.68,305.6],[102.74,304.52],[104.03,303.72],[105.1,303.35],[105.84,303.21],[113.17,303.2],[114.81,303.42],[116.42,303.85],[118.69,304.85],[120.75,306.24],[122.51,307.99],[123.83,309.77],[125.11,311.68],[126.29,313.66],[127.34,315.71],[128.26,317.83],[128.88,319.56],[129.52,321.77],[130.02,324.02],[130.48,327.21],[130.69,330.89],[130.69,369.75],[130.5,370.44],[130.08,371.01],[129.49,371.39],[128.11,371.69],[127.28,372.14],[126.62,372.82],[126.15,373.85],[126.06,374.6],[126.07,390.31],[126.37,391.4],[127.04,392.31],[127.99,392.92],[129.3,393.2],[129.73,393.39],[130.27,393.85],[130.6,394.47],[130.69,395.06],[130.69,411.56],[132.37,413.01],[133.46,414.26],[134.38,415.63],[135.13,417.11],[135.7,418.67],[136.07,420.28],[136.24,421.93],[136.21,423.59],[135.78,426.03],[135.25,427.6],[134.53,429.1],[133.63,430.49],[132.57,431.76],[130.69,433.42],[130.69,437.94],[130.6,438.78],[130.28,439.67],[129.9,440.28],[129.42,440.8],[128.65,441.34],[127.77,441.68],[126.83,441.8]]],nd=[[[49.86,490.18],[49.37,490.85],[49.13,491.88],[49.13,583.8],[49.27,585.29],[50.05,587.53],[51.16,589.11],[52.76,590.45],[54.57,591.27],[57,591.64],[66.51,591.64],[69.19,591.36],[71.5,590.67],[73.68,589.53],[75.57,588.05],[77.6,585.61],[78.73,583.44],[79.43,581.13],[79.69,578.73],[79.36,575.57],[78.61,573.29],[77.59,571.3],[76.42,569.58],[75.02,568.02],[73.43,566.62],[71.52,565.34],[69.66,564.41],[66.87,563.39],[65.22,562.39],[64.22,561.45],[63.4,560.34],[62.43,557.88],[62.26,556.14],[62.4,547.13],[62.64,546.56],[63.07,546.13],[63.64,545.89],[64.74,545.72],[65.43,545.22],[65.76,544.62],[65.97,543.47],[66.64,542.38],[66.73,541.53],[66.27,540.01],[66.39,539.41],[66.93,538.28],[66.94,537.76],[66.64,536.34],[67.11,534.9],[67.12,533.03],[66.91,531.07],[66.24,529.35],[65.85,528.97],[65.37,528.72],[63.69,528.6],[63.1,528.41],[62.54,527.89],[62.28,527.17],[62.26,492.16],[62.1,491.25],[61.65,490.49],[60.63,489.67],[60.23,489.13],[60.08,488.51],[59.91,486.09],[59.66,485.43],[58.94,484.62],[57.98,484.29],[53.04,484.29],[51.9,484.7],[51.37,485.27],[51.09,486],[50.87,488.96],[50.56,489.52]]],id=[[[329.41,329.81],[327.81,334.6],[327.19,339.51],[327.31,342.75],[327.84,345.99],[329.42,350.67],[375.95,350.6],[377.51,345.91],[378.14,341],[378.03,337.75],[377.5,334.51],[375.92,329.81]]],sd=[[[[462.81,277.79],[465.62,277.35],[467.46,276.64],[468.72,275.91],[469.81,275.08],[471.21,273.62],[472.72,271.14],[473.38,269.15],[473.66,266.94],[473.1,266.76],[472.83,266.26],[472.83,254.03],[469.52,254.03],[469.52,266.58],[469.3,268.35],[468.46,270.33],[467.06,271.96],[464.88,273.23],[462.79,273.63]]],[[[441.46,266.4],[441.73,267.05],[442.2,267.49],[442.84,267.74],[443.64,267.75],[444.07,268.04],[444.72,270.38],[445.46,272.03],[446.64,273.76],[448.11,275.23],[449.39,276.15],[451.23,277.05],[453.15,277.6],[454.94,277.79],[454.95,273.63],[452.73,273.18],[450.87,272.12],[449.42,270.54],[448.49,268.56],[448.22,266.6],[448.22,254.03],[444.9,254.03],[444.9,258.76],[444.63,259.26],[444.13,259.44],[444.09,266.36],[443.74,266.89],[443.11,267.12],[442.47,266.9],[442.11,266.37]]]],lh=[[516.85,511.86,4.24,1],[363.36,555.89,4.24,1],[538.94,406.77,2.32,0],[74.38,293.13,2.32,0],[479.47,564.14,4.24,1],[408.14,443.36,4.24,1],[241.39,508.15,4.24,1],[307.52,550.29,4.24,1],[452.11,565.28,4.24,1],[399.83,502.71,2.32,0],[376.25,526.37,4.24,1],[544.36,316.31,4.24,1],[370.19,364.39,4.24,1],[335.05,345.05,4.24,1],[366.11,333.31,2.32,0],[107.19,368.59,2.32,0],[525.28,499.02,2.32,0],[199.18,479.85,4.24,1],[80.72,425.24,4.24,1],[177.18,362.63,4.24,1],[205.29,342.49,4.24,1],[85.96,387.97,4.24,1],[50.46,349.15,4.24,1],[93.05,516.23,4.24,1],[141.81,396.66,4.24,1],[179.73,485.11,2.32,0],[351.49,405.91,2.32,0],[139.06,404.22,2.32,0],[124.29,371.36,2.32,0],[94.01,387.87,2.32,0],[210.69,361.85,2.32,0],[236.73,372.34,2.32,0],[121.92,290.18,2.32,0],[111.4,295.13,2.32,0],[52.44,536.6,2.32,0],[53.22,382.82,2.32,0],[385.88,267.89,2.32,0],[382.44,564.05,2.32,0],[393.5,442.07,4.24,1],[412.55,576.06,4.24,1],[406.81,497.13,4.24,1],[58.95,275.24,7.1,0],[99.57,282.99,3.95,0],[382.03,361.68,2.32,0],[374.17,403.36,2.32,0],[545.66,348.67,2.32,0],[548.77,300.83,2.32,0],[380.56,329,2.32,0],[118.92,400.24,2.32,0],[127.5,396.27,2.32,0],[126.81,354.74,4.24,1],[106.94,341.82,2.32,0],[80.63,360.94,4.24,1],[111.67,316.85,4.24,1],[133.62,509.5,4.24,1],[103.26,509.74,4.24,1],[79.49,513.01,2.32,0],[232.57,365.47,2.32,0],[199.74,370.33,2.32,0],[223.15,386.67,4.24,1],[187.88,376.07,2.32,0],[201.8,386.17,2.32,0],[96.34,397.09,2.32,0],[156,404.13,2.32,0],[181.73,386.46,2.32,0],[141.65,366.35,2.32,0],[111.71,394.5,2.32,0],[138.96,350.26,2.32,0],[194.76,340.59,2.32,0],[119.61,384.12,2.32,0],[385.08,258.32,1,0],[78.31,563.81,3.5,0],[80.72,425.24,4.24,1]],ch=[[216.62,395.83,2.32,0],[231.39,259.8,4.24,1],[402.59,475.66,4.24,1],[270.87,538.05,4.24,1],[368.27,479.03,4.24,1],[223.84,482.29,4.24,1],[298.47,374.3,4.24,1],[201.91,266.74,2.32,0],[347.52,385.09,4.24,1],[512.92,359.79,4.24,1],[476.69,369.31,4.24,1],[503.5,368.7,4.24,1],[458.46,394.63,4.24,1],[452.62,323.53,4.24,1],[373.43,412.49,4.24,1],[416.04,372.53,4.24,1],[410.49,532.32,4.24,1],[449.01,491.32,4.24,1],[514.39,298.28,2.32,0],[293.93,533.03,4.24,1],[463.24,437.39,4.24,1],[489.33,315.57,2.32,0],[495.03,411.53,2.32,0],[482.86,417.66,4.24,1],[472.97,459.06,2.32,0],[457.03,469.36,2.32,0],[501,465.79,2.32,0],[456.04,407.5,4.24,1],[518.34,409.4,2.32,0],[353.36,542.35,4.24,1],[471.82,571.6,2.32,0],[330.96,507.12,4.24,1],[197.59,445.76,4.24,1],[211.46,444.4,4.24,1],[223.38,444.29,4.24,1],[232.11,460.81,4.24,1],[296.38,417.53,4.24,1],[256.21,411.39,4.24,1],[259.9,361.28,4.24,1],[258.34,392.35,4.24,1],[258.37,404.14,4.24,1],[309.43,389.61,4.24,1],[309.83,401.77,4.24,1],[306.87,413.94,4.24,1],[413.62,454.01,4.24,1],[417.83,416.89,4.24,1],[365.51,410.86,4.24,1],[364.09,441.93,4.24,1],[392.4,379.13,2.32,0],[416.48,365.79,4.24,1],[416.81,533.05,4.24,1],[403.91,508.74,2.32,0],[372.49,278.59,4.24,1],[113.71,387.86,4.24,1],[56.24,412.71,4.24,1],[83.7,500.35,4.24,1],[281.74,333.98,4.24,1],[355.82,574.83,4.24,1],[162.78,565.96,4.24,1],[110.63,582.94,4.24,1],[402.43,567.53,4.24,1],[523.76,542.33,4.24,1],[545.38,506.8,4.24,1],[528.93,268.67,6.24,0],[547.66,329.76,4.24,1],[133.66,276.55,4.24,1],[258.74,319.11,2.32,0],[81.54,272.99,4.24,1],[420.98,340.27,4.24,1],[61.13,348,4.24,1],[545.79,385.46,4.24,1],[509.1,271.03,4.73,1],[459.18,294.72,4.73,1],[488.65,580.4,4.24,1],[520.02,470.37,4.24,1],[351.58,283.04,4.24,1],[109.25,366.95,4.24,1],[73.07,334.71,2.32,0],[70.53,299.86,2.32,0],[174.35,264.99,2.32,0],[186.16,267.93,2.32,0],[482.12,437.94,2.32,0],[485.84,474.14,2.32,0],[501.05,474.91,4.24,1],[454.22,479.39,2.32,0],[525.13,448.49,4.24,1],[444.96,427.7,2.32,0],[454.42,427.9,2.32,0],[515.35,511.88,4.24,1],[383.08,554.87,2.32,0],[317.38,481.9,2.32,0],[447.17,363.17,2.32,0],[510.9,315.04,2.32,0]],hh={FL0527:"SAWFD1G84",FL0507:"SAWFD1G84",FL0517:"SAFFB2G59",FL0405:"SAFFB2G35",FL0406:"SAFFB2G35",FL0401:"TPX255925",FL0302:"DPX252690",FL0601:"D5FC773M0",S0103:"QM13124C",U0506:"QDM2310|LGA28D",U0600:"QM77042",Q6200:"PMZ600UNE",Q5401:"PMZ600UNE",FL6001:"EXCX4CE",FL7600:"DP2520",U3100:"SM8250|MPSP1099",U5600:"KLUDG4UHDB|B2D1",U2400:"QCA6391|NSP265",U1301:"SDR865|PSP486",U1601:"SDX55M|PSP547",U1801:"PMX55|FOWPSP145",U1802:"PMK8002",U4200:"PM8250|FOWPSP161",U4700:"PM8150A|FOWPSP177",U5200:"PM8150B|FOWPSP126",U4800:"PM3003A",U7006:"PM8008",U5800:"WCD9380|FOWPSP60",U2200:"SN100TUK1|B201AW",U0700:"QM77048E",U0800:"VC7643|63HM",U0901:"QET5100",U0900:"QET5100",U1101:"QLN5030",U1901:"QM78200A",U2000:"QDM5577",U2001:"QDM5577",U2002:"QDM5577",U2500:"QM42391",U2501:"QM45391",U5303:"AW8697FCR",U5503:"BQ25968",U6001:"CS35L41B",U6005:"CS35L41B",U6106:"LSM6DSO",U6401:"SM3010B",U6002:"S15OB381",U6202:"AK09918C",U0102:"NCP163",U2102:"LDJ18829M",U2300:"MXDLN14TC",U2301:"MXDLN14TC",S6000:"FSA4480",S0101:"QM13346",S0300:"MXD8546C",S0301:"MXD8539S",S0515:"MXD8539S",S0402:"QM11122A",S0401:"MXD8625EH",S0501:"MXD8625EH",S0502:"MXD8625EH",S0503:"MXD8625EH",S1100:"MXD8625EH",S0403:"QM12114",S1900:"QM12114",S1901:"QM12114",S0810:"MXD8645M",S2100:"QM11033A",S2505:"MXD8723E",Q5501:"WNM3060A",FL0525:"DP2520",FL2104:"DP2520",FL0502:"SAFFB2G59",FL0523:"SAFFB1G90",FL0511:"SAFFB1G90",FL0512:"SAFFB2G59",FL0528:"SAFFB2G59",FL0701:"D6DA1G960",FL0702:"SAYRV2G53",FL0803:"QM23341",FL2511:"LFD181G58",FL2513:"QM22545",FL2510:"QM22545",FL2512:"LFD152G45",FL2514:"LFD152G45",FL2506:"LFB185G55",FL2509:"LFB185G55",FL2300:"SAFFB1G18",FL2333:"SAFFB1G18",FL2301:"SAFFB1G56",FL2334:"SAFFB1G56",FL2105:"168L2200",FL0304:"168L2200",FL0306:"168L2200",Y1800:"38.4M"},uh=[[55.4,280.5],[245.8,289.9],[70.2,383.7],[183.8,410.6],[543.9,295.3],[546.1,419],[266.1,583.8]],rd=[["351K11AM0A",109.8,472.3,7,0],["7MV-2",159.2,435.6,7,-90],["A7",173.7,419.7,8,-90],["94V-0",198.4,399.1,7,-90],["11-01",535,416,7,-90],["UMT",59,373.8,7,-90],["GL 8+256",551.8,541,6,90]],od=[[66.3,472.6,3.6],[532.9,576.1,4.8]],ad="C2547 C2548 C2533 C2534 C6249 C7390 C2532 C6110 C6112 C6111 A0181 C6065 C6066 C2523 C2524 C2582 C2564 C2536 C2565 C2574 C2596 C2519 R2612 R2416 R2415 C3101 C5610 R2613 R2417 L1100 C1104 C1106 C1103 C1109 L1112 C1175 C0543 L1176 L1101 C1102 C1105 C1107 C1157 C0554 L0508 C0542 C0594 L0564 L0543 C1142 C1135 C0418 C1162 C1119 C1121 C0551 L0534 L0589 C0502 R0123 C1110 C1153 C1159 C1145 C1130 C1155 L0567 C1235 C1229 L1301 C1151 L0503 L0598 C1156 L0523 C1219 C1216 C0636 L0613 C0616 C0617 L0610 C0627 L0633 C0626 A0142 C0137 C0827 C0819 C0826 L0803 L0804 C2121 C0829 L0415 L0532 L0533 C2399 C2397 C0632 C0618 L0611 L0601 L0636 C0103 A0160 C0126 C0127 A0162 C0805 C0806 C0807 C0828 L0813 L0815 C0831 C0818 C2123 L0801 L2123 L2136 C2124 C0411 L0550 L0452 L2306 L0604 C0156 C0142 C0811 C0835 L0816 L1005 L1000 C1004 C1005 C1020 C1000 C1009 C1001 L1001 C0836 C1002 C1003 C1011 C1212 C1209 C1203 C0610 C0651 L0608 C0650 L0603 L0606 C0628 C0801 L0800 C1008 C1007 A0197 C1205 C1305 C0609 C0716 A0134 C0800 C0802 C0803 C0195 C0196 C0815 A0159 A0110 A0104 C0197 C0198 L1102 C2510 A0116 C2571 C2527 C6762 C2538 A0100 C0146 L0157 C2304 C2303 C2586 C6208 C6207 C0144 C0145 C6773 C6742 C6005 R6086 C0194 L0117 C6605 C6074 C6075 C6072 C4209 C3872 C6073 R2209 R4502 R2211 L0319 C0328 L1902 L2023 L2020 L0320 L0700 C0711 C0712 L0702 L0123 L1930 L0122 R1939 R1913 L2006 L1915 L2015 L2027 L2026 L0309 L0310 L2122 L2102 L2134 L2139 C0460 C0459 L0705 C0723 L0113 C2137 L2137 L1931 C2116 C2114 C2113 L2109 C2117 C2130 R2101 L2131 L2130 L2002 L2008 L2004 L2013 L0595 R1906 R1905 L2121 C1907 C1901 C2145 C0708 C0704 R0104 R0100 C2111 C2109 R2103 C2108 L2003 L0311 C0305 C1927 C1917 C0404 C0403 L0155 C0332 C0709 C0736 C0312 L0703 C0187 C0104 L0124 C0123 C0186 C2115 C2107 R2100 L2108 C0715 L2107 C0331 C0333 C0125 C0109 A7606 A7611 A7615 A7616 C7610 C7611 C7612 C7613 L7610 L7611 L7613 R7610 L7601",uc=[["A7601",481.52,338.74,4.63,2.32,0],["C7601",473.49,401.53,2.32,4.63,0],["C7602",478.69,399.73,4.63,2.32,0],["C7603",487.04,340.54,2.32,4.63,0],["L7600",488.7,335.1,4.63,2.32,0],["L7601",488.8,346.08,4.63,2.32,0],["L7603",478.72,396.06,4.63,2.32,0],["R7600",473.49,394.29,2.32,4.63,0],["J7602",472.08,343.32,9.27,16.99,0],["J7603",483.12,383.49,9.27,16.99,0],["J7601",472.59,420.59,23.05,23.17,0]],fc=[["CR0100",144,473.21,2.51,4.83,0,1],["CR0801",72.91,363.35,5.25,8.34,0,-1],["CR1901",513.44,314.96,8.11,5.02,0,1],["CR2102",444.62,363.25,8.11,5.02,0,1],["CR6013",490.83,297.46,5.25,8.34,0,1],["CR6014",483.9,297.49,5.25,8.34,0,1],["CR6202",180.91,513.05,2.51,4.83,0,1],["CR6203",180.95,532.69,2.51,4.83,0,1],["CR6403",197.62,558.04,2.51,4.83,0,1],["CR6404",143.74,577.73,4.83,2.51,0,1],["CR6405",146.64,586.62,2.51,4.83,0,1],["CR6406",172.52,585.84,2.51,4.83,0,1],["FL0508",141.73,363.28,7.72,9.27,0,-1],["FL0509",184.81,386.53,8.88,7.34,0,-1],["FL0510",154.58,407.79,10.03,10.07,0,-1],["FL0600",75.46,511.36,13.13,6.95,0,-1],["FL0602",130.38,504.99,11.59,14.68,0,-1],["FL0800",118.57,322.19,20.08,16.22,0,-1],["FL0801",83.56,365.73,11.2,14.29,0,-1],["J0148",155.66,471.15,15.45,7.72,0,1],["J0149",48.36,471.92,16.99,9.27,0,1],["K7301",64.42,537.96,30.57,107.36,0,1],["K7302",352.66,340.24,50.95,20.86,0,1],["S0105",106.75,297.95,12.97,9.89,0,-1],["S0108",118.87,291.72,9.27,6.18,0,-1],["SH6201",72.55,291.15,18.2,10.5,0,-1],["SH6202",540.67,408.51,6.1,6.1,0,-1],["SH7300",323.55,366.95,136.3,94.1,0,-1],["SH7301",187.85,267.55,65.9,28.5,0,1],["SH7302",309.05,492.25,315.1,186.5,0,-1],["SH7303",470.7,510.15,77.6,115.9,0,1],["SH7304",536.7,329.9,42,72.2,0,-1],["SH7305",523.4,501,45.6,42.2,0,-1],["SH7306",146.05,399.25,215.5,181.7,0,-1],["SH7307",481.1,377,88.4,140.4,0,1],["SH7308",301.7,451.65,272.6,198.9,0,1],["SH7309",106.55,538.55,86.7,93.9,0,-1],["U0101",516.74,292.98,7.34,13.28,0,1],["U1000",78.88,395.23,19.69,19.7,0,-1],["U1100",212.55,349.57,19.7,19.7,0,-1],["U2101",503.96,342.99,23.94,39.39,0,1],["U6203",540.67,408.51,6.1,6.1,0,-1]],fh=[["A7611",269.97,276.61,2.32,4.63,0,-1],["A7615",358.08,277.57,2.32,4.63,0,1],["A7616",358.06,270.85,2.32,4.63,0,1],["C7610",333.97,278.41,2.32,4.63,0,1],["C7611",207.18,268.58,4.63,2.32,0,-1],["C7612",208.99,273.78,2.32,4.63,0,-1],["C7613",268.17,282.13,4.63,2.32,0,-1],["L7610",273.61,283.79,2.32,4.63,0,-1],["L7611",262.63,283.89,2.32,4.63,0,-1],["L7613",212.65,273.82,2.32,4.63,0,-1],["R7610",214.43,268.58,4.63,2.32,0,-1],["FL7610",346.1,277.05,16.61,20.47,0,1],["J7610",376.23,278.6,15.45,15.45,0,1],["J7611",188.12,267.69,23.17,23.05,0,-1],["J7612",265.39,267.17,16.99,9.27,0,-1],["J7613",225.23,278.21,16.99,9.27,0,-1],["J7614",326.02,279.37,9.27,16.99,0,1]],ld=[[426.43,291.34],[426.41,291.72],[426.38,291.95],[426.34,292.18],[426.28,292.41],[426.21,292.64],[426.12,292.86],[426.02,293.07],[425.91,293.28],[425.78,293.48],[425.64,293.68],[425.49,293.86],[425.34,294.04],[425.17,294.2],[424.99,294.35],[424.8,294.5],[424.6,294.63],[424.39,294.75],[424.18,294.85],[423.96,294.94],[423.74,295.02],[423.51,295.09],[423.28,295.14],[423.05,295.17],[422.81,295.2],[422.57,295.2],[392.47,295.2],[392.2,295.2],[391.94,295.17],[391.68,295.12],[391.43,295.06],[391.18,294.98],[390.94,294.89],[384.39,292.05],[384.13,291.95],[383.88,291.87],[383.63,291.81],[383.37,291.77],[383.11,291.74],[382.85,291.73],[368.12,291.73],[368.12,290.57],[368.1,290.23],[368.07,290.02],[368.03,289.81],[367.98,289.6],[367.91,289.4],[367.83,289.2],[367.74,289.01],[367.64,288.82],[367.53,288.64],[367.41,288.47],[367.27,288.3],[367.13,288.14],[366.97,288],[366.81,287.86],[366.64,287.73],[366.46,287.61],[366.28,287.51],[366.09,287.41],[365.89,287.33],[365.69,287.26],[365.48,287.2],[365.28,287.15],[365.07,287.12],[364.85,287.1],[364.64,287.09],[361.55,287.09],[361.21,287.11],[361,287.14],[360.79,287.18],[360.58,287.23],[360.38,287.3],[360.18,287.38],[359.99,287.47],[359.8,287.57],[359.62,287.68],[359.45,287.8],[359.28,287.94],[359.12,288.08],[358.98,288.24],[358.84,288.4],[358.71,288.57],[358.59,288.75],[358.49,288.93],[358.39,289.12],[358.31,289.32],[358.24,289.52],[358.18,289.73],[358.13,289.93],[358.1,290.14],[358.08,290.36],[358.08,290.57],[358.08,291.73],[309.27,291.73],[308.99,291.74],[308.73,291.77],[308.47,291.81],[308.22,291.88],[307.97,291.95],[307.73,292.05],[307.5,292.16],[306.59,292.58],[305.82,292.88],[305.03,293.14],[304.23,293.34],[303.41,293.49],[302.59,293.6],[301.76,293.65],[300.93,293.65],[300.11,293.61],[299.28,293.51],[298.47,293.36],[297.66,293.16],[296.87,292.91],[296.1,292.61],[295.33,292.27],[295.08,292.16],[294.83,292.06],[294.57,291.99],[294.3,291.93],[294.03,291.89],[293.76,291.87],[293.36,291.85],[292.99,291.8],[292.62,291.73],[292.25,291.63],[291.89,291.52],[291.54,291.38],[291.19,291.22],[290.86,291.04],[290.54,290.84],[290.23,290.61],[289.93,290.38],[289.65,290.12],[289.39,289.85],[289.15,289.56],[288.92,289.26],[288.71,288.94],[288.52,288.61],[288.35,288.27],[288.21,287.92],[288.08,287.57],[287.98,287.2],[287.9,286.83],[287.84,286.45],[287.8,286.08],[287.79,285.7],[287.79,280.14],[287.83,279.13],[287.92,278.3],[288.05,277.49],[288.24,276.68],[288.48,275.89],[288.76,275.11],[289.1,274.35],[289.48,273.61],[289.9,272.89],[290.36,272.21],[290.87,271.55],[291.42,270.93],[292,270.34],[292.62,269.79],[293.27,269.27],[293.65,269],[294.02,268.73],[294.4,268.47],[294.78,268.2],[295.16,267.94],[295.54,267.69],[295.93,267.44],[296.31,267.19],[296.7,266.95],[297.1,266.71],[297.49,266.47],[297.89,266.24],[298.29,266.01],[298.7,265.79],[299.1,265.58],[299.51,265.36],[299.93,265.16],[300.34,264.96],[300.76,264.76],[301.18,264.57],[301.6,264.39],[302.03,264.21],[302.46,264.04],[302.89,263.88],[303.32,263.72],[303.75,263.56],[304.19,263.42],[304.63,263.28],[305.07,263.14],[305.51,263.01],[305.95,262.89],[306.4,262.77],[306.85,262.66],[307.3,262.56],[307.75,262.46],[308.2,262.37],[308.65,262.28],[309.1,262.2],[309.56,262.12],[310.01,262.05],[310.47,261.98],[310.93,261.92],[311.38,261.86],[311.84,261.82],[312.3,261.77],[312.76,261.73],[313.22,261.7],[313.68,261.67],[314.14,261.65],[314.6,261.63],[315.06,261.62],[315.52,261.61],[315.98,261.61],[354.23,261.61],[354.38,261.61],[354.5,261.63],[354.62,261.65],[354.73,261.67],[354.85,261.71],[354.96,261.75],[355.07,261.8],[355.17,261.85],[355.27,261.91],[355.37,261.98],[355.46,262.05],[355.55,262.13],[355.64,262.22],[355.71,262.31],[355.79,262.4],[355.85,262.5],[355.91,262.6],[355.97,262.7],[356.02,262.81],[356.06,262.92],[356.09,263.04],[356.12,263.15],[356.14,263.27],[356.15,263.39],[356.18,263.65],[356.22,263.83],[356.27,264.02],[356.33,264.2],[356.4,264.37],[356.48,264.54],[356.57,264.71],[356.67,264.87],[356.78,265.03],[356.9,265.17],[357.03,265.31],[357.16,265.44],[357.31,265.57],[357.46,265.68],[357.62,265.78],[357.78,265.88],[357.95,265.96],[358.13,266.04],[358.3,266.1],[358.49,266.15],[358.67,266.19],[358.86,266.22],[359.05,266.24],[359.23,266.24],[374.68,266.24],[374.94,266.23],[375.12,266.21],[375.31,266.18],[375.5,266.13],[375.68,266.08],[375.85,266.01],[376.03,265.93],[376.2,265.84],[376.36,265.75],[376.51,265.64],[376.66,265.52],[376.8,265.4],[376.94,265.26],[377.06,265.12],[377.18,264.97],[377.29,264.81],[377.38,264.65],[377.47,264.48],[377.55,264.31],[377.61,264.13],[377.67,263.95],[377.71,263.76],[377.74,263.58],[377.76,263.39],[377.78,263.23],[377.8,263.11],[377.83,263],[377.87,262.89],[377.91,262.78],[377.96,262.67],[378.02,262.57],[378.08,262.47],[378.15,262.37],[378.22,262.28],[378.3,262.19],[378.39,262.11],[378.48,262.03],[378.57,261.96],[378.67,261.89],[378.78,261.84],[378.88,261.78],[378.99,261.74],[379.1,261.7],[379.22,261.67],[379.33,261.64],[379.45,261.62],[379.57,261.61],[379.69,261.61],[396.19,261.61],[397.06,260.53],[397.64,259.93],[398.24,259.37],[398.89,258.84],[399.56,258.36],[400.26,257.92],[400.99,257.52],[401.74,257.16],[402.51,256.86],[403.3,256.6],[404.1,256.39],[404.91,256.23],[405.73,256.12],[406.56,256.06],[407.39,256.05],[408.22,256.09],[409.04,256.18],[409.86,256.33],[410.67,256.52],[411.46,256.76],[412.23,257.05],[412.99,257.39],[413.73,257.77],[414.44,258.2],[415.12,258.67],[415.77,259.18],[416.39,259.73],[416.98,260.32],[417.53,260.94],[418.05,261.61],[422.57,261.61],[422.94,261.63],[423.18,261.66],[423.41,261.7],[423.64,261.76],[423.86,261.83],[424.08,261.92],[424.3,262.02],[424.51,262.13],[424.71,262.26],[424.9,262.39],[425.09,262.54],[425.26,262.7],[425.42,262.87],[425.58,263.05],[425.72,263.24],[425.85,263.44],[425.97,263.64],[426.08,263.86],[426.17,264.07],[426.25,264.3],[426.31,264.53],[426.36,264.76],[426.4,264.99],[426.42,265.23],[426.43,265.47]];var Xs={views:{main:[[.56,-.5,43,.04,-.42,-.13],[-.45,0,38,.03,.5,-.03],[.38,-4.9,21,.12,3.661592653589793,-.1],[-.42,.7,42,.02,6.623185307179586,0],[.37,0,61,.12,9.92477796076938,.05]],tools:[[.42,0,66,.14,3.641592653589793,.06]]},layers:{front:[3.6,.5,6],frame:[1.9,.3,3.4],inside:[0,0,-.2],cover:[-5.5,-.3,-2.6],back:[-10.6,-.7,-4.6]},parts:{},labels:{}};var dh=new Map,cd={move:[0,0,0],turn:[0,0,0],size:1};function jm(i){let{object:t,at:e,turn:n,size:s}=dh.get(i),r={...cd,...Xs.parts[i]};t.position.set(...e.map((o,a)=>o+r.move[a])),t.rotation.set(...n.map((o,a)=>o+r.turn[a]*Math.PI/180)),t.scale.set(...s.map(o=>o*r.size))}function wi(i,t){return dh.set(i,{object:t,at:t.position.toArray(),turn:t.rotation.toArray().slice(0,3),size:t.scale.toArray()}),t.userData.tune=i,jm(i),t}function hd(i){let{at:t}=dh.get(i.userData.tune),e=Xs.parts[i.userData.tune]?.move??cd.move;return{x:t[0]+e[0],y:t[1]+e[1],z:t[2]+e[2]}}var un=(i,t)=>[(i-481)/108.9,8.185-(t-186)/108.9],En=(i,t)=>[(i-491)/109.7,-8.185+(778-t)/109.7],dc=En(829,622),Xn=(i,t)=>[(i-506.2)/110,8.092-(t-92)/110],zn=(i,t)=>[(i-452)/92.3,-8.185+(560-t)/92.3];function mh(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n);let s=(o,a)=>{i.fillStyle=a,i.beginPath(),i.arc(0,0,o,0,Math.PI*2),i.fill()},r=i.createRadialGradient(-.12,-.1,.02,0,0,1);for(let[o,a]of[[0,"#020609"],[.36,"#071922"],[.62,"#10343e"],[.84,"#091016"],[1,"#010305"]])r.addColorStop(o,a);s(1,r);for(let[o,a,l,c]of[[-.41,-.39,.58,"#29a0b2"],[.42,.46,.54,"#1e7889"],[.25,-.38,.37,"#112c52"]]){let h=i.createRadialGradient(o,a,0,o,a,l);h.addColorStop(0,c),h.addColorStop(1,c+"00"),s(1,h)}s(.34,"#03090d");for(let[o,a,l,c]of[[.68,3.38,1.2,"#71ccdb"],[.48,.15,1.3,"#388393"],[.78,.6,.7,"#66b7c5"],[.35,2.9,1,"#155c68"]])i.beginPath(),i.arc(0,0,o,a,a+l),i.strokeStyle=c,i.lineWidth=.048,i.stroke();i.restore()}var Ji={main:Xn(272,262),wide:Xn(237,391),macro:Xn(273,518),mic:Xn(308,391),flash:Xn(416,242)},pc=!1,w8=()=>{pc=!0},gh=(i,t)=>{for(let e=i;e&&e!==t;e=e.parent)if(e.userData.part)return e.userData.part};function fd(i,t,e){if(pc){let n=new Set;i.traverse(s=>{s.isMesh&&n.add(gh(s,i))});for(let s of n)ph(i,t,e,s)}else ph(i,t,e)}async function Yi(i,t,e,n){let s=new Set;pc?t.traverse(r=>{r.isMesh&&s.add(gh(r,t))}):s.add(void 0);for(let r of s)for(let o of e)ph(t,[o],n,r),await i()}function ph(i,t,e,n){let s=new Map(t.map(o=>[o,[]])),r=o=>{for(let a of o.children)a===e||a.userData.whole||(a.isGroup&&r(a),a.isMesh&&!a.isInstancedMesh&&(!pc||gh(a,i)===n)&&s.get(a.material)?.push(a))};r(i);for(let[o,a]of s){if(a.length<2)continue;let l=a.map(d=>{let f=d.geometry.index?d.geometry.toNonIndexed():d.geometry.clone();for(let m=d;m!==i;m=m.parent)m.updateMatrix(),f.applyMatrix4(m.matrix);return f}),c=ah(l);if(!c)continue;for(let d of a)d.removeFromParent();let h=new Sn(c,o);n&&(h.userData.part=n),i.add(h)}}var ud=(i,t,e=new yi)=>(i.map(n=>t(...n)).forEach(([n,s],r)=>r?e.lineTo(n,s):e.moveTo(n,s)),e.closePath(),e),we=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]],Lt=(i,t,e,n=.02,s=[])=>{let r=ud(i,t);for(let a of s)r.holes.push(ud(a,t,new Vi));return new Ms(r,{depth:Math.max(e-n*2,.002),bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelOffset:-n,bevelSegments:2}).translate(0,0,n)},dn=(i,t,[e,n,s,r],o)=>{let[a,l]=t(e,n),[c,h]=t(s,r),d=i.attributes.position,f=i.attributes.uv,m=o&&t(...o),p=i.attributes.normal;for(let y=0;y<d.count;y++){let x=m&&p.getZ(y)<-.5;f.setXY(y,((x?m[0]:d.getX(y))-a)/(c-a),((x?m[1]:d.getY(y))-h)/(l-h))}return i};async function dd(i,t,e,{pause:n,canvasTexture:s,physical:r,standard:o,add:a,slab:l,grain:c,brushed:h,art:d}){let f=u=>{for(let M of[i,t,e])for(let D of M.children)D.userData.part??=u},m=41,p=()=>((m=m*16807%2147483647)-1)/2147483646,y=(u,M,D)=>s((u[2]-u[0])*M,(u[3]-u[1])*M,q=>{q.scale(M,M),q.translate(-u[0],-u[1]),D(q)}),x=u=>o({roughness:.6,metalness:.12,bumpMap:c,bumpScale:.5,...u}),g=o({color:11842216,roughness:.5,metalness:1,envMapIntensity:1,roughnessMap:h,studio:.55}),v=o({color:9606298,roughness:.42,metalness:1,envMapIntensity:1,roughnessMap:h,studio:.6}),R=o({color:14263361,roughness:.3,metalness:1,envMapIntensity:1.2}),T=o({color:12614226,roughness:.42,metalness:1,studio:.6}),C=x({color:1382171}),A=(u,M,D,q,X=17,lt="#cfd3d8")=>{u.fillStyle=lt;let _t=q/X;for(let ct=0;ct<X;ct++)for(let vt=0;vt<X;vt++){let Nt=(Pt,Gt)=>Pt>=0&&Pt<5&&Gt>=0&&Gt<5&&(Pt%4===0||Gt%4===0||Pt===2&&Gt===2);(Nt(ct,vt)||Nt(X-1-ct,vt)||Nt(ct,X-1-vt)||p()>.52&&!(ct<6&&vt<6||ct>X-7&&vt<6||ct<6&&vt>X-7))&&u.fillRect(M+ct*_t,D+vt*_t,_t*.96,_t*.96)}},_=(u,M,D,q,X,lt,_t=500,ct=0)=>{u.save(),u.translate(D,q),u.rotate(ct),u.fillStyle=lt,u.font=`${_t} ${X}px "Segoe UI", Roboto, system-ui, sans-serif`,u.fillText(M,0,0),u.restore()};await n();let E=o({roughness:.39,metalness:.95,studio:.65}),B=5418371,I=13289141,L=14197582;await n();let Z=(u,M)=>{let D=[new Et(0,0),new Et(u*.62,0),new Et(u*.8,.02)],q=Math.round(M/.026);for(let X=1;X<q;X++)D.push(new Et(X%2?u:u*.8,.02+(M-.02)*X/q));return D.push(new Et(u*.8,M)),new Ss(D,14)},F=(u,M,D,q,X=.115,lt=.3)=>{let _t=new fn,ct=new xi(new $e(X,X,.07,20),E,M.length),vt=new xi(new Ne(X*1.15,.024,.01),C,M.length*2),Nt=new xi(Z(X*.45,lt),E,M.length);M.forEach(([Pt,Gt,Ht=L],qt)=>{let[fe,St]=D(Pt,Gt);_t.position.set(fe,St,q),_t.rotation.set(Math.PI/2,0,0),_t.updateMatrix(),ct.setMatrixAt(qt,_t.matrix),ct.setColorAt(qt,new ge(Ht)),_t.position.z=q-lt,_t.updateMatrix(),Nt.setMatrixAt(qt,_t.matrix),Nt.setColorAt(qt,new ge(Ht));for(let me of[0,1])_t.position.z=q+.035,_t.rotation.set(0,0,qt*.7+me*Math.PI/2),_t.updateMatrix(),vt.setMatrixAt(qt*2+me,_t.matrix)}),u.add(ct,vt,Nt)};await n();let k=1.43/108.9,J=(u,M)=>[(u-297.6375)*k,un(481,233)[1]-(M-251.8)*k],st=(u,M)=>J(595.275-u,M+1.931),K=new Map([...Or,...Wo].filter(([u])=>u.startsWith("J")).map(u=>[u[0],u])),j=u=>{let M=K.get(u);return(Or.includes(M)?J:st)(M[1],M[2])},b=(u,M,D)=>Array.from({length:20},(q,X)=>[u+D*Math.cos(X*Math.PI/10),M+D*Math.sin(X*Math.PI/10)]),V=(u,M,D,q=.1,X=.02)=>a(i,Lt(u,un,M,X),D,0,0,q),[Q,...tt]=[...td,...uh.map(([u,M])=>b(u,M,4))];a(i,Lt(Q,J,.1,.004,tt),o({color:1644827,roughness:.55,metalness:.28})),await n();let it={J6400:25,J6501:20,J6708:15,J6600:12,J6701:12,J6801:12,J6200:5,J6102:5,J5400:4};await n();let z=u=>u==="J6102"?.05:2.704*k;function rt(u,M,D,q){let X=it[u],lt=D>M,_t=u==="J5400",ct=u==="J6102";for(let vt=0;vt<X;vt++)for(let Nt of[-1,1]){let Pt=_t?[-.106,-.028,.028,.106][vt]:(vt-(X-1)/2)*z(u),Gt=Nt*(_t?.075:ct?.062:3.91*k),Ht=_t?vt===0||vt===X-1?.078:.03:ct?.021:.93*k,qt=_t?.046:ct?.042:3.04*k;q(lt?Gt:Pt,lt?Pt:Gt,lt?qt:Ht,lt?Ht:qt,Nt,lt)}}let O=o({color:16777215,roughness:.62}),$=o({color:12170664,roughness:.46,metalness:.42}),ht=new Set(ad.split(" "));await n();let Tt=[Or,Wo,hc,uc],re=Tt.map(u=>u.filter(M=>!ht.has(M[0])&&!M[0].startsWith("TP"))),Ut=(u,M,D)=>re.some((q,X)=>Tt[X].some(lt=>lt[0]===u)&&q.some(([,lt,_t,ct,vt,Nt])=>{let Pt=Math.cos(Nt*Math.PI/180),Gt=Math.sin(Nt*Math.PI/180),Ht=M-lt,qt=D-_t;return Math.abs(Ht*Pt+qt*Gt)<ct/2+.35&&Math.abs(qt*Pt-Ht*Gt)<vt/2+.35})),jt=u=>(hh[u]??"").startsWith("DP2520");function Ae(u,M,D,q,X,lt=[],_t=[]){let ct=[],vt=[],Nt=[],Pt=[],Gt=(Ht,qt,fe,St,me,se,Wt,ue=0)=>ct.push([Ht,qt,X+q*(me+se/2),fe,St,se,Wt,ue]);for(let[Ht,...qt]of lt){let fe=a(u,Lt(Ht,D,.088,0,qt),$);fe.position.z=q>0?X:X-.088}for(let[Ht,qt,fe,St,me,se]of M){let[Wt,ue]=D(qt,fe),ne=St*k,de=me*k,Ve=-q*se*Math.PI/180,Ee=Ht[0];if(Ht.startsWith("TP"))vt.push([Wt,ue,X+q*.004,ne,de,.009,15187569,0]);else if(it[Ht]){let oe=de>ne,Te=Math.max(ne,de),ee=Math.min(ne,de),Zt=(an,Gn,hi,$n,Ii,ds,Li)=>Gt(Wt+(oe?Gn:an),ue+(oe?an:Gn),oe?$n:hi,oe?hi:$n,Ii,ds,Li),Fe=Ht==="J5400"?.317:z(Ht)*it[Ht],gn=(Te-Fe)*.5,kn=Fe*.5+gn*.5;Zt(0,0,Te,ee,0,.019,4802121);for(let an of[-1,1])Zt(0,an*ee*.468,Te*.96,ee*.06,.019,.02,2631210);Zt(0,0,Te*.95,ee*.87,.019,.018,1184021),Zt(0,0,Fe+.026,ee*.235,.037,.034,3749434),Zt(0,0,Fe+.02,ee*.17,.071,.004,5393996);for(let an of[-1,1]){Zt(0,an*ee*.385,Te*.87,ee*.098,.037,.04,2368297),Zt(an*kn,0,gn*.82,ee*.77,.037,.025,2236454),Zt(an*(kn+.009),0,gn*.37,ee*.42,.062,.005,1249813),Zt(an*(Te*.5-.025),0,.034,ee*.31,.079,.004,11773582),Zt(an*(Te*.5-.019),0,.031,ee*.69,.031,.048,9866103);for(let Gn of[-1,1])Zt(an*kn,Gn*ee*.361,gn*.88,ee*.14,.062,.017,12168079),Zt(an*(Fe*.5+.016),Gn*ee*.29,.019,ee*.21,.042,.031,9866366)}rt(Ht,ne,de,(an,Gn,hi,$n,Ii,ds)=>{let Li=ds?Gn:an,ps=ds?$n:hi;Zt(Li,Ii*ee*.36,ps,ee*.15,.019,.033,11040830),Zt(Li,Ii*ee*.413,ps,ee*.055,.019,.01,11573884),Gt(Wt+an,ue+Gn,hi,$n,.037,.027,14130246)})}else if(Ht==="J7601"){let oe=a(u,Lt(b(qt,fe,Math.min(St,me)/2),D,.018,.002,[b(qt,fe,6.6)]),$);oe.position.z=q>0?X:X-.018;for(let Te=0;Te<3;Te++){let ee=Te*2*Math.PI/3+.32;vt.push([Wt+.116*Math.cos(ee),ue+.116*Math.sin(ee),X+q*.019,.028,.028,.004,13478498,0])}}else if(Ht==="J0109"){let oe=a(u,Lt(b(qt,fe,10.2),D,.05,.004,[b(qt,fe,6.4)]),$);oe.position.z=X+(q>0?0:-.05)}else if(Ht==="J6101"||Ht==="J6201"){Gt(Wt,ue,ne,de,0,.05,1513243);for(let oe of[-1,1])for(let Te of[-1,1]){let ee=Wt+oe*ne*.23,Zt=ue+Te*de*.4;Gt(ee,Zt,ne*.25,de*.18,.05,.012,7497042),Gt(ee,Zt,ne*.17,de*.12,.062,.018,15056230)}}else if(Ee==="J"){let oe=Math.cos(Ve),Te=Math.sin(Ve),ee=(Zt,Fe)=>[Wt+Zt*oe-Fe*Te,ue+Zt*Te+Fe*oe];if(/^J(030[01]|7600)$/.test(Ht)){Gt(Wt,ue,ne*.84,de*.84,0,.028,3420472);for(let Zt of[-1,1])for(let Fe of[-1,1])Gt(Wt+Zt*ne*.39,ue+Fe*de*.36,ne*.2,de*.23,0,.033,12367789);for(let[Zt,Fe,gn,kn]of[[.84,.048,.042,14201190],[.66,.063,.017,14735816],[.47,.069,.01,2696226],[.17,.078,.019,15252580]])vt.push([Wt,ue,X+q*Fe,ne*Zt,de*Zt,gn,kn,0])}else if(Math.abs(ne-de)<.04){let Zt=Math.min(ne,de,.2);Gt(Wt,ue,Zt*.99,Zt*.99,0,.014,8615784,Ve),Gt(Wt,ue,Zt*.91,Zt*.94,.014,.025,2631465,Ve);for(let Fe of[-1,1]){Gt(...ee(Fe*Zt*.443,0),Zt*.107,Zt*.34,.014,.03,12165492,Ve);for(let gn of[-1,1])Gt(...ee(Fe*Zt*.39,gn*Zt*.39),Zt*.19,Zt*.18,.014,.023,12760736,Ve)}Pt.push([Wt,ue,X+q*.036,Zt,Zt,.054,13539389,Ve]),vt.push([Wt,ue,X+q*.046,Zt*.575,Zt*.575,.016,1512730,0]),Gt(Wt,ue,Zt*.402,Zt*.118,.054,.008,9528875,Ve),vt.push([Wt,ue,X+q*.065,Zt*.17,Zt*.17,.012,15909992,0])}else{let Zt=de>ne;Gt(Wt,ue,ne*.94,de*.94,0,.018,10326652,Ve),Gt(Wt,ue,ne*.83,de*.82,.018,.005,4800308,Ve),Gt(...ee(Zt?0:-ne*.1,Zt?de*.1:0),Zt?ne*.7:ne*.66,Zt?de*.66:de*.7,.018,.03,14464104,Ve),Gt(...ee(Zt?0:ne*.2,Zt?-de*.2:0),Zt?ne*.42:ne*.4,Zt?de*.4:de*.42,.048,.02,15781253,Ve)}}else if("USQY".includes(Ee)||Ht.startsWith("FL")){let oe=Math.min(.115,.027+Math.min(ne,de)*.21);Gt(Wt,ue,ne,de,0,.016,7694427,Ve),Gt(Wt,ue,ne*.97,de*.97,.016,oe,Ee==="Y"?10066313:jt(Ht)?11841188:2566449,Ve),Nt.push([Ht,Wt,ue,ne*.95,de*.95,X+q*(oe+.0175),Ve,Ee==="Y"||jt(Ht)])}else if(ht.has(Ht)){let oe=de>ne,Te=se*Math.PI/180;for(let ee of[-1,1]){let Zt=oe?0:ne*.3*ee,Fe=oe?de*.3*ee:0,gn=oe?0:St*.3*ee*q,kn=oe?-me*.3*ee:0;Ut(Ht,qt+gn*Math.cos(Te)-kn*Math.sin(Te),fe+gn*Math.sin(Te)+kn*Math.cos(Te))||Gt(Wt+Zt*Math.cos(Ve)-Fe*Math.sin(Ve),ue+Zt*Math.sin(Ve)+Fe*Math.cos(Ve),oe?ne*.86:ne*.34,oe?de*.34:de*.86,0,.006,12168588,Ve)}}else{let oe=de>ne,Te=Math.min(.072,.012+Math.min(ne,de)*.58),ee=Ee==="C"?10585191:Ee==="L"?5394514:2170918;Gt(Wt,ue,ne*.94,de*.94,0,Te,ee,Ve);for(let Zt of[-1,1]){let Fe=oe?0:ne*.37*Zt,gn=oe?de*.37*Zt:0;Gt(Wt+Fe*Math.cos(Ve)-gn*Math.sin(Ve),ue+Fe*Math.sin(Ve)+gn*Math.cos(Ve),oe?ne*.98:ne*.21,oe?de*.21:de*.98,0,Te+.003,12039336,Ve)}}}if(Pt.length){let Ht=[[.41,0],[.418,.16],[.403,.29],[.399,.82],[.381,.96],[.357,1],[.311,1],[.288,.88],[.286,.21],[.304,0],[.41,0]];at(u,new Ss(Ht.map(([qt,fe])=>new Et(qt,fe)),36).rotateX(Math.PI/2),Pt)}at(u,new Ne(1,1,1),ct),at(u,new $e(.5,.5,1,28).rotateX(Math.PI/2),vt),Nt.length&&N(u,Nt,_t.map(([Ht,qt,fe,St])=>[...D(Ht,qt),fe*k,St]),q)}await n();function N(u,M,D,q){let X=M.length===1?512:2048,lt=6,_t=M.reduce((St,me)=>St+me[3]*me[4],0),ct=Math.sqrt(X*X*.66/_t),vt;for(M.sort((St,me)=>me[4]-St[4]);;ct*=.96){let St=lt,me=lt,se=0;vt=[];for(let Wt of M){let ue=Wt[3]*ct,ne=Wt[4]*ct;St+ue+lt>X&&(St=lt,me+=se+lt,se=0),vt.push([St,me,ue,ne]),St+=ue+lt,se=Math.max(se,ne)}if(me+se+lt<=X)break}let Nt=s(X,X,St=>{St.fillStyle="#24262c",St.fillRect(0,0,X,X),St.textAlign="center",St.textBaseline="middle",M.forEach(([me,se,Wt,ue,ne,,,de],Ve)=>{let[Ee,oe,Te,ee]=vt[Ve],Zt=ee>Te*1.12,Fe=Zt?ee:Te,gn=Zt?Te:ee,[kn,an]=(hh[me]??"").split("|");St.save(),St.beginPath(),St.rect(Ee-2,oe-2,Te+4,ee+4),St.clip();let Gn=St.createLinearGradient(Ee,oe,Ee+Te,oe+ee);if(Gn.addColorStop(0,de?"#a9a99c":"#2b2d34"),Gn.addColorStop(1,de?"#8d8d82":"#212329"),St.fillStyle=Gn,St.fillRect(Ee-2,oe-2,Te+4,ee+4),St.translate(Ee+Te/2,oe+ee/2),Zt&&St.rotate(-Math.PI/2),St.fillStyle=de?"#34352f":"#c4c2ba",kn){let hi=(Ii,ds,Li)=>(St.font='600 100px "Segoe UI", Roboto, sans-serif',Math.min(ds,100*Li/St.measureText(Ii).width)),$n=hi(kn,gn*(an?.27:.42),Fe*.59);if(St.font=`600 ${$n}px "Segoe UI", Roboto, sans-serif`,St.fillText(kn,0,an?-$n*.42:0),an){let Ii=hi(an,$n*.66,Fe*.6);St.fillStyle="#8f9094",St.font=`500 ${Ii}px "Segoe UI", Roboto, sans-serif`,St.fillText(an,0,$n*.6)}}St.restore();for(let[hi,$n,Ii,ds]of D)if(Math.abs(hi-se)<ue/2+.02&&Math.abs($n-Wt)<ne/2+.02){let Li=Te/ue,ps=Ee+Te/2+(hi-se)*Li*q,Vr=oe+ee/2-($n-Wt)*Li,Rs=Math.max(1.6,Math.min(Ii*Li*.3,gn*.09));if(St.fillStyle=de?"#34352f":"#b9b7ae",St.beginPath(),ds){let Tc=Math.sign(ps-Ee-Te/2)||1,Ac=Math.sign(Vr-oe-ee/2)||1;St.moveTo(ps+Tc*Rs,Vr+Ac*Rs),St.lineTo(ps-Tc*Rs,Vr+Ac*Rs),St.lineTo(ps+Tc*Rs,Vr-Ac*Rs)}else St.arc(ps,Vr,Rs,0,7);St.fill()}})}),Pt=[],Gt=[],Ht=[];M.forEach(([,St,me,se,Wt,ue,ne],de)=>{let[Ve,Ee,oe,Te]=vt[de],ee=Math.cos(ne),Zt=Math.sin(ne);for(let[gn,kn]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let an=gn*se/2,Gn=kn*Wt/2;Pt.push(St+an*ee-Gn*Zt,me+an*Zt+Gn*ee,ue),Gt.push((Ve+oe*(gn*q+1)/2)/X,1-(Ee+Te*(1-kn)/2)/X)}let Fe=de*4;Ht.push(...q>0?[Fe,Fe+1,Fe+2,Fe,Fe+2,Fe+3]:[Fe,Fe+2,Fe+1,Fe,Fe+3,Fe+2])});let qt=new on;qt.setAttribute("position",new Ue(Pt,3)),qt.setAttribute("uv",new Ue(Gt,2)),qt.setIndex(Ht),qt.computeVertexNormals();let fe=O.clone();fe.map=Nt,a(u,qt,fe)}function at(u,M,D){if(!D.length)return;let q=new xi(M,o({metalness:.43,roughness:.48}),D.length),X=new fn,lt=new ge;D.forEach(([_t,ct,vt,Nt,Pt,Gt,Ht,qt],fe)=>{X.position.set(_t,ct,vt),X.rotation.z=qt,X.scale.set(Nt,Pt,Gt),X.updateMatrix(),q.setMatrixAt(fe,X.matrix),q.setColorAt(fe,lt.setHex(Ht))}),u.add(q)}await n(),Ae(i,Or,J,1,.1,jf,ch),await n(),Ae(i,Wo,st,-1,0,Qf,lh),await n();{let[u,M,D,q]=[36,250,560,594],X=2048/(D-u),lt=s(2048,Math.round((q-M)*X),Pt=>{Pt.scale(X,X),Pt.translate(-u,-M),Pt.strokeStyle="#8f7440",Pt.lineWidth=1.3;for(let[Gt,Ht]of uh)Pt.beginPath(),Pt.arc(Gt,Ht,5,0,7),Pt.stroke();Pt.fillStyle="#d9b264";for(let[Gt,Ht,qt]of od)Pt.beginPath(),Pt.arc(Gt,Ht,qt,0,7),Pt.fill();Pt.textAlign="center",Pt.textBaseline="middle";for(let[Gt,Ht,qt,fe,St]of rd)Pt.save(),Pt.translate(Ht,qt),Pt.rotate(St*Math.PI/180),Pt.font=`500 ${fe*1.3}px "Segoe UI", Roboto, sans-serif`,Pt.fillStyle=Gt.startsWith("GL")?"#c9c7bf":"#b88a56",Pt.fillText(Gt,0,0),Pt.restore()}),[_t,ct]=J(u,q),[vt,Nt]=J(D,M);a(i,new _n(vt-_t,Nt-ct),o({map:lt,transparent:!0,roughness:.5,metalness:.35,polygonOffset:!0,polygonOffsetFactor:-2}),(_t+vt)/2,(ct+Nt)/2,.1012)}await n(),a(i,Lt(nd[0],J,.045,.006,[b(63.05,580,7.4)]),$,0,0,.102),a(i,Lt(id[0],J,.022,.004),$,0,0,.101);let et=J(352.7,340.1);a(i,new $e(.061,.061,.003,28).rotateX(Math.PI/2),C,...et,.124);let yt=[[.096,0],[.096,.079],[.09,.089],[.069,.089],[.059,.079]];for(let u=4;u>=1;u--)yt.push([.059,.016*u],[.054,.016*u-.007]);yt.push([.059,0],[.096,0]),a(i,new Ss(yt.map(([u,M])=>new Et(u,M)),36).rotateX(Math.PI/2),v,...et,.123);for(let[u,...M]of sd)a(i,Lt(u,J,.13,.006,M),$,0,0,.101);f("board"),await n();let gt=y([440,215,534,305],3,u=>{u.fillStyle="#17191d",u.fillRect(440,215,94,90),u.fillStyle="#c59751",u.beginPath(),u.roundRect(451,229,66,64,5),u.fill(),u.fillStyle="#272628";for(let[M,D,q]of[[462,237,4],[470,242,5],[506,236,5],[499,241,4],[460,257,5],[482,254,7],[488,245,6],[481,265,5],[509,273,5],[464,282,6],[501,286,4]])u.beginPath(),u.arc(M,D,q,0,7),u.fill()});a(i,dn(Lt(we(442,220,530,304),un,.3,.02),un,[440,215,534,305]),o({map:gt,roughness:.44,metalness:.55}),0,0,-.02),f("selfie"),await n();let Bt=[534,212,689,342],Dt=y(Bt,3,u=>{u.fillStyle="#111419",u.fillRect(534,212,155,130),u.fillStyle="#181b20",u.fillRect(541,222,140,107),u.fillStyle="#d3cfc0";for(let M=0;M<16;M++)for(let D=0;D<16;D++)(!D||M===15||(M===0||D===15?(M+D)%2===0:p()>.5))&&u.fillRect(582+D*3.15,231+M*3.15,3.2,3.2);_(u,"GA11A811",657,284,13,"#999a99",400,-Math.PI/2),u.fillStyle="#a48346",u.fillRect(681,256,5,38)});a(i,dn(Lt(we(536,214,680,340),un,.29,.025),un,Bt),o({map:Dt,roughness:.56,metalness:.33}),0,0,-.045),V(we(584,209,641,216),.062,C,.123,.008),a(i,Lt([[545,310],[583,310],[586,302],[638,302],[641,310],[675,310],[675,332],[625,332],[622,328],[617,328],[614,332],[562,332],[560,328],[554,328],[551,332],[545,332]],un,.017,.003,[[570,322],[598,311],[626,311],[651,322]].map(([u,M])=>b(u,M,5))),v,0,0,.245),await n();for(let[u,M]of[[556.4,358],[692,344]])a(i,Lt(b(u,M,15),un,.02,.004,[b(u,M,7)]),v,0,0,-.102);a(i,Lt(we(547,318,566,345),un,.02,.004),v,0,0,-.102),a(i,Lt(we(674,336,683,353),un,.02,.004),v,0,0,-.102);let ie=i.children.length;F(i,[[556.4,358,B],[692,344,B]],un,-.045,.1);for(let u of i.children.slice(ie))u.userData.part="earScrews";await n();let xe=(u,M,D,q,X)=>[[D-X,q-X,0],[u+X,q-X,1],[u+X,M+X,2],[D-X,M+X,3]].flatMap(([lt,_t,ct])=>Array.from({length:7},(vt,Nt)=>[lt+X*Math.cos((ct+Nt/6)*Math.PI/2),_t+X*Math.sin((ct+Nt/6)*Math.PI/2)]));a(i,Lt(we(543,226,679,330),un,.02,.004),o({color:2434602,roughness:1}),0,0,-.062),a(i,Lt(xe(552,235,670,322,14),un,.022,.006),g,0,0,-.076),a(i,Lt(xe(556,239,666,318,11),un,.012,.002),o({color:3421498,roughness:.9}),0,0,-.08);for(let u of[562,615])for(let M of[244,282])a(i,Lt(xe(u,M,u+45,M+31,5),un,.01,.002),C,0,0,-.086);await n();for(let u of["J6005","J6006"]){let[M,D]=j(u);a(i,new Ne(.47,.16,.018),T,M-.108,D,-.09),a(i,new Ne(.19,.122,.012),R,M,D,-.075)}f("earpiece"),await n();let G=s(128,128,u=>{u.fillStyle="#c07a2a",u.fillRect(0,0,128,128),u.strokeStyle="#8f5618",u.lineWidth=3;for(let M=-8;M<16;M++)u.beginPath(),u.moveTo(M*12,0),u.lineTo(M*12+128,128),u.moveTo(M*12+128,0),u.lineTo(M*12,128),u.stroke()});G.wrapS=G.wrapT=ys,G.repeat.set(1.6,1.6);let Be=(u,M,D,q,X,lt,_t,ct=220)=>{let vt=l(M,D,.015,.006,0),Nt=vt.attributes.position;for(let Pt=0;Pt<Nt.count;Pt++)vt.attributes.uv.setXY(Pt,Nt.getX(Pt)/M+.5,Nt.getY(Pt)/D+.5);return a(u,vt,new rs({transparent:!0,roughness:.5,map:s(M*ct,D*ct,Pt=>_t(Pt,M*ct,D*ct))}),q,X,lt)};await n();let _e=(u,M,D,q,X)=>{let lt=K.get(M),_t=lt[3]*k,ct=lt[4]*k;a(u,new Ne(_t*.9,ct*.9,.018),C,D,q,X-.009);let vt=ct>_t,Nt=it[M]*z(M)+.022;for(let Pt of[-1,1]){let Gt=Pt*.052;a(u,new Ne(vt?.05:Nt,vt?Nt:.05,.016),C,D+(vt?Gt:0),q+(vt?0:Gt),X-.026)}rt(M,_t,ct,(Pt,Gt,Ht,qt)=>a(u,new Ne(Ht,qt,.012),R,D+Pt,q+Gt,X-.04))},Pe=(u,[M,D],q,X,lt,[_t,ct],vt)=>{let[Nt,Pt]=j(lt),Gt=Lt(we(-_t/2,-ct/2,_t/2,ct/2),(Ee,oe)=>[Ee,oe],.054,.012);a(i,Gt,v,Nt,Pt,.184),_e(i,lt,Nt,Pt,.184),Be(i,_t*.66,ct*.66,Nt,Pt,.241,(Ee,oe,Te)=>{Ee.fillStyle="#363639",Ee.fillRect(0,0,oe,Te);let ee=Math.min(oe,Te)/10;Ee.fillStyle="#c3c1b7";for(let Zt=0;Zt<oe/ee;Zt++)for(let Fe=0;Fe<Te/ee;Fe++)p()>.49&&Ee.fillRect(Zt*ee,Fe*ee,ee,ee)});let Ht=s(256,192,(Ee,oe,Te)=>{Ee.fillStyle="#713a17",Ee.fillRect(0,0,oe,Te);for(let ee=4;ee<oe;ee+=9)Ee.fillStyle="#af6225",Ee.fillRect(ee,0,3,Te),Ee.fillStyle="#df954645",Ee.fillRect(ee+3,0,1,Te);Ee.fillStyle="#371e0dc0",Ee.fillRect(0,56,oe,vt.length*44+8),Ee.textAlign="center",vt.forEach((ee,Zt)=>_(Ee,ee,oe/2,92+Zt*44,39,"#f7e7cd",700))}),qt=(M?_t:ct)*.42,fe=[u[0]+M*(q-.018),u[1]+D*(q-.018)],St=[Nt-M*qt,Pt-D*qt],me=new ss([new H(...fe,.155),new H(fe[0]+M*.045,fe[1]+D*.045,.245),new H(St[0]-M*.045,St[1]-D*.045,.265),new H(...St,.216)]),se=12,Wt=new _n(1,1,1,se),ue=Wt.attributes.position,ne=new H;for(let Ee=0;Ee<=se;Ee++){me.getPoint(Ee/se,ne);let oe=X*.5;ue.setXYZ(Ee*2,ne.x+D*oe,ne.y-M*oe,ne.z),ue.setXYZ(Ee*2+1,ne.x-D*oe,ne.y+M*oe,ne.z)}Wt.computeVertexNormals();let de=Wt.attributes.normal.getZ(se)>0;a(i,Wt,o({map:Ht,roughness:.46,metalness:.24,side:de?Mi:An}));let Ve=lt==="J6600"?{map:s(192,80,(Ee,oe,Te)=>{Ee.fillStyle="#422b1c",Ee.fillRect(0,0,oe,Te),Ee.textAlign="center",_(Ee,"A20S11N",oe/2,Te*.68,32,"#f3e6d2",700)})}:{color:8209440};a(i,Wt.clone(),o({...Ve,roughness:.5,metalness:.24,side:de?An:Mi}))};await n();let wt=o({color:1842465,roughness:.52,metalness:.28}),Xe=o({color:1447964,roughness:.39,metalness:.4,side:In,studio:.28}),ae=r({map:s(192,192,u=>mh(u,96,96,96)),roughness:.48,metalness:.15,clearcoat:.5,clearcoatRoughness:.12,studio:.15}),ce=(u,M,D,q,X,lt,_t)=>{let ct=Ji[u],vt=M/2,Nt=u!=="wide",Pt=new Le;Pt.position.set(...ct,-.065),i.add(wi("camera-"+u,Pt));let Gt=(se,Wt)=>[[-se+Wt,-se],[se-Wt,-se],[se,-se+Wt],[se,se-Wt],[se-Wt,se],[-se+Wt,se],[-se,se-Wt],[-se,-se+Wt]],Ht=(se,Wt)=>[se,Wt],qt=u==="main"?.465:.39;a(Pt,Lt(Gt(vt,.04),Ht,qt-.045,.017),wt);let fe=vt*(Nt?.854:.93);if(a(Pt,Lt(Gt(vt-.008,D),Ht,.065,.012),Nt?v:wt,0,0,qt-.06),Nt){a(Pt,Lt(Gt(vt-.021,D),Ht,.021,.004,[Gt(vt-.045,D-.009)]),g,0,0,qt);for(let se of[-1,1])a(Pt,new Ne(.023,M*.39,.12),g,se*(vt-.004),0,qt-.095)}let St=[[1,0],[1,.034],[.96,.052],[.88,.052],[.86,.048],[.83,.084],[.8,.094],[.73,.094],[.695,.14],[.64,.155],[.57,.155],[.51,.129],[q+.055,.092],[q,.092],[q,.071]],me=new Ss(St.map(([se,Wt])=>new Et(se*fe,Wt)),48);a(Pt,me.rotateX(Math.PI/2),Xe,0,0,qt);for(let se=0;se<8;se++){let Wt=se*Math.PI/4+Math.PI/8,ue=a(Pt,new Ne(.04,fe*.22,.028),wt,Math.cos(Wt)*fe*.97,Math.sin(Wt)*fe*.97,qt+.052);ue.rotation.z=Wt}a(Pt,new _i(fe*q,40),ae,0,0,qt+.075),Pe(ct,[_t,0],vt,M*.6,lt,[.34,_t>0?.9:.86],X)};ce("main",1.17,.26,.348,["A48N03J"],"J6708",1),f("cameraMain"),ce("wide",.84,.055,.24,["OFF2406","YL353 A0"],"J6801",-1),f("cameraWide"),ce("macro",.84,.14,.39,["F5S07D","R1331"],"J6701",-1),f("cameraMacro"),Pe(un(486,262),[0,-1],.4,.54,"J6600",[.72,.28],["R1305"]),await n();{let[u,M]=un(486,262),D=new Le;D.position.set(u,M,-.04),D.rotation.y=Math.PI,i.add(wi("selfie",D)),a(D,new $e(.36,.4,.1,8).rotateX(Math.PI/2).rotateZ(Math.PI/8),C),a(D,new $e(.22,.25,.14,40).rotateX(Math.PI/2),o({color:723983,roughness:.3,metalness:.4}),0,0,.06),a(D,new _i(.09,24),r({color:660770,roughness:.05,clearcoat:1}),0,0,.132)}f("selfie"),await n();let P=s(512,512,u=>{u.fillStyle="#808080",u.fillRect(0,0,512,512);for(let M=0;M<120;M++){let D=p()*512,q=p()*512,X=p()*7,lt=60+p()*190;u.strokeStyle=p()>.5?"#9a9a9a30":"#66666630",u.lineWidth=8+p()*34,u.beginPath(),u.moveTo(D,q),u.quadraticCurveTo(D+Math.cos(X)*lt*.5+12,q+Math.sin(X)*lt*.5,D+Math.cos(X)*lt,q+Math.sin(X)*lt),u.stroke()}}),S=r({color:723982,roughness:.5,metalness:.1,clearcoat:.3,clearcoatRoughness:.4,bumpMap:P,bumpScale:.8,envMapIntensity:.8}),W=[210,390,780,1140];a(t,dn(Lt([[436,729],[757,729],[757,800],[636,948],[628,1126],[228,1126],[219,723],[436,723]],un,.02,.004),un,W),S,0,0,.03),f("graphite"),await n();let xt=6.6,ut=8.5,bt=.1,At=-1.3;a(i,l(xt,ut,.16,.5,.1,4),o({color:1710879,roughness:.42,metalness:.35,bumpMap:c,bumpScale:.3}),bt,At,.24),a(i,l(xt-.12,.22,.06,.237,.04,3),o({color:1052948,roughness:.3,metalness:.4}),bt,At+ut/2+.075,-.012);for(let u of[-1,1])a(i,new $e(.07,.07,ut-.1,14),o({color:1316120,roughness:.3,metalness:.45}),bt+u*(xt/2-.02),At,.13);for(let u of[-1,1])a(i,new $e(.06,.06,xt-.2,14).rotateZ(Math.PI/2),o({color:1316120,roughness:.3,metalness:.45}),bt,At+u*(ut/2-.02),.15);let pt=l(xt-.16,ut-.16,.1,.004,0),mt=pt.attributes.position;for(let u=0;u<mt.count;u++)pt.attributes.uv.setXY(u,mt.getX(u)/(xt-.16)+.5,mt.getY(u)/(ut-.16)+.5);a(i,pt,r({map:d.battery,roughness:.5,metalness:.1,clearcoat:.35,clearcoatRoughness:.32,bumpMap:c,bumpScale:.15,studio:.7}),bt,At,.246);let It=s(600,780,u=>{u.fillStyle="#17191d",u.fillRect(0,0,600,780);let M=u.createLinearGradient(0,0,600,0);M.addColorStop(0,"#555a63"),M.addColorStop(.08,"#999da6"),M.addColorStop(.42,"#646a74"),M.addColorStop(.94,"#989ba2"),M.addColorStop(1,"#5f636b"),u.fillStyle=M,u.fillRect(17,47,570,706),u.fillStyle="#111419",u.fillRect(100,47,230,40);for(let[D,q]of[[52,222],[494,252]])u.fillStyle="#0d0f12",u.beginPath(),u.roundRect(14,D,28,q,6),u.fill();for(let D=0;D<32;D++)for(let q=0;q<39;q++){let X=27+D*17.7,lt=58+q*18;X>97&&X<332&&lt<90||X<46&&(lt<278||lt>488)||(u.beginPath(),u.arc(X,lt,5.6,0,Math.PI*2),u.fill())}u.fillStyle="#ffffff28",u.fillRect(17,47,12,706),u.fillRect(564,47,16,706)}),Jt=a(i,new _n(xt-.18,ut-.19),o({map:It,roughness:.58,metalness:.34,studio:.4}),bt,At,-.263);Jt.rotation.y=Math.PI,await n();let U=new _n(1,1,8,1);for(let u=0;u<18;u++){let M=u%9/8,D=M*Math.PI*.95;U.attributes.position.setXYZ(u,bt+xt/2-.09+.159*Math.sin(D),At+(u<9?4.11:-3.68),.075+.17*Math.cos(D)),U.attributes.uv.setXY(u,.986+M*.014,u<9?.996:.058)}U.computeVertexNormals(),a(i,U,o({map:d.battery,roughness:.46,metalness:.13,side:In})),await n();let dt=[[628,695],[693,695],[693,744],[736,744],[773,773],[773,806],[700,806],[685,789],[642,789],[628,779]],Ct=[620,680,780,940],Rt=y(Ct,3,u=>{u.fillStyle="#151619",u.fillRect(620,680,160,260),u.save(),u.translate(0,130);for(let M=0;M<3;M++)u.strokeStyle="#2c2d32",u.lineWidth=2,u.beginPath(),u.moveTo(655+M*5,700),u.lineTo(655+M*5,750),u.quadraticCurveTo(655+M*5,780-M*5,690,780-M*5),u.lineTo(752,780-M*5),u.stroke();u.strokeStyle="#d9dde2",u.lineWidth=1.2;for(let M of[716,729])u.beginPath(),u.moveTo(628,M),u.lineTo(693,M),u.stroke();u.beginPath(),u.moveTo(756,762),u.lineTo(756,806),u.stroke(),u.fillStyle="#e8e6dc",u.beginPath(),u.arc(641,768,7,0,7),u.fill(),u.scale(-1,1),_(u,"TH  B+  P+",-692,759,7,"#d9dde2"),_(u,"BS  IO  P-",-692,767,7,"#d9dde2"),_(u,"FP2363Y",-750,800,7.5,"#d9dde2"),u.restore();for(let M=0;M<5;M++)u.strokeStyle="#393a3f",u.lineWidth=1.7,u.beginPath(),u.moveTo(650+M*5,709),u.lineTo(650+M*5,750),u.quadraticCurveTo(650+M*5,782-M*5,685,782-M*5),u.lineTo(751,782-M*5),u.stroke();u.fillStyle="#d8d3c6",u.beginPath(),u.arc(641,765,7,0,7),u.fill(),_(u,"TH  B+",637,739,8,"#c5c7c9"),_(u,"BS  ID",637,748,8,"#c5c7c9")}),Ft=dn(Lt(dt,un,.032,.006),un,Ct);{let{normal:u,uv:M}=Ft.attributes;for(let D=0;D<u.count;D++)u.getZ(D)<-.5&&M.setY(D,M.getY(D)-.5)}let Vt=un(660.5,695),le=j("J5400");a(i,Ft,o({map:Rt,roughness:.48}),le[0]-Vt[0],le[1]-Vt[1],.25),await n();{let[u,M]=le,D=(q,X,lt,_t,ct,vt,Nt)=>a(i,new Ne(lt,_t,vt),Nt,u+q,M+X,ct);a(i,Lt(we(-.31,-.15,.31,.15),(q,X)=>[q,X],.04,.01),v,u,M,.251),D(0,0,.6,.29,.24,.026,C),D(0,0,.3,.1,.222,.012,o({color:723982,roughness:.8}));for(let q of[-.075,.075])D(0,q,.38,.04,.203,.05,C);for(let q of[-.2,.2])D(q,0,.045,.19,.203,.05,C);rt("J5400",.507,.264,(q,X,lt,_t)=>{D(q,X,lt,_t,.193,.066,R),D(q,X*1.65,lt*.84,.041,.224,.01,g)});for(let q of[-.059,.059])for(let X of[-.2,.2])D(X,q,.049,.07,.201,.054,R)}f("battery"),await n();let Mt=(u,M)=>En(352+u*.36,588+M*.37),Ce=j("J6501"),Kt=Mt(476,133),zt=(u,M)=>{let D=(M-30)/525.5;return[Ce[0]+(u-125)/54+D*(Kt[0]-Ce[0]+10/54),Ce[1]+(Kt[1]-Ce[1])*D]},Me=[85,16,160,570],nn=y(Me,5,u=>{u.fillStyle="#15171b",u.fillRect(85,16,75,554),u.strokeStyle="#1f2228",u.lineWidth=.7;for(let M=0;M<30;M++)u.beginPath(),u.moveTo(95+M*2,20),u.lineTo(95+M*2,570),u.stroke();_(u,"MAIN",105,94,11,"#e8ebef",500),_(u,"SUB",113,474,11,"#e8ebef",500),_(u,"3610K11M0A",101,200,10,"#dfe3e8",500,Math.PI/2),_(u,"FPV01",101,264,5,"#dfe3e8",500,Math.PI/2),u.strokeStyle="#e8ebef",u.lineWidth=1,u.strokeRect(114,184,6,106),u.beginPath(),u.moveTo(108,184),u.lineTo(117,168),u.lineTo(126,184),u.closePath(),u.fillStyle="#15171b",u.fill(),u.stroke(),u.fillStyle="#30343b",u.fillRect(98,494,48,8),u.fillRect(98,507,48,2)});await n();let yn={left:[[36,97],[384,97],[395,100],[530,100],[545,94]],right:[[36,151],[94,151],[137,156],[408,156],[465,145],[535,145],[545,138]]},Ys=[[3.6,.256],[3.1,.256],[2.9,.28],[-5.42,.28],[-5.76,.42],[-6.58,.42],[-6.7,.3],[-6.76,.256],[-7.2,.256]],Zi=(u,M)=>{let D=1;for(;D<u.length-1&&(u[0][0]<u[1][0]?M>u[D][0]:M<u[D][0]);)D++;let[q,X]=[u[D-1],u[D]];return q[1]+(X[1]-q[1])*Math.max(0,Math.min(1,(M-q[0])/(X[0]-q[0])))},He=[...new Set([...Array.from({length:60},(u,M)=>36+M*509/59),...yn.left.map(u=>u[0]),...yn.right.map(u=>u[0]),...Array.from({length:34},(u,M)=>440+M*3.2)])].sort((u,M)=>u-M);for(let u of[1,-1]){let M=[],D=[],q=[];He.forEach((lt,_t)=>{for(let ct of[yn.left,yn.right]){let vt=Zi(ct,lt),[Nt,Pt]=zt(vt,lt);M.push(Nt,Pt,Zi(Ys,Pt)+(u>0?.012:0)),D.push((vt-Me[0])/(Me[2]-Me[0]),1-(lt-Me[1])/(Me[3]-Me[1]))}if(_t){let ct=_t*2-2;q.push(...u>0?[ct,ct+2,ct+1,ct+1,ct+2,ct+3]:[ct,ct+1,ct+2,ct+1,ct+3,ct+2])}});let X=new on;X.setAttribute("position",new Ue(M,3)),X.setAttribute("uv",new Ue(D,2)),X.setIndex(q),X.computeVertexNormals(),a(i,X,o(u>0?{map:nn,roughness:.4,metalness:.3}:{color:1513757,roughness:.5,metalness:.25}))}for(let[u,M,D,q,X]of[[97,22,153,38,Ce],[90,543,140,568,Kt]])a(i,Lt(we(u,M,D,q),zt,.07,.012),v,0,0,.19),_e(i,"J6501",...X,.19);f("mainCable"),await n();let je=new Le;wi("displayFlex",je);let qe=(u,M,D,q=0,X=.015)=>a(je,Lt(u,En,M,X),D,0,0,q);await n();let Dn=[[0,288],[9,279],[91,279],[110,266],[110,202],[120,192],[164,192],[177,179],[177,55],[188,40],[427,40],[428,55],[436,65],[449,69],[462,64],[469,53],[469,40],[664,40],[682,32],[696,6],[765,6],[779,20],[779,110],[750,143],[750,348],[730,366],[730,386],[619,386],[600,405],[560,405],[545,372],[269,372],[246,407],[131,407],[112,390],[8,390],[0,370]],Ti=[[61,333],[708,182]],hs=(u,M)=>Array.from({length:20},(D,q)=>[u+25*Math.cos(q*Math.PI/10),M+25*Math.sin(q*Math.PI/10)]),Js=[0,0,780,445];await n();let Ai=(u,M)=>[708-(u-143)/1.519,182+(M-298)/1.536],Zs=y([0,0,780,890],1,u=>{u.fillStyle="#19191d",u.fillRect(0,0,780,890),u.save(),u.translate(0,445),u.translate(708+143/1.519,182-298/1.536),u.scale(-1/1.519,1/1.536),u.strokeStyle="#33343a",u.lineWidth=5;for(let M=0;M<6;M++)u.beginPath(),u.moveTo(610+M*22,150),u.lineTo(610+M*22,190+M*8),u.lineTo(470+M*16,300),u.lineTo(455+M*16,345),u.stroke(),u.beginPath(),u.moveTo(700,205+M*11),u.lineTo(790+M*8,300),u.lineTo(1e3,318+M*4),u.stroke();u.strokeStyle="#c8a571",u.lineWidth=22,u.beginPath(),u.arc(143,298,58,0,7),u.stroke(),u.beginPath(),u.arc(1126,530,60,-.2,1.5),u.stroke(),u.beginPath(),u.arc(1126,530,60,1.75,3),u.stroke(),u.fillStyle="#c8a571",u.beginPath(),u.arc(1020,484,24,0,7),u.fill(),u.fillRect(786,138,24,50),u.fillRect(924,138,22,54),u.fillRect(720,277,36,7),_(u,"94V-0",62,102,44,"#d8be91",600),_(u,"06-02",62,162,44,"#d8be91",600),_(u,"156",950,606,52,"#d9d2c0",600);for(let[M,D,q,X,lt]of[[400,232,4,2,22],[832,150,4,2,21],[105,440,3,4,21],[164,460,2,3,21],[606,134,8,1,21],[660,158,2,1,21],[778,198,4,1,21]])for(let _t=0;_t<q;_t++)for(let ct=0;ct<X;ct++)u.fillStyle="#8f7f5e",u.fillRect(M+lt*_t,D+lt*ct,15,17),u.fillStyle="#dedbd0",u.fillRect(M+lt*_t+4,D+lt*ct+4,7,8);u.restore(),u.lineWidth=3,u.strokeStyle="#383438";for(let M=0;M<5;M++)u.beginPath(),u.moveTo(270,55+M*11),u.lineTo(315,55+M*11),u.lineTo(337,77+M*11),u.lineTo(605,77+M*11),u.lineTo(700,22+M*11),u.stroke();for(let[M,D]of Ti)u.strokeStyle="#c8a571",u.lineWidth=11,u.beginPath(),u.arc(M,D,36,.15,5.85),u.stroke();for(let[M,D,q,X]of[[194,163,3,2],[140,341,6,4],[610,194,2,3],[611,264,5,4],[267,194,4,1],[308,78,1,7]])for(let lt=0;lt<q;lt++)for(let _t=0;_t<X;_t++)u.fillStyle="#786858",u.fillRect(M+13*lt,D+14*_t,9,10),u.fillStyle="#dad7c9",u.fillRect(M+13*lt+2,D+14*_t+1,5,5);_(u,"4\u20136",197,314,31,"#d8be91",600),_(u,"WCHMK40-5G",715,226,18,"#d8be91",600,Math.PI/2),_(u,"-CT2106C",689,241,19,"#d8be91",600,Math.PI/2)}),zr=dn(Lt(Dn,Mt,.1,.005,Ti.map(u=>hs(...u))),Mt,Js);{let{normal:u,uv:M}=zr.attributes;for(let D=0;D<u.count;D++)M.setY(D,(M.getY(D)+(u.getZ(D)<-.5?0:1))/2)}a(i,zr,o({map:Zs,roughness:.52,metalness:.3}));let Tn=(u,M,D,q,X,lt,_t)=>a(i,new Ne(D*.36/109.7,q*.37/109.7,lt),_t,...Mt(u,M),X+lt/2);await n(),Tn(476,133,291,71,.1,.046,v),Tn(476,133,268,59,.146,.027,C);for(let u of[341,612]){Tn(u,133,19,63,.145,.055,g);for(let M of[107,159])Tn(u===341?359:593,M,22,9,.173,.014,v)}Tn(476,133,222,13,.173,.017,C);let Xo=K.get("J6501");rt("J6501",Xo[3]*k,Xo[4]*k,(u,M,D,q)=>{a(i,new Ne(D,q,.014),R,Kt[0]+u,Kt[1]+M,.179)}),Tn(159,263,58,84,.1,.07,v),Tn(159,263,42,66,.17,.027,g);for(let u of[79,131])Tn(235,u,71,34,.1,.022,g),Tn(239,u,55,21,.124,.023,R).rotation.y=-.23;for(let[u,M]of[[235,238],[235,361],[581,238],[581,361]])Tn(u,M,39,66,.1,.02,R),a(i,Lt(we(u-15,M-27,u+15,M+27),Mt,.061,.018),g,0,0,.12);Tn(724,68,72,60,.1,.035,v),a(i,new $e(.082,.082,.04,18).rotateX(Math.PI/2),R,...Mt(724,68),.152),await n(),qe([[635,548],[649,535],[773,535],[792,552],[792,728],[636,728]],.009,C,.191,.002),qe(we(636,549,651,728),.192,C,0,.004),qe(we(777,552,792,728),.192,C,0,.004),qe(we(651,537,777,551),.192,C,0,.004),qe(we(645,545,784,722),.036,g,.2,.007),qe(we(657,550,776,661),.015,wt,.236,.003);for(let u=0;u<6;u++){let M=655+u*23;qe(we(M,666,M+9,680),.006,C,.237,.001),a(je,new $e(.027,.027,.012,10).rotateX(Math.PI/2),C,...En(M+4,692),.24),u%2&&qe(we(M-4,703,M+10,716),.008,v,.237,.002)}for(let u of[641,786])for(let M of[566,615,681])qe(we(u-4,M-12,u+4,M+12),.06,v,.192,.008);await n();let us=j("J6400"),kr=En(714,535),Ei=(u,M)=>[us[0]+(u-75)*(kr[0]-us[0])/136,us[1]+(M-58)*(kr[1]-us[1])/420],qo=[50,50,232,481],_c=y(qo,3,u=>{u.fillStyle="#11151d",u.fillRect(50,50,182,431),u.strokeStyle="#232833",u.lineWidth=.35;for(let M=0;M<14;M++)u.beginPath(),u.moveTo(60+2.2*M,70),u.lineTo(60+2.2*M,342-M*1.45),u.lineTo(196+M*2,463),u.stroke();_(u,"3650K11M0A  >  FS2  \u2022  L",69,181,13,"#c4c8d0",500,Math.PI/2),u.fillStyle="#343844",u.fillRect(183,446,48,4)}),w=dn(Lt([[57,76],[93,76],[93,320],[95,326],[215,439],[227,457],[227,465],[195,465],[191,458],[161,445],[60,350],[56,341]],Ei,.03,.004),Ei,qo);await n();let{normal:Y,uv:ft}=w.attributes;for(let u=0;u<Y.count;u++)Y.getZ(u)<-.99&&ft.setXY(u,.04,.02);a(je,w,o({map:_c,roughness:.47,metalness:.21}),0,0,-.313),a(je,Lt(we(57,120,59,145),Ei,.006,0),R,0,0,-.319),await n();let nt=(u,M,D)=>{let q=Lt(D,(X,lt)=>[-lt,Ei(75,X)[1]],Ei(M,0)[0]-Ei(u,0)[0],0);a(je,q.rotateY(Math.PI/2),C,Ei(u,0)[0],0,0)};nt(57,93,[[76,-.313],[73,-.266],[71,.155],[68,.19],[61,.19],[61,.22],[69,.22],[72.3,.161],[74.4,-.256],[76,-.283]]),a(je,Lt(we(51,52,99,64),Ei,.065,.009),v,0,0,.186),_e(je,"J6400",...us,.186),nt(195,227,[[465,-.313],[468,-.295],[473,-.048],[476,-.025],[482,-.025],[482,.005],[475,.005],[472,-.028],[467,-.267],[465,-.283]]),qe([[639,549],[653,537],[773,537],[787,552],[787,701],[779,702],[779,721],[652,721],[652,706],[639,706]],.032,g,-.032,.006),await n(),qe([[785,552],[812,552],[819,563],[851,563],[851,682],[785,682]],.063,C,.006,.006),qe(we(813,569,845,675),.035,v,.069,.004),qe(we(817,573,841,671),.024,C,.104,.003),qe(we(826,577,832,667),.01,C,.128,.001);for(let u=0;u<20;u++)for(let M of[-1,1])a(je,new Ne(.046,.019,.009),R,dc[0]+M*.073,dc[1]+(u-9.5)*.041,.132);f("usbBoard"),await n();{let[u,M]=En(555,559),D=new Le;D.position.set(u,M,0),i.add(wi("motor",D)),a(D,l(.76,.745,.07,.32,.035,4),v,-.058,0,.32),a(D,l(.704,.68,.03,.008,.002,1),x({color:1711393,roughness:.8}),-.054,0,.328),Be(D,.4,.4,-.054,.02,.332,(q,X,lt)=>{q.beginPath(),q.arc(X/2,lt/2,X/2,0,7),q.clip(),q.fillStyle="#c6c9cc",q.fillRect(0,0,X,lt);for(let _t=0;_t<16;_t++)for(let ct=0;ct<16;ct++)p()>.52&&(q.fillStyle="#4c5055",q.fillRect(_t*X/16,ct*lt/16,X/16,lt/16))});for(let q of[.12,.3])a(D,l(.16,.2,.02,.04,.008,2),R,q,-.47,.12),a(D,new $e(.018,.018,.01,12).rotateX(Math.PI/2),C,q,-.47,.122)}f("motor"),await n();{let[u,M]=En(497,714),D=new Le;D.position.set(u,M,.16),D.name="usbPort",D.userData.whole=!0,i.add(wi("usb",D));let q=(ct,vt,Nt)=>{let Pt=new yi,Gt=vt/2,Ht=ct/2-Gt;if(Pt.absarc(Ht,0,Gt,-Math.PI/2,Math.PI/2),Pt.absarc(-Ht,0,Gt,Math.PI/2,Math.PI*1.5),Nt){let qt=new Vi,fe=Nt/2,St=ct/2-Gt;qt.absarc(St,0,fe,-Math.PI/2,Math.PI/2),qt.absarc(-St,0,fe,Math.PI/2,Math.PI*1.5),Pt.holes.push(qt)}return Pt},X=(ct,vt)=>new Ms(ct,{depth:vt,bevelEnabled:!1,curveSegments:16}).rotateX(Math.PI/2);a(D,X(q(.92,.34,.26),.54),v,0,.3,0),a(D,X(q(1.02,.39,.34),.34),C,0,-.237,0),a(D,new Ne(.62,.5,.06),x({color:855568}),0,-.1,0);for(let ct=0;ct<8;ct++)a(D,new Ne(.03,.16,.066),R,-.24+ct*.069,-.27,0);a(D,new Ne(.79,.19,.024),g,0,.19,.176),a(D,new Ne(.83,.018,.011),v,0,.09,.188);for(let ct=0;ct<5;ct++)a(D,new $e(.018,.018,.009,10).rotateX(Math.PI/2),v,(ct-2)*.065,.195,.189);for(let ct of[-.505,.505])for(let vt of[.2,-.12])a(D,new Ne(.13,.1,.03),v,ct,vt,-.05);let lt=(ct,vt,Nt,Pt,Gt,Ht,qt)=>Tn(...Ai(ct,vt),Nt/1.519,Pt/1.536,-Gt-Ht,Ht,qt),_t=o({color:13224132,roughness:.36,metalness:.95,roughnessMap:h,studio:.6});lt(610,430,385,62,0,.075,_t),lt(605,575,415,130,0,.085,_t),lt(605,484,390,60,0,.05,_t);for(let ct of[470,545,602,658,735])lt(ct,484,ct===470||ct===735?40:26,ct===470||ct===735?22:50,.05,.006,C);for(let ct=0;ct<13;ct++)lt(436+ct*27.5,376,15,44,0,.03,ct%3===1?g:R);lt(600,376,350,12,.03,.012,C);for(let[ct,vt]of[[338,386],[866,386],[334,570],[862,570]])lt(ct,vt,56,100,0,.022,g),lt(ct+(ct<600?36:-36),vt-4,64,56,.022,.045,_t);for(let[ct,vt]of[[448,436],[510,436],[580,436],[638,436],[702,436],[768,434]])a(i,new $e(.016,.016,.008,12).rotateX(Math.PI/2),v,...Mt(...Ai(ct,vt)),-.079);for(let[ct,vt]of[[486,540],[540,540],[662,540],[722,540],[490,608],[540,608],[662,608],[722,608]])a(i,new $e(.016,.016,.008,12).rotateX(Math.PI/2),v,...Mt(...Ai(ct,vt)),-.089);for(let[ct,vt,Nt]of[[246,130,1],[382,130,-1],[898,274,-1]])lt(ct,vt,104,50,0,.02,g),lt(ct-Nt*22,vt,56,40,.02,.028,g),lt(ct+Nt*24,vt,44,28,.02,.05,R);for(let[ct,vt]of[[719,181],[754,181],[710,224],[746,224]])lt(ct,vt,29,30,0,.02,g);for(let[ct,vt]of[[409,188],[409,210],[166,427],[182,411]])lt(ct,vt,14,12,0,.018,g)}f("usbBoard"),await n();let ot,Ot=(u,M)=>ot(595.275-u,M+1.931);{let[u,M]=En(132,617),[D,q]=[116.55,372.65],X=ot=(_t,ct)=>[u+(_t-D)*k,M-(ct-q)*k],lt=[[112.16,316.68],[122.69,422.52]];a(e,Lt(ed[0],X,.1,.006,lt.map(([_t,ct])=>b(_t,ct,6.1))),o({color:1776928,roughness:.55,metalness:.25}));for(let[_t,ct]of lt)a(e,new bo(.083,.012,8,28),v,...X(_t,ct),.1),a(e,new $e(.05,.05,.02,20).rotateX(Math.PI/2),C,...X(_t,ct),.07);Ae(e,hc,X,1,.1),Ae(e,uc,Ot,-1,0)}f("antennaBoard"),await n();let Qt=[Mt(724,68),En(613,585),En(622,540),En(660,516),En(800,512),En(866,505),En(874,470),[3.5,-4],[3.5,0],[3.5,2.6],[3.47,3.4],[3.36,3.98],j("J0300")],kt=new ss(Qt.map(([u,M])=>new H(u,M,.19)));a(i,new Co(kt,120,.033,8),o({color:15330028,roughness:.45,metalness:.05}));let Xt=j("J0301");await n();let he=([u,M],[D,q])=>Math.atan2(D-u,M-q),Se=[3.2,3.52];for(let[u,M]of[[Qt[0],Qt[1]],[Qt.at(-1),Qt.at(-2)],[Xt,Se]]){let D=he(u,M),q=new Le;u===Xt&&(q.userData.part="coaxBlack"),q.position.set(...u,.17),q.rotation.z=D,i.add(q),a(q,new $e(.092,.092,.05,24).rotateX(Math.PI/2),$,0,0,.03),a(q,new Ne(.13,.15,.045),$,0,-.11,.03),a(q,new Ne(.1,.08,.06),$,0,-.215,.03)}f("coax"),await n();{let[u,M]=j("J6102"),D=wi("keyFlex",new Le),q=(Wt,ue)=>[Wt,ue];i.add(D);let X=new Le;X.position.z=.042,D.add(X);let lt=r({map:G,roughness:.4,metalness:.25,clearcoat:.6,side:In}),_t=o({color:15784360,roughness:.5}),ct=[[-.25,.13],[-.21,.13],[-.19,.155],[.19,.155],[.21,.13],[.25,.13],[.25,.08],[.235,.06],[.235,-.06],[.25,-.08],[.25,-.13],[.21,-.13],[.19,-.155],[-.19,-.155],[-.21,-.13],[-.25,-.13],[-.25,-.08],[-.235,-.06],[-.235,.06],[-.25,.08]].map(([Wt,ue])=>[u+Wt,M+ue]);a(X,Lt(ct,q,.04,.008),o({color:10985358,roughness:.56,metalness:.75,bumpMap:c,bumpScale:.25,studio:.5}),0,0,.17),a(X,Lt(ct,q,.012,.003),lt,0,0,.158);let vt=(Wt,ue,ne,de,Ve,Ee,oe)=>a(X,Lt(we(u+Wt-ne/2,M+ue-de/2,u+Wt+ne/2,M+ue+de/2),q,Ee,.002),oe,0,0,Ve);for(let Wt of[-.062,.062])vt(0,Wt,.3,.036,.118,.04,C);for(let Wt of[-.155,.155])vt(Wt,0,.05,.175,.112,.046,C);vt(0,0,.3,.1,.143,.015,o({color:526603,roughness:.7})),rt("J6102",.456,.256,(Wt,ue,ne,de)=>{vt(Wt,ue,ne,de,.1145,.03,R),vt(Wt,Math.sign(ue)*.102,.017,.034,.15,.008,g)});let Nt=u+.02,Pt=u+.17,Gt=[[M-.13,.214],[M-.2,.208],[M-.25,.184],[M-.29,.14],[M-.31,.09],[M-.33,.055],[M-.37,.045]],Ht=new _n(1,1,1,Gt.length-1),qt=Ht.attributes.position;Gt.forEach(([Wt,ue],ne)=>{qt.setXYZ(ne*2,Nt,Wt,ue),qt.setXYZ(ne*2+1,Pt,Wt,ue)}),Ht.computeVertexNormals(),a(D,Ht,lt);let fe=M-.34,St=fe-.13,me=-3.43,se=-3.3;a(D,Lt([[Pt,fe],[Pt,St],[se,St],[se,1.98],[se-.07,1.9],[se-.07,1.62],[-3.62,1.62],[-3.62,.28],[-3.7,.28],[-3.7,1.74],[me-.07,1.74],[me-.07,1.94],[me,2.02],[me,fe]],q,.016,.003),lt,0,0,.035),a(D,Lt(we(-3.1,St+.035,-2.72,fe-.035),q,.006,.001),_t,0,0,.05),a(D,Lt(we(me+.03,2.2,se-.03,2.6),q,.006,.001),_t,0,0,.05)}f("powerCable"),await n();{let M=(lt,_t)=>[-3.52+(480-_t)/243*(lt>440?.135:.5),3.4-(lt-332)/243],D=o({color:2895668,roughness:.5,metalness:.25});a(e,Lt([[109,213],[173,213],[178,150],[240,150],[248,122],[380.6,122],[396.4,324],[445,122],[470,122],[488,140],[490,186],[690,190],[706,206],[706,440],[690,466],[606,468],[596,498],[462,498],[430,496],[424,474],[236,474],[226,504],[84,504],[82,446],[430,440],[654,438],[656,242],[450,240],[445,172],[380.6,339],[368.5,172],[278,170],[304,213],[304,326],[109,326]],M,.02,.004),D,0,0,.092);let[q,X]=j("J6101");a(e,new Ne(.188,.082,.008),R,q,X+.17,.116);for(let lt of[-1,1])a(e,new Ne(.08,.082,.008),R,q+lt*.061,X-.17,.116);for(let lt of[150,515])a(e,Lt(we(lt-52,458,lt+52,502),M,.03,.004),g,0,0,.112),a(e,new $e(.05,.05,.03,20).rotateX(Math.PI/2),C,...M(lt,480),.147)}f("volumeCable"),await n();let ye=new Le;{let[u,M]=En(714,640);ye.position.set(u,M,.07),i.add(wi("tray",ye))}let $t=(u,M)=>[(u-360)/405,(290-M)/405],Ie=(u,M)=>[(895-u)/405,(290-M)/405],tn=[30,20,1220,780],Ye=(u,M)=>[[u+14,66],[M-14,66],[M,80],[M,538],[M-12,553],[u+62,553],[u,492],[u,80]],Je=s(1904,1216,u=>{u.scale(1.6,1.6),u.translate(-30,-20),u.fillStyle="#1a1b1e",u.fillRect(30,20,1190,760);for(let D=0;D<5e3;D++)u.fillStyle=D%2?"#ffffff0a":"#00000022",u.fillRect(30+p()*1190,20+p()*760,1.6,1.6);for(let D of[184,718]){u.save(),u.beginPath(),Ye(D+3,D+354).forEach(([q,X],lt)=>lt?u.lineTo(q,X-(X>500?3:-3)):u.moveTo(q,X+3)),u.closePath(),u.clip(),u.fillStyle="#c4c3be",u.fillRect(D-9,55,375,510);for(let q=0;q<1400;q++)u.fillStyle=q%2?"#ffffff2e":"#5a58521f",u.fillRect(D+p()*330,55+p()*510,12+p()*40,.8);u.restore()}let M=(D,q,X,lt,_t,ct=700)=>{u.save(),u.translate(q,X),u.rotate(Math.PI),u.textAlign="center",u.textBaseline="middle",u.font=`${ct} ${lt}px "Segoe UI", Roboto, sans-serif`,u.lineWidth=2,u.strokeStyle=_t,u.strokeText(D,0,0),u.restore()};M("SIM2",362,292,66,"#8f8a80"),M("SIM1",896,288,66,"#8f8a80"),M("Face To Screen",902,497,33,"#8f8a80",600),u.strokeStyle="#33353a",u.lineWidth=3,u.beginPath(),u.roundRect(224,612,278,44,16),u.stroke(),M("K11 J2-6",363,635,30,"#4a4c52",600),M("\u6B64\u9762\u671D\u5C4F",897,624,40,"#4a4c52",600)}),vn=[[180,36],[545,36],[558,45],[573,90],[573,240],[558,256],[558,325],[573,365],[573,602],[592,604],[592,678],[575,680],[575,732],[147,732],[147,680],[133,678],[133,604],[147,602],[147,365],[162,325],[162,256],[147,240],[147,90],[165,45]],te=[[227,494,133,233],[228,494,350,468]].map(([u,M,D,q])=>[[M-16,D+16,-.5],[M-16,q-16,0],[u+16,q-16,.5],[u+16,D+16,1]].flatMap(([X,lt,_t])=>Array.from({length:6},(ct,vt)=>[X+16*Math.cos((_t+vt/10)*Math.PI),lt+16*Math.sin((_t+vt/10)*Math.PI)]))),Mn=o({map:Je,roughness:.55,metalness:.1,bumpMap:c,bumpScale:.5}),Ge=o({map:Je,roughness:.4,metalness:.85,roughnessMap:h,studio:.55}),Ri=u=>u.map(([M,D])=>[1255-M,D]);a(ye,dn(Lt(vn,$t,.064,.006,[Ye(184,541)]),$t,tn),Mn,0,0,.056),a(ye,dn(Lt(Ri(vn),Ie,.064,.006,[Ye(718,1075)]),Ie,tn),Mn,0,0,-.02),a(ye,dn(Lt(we(182,62,543,556),$t,.006,.001,te),$t,tn),Ge,0,0,.05),a(ye,dn(Lt(we(716,62,1077,556),Ie,.006,.001,te.map(Ri)),Ie,tn),Ge,0,0,.044),await n();for(let[u,M,D]of[[$t,363,.1155],[Ie,897,-.0235]])a(ye,Lt([[M-85,580],[M-26,578],[M-12,566],[M+12,566],[M+26,578],[M+85,580],[M+85,592],[M-85,592]],u,.008,.002),v,0,0,D),a(ye,Lt([[M-20,540],[M+20,540],[M+26,556],[M-26,556]],u,.03,.004),C,0,0,D>0?.062:.008);let pn=o({color:11740716,roughness:.5});a(ye,Lt(we(140,682,598,712),$t,.18,.03),pn,0,0,-.04),a(ye,new $e(.03,.03,.012,18).rotateX(Math.PI/2),pn,...Ie(790,674),-.024);let $s=o({color:3421498,roughness:.36,metalness:1,envMapIntensity:.9,studio:.8}),Yn=new Le;Yn.name="simCap",Yn.position.z=.05,a(Yn,Lt(Array.from({length:34},(u,M)=>{let D=M<17?1:-1,q=(M%17/16-.5)*Math.PI;return[D*(.608+.121*Math.cos(q)),D*.118*Math.sin(q)]}),(u,M)=>[u,M],.136,.004).rotateX(Math.PI/2),$s,$t(331,0)[0],$t(0,777)[1]+.068,0),a(Yn,new $e(.04,.04,.012,24),o({color:131587,roughness:1,metalness:0}),$t(85,0)[0],$t(0,777)[1]-.064,0),await Yi(n,ye,[v,C,pn,Mn,Ge]),ye.add(Yn),f("simTray"),await n();let Pi=[125,110,895,640],ze=[[156,173],[432,184],[736,147],[863,193],[177,320],[340,356,B],[587,259,B],[865,371],[164,605],[458,607],[831,613]],mn=y(Pi,2,u=>{u.fillStyle="#23262d",u.fillRect(125,110,770,530);let M="#b9b2a4",D=X=>{u.beginPath(),X.forEach(([lt,_t],ct)=>ct?u.lineTo(lt,_t):u.moveTo(lt,_t)),u.closePath(),u.fill()};u.fillStyle=M,D([[358,138],[480,140],[480,232],[456,232],[450,208],[392,204],[386,230],[386,330],[368,338],[368,405],[358,405]]),D([[795,140],[842,140],[866,172],[866,222],[852,236],[852,282],[842,282],[842,230],[830,226],[838,372],[782,372],[782,232],[795,228]]),D([[788,382],[866,382],[866,396],[852,402],[852,538],[788,538],[788,510],[820,510],[820,420],[836,414],[836,402],[788,398]]);let q=(X,lt,_t,ct,vt,Nt,Pt)=>{u.beginPath(),u.roundRect(X,lt,_t,ct,vt),u.fillStyle=Nt,u.fill(),u.lineWidth=2,u.strokeStyle=Pt,u.stroke()};q(490,146,262,477,15,"#191c22","#0e0f12"),q(526,221,176,369,[8,8,50,24],"#0b0d11","#34373d"),q(530,245,168,340,[6,6,46,22],"#292d34","#3f434b"),q(598,250,61,24,3,"#1a1d23","#353a42"),q(602,247,53,21,3,"#272b31","#16181b");for(let[X,lt]of[[564,324],[665,324],[614,356],[564,424],[665,424],[652,474],[614,490],[564,524],[665,524],[692,356],[692,422],[692,490],[570,559],[609,559],[648,557]])q(X-5,lt-5,10,11,5,"#101217","#3b3f45"),u.fillStyle="#25282d",u.fillRect(X-3,lt,6,4);for(let X=0;X<4;X++)q(371,503+X*15,97,6,2,"#1f2227","#292c31");_(u,"DM F0595 DG A 2021 10",513,208,17.5,"#e9ecef",500),_(u,"K11A0X5",582,382,13,"#a9b0ba",600),_(u,"1105",582,398,13,"#a9b0ba",600),A(u,580,412,56,17,"#9aa1ab");for(let[X,lt]of ze)q(X-18,lt-18,36,36,18,"#0c0d10","#595a5b");for(let[X,lt]of[[176,451],[271,608],[394,150],[821,154],[721,597],[796,350]])q(X-6,lt-6,12,12,6,"#0d0f12","#383a3d");u.fillStyle="#aeb1b5";for(let[X,lt]of[[465,368],[445,441],[395,484],[434,540],[384,580],[766,358],[766,414],[766,470],[766,526],[832,578]])u.fillRect(X-6,lt-7,12,14);u.fillStyle="#9c9c98",D([[178,578],[226,576],[232,584],[262,584],[268,562],[350,562],[350,622],[240,618],[178,606]]),u.strokeStyle="#1b1d22",u.lineWidth=2,u.beginPath(),u.moveTo(353,230),u.lineTo(353,620),u.stroke()});a(t,dn(Lt([[150,140],[360,138],[450,118],[552,118],[552,146],[700,146],[716,128],[800,134],[858,142],[888,190],[888,600],[862,628],[460,628],[366,622],[150,622],[136,600],[136,180]],Xn,.12,.015,[[[199,181],[351,181],[351,338],[293,338],[293,423],[272,445],[208,445],[208,436],[181,436],[181,347],[189,347],[189,332],[199,332]],[[218,459],[326,459],[326,478],[339,478],[339,549],[322,549],[322,569],[220,569],[220,548],[205,548],[205,478],[218,478]]]),Xn,Pi),o({map:mn,roughness:.56,metalness:.15,bumpMap:c,bumpScale:.6}),0,0,0),f("cover"),await n(),a(t,Lt([[294,350],[312,346],[344,350],[344,418],[294,418]],Xn,.055,.009),$,0,0,.12).userData.part="micContact",a(t,new $e(.06,.06,.022,24).rotateX(Math.PI/2),$,...Ji.mic,.174).userData.part="micContact",a(t,new $e(.035,.035,.025,24).rotateX(Math.PI/2),Xe,...Ji.mic,.177).userData.part="micContact",a(t,Lt(we(388,205,444,320),Xn,.045,.011),v,0,0,.12),a(t,Lt(we(396,213,436,273),Xn,.024,.006),g,0,0,.165),a(t,Lt(we(398,277,434,311),Xn,.035,.006),C,0,0,.165);for(let u=0;u<4;u++)for(let M of[279,304])a(t,Lt(we(402+8*u,M,406+8*u,M+7),Xn,.01,0),R,0,0,.2);a(t,Lt(we(408,287,424,302),Xn,.012,.002),T,0,0,.2),a(t,new _i(.12,24),new ti({color:16107635}),...Ji.flash,.192),f("flash"),F(t,ze,Xn,.15,.102,.31),await n();let Ke=(u,M,D,q)=>a(t,Lt(u,Xn,q,.003),M,0,0,D);Ke(we(351,151,857,613),C,-.015,.014),await n();{let u=(St,me)=>[136+(me-62)*1.0027,181+(St-805)],M=(St,me,se,Wt)=>Ke(St.map(([ue,ne])=>u(ue,ne)),me,se,Wt),D=(St,me,se,Wt)=>[[St,me],[se,me],[se,Wt],[St,Wt]],q=o({color:2434602,roughness:1,metalness:0,bumpMap:c,bumpScale:1.4}),X=o({color:4935252,roughness:.42,metalness:.1});M([[890,452],[940,452],[940,426],[974,426],[974,412],[1098,412],[1098,306],[1122,306],[1122,402],[1150,412],[1185,412],[1185,628],[888,628],[888,532],[902,522],[908,510],[902,496],[890,488]],v,-.03,.014);for(let[St,me,se]of[[922,462,612],[955,436,610],[990,424,606],[1022,420,622],[1052,420,622],[1088,420,622],[1120,420,622],[1160,420,622]])M(D(St-4,me,St+4,se),g,-.037,.009);for(let[St,me,se,Wt]of[[975,445,1007,466],[1073,446,1106,468],[1070,570,1104,594],[970,607,1002,628]])M(D(St,me,se,Wt),C,-.04,.012);f("cover"),M(D(837,305,938,368),g,-.046,.014);for(let[St,me]of[[851,318],[886,353]])M(D(St-6,me-6,St+6,me+6),C,-.05,.006);let[lt,_t]=j("J6200"),ct=897+(8.092-_t)*110-181,vt=62+(506.2+lt*110-136)/1.0027,Nt=new ss([[930,323],[1e3,325],[1085,326],[1114,334],[1118,350],[1092,363],[1010,363],[976,373],[976,391],[1010,400],[1120,400],[1158,396],[1171,372],[ct,vt+45],[ct,vt+12]].map(([St,me])=>new H(St,me,0))),Pt=[],Gt=[],Ht=90,qt=new H,fe=new H;for(let St=0;St<=Ht;St++)Nt.getPoint(St/Ht,qt),Nt.getTangent(St/Ht,fe),Pt.push([qt.x-fe.y*10,qt.y+fe.x*10]),Gt.push([qt.x+fe.y*10,qt.y-fe.x*10]);for(let St=0;St<Ht;St+=15)M([...Pt.slice(St,St+16),...Gt.slice(St,St+16).reverse()],X,-.05-St*8e-5,.006);a(t,new Ne(.282,.49,.084),wt,lt,_t,-.088),_e(t,"J6200",lt,_t,-.13),f("flash");for(let St of["J2200","J2201"]){let me=j(St);a(t,new Ne(.256,.165,.153),wt,...me,-.0765),a(t,new Ne(.23,.14,.009),R,...me,-.1575)}for(let St of[[740,385,828,466],[858,376,896,466],[1090,104,1194,129],[1197,142,1236,370],[1128,290,1150,318]])M(D(...St),q,-.05,.036);M(D(1170,645,1194,738),o({color:9276035,roughness:1}),-.034,.02),M([[767,470],[840,470],[840,528],[856,534],[856,584],[840,590],[840,628],[796,628],[772,616],[765,598]],C,-.03,.016);for(let St of[[865,547,882,572],[895,768,912,790]])M(D(...St),R,-.036,.02);M(D(889,668,928,800),wt,-.026,.012);for(let St of[1027,1049,1070])M(D(St-7,750,St+7,803),g,-.024,.01);for(let St of[[785,288,820,305],[766,320,812,334],[786,722,806,754],[836,770,884,790]])M(D(...St),g,-.024,.01)}f("cover"),await n();let sn=new Le,Qe=new Le,Ks=zn(452,424)[1];Qe.position.y=-Ks,sn.add(wi("speaker",Qe));let vh=[118,325,795,520],Cd=y(vh,2,u=>{u.fillStyle="#1b1d21",u.fillRect(118,325,677,195),u.fillStyle="#8f8e88",u.beginPath(),[[196,336],[440,334],[440,374],[360,380],[360,464],[326,474],[192,472]].forEach(([M,D],q)=>q?u.lineTo(M,D):u.moveTo(M,D)),u.fill(),u.fillStyle="#b9b2a4",u.beginPath(),[[138,450],[168,452],[174,478],[350,482],[356,498],[350,512],[176,510],[150,500],[140,480]].forEach(([M,D],q)=>q?u.lineTo(M,D):u.moveTo(M,D)),u.fill();for(let[M,D,q]of[[136,358,17],[428,350,17],[738,350,17],[148,490,17],[342,502,17],[738,498,17],[550,455,14],[732,394,7],[730,434,11]])u.fillStyle="#101115",u.beginPath(),u.arc(M,D,q,0,7),u.fill(),u.strokeStyle="#46474c",u.lineWidth=2,u.stroke();u.fillStyle="#e4e6e8",u.beginPath(),u.roundRect(586,360,112,54,4),u.fill(),A(u,592,368,38,17,"#15171b"),A(u,496,364,38,13,"#7d828b"),_(u,"AAC 2108",468,424,12,"#a2a4aa",500),_(u,"IMEI1",638,378,10,"#212226"),_(u,"\u2022\u2022\u2022\u2022\u2022\u2022\u2022",638,391,9,"#212226"),_(u,"\u2022\u2022\u2022\u2022\u2022\u2022\u2022",638,403,9,"#212226")});a(Qe,dn(Lt([[124,336],[440,330],[750,330],[772,350],[780,420],[772,500],[740,512],[150,512],[128,480]],zn,.044,.009),zn,vh),o({map:Cd,roughness:.5,metalness:.15,bumpMap:c,bumpScale:.6}),0,0,.206),a(Qe,dn(Lt([[226,312],[376,312],[370,316],[360,440],[330,470],[215,468],[192,440],[192,350]],zn,.02,.004),zn,[190,188,408,472]),S,0,0,.26),await n();let vc=new Le,Mh=zn(226,314)[1];vc.position.set(0,Mh,.27),Qe.add(vc),a(vc,dn(Lt([[229,190],[393,190],[393,314],[229,314]],zn,.02,.004),zn,[190,188,408,472]),S,0,-Mh,-.01),F(Qe,[[136,358],[428,350],[738,350],[148,490],[342,502],[550,455,I],[738,498]],zn,.27,.115,.46),await n();let Qs=(u,M,D,q)=>a(Qe,Lt(u,zn,q,.003),M,0,0,D+.256);Qs([[131,347],[746,341],[768,362],[769,490],[741,504],[155,504],[137,481]],C,-.066,.015),Qs([[171,349],[379,349],[394,374],[408,374],[408,461],[359,461],[333,489],[187,489],[172,467]],g,-.089,.024),Qs(we(701,369,738,471),v,-.086,.02);let wd=[79,131].map(u=>Mt(239,u));for(let[u,M]of wd)a(Qe,new Ne(.32,.133,.246),C,u,M,.055),a(Qe,new Ne(.36,.136,.035),R,u,M,-.085);await n(),a(Qe,Lt(we(177,355,332,480),zn,.24,.018),v,0,0,-.082),Qs(we(250,350,319,376),g,-.347,.009),Qs(we(446,366,689,482),wt,-.08,.016),Qs(we(703,374,737,466),g,-.095,.011);for(let[u,M]of[[146,358],[428,350],[738,350],[148,490],[342,497],[738,489],[550,455]])a(Qe,new $e(.139,.139,.041,16).rotateX(Math.PI/2),v,...zn(u,M),.17),a(Qe,new $e(.089,.089,.042,16).rotateX(Math.PI/2),C,...zn(u,M),.165);let Td=a(Qe,new _n(.64,.24),o({map:s(128,48,u=>{u.fillStyle="#202229",u.fillRect(0,0,128,48),_(u,"h K8",23,39,40,"#cdcaba",600)})}),...zn(613,378),.203);Td.rotation.y=Math.PI,await n();let[Mc,Sc]=zn(755,343);a(Qe,new Ne(.115,.146,.116),wt,Mc,Sc,.126),a(Qe,new $e(.049,.049,.083,12),g,Mc,Sc+.074,.126);let Ad=new H(...Xt,.19),Jn=new H,bc=new ss([Ad,new H(...Se,.19),new H,new H,new H,new H,Jn]),Yo=48,Jo=6,Cc=new _n(1,1,Jo,Yo),Sh=a(i,Cc,o({color:2764342,roughness:.42}));Sh.frustumCulled=!1,Sh.userData.part="coaxBlack";let bh=Cc.attributes.position,Ch=Cc.attributes.normal,wh=new H,Zo=new H,fs=new H,wc=new H,Th=new H,Ah,Eh,Rh,Ph;function Ih(u){let M=i.position.x-t.position.x,D=t.position.y-i.position.y,q=(i.position.z-t.position.z)/i.scale.z;if(Ph===u&&Ah===M&&Eh===D&&Rh===q)return;Eh=D,Rh=q,Ah=M,Ph=u,sn.position.set(0,Ks,.25+.19*u-.33*(1-u)),sn.updateMatrix(),Jn.set(Mc,Sc-Ks+.101,.126).applyMatrix4(sn.matrix),Jn.x+=M,Jn.y+=D,Jn.z+=q;let X=bc.points,lt=.12*u;X[2].set(3.57+.12*M,3,.267+.12*(Jn.z-.376)),X[3].set(3.59+.55*M+lt,.5*(Jn.y+3),.267+.55*(Jn.z-.376)),X[4].set(Jn.x+.3*(1-u)-.6*u,Jn.y+.94,Jn.z-.109*(1-u)-.09*u),X[5].set(Jn.x+.26*(1-u)-.12*u,Jn.y+.32,Jn.z-.058*(1-u));for(let _t=0;_t<=Yo;_t++){bc.getPoint(_t/Yo,wh),bc.getTangent(_t/Yo,Zo),wc.set(Zo.y,-Zo.x,0).normalize(),Th.crossVectors(wc,Zo);for(let ct=0;ct<=Jo;ct++){let vt=2*Math.PI*ct/Jo,Nt=_t*(Jo+1)+ct;fs.copy(wc).multiplyScalar(Math.cos(vt)).addScaledVector(Th,Math.sin(vt)),Ch.setXYZ(Nt,fs.x,fs.y,fs.z),fs.multiplyScalar(.032).add(wh),bh.setXYZ(Nt,fs.x,fs.y,fs.z)}}bh.needsUpdate=Ch.needsUpdate=!0}Ih(0),f("speaker"),je.userData.part="displayCable",sn.userData.part="speaker",await Yi(n,i,[v,g,R,C,wt,Xe,ae,T],ye),await Yi(n,i.getObjectByName("usbPort"),[v,g,R,C]),await Yi(n,je,[v,g,R,C,wt]),i.add(je),await Yi(n,t,[v,g,C,R,T,wt]),await Yi(n,Qe,[v,g,C,R,wt]),t.add(sn),await Yi(n,e,[v,g,C,R]),await n();let $o=new Le;$o.visible=!1,e.add($o);{let u=(X,lt)=>[-3.52+(480-lt)/243,3.4-(X-332)/243],M=(X,lt,_t)=>{a($o,X,lt,0,0,_t).userData.part="volumeFlat"},D=o({color:2895668,roughness:.5,metalness:.25}),q=o({color:3817029,roughness:.5,metalness:.3});M(Lt([[12,171],[53,170],[58,160],[60,149],[66,147],[116,146],[122,140],[124,121],[472,120],[484,126],[489,138],[489,182],[497,189],[684,190],[698,196],[706,210],[706,452],[701,462],[690,466],[603,466],[599,474],[598,494],[590,499],[580,500],[568,505],[454,505],[446,498],[434,497],[430,490],[429,471],[244,470],[234,475],[231,484],[230,502],[222,508],[92,508],[83,501],[81,450],[90,442],[430,440],[648,438],[655,432],[655,250],[648,240],[464,239],[450,232],[442,218],[440,180],[432,172],[172,171],[162,180],[160,242],[153,250],[15,251],[7,243],[6,180]],u,.02,.004),D,0),M(Lt([[134,160],[146,148],[440,148],[452,156],[466,206],[476,216],[668,217],[680,228],[680,430],[676,430],[676,230],[666,221],[474,220],[462,208],[448,160],[438,152],[148,152],[138,162]],u,.003,0),q,.02);for(let[X,lt,_t,ct]of[[17,178,61,210],[105,178,149,208],[105,212,149,243]])M(Lt(we(X,lt,_t,ct),u,.008,.001),R,.02);for(let X of[148,515]){M(Lt(we(X-40,454,X+40,505),u,.024,.004),C,.02),M(Lt([[X-31,462],[X-26,458],[X+26,458],[X+31,462],[X+31,498],[X+26,502],[X-26,502],[X-31,498]],u,.012,.005),g,.042);for(let lt of[-1,1])M(Lt(we(X+lt*46-6,458,X+lt*46+6,497),u,.014,.003),g,.02);M(new $e(.04,.043,.012,28).rotateX(Math.PI/2).translate(...u(X,480),.06),C,0)}}let Gr=(u,M,D,q)=>[...u(M,D),q];await n();let Ko=(u,M)=>[(u-357.1)*k,(275.5-M)*k],Lh=(u,M)=>Ko(595.275-u,M+1.931);function Ed(){let u=new Le;a(u,Lt(ld,Ko,.1,.005,[b(301.31,280.14,6.15),b(407.12,269.55,6.15)]),C);let M=[];for(let[D,q,X,lt,_t,,ct]of fh){let[vt,Nt]=(ct>0?Ko:Lh)(q,X),Pt=ct>0?.104:-.004,Gt=lt*k,Ht=_t*k;if(/^(J|FL)/.test(D))for(let qt of[-1,1])M.push([vt,Nt,Pt,Math.hypot(Gt,Ht),.007,.006,9998204,qt*Math.atan2(Ht,Gt)]);else for(let qt of[-1,1])M.push(Gt>Ht?[vt+qt*Gt*.31,Nt,Pt,Gt*.24,Ht*.79,.008,12168588,0]:[vt,Nt+qt*Ht*.31,Pt,Gt*.79,Ht*.24,.008,12168588,0])}return at(u,new Ne(1,1,1),M),u}await n();let Dh=new Map,Qo=new Map,jo=(u,M,D,q,X)=>{for(let lt of u){let[_t,ct,vt,Nt,Pt,Gt]=lt,[Ht,qt]=q(ct,vt),fe={x:Ht,y:qt,w:Nt*k,h:Pt*k,turn:-D*Gt*Math.PI/180,side:D,board:M,row:lt,marks:X,unfitted:ht.has(_t)||M==="option"||fc.includes(lt)&&!/^SH|^K/.test(_t),standalone:!ht.has(_t)&&M!=="option"&&!fc.includes(lt)};if(Dh.set(_t,fe),/^(SH|K)/.test(_t))continue;let St=M+D;Qo.has(St)||Qo.set(St,[]),Qo.get(St).push(fe)}};for(let u of[1,-1]){let M=u===1,D=M?J:st,q=M?ch:lh;jo(M?Or:Wo,"main",u,D,q),jo(fc.filter(X=>X[6]===u),"main",u,D,q),jo(M?hc:uc,"antenna",u,M?ot:Ot,q),jo(fh.filter(X=>X[6]===u),"option",u,M?Ko:Lh,q)}let Uh=u=>Dh.get(u),Rd=u=>{let M=Uh(u);if(!M?.standalone)return null;let[,D,q,X,lt]=M.row,_t=new Le,ct=M.marks.filter(vt=>Math.abs(vt[0]-D)<X/2+1&&Math.abs(vt[1]-q)<lt/2+1).map(vt=>[vt[0]-D,vt[1]-q,vt[2],vt[3]]);return Ae(_t,[[u,0,0,X,lt,0]],(vt,Nt)=>[vt*k,-Nt*k],1,0,[],ct),_t},Nh=(u,M,D,q=0,X="main")=>{let lt=null,_t=1/0,ct=null,vt=q;for(let Nt of Qo.get(X+D)){let Pt=Math.cos(Nt.turn),Gt=Math.sin(Nt.turn),Ht=u-Nt.x,qt=M-Nt.y,fe=Math.abs(Ht*Pt+qt*Gt)-Nt.w/2,St=Math.abs(qt*Pt-Ht*Gt)-Nt.h/2;fe<.012&&St<.012&&Nt.w*Nt.h<_t&&(lt=Nt.row[0],_t=Nt.w*Nt.h);let me=Math.hypot(Math.max(0,fe),Math.max(0,St));me<vt&&(ct=Nt.row[0],vt=me)}return lt??ct};return{tray:ye,poseSpeaker:Ih,component:Rd,place:Uh,hit:Nh,hitAntenna:(u,M,D,q)=>Nh(u,M,D,q,"antenna"),makeOption:Ed,volumeFlat:$o,points:{soc:[i,...Gr(st,325.66,482.51,-.134)],battery:[i,-1.2,-4.7,.26],motor:[i,...Gr(En,557,558,.32)],sim:[ye,0,-.9,.1],antenna:[e,...Gr(En,132,617,.15)],usb:[i,...Gr(En,497,700,.32)],speaker:[Qe,...Gr(zn,280,400,-.1)]}}}async function pd(i,{pause:t,canvasTexture:e,standard:n,physical:s,add:r}){let o=[306,14,578,588],a=(O,$)=>[(O-442)/37.6,(301-$)/36.3],l=e(1088,2296,O=>{O.scale(4,4),O.translate(-306,-14),O.fillStyle="#17181b",O.fillRect(306,14,272,574),O.fillStyle="#6a6a68",O.beginPath(),O.moveTo(328,38),O.lineTo(552,38),O.lineTo(552,470),O.lineTo(500,482),O.lineTo(392,482),O.lineTo(328,470),O.closePath(),O.fill();let $=9,ht=()=>($=$*16807%2147483647)/2147483647;for(let Tt=0;Tt<5200;Tt++){let re=84+ht()*44|0;O.fillStyle=`rgba(${re},${re},${re-2},.35)`,O.fillRect(328+ht()*222,38+ht()*430,1.4,1.4)}O.strokeStyle="#77777533",O.lineWidth=1,O.beginPath(),O.moveTo(432,90),O.lineTo(429,352),O.quadraticCurveTo(448,420,468,384),O.stroke()}),c=(O,$,ht)=>Array.from({length:8},(Tt,re)=>[O+Math.cos(ht+re/7*Math.PI/2)*34,$+Math.sin(ht+re/7*Math.PI/2)*34]),h=Lt([...c(544,48,-Math.PI/2),...c(544,554,0),...c(340,554,Math.PI/2),...c(340,48,Math.PI)],a,.012,0);dn(h,a,o);let d=new Le;d.rotation.y=Math.PI,d.position.z=.27,i.add(d),await t();let f=new Le;f.scale.z=.4,f.position.z=.005,d.add(f),r(d,h,n({map:l,roughness:.62,metalness:.2,studio:.5}));let m=(O,$)=>a(302.5+O*.275,360+$*.275),p=(O,$,ht,Tt)=>[[O,$],[ht,$],[ht,Tt],[O,Tt]],y=(O,$,ht,Tt,re=.004,Ut=[])=>r(f,Lt(O,m,$,re,Ut),ht,0,0,Tt),x=[50,270,960,830],g=e(1820,1120,O=>{O.scale(2,2),O.translate(-50,-270),O.fillStyle="#cf8a2b",O.fillRect(50,270,910,560),O.lineWidth=2.2,O.strokeStyle="#b06f1b";for(let $=0;$<9;$++)O.beginPath(),O.moveTo(66+$*5,740),O.lineTo(66+$*5,430-$*6),O.lineTo(120+$*6,380-$*4),O.stroke(),O.beginPath(),O.moveTo(340,436+$*6),O.lineTo(690,432+$*6),O.lineTo(760+$*8,500+$*3),O.lineTo(812+$*8,640),O.stroke();for(let[$,ht]of[[118,304],[140,304],[162,304],[205,304],[228,304],[250,304],[120,330],[250,330],[120,356],[250,356],[303,370]])O.beginPath(),O.arc($,ht,6,0,7),O.fillStyle="#e4b968",O.fill(),O.strokeStyle="#8d5a17",O.stroke();O.fillStyle="#e7c98a",O.fillRect(875,462,38,36),O.strokeStyle="#f3e3c0",O.lineWidth=2.5;for(let $ of[[[110,550],[110,510],[200,510]],[[360,492],[368,492],[368,458],[488,458],[488,490],[660,490]],[[905,508],[940,522],[940,600]]])O.beginPath(),$.forEach(([ht,Tt],re)=>re?O.lineTo(ht,Tt):O.moveTo(ht,Tt)),O.stroke();O.fillStyle="#6d6a4e";for(let $ of[[138,372,80,106],[214,405,84,72],[76,576,82,112],[818,530,112,32]])O.fillRect(...$)}),v=s({map:g,roughness:.45,metalness:.2,clearcoat:.5}),R=n({color:12169638,roughness:.55,metalness:.85,studio:.5}),T=n({color:1316121,roughness:.5}),C=n({color:12088380,roughness:.4,metalness:.45}),A=n({color:4867638,roughness:.6}),_=n({color:14275782,roughness:.45,metalness:.5}),E=n({color:14858332,roughness:.3,metalness:1});r(f,dn(Lt([[105,285],[322,285],[328,425],[440,440],[560,425],[690,395],[700,325],[915,320],[920,505],[945,520],[945,672],[885,672],[800,640],[795,520],[230,600],[150,680],[115,750],[58,750],[58,350],[100,345]],m,.018,.003),m,x),v,0,0,.012),y([[800,640],[885,668],[955,672],[955,730],[905,760],[880,815],[646,815],[645,792],[745,725]],.016,T,.012),y([[565,430],[738,425],[750,470],[812,498],[800,512],[760,498],[700,466],[535,466]],.01,T,.031,.002);let B=e(420,160,O=>{O.fillStyle="#141519",O.fillRect(0,0,420,160),O.fillStyle="#e6e8ea",O.font='600 44px "Segoe UI", system-ui, sans-serif',O.fillText("REV1",210,98),O.fillText("HW 2012.1.01",24,148)});{let[O,$]=m(632,472),[ht,Tt]=m(737,432);r(f,new _n(ht-O,Tt-$),n({map:B,roughness:.5}),(O+ht)/2,($+Tt)/2,.044)}await t(),y([[118,510],[375,510],[375,465],[480,465],[480,510],[800,510],[800,606],[745,715],[640,790],[640,815],[80,815],[226,602],[226,560],[118,555]],.05,R,.034,.008);for(let[O,$]of[[634,650],[280,746]])y(p(O-16,$-17,O+16,$+17),.012,A,.086,.002);await t(),y([[715,328],[900,328],[900,402],[866,446],[756,446],[715,402]],.03,C,.031,.008),y(p(745,338,872,372),.03,C,.058,.008);for(let O of[724,878])y(p(O,334,O+12,396),.008,T,.064,.001);for(let O of[780,840])r(f,new $e(.045,.045,.008,16).rotateX(Math.PI/2),A,...m(O,396),.066);y(p(862,568,934,640),.07,T,.031,.006),y(p(80,682,126,712),.05,T,.031,.005),y([[752,688],[776,684],[770,716],[748,722]],.02,C,.03,.003),await t();let I=[];for(let[O,$,ht,Tt]of[[146,382,4,6],[222,414,4,4],[84,586,4,6],[826,540,7,2]])for(let re=0;re<ht;re++)for(let Ut=0;Ut<Tt;Ut++)(re*7+Ut*3)%5&&I.push([O+8+re*17,$+7+Ut*16,(re+Ut)%3]);{let O=new xi(new Ne(.085,.05,.035),n({roughness:.5}),I.length),$=new fn,ht=new ge;I.forEach(([Tt,re,Ut],jt)=>{let[Ae,N]=m(Tt,re);$.position.set(Ae,N,.049),$.rotation.z=Ut===1?Math.PI/2:0,$.updateMatrix(),O.setMatrixAt(jt,$.matrix),O.setColorAt(jt,ht.setHex([10585191,13617851,2762274][Ut]))}),f.add(O)}await t();let L=new Le,[Z,F]=m(952,676),k=(O,$)=>{let[ht,Tt]=m(O,$);return[ht-Z,Tt-F]};L.position.set(Z,F,.012),d.add(L),await t();let J=new Le,st=new Le,K=k(1016,676)[0];L.add(J,st);let j=(O,$,ht,Tt,re=.003)=>{let Ut=O[0][0]>=1014;return r(Ut?st:J,Lt(O,k,$,re),ht,Ut?-K:0,0,Tt)};j([[945,616],[1016,616],[1016,712],[990,712],[990,732],[945,732]],.014,T,0),j([[1014,612],[1052,604],[1052,744],[1014,712]],.012,n({color:13601323,roughness:.45,metalness:.25}),0);for(let O=0;O<6;O++)j([[1018,624+O*15],[1050,616+O*20],[1050,619+O*20],[1018,627+O*15]],.002,C,.0125,0);await t();let b=e(128,192,O=>{O.fillStyle="#141519",O.fillRect(0,0,128,192),O.fillStyle="#e6e8ea",O.font='600 34px "Segoe UI", system-ui, sans-serif',O.textAlign="center",O.translate(64,96),O.rotate(Math.PI/2),O.fillText("40",-56,-8),O.fillText("2",56,-8),O.fillText("39",-56,34),O.fillText("1",56,34)});{let[O,$]=k(958,726),[ht,Tt]=k(1006,632);r(J,new _n(ht-O,Tt-$),n({map:b,roughness:.5}),(O+ht)/2,($+Tt)/2,.0148)}j(p(1046,598,1088,750),.02,_,.012),j(p(1053,606,1081,742),.05,T,.03,.005),j(p(1062,616,1072,732),.006,A,.08,.001);for(let O=0;O<20;O++)for(let $ of[1057,1077])j(p($-3.2,621.32+O*5.412,$+3.2,623.85+O*5.412),.006,E,.081,0);await t();for(let O of[J,st])fd(O,[T,C,_,A,E]);await Yi(t,f,[T,C,A,R]);let V=dc[0]+k(1067,674)[0]-K-Z,Q=dc[1]-m(1067,674)[1],tt=d.position.z-L.position.z+.132*.5+.087,it=-Math.atan2(tt,V),z=Math.hypot(V,tt);await t();let rt=-1.26;return L.pose=(O,$=0)=>{let ht=it+(rt-it)*O+(-.3-rt)*$,Tt=z+(K-z)*O;J.rotation.y=ht,J.scale.x=Tt/K,st.position.set(Tt*Math.cos(ht),Q*(1-O),-Tt*Math.sin(ht)),st.rotation.y=-Math.PI+Math.PI/2*O+(Math.PI/2-.3)*$},L.pose(0),L}async function md(i,{pause:t,canvasTexture:e,standard:n,physical:s,add:r,place:o}){let a=77,l=()=>(a=a*16807%2147483647)/2147483647;await t();let c=(b,V)=>[(b-144)/33.28,8.777-V/34.17],h=(b,V)=>[(b-151)/34.8,8.185-(V-10)/35.3],d=(b,V)=>{b.beginPath(),V.forEach(([Q,tt],it)=>it?b.lineTo(Q,tt):b.moveTo(Q,tt)),b.closePath()},f=(b,V,Q="#a89f93")=>{b.save(),d(b,V),b.clip();let tt=V.map(ht=>ht[0]),it=V.map(ht=>ht[1]),z=Math.min(...tt),rt=Math.min(...it),O=Math.max(...tt)-z,$=Math.max(...it)-rt;b.fillStyle=Q,b.fillRect(z,rt,O,$);for(let ht=0;ht<O*$*1.6;ht++)b.fillStyle=ht%2?"#d8d0c455":"#5e574e55",b.fillRect(z+l()*O,rt+l()*$,.7,.7);b.restore()},m=(b,V,Q)=>Array.from({length:28},(it,z)=>[b+Math.cos(z/28*Math.PI*2)*Q,V+Math.sin(z/28*Math.PI*2)*Q]),p=(b,V,Q,tt,it=4)=>[[b+it,V],[Q-it,V],[Q,V+it],[Q,tt-it],[Q-it,tt],[b+it,tt],[b,tt-it],[b,V+it]],y=new Le;y.rotation.y=Math.PI,i.add(y),await t();let x=(b,V=.32)=>b.flatMap(([Q,tt],it)=>{let z=b.at(it-1),rt=b[(it+1)%b.length],O=Math.hypot(z[0]-Q,z[1]-tt),$=Math.hypot(rt[0]-Q,rt[1]-tt),ht=Math.min(O*V,$*V,5),Tt=[Q+(z[0]-Q)/O*ht,tt+(z[1]-tt)/O*ht],re=[Q+(rt[0]-Q)/$*ht,tt+(rt[1]-tt)/$*ht];return[0,.33,.67,1].map(Ut=>[0,1].map(jt=>(1-Ut)**2*Tt[jt]+2*Ut*(1-Ut)*[Q,tt][jt]+Ut*Ut*re[jt]))}),g=(b,V)=>[(b-276)/62.5,8.185-(V-58)/62.5],v=(b,V,Q,tt,it,z=12)=>Array.from({length:z+1},(rt,O)=>{let $=tt+(it-tt)*O/z;return[b+Math.cos($)*Q,V+Math.sin($)*Q]}),R=[[118,191],[160,191],[183,350],...v(163,367,20,-.11,Math.PI-.13)];await t();let T=e(524*5,579*5,b=>{b.scale(5,5),b.save(),b.beginPath(),b.rect(0,0,262,579),b.clip(),b.translate(-12,-11),b.fillStyle="#b3b5b9",b.fillRect(12,11,262,579);for(let it=0;it<9e3;it++)b.fillStyle=it%2?"#ffffff14":"#00000012",b.fillRect(12+l()*262,11+l()*579,1.6,.7);b.fillStyle="#1b1c1f",b.fillRect(12,11,262,20),b.fillRect(12,11,15,579),b.fillRect(260,11,14,579),b.fillRect(12,574,262,16);for(let it=0;it<46;it++)b.fillStyle=it%3?"#3a3c40":"#c79a45",b.fillRect(it%2?19:262,30+l()*530,5,4+l()*9);let V=(it,z=2.4)=>{b.lineJoin="round",b.lineWidth=z+1.6,b.strokeStyle="#6f727899",b.save(),b.translate(.9,1.2),d(b,it),b.stroke(),b.restore(),b.lineWidth=z,b.strokeStyle="#dfe1e4",d(b,it),b.stroke()};V(R,2),b.fillStyle="#c3c5cb",d(b,[[76,190],[112,190],[114,380],[164,432],[206,476],[166,496],[76,404]]),b.fill(),V([[76,190],[112,190],[114,380],[206,476],[166,496],[76,404]],1.2),b.fillStyle="#cfd1d6",d(b,[[150,115],[176,115],[196,146],[196,181],[110,181],[110,115]]),b.fill(),V(p(40,98,82,124),1.4),V(p(40,126,84,167),1.4),V(p(232,67,246,92),1),V(p(224,98,246,118),1),f(b,p(47,102,74,121,2),"#c3beb0"),f(b,[[90,112],[97,112],[97,181],[90,181]]),f(b,[[110,107],[204,106],[205,163],[246,163],[240,179],[197,179],[197,146],[177,115],[110,114]]),f(b,p(81,220,110,246,1),"#c9c4b2"),f(b,p(145,504,171,526,2),"#8c867d"),f(b,p(191,503,220,530,1),"#b3ab9d"),f(b,p(242,512,252,550,1),"#aaa294"),f(b,p(42,565,92,574,1),"#8a8171"),b.fillStyle="#985838",d(b,x([[107,99],[145,94],[160,181],[117,181]])),b.fill();let Q=b.createLinearGradient(108,106,160,180);Q.addColorStop(0,"#e4ae90"),Q.addColorStop(.55,"#bd7959"),Q.addColorStop(1,"#da9977"),b.fillStyle=Q,d(b,x([[108,100],[144,95],[159,180],[118,180]])),b.fill(),f(b,[[109,102],[201,102],[201,117],[185,117],[177,110],[109,110]],"#a89f93");for(let it of[[94,494,237,501],[160,507,208,545],[199,541,234,572],[56,514,92,553]])V(p(...it),1);for(let[it,z]of[[24,341],[24,361],[24,382],[24,404],[26,443],[26,474]])b.fillStyle="#08090b",b.beginPath(),b.roundRect(it,z,6,13,2),b.fill();b.fillStyle="#f0f1f2",d(b,p(211,126,246,159,2)),b.fill(),b.fillStyle="#16181b";for(let it=0;it<21;it++)for(let z=0;z<21;z++){let rt=($,ht)=>$>=0&&$<7&&ht>=0&&ht<7&&($%6===0||ht%6===0||$>1&&$<5&&ht>1&&ht<5),O=it<8&&z<8||it>12&&z<8||it<8&&z>12;(rt(it,z)||rt(20-it,z)||rt(it,20-z)||!O&&l()>.5)&&b.fillRect(217+it*1.1,131+z*1.1,1.12,1.12)}b.fillStyle="#e9ebee",b.font="600 7px system-ui",b.globalAlpha=.55,b.fillText("K11A  MW2 M4",101,88),b.globalAlpha=1;for(let[it,z]of[[34,45],[213,34],[253,48],[165,70],[207,65],[92,103],[128,179],[244,181],[134,508],[28,511],[256,508],[102,565],[250,565],[253,105]])b.fillStyle="#d5d7da",b.beginPath(),b.arc(it,z,5,0,7),b.fill(),b.strokeStyle="#7d8085",b.lineWidth=.8,b.stroke(),b.fillStyle="#0c0d0f",b.beginPath(),b.arc(it,z,2.3,0,7),b.fill();b.fillStyle="#121316",d(b,p(163,24,198,60)),b.fill(),d(b,p(187,532,233,571)),b.fill(),d(b,p(126,562,178,582)),b.fill();for(let[it,z]of[[101,42],[101,55],[34,154],[34,166],[236,36],[254,92],[254,113],[254,160],[24,545]])b.fillStyle="#c4902f",b.fillRect(it,z,8,7);b.restore(),b.save(),b.beginPath(),b.rect(262,0,262,579),b.clip(),b.translate(242,-11),b.fillStyle="#b4b6ba",b.fillRect(20,11,262,579);for(let it=0;it<9e3;it++)b.fillStyle=it%2?"#ffffff12":"#00000010",b.fillRect(20+l()*262,11+l()*579,1.6,.7);let tt=(it,z)=>{for(let[rt,O,$]of[[.7,1.8,"#7a7d8399"],[0,1,"#dcdee1"]])b.save(),b.translate(rt,rt),b.lineWidth=O,b.strokeStyle=$,b.lineJoin="round",b.beginPath(),it.forEach(([ht,Tt],re)=>re?b.lineTo(ht,Tt):b.moveTo(ht,Tt)),z&&b.closePath(),b.stroke(),b.restore()};tt([[98,442],[101,462],[118,465],[128,472],[160,474],[190,470],[196,462],[198,436],[255,435],[262,445],[262,500]]),tt([[45,474],[92,474],[100,483],[158,483],[160,478],[178,478],[181,486],[200,486],[204,494],[262,494]]),tt([[40,499],[255,499]]),tt(p(90,545,216,557,3),!0),f(b,p(91,533,123,541,1),"#9d968b"),f(b,p(44,536,56,556,2),"#8f887d"),b.fillStyle="#5d6270",b.font="600 8px system-ui",b.textAlign="center",b.save(),b.translate(146,428),b.rotate(Math.PI/2),b.fillText("8  8",0,0),b.restore();for(let[it,z]of[[45,508],[269,512],[266,562],[119,551],[152,550]])b.fillStyle="#d5d7da",b.beginPath(),b.arc(it,z,4,0,7),b.fill(),b.strokeStyle="#7d8085",b.lineWidth=.8,b.stroke(),b.fillStyle="#0c0d0f",b.beginPath(),b.arc(it,z,1.8,0,7),b.fill();b.restore()});await t();let C=[m(144,43,7),m(221.5,88.5,9),[[47,451],[50,448],[75,448],[83,455],[92,458],[93,480],[90,483],[50,483],[47,480]],[[195,439],[198,437],[245,436],[249,440],[249,461],[246,464],[198,464],[195,461]],[[206,480],[250,480],[252,492],[207,493]],[[42,503],[60,503],[60,515],[54,523],[53,543],[41,546],[39,520]],m(111.5,509,8),[[222,510],[235,510],[236,531],[224,529]],[[173,501],[187,501],[186,508],[175,508]],p(241,505,262,552,1)],A=Lt(p(22,24,266,575,23),c,.049,.005,C);dn(A,c,[12,11,274,590]);{let{position:b,normal:V,uv:Q}=A.attributes;for(let tt=0;tt<b.count;tt++)V.getZ(tt)<-.5?Q.setXY(tt,(393-b.getX(tt)*34.8)/524,1-((8.185-b.getY(tt))*35.3-1)/579):Q.setX(tt,Q.getX(tt)/2)}r(y,A,n({map:T,roughness:.5,metalness:.62,studio:.4}),0,0,-.218);let _=s({color:789776,roughness:.34,metalness:.4,clearcoat:.8,clearcoatRoughness:.1,studio:.16}),E=n({color:12172224,roughness:.45,metalness:.85,studio:.5}),B=n({color:1381914,roughness:.55,metalness:.1}),I=n({color:13208162,roughness:.42,metalness:1,studio:.5});for(let b of[R,[[142,419],[165,441],[142,463],[119,441]]])r(y,Lt(b,c,.008,.001),_,0,0,-.169);await t();let L=(b,V,Q,tt,it=.16,z=E)=>r(y,Lt([[b,V],[Q,V],[Q,tt],[b,tt]],c,it,.008),z,0,0,-.17);await t(),L(33,186,42,189,.14),L(52.5,186,80,189,.14),L(121,186,245,189,.14),L(27,493,185,497,.137),L(232,493,260,497,.137),L(28,245,31,493),L(260,194,263,493),L(120,24,124,58,.08),L(158,24,161,62,.08),L(124,57,206,60,.08),L(50,48,98,52.5,.12,B),L(50,91,98,95.5,.12,B),L(50,48,54.5,95,.12,B),L(94,48,98.5,95,.12,B),r(y,Lt(p(56,55,93,89,2),c,.03,.006),I,0,0,-.169),await t();for(let b of["J6201","J6202"]){let{x:V,y:Q,w:tt,h:it}=o(b),z=b==="J6201",rt=z?-.04:-.034;r(y,new Ne(tt+.025,it+.026,.161+rt),B,V,Q,(rt-.177)/2);for(let O of z?[-.23,.23]:[.2])for(let $ of z?[-.4,.4]:[0])r(y,new Ne(z?.085:.115,.078,.008),I,V+O*tt,Q+$*it,rt-.004)}await Yi(t,y,[E,B,_,I]),await t();let Z=(b,V)=>{let[Q,tt]=c(b,V);return[151-Q*34.8,10+(8.185-tt)*35.3]},F=C.map(b=>b.map(([V,Q])=>Z(V,Q))),k=new Le;i.add(k);let J=(b,V,Q=.207,tt=[])=>r(k,Lt(b,h,.008,.001,tt),V,0,0,Q);await t(),J([...v(54,52,29,Math.PI,Math.PI*1.5),...v(248,52,29,-Math.PI/2,0),[277,188],[256,188],[256,39],[198,39],[194,54],[188,59],[50,59],[50,252],[25,252]],I,.207,[m(...Z(144,43),13)]),J([[198,41],[250,41],[250,399],[52,399],[52,99],[70,98],[78,95],[84,87],[85,61],[145,61],[146,71],[151,76],[156,71],[157,61],[189,61],[196,55]],_,.209);let st=e(780,260,b=>{b.scale(5,5),b.translate(-82,-500),b.fillStyle="#e8b400",b.fillRect(82,500,156,52),b.fillStyle="#f7efcf";for(let[V,Q]of[[89,[512]],[101,[512]],[95,[523]],[105,[523]],[115,[523]],[125,[523]],[140,[512,521,534]],[161,[512,521,534]],[178,[534]],[192,[534]],[204,[512,520,527,534]],[216,[512,520,527,534]],[227,[512,520,527,534]]])for(let tt of Q)b.beginPath(),b.arc(V,tt,1.9,0,7),b.fill()}),[K,j]=Z(111.5,509);r(k,dn(Lt([[82,505],[104,505],[105,516],[122.5,516],[123,504],[172,504],...v(K,j,11,Math.PI*1.2,Math.PI*-.2,14),[198,506],[236,506],[236,539],[210,539],[208,541],[126,541],[126,531],[90,531],[88,520]],h,.008,.001),h,[82,500,238,552]),n({map:st,roughness:.45,metalness:.3}),0,0,.209),J([[60,544],[89,544],[89,558],[217,558],[217,544],[242,544],[246,556],[262,565],[262,579],[52,579]],_,.209);for(let[b,V]of[[183,568],[200,567]])J(m(b,V,4),I,.218);await t(),r(k,Lt(m(...Z(144,43),13),h,.02,.004,[m(...Z(144,43),7)]),E,0,0,.204),await Yi(t,k,[I,_,E])}var t5=i=>{let t=i(256,256,e=>{let n=e.createRadialGradient(108,96,8,128,128,150);n.addColorStop(0,"rgba(226,238,246,.92)"),n.addColorStop(.55,"rgba(158,180,196,.8)"),n.addColorStop(1,"rgba(84,102,118,.78)"),e.clearRect(0,0,256,256),e.fillStyle=n,e.fillRect(0,0,256,256),e.fillStyle="rgba(255,255,255,.3)",e.beginPath(),e.moveTo(60,256),e.lineTo(150,0),e.lineTo(186,0),e.lineTo(96,256),e.fill()});return new ti({map:t,transparent:!0,blending:os,premultipliedAlpha:!0,toneMapped:!1})};function gd(i,{canvasTexture:t,standard:e,add:n,grain:s,window:r}){let o=t5(t),a=new Le;a.rotation.y=Math.PI,a.position.z=.31,a.scale.z=.16,a.visible=!1,i.add(a);let l=(V,Q)=>[(V-309)/75,(625-Q)/75],c=(V,Q,tt,it,z,rt=8)=>Array.from({length:rt+1},(O,$)=>{let ht=Math.PI*(it+(z-it)*$/rt);return[V+tt*Math.cos(ht),Q+tt*Math.sin(ht)]}),h=(V,Q,tt,it,z,rt=8)=>[...c(V+z,Q+z,z,1,1.5,rt),...c(tt-z,Q+z,z,1.5,2,rt),...c(tt-z,it-z,z,0,.5,rt),...c(V+z,it-z,z,.5,1,rt)],d=(V,Q,tt=11.5)=>c(V,Q,tt,0,1.9,19),f=(V,Q,tt,it,z=[],rt=.002)=>n(a,Lt(V,l,it,rt,z),Q,0,0,tt),m=e({color:1383200,roughness:.75,studio:.2}),p=e({color:11585229,roughness:.52,metalness:.24}),y=t(620,1250,V=>{V.fillStyle="#293335",V.fillRect(0,0,620,1250),V.strokeStyle="#11171b",V.lineWidth=9,V.beginPath(),V.roundRect(48,35,522,1180,39),V.stroke(),V.save(),V.translate(455,550),V.rotate(Math.PI/2),V.font="500 24px monospace",V.fillStyle="#a9bdc4",V.fillText("BN11AM11WH",0,0);let Q=23;for(let tt=0;tt<16;tt++)for(let it=0;it<16;it++)Q=Q*16807%2147483647,Q%2&&V.fillRect(215+tt*3,-13+it*3,2,2);V.restore(),V.fillStyle="#202629";for(let[tt,it,z,rt]of[[60,56,66,111],[62,1128,79,77],[526,1102,35,56]])V.beginPath(),V.roundRect(tt,it,z,rt,6),V.fill()}),x=(V,Q,tt)=>{let it=309-r.x*75,z=625-r.y*75;return h(it-V*37.5,z-Q*37.5,it+V*37.5,z+Q*37.5,tt*75,22)},g=x(r.w,r.h,r.r),v=h(42,30,575,1220,55);n(a,dn(Lt(v,l,.009,0,[g]),l,[0,0,620,1250]),e({map:y,roughness:.78,studio:.2})),f(h(39,27,578,1223,58),m,.005,.022,[h(52,41,565,1209,41)],0);let R=[105,181,273,364].map(V=>d(217,V));for(let V of[455,546,637,728,819,910])for(let Q of[194,339])R.push(d(Q,V));let T=e({color:3161410,roughness:.93,map:s,studio:.15});f([[141,48],[305,48],[305,395],[385,395],[385,922],[137,922],[137,425],[107,425],[107,178],[141,178]],T,.01,.038,R,0),f(we(137,922,481,1071),e({color:5594443,roughness:.81,bumpMap:s,bumpScale:.4}),.01,.033,[194,340,432].map(V=>d(V,1003)),.003),f(h(312,36,554,390,75,22),p,.01,.028,[g],0);let C=new Le;C.userData.part="cam",a.add(C);let A=(V,Q,tt)=>c(V,Q,tt,0,1.97,64),_=e({color:3421754,roughness:.5,studio:.4}),E=e({color:4606286,roughness:.46,studio:.45}),B=e({color:1776671,roughness:.9,studio:.15}),I=e({color:11843774,roughness:.26,metalness:.9,studio:.8}),L=(V,Q,tt,it,z=[],rt=.002)=>n(C,Lt(V,l,it,rt,z),Q,0,0,tt);L(x(2.74,4.25,.915),_,.004,.061,[],0),L(x(2.74,4.25,.915),I,.004,.074,[x(2.66,4.17,.875)],0),L(h(412,72,519,352,45),E,.065,.014,[],0);for(let[V,Q,tt]of[["main",42,!1],["wide",30,!0],["macro",30,!1]]){let[it,z]=Ji[V],rt=309-it*75,O=625-z*75,$=Tt=>tt?A(rt,O,Tt):h(rt-Tt,O-Tt,rt+Tt,O+Tt,9),ht=Q*(tt?.7:V==="main"?.55:.53);L($(Q),B,.08,.018,[A(rt,O,ht)],0),n(C,dn(Lt(c(rt,O,ht+1,0,2,40),l,.004,0),l,[rt-ht,O-ht,rt+ht,O+ht]),o,0,0,.086),L($(Q+5),E,.078,.086,[$(Q)],.003);for(let Tt of[-1,1])for(let re of[-.57,.57]){let Ut=Q+4,jt=re*Q;L(we(rt+jt-4,O+Tt*Ut-3,rt+jt+4,O+Tt*Ut+3),_,.16,.045),tt||L(we(rt+Tt*Ut-3,O+jt-4,rt+Tt*Ut+3,O+jt+4),_,.16,.045)}}let[Z,F]=Ji.mic,k=309-Z*75,J=625-F*75;L(we(k-12,J-12,k+12,J+12),B,.08,.038,[A(k,J,6)],0);let[st,K]=Ji.flash,j=309-st*75,b=625-K*75;return L(h(j-20,b-31,j+20,b+55,6),E,.065,.04,[h(j-12,b-24,j+12,b+46,10)],0),n(C,dn(Lt(h(j-10,b-21,j+10,b+21,9),l,.004,0),l,[j-10,b-21,j+10,b+21]),o,0,0,.086),L(A(j,b+33,8),_,.067,.018,[],0),fd(a,[m,p,T,_,E,B,I]),a}function xd(i,t,e,n,s,r,o=s){let c=t/2-1.05,h=e/2-1.05,d=-.31,f=.27,m=.1,p=Math.asin(m/1.05),y=(L,Z)=>[L,Z],x=[],g=(L,Z,F,k)=>Array.from({length:26},(J,st)=>{let K=st<13?1:-1,j=(st%13/12-.5)*Math.PI;return[L+K*((F-k)/2+k*.5*Math.cos(j)),Z+K*k*.5*Math.sin(j)]}),v=(L,Z=.145,F=.015)=>L.map(k=>g(k,F,Z,Z)),R=[g(-.03,.015,.93,.29),g(-1.962,.015,1.478,.262),...v([.82],.11,.035),...v([1.67,1.94,2.21,2.47,2.74])],T=[...v([-1.32,-1.05,-.78]),...v([.7,.96]),...v([1.22],.16)],C=[g(3.4,.05,2.136,.244),g(.94,.05,1.468,.246)];for(let L of[-1,1]){let Z=(F,k)=>Lt(we(-F,d,F,f),y,.116,.006,k).rotateX(Math.PI/2);x.push(Z(c+m,L<0?R:T).translate(0,L<0?-e/2+.116:e/2,0)),x.push(Z(h,L>0?C:[]).rotateZ(Math.PI/2).translate(L>0?t/2-.116:-t/2,0,0));for(let F of[-1,1]){let k=J=>Array.from({length:33},(st,K)=>{let j=K/32*(Math.PI/2-p);return[L*(c+J*Math.cos(j)),F*(h+J*Math.sin(j))]});x.push(cc(Lt([...k(1.05),...k(1.05-.116).reverse()],y,f-d,.006).translate(0,0,d),.5))}}r(i,ah(x),n);for(let[L,Z,F]of[[1.35,2.205,-1],[.16,.82,-1],[.78,-1.05,1],[.5,.83,1]])r(i,new Ne(L,.012,.19),s,Z,F*(e/2-.116-.006),.02);let A=new Le;A.name="portMouth",i.add(A);let _=s.clone();_.color.set(329224),_.roughness=.9,_.metalness=0;let E=s.clone();E.color.set(1381914),E.roughness=.62,E.metalness=0;let B=(L,Z,F)=>Lt(L,y,Z,.002,F).rotateX(Math.PI/2);r(A,B(g(-.03,.015,.95,.31),.03),_,0,-e/2+.37,0),r(A,B(g(-.03,.015,.95,.31),.36,[g(-.03,.015,.9,.262)]),E,0,-e/2+.4,0),r(A,new Ne(.66,.3,.066),E,-.03,-e/2+.23,.015);let I=r(i,new $e(.078,.078,.05,28),o,1.22,e/2-.035,.015);I.name="irWindow"}function _d(i,t,{canvasTexture:e,standard:n,physical:s,add:r,slab:o}){let a=new Le,l=n({color:3487547,roughness:.4,metalness:.9,studio:.8}),c=n({color:1052947,roughness:.7}),h=n({color:12106432,roughness:.36,metalness:1,studio:.6});i.add(a);let d=(m,p,y)=>{let x=r(a,o(.21,p,.1,.13,.045,6),y,t/2+.05,m,.05);x.rotation.y=Math.PI/2};d(3.4,2.1,l);for(let m of[-1,1])r(a,o(.16,.2,.03,.16,.02,2),c,t/2-.13,3.4+m*.75,.12),r(a,o(.1,.3,.03,.1,.02,2),c,t/2-.09,3.4+m*.67,.1);let f=new Set(a.children);d(.94,1.43,s({color:2369323,roughness:.55,metalness:.3,clearcoat:.5,clearcoatRoughness:.3,studio:.7})),r(a,o(.09,1.36,.02,.19,.01,2),h,t/2-.11,.94,.145),r(a,o(.05,.3,.01,.2,.006,1),c,t/2-.165,.94,.15);for(let m of a.children)f.has(m)||(m.userData.part="powerKey");return a}var e5=i=>async t=>{for(let e=0;;e++)try{return await i.loadAsync(t)}catch(n){if(e===2)throw n;await new Promise(s=>setTimeout(s,500*(e+1)))}},xc=performance.now(),bd=()=>globalThis.scheduler?.yield?.()??new Promise(i=>setTimeout(i)),wn=async()=>{performance.now()-xc>12&&(await bd(),xc=performance.now())},n5=i=>{let t=i.getContext(),e=[],n=()=>{for(;e.length&&t.getSyncParameter(e[0].sync,t.SYNC_STATUS)===t.SIGNALED;){let{sync:r,at:o}=e.shift();t.deleteSync(r),o&&(s.lag=performance.now()-o,s.done++)}},s={lag:0,done:0,sent(){let r=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),r&&e.push({sync:r,at:performance.now()})},pause(){for(let r of e)r.at=0},ready(){return n(),!e.length||e.length<2&&e[0].at&&performance.now()-e[0].at<50},async idle(){this.sent();let r=e.at(-1);for(;n(),e.includes(r)&&!t.isContextLost();)await new Promise(o=>setTimeout(o,8));xc=performance.now()}};return document.addEventListener("visibilitychange",()=>s.pause()),s},yd=new WeakMap,vd=async(i,t,e,n,s=[])=>{let r=yd.get(i)??yd.set(i,new Set).get(i),o=[],a=l=>{if(!s.includes(l)){for(let c of[l.material].flat())if(c){let h=l.geometry?.attributes??{},d=[c.uuid,l.isInstancedMesh&&1,l.instanceColor&&1,l.receiveShadow&&1,h.color&&1,h.tangent&&1,h.uv1&&1,l.isPoints&&1].join();if(!r.has(d)){r.add(d),o.push(l);break}}for(let c of l.children)a(c)}};a(t);for(let l of o){let{children:c}=l;l.children=[],i.compile(l,n,e),l.children=c,await wn()}for(let l of i.info.programs){for(;!l.isReady();)await new Promise(c=>setTimeout(c,8));l.getUniforms(),l.getAttributes(),await wn()}},xh=async(i,t)=>{let e=await e5({loadAsync:async s=>{let r=await fetch(s);if(!r.ok)throw new Error(`${r.status} ${s}`);return r.blob()}})(i);if(t){let s=await createImageBitmap(e),r=document.createElement("canvas");r.width=s.width,r.height=s.height;let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0),s.close(),t(o),e=r}let n=new Pn(await createImageBitmap(e,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}));return n.flipY=!1,n.colorSpace=Fn,n.needsUpdate=!0,n},gc=()=>new Date().toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}),Md=i=>xh(new URL("img/screen-home.webp",i).href,t=>{t.fillStyle="#fff",t.font='400 59px "Google Sans", Roboto, "Segoe UI", system-ui, sans-serif',t.fillText(gc(),104,284)}),i5=i=>{let t=gc();setInterval(()=>{gc()!==t&&(t=gc(),i())},6e4)},Ln=7.64,qn=16.37;var mc=Hs.clamp,li=Hs.lerp,Br=Hs.smoothstep,_h=7,cs=()=>((_h=_h*16807%2147483647)-1)/2147483646,ci=(i,t,e,n=new yi)=>{let s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n},s5=(i,t,e)=>{let n=new yi,s=-i/2,r=-t/2,o=.05;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,5.75),n.bezierCurveTo(s,5.3,s+o,5.25,s+o,4.8),n.lineTo(s+o,.2),n.bezierCurveTo(s+o,-.25,s,-.3,s,-.75),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n},qs=(i,t,e,n,s,r=5,o,a)=>{let l=(a?s5:ci)(i-s*2,t-s*2,Math.max(e-s,.01));o&&l.holes.push(new Vi(ci(o.w,o.h,o.r).getPoints(14).map(p=>p.set(p.x+o.x,p.y+o.y))));let c=Math.min(s,n/2-.001),h=new Ms(l,{depth:n-c*2,bevelEnabled:s>0,bevelSize:s,bevelThickness:c,bevelSegments:r,curveSegments:i<3?i<1?5:14:r>5?40:20});if(h.translate(0,0,c-n),o){let p=h.attributes.position;for(let y=0;y<p.count;y++){let x=p.getX(y)-o.x,g=p.getY(y)-o.y,v=Math.abs(x)-o.w/2+o.r,R=Math.abs(g)-o.h/2+o.r;if(!(Math.abs(x)>o.w/2||Math.abs(g)>o.h/2))if(v>0&&R>0){let T=Math.hypot(v,R);T<o.r&&p.setXY(y,o.x+Math.sign(x)*(o.w/2-o.r+v/T*o.r),o.y+Math.sign(g)*(o.h/2-o.r+R/T*o.r))}else v>R?p.setX(y,o.x+Math.sign(x)*o.w/2):p.setY(y,o.y+Math.sign(g)*o.h/2)}}if(r<4)return h;let d=cc(h,.75),f=d.attributes.position,m=d.attributes.normal;for(let p=0;p<f.count;p+=3){let y=f.getZ(p);if(Math.abs(f.getZ(p+1)-y)<1e-5&&Math.abs(f.getZ(p+2)-y)<1e-5)for(let x=0;x<3;x++)m.setXYZ(p+x,0,0,y>-n/2?1:-1)}return d},ai=(i,t,e)=>{let n=document.createElement("canvas"),s=innerWidth<860&&Math.max(i,t)>700?.5:1;n.width=Math.round(i*s),n.height=Math.round(t*s);let r=n.getContext("2d",{willReadFrequently:!0});r.scale(s,s),e(r,i,t);let o=new ho(n);return o.colorSpace=Fn,o.anisotropy=8,o},hn=(i,t,e,n=0,s=0,r=0)=>{let o=new Sn(t,e);return o.position.set(n,s,r),i.add(o),o};function r5(i){let t=new Mr;t.background=new ge(131846);let e=(r,o,a,l,c,h,d,f=.5)=>{hn(t,new _n(r,o),new Hn({side:In,transparent:!0,blending:Bs,depthWrite:!1,uniforms:{c:{value:new ge(a).multiplyScalar(l)},s:{value:f}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 c; uniform float s; void main(){ vec2 d = smoothstep(vec2(0.), vec2(s), min(v, 1. - v)); gl_FragColor = vec4(c * d.x * d.y, 1.); }"}),c,h,d).lookAt(0,0,0)};e(7,34,15988479,12.24,-20,3,1),e(4,34,16777215,23.4,20,4,-3),e(30,9,16777215,9.36,0,22,2),e(9,26,16767446,11.52,13,-4,-18),e(8,26,13228287,10.8,-14,5,-18),e(12,44,15331071,3.2,-15,6,19,1),e(16,12,16771556,1.5,12,-12,20,1),e(9,9,16777215,3.4,8,15,18,1);let n=new Ur(i),s=n.fromScene(t,.025).texture;return n.dispose(),s}var o5=`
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
  return c; }`,a5=i=>{let t={value:+(i.userData.studio??1)};return i.onBeforeCompile=e=>{e.uniforms.STUDIO=t,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float STUDIO;
`+o5).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float sf = pow(1. - saturate(dot(geometryNormal, geometryViewDir)), 5.);
        reflectedLight.directSpecular += studio(reflect(-geometryViewDir, geometryNormal), geometryPosition, material.roughness) * mix(material.specularColorBlended, vec3(1.), sf * (1. - material.roughness)) * STUDIO;
        #ifdef USE_CLEARCOAT
          float cf = pow(1. - saturate(dot(geometryClearcoatNormal, geometryViewDir)), 5.);
          clearcoatSpecularDirect += studio(reflect(-geometryViewDir, geometryClearcoatNormal), geometryPosition, material.clearcoatRoughness) * mix(.045, 1., cf) * STUDIO;
        #endif
      }`)},i.customProgramCacheKey=()=>"lit",i},l5=()=>new Hn({uniforms:{from:{value:null},to:{value:null},mixing:{value:0},power:{value:1}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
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
      float hole = length((v - vec2(.5, .9775)) * vec2(${(Ln-.58).toFixed(3)}, ${(qn-.66).toFixed(3)}));
      c *= smoothstep(.135, .15, hole);
      gl_FragColor = vec4(c * power, 1.);
      #include <colorspace_fragment>
    }`});async function c5(i,t){let e=new Le,n={},s=(N,{studio:at,...et})=>{let yt=new N({envMap:i,...et});return at&&(yt.userData.studio=at),a5(yt)},r=N=>s(wo,N),o=N=>s(rs,N),a=(N,at,et)=>{let yt=ai(N,N,at);return yt.colorSpace="",yt.wrapS=yt.wrapT=ys,yt.repeat.set(et,et),yt},l=a(256,N=>{let at=N.createImageData(256,256);for(let et=0;et<65536;et++){let yt=118+cs()*26;at.data.set([yt,yt,yt,255],et*4)}N.putImageData(at,0,0)},2.2),c=a(512,N=>{N.fillStyle="#8c8c8c",N.fillRect(0,0,512,512);for(let at=0;at<2600;at++){let et=110+cs()*70|0;N.fillStyle=`rgba(${et},${et},${et},.35)`,N.fillRect(cs()*512,cs()*512,30+cs()*190,.8)}},.6),h=r({color:658449,roughness:.2,metalness:.35,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.8,studio:.6}),d=r({color:460810,roughness:1,specularIntensity:0,metalness:0,clearcoat:1,clearcoatRoughness:.008,envMapIntensity:.9,studio:1}),f=o({color:3816254,roughness:.34,metalness:1,envMapIntensity:.9,studio:.8}),m=o({color:2303533,roughness:.36,metalness:1,envMapIntensity:1.3}),p=o({color:14212582,roughness:.12,metalness:1,envMapIntensity:1.3}),y=o({color:724242,roughness:.75,metalness:.1}),x=N=>{let at=n[N]=new Le;return e.add(at),at};await wn();let g=x("front");hn(g,qs(Ln-.06,qn-.06,1,.12,.05,4),h,0,0,.39);let v=Ln-.58,R=qn-.66,T=new vi(ci(v,R,.74),20),C=T.attributes.position,A=T.attributes.uv;for(let N=0;N<C.count;N++)A.setXY(N,C.getX(N)/v+.5,C.getY(N)/R+.5);let _=l5();hn(g,T,_,0,-.02,.393),await wn(),hn(g,new vi(ci(Ln-.2,qn-.2,.92),20),r({color:0,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.02,studio:.16,blending:Bs,transparent:!0,depthWrite:!1,envMapIntensity:.07}),0,0,.396),hn(g,new _i(.14,48),new ti({map:ai(160,160,N=>{let at=(et,yt,gt=80,Bt=80)=>{N.beginPath(),N.arc(gt,Bt,et,0,7),N.fillStyle=yt,N.fill()};at(80,"#4b4e54"),at(71,"#17181b"),at(62,"#040506"),at(44,"#0b1418"),at(30,"#0c2a2e"),at(16,"#040a0c");for(let[et,yt,gt,Bt]of[[70,70,17,"#5fd8cf"],[92,93,14,"#2f8f86"]]){let Dt=N.createRadialGradient(et,yt,1,et,yt,gt);Dt.addColorStop(0,Bt),Dt.addColorStop(1,Bt+"00"),at(gt,Dt,et,yt)}})}),0,R*.4775-.02,.3965);for(let[N,at,et]of[[.17,.27,2631720],[.27,.38,4671045],[.38,.4,1447446]]){let yt=ci(Ln-N,qn-N,1.02-N/2);yt.holes.push(ci(Ln-at,qn-at,1.02-at/2)),hn(g,new vi(yt,32),o({color:4934475,roughness:.3,metalness:1,studio:.7,emissive:et}),0,0,.3962)}hn(g,qs(2.67,.045,.022,.01,0),y,0,qn/2-.13,.397),await wn(),n.panelTail=await pd(g,{pause:wn,canvasTexture:ai,standard:o,physical:r,add:hn}),await wn();let E=x("frame");xd(E,Ln,qn,f,y,hn),await wn(),n.keys=_d(E,Ln,{canvasTexture:ai,standard:o,physical:r,add:hn,slab:qs});for(let N of[qn/2-2.1,-qn/2+2.1])for(let at of[-1,1])hn(E,new Ne(.02,.1,.4),y,at*(Ln/2-.003),N,.05);await wn();let B=x("inside"),I=x("cover"),L=n.seat=new Le;B.rotation.y=I.rotation.y=L.rotation.y=Math.PI,L.position.z=.1,E.add(L);let{points:Z,tray:F,poseSpeaker:k,component:J,place:st,hit:K,hitAntenna:j,makeOption:b,volumeFlat:V}=await dd(B,I,L,{pause:wn,canvasTexture:ai,physical:r,standard:o,add:hn,slab:qs,grain:l,brushed:c,art:t});await wn(),await md(E,{pause:wn,canvasTexture:ai,standard:o,physical:r,add:hn,place:st}),B.scale.z=I.scale.z=L.scale.z=.5,await wn();let Q=x("back");Q.rotation.y=Math.PI;let tt={x:-1.715,y:5.454,w:2.8,h:4.31,r:.945};hn(Q,qs(Ln-.05,qn-.05,1.02,.08,.063,10,tt,!0),d,0,0,.39),hn(Q,new _n(Ln,qn),o({map:t.back,transparent:!0,depthWrite:!1,roughness:.3,metalness:.35,color:16777215,emissive:2764083,emissiveMap:t.back,polygonOffset:!0,polygonOffsetFactor:-2}),0,0,.3925),await wn(),n.liner=gd(Q,{canvasTexture:ai,standard:o,add:hn,grain:l,window:tt});let it=new Le;it.position.set(tt.x,tt.y,.385),Q.add(it),n.cam=wi("cameraBlock",it);let z=(N,at)=>[(N-274.5)/120.4,(345-at)/120.4],rt=N=>[Ji[N][0]-it.position.x,Ji[N][1]-it.position.y],O=(N,at)=>ai(64,512,(et,yt,gt)=>{let Bt=et.createLinearGradient(0,0,yt*.6,gt);Bt.addColorStop(0,N),Bt.addColorStop(.42,at),Bt.addColorStop(1,at),et.fillStyle=Bt,et.fillRect(0,0,yt,gt)}),$=(N,at,et)=>{let yt=N.attributes.position;for(let gt=0;gt<yt.count;gt++)N.attributes.uv.setXY(gt,yt.getX(gt)/at+.5,yt.getY(gt)/et+.5);return N},ht=(N,at)=>r({map:N,roughness:1,specularIntensity:0,clearcoat:1,clearcoatRoughness:.008,envMapIntensity:.7,studio:at}),Tt=(N,at,et,yt,gt)=>{let Bt=ci(N,at,et);return Bt.holes.push(ci(N-yt*2,at-yt*2,et-yt)),new Sn(new vi(Bt,48),o({color:gt,roughness:.3,metalness:1,studio:.7}))},re=(N,at,et,yt,gt,Bt,Dt,pe,ie,xe,G)=>{hn(it,$(qs(N,at,et,yt,gt,8),N,at),ht(Bt,xe),Dt,pe,ie);let Be=Tt(N-gt*.7,at-gt*.7,et-gt*.35,.026,G);Be.position.set(Dt,pe,ie+.0012),it.add(Be)};re(2.77,4.28,.93,.148,.03,O("#33353a","#0a0b0d"),0,0,.075,.3,10461864),re(1.71,4.04,.855,.1,.04,O("#2c2e32","#070809"),...z(231,343.5),.15,.14,10461864),await wn();let Ut=ai(128,1024,(N,at,et)=>{N.translate(at/2,et/2),N.rotate(-Math.PI/2),N.textBaseline="middle",N.fillStyle="#eceef1";let yt=(gt,Bt,Dt,pe)=>{N.font=`${Bt} 78px "Segoe UI", Roboto, system-ui, sans-serif`,N.save(),N.translate(Dt,0),N.scale(pe/N.measureText(gt).width,1),N.fillText(gt,0,0),N.restore()};yt("48MP",600,-500,261),yt("AI TRIPLE CAMERA",400,-192,678)});hn(it,new _n(.262,2.1),new ti({map:Ut,transparent:!0}),...z(388,409),.077),hn(it,new vi(ci(.3,.88,.15),24),new ti({color:131587}),rt("flash")[0],rt("flash")[1]-.13,.0765),n.flash=hn(it,$(new vi(ci(.2,.53,.1),24),.2,.53),new ti({map:ai(96,256,(N,at,et)=>{N.fillStyle="#e4dccb",N.fillRect(0,0,at,et);let yt=N.createRadialGradient(at/2,et*.52,2,at/2,et*.52,et*.36);yt.addColorStop(0,"#ffc266"),yt.addColorStop(.45,"#f0c98b"),yt.addColorStop(1,"#e8e1d200"),N.fillStyle=yt,N.fillRect(0,0,at,et),N.strokeStyle="#a8987a66",N.lineWidth=2;for(let gt=1;gt<14;gt++)N.beginPath(),N.arc(at/2,et*.52,gt*9,0,7),N.stroke()})}),...rt("flash"),.0772),await wn();let jt=(N,at,et,yt=!1)=>{let gt=new Le;gt.position.set(...rt(N),.151),it.add(gt);let Bt=ai(N==="wide"?192:448,N==="wide"?192:448,(Dt,pe)=>{let ie=pe/2,xe=(G,Be,_e)=>{let Pe=Dt.createLinearGradient(ie-G*ie*.6,ie-G*ie*.8,ie+G*ie*.6,ie+G*ie*.8);Pe.addColorStop(0,Be),Pe.addColorStop(.52,_e),Pe.addColorStop(1,Be),Dt.beginPath(),Dt.arc(ie,ie,G*ie,0,Math.PI*2),Dt.fillStyle=Pe,Dt.fill()};xe(1,"#4b4c50","#16171a"),xe(.95,"#0c0c0e","#030405"),xe(et*1.9,"#404145","#16171a"),xe(et*1.64,"#101113","#020203"),xe(et*1.38,"#232529","#08090a"),xe(et*1.17,"#030406","#090a0b"),mh(Dt,ie,ie,et*ie)});return hn(gt,new _i(at,80),ht(Bt,.045),0,0,.002),yt&&hn(gt,new So(at-.026,at,96),o({color:15922165,roughness:.28,metalness:.9,envMapIntensity:1.4,emissive:10132898,emissiveIntensity:.52}),0,0,.004),gt};n.main=jt("main",.71,.29,!0),await wn(),n.wide=jt("wide",.27,.48),n.macro=jt("macro",.699,.26),await wn();let Ae=new Le;return Ae.position.set(...rt("mic"),.151),it.add(Ae),hn(Ae,new _i(.262,64),ht(ai(384,384,(N,at)=>{let et=at/2;N.fillStyle="#0b0c0e",N.fillRect(0,0,at,at);let yt=N.createLinearGradient(0,0,at,at);yt.addColorStop(0,"#34363a"),yt.addColorStop(1,"#0a0b0c"),N.fillStyle=yt,N.beginPath(),N.arc(et,et,et,0,7),N.fill(),N.fillStyle="#0c0d0f",N.beginPath(),N.arc(et,et,et*.94,0,7),N.fill(),N.strokeStyle="#26282c",N.lineWidth=5,N.beginPath(),N.arc(et,et,et*.6,0,7),N.stroke(),N.save(),N.beginPath(),N.arc(et,et,et*.43,0,7),N.clip(),N.fillStyle="#3b3d42",N.fillRect(0,0,at,at),N.fillStyle="#050506";for(let gt=0;gt<24;gt++)for(let Bt=0;Bt<27;Bt++)N.beginPath(),N.arc(gt*17+Bt%2*8.5,Bt*15,6.6,0,7),N.fill();N.restore()}),.2),0,0,.002),n.tray=F,n.spread=(N,at=1)=>{let et=(G,Be)=>Br(N,G,Be),yt=et(.06,.86),gt=et(.32,.94),Bt=et(.34,1),Dt=et(.36,1),pe=et(.5,1);for(let[G,Be,_e]of[["front",gt,pe],["frame",gt,pe],["inside",gt,Dt],["cover",yt,Dt],["back",yt,Dt]]){let[Pe,wt,Xe]=Xs.layers[G];n[G].position.set(Pe*at*_e,wt*_e,Xe*Be)}n.cover.position.z-=.165*(1-Bt),n.inside.scale.z=n.cover.scale.z=n.seat.scale.z=.5+.5*Bt;let ie=n.inside.getObjectByName("simCap");ie.position.z=li(-.1,.05,Bt),ie.scale.z=li(2.1,1,Bt);let xe=gt<.02;n.frame.getObjectByName("portMouth").visible=xe,n.inside.getObjectByName("usbPort").visible=!xe,n.keys.position.x=et(.35,.95)*1.15,n.tray.position.y=hd(F).y-2.12*et(.04,.2),n.back.rotation.y=Math.PI-.2*Dt,n.liner.visible=n.panelTail.visible=N>.002,n.panelTail.pose(et(.2,.34),et(.6,.94)),k(Bt)},{phone:e,parts:n,display:_,poseSpeaker:k,component:J,place:st,hit:K,hitAntenna:j,makeOption:b,volumeFlat:V,points:{...Z,volume:[n.keys,Ln/2+.1,3.4,0],finger:[n.keys,Ln/2+.1,.94,0],panel:[g,Ln/2-.5,6.2,.2],main:[it,...rt("main"),.17],wide:[it,...rt("wide"),.17],macro:[it,...rt("macro"),.17],mic:[it,...rt("mic"),.17]}}}var h5=i=>{let t=new on,e=new Float32Array(i*3),n=new Float32Array(i);_h=5;for(let o=0;o<i;o++)e[o*3]=(cs()-.5)*62,e[o*3+1]=(cs()-.5)*34,e[o*3+2]=(cs()-.6)*36,n[o]=cs();t.setAttribute("position",new Rn(e,3)),t.setAttribute("k",new Rn(n,1));let s=new Hn({transparent:!0,depthWrite:!1,blending:Bs,uniforms:{time:{value:0},heat:{value:0},size:{value:1}},vertexShader:`attribute float k; uniform float time, heat, size; varying float o; varying float w; void main(){ vec3 p = position; float t = time * (.25 + k * .5) * (1. + heat * 1.6);
      p.y = mod(p.y + t + 17., 34.) - 17.; p.x += sin(time * .22 + k * 40.) * 1.4; p.z += cos(time * .17 + k * 23.); vec4 q = modelViewMatrix * vec4(p,1.);
      o = (.22 + .78 * pow(.5 + .5 * sin(time * (.6 + k) + k * 90.), 2.)) * smoothstep(17., 11., abs(p.y)); w = k; gl_PointSize = size * (18. + 46. * k * k) * (1. + heat * .5) / -q.z * 2.2; gl_Position = projectionMatrix * q; }`,fragmentShader:`uniform float heat; varying float o, w; void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, 0., d); a = a * a * a + smoothstep(.12, 0., d) * .6;
      vec3 c = mix(mix(vec3(.62,.7,.9), vec3(1.,.42,.44), step(.45, w)), vec3(1.,.5,.26), heat * .75); gl_FragColor = vec4(c, a * o * (.22 + heat * .3)); }`}),r=new lo(t,s);return r.frustumCulled=!1,r},u5=()=>new Sn(new _n(64,64),new Hn({transparent:!0,depthWrite:!1,uniforms:{color:{value:new ge(16734819)},power:{value:.3}},vertexShader:"varying vec2 v; void main(){ v = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 color; uniform float power; float h(vec2 p){ return fract(sin(dot(p, vec2(12.98,78.23))) * 43758.5); } void main(){ float d = length(v) * 2.; float a = pow(max(1. - d, 0.), 2.4) * power; gl_FragColor = vec4(color, a + (h(gl_FragCoord.xy) - .5) / 200.); }"})),f5=()=>{let i=new Le;for(let t=0;t<6;t++){let e=ci(Ln+.1,qn+.1,1.1);e.holes.push(ci(Ln,qn,1.05)),i.add(new Sn(new vi(e,24),new ti({transparent:!0,depthWrite:!1,side:In})))}return i},Es=20,d5=i=>{let t=new xi(qs(.42,1,.2,.42,.06,3).translate(0,.5,.21),new rs({color:16777215,roughness:.38,metalness:.1,envMap:i,envMapIntensity:.3,transparent:!0}),Es*2),e=new ge;for(let n=0;n<Es*2;n++)t.setColorAt(n,e.setHSL(li(.985,.64,n%Es/(Es-1)),.9,.6));return t.frustumCulled=!1,t},p5=Math.PI*2,yh={main:[{open:0,screen:"home",heat:0,bars:0,halo:.13,color:9279923},{open:0,screen:"thermal",heat:1,bars:0,halo:.13,color:11569792},{open:0,screen:"thermal",heat:0,bars:0,halo:.13,color:8362664},{open:0,screen:"dolby",heat:0,bars:1,halo:.13,color:9146564},{open:1,screen:"home",heat:0,bars:0,halo:.13,color:9279923}],tools:[{open:1,screen:"home",heat:0,bars:0,halo:.13,color:9279923}]},m5={main:{2:["main","macro","mic","wide"],4:["soc","battery","motor","speaker","sim","panel","volume","finger","antenna","usb"]},tools:{0:["soc","battery"]}},g5=()=>{for(let i in yh)yh[i].forEach((t,e)=>{let[n,s,r,...o]=Xs.views[i][e];Object.assign(t,{x:n,y:s,d:r,r:o})})};g5();var Sd=async(i,t,e)=>{let n=new Set,s=0;t.traverse(r=>{for(let o of[r.material].flat())if(o)for(let a of Object.values(o))a?.isTexture&&a.image&&!a.isRenderTargetTexture&&a.mapping!==306&&n.add(a)});for(let r of n)i.initTexture(r),s+=(r.image.width??0)*(r.image.height??0),s>16e5?(s=0,await e.idle()):await wn();await e.idle()};async function U8(i,t,e){let n=i.querySelector("canvas"),s=i.dataset.scene,r=yh[s],o=matchMedia("(prefers-reduced-motion: reduce)"),a=new oc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});a.debug.checkShaderErrors=!1;let l=n5(a);a.toneMapping=Io,a.toneMappingExposure=1.05;let c=new Mr,h=new On(28,1,1,140),d={};await bd(),xc=performance.now();let f=r5(a);await l.idle(),await Promise.all(["battery","back"].map(async W=>{let xt=d[W]=await xh(`${e}img/part-${W}.webp`);xt.anisotropy=a.capabilities.getMaxAnisotropy()}));let{phone:m,parts:p,display:y,points:x,poseSpeaker:g}=await c5(f,d),v=new Le;v.add(m),c.add(v);let R=s==="main"?new Le().add(m.clone(!0)):null;if(R){let W=R.children[0],xt=Object.keys(p).filter(ut=>p[ut].parent===m).map(ut=>[ut,m.children.indexOf(p[ut])]);for(let[ut,bt]of xt.sort((At,pt)=>pt[1]-At[1]))(ut==="inside"||ut==="cover")&&W.remove(W.children[bt]);c.add(R)}let T=new Er(16777215,1.5);T.position.set(-15,17,24),c.add(T,T.target),innerWidth>=860&&(a.shadowMap.enabled=!0,a.shadowMap.autoUpdate=!1,a.shadowMap.type=Os,T.castShadow=!0,T.shadow.mapSize.set(2048,2048),T.shadow.bias=-6e-4,T.shadow.normalBias=.02,T.shadow.radius=5,Object.assign(T.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:4,far:70}),m.traverse(W=>{W.isMesh&&!W.material.transparent&&W.material!==y&&(W.castShadow=W.receiveShadow=!0)}));let C=new Ro(15922687,0,60,1.7);C.position.set(4,5,17),c.add(C);let A=new Er(16770272,1.2);A.position.set(14,-4,-14),c.add(A);let _=u5(),E=h5(innerWidth<760?60:130),B=d5(f),I=f5();_.position.z=-14,c.add(_,E,B,I);let L={};for(let W of s==="main"?["home","thermal","dolby"]:["home"])L[W]=W==="home"?await Md(e):await xh(`${e}img/screen-${W}.webp`),L[W].anisotropy=a.capabilities.getMaxAnisotropy();let Z=[...i.querySelectorAll("[data-point]")],F=0,k=0,J=!1,st=1,K=1,j=()=>{F=i.clientWidth,k=i.clientHeight,J=F<860&&innerHeight>innerWidth*.8,x.battery[2]=J?-1.65:-4.7;for(let W of Z)W.dataset.point==="motor"&&W.classList.toggle("low",J);st=Math.min(devicePixelRatio,J?1.5:2),K=J?1:2/st,st*=b,a.setPixelRatio(st),a.setSize(F,k,!1),h.aspect=F/k,h.updateProjectionMatrix(),E.material.uniforms.size.value=st*k/900,V=!1},b=1,V=!1,Q=!1,tt=null,it=()=>{if(tt!==null)return tt;if(!t.length)return 0;let W=innerHeight/2,xt=0,ut=t.map(bt=>{let At=bt.getBoundingClientRect();return At.top+At.height/2-W});for(let bt=0;bt<ut.length-1;bt++)ut[bt]<=0&&(xt=bt+mc(-ut[bt]/(ut[bt+1]-ut[bt]),0,1));return xt},z={x:0,y:0,vx:0,on:!1,px:0},rt={x:0,y:0,sx:0,sy:0};addEventListener("pointermove",W=>{W.pointerType==="mouse"&&(rt.x=W.clientX/innerWidth-.5,rt.y=W.clientY/innerHeight-.5),z.on&&(z.vx=(W.clientX-z.px)*.008,z.x+=z.vx,z.px=W.clientX)});let O=i.closest(".journey")??i.parentElement;O.addEventListener("pointerdown",W=>{W.target.closest("a, button, p, h1, h2, input, .panel")||(z.on=!0,z.px=W.clientX,O.classList.add("dragging"))});for(let W of["pointerup","pointercancel"])addEventListener(W,()=>{z.on=!1,O.classList.remove("dragging")});let $={at:it(),speed:0,from:"home",to:"home",mixing:1},ht=new ge,Tt=new ge,re=new H,Ut=new fn,jt=(W,xt)=>{y.uniforms[W].value=L[xt]};jt("from","home"),jt("to","home");let Ae=null,N=(W,xt)=>{let ut=o.matches||Q||!1,bt=it(),At=ut?1:1-Math.exp(-xt*6.5);if(ut||!xt)$.at=bt,$.speed=0;else for(let He=0;He<4;He++){let je=xt/4;$.speed+=(200*(bt-$.at)-2*.8*Math.sqrt(200)*$.speed)*je,$.at+=$.speed*je}$.at=mc($.at,0,r.length-1);let pt=Math.min(Math.floor($.at),r.length-1),mt=r[pt],It=r[Math.min(pt+1,r.length-1)],Jt=Br($.at-pt,.16,.84),U=He=>li(mt[He],It[He],Jt),dt=ut?0:W,Ct=J?1:0,Rt=U("open"),Ft=li(1.42,Math.max(1.78,.84/h.aspect),Rt),Vt=U("d")*(J?Ft:Math.max(1,1.5/h.aspect)),le=Math.tan(Hs.degToRad(14))*Vt,Mt=le*h.aspect;h.position.z=Vt,rt.sx=li(rt.sx,ut?0:rt.x,At*.5),rt.sy=li(rt.sy,ut?0:rt.y,At*.5),z.on||(z.x+=z.vx,z.vx*=Math.exp(-xt*3),z.x*=Math.exp(-xt*1.1)),v.position.set(J?-1.67*Rt:U("x")*Mt,U("y")*(J?.9:1)+Ct*le*.36+Math.sin(dt*.8)*.16,0);let Ce=Math.sin(Jt*Math.PI);if(v.rotation.set(li(mt.r[0],It.r[0],Jt)+rt.sy*.22+Math.sin(dt*.55)*.02,li(mt.r[1],It.r[1],Jt)+0+rt.sx*.4+z.x+Math.sin(dt*.42)*.05,li(mt.r[2],It.r[2],Jt)+Ce*.1),v.position.z=Ce*2.2,R){let He=Br($.at,.04,.62);R.visible=He<1,R.position.set(J?3.4:v.position.x-5.6+He*2,v.position.y+1.1+He*26,-5.5-He*6),R.rotation.set(.06+rt.sy*.16,Math.PI-.42+rt.sx*.3+z.x*.6+He*1.6,.2+Math.sin(dt*.5+1)*.015)}p.spread(Rt,J?.84:1),p.inside.visible=p.cover.visible=p.seat.visible=Rt>.002,a.shadowMap.needsUpdate=Rt>.002,T.target.position.copy(v.position),T.position.set(v.position.x-15,v.position.y+17,24),C.intensity=Rt*300;let Kt=(Jt>.5?It:mt).screen;Kt!==$.to&&($.from=$.mixing>.5?$.to:$.from,jt("from",$.from),$.to=Kt,jt("to",Kt),$.mixing=ut?1:0),$.mixing=Math.min(1,$.mixing+xt*1.25),y.uniforms.mixing.value=$.mixing;let zt=U("heat");E.material.uniforms.time.value=dt,E.material.uniforms.heat.value=zt,_.position.x=v.position.x*1.2,_.position.y=Ct*le*.36,_.material.uniforms.power.value=U("halo")*(1+Math.sin(dt*.9)*.06),_.material.uniforms.color.value.copy(ht.set(mt.color).lerp(Tt.set(It.color),Jt)),I.visible=zt>.01,I.visible&&(I.position.copy(v.position),I.rotation.copy(v.rotation),I.children.forEach((He,je)=>{let qe=(je/6+dt*.09)%1;He.scale.set(1+qe*.85,1+qe*.4,1),He.position.z=-.6-qe*5,He.material.opacity=zt*Math.sin(Math.min(qe*5,1)*Math.PI/2)*Math.pow(1-qe,1.6)*.75,He.material.color.setHSL((li(.085,-.015,qe)+1)%1,1,li(.68,.56,qe))}));let Me=$.at-pt,nn=Math.max(mt.bars*(1-Br(Me,.08,.3)),It.bars*Br(Me,.68,.95));if(B.visible=nn>.01,B.material.opacity=Math.min(1,nn*1.6),B.visible){B.position.copy(v.position),B.rotation.y=v.rotation.y-p5;for(let He=0;He<Es*2;He++){let je=He%Es,qe=He<Es?1:-1,Dn=je/(Es-1),Ti=Math.pow(.5+.5*Math.sin(dt*3.6),6)*Math.exp(-Dn*4)*2.2,hs=(.5+Ti+(1.1+Math.sin(dt*(1.6+Dn*2.3)+je*1.7)*.9)*(1.1-Dn*.45)+Math.sin(dt*5.1+je*2.9)*.28)*nn;Ut.position.set(qe*(Ln/2+1),(Dn-.5)*(qn-1.4),-.2),Ut.rotation.set(0,0,qe>0?-Math.PI/2:Math.PI/2),Ut.scale.set(1,Math.max(hs,.02),1),Ut.updateMatrix(),B.setMatrixAt(He,Ut.matrix)}B.instanceMatrix.needsUpdate=!0}if(a.render(c,h),tt!==null)return;let yn=Math.round($.at),Ys=m5[s][yn]??[],Zi=mc(1-Math.abs($.at-yn)*5,0,1)*(1-Br(Math.abs(z.x),.08,.38));for(let He of Z){let je=Ys.includes(He.dataset.point)&&Zi>0&&!(J&&He.dataset.wide!==void 0);if(je){let[qe,Dn,Ti,hs]=x[He.dataset.point],[Js,Ai,Zs]=Xs.labels[He.dataset.point]??[0,0,0];qe.localToWorld(re.set(Dn+Js,Ti+Ai,hs+Zs)).project(h),He.style.transform=`translate(${((re.x+1)/2*F).toFixed(1)}px, ${((1-re.y)/2*k).toFixed(1)}px)`}He.style.opacity=je?Zi:0}},at=!1,et=0,yt=0,gt=0,Bt=0,Dt=0,pe=0,ie=!1,xe=!0,G="",Be=0,_e=1,Pe=!1,wt=null,Xe=()=>{let W={...$};tt=wt++,wt===r.length&&(wt=null),a.setViewport(0,0,32,32),a.setScissor(0,0,32,32),a.setScissorTest(!0),N(gt,0),a.setScissorTest(!1),a.setViewport(0,0,F,k),tt=null,Object.assign($,W),jt("from",$.from),jt("to",$.to)},ae=W=>{et=0,at&&xe&&!document.hidden&&(et=requestAnimationFrame(ae));let xt=l.done;if(!l.ready())return;l.done!==xt&&(Dt=l.lag>90?Dt+1:0,Bt=l.lag>40?Bt+1:Math.max(0,Bt-.5),pe=l.lag<20?pe+1:0,Q?Pe&&l.lag<60?(Q=Pe=!1,b=1,Dt=0,j()):Dt>3&&!Pe&&l.lag>250&&b>.35&&(Dt=0,b=_e=.35,j()):Dt>3?(Dt=0,Q=!0,b=_e=.5,j()):Bt>12&&b>.75?(Bt=0,b=b>1?1:.75,ie=!0,j()):pe>40&&!ie&&(ie=!0,K>1&&(b=K,j())));let ut=Q&&[it().toFixed(3),rt.x.toFixed(2),rt.y.toFixed(2),z.x.toFixed(3),F,k,$.mixing].join();if(Q&&ut===G&&wt===null){if(yt=W,Pe||W-Be<400)return;Pe=!0,b=1,j(),N(gt,0),l.sent();return}Pe&&(Pe=!1,b=_e,j()),Be=W;let bt=(W-yt)/1e3,At=mc(bt,0,.05);if(yt=W,gt+=At,wt!==null&&(Xe(),Q)){l.sent();return}N(gt,At||.016),l.sent(),G=ut},ce=()=>{at&&!et&&xe&&!document.hidden&&(l.pause(),yt=performance.now(),et=requestAnimationFrame(ae))};new IntersectionObserver(W=>{xe=W[0].isIntersecting,ce()},{rootMargin:"80px"}).observe(i),document.addEventListener("visibilitychange",ce),new ResizeObserver(()=>{j(),at&&N(gt,0)}).observe(i),n.addEventListener("webglcontextlost",W=>{W.preventDefault(),at=!1,document.documentElement.classList.remove("has3d","ready")}),n.addEventListener("webglcontextrestored",()=>{document.documentElement.classList.add("has3d","ready"),at=!0,j(),N(gt,0),ce()}),j();for(let W of[...Object.values(L),...Object.values(d)])a.initTexture(W),await l.idle();let P=[p.inside,p.cover,p.liner,B,I],S=s==="main"&&it()<.5;if(await vd(a,c,c,h,S?P:[]),S)for(let W of P)W.visible=!1;else await Sd(a,c,l);await l.idle(),at=!0,N(0,0),await l.idle(),document.documentElement.classList.add("ready"),ce(),await vd(a,c,c,h),await Sd(a,c,l),i5(async()=>{let W=L.home,xt=await Md(e);xt.anisotropy=W.anisotropy,L.home=xt,jt("from",$.from),jt("to",$.to),W.dispose(),G=""}),s==="main"&&(wt=1)}export{Pd as a,Id as b,Io as c,Hs as d,Et as e,Bi as f,H as g,Le as h,Mr as i,zi as j,Ue as k,on as l,mi as m,Ns as n,ti as o,Sn as p,Ya as q,s0 as r,_n as s,On as t,Er as u,u0 as v,d0 as w,m0 as x,x0 as y,oc as z,w8 as A,e5 as B,wn as C,n5 as D,vd as E,xh as F,Md as G,i5 as H,hn as I,r5 as J,c5 as K,Sd as L,U8 as M};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
