var Cd={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Td={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Su=0,g0=1,bu=2;var Ns=1,Cu=2,Er=3,gi=0,Mn=1,An=2,es=0,Rr=1,Fs=2,x0=3,_0=4,Tu=5;var Os=100,wu=101,Au=102,Eu=103,Ru=104,Pu=200,Iu=201,Lu=202,Du=203,v0=204,y0=205,Uu=206,Nu=207,Fu=208,Ou=209,Bu=210,zu=211,ku=212,Gu=213,Vu=214,Oa=0,Ba=1,za=2,hr=3,ka=4,Ga=5,Va=6,Ha=7,M0=0,Hu=1,Wu=2,Oi=0,S0=1,b0=2,C0=3,Io=4,T0=5,w0=6,A0=7;var E0=300,ns=301,ys=302,Lo=303,Do=304,ds=1e3,Ei=1001,Wa=1002,rn=1003,yl=1004;var R0=1005;var Bn=1006,Xu=1007;var Bs=1008;var Wn=1009,P0=1010,I0=1011,Pr=1012,Ml=1013,xi=1014,kn=1015,_i=1016,Sl=1017,bl=1018,zs=1020,L0=35902,D0=35899,U0=1021,N0=1022,vi=1023,Pi=1026,Bi=1027,Cl=1028,Tl=1029,Ms=1030,wl=1031;var Al=1033,Uo=33776,No=33777,Fo=33778,Oo=33779,El=35840,Rl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Ul=37496,Nl=37488,Fl=37489,Bo=37490,Ol=37491,Bl=37808,zl=37809,kl=37810,Gl=37811,Vl=37812,Hl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Jl=37818,Zl=37819,$l=37820,Kl=37821,Ql=36492,jl=36494,tc=36495,ec=36283,nc=36284,zo=36285,ic=36286;var eo=2300,Xa=2301,Ua=2302,Qc=2303,jc=2400,t0=2401,e0=2402;var qu=3200;var sc=0,Yu=1,is="",Tn="srgb",no="srgb-linear",io="linear",Ye="srgb";var Na=7680;var Ju=519,Zu=512,$u=513,Ku=514,F0=515,Qu=516,ju=517,O0=518,B0=519,tf=35044;var z0="300 es",ti=2e3,ur=2001;function wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ad={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ad.Float16Array=Float16Array);function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=fr("canvas");return i.style.display="block",i}var Lh={},dr=null;function k0(...i){let t="THREE."+i.shift();dr?dr("log",t,...i):console.log(t,...i)}function nf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Me(...i){i=nf(i);let t="THREE."+i.shift();if(dr)dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function be(...i){i=nf(i);let t="THREE."+i.shift();if(dr)dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){let t=i.join(" ");t in Lh||(Lh[t]=!0,Me(...i))}function sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rf={[Oa]:Oa,[za]:Va,[ka]:ka,[hr]:Ga,[Ba]:Ba,[Va]:za,[Ha]:Ha,[Ga]:hr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=1234567,Kr=Math.PI/180,pr=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function G0(i,t){return(i%t+t)%t}function Rd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pd(i,t,e){return i!==t?(e-i)/(t-i):0}function Qr(i,t,e){return(1-e)*i+e*t}function Id(i,t,e,n){return Qr(i,t,1-Math.exp(-e*n))}function Ld(i,t=1){return t-Math.abs(G0(i,t*2)-t)}function Dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Nd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fd(i,t){return i+Math.random()*(t-i)}function Od(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(Dh=i);let t=Dh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zd(i){return i*Kr}function kd(i){return i*pr}function Gd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Vd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:Me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function V0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function of(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=V0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=V0(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gs={DEG2RAD:Kr,RAD2DEG:pr,generateUUID:ks,clamp:De,euclideanModulo:G0,mapLinear:Rd,inverseLerp:Pd,lerp:Qr,damp:Id,pingpong:Ld,smoothstep:Dd,smootherstep:Ud,randInt:Nd,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:zd,radToDeg:kd,isPowerOfTwo:Gd,ceilPowerOfTwo:Vd,floorPowerOfTwo:ko,setQuaternionFromProperEuler:Hd,normalize:af,denormalize:of},wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],d=r[o+1],m=r[o+2],y=r[o+3];if(u!==y||l!==p||c!==d||h!==m){let g=l*p+c*d+h*m+u*y;g<0&&(p=-p,d=-d,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let M=Math.acos(g),R=Math.sin(M);x=Math.sin(x*M)/R,a=Math.sin(a*M)/R,l=l*x+p*a,c=c*x+d*a,h=h*x+m*a,u=u*x+y*a}else{l=l*x+p*a,c=c*x+d*a,h=h*x+m*a,u=u*x+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*p,t[e+1]=l*m+h*p+c*u-a*d,t[e+2]=c*m+h*d+a*p-l*u,t[e+3]=h*m-a*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new k,Uh=new Ii,Pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],m=n[8],y=s[0],g=s[3],x=s[6],M=s[1],R=s[4],v=s[7],E=s[2],b=s[5],_=s[8];return r[0]=o*y+a*M+l*E,r[3]=o*g+a*R+l*b,r[6]=o*x+a*v+l*_,r[1]=c*y+h*M+u*E,r[4]=c*g+h*R+u*b,r[7]=c*x+h*v+u*_,r[2]=p*y+d*M+m*E,r[5]=p*g+d*R+m*b,r[8]=p*x+d*v+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,m=e*u+n*p+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new Pe,Nh=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ye&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ye&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[no]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var ke=Wd();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Js,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=fr("canvas")),Js.width=t.width,Js.height=t.height;let s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($i(e[n]/255)*255):e[n]=$i(e[n]);return{data:e,width:t.width,height:t.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ec(s[o].image)):r.push(Ec(s[o]))}else r=Ec(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}var qd=0,Rc=new k,Ln=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=Bn,o=Bs,a=vi,l=Wn,c=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ks(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==E0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ds:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ds:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=E0;Ln.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=De(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,v=(d+1)/2,E=(x+1)/2,b=(h+p)/4,_=(u+y)/4,w=(m+g)/4;return R>v&&R>E?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=b/n,r=_/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-y)/M,this.z=(p-h)/M,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=De(this.x,t.x,e.x),this.y=De(this.y,t.y,e.y),this.z=De(this.z,t.z,e.z),this.w=De(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=De(this.x,t,e),this.y=De(this.y,t,e),this.z=De(this.z,t,e),this.w=De(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(De(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,p,d,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,p,d,m,y,g)}set(t,e,n,s,r,o,a,l,c,h,u,p,d,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=p,x[3]=d,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,m=c*h,y=c*u;e[0]=p+y*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,m=c*h,y=c*u;e[0]=p-y*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,d=o*u,m=a*h,y=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=p*c+y,e[1]=l*u,e[5]=y*c+p,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-p*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=p-y*u}else if(t.order==="XZY"){let p=o*l,d=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+y,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=y*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,Jd)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),cs.crossVectors(n,Yn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),cs.crossVectors(n,Yn)),cs.normalize(),na.crossVectors(Yn,cs),s[0]=cs.x,s[4]=na.x,s[8]=Yn.x,s[1]=cs.y,s[5]=na.y,s[9]=Yn.y,s[2]=cs.z,s[6]=na.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],m=n[2],y=n[6],g=n[10],x=n[14],M=n[3],R=n[7],v=n[11],E=n[15],b=s[0],_=s[4],w=s[8],F=s[12],I=s[1],B=s[5],K=s[9],D=s[13],W=s[2],Z=s[6],J=s[10],V=s[14],A=s[3],z=s[7],Y=s[11],tt=s[15];return r[0]=o*b+a*I+l*W+c*A,r[4]=o*_+a*B+l*Z+c*z,r[8]=o*w+a*K+l*J+c*Y,r[12]=o*F+a*D+l*V+c*tt,r[1]=h*b+u*I+p*W+d*A,r[5]=h*_+u*B+p*Z+d*z,r[9]=h*w+u*K+p*J+d*Y,r[13]=h*F+u*D+p*V+d*tt,r[2]=m*b+y*I+g*W+x*A,r[6]=m*_+y*B+g*Z+x*z,r[10]=m*w+y*K+g*J+x*Y,r[14]=m*F+y*D+g*V+x*tt,r[3]=M*b+R*I+v*W+E*A,r[7]=M*_+R*B+v*Z+E*z,r[11]=M*w+R*K+v*J+E*Y,r[15]=M*F+R*D+v*V+E*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],m=t[3],y=t[7],g=t[11],x=t[15],M=l*d-c*p,R=a*d-c*u,v=a*p-l*u,E=o*d-c*h,b=o*p-l*h,_=o*u-a*h;return e*(y*M-g*R+x*v)-n*(m*M-g*E+x*b)+s*(m*R-y*E+x*_)-r*(m*v-y*b+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],m=t[12],y=t[13],g=t[14],x=t[15],M=e*a-n*o,R=e*l-s*o,v=e*c-r*o,E=n*l-s*a,b=n*c-r*a,_=s*c-r*l,w=h*y-u*m,F=h*g-p*m,I=h*x-d*m,B=u*g-p*y,K=u*x-d*y,D=p*x-d*g,W=M*D-R*K+v*B+E*I-b*F+_*w;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/W;return t[0]=(a*D-l*K+c*B)*Z,t[1]=(s*K-n*D-r*B)*Z,t[2]=(y*_-g*b+x*E)*Z,t[3]=(p*b-u*_-d*E)*Z,t[4]=(l*I-o*D-c*F)*Z,t[5]=(e*D-s*I+r*F)*Z,t[6]=(g*v-m*_-x*R)*Z,t[7]=(h*_-p*v+d*R)*Z,t[8]=(o*K-a*I+c*w)*Z,t[9]=(n*I-e*K-r*w)*Z,t[10]=(m*b-y*v+x*M)*Z,t[11]=(u*v-h*b-d*M)*Z,t[12]=(a*F-o*B-l*w)*Z,t[13]=(e*B-n*F+s*w)*Z,t[14]=(y*R-m*E-g*M)*Z,t[15]=(h*E-u*R+p*M)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,m=r*u,y=o*h,g=o*u,x=a*u,M=l*c,R=l*h,v=l*u,E=n.x,b=n.y,_=n.z;return s[0]=(1-(y+x))*E,s[1]=(d+v)*E,s[2]=(m-R)*E,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(p+x))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(m+R)*_,s[9]=(g-M)*_,s[10]=(1-(p+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ai.copy(this);let c=1/o,h=1/a,u=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ti,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===ti)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ur)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===ti)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===ur)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zs=new k,ai=new Xe,Yd=new k(0,0,0),Jd=new k(1,1,1),cs=new k,na=new k,Yn=new k,Oh=new Xe,Bh=new Ii,Ki=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zd=0,zh=new k,$s=new Ii,Xi=new Xe,ia=new k,Hr=new k,$d=new k,Kd=new Ii,kh=new k(1,0,0),Gh=new k(0,1,0),Vh=new k(0,0,1),Hh={type:"added"},Qd={type:"removed"},Ks={type:"childadded",child:null},Pc={type:"childremoved",child:null},Ic=!0,Lc=!0,cn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Ki,n=new Ii,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Pe}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Lc,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Vh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Hr,ia,this.up):Xi.lookAt(ia,Hr,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Xi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lc=t}};cn.DEFAULT_UP=new k(0,1,0);var Ue=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ke.workingColorSpace){if(t=G0(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dc(o,r,t+1/3),this.g=Dc(o,r,t),this.b=Dc(o,r,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ke.workingToColorSpace(Pn.copy(this),t),Math.round(De(Pn.r*255,0,255))*65536+Math.round(De(Pn.g*255,0,255))*256+Math.round(De(Pn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Tn){ke.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Es),li.s===0&&(li.h=Es.h),Es.s===0&&(Es.h=li.h);let n=Qr(li.h,Es.h,e),s=Qr(li.s,Es.s,e),r=Qr(li.l,Es.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new ye;ye.NAMES=lf;var _r=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new k,qi=new k,Uc=new k,Yi=new k,Qs=new k,js=new k,Wh=new k,Nc=new k,Fc=new k,Oc=new k,Bc=new Ke,zc=new Ke,kc=new Ke,ro=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),qi.subVectors(n,e),Uc.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(qi),l=ci.dot(Uc),c=qi.dot(qi),h=qi.dot(Uc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,m=(o*h-a*l)*p;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Bc.setScalar(0),zc.setScalar(0),kc.setScalar(0),Bc.fromBufferAttribute(t,e),zc.fromBufferAttribute(t,n),kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Bc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),qi.subVectors(t,e),ci.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),ci.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,n),js.subVectors(r,n),Nc.subVectors(t,n);let l=Qs.dot(Nc),c=js.dot(Nc);if(l<=0&&c<=0)return e.copy(n);Fc.subVectors(t,s);let h=Qs.dot(Fc),u=js.dot(Fc);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Qs,o);Oc.subVectors(t,r);let d=Qs.dot(Oc),m=js.dot(Oc);if(m>=0&&d<=m)return e.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(js,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Wh.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Wh,a);let x=1/(g+y+p);return o=y*x,a=p*x,e.copy(n).addScaledVector(Qs,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wr),ra.subVectors(this.max,Wr),tr.subVectors(t.a,Wr),er.subVectors(t.b,Wr),nr.subVectors(t.c,Wr),!Gc(t1,tr,er,nr,ra)))return!1;hs.subVectors(er,tr),us.subVectors(nr,er),Rs.subVectors(tr,nr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Rs.z,Rs.y,hs.z,0,-hs.x,us.z,0,-us.x,Rs.z,0,-Rs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Rs.y,Rs.x,0];return Gc(e,tr,er,nr,ra)?(oa.crossVectors(hs,us),e=[oa.x,oa.y,oa.z],Gc(e,tr,er,nr,ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new k,new k,new k,new k,new k,new k,new k,new k],hi=new k,sa=new Li,tr=new k,er=new k,nr=new k,hs=new k,us=new k,Rs=new k,Wr=new k,ra=new k,oa=new k,Ps=new k,t1=[1,0,0,0,1,0,0,0,1];function Gc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var fn=new k,aa=new wt,e1=0,wn=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tf,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?V0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):of(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.array)}};var vr=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},n1=new Li,Xr=new k,Vc=new k,Di=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Vc)),this.expandByPoint(Xr.copy(t.center).sub(Vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},i1=0,jn=new Xe,Hc=new cn,ir=new k,Jn=new Li,qr=new Li,wi=new k,la=new k,ca=new k,tn=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wd(t)?yr:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,Jn.min),ca.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(la.addVectors(Jn.min,qr.min),ca.addVectors(Jn.max,qr.max),Jn.expandByPoint(la),Jn.expandByPoint(ca)):(Jn.expandByPoint(qr.min),Jn.expandByPoint(qr.max))}Jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wi.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),wi.add(ir)),s=Math.max(s,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)a[F]=new k,l[F]=new k;let h=new k,u=new k,p=new k,d=new wt,m=new wt,y=new wt,g=new k,x=new k;function M(F,I,B){c[F]=c[I]=c[B]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,I),p.fromBufferAttribute(n,B),d.fromBufferAttribute(r,F),m.fromBufferAttribute(r,I),y.fromBufferAttribute(r,B),u.sub(h),p.sub(h),m.sub(d),y.sub(d);let K=1/(m.x*y.y-y.x*m.y);isFinite(K)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(p,-m.y).multiplyScalar(K),x.copy(p).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(K),a[F].add(g),a[I].add(g),a[B].add(g),l[F].add(x),l[I].add(x),l[B].add(x))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let F=0,I=R.length;F<I;++F){let B=R[F],K=B.start,D=B.count;for(let W=K,Z=Math.min(t.count,K+D);W<Z;W+=3)M(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let v=new k,E=new k,b=new k,_=new k;function w(F){b.fromBufferAttribute(s,F),_.copy(b);let I=a[F];v.copy(I),v.sub(b.multiplyScalar(b.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),E.crossVectors(_,I);let K=E.dot(l[F])<0?-1:1;o.setXYZW(F,v.x,v.y,v.z,K)}for(let F=0,I=n.count;F<I;++F)c[F]&&w(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let p=0,d=t.count;p<d;p+=3){let m=t.getX(p+0),y=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wi.fromBufferAttribute(t,e),wi.normalize(),t.setXYZ(e,wi.x,wi.y,wi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let x=0;x<h;x++)p[m++]=c[d++]}return new wn(p,h,u)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wc=new k,s1=new k,r1=new Pe,ui=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wc.subVectors(n,e).cross(s1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r1.getNormalMatrix(t),s=this.coplanarPoint(Wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o1=0,Ui=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Rr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=v0,this.blendDst=y0,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zi=new k,Xc=new k,ha=new k,ua=new k,Ds=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xc.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),a=ua.dot(this.direction),l=-ua.dot(ha),c=ua.lengthSq(),h=Math.abs(1-o*o),u,p,d,m;if(h>0)if(u=o*l-a,p=o*a-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let y=1/h;u*=y,p*=y,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xc).addScaledVector(ha,p),d}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,d=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=n.x-o.x,M=n.y-o.y,R=n.z-o.z,v=Math.abs(l),E=Math.abs(c),b=Math.abs(h),_,w,F,I,B,K,D,W,Z,J,V,A;if(v>=E&&v>=b?(F=l,K=u,Z=m,A=x,l>=0?(_=c,w=h,I=p,B=d,D=y,W=g,J=M,V=R):(_=h,w=c,I=d,B=p,D=g,W=y,J=R,V=M)):E>=b?(F=c,K=p,Z=y,A=M,c>=0?(_=h,w=l,I=d,B=u,D=g,W=m,J=R,V=x):(_=l,w=h,I=u,B=d,D=m,W=g,J=x,V=R)):(F=h,K=d,Z=g,A=R,h>=0?(_=l,w=c,I=u,B=p,D=m,W=y,J=x,V=M):(_=c,w=l,I=p,B=u,D=y,W=m,J=M,V=x)),F===0)return null;let z=_/F,Y=w/F,tt=1/F,$=I-z*K,ct=B-Y*K,j=D-z*Z,L=W-Y*Z,nt=J-z*A,gt=V-Y*A,pt=nt*L-gt*j,Dt=$*gt-ct*nt,ue=j*ct-L*$;if(s){if(pt<0||Dt<0||ue<0)return null}else if((pt<0||Dt<0||ue<0)&&(pt>0||Dt>0||ue>0))return null;let re=pt+Dt+ue;if(re===0)return null;let fe=tt*(pt*K+Dt*Z+ue*A);return(re>0?fe<0:fe>0)?null:this.at(fe/re,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=M0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xh=new Xe,Is=new Ds,fa=new Di,qh=new k,da=new k,pa=new k,ma=new k,Yh=new k,Jh=new k,Zh=new k,ga=new wt,xa=new wt,_a=new wt,qc=new Ke,va=new Ke,$h=new k,ya=new k,gn=class extends cn{constructor(t=new tn,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){va.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(qc.fromBufferAttribute(o[c],e),a?va.addScaledVector(qc,u):va.addScaledVector(qc.sub(n),u))}n.add(va)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(fa.containsPoint(Is.origin)===!1&&(Is.intersectSphere(fa,qh)===null||Is.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Xh.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Xh),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],x=o[g.materialIndex],M=Math.max(g.start,d.start),R=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,E=R;v<E;v+=3){let b=a.getX(v),_=a.getX(v+1),w=a.getX(v+2);s=Ma(this,x,t,n,c,h,u,b,_,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=m,x=y;g<x;g+=3){let M=a.getX(g),R=a.getX(g+1),v=a.getX(g+2);s=Ma(this,o,t,n,c,h,u,M,R,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=p.length;m<y;m++){let g=p[m],x=o[g.materialIndex],M=Math.max(g.start,d.start),R=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,E=R;v<E;v+=3){let b=v,_=v+1,w=v+2;s=Ma(this,x,t,n,c,h,u,b,_,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,x=y;g<x;g+=3){let M=g,R=g+1,v=g+2;s=Ma(this,o,t,n,c,h,u,M,R,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function a1(i,t,e,n,s,r,o,a){let l;if(t.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;ya.copy(a),ya.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:i}}function Ma(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,da),i.getVertexAttribute("position",l,pa),i.getVertexAttribute("position",c,ma);let h=a1(i,t,e,n,da,pa,ma,$h);if(h){let u=new k;ro.getBarycoord($h,da,pa,ma,u),s&&(i.getVertexAttribute("uv",a,ga),i.getVertexAttribute("uv",l,xa),i.getVertexAttribute("uv",c,_a),h.uv=new wt().addScaledVector(ga,u.x).addScaledVector(xa,u.y).addScaledVector(_a,u.z)),r&&(i.getVertexAttribute("uv1",a,ga),i.getVertexAttribute("uv1",l,xa),i.getVertexAttribute("uv1",c,_a),h.uv1=new wt().addScaledVector(ga,u.x).addScaledVector(xa,u.y).addScaledVector(_a,u.z)),o&&(i.getVertexAttribute("normal",a,Yh),i.getVertexAttribute("normal",l,Jh),i.getVertexAttribute("normal",c,Zh),h.normal=new k().addScaledVector(Yh,u.x).addScaledVector(Jh,u.y).addScaledVector(Zh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new k,materialIndex:0};ro.getNormal(da,pa,ma,p.normal),h.face=p,h.barycoord=u}return h}var oo=class extends Ln{constructor(t=null,e=1,n=1,s,r,o,a,l,c=rn,h=rn,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new Xe,Kh=new Xe,Sa=[],Qh=new Li,l1=new Xe,Yr=new gn,Jr=new Di,di=class extends gn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Qh.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Jr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Kh.multiplyMatrices(n,sr),Yr.matrixWorld=Kh,Yr.raycast(t,Sa);for(let o=0,a=Sa.length;o<a;o++){let l=Sa[o];l.instanceId=r,l.object=this,e.push(l)}Sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,Cl,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new Di,c1=new wt(.5,.5),ba=new k,ps=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],m=r[8],y=r[9],g=r[10],x=r[11],M=r[12],R=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,x-m,E-M).normalize(),s[1].setComponents(c+o,d+h,x+m,E+M).normalize(),s[2].setComponents(c+a,d+u,x+y,E+R).normalize(),s[3].setComponents(c-a,d-u,x-y,E-R).normalize(),n)s[4].setComponents(l,p,g,v).normalize(),s[5].setComponents(c-l,d-p,x-g,E-v).normalize();else if(s[4].setComponents(c-l,d-p,x-g,E-v).normalize(),e===ti)s[5].setComponents(c+l,d+p,x+g,E+v).normalize();else if(e===ur)s[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=c1.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new Xe,Za=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(jh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $a=class extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ka=new k,Qa=new k,tu=new Xe,Zr=new Ds,Ca=new Di,Yc=new k,eu=new k,ja=class extends cn{constructor(t=new tn,e=new $a){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ka.fromBufferAttribute(e,s-1),Qa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ka.distanceTo(Qa);t.setAttribute("lineDistance",new Ne(n,1))}else Me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;tu.copy(s).invert(),Zr.copy(t.ray).applyMatrix4(tu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let x=h.getX(y),M=h.getX(y+1),R=Ta(this,t,Zr,l,x,M,y);R&&e.push(R)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(d),x=Ta(this,t,Zr,l,y,g,m-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let y=d,g=m-1;y<g;y+=c){let x=Ta(this,t,Zr,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=Ta(this,t,Zr,l,m-1,d,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ta(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ka.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ka,Qa,Yc,eu)>n)return;Yc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yc);if(!(c<t.near||c>t.far))return{distance:c,point:eu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var nu=new k,iu=new k,n0=class extends ja{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nu.fromBufferAttribute(e,s),iu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nu.distanceTo(iu);t.setAttribute("lineDistance",new Ne(n,1))}else Me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tl=class extends Ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},su=new Xe,i0=new Ds,wa=new Di,Aa=new k,ao=class extends cn{constructor(t=new tn,e=new tl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;su.copy(s).invert(),i0.copy(t.ray).applyMatrix4(su);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=p,y=d;m<y;m++){let g=c.getX(m);Aa.fromBufferAttribute(u,g),ru(Aa,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=p,y=d;m<y;m++)Aa.fromBufferAttribute(u,m),ru(Aa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ru(i,t,e,n,s,r,o){let a=i0.distanceSqToPoint(i);if(a<e){let l=new k;i0.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lo=class extends Ln{constructor(t=[],e=ns,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},co=class extends Ln{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Ln{constructor(t,e,n=xi,s,r,o,a=rn,l=rn,c,h=Pi,u=1){if(h!==Pi&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ho=class extends Qi{constructor(t,e=xi,n=ns,s,r,o=rn,a=rn,l,c=Pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},uo=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class i extends tn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function m(y,g,x,M,R,v,E,b,_,w,F){let I=v/_,B=E/w,K=v/2,D=E/2,W=b/2,Z=_+1,J=w+1,V=0,A=0,z=new k;for(let Y=0;Y<J;Y++){let tt=Y*B-D;for(let $=0;$<Z;$++){let ct=$*I-K;z[y]=ct*M,z[g]=tt*R,z[x]=W,c.push(z.x,z.y,z.z),z[y]=0,z[g]=0,z[x]=b>0?1:-1,h.push(z.x,z.y,z.z),u.push($/_),u.push(1-Y/w),V+=1}}for(let Y=0;Y<w;Y++)for(let tt=0;tt<_;tt++){let $=p+tt+Z*Y,ct=p+tt+Z*(Y+1),j=p+(tt+1)+Z*(Y+1),L=p+(tt+1)+Z*Y;l.push($,ct,L),l.push(ct,j,L),A+=6}a.addGroup(d,A,F),d+=A,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pi=class i extends tn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new wt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$e=class i extends tn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],m=0,y=[],g=n/2,x=0;M(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(d,2));function M(){let v=new k,E=new k,b=0,_=(e-t)/n;for(let w=0;w<=r;w++){let F=[],I=w/r,B=I*(e-t)+t;for(let K=0;K<=s;K++){let D=K/s,W=D*l+a,Z=Math.sin(W),J=Math.cos(W);E.x=B*Z,E.y=-I*n+g,E.z=B*J,u.push(E.x,E.y,E.z),v.set(Z,_,J).normalize(),p.push(v.x,v.y,v.z),d.push(D,1-I),F.push(m++)}y.push(F)}for(let w=0;w<s;w++)for(let F=0;F<r;F++){let I=y[F][w],B=y[F+1][w],K=y[F+1][w+1],D=y[F][w+1];(t>0||F!==0)&&(h.push(I,B,D),b+=3),(e>0||F!==r-1)&&(h.push(B,K,D),b+=3)}c.addGroup(x,b,0),x+=b}function R(v){let E=m,b=new wt,_=new k,w=0,F=v===!0?t:e,I=v===!0?1:-1;for(let K=1;K<=s;K++)u.push(0,g*I,0),p.push(0,I,0),d.push(.5,.5),m++;let B=m;for(let K=0;K<=s;K++){let W=K/s*l+a,Z=Math.cos(W),J=Math.sin(W);_.x=F*J,_.y=g*I,_.z=F*Z,u.push(_.x,_.y,_.z),p.push(0,I,0),b.x=Z*.5+.5,b.y=J*.5*I+.5,d.push(b.x,b.y),m++}for(let K=0;K<s;K++){let D=E+K,W=B+K;v===!0?h.push(W,W+1,D):h.push(W+1,W,D),w+=3}c.addGroup(x,w,v===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(o-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new wt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new Xe;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(De(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(De(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},el=class extends Sr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function H0(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ou=new k,au=new k,Jc=new H0,Zc=new H0,$c=new H0,ji=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(au.subVectors(s[0],s[1]).add(s[0]),c=au);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ou),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Jc.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,y,g),Zc.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,y,g),$c.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Zc.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),$c.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Jc.calc(l),Zc.calc(l),$c.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function h1(i,t){let e=1-i;return e*e*t}function u1(i,t){return 2*(1-i)*i*t}function f1(i,t){return i*i*t}function jr(i,t,e,n){return h1(i,t)+u1(i,e)+f1(i,n)}function d1(i,t){let e=1-i;return e*e*e*t}function p1(i,t){let e=1-i;return 3*e*e*i*t}function m1(i,t){return 3*(1-i)*i*i*t}function g1(i,t){return i*i*i*t}function to(i,t,e,n,s){return d1(i,t)+p1(i,e)+m1(i,n)+g1(i,s)}var fo=class extends $n{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends $n{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(t,s.x,r.x,o.x,a.x),to(t,s.y,r.y,o.y,a.y),to(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},po=class extends $n{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends $n{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends $n{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends $n{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,s.x,r.x,o.x),jr(t,s.y,r.y,o.y),jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(lu(a,l.x,c.x,h.x,u.x),lu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:ji,CubicBezierCurve:fo,CubicBezierCurve3:nl,EllipseCurve:Sr,LineCurve:po,LineCurve3:il,QuadraticBezierCurve:mo,QuadraticBezierCurve3:go,SplineCurve:xo}),rl=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ni=class extends rl{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new po(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new mo(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new fo(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Sr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mi=class extends Ni{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ni().fromJSON(s))}return this}};function x1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=S1(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let p=e;p<s;p+=e){let d=i[p],m=i[p+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return _o(r,o,e,a,l,c,0),o}function cf(i,t,e,n,s){let r;if(s===D1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=cu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=cu(o/n|0,i[o],i[o+1],r);return r&&br(r,r.next)&&(yo(r),r=r.next),r}function Us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||sn(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&A1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?v1(i,n,s,r):_1(i)){t.push(l.i,i.i,c.i),yo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=y1(Us(i),t),_o(i,t,e,n,s,r,2)):o===2&&M1(i,t,e,n,s,r):_o(Us(i),t,e,n,s,r,1);break}}}function _1(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=d&&$r(s,a,r,l,o,c,m.x,m.y)&&sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function v1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,d=Math.min(a,l,c),m=Math.min(h,u,p),y=Math.max(a,l,c),g=Math.max(h,u,p),x=s0(d,m,t,e,n),M=s0(y,g,t,e,n),R=i.prevZ,v=i.nextZ;for(;R&&R.z>=x&&v&&v.z<=M;){if(R.x>=d&&R.x<=y&&R.y>=m&&R.y<=g&&R!==s&&R!==o&&$r(a,h,l,u,c,p,R.x,R.y)&&sn(R.prev,R,R.next)>=0||(R=R.prevZ,v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&$r(a,h,l,u,c,p,v.x,v.y)&&sn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;R&&R.z>=x;){if(R.x>=d&&R.x<=y&&R.y>=m&&R.y<=g&&R!==s&&R!==o&&$r(a,h,l,u,c,p,R.x,R.y)&&sn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=y&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&$r(a,h,l,u,c,p,v.x,v.y)&&sn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function y1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!br(n,s)&&uf(n,e,e.next,s)&&vo(n,s)&&vo(s,n)&&(t.push(n.i,e.i,s.i),yo(e),yo(e.next),e=i=s),e=e.next}while(e!==i);return Us(e)}function M1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&P1(o,a)){let l=ff(o,a);o=Us(o,o.next),l=Us(l,l.next),_o(o,t,e,n,s,r,0),_o(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function S1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=cf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(R1(c))}s.sort(b1);for(let r=0;r<s.length;r++)e=C1(s[r],e);return e}function b1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function C1(i,t){let e=T1(i,t);if(!e)return t;let n=ff(e,i);return Us(n,n.next),Us(e,e.next)}function T1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(br(i,e))return e;do{if(br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);vo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&w1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function w1(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function A1(i,t,e,n){let s=i;do s.z===0&&(s.z=s0(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,E1(s)}function E1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function s0(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function R1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $r(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&hf(i,t,e,n,s,r,o,a)}function P1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!I1(i,t)&&(vo(i,t)&&vo(t,i)&&L1(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||br(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function uf(i,t,e,n){let s=Ra(sn(i,t,e)),r=Ra(sn(i,t,n)),o=Ra(sn(e,n,i)),a=Ra(sn(e,n,t));return!!(s!==r&&o!==a||s===0&&Ea(i,e,t)||r===0&&Ea(i,n,t)||o===0&&Ea(e,i,n)||a===0&&Ea(e,t,n))}function Ea(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ra(i){return i>0?1:i<0?-1:0}function I1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function vo(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function L1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ff(i,t){let e=r0(i.i,i.x,i.y),n=r0(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cu(i,t,e,n){let s=r0(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function r0(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var o0=class{static triangulate(t,e,n=2){return x1(t,e,n)}},Ri=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hu(t),uu(n,t);let o=t.length;e.forEach(hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,uu(n,e[l]);let a=o0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function hu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ms=class i extends tn{constructor(t=new mi([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:U1,R,v=!1,E,b,_,w;if(x){R=x.getSpacedPoints(h),v=!0,p=!1;let O=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,O),b=new k,_=new k,w=new k}p||(g=0,d=0,m=0,y=0);let F=a.extractPoints(c),I=F.shape,B=F.holes;!Ri.isClockWise(I)&&(I=I.reverse());for(let O=0,lt=B.length;O<lt;O++){let st=B[O];Ri.isClockWise(st)&&(B[O]=st.reverse())}function D(O){let st=10000000000000001e-36,yt=O[0];for(let _t=1;_t<=O.length;_t++){let Zt=_t%O.length,Xt=O[Zt],Se=Xt.x-yt.x,jt=Xt.y-yt.y,pe=Se*Se+jt*jt,G=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(yt.x),Math.abs(yt.y)),Ge=st*G*G;if(pe<=Ge){O.splice(Zt,1),_t--;continue}yt=Xt}}D(I),B.forEach(D);let W=B.length,Z=I;for(let O=0;O<W;O++){let lt=B[O];I=I.concat(lt)}function J(O,lt,st){return lt||be("ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(lt,st)}let V=I.length;function A(O,lt,st){let yt,_t,Zt,Xt=O.x-lt.x,Se=O.y-lt.y,jt=st.x-O.x,pe=st.y-O.y,G=Xt*Xt+Se*Se,Ge=Xt*pe-Se*jt;if(Math.abs(Ge)>Number.EPSILON){let Tt=Math.sqrt(G),Kt=Math.sqrt(jt*jt+pe*pe),St=lt.x-Se/Tt,Be=lt.y+Xt/Tt,ae=st.x-pe/Kt,me=st.y+jt/Kt,P=((ae-St)*pe-(me-Be)*jt)/(Xt*pe-Se*jt);yt=St+Xt*P-O.x,_t=Be+Se*P-O.y;let C=yt*yt+_t*_t;if(C<=2)return new wt(yt,_t);Zt=Math.sqrt(C/2)}else{let Tt=!1;Xt>Number.EPSILON?jt>Number.EPSILON&&(Tt=!0):Xt<-Number.EPSILON?jt<-Number.EPSILON&&(Tt=!0):Math.sign(Se)===Math.sign(pe)&&(Tt=!0),Tt?(yt=-Se,_t=Xt,Zt=Math.sqrt(G)):(yt=Xt,_t=Se,Zt=Math.sqrt(G/2))}return new wt(yt/Zt,_t/Zt)}let z=[];for(let O=0,lt=Z.length,st=lt-1,yt=O+1;O<lt;O++,st++,yt++)st===lt&&(st=0),yt===lt&&(yt=0),z[O]=A(Z[O],Z[st],Z[yt]);let Y=[],tt,$=z.concat();for(let O=0,lt=W;O<lt;O++){let st=B[O];tt=[];for(let yt=0,_t=st.length,Zt=_t-1,Xt=yt+1;yt<_t;yt++,Zt++,Xt++)Zt===_t&&(Zt=0),Xt===_t&&(Xt=0),tt[yt]=A(st[yt],st[Zt],st[Xt]);Y.push(tt),$=$.concat(tt)}let ct;if(g===0)ct=Ri.triangulateShape(Z,B);else{let O=[],lt=[];for(let st=0;st<g;st++){let yt=st/g,_t=d*Math.cos(yt*Math.PI/2),Zt=m*Math.sin(yt*Math.PI/2)+y;for(let Xt=0,Se=Z.length;Xt<Se;Xt++){let jt=J(Z[Xt],z[Xt],Zt);Dt(jt.x,jt.y,-_t),yt===0&&O.push(jt)}for(let Xt=0,Se=W;Xt<Se;Xt++){let jt=B[Xt];tt=Y[Xt];let pe=[];for(let G=0,Ge=jt.length;G<Ge;G++){let Tt=J(jt[G],tt[G],Zt);Dt(Tt.x,Tt.y,-_t),yt===0&&pe.push(Tt)}yt===0&&lt.push(pe)}}ct=Ri.triangulateShape(O,lt)}let j=ct.length,L=m+y;for(let O=0;O<V;O++){let lt=p?J(I[O],$[O],L):I[O];v?(_.copy(E.normals[0]).multiplyScalar(lt.x),b.copy(E.binormals[0]).multiplyScalar(lt.y),w.copy(R[0]).add(_).add(b),Dt(w.x,w.y,w.z)):Dt(lt.x,lt.y,0)}for(let O=1;O<=h;O++)for(let lt=0;lt<V;lt++){let st=p?J(I[lt],$[lt],L):I[lt];v?(_.copy(E.normals[O]).multiplyScalar(st.x),b.copy(E.binormals[O]).multiplyScalar(st.y),w.copy(R[O]).add(_).add(b),Dt(w.x,w.y,w.z)):Dt(st.x,st.y,u/h*O)}for(let O=g-1;O>=0;O--){let lt=O/g,st=d*Math.cos(lt*Math.PI/2),yt=m*Math.sin(lt*Math.PI/2)+y;for(let _t=0,Zt=Z.length;_t<Zt;_t++){let Xt=J(Z[_t],z[_t],yt);Dt(Xt.x,Xt.y,u+st)}for(let _t=0,Zt=B.length;_t<Zt;_t++){let Xt=B[_t];tt=Y[_t];for(let Se=0,jt=Xt.length;Se<jt;Se++){let pe=J(Xt[Se],tt[Se],yt);v?Dt(pe.x,pe.y+R[h-1].y,R[h-1].x+st):Dt(pe.x,pe.y,u+st)}}}nt(),gt();function nt(){let O=s.length/3;if(p){let lt=0,st=V*lt;for(let yt=0;yt<j;yt++){let _t=ct[yt];ue(_t[2]+st,_t[1]+st,_t[0]+st)}lt=h+g*2,st=V*lt;for(let yt=0;yt<j;yt++){let _t=ct[yt];ue(_t[0]+st,_t[1]+st,_t[2]+st)}}else{for(let lt=0;lt<j;lt++){let st=ct[lt];ue(st[2],st[1],st[0])}for(let lt=0;lt<j;lt++){let st=ct[lt];ue(st[0]+V*h,st[1]+V*h,st[2]+V*h)}}n.addGroup(O,s.length/3-O,0)}function gt(){let O=s.length/3,lt=0;pt(Z,lt),lt+=Z.length;for(let st=0,yt=B.length;st<yt;st++){let _t=B[st];pt(_t,lt),lt+=_t.length}n.addGroup(O,s.length/3-O,1)}function pt(O,lt){let st=O.length;for(;--st>=0;){let yt=st,_t=st-1;_t<0&&(_t=O.length-1);for(let Zt=0,Xt=h+g*2;Zt<Xt;Zt++){let Se=V*Zt,jt=V*(Zt+1),pe=lt+yt+Se,G=lt+_t+Se,Ge=lt+_t+jt,Tt=lt+yt+jt;re(pe,G,Ge,Tt)}}}function Dt(O,lt,st){l.push(O),l.push(lt),l.push(st)}function ue(O,lt,st){fe(O),fe(lt),fe(st);let yt=s.length/3,_t=M.generateTopUV(n,s,yt-3,yt-2,yt-1);Ce(_t[0]),Ce(_t[1]),Ce(_t[2])}function re(O,lt,st,yt){fe(O),fe(lt),fe(yt),fe(lt),fe(st),fe(yt);let _t=s.length/3,Zt=M.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Ce(Zt[0]),Ce(Zt[1]),Ce(Zt[3]),Ce(Zt[1]),Ce(Zt[2]),Ce(Zt[3])}function fe(O){s.push(l[O*3+0]),s.push(l[O*3+1]),s.push(l[O*3+2])}function Ce(O){r.push(O.x),r.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return N1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sl[s.type]().fromJSON(s)),new i(n,t.options)}},U1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new wt(r,o),new wt(a,l),new wt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],d=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new wt(o,1-l),new wt(c,1-u),new wt(p,1-m),new wt(y,1-x)]:[new wt(a,1-l),new wt(h,1-u),new wt(d,1-m),new wt(g,1-x)]}};function N1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var gs=class i extends tn{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new k,p=new wt,d=new k,m=new k,y=new k,g=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-g,d.z=x*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-g,d.z=x*0,m.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(m)}for(let M=0;M<=e;M++){let R=n+M*h*s,v=Math.sin(R),E=Math.cos(R);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*E,o.push(u.x,u.y,u.z),p.x=M/e,p.y=b/(t.length-1),a.push(p.x,p.y);let _=l[3*b+0]*v,w=l[3*b+1],F=l[3*b+0]*E;c.push(_,w,F)}}for(let M=0;M<e;M++)for(let R=0;R<t.length-1;R++){let v=R+M*t.length,E=v,b=v+t.length,_=v+t.length+1,w=v+1;r.push(E,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var dn=class i extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,d=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let M=x*p-o;for(let R=0;R<c;R++){let v=R*u-r;m.push(v,-M,0),y.push(0,0,1),g.push(R/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let R=M+c*x,v=M+c*(x+1),E=M+1+c*(x+1),b=M+1+c*x;d.push(R,v,b),d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Mo=class i extends tn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,p=(e-t)/s,d=new k,m=new wt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let x=r+g/n*o;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=p}for(let y=0;y<s;y++){let g=y*(n+1);for(let x=0;x<n;x++){let M=x+g,R=M,v=M+n+1,E=M+n+2,b=M+1;a.push(R,v,b),a.push(v,E,b)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Fi=class i extends tn{constructor(t=new mi([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(o,2));function c(h){let u=s.length/3,p=h.extractPoints(e),d=p.shape,m=p.holes;Ri.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,x=m.length;g<x;g++){let M=m[g];Ri.isClockWise(M)===!0&&(m[g]=M.reverse())}let y=Ri.triangulateShape(d,m);for(let g=0,x=m.length;g<x;g++){let M=m[g];d=d.concat(M)}for(let g=0,x=d.length;g<x;g++){let M=d[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,x=y.length;g<x;g++){let M=y[g],R=M[0]+u,v=M[1]+u,E=M[2]+u;n.push(R,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return F1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function F1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var So=class i extends tn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new k,d=new k,m=new k;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let x=0;x<=s;x++){let M=x/s*r;d.x=(t+e*Math.cos(g))*Math.cos(M),d.y=(t+e*Math.cos(g))*Math.sin(M),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),p.x=t*Math.cos(M),p.y=t*Math.sin(M),m.subVectors(d,p).normalize(),h.push(m.x,m.y,m.z),u.push(x/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,M=(s+1)*(y-1)+g-1,R=(s+1)*(y-1)+g,v=(s+1)*y+g;l.push(x,M,v),l.push(M,R,v)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var bo=class i extends tn{constructor(t=new go(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new wt,h=new k,u=[],p=[],d=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(d,2));function y(){for(let R=0;R<e;R++)g(R);g(r===!1?e:0),M(),x()}function g(R){h=t.getPointAt(R/e,h);let v=o.normals[R],E=o.binormals[R];for(let b=0;b<=s;b++){let _=b/s*Math.PI*2,w=Math.sin(_),F=-Math.cos(_);l.x=F*v.x+w*E.x,l.y=F*v.y+w*E.y,l.z=F*v.z+w*E.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let R=1;R<=e;R++)for(let v=1;v<=s;v++){let E=(s+1)*(R-1)+(v-1),b=(s+1)*R+(v-1),_=(s+1)*R+v,w=(s+1)*(R-1)+v;m.push(E,b,w),m.push(b,_,w)}}function M(){for(let R=0;R<=e;R++)for(let v=0;v<=s;v++)c.x=R/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new sl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(fu(s))s.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(fu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function W0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var df={clone:Vs,merge:Dn},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=O1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ts=class extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Co=class extends ts{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return De(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var al=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case t0:r=t,a=2*e-n;break;case e0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case t0:o=t,l=2*n-e;break;case e0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,x=-p*g+2*p*y-p*m,M=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*m+1,R=(-1-d)*g+(1.5+d)*y+.5*m,v=d*g-d*y;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+M*o[c+E]+R*o[l+E]+v*o[u+E];return r}},hl=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},ul=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let p=a*2,d=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=d*p+m*2,M=u[x],R=u[x+1],v=t*p+m*2,E=h[v],b=h[v+1],_=G1(n,e,M,E,s);r[m]=pf(_,y,R,b,g)}return r}};function pf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function k1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function G1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=pf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=k1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Pa(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Ua:e=this.InterpolantFactoryMethodSmooth;break;case Qc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Pa(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Pa(this.settings)&&(pu(this.settings.inTangents,t),pu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(be("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(be("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){be("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){be("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ed(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){be("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,d=u+n;for(let m=0;m!==n;++m){let y=e[u+m];if(y!==e[p+m]||y!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Xa;var _s=class extends Kn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=eo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="color";var pl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="number";var ml=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},To=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Kn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=eo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="vector";var Fa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(mu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!mu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var xl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new xl,Cr=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=new WeakMap,_l=class extends Cr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=or.get(o);u===void 0&&(u=[],or.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=fr("img");function l(){h(),e&&e(this);let u=or.get(this)||[];for(let p=0;p<u.length;p++){let d=u[p];d.onLoad&&d.onLoad(this)}or.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Fa.remove(`image:${t}`);let p=or.get(this)||[];for(let d=0;d<p.length;d++){let m=p[d];m.onError&&m.onError(u)}or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Fa.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var wo=class extends Cr{constructor(t){super(t)}load(t,e,n,s){let r=new Ln,o=new _l(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Tr=class extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Kc=new Xe,gu=new k,xu=new k,Ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(gu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ia=new k,La=new Ii,Ai=new k,Eo=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,La,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ia,La,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new k,_u=new wt,vu=new wt,In=class extends Eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,_u,vu),e.subVectors(vu,_u)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var a0=class extends Ao{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},Ro=class extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new a0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Po=class extends Eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},l0=class extends Ao{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new l0}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},c0=class extends Tr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ar=-90,lr=1,Ar=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(ar,lr,t,e);s.layers=this.layers,this.add(s);let r=new In(ar,lr,t,e);r.layers=this.layers,this.add(r);let o=new In(ar,lr,t,e);o.layers=this.layers,this.add(o);let a=new In(ar,lr,t,e);a.layers=this.layers,this.add(a);let l=new In(ar,lr,t,e);l.layers=this.layers,this.add(l);let c=new In(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},vl=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var X0="\\[\\]\\.:\\/",V1=new RegExp("["+X0+"]","g"),q0="[^"+X0+"]",H1="[^"+X0.replace("\\.","")+"]",W1=/((?:WC+[\/:])*)/.source.replace("WC",q0),X1=/(WCOD+)?/.source.replace("WCOD",H1),q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",q0),Y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",q0),J1=new RegExp("^"+W1+X1+q1+Y1+"$"),Z1=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],h0=class{constructor(t,e,n){let s=n||je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V1,"")}static parseTrackName(t){let e=J1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(e.objectIndex)||Da.includes(s)||Da.includes(r)){be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};je.Composite=h0;je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};je.prototype.GetterByBindingType=[je.prototype._getValue_direct,je.prototype._getValue_array,je.prototype._getValue_arrayElement,je.prototype._getValue_toArray];je.prototype.SetterByBindingTypeAndVersioning=[[je.prototype._setValue_direct,je.prototype._setValue_direct_setNeedsUpdate,je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[je.prototype._setValue_array,je.prototype._setValue_array_setNeedsUpdate,je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[je.prototype._setValue_arrayElement,je.prototype._setValue_arrayElement_setNeedsUpdate,je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[je.prototype._setValue_fromArray,je.prototype._setValue_fromArray_setNeedsUpdate,je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h5=new Float32Array(1);var yu=new Xe,u0=class{constructor(t,e,n=0,s=1/0){this.ray=new Ds(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):be("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yu),this}intersectObject(t,e=!0,n=[]){return f0(t,this,n,e),n.sort(Mu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)f0(t[s],this,n,e);return n.sort(Mu),n}};function Mu(i,t){return i.distance-t.distance}function f0(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)f0(r[o],t,e,!0)}}var d0=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=De(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(De(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var p0=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var m0=class extends fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Y0(i,t,e,n){let s=$1(n);switch(e){case U0:return i*t;case Cl:return i*t/s.components*s.byteLength;case Tl:return i*t/s.components*s.byteLength;case Ms:return i*t*2/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case N0:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case Al:return i*t*4/s.components*s.byteLength;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Il:return Math.max(i,16)*Math.max(t,8)/4;case El:case Pl:return Math.max(i,8)*Math.max(t,8)/2;case Ll:case Dl:case Nl:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ul:case Bo:case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ql:case jl:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $1(i){switch(i){case Wn:case P0:return{byteLength:1,components:1};case Pr:case I0:case _i:return{byteLength:2,components:1};case Sl:case bl:return{byteLength:2,components:4};case xi:case Ml:case kn:return{byteLength:4,components:1};case L0:case D0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Of(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function i2(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,u);else{p.sort(s);let d=0;for(let m=1;m<p.length;m++){let y=p[d],g=p[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,p[d]=g)}p.length=d+1;for(let m=0,y=p.length;m<y;m++){let g=p[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var s2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r2=`#ifdef USE_ALPHAHASH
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
#endif`,o2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h2=`#ifdef USE_AOMAP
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
#endif`,u2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f2=`#ifdef USE_BATCHING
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
#endif`,d2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x2=`#ifdef USE_IRIDESCENCE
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
#endif`,_2=`#ifdef USE_BUMPMAP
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
#endif`,v2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A2=`#define PI 3.141592653589793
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
} // validated`,E2=`vec3 transformedNormal = objectNormal;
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
#endif`,R2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D2="gl_FragColor = linearToOutputTexel( gl_FragColor );",U2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O2=`#ifdef USE_ENVMAP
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
#endif`,B2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z2=`#ifdef USE_ENVMAP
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
#endif`,k2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W2=`#ifdef USE_GRADIENTMAP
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
}`,X2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z2=`#ifdef USE_ANISOTROPY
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
#endif`,$2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t3=`PhysicalMaterial material;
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
#endif`,e3=`uniform sampler2D dfgLUT;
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
}`,n3=`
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
#endif`,i3=`#if defined( RE_IndirectDiffuse )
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
#endif`,s3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d3=`#if defined( USE_POINTS_UV )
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
#endif`,p3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x3=`#if defined( USE_MORPHCOLORS )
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
#endif`,_3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v3=`#ifdef USE_MORPHTARGETS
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
#endif`,y3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w3=`#ifdef USE_NORMALMAP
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
#endif`,A3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V3=`float getShadowMask() {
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
}`,H3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W3=`#ifdef USE_SKINNING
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
#endif`,X3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q3=`#ifdef USE_SKINNING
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
#endif`,Y3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K3=`#ifdef USE_TRANSMISSION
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
#endif`,Q3=`#ifdef USE_TRANSMISSION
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
#endif`,j3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ip=`varying vec2 vUv;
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform float backgroundBlurriness;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,hp=`#if DEPTH_PACKING == 3200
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
}`,up=`#define DISTANCE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,vp=`#define LAMBERT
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
}`,yp=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,Ep=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Pp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:s2,alphahash_pars_fragment:r2,alphamap_fragment:o2,alphamap_pars_fragment:a2,alphatest_fragment:l2,alphatest_pars_fragment:c2,aomap_fragment:h2,aomap_pars_fragment:u2,batching_pars_vertex:f2,batching_vertex:d2,begin_vertex:p2,beginnormal_vertex:m2,bsdfs:g2,iridescence_fragment:x2,bumpmap_pars_fragment:_2,clipping_planes_fragment:v2,clipping_planes_pars_fragment:y2,clipping_planes_pars_vertex:M2,clipping_planes_vertex:S2,color_fragment:b2,color_pars_fragment:C2,color_pars_vertex:T2,color_vertex:w2,common:A2,defaultnormal_vertex:E2,displacementmap_pars_vertex:R2,displacementmap_vertex:P2,emissivemap_fragment:I2,emissivemap_pars_fragment:L2,colorspace_fragment:D2,colorspace_pars_fragment:U2,envmap_fragment:N2,envmap_common_pars_fragment:F2,envmap_pars_fragment:O2,envmap_pars_vertex:B2,envmap_physical_pars_fragment:Z2,envmap_vertex:z2,fog_vertex:k2,fog_pars_vertex:G2,fog_fragment:V2,fog_pars_fragment:H2,gradientmap_pars_fragment:W2,lightmap_pars_fragment:X2,lights_lambert_fragment:q2,lights_lambert_pars_fragment:Y2,lights_pars_begin:J2,lights_toon_fragment:$2,lights_toon_pars_fragment:K2,lights_phong_fragment:Q2,lights_phong_pars_fragment:j2,lights_physical_fragment:t3,lights_physical_pars_fragment:e3,lights_fragment_begin:n3,lights_fragment_maps:i3,lights_fragment_end:s3,lightprobes_pars_fragment:r3,logdepthbuf_fragment:o3,logdepthbuf_pars_fragment:a3,logdepthbuf_pars_vertex:l3,logdepthbuf_vertex:c3,map_fragment:h3,map_pars_fragment:u3,map_particle_fragment:f3,map_particle_pars_fragment:d3,metalnessmap_fragment:p3,metalnessmap_pars_fragment:m3,morphinstance_vertex:g3,morphcolor_vertex:x3,morphnormal_vertex:_3,morphtarget_pars_vertex:v3,morphtarget_vertex:y3,normal_fragment_begin:M3,normal_fragment_maps:S3,normal_pars_fragment:b3,normal_pars_vertex:C3,normal_vertex:T3,normalmap_pars_fragment:w3,clearcoat_normal_fragment_begin:A3,clearcoat_normal_fragment_maps:E3,clearcoat_pars_fragment:R3,iridescence_pars_fragment:P3,opaque_fragment:I3,packing:L3,premultiplied_alpha_fragment:D3,project_vertex:U3,dithering_fragment:N3,dithering_pars_fragment:F3,roughnessmap_fragment:O3,roughnessmap_pars_fragment:B3,shadowmap_pars_fragment:z3,shadowmap_pars_vertex:k3,shadowmap_vertex:G3,shadowmask_pars_fragment:V3,skinbase_vertex:H3,skinning_pars_vertex:W3,skinning_vertex:X3,skinnormal_vertex:q3,specularmap_fragment:Y3,specularmap_pars_fragment:J3,tonemapping_fragment:Z3,tonemapping_pars_fragment:$3,transmission_fragment:K3,transmission_pars_fragment:Q3,uv_pars_fragment:j3,uv_pars_vertex:tp,uv_vertex:ep,worldpos_vertex:np,background_vert:ip,background_frag:sp,backgroundCube_vert:rp,backgroundCube_frag:op,cube_vert:ap,cube_frag:lp,depth_vert:cp,depth_frag:hp,distance_vert:up,distance_frag:fp,equirect_vert:dp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:xp,meshbasic_frag:_p,meshlambert_vert:vp,meshlambert_frag:yp,meshmatcap_vert:Mp,meshmatcap_frag:Sp,meshnormal_vert:bp,meshnormal_frag:Cp,meshphong_vert:Tp,meshphong_frag:wp,meshphysical_vert:Ap,meshphysical_frag:Ep,meshtoon_vert:Rp,meshtoon_frag:Pp,points_vert:Ip,points_frag:Lp,shadow_vert:Dp,shadow_frag:Up,sprite_vert:Np,sprite_frag:Fp},Ho=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:es});r.uniforms.tEquirect.value=e;let o=new gn(s,r),a=e.minFilter;return e.minFilter===Bs&&(e.minFilter=Bn),new Ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new gn(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ns||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lc(i,t,e){return new Ho(i,{minFilter:Bs,generateMipmaps:t,type:_i,colorSpace:no,depthBuffer:e})}function Dr(i,t,e){return new zn({name:i,uniforms:t,vertexShader:ze.cube_vert,fragmentShader:e,side:Mn,blending:es,depthTest:!1,depthWrite:!1})}function gf(i){return Dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xf(i){return Dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Op=256,_f=256,Bp=512,$0=class{constructor(t){this._cubeMapGenerator=new ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ko(6/r),16),Op),a=Math.min(2*o,_f),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=lc(o,!1,!1),n.texture.minFilter=Bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zp());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ns||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ko(s),_f),Bp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zp(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Yt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},ki={basic:{uniforms:Dn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Dn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Dn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Dn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Dn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Dn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Dn([Yt.points,Yt.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Dn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Dn([Yt.common,Yt.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Dn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Dn([Yt.sprite,Yt.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Dn([Yt.common,Yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Dn([Yt.lights,Yt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};ki.physical={uniforms:Dn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var rc={r:0,b:0,g:0},kp=new Xe,Bf=new Pe;Bf.set(-1,0,0,0,1,0,0,0,1);function Gp(i,t,e,n,s,r){let o=new ye(0),a=s===!0?0:1,l,c,h=null,u=0,p=null,d=new WeakMap,m=null;function y(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ns||_===ys||_===Lo||_===Do)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(E):b=t.get(b)}return b}function g(E){let b=E.background,_=d.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(E,_));let w=E.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==w){let F=b.image;if(!(F&&(b.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;m===null&&(m=new $0(i)),_.renderTarget=m.fromTexture(b,w,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function x(E){let b=!1,_=y(E);_===null?R(o,a):_&&_.isColor&&(R(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,b){let _=y(b);_&&_.isCubeTexture?(c===void 0&&(c=new gn(new Fe(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Vs(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kp.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bf),c.material.toneMapped=ke.getTransfer(_.colorSpace)!==Ye,(h!==_||u!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new gn(new dn(2,2),new zn({name:"BackgroundMaterial",uniforms:Vs(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ke.getTransfer(_.colorSpace)!==Ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function R(E,b){E.getRGB(rc,W0(i)),e.buffers.color.setClear(rc.r,rc.g,rc.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,R(o,a)},render:x,addToRenderList:M,dispose:v}}function Vp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(B,K,D,W,Z){let J=!1,V=u(B,W,D,K);r!==V&&(r=V,c(r.object)),J=d(B,W,D,Z),J&&m(B,W,D,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(B,K,D,W),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function u(B,K,D,W){let Z=W.wireframe===!0,J=n[K.id];J===void 0&&(J={},n[K.id]=J);let V=B.isInstancedMesh===!0?B.id:0,A=J[V];A===void 0&&(A={},J[V]=A);let z=A[D.id];z===void 0&&(z={},A[D.id]=z);let Y=z[Z];return Y===void 0&&(Y=p(l()),z[Z]=Y),Y}function p(B){let K=[],D=[],W=[];for(let Z=0;Z<e;Z++)K[Z]=0,D[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:D,attributeDivisors:W,object:B,attributes:{},index:null}}function d(B,K,D,W){let Z=r.attributes,J=K.attributes,V=0,A=D.getAttributes();for(let z in A)if(A[z].location>=0){let tt=Z[z],$=J[z];if($===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&($=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&($=B.instanceColor)),tt===void 0||tt.attribute!==$||$&&tt.data!==$.data)return!0;V++}return r.attributesNum!==V||r.index!==W}function m(B,K,D,W){let Z={},J=K.attributes,V=0,A=D.getAttributes();for(let z in A)if(A[z].location>=0){let tt=J[z];tt===void 0&&(z==="instanceMatrix"&&B.instanceMatrix&&(tt=B.instanceMatrix),z==="instanceColor"&&B.instanceColor&&(tt=B.instanceColor));let $={};$.attribute=tt,tt&&tt.data&&($.data=tt.data),Z[z]=$,V++}r.attributes=Z,r.attributesNum=V,r.index=W}function y(){let B=r.newAttributes;for(let K=0,D=B.length;K<D;K++)B[K]=0}function g(B){x(B,0)}function x(B,K){let D=r.newAttributes,W=r.enabledAttributes,Z=r.attributeDivisors;D[B]=1,W[B]===0&&(i.enableVertexAttribArray(B),W[B]=1),Z[B]!==K&&(i.vertexAttribDivisor(B,K),Z[B]=K)}function M(){let B=r.newAttributes,K=r.enabledAttributes;for(let D=0,W=K.length;D<W;D++)K[D]!==B[D]&&(i.disableVertexAttribArray(D),K[D]=0)}function R(B,K,D,W,Z,J,V){V===!0?i.vertexAttribIPointer(B,K,D,Z,J):i.vertexAttribPointer(B,K,D,W,Z,J)}function v(B,K,D,W){y();let Z=W.attributes,J=D.getAttributes(),V=K.defaultAttributeValues;for(let A in J){let z=J[A];if(z.location>=0){let Y=Z[A];if(Y===void 0&&(A==="instanceMatrix"&&B.instanceMatrix&&(Y=B.instanceMatrix),A==="instanceColor"&&B.instanceColor&&(Y=B.instanceColor)),Y!==void 0){let tt=Y.normalized,$=Y.itemSize,ct=t.get(Y);if(ct===void 0)continue;let j=ct.buffer,L=ct.type,nt=ct.bytesPerElement,gt=L===i.INT||L===i.UNSIGNED_INT||Y.gpuType===Ml;if(Y.isInterleavedBufferAttribute){let pt=Y.data,Dt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ue=Y.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let re=0;re<z.locationSize;re++)x(z.location+re,pt.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let re=0;re<z.locationSize;re++)g(z.location+re);i.bindBuffer(i.ARRAY_BUFFER,j);for(let re=0;re<z.locationSize;re++)R(z.location+re,$/z.locationSize,L,tt,Dt*nt,(ue+$/z.locationSize*re)*nt,gt)}else{if(Y.isInstancedBufferAttribute){for(let pt=0;pt<z.locationSize;pt++)x(z.location+pt,Y.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pt=0;pt<z.locationSize;pt++)g(z.location+pt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let pt=0;pt<z.locationSize;pt++)R(z.location+pt,$/z.locationSize,L,tt,$*nt,$/z.locationSize*pt*nt,gt)}}else if(V!==void 0){let tt=V[A];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(z.location,tt);break;case 3:i.vertexAttrib3fv(z.location,tt);break;case 4:i.vertexAttrib4fv(z.location,tt);break;default:i.vertexAttrib1fv(z.location,tt)}}}}M()}function E(){F();for(let B in n){let K=n[B];for(let D in K){let W=K[D];for(let Z in W){let J=W[Z];for(let V in J)h(J[V].object),delete J[V];delete W[Z]}}delete n[B]}}function b(B){if(n[B.id]===void 0)return;let K=n[B.id];for(let D in K){let W=K[D];for(let Z in W){let J=W[Z];for(let V in J)h(J[V].object),delete J[V];delete W[Z]}}delete n[B.id]}function _(B){for(let K in n){let D=n[K];for(let W in D){let Z=D[W];if(Z[B.id]===void 0)continue;let J=Z[B.id];for(let V in J)h(J[V].object),delete J[V];delete Z[B.id]}}}function w(B){for(let K in n){let D=n[K],W=B.isInstancedMesh===!0?B.id:0,Z=D[W];if(Z!==void 0){for(let J in Z){let V=Z[J];for(let A in V)h(V[A].object),delete V[A];delete Z[J]}delete D[W],Object.keys(D).length===0&&delete n[K]}}}function F(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Hp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Wp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==vi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Wn&&_!==kn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:v,maxSamples:E,samples:b}}function Xp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ui,a=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,x=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,R=M*4,v=x.clippingState||null;l.value=v,v=h(m,p,R,d);for(let E=0;E!==R;++E)v[E]=e[E];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=d+y*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let R=0,v=d;R!==y;++R,v+=4)o.copy(u[R]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var vf=256,qp=3,Yp=20,zf=256,kf=16,Jp=3,Zp=new k,$p=new ye,Lr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zp}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor($p));let g=new Ar(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vf,ko(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===ys?this._setSize(t.image.length===0?vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lc(t,!1,!1),n=Math.log2(t)-qp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kp(),this._integrationMaterial=Qp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Jp)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Kp(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function Qp(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function jp(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yp}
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
	`)}function t4(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===Lo||d===Do)if(t.has(p)){let m=t.get(p).texture;return a(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let y=new Ho(m.height);return y.fromEquirectangularTexture(i,p),t.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,m=d===Lo||d===Do,y=d===ns||d===ys;if(m||y){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return n===null&&(n=new Lr(i)),g=m?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let M=p.image;return m&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Lr(i)),g=m?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,d){return d===Lo?p.mapping=ns:d===Do&&(p.mapping=ys),p}function l(p){let d=0,m=6;for(let y=0;y<m;y++)p[y]!==void 0&&d++;return d===m}function c(p){let d=p.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(p){let d=p.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function e4(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function n4(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function u(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,R=g.count>=65535?yr:vr,v=new R(Math.ceil(M/3)*6,1),E=v.array;if(y!==null){let _=y.array;x=y.version;for(let w=0,F=0;w<M;w+=3){let I=_[w+0],B=_[w+1],K=_[w+2];E[F++]=I,E[F++]=B,E[F++]=B,E[F++]=K,E[F++]=K,E[F++]=I}}else{x=g.version;for(let _=0,w=0;_<M;_+=3){let F=_+0,I=_+1,B=_+2;E[w++]=F,E[w++]=I,E[w++]=I,E[w++]=B,E[w++]=B,E[w++]=F}}v.version=x;let b=r.get(m);b&&t.remove(b),r.set(m,v)}function p(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:d}}function i4(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,u*o,d),e.update(p,n,d))}function h(u,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,d);let y=0;for(let g=0;g<d;g++)y+=p[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function s4(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:be("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r4(i,t,e){let n=new WeakMap,s=new Ke;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let F=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",F)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],R=0;d===!0&&(R=1),m===!0&&(R=2),y===!0&&(R=3);let v=a.attributes.position.count*R,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*E*4*u),_=new so(b,v,E,u);_.type=kn,_.needsUpdate=!0;let w=R*4;for(let I=0;I<u;I++){let B=g[I],K=x[I],D=M[I],W=v*E*4*I;for(let Z=0;Z<B.count;Z++){let J=Z*w;d===!0&&(s.fromBufferAttribute(B,Z),b[W+J+0]=s.x,b[W+J+1]=s.y,b[W+J+2]=s.z,b[W+J+3]=0),m===!0&&(s.fromBufferAttribute(K,Z),b[W+J+4]=s.x,b[W+J+5]=s.y,b[W+J+6]=s.z,b[W+J+7]=0),y===!0&&(s.fromBufferAttribute(D,Z),b[W+J+8]=s.x,b[W+J+9]=s.y,b[W+J+10]=s.z,b[W+J+11]=D.itemSize===4?s.w:1)}}p={count:u,texture:_,size:new wt(v,E)},n.set(a,p),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function o4(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var a4={[S0]:"LINEAR_TONE_MAPPING",[b0]:"REINHARD_TONE_MAPPING",[C0]:"CINEON_TONE_MAPPING",[Io]:"ACES_FILMIC_TONE_MAPPING",[w0]:"AGX_TONE_MAPPING",[A0]:"NEUTRAL_TONE_MAPPING",[T0]:"CUSTOM_TONE_MAPPING"};function l4(i,t,e,n,s,r){let o=new Zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new tn;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let u=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new gn(h,u),d=new Po(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,M=null,R=[],v=!1,E=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let w=0;w<R.length;w++){let F=R[w];F.setSize&&F.setSize(b,_)}},this.setEffects=function(b){R=b,v=R.length>0&&R[0].isRenderPass===!0;let _=o.width,w=o.height;R.length>0&&a===null&&(a=new Zn(_,w,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(_,w,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&R.some(I=>I.needsDepthTexture===!0);F!==(o.depthTexture!==null)&&(F===!0&&c===null&&(c=new Qi(_,w),r===!0&&(c.format=Bi,c.type=zs)),o.dispose(),o.depthTexture=F?c:null,o.resolveDepthBuffer=F,o.storeMultisampledDepthBuffer=F);for(let I=0;I<R.length;I++){let B=R[I];B.setSize&&B.setSize(_,w),F&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(b,_){if(g||b.toneMapping===Oi&&R.length===0)return!1;if(M=_,_!==null){let w=_.width,F=_.height;(o.width!==w||o.height!==F)&&this.setSize(w,F)}return v===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=Oi,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=x,g=!0;let _=performance.now(),w=(_-E)/1e3;E=_;let F=o,I=a;for(let B=0;B<R.length;B++){let K=R[B];K.enabled!==!1&&(K.render(b,I,F,w),K.needsSwap!==!1&&(F=I,I=I===a?l:a))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,u.defines={},ke.getTransfer(m)===Ye&&(u.defines.SRGB_TRANSFER="");let B=a4[y];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,b.setRenderTarget(M),b.render(p,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Gf=new Ln,Vf=new Qi(1,1),Hf=new ho(1),Wf=new so,Xf=new Ja,qf=new lo,yf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),Cf=new Float32Array(4);function Ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hc(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function u4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function f4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function d4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),_n(e,n)}}function p4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),_n(e,n)}}function m4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,n))return;Sf.set(n),i.uniformMatrix4fv(this.addr,!1,Sf),_n(e,n)}}function g4(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function _4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function v4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function y4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function S4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function b4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function uc(i){return i.version===0&&(i.compareFunction=B0,i.needsUpdate=!0),i}function C4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uc(Vf):r=Gf,e.setTexture2D(t||r,s)}function T4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xf,s)}function w4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uc(Hf):r=qf,e.setTextureCube(t||r,s)}function A4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wf,s)}function E4(i){switch(i){case 5126:return c4;case 35664:return h4;case 35665:return u4;case 35666:return f4;case 35674:return d4;case 35675:return p4;case 35676:return m4;case 5124:case 35670:return g4;case 35667:case 35671:return x4;case 35668:case 35672:return _4;case 35669:case 35673:return v4;case 5125:return y4;case 36294:return M4;case 36295:return S4;case 36296:return b4;case 35678:case 36198:case 36298:case 36306:case 35682:return C4;case 35679:case 36299:case 36307:return T4;case 35680:case 36300:case 36308:case 36293:return w4;case 36289:case 36303:case 36311:case 36292:return A4}}function R4(i,t){i.uniform1fv(this.addr,t)}function P4(i,t){let e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function I4(i,t){let e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function L4(i,t){let e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function D4(i,t){let e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U4(i,t){let e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N4(i,t){let e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F4(i,t){i.uniform1iv(this.addr,t)}function O4(i,t){i.uniform2iv(this.addr,t)}function B4(i,t){i.uniform3iv(this.addr,t)}function z4(i,t){i.uniform4iv(this.addr,t)}function k4(i,t){i.uniform1uiv(this.addr,t)}function G4(i,t){i.uniform2uiv(this.addr,t)}function V4(i,t){i.uniform3uiv(this.addr,t)}function H4(i,t){i.uniform4uiv(this.addr,t)}function W4(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uc(Vf):o=Gf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function X4(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xf,r[o])}function q4(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uc(Hf):o=qf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Y4(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wf,r[o])}function J4(i){switch(i){case 5126:return R4;case 35664:return P4;case 35665:return I4;case 35666:return L4;case 35674:return D4;case 35675:return U4;case 35676:return N4;case 5124:case 35670:return F4;case 35667:case 35671:return O4;case 35668:case 35672:return B4;case 35669:case 35673:return z4;case 5125:return k4;case 36294:return G4;case 36295:return V4;case 36296:return H4;case 35678:case 36198:case 36298:case 36306:case 35682:return W4;case 35679:case 36299:case 36307:return X4;case 35680:case 36300:case 36308:case 36293:return q4;case 36289:case 36303:case 36311:case 36292:return Y4}}var K0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E4(e.type)}},Q0=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J4(e.type)}},j0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},J0=/(\w+)(\])?(\[|\.)?/g;function Tf(i,t){i.seq.push(t),i.map[t.id]=t}function Z4(i,t,e){let n=i.name,s=n.length;for(J0.lastIndex=0;;){let r=J0.exec(n),o=J0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tf(e,c===void 0?new K0(a,i,t):new Q0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new j0(a),Tf(e,u)),e=u}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Z4(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $4=37297,K4=0;function Q4(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Af=new Pe;function j4(i){ke._getMatrix(Af,ke.workingColorSpace,i);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Q4(i.getShaderSource(t),a)}else return r}function tm(i,t){let e=j4(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var em={[S0]:"Linear",[b0]:"Reinhard",[C0]:"Cineon",[Io]:"ACESFilmic",[w0]:"AgX",[A0]:"Neutral",[T0]:"Custom"};function nm(i,t){let e=em[t];return e===void 0?(Me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oc=new k;function im(){ke.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),t=oc.y.toFixed(4),e=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function rm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function om(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vo(i){return i!==""}function Rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var am=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(i){return i.replace(am,lm)}function lm(i,t){let e=ze[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return th(e)}var cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(cm,hm)}function hm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var um={[Ns]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function fm(i){return um[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dm={[ys]:"ENVMAP_MODE_REFRACTION"};function pm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mm={[M0]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function gm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mm[i.combine]||"ENVMAP_BLENDING_NONE"}function xm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pm(e),u=gm(e),p=sm(e),d=rm(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Vo).join(`
`),g.length>0&&(g+=`
`)):(y=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),g=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ze.tonemapping_pars_fragment:"",e.toneMapping!==Oi?nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,tm("linearToOutputTexel",e.outputColorSpace),im(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vo).join(`
`)),o=th(o),o=Rf(o,e),o=Pf(o,e),a=th(a),a=Rf(a,e),a=Pf(a,e),o=If(o),a=If(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===z0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===z0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+y+o,R=x+g+a,v=wf(s,s.VERTEX_SHADER,M),E=wf(s,s.FRAGMENT_SHADER,R);s.attachShader(m,v),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",K=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(E)||"",W=B.trim(),Z=K.trim(),J=D.trim(),V=!0,A=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,E);else{let z=Ef(s,v,"vertex"),Y=Ef(s,E,"fragment");be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+z+`
`+Y)}else W!==""?Me("WebGLProgram: Program Info Log:",W):(Z===""||J==="")&&(A=!1);A&&(I.diagnostics={runnable:V,programLog:W,vertexShader:{log:Z,prefix:y},fragmentShader:{log:J,prefix:g}})}s.deleteShader(v),s.deleteShader(E),_=new Ir(s,m),w=om(s,m)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,$4)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var _m=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nh(t),e.set(t,n)),n}},nh=class{constructor(t){this.id=_m++,this.code=t,this.usedTimes=0}};function vm(i){return i===Ms||i===Bo||i===zo}function ym(i,t,e,n,s,r){let o=new gr,a=new eh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,F,I,B,K){let D=I.fog,W=B.geometry,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||Z,J),A=p[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&Me("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,tt=Y!==void 0?Y.length:0,$=0;W.morphAttributes.position!==void 0&&($=1),W.morphAttributes.normal!==void 0&&($=2),W.morphAttributes.color!==void 0&&($=3);let ct,j,L,nt;if(A){let At=ki[A];ct=At.vertexShader,j=At.fragmentShader}else{ct=_.vertexShader,j=_.fragmentShader;let At=a.getVertexShaderStage(_),Te=a.getFragmentShaderStage(_);a.update(_,At,Te),L=At.id,nt=Te.id}let gt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,ue=B.isBatchedMesh===!0,re=!!_.map,fe=!!_.matcap,Ce=!!V,O=Ce&&V.isPMREMTexture===!0,lt=!!_.aoMap,st=!!_.lightMap,yt=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,Zt=!!_.displacementMap,Xt=!!_.emissiveMap,Se=!!_.metalnessMap,jt=!!_.roughnessMap,pe=_.anisotropy>0,G=_.clearcoat>0,Ge=_.diffuseRoughness>0,Tt=_.dispersion>0,Kt=_.retroreflectivity>0,St=_.iridescence>0,Be=_.sheen>0,ae=_.transmission>0,me=pe&&!!_.anisotropyMap,P=G&&!!_.clearcoatMap,C=G&&!!_.clearcoatNormalMap,Q=G&&!!_.clearcoatRoughnessMap,vt=Ge&&!!_.diffuseRoughnessMap,ht=St&&!!_.iridescenceMap,Rt=St&&!!_.iridescenceThicknessMap,It=Be&&!!_.sheenColorMap,ft=Be&&!!_.sheenRoughnessMap,dt=!!_.specularMap,Lt=!!_.specularColorMap,Qt=!!_.specularIntensityMap,N=ae&&!!_.transmissionMap,ut=ae&&!!_.thicknessMap,Ct=!!_.gradientMap,Pt=!!_.alphaMap,Ft=_.alphaTest>0,zt=!!_.alphaHash,ce=!!_.extensions,bt=Oi;_.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(bt=i.toneMapping);let Ht=O?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Jt={shaderID:A,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:j,defines:_.defines,customVertexShaderID:L,customFragmentShaderID:nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:ue,batchingColor:ue&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:re,matcap:fe,envMap:Ce,envMapMode:Ce&&V.mapping,envMapPMREM:O,envMapMaxLod:O?Ht.length-1:null,envMapSize:O?Ht[0].width:null,aoMap:lt,lightMap:st,bumpMap:yt,normalMap:_t,displacementMap:Zt,emissiveMap:Xt,normalMapObjectSpace:_t&&_.normalMapType===Yu,normalMapTangentSpace:_t&&_.normalMapType===sc,packedNormalMap:_t&&_.normalMapType===sc&&vm(_.normalMap.format),metalnessMap:Se,roughnessMap:jt,anisotropy:pe,anisotropyMap:me,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:C,clearcoatRoughnessMap:Q,diffuseRoughness:Ge,diffuseRoughnessMap:vt,dispersion:Tt,retroreflection:Kt,iridescence:St,iridescenceMap:ht,iridescenceThicknessMap:Rt,sheen:Be,sheenColorMap:It,sheenRoughnessMap:ft,specularMap:dt,specularColorMap:Lt,specularIntensityMap:Qt,transmission:ae,transmissionMap:N,thicknessMap:ut,gradientMap:Ct,opaque:_.transparent===!1&&_.blending===Rr&&_.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Ft,alphaHash:zt,combine:_.combine,mapUv:re&&d(_.map.channel),aoMapUv:lt&&d(_.aoMap.channel),lightMapUv:st&&d(_.lightMap.channel),bumpMapUv:yt&&d(_.bumpMap.channel),normalMapUv:_t&&d(_.normalMap.channel),displacementMapUv:Zt&&d(_.displacementMap.channel),emissiveMapUv:Xt&&d(_.emissiveMap.channel),metalnessMapUv:Se&&d(_.metalnessMap.channel),roughnessMapUv:jt&&d(_.roughnessMap.channel),anisotropyMapUv:me&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:It&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&d(_.sheenRoughnessMap.channel),specularMapUv:dt&&d(_.specularMap.channel),specularColorMapUv:Lt&&d(_.specularColorMap.channel),specularIntensityMapUv:Qt&&d(_.specularIntensityMap.channel),transmissionMapUv:N&&d(_.transmissionMap.channel),thicknessMapUv:ut&&d(_.thicknessMap.channel),alphaMapUv:Pt&&d(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(_t||pe),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(re||Pt),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:$,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:re&&_.map.isVideoTexture===!0&&ke.getTransfer(_.map.colorSpace)===Ye,decodeVideoTextureEmissive:Xt&&_.emissiveMap.isVideoTexture===!0&&ke.getTransfer(_.emissiveMap.colorSpace)===Ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ce&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&_.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function y(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)w.push(F),w.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(g(w,_),x(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function x(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let w=p[_.type],F;if(w){let I=ki[w];F=df.clone(I.uniforms)}else F=_.uniforms;return F}function R(_,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new xm(i,w,_,s),c.push(F),h.set(w,F)),F}function v(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:R,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:b}}function Mm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,m,y,g,x){let M=i[t];return M===void 0?(M={id:p.id,object:p,geometry:d,material:m,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:g,group:x},i[t]=M):(M.id=p.id,M.object=p,M.geometry=d,M.material=m,M.materialVariant=o(p),M.groupOrder=y,M.renderOrder=p.renderOrder,M.z=g,M.group=x),t++,M}function l(p,d,m,y,g,x,M){M.reversedDepth===!0&&(g=-g);let R=a(p,d,m,y,g,x);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):e.push(R)}function c(p,d,m,y,g,x){let M=a(p,d,m,y,g,x);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(p,d){e.length>1&&e.sort(p||Sm),n.length>1&&n.sort(d||Df),s.length>1&&s.sort(d||Df)}function u(){for(let p=t,d=i.length;p<d;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function bm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Uf,i.set(n,[o])):s>=r.length?(o=new Uf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ye};break;case"SpotLight":e={position:new k,direction:new k,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Tm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wm=0;function Am(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Em(i){let t=new Cm,e=Tm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Xe,o=new Xe;function a(c){let h=0,u=0,p=0,d=0,m=0,y=0,g=0,x=0,M=0,R=0,v=0,E=0,b=0,_=0,w=0,F=0;c.sort(Am);for(let B=0,K=c.length;B<K;B++){let D=c[B],W=D.color,Z=D.intensity,J=D.distance,V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ms?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=W.r*Z,u+=W.g*Z,p+=W.b*Z;else if(D.isSunLight){let A=t.get(D);if(A.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,Y=e.get(D);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=Y,n.sunShadowMap[m]=V;let tt=z.getViewportCount();for(let $=0;$<tt;$++)n.sunShadowMatrix[y+$]=z.getMatrix($),n.sunShadowCascade[y+$]=z._cascadeData[$];y+=tt,m++}n.sun[d]=A,d++}else if(D.isDirectionalLight){let A=t.get(D);if(A.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let z=D.shadow,Y=e.get(D);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=D.shadow.matrix,E++}n.directional[g]=A,g++}else if(D.isSpotLight){let A=t.get(D);A.position.setFromMatrixPosition(D.matrixWorld),A.color.copy(W).multiplyScalar(Z),A.distance=J,A.coneCos=Math.cos(D.angle),A.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),A.decay=D.decay,n.spot[M]=A;let z=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,z.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[M]=z.matrix,D.castShadow){let Y=e.get(D);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=V,_++}M++}else if(D.isRectAreaLight){let A=t.get(D);A.color.copy(W).multiplyScalar(Z),A.halfWidth.set(D.width*.5,0,0),A.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=A,R++}else if(D.isPointLight){let A=t.get(D);if(A.color.copy(D.color).multiplyScalar(D.intensity),A.distance=D.distance,A.decay=D.decay,D.castShadow){let z=D.shadow,Y=e.get(D);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=D.shadow.matrix,b++}n.point[x]=A,x++}else if(D.isHemisphereLight){let A=t.get(D);A.skyColor.copy(D.color).multiplyScalar(Z),A.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[v]=A,v++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==x||I.spotLength!==M||I.rectAreaLength!==R||I.hemiLength!==v||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==_||I.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=M,n.rectArea.length=R,n.point.length=x,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-F,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=F,I.sunLength=d,I.directionalLength=g,I.pointLength=x,I.spotLength=M,I.rectAreaLength=R,I.hemiLength=v,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=_,I.numSpotMaps=w,n.version=wm++)}function l(c,h){let u=0,p=0,d=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let M=0,R=c.length;M<R;M++){let v=c[M];if(v.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),u++}else if(v.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(v.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(v.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Nf(i){let t=new Em(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nf(i),t.set(s,[a])):r>=o.length?(a=new Nf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Im=`uniform sampler2D shadow_pass;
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
}`,Lm=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Dm=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ff=new Xe,Go=new k,Z0=new k;function Um(i,t,e){let n=new ps,s=new wt,r=new wt,o=new Ke,a=new al,l=new ll,c={},h=e.maxTextureSize,u={[gi]:Mn,[Mn]:gi,[An]:An},p=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Pm,fragmentShader:Im}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new tn;m.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gn(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let x=this.type;this.render=function(b,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Cu&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),K=i.state;K.setBlending(es),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let D=x!==this.type;D&&_.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Z=>Z.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Z=b.length;W<Z;W++){let J=b[W],V=J.shadow;if(V===void 0){Me("WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let A=V.getFrameExtents();s.multiply(A),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/A.x),s.x=r.x*A.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/A.y),s.y=r.y*A.y,V.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=z,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Er){if(J.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Zn(s.x,s.y,{format:Ms,type:_i,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),V.map.texture.name=J.name+".shadowMap",V.map.depthTexture=new Qi(s.x,s.y,kn),V.map.depthTexture.name=J.name+".shadowMapDepth",V.map.depthTexture.format=Pi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn}else J.isPointLight?(V.map=new Ho(s.x),V.map.depthTexture=new ho(s.x,xi)):(V.map=new Zn(s.x,s.y),V.map.depthTexture=new Qi(s.x,s.y,xi)),V.map.depthTexture.name=J.name+".shadowMap",V.map.depthTexture.format=Pi,this.type===Ns?(V.map.depthTexture.compareFunction=z?O0:F0,V.map.depthTexture.minFilter=Bn,V.map.depthTexture.magFilter=Bn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=rn,V.map.depthTexture.magFilter=rn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Y=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();J.isPointLight!==!0&&V.updateMatrices(J,w);let tt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let $=0;$<Y;$++){let ct=V.getCamera($);if(J.isPointLight){let j=V.camera,L=V.matrix,nt=J.distance||j.far;nt!==j.far&&(j.far=nt,j.updateProjectionMatrix()),Go.setFromMatrixPosition(J.matrixWorld),j.position.copy(Go),Z0.copy(j.position),Z0.add(Lm[$]),j.up.copy(Dm[$]),j.lookAt(Z0),j.updateMatrixWorld(),L.makeTranslation(-Go.x,-Go.y,-Go.z),Ff.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ff,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,$),i.clear();else{$===0&&(i.setRenderTarget(V.map),i.clear());let j=V.getViewport($);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),K.viewport(o)}n=V.getFrustum($),v(_,w,ct,J,tt,this.type)}V.isPointLightShadow!==!0&&this.type===Er&&M(V,w),V.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(F,I,B)};function M(b,_){let w=t.update(y);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Zn(s.x,s.y,{format:Ms,type:_i}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,w,p,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,w,d,y,null)}function R(b,_,w,F){let I=null,B=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)I=B;else if(I=w.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let K=I.uuid,D=_.uuid,W=c[K];W===void 0&&(W={},c[K]=W);let Z=W[D];Z===void 0&&(Z=I.clone(),W[D]=Z,_.addEventListener("dispose",E)),I=Z}if(I.visible=_.visible,I.wireframe=_.wireframe,F===Er?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:u[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let K=i.properties.get(I);K.light=w}return I}function v(b,_,w,F,I,B){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===Er)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let W=t.update(b),Z=b.material;if(Array.isArray(Z)){let J=W.groups;for(let V=0,A=J.length;V<A;V++){let z=J[V],Y=Z[z.materialIndex];if(Y&&Y.visible){let tt=R(b,Y,F,B);b.onBeforeShadow(i,b,_,w,W,tt,z),i.renderBufferDirect(w,null,W,tt,b,z),b.onAfterShadow(i,b,_,w,W,tt,z)}}}else if(Z.visible){let J=R(b,Z,F,B);b.onBeforeShadow(i,b,_,w,W,J,null),i.renderBufferDirect(w,null,W,J,b,null),b.onAfterShadow(i,b,_,w,W,J,null)}}let D=b.children;for(let W=0,Z=D.length;W<Z;W++)v(D[W],_,w,F,I,B)}function E(b){b.target.removeEventListener("dispose",E);for(let w in c){let F=c[w],I=b.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Nm(i,t){function e(){let N=!1,ut=new Ke,Ct=null,Pt=new Ke(0,0,0,0);return{setMask:function(Ft){Ct!==Ft&&!N&&(i.colorMask(Ft,Ft,Ft,Ft),Ct=Ft)},setLocked:function(Ft){N=Ft},setClear:function(Ft,zt,ce,bt,Ht){Ht===!0&&(Ft*=bt,zt*=bt,ce*=bt),ut.set(Ft,zt,ce,bt),Pt.equals(ut)===!1&&(i.clearColor(Ft,zt,ce,bt),Pt.copy(ut))},reset:function(){N=!1,Ct=null,Pt.set(-1,0,0,0)}}}function n(){let N=!1,ut=!1,Ct=null,Pt=null,Ft=null;return{setReversed:function(zt){if(ut!==zt){let ce=t.get("EXT_clip_control");zt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),ut=zt;let bt=Ft;Ft=null,this.setClear(bt)}},getReversed:function(){return ut},setTest:function(zt){zt?pt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(zt){Ct!==zt&&!N&&(i.depthMask(zt),Ct=zt)},setFunc:function(zt){if(ut&&(zt=rf[zt]),Pt!==zt){switch(zt){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=zt}},setLocked:function(zt){N=zt},setClear:function(zt){Ft!==zt&&(Ft=zt,ut&&(zt=1-zt),i.clearDepth(zt))},reset:function(){N=!1,Ct=null,Pt=null,Ft=null,ut=!1}}}function s(){let N=!1,ut=null,Ct=null,Pt=null,Ft=null,zt=null,ce=null,bt=null,Ht=null;return{setTest:function(Jt){N||(Jt?pt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Jt){ut!==Jt&&!N&&(i.stencilMask(Jt),ut=Jt)},setFunc:function(Jt,At,Te){(Ct!==Jt||Pt!==At||Ft!==Te)&&(i.stencilFunc(Jt,At,Te),Ct=Jt,Pt=At,Ft=Te)},setOp:function(Jt,At,Te){(zt!==Jt||ce!==At||bt!==Te)&&(i.stencilOp(Jt,At,Te),zt=Jt,ce=At,bt=Te)},setLocked:function(Jt){N=Jt},setClear:function(Jt){Ht!==Jt&&(i.clearStencil(Jt),Ht=Jt)},reset:function(){N=!1,ut=null,Ct=null,Pt=null,Ft=null,zt=null,ce=null,bt=null,Ht=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},p={},d=new WeakMap,m=[],y=null,g=!1,x=null,M=null,R=null,v=null,E=null,b=null,_=null,w=new ye(0,0,0),F=0,I=!1,B=null,K=null,D=null,W=null,Z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,A=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(A=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=A>=1):z.indexOf("OpenGL ES")!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=A>=2);let Y=null,tt={},$=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),j=new Ke().fromArray($),L=new Ke().fromArray(ct);function nt(N,ut,Ct,Pt){let Ft=new Uint8Array(4),zt=i.createTexture();i.bindTexture(N,zt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<Ct;ce++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(ut+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return zt}let gt={};gt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(hr),_t(!1),Zt(g0),pt(i.CULL_FACE),st(es);function pt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ue(N,ut){return N===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ut&&p[i.READ_FRAMEBUFFER]===ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ut),p[i.DRAW_FRAMEBUFFER]=ut,p[i.READ_FRAMEBUFFER]=ut,!0):p[N]===ut?!1:(i.bindFramebuffer(N,ut),p[N]=ut,!0)}function re(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),p[N]||null}function fe(N,ut){let Ct=m,Pt=!1;if(N){Ct=d.get(ut),Ct===void 0&&(Ct=[],d.set(ut,Ct));let Ft=N.textures;if(Ct.length!==Ft.length||Ct[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,ce=Ft.length;zt<ce;zt++)Ct[zt]=i.COLOR_ATTACHMENT0+zt;Ct.length=Ft.length,Pt=!0}}else Ct[0]!==i.BACK&&(Ct[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(Ct)}function Ce(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let O={[Os]:i.FUNC_ADD,[wu]:i.FUNC_SUBTRACT,[Au]:i.FUNC_REVERSE_SUBTRACT};O[Eu]=i.MIN,O[Ru]=i.MAX;let lt={[Pu]:i.ZERO,[Iu]:i.ONE,[Lu]:i.SRC_COLOR,[v0]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Fu]:i.DST_COLOR,[Uu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[y0]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Vu]:i.ONE_MINUS_CONSTANT_ALPHA};function st(N,ut,Ct,Pt,Ft,zt,ce,bt,Ht,Jt){if(N===es){g===!0&&(Dt(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),N!==Tu){if(N!==x||Jt!==I){if((M!==Os||E!==Os)&&(i.blendEquation(i.FUNC_ADD),M=Os,E=Os),Jt)switch(N){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFunc(i.ONE,i.ONE);break;case x0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:be("WebGLState: Invalid blending: ",N);break}else switch(N){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case x0:be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _0:be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:be("WebGLState: Invalid blending: ",N);break}R=null,v=null,b=null,_=null,w.set(0,0,0),F=0,x=N,I=Jt}return}Ft=Ft||ut,zt=zt||Ct,ce=ce||Pt,(ut!==M||Ft!==E)&&(i.blendEquationSeparate(O[ut],O[Ft]),M=ut,E=Ft),(Ct!==R||Pt!==v||zt!==b||ce!==_)&&(i.blendFuncSeparate(lt[Ct],lt[Pt],lt[zt],lt[ce]),R=Ct,v=Pt,b=zt,_=ce),(bt.equals(w)===!1||Ht!==F)&&(i.blendColor(bt.r,bt.g,bt.b,Ht),w.copy(bt),F=Ht),x=N,I=!1}function yt(N,ut){N.side===An?Dt(i.CULL_FACE):pt(i.CULL_FACE);let Ct=N.side===Mn;ut&&(Ct=!Ct),_t(Ct),N.blending===Rr&&N.transparent===!1?st(es):st(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Pt=N.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(N){B!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),B=N)}function Zt(N){N!==Su?(pt(i.CULL_FACE),N!==K&&(N===g0?i.cullFace(i.BACK):N===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),K=N}function Xt(N){N!==D&&(V&&i.lineWidth(N),D=N)}function Se(N,ut,Ct){N?(pt(i.POLYGON_OFFSET_FILL),(W!==ut||Z!==Ct)&&(W=ut,Z=Ct,o.getReversed()&&(ut=-ut,Ct=-Ct),i.polygonOffset(ut,Ct))):Dt(i.POLYGON_OFFSET_FILL)}function jt(N){N?pt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function pe(N){N===void 0&&(N=i.TEXTURE0+J-1),Y!==N&&(i.activeTexture(N),Y=N)}function G(N,ut,Ct){Ct===void 0&&(Y===null?Ct=i.TEXTURE0+J-1:Ct=Y);let Pt=tt[Ct];Pt===void 0&&(Pt={type:void 0,texture:void 0},tt[Ct]=Pt),(Pt.type!==N||Pt.texture!==ut)&&(Y!==Ct&&(i.activeTexture(Ct),Y=Ct),i.bindTexture(N,ut||gt[N]),Pt.type=N,Pt.texture=ut)}function Ge(){let N=tt[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(N){be("WebGLState:",N)}}function Kt(){try{i.compressedTexImage3D(...arguments)}catch(N){be("WebGLState:",N)}}function St(){try{i.texSubImage2D(...arguments)}catch(N){be("WebGLState:",N)}}function Be(){try{i.texSubImage3D(...arguments)}catch(N){be("WebGLState:",N)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(N){be("WebGLState:",N)}}function me(){try{i.compressedTexSubImage3D(...arguments)}catch(N){be("WebGLState:",N)}}function P(){try{i.texStorage2D(...arguments)}catch(N){be("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){be("WebGLState:",N)}}function Q(){try{i.texImage2D(...arguments)}catch(N){be("WebGLState:",N)}}function vt(){try{i.texImage3D(...arguments)}catch(N){be("WebGLState:",N)}}function ht(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function Rt(N,ut){u[N]!==ut&&(i.pixelStorei(N,ut),u[N]=ut)}function It(N){j.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function ft(N){L.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),L.copy(N))}function dt(N,ut){let Ct=c.get(ut);Ct===void 0&&(Ct=new WeakMap,c.set(ut,Ct));let Pt=Ct.get(N);Pt===void 0&&(Pt=i.getUniformBlockIndex(ut,N.name),i.uniformBlockBinding(ut,Pt,Pt),Ct.set(N,Pt))}function Lt(N,ut,Ct){let Ft=c.get(ut).get(N);l[Ft]!==Ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,Ct),l[Ft]=Ct)}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,tt={},p={},l={},d=new WeakMap,m=[],y=null,g=!1,x=null,M=null,R=null,v=null,E=null,b=null,_=null,w=new ye(0,0,0),F=0,I=!1,B=null,K=null,D=null,W=null,Z=null,j.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Dt,bindFramebuffer:ue,getBoundFramebuffer:re,drawBuffers:fe,useProgram:Ce,setBlending:st,setMaterial:yt,setFlipSided:_t,setCullFace:Zt,setLineWidth:Xt,setPolygonOffset:Se,setScissorTest:jt,activeTexture:pe,bindTexture:G,unbindTexture:Ge,compressedTexImage2D:Tt,compressedTexImage3D:Kt,texImage2D:Q,texImage3D:vt,pixelStorei:Rt,getParameter:ht,updateUBOMapping:dt,uniformBlockBinding:Lt,texStorage2D:P,texStorage3D:C,texSubImage2D:St,texSubImage3D:Be,compressedTexSubImage2D:ae,compressedTexSubImage3D:me,scissor:It,viewport:ft,reset:Qt}}function Fm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,u=new Set,p,d=new WeakMap,m=new Set,y=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,C){return g?new OffscreenCanvas(P,C):fr("canvas")}function M(P,C,Q){let vt=1,ht=me(P);if((ht.width>Q||ht.height>Q)&&(vt=Q/Math.max(ht.width,ht.height)),vt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Rt=Math.floor(vt*ht.width),It=Math.floor(vt*ht.height);p===void 0&&(p=x(Rt,It));let ft=C?x(Rt,It):p;return ft.width=Rt,ft.height=It,ft.getContext("2d").drawImage(P,0,0,Rt,It),Me("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Rt+"x"+It+")."),ft}else return"data"in P&&Me("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function R(P){return P.type===kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,C,Q,vt,ht,Rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let It;vt&&(It=t.get("EXT_texture_norm16"),It||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=C;if(C===i.RED&&(Q===i.FLOAT&&(ft=i.R32F),Q===i.HALF_FLOAT&&(ft=i.R16F),Q===i.UNSIGNED_BYTE&&(ft=i.R8),Q===i.UNSIGNED_SHORT&&It&&(ft=It.R16_EXT),Q===i.SHORT&&It&&(ft=It.R16_SNORM_EXT)),C===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ft=i.R8UI),Q===i.UNSIGNED_SHORT&&(ft=i.R16UI),Q===i.UNSIGNED_INT&&(ft=i.R32UI),Q===i.BYTE&&(ft=i.R8I),Q===i.SHORT&&(ft=i.R16I),Q===i.INT&&(ft=i.R32I)),C===i.RG&&(Q===i.FLOAT&&(ft=i.RG32F),Q===i.HALF_FLOAT&&(ft=i.RG16F),Q===i.UNSIGNED_BYTE&&(ft=i.RG8),Q===i.UNSIGNED_SHORT&&It&&(ft=It.RG16_EXT),Q===i.SHORT&&It&&(ft=It.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ft=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ft=i.RG16UI),Q===i.UNSIGNED_INT&&(ft=i.RG32UI),Q===i.BYTE&&(ft=i.RG8I),Q===i.SHORT&&(ft=i.RG16I),Q===i.INT&&(ft=i.RG32I)),C===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),Q===i.UNSIGNED_INT&&(ft=i.RGB32UI),Q===i.BYTE&&(ft=i.RGB8I),Q===i.SHORT&&(ft=i.RGB16I),Q===i.INT&&(ft=i.RGB32I)),C===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ft=i.RGBA32UI),Q===i.BYTE&&(ft=i.RGBA8I),Q===i.SHORT&&(ft=i.RGBA16I),Q===i.INT&&(ft=i.RGBA32I)),C===i.RGB&&(Q===i.UNSIGNED_SHORT&&It&&(ft=It.RGB16_EXT),Q===i.SHORT&&It&&(ft=It.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),C===i.RGBA){let dt=Rt?io:ke.getTransfer(ht);Q===i.FLOAT&&(ft=i.RGBA32F),Q===i.HALF_FLOAT&&(ft=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ft=dt===Ye?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&It&&(ft=It.RGBA16_EXT),Q===i.SHORT&&It&&(ft=It.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function _(P,C){let Q;return P?C===null||C===xi||C===zs?Q=i.DEPTH24_STENCIL8:C===kn?Q=i.DEPTH32F_STENCIL8:C===Pr&&(Q=i.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===xi||C===zs?Q=i.DEPTH_COMPONENT24:C===kn?Q=i.DEPTH_COMPONENT32F:C===Pr&&(Q=i.DEPTH_COMPONENT16),Q}function w(P,C){return R(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==Bn?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function F(P){let C=new WeakRef(P);n.get(P).__ref=C,m.add(C),y.register(P,C,C)}function I(P){let C=n.get(P).__ref;C!==void 0&&(m.delete(C),y.unregister(C))}function B(P){D(P.target)}function K(P){W(P.target)}function D(P){P.removeEventListener("dispose",B),I(P),J(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function W(P){P.removeEventListener("dispose",K),I(P),A(P)}function Z(){for(let P of m){let C=P.deref();C!==void 0&&(C.isRenderTarget===!0?W(C):D(C))}m.clear(),u.clear()}function J(P){let C=n.get(P);if(C.__webglInit===void 0)return;let Q=P.source,vt=d.get(Q);if(vt){let ht=vt[C.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&V(P),Object.keys(vt).length===0&&d.delete(Q)}n.remove(P)}function V(P){let C=n.get(P);i.deleteTexture(C.__webglTexture);let Q=P.source,vt=d.get(Q);delete vt[C.__cacheKey],o.memory.textures--}function A(P){let C=n.get(P);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Q=P.depthTexture;if(Q&&Q.renderTarget===P&&D(Q),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(C.__webglFramebuffer[ht]))for(let Rt=0;Rt<C.__webglFramebuffer[ht].length;Rt++)i.deleteFramebuffer(C.__webglFramebuffer[ht][Rt]);else i.deleteFramebuffer(C.__webglFramebuffer[ht]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ht])}else{if(Array.isArray(C.__webglFramebuffer))for(let ht=0;ht<C.__webglFramebuffer.length;ht++)i.deleteFramebuffer(C.__webglFramebuffer[ht]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ht=0;ht<C.__webglColorRenderbuffer.length;ht++)C.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ht]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let vt=P.textures;for(let ht=0,Rt=vt.length;ht<Rt;ht++){let It=n.get(vt[ht]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),o.memory.textures--),n.remove(vt[ht])}n.remove(P)}let z=0;function Y(){z=0}function tt(){return z}function $(P){z=P}function ct(){let P=z;return P>=s.maxTextures&&Me("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,P}function j(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.mipmapsAutoUpdate),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function L(P,C){let Q=n.get(P);if(P.isVideoTexture&&Be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Q.__version!==P.version){let vt=P.image;if(vt===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{st(Q,P,C);return}}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+C)}function nt(P,C){let Q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){st(Q,P,C);return}else P.isExternalTexture&&(Q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+C)}function gt(P,C){let Q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){st(Q,P,C);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+C)}function pt(P,C){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){yt(Q,P,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+C)}let Dt={[ds]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},ue={[rn]:i.NEAREST,[yl]:i.NEAREST_MIPMAP_NEAREST,[R0]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Xu]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},re={[Zu]:i.NEVER,[B0]:i.ALWAYS,[$u]:i.LESS,[F0]:i.LEQUAL,[Ku]:i.EQUAL,[O0]:i.GEQUAL,[Qu]:i.GREATER,[ju]:i.NOTEQUAL};function fe(P,C){let Q=C.magFilter,vt=C.minFilter;if(C.type===kn&&C.format!==Pi&&C.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((Q!==rn||vt!==rn&&vt!==yl)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=rn,vt=vt!==rn&&vt!==Bn&&C.mipmaps.length>0?yl:rn),i.texParameteri(P,i.TEXTURE_WRAP_S,Dt[C.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Dt[C.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Dt[C.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ue[Q]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ue[vt]),C.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,re[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===rn||C.minFilter!==R0&&C.minFilter!==Bs||C.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Ce(P,C){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",B),F(C));let vt=C.source,ht=d.get(vt);ht===void 0&&(ht={},d.set(vt,ht));let Rt=j(C);if(Rt!==P.__cacheKey){ht[Rt]===void 0&&(ht[Rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ht[Rt].usedTimes++;let It=ht[P.__cacheKey];It!==void 0&&(ht[P.__cacheKey].usedTimes--,It.usedTimes===0&&V(C)),P.__cacheKey=Rt,P.__webglTexture=ht[Rt].texture}return Q}function O(P,C,Q){return Math.floor(Math.floor(P/Q)/C)}function lt(P,C,Q,vt){let Rt=P.updateRanges;if(Rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Q,vt,C.data);else{Rt.sort((Qt,N)=>Qt.start-N.start);let It=0;for(let Qt=1;Qt<Rt.length;Qt++){let N=Rt[It],ut=Rt[Qt],Ct=N.start+N.count,Pt=O(ut.start,C.width,4),Ft=O(N.start,C.width,4);ut.start<=Ct+1&&Pt===Ft&&O(ut.start+ut.count-1,C.width,4)===Pt?N.count=Math.max(N.count,ut.start+ut.count-N.start):(++It,Rt[It]=ut)}Rt.length=It+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Qt=0,N=Rt.length;Qt<N;Qt++){let ut=Rt[Qt],Ct=Math.floor(ut.start/4),Pt=Math.ceil(ut.count/4),Ft=Ct%C.width,zt=Math.floor(Ct/C.width),ce=Pt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,Ft,zt,ce,bt,Q,vt,C.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function st(P,C,Q){let vt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(vt=i.TEXTURE_3D);let ht=Ce(P,C),Rt=C.source;e.bindTexture(vt,P.__webglTexture,i.TEXTURE0+Q);let It=n.get(Rt);if(Rt.version!==It.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let bt=ke.getPrimaries(ke.workingColorSpace),Ht=C.colorSpace===is?null:ke.getPrimaries(C.colorSpace),Jt=C.colorSpace===is||bt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let dt=M(C.image,!1,s.maxTextureSize);dt=ae(C,dt);let Lt=r.convert(C.format,C.colorSpace),Qt=r.convert(C.type),N=b(C.internalFormat,Lt,Qt,C.normalized,C.colorSpace,C.isVideoTexture);fe(vt,C);let ut,Ct=C.mipmaps,Pt=C.isVideoTexture!==!0,Ft=It.__version===void 0||ht===!0,zt=Rt.dataReady,ce=w(C,dt);if(C.isDepthTexture)N=_(C.format===Bi,C.type),Ft&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,N,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,N,dt.width,dt.height,0,Lt,Qt,null));else if(C.isDataTexture)if(Ct.length>0){Pt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ce,N,Ct[0].width,Ct[0].height);for(let bt=0,Ht=Ct.length;bt<Ht;bt++)ut=Ct[bt],Pt?zt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ut.width,ut.height,Lt,Qt,ut.data):e.texImage2D(i.TEXTURE_2D,bt,N,ut.width,ut.height,0,Lt,Qt,ut.data);C.generateMipmaps=!1}else Pt?(Ft&&e.texStorage2D(i.TEXTURE_2D,ce,N,dt.width,dt.height),zt&&lt(C,dt,Lt,Qt)):e.texImage2D(i.TEXTURE_2D,0,N,dt.width,dt.height,0,Lt,Qt,dt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Pt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,N,Ct[0].width,Ct[0].height,dt.depth);for(let bt=0,Ht=Ct.length;bt<Ht;bt++)if(ut=Ct[bt],C.format!==vi)if(Lt!==null)if(Pt){if(zt)if(C.layerUpdates.size>0){let Jt=Y0(ut.width,ut.height,C.format,C.type);for(let At of C.layerUpdates){let Te=ut.data.subarray(At*Jt/ut.data.BYTES_PER_ELEMENT,(At+1)*Jt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,At,ut.width,ut.height,1,Lt,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ut.width,ut.height,dt.depth,Lt,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,N,ut.width,ut.height,dt.depth,0,ut.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ut.width,ut.height,dt.depth,Lt,Qt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,N,ut.width,ut.height,dt.depth,0,Lt,Qt,ut.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Pt&&Ft&&e.texStorage2D(i.TEXTURE_2D,ce,N,Ct[0].width,Ct[0].height);for(let bt=0,Ht=Ct.length;bt<Ht;bt++)ut=Ct[bt],C.format!==vi?Lt!==null?Pt?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,ut.width,ut.height,Lt,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,N,ut.width,ut.height,0,ut.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?zt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ut.width,ut.height,Lt,Qt,ut.data):e.texImage2D(i.TEXTURE_2D,bt,N,ut.width,ut.height,0,Lt,Qt,ut.data)}else if(C.isDataArrayTexture)if(Pt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,N,dt.width,dt.height,dt.depth),zt)if(C.layerUpdates.size>0){let bt=Y0(dt.width,dt.height,C.format,C.type);for(let Ht of C.layerUpdates){let Jt=dt.data.subarray(Ht*bt/dt.data.BYTES_PER_ELEMENT,(Ht+1)*bt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,dt.width,dt.height,1,Lt,Qt,Jt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Lt,Qt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,dt.width,dt.height,dt.depth,0,Lt,Qt,dt.data);else if(C.isData3DTexture)Pt?(Ft&&e.texStorage3D(i.TEXTURE_3D,ce,N,dt.width,dt.height,dt.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Lt,Qt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,N,dt.width,dt.height,dt.depth,0,Lt,Qt,dt.data);else if(C.isFramebufferTexture){if(Ft)if(Pt)e.texStorage2D(i.TEXTURE_2D,ce,N,dt.width,dt.height);else{let bt=dt.width,Ht=dt.height;for(let Jt=0;Jt<ce;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,N,bt,Ht,0,Lt,Qt,null),bt>>=1,Ht>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==bt){bt.appendChild(dt),u.add(C),bt.onpaint=Te=>{let Je=Te.changedElements;for(let bn of u)Je.includes(bn.image)&&(bn.needsUpdate=!0)},bt.requestPaint();return}let Ht;try{Ht=bt.getElementImageDefaultSize(dt)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;bt.requestPaint();return}let Jt=Math.ceil(Ht.width),At=Math.ceil(Ht.height);if(Jt===0||At===0)return;(Ft||P.__width!==Jt||P.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,At,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Jt,P.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,dt,{width:Jt,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Pt&&Ft){let bt=me(Ct[0]);e.texStorage2D(i.TEXTURE_2D,ce,N,bt.width,bt.height)}for(let bt=0,Ht=Ct.length;bt<Ht;bt++)ut=Ct[bt],Pt?zt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Lt,Qt,ut):e.texImage2D(i.TEXTURE_2D,bt,N,Lt,Qt,ut);C.generateMipmaps=!1}else if(Pt){if(Ft){let bt=me(dt);e.texStorage2D(i.TEXTURE_2D,ce,N,bt.width,bt.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Qt,dt)}else e.texImage2D(i.TEXTURE_2D,0,N,Lt,Qt,dt);R(C)&&C.mipmapsAutoUpdate===!0&&v(vt),It.__version=Rt.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function yt(P,C,Q){if(C.image.length!==6)return;let vt=Ce(P,C),ht=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Q);let Rt=n.get(ht);if(ht.version!==Rt.__version||vt===!0){e.activeTexture(i.TEXTURE0+Q);let It=ke.getPrimaries(ke.workingColorSpace),ft=C.colorSpace===is?null:ke.getPrimaries(C.colorSpace),dt=C.colorSpace===is||It===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Lt=C.isCompressedTexture||C.image[0].isCompressedTexture,Qt=C.image[0]&&C.image[0].isDataTexture,N=[];for(let At=0;At<6;At++)!Lt&&!Qt?N[At]=M(C.image[At],!0,s.maxCubemapSize):N[At]=Qt?C.image[At].image:C.image[At],N[At]=ae(C,N[At]);let ut=N[0],Ct=r.convert(C.format,C.colorSpace),Pt=r.convert(C.type),Ft=b(C.internalFormat,Ct,Pt,C.normalized,C.colorSpace),zt=C.isVideoTexture!==!0,ce=Rt.__version===void 0||vt===!0,bt=ht.dataReady,Ht=w(C,ut);fe(i.TEXTURE_CUBE_MAP,C);let Jt;if(C.isDepthTexture){if(Ft=_(C.format===Bi,C.type),ce)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,ut.width,ut.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ft,ut.width,ut.height,0,Ct,Pt,null)}else if(Lt){zt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Ft,ut.width,ut.height);for(let At=0;At<6;At++){Jt=N[At].mipmaps;for(let Te=0;Te<Jt.length;Te++){let Je=Jt[Te];C.format!==vi?Ct!==null?zt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Te,0,0,Je.width,Je.height,Ct,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Te,Ft,Je.width,Je.height,0,Je.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Te,0,0,Je.width,Je.height,Ct,Pt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Te,Ft,Je.width,Je.height,0,Ct,Pt,Je.data)}}}else{if(Jt=C.mipmaps,zt&&ce){Jt.length>0&&Ht++;let At=me(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,Ft,At.width,At.height)}for(let At=0;At<6;At++)if(Qt){zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,N[At].width,N[At].height,Ct,Pt,N[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ft,N[At].width,N[At].height,0,Ct,Pt,N[At].data);for(let Te=0;Te<Jt.length;Te++){let bn=Jt[Te].image[At].image;zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Te+1,0,0,bn.width,bn.height,Ct,Pt,bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Te+1,Ft,bn.width,bn.height,0,Ct,Pt,bn.data)}}else{zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Ct,Pt,N[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ft,Ct,Pt,N[At]);for(let Te=0;Te<Jt.length;Te++){let Je=Jt[Te];zt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Te+1,0,0,Ct,Pt,Je.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Te+1,Ft,Ct,Pt,Je.image[At])}}}R(C)&&C.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Rt.__version=ht.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function _t(P,C,Q,vt,ht,Rt){let It=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),dt=b(Q.internalFormat,It,ft,Q.normalized,Q.colorSpace),Lt=n.get(C),Qt=n.get(Q);if(Qt.__renderTarget=C,!Lt.__hasExternalTextures){let N=Math.max(1,C.width>>Rt),ut=Math.max(1,C.height>>Rt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,Rt,dt,N,ut,C.depth,0,It,ft,null):e.texImage2D(ht,Rt,dt,N,ut,0,It,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),St(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ht,Qt.__webglTexture,0,Kt(C)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ht,Qt.__webglTexture,Rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(P,C,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),C.depthBuffer){let vt=C.depthTexture,ht=vt&&vt.isDepthTexture?vt.type:null,Rt=_(C.stencilBuffer,ht),It=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(C),Rt,C.width,C.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(C),Rt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,P)}else{let vt=C.textures;for(let ht=0;ht<vt.length;ht++){let Rt=vt[ht],It=r.convert(Rt.format,Rt.colorSpace),ft=r.convert(Rt.type),dt=b(Rt.internalFormat,It,ft,Rt.normalized,Rt.colorSpace);St(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt(C),dt,C.width,C.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt(C),dt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,dt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xt(P,C,Q){let vt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(C.depthTexture);ht.__renderTarget=C;let Rt=vt?C.depthTexture.image[0]:C.depthTexture.image;(!ht.__webglTexture||Rt.width!==C.width||Rt.height!==C.height)&&(Rt.width=C.width,Rt.height=C.height,C.depthTexture.needsUpdate=!0),vt?pt(C.depthTexture,0):L(C.depthTexture,0);let It=ht.__webglTexture,ft=Kt(C),dt=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Lt=C.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Pi)St(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,dt,It,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,dt,It,0);else if(C.depthTexture.format===Bi)St(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,dt,It,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,dt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(P){let C=n.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let vt=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),vt){let ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,vt.removeEventListener("dispose",ht)};vt.addEventListener("dispose",ht),C.__depthDisposeCallback=ht}C.__boundDepthTexture=vt}if(P.depthTexture&&!C.__autoAllocateDepthBuffer)if(Q)for(let vt=0;vt<6;vt++)Xt(C.__webglFramebuffer[vt],P,vt);else P.texture.mipmaps.length>0?Xt(C.__webglFramebuffer[0],P,0):Xt(C.__webglFramebuffer,P,0);else if(Q){C.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[vt]),C.__webglDepthbuffer[vt]===void 0)C.__webglDepthbuffer[vt]=i.createRenderbuffer(),Zt(C.__webglDepthbuffer[vt],P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=C.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Rt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Zt(C.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(P,C,Q){let vt=n.get(P);C!==void 0&&_t(vt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Se(P)}function pe(P){let C=P.texture,Q=n.get(P),vt=n.get(C);P.addEventListener("dispose",K),F(P);let ht=P.textures,Rt=P.isWebGLCubeRenderTarget===!0,It=ht.length>1;if(It||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=C.version,o.memory.textures++),Rt){Q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(C.mipmaps.length>0){Q.__webglFramebuffer[ft]=[];for(let dt=0;dt<C.mipmaps.length;dt++)Q.__webglFramebuffer[ft][dt]=i.createFramebuffer()}else Q.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ft=0;ft<C.mipmaps.length;ft++)Q.__webglFramebuffer[ft]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(It)for(let ft=0,dt=ht.length;ft<dt;ft++){let Lt=n.get(ht[ft]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&St(P)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ft=0;ft<ht.length;ft++){let dt=ht[ft];Q.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ft]);let Lt=r.convert(dt.format,dt.colorSpace),Qt=r.convert(dt.type),N=b(dt.internalFormat,Lt,Qt,dt.normalized,dt.colorSpace,P.isXRRenderTarget===!0),ut=Kt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(Q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),fe(i.TEXTURE_CUBE_MAP,C);for(let ft=0;ft<6;ft++)if(C.mipmaps.length>0)for(let dt=0;dt<C.mipmaps.length;dt++)_t(Q.__webglFramebuffer[ft][dt],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,dt);else _t(Q.__webglFramebuffer[ft],P,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);R(C)?v(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(It){for(let ft=0,dt=ht.length;ft<dt;ft++){let Lt=ht[ft],Qt=n.get(Lt),N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Qt.__webglTexture),fe(N,Lt),_t(Q.__webglFramebuffer,P,Lt,i.COLOR_ATTACHMENT0+ft,N,0),R(Lt)&&v(N)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,vt.__webglTexture),fe(ft,C),C.mipmaps.length>0)for(let dt=0;dt<C.mipmaps.length;dt++)_t(Q.__webglFramebuffer[dt],P,C,i.COLOR_ATTACHMENT0,ft,dt);else _t(Q.__webglFramebuffer,P,C,i.COLOR_ATTACHMENT0,ft,0);R(C)?v(ft):C.mipmaps.length>0&&i.texParameteri(ft,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Se(P)}function G(P){let C=P.textures;for(let Q=0,vt=C.length;Q<vt;Q++){let ht=C[Q];if(R(ht)&&ht.mipmapsAutoUpdate===!0){let Rt=E(P),It=n.get(ht).__webglTexture;e.bindTexture(Rt,It),v(Rt),e.unbindTexture()}}}let Ge=[];function Tt(P){if(P.samples>0){if(St(P)===!1){let C=P.textures,Q=P.width,vt=P.height,ht=i.COLOR_BUFFER_BIT,Rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(P),ft=C.length>1;if(ft)for(let Lt=0;Lt<C.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<C.length;Lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let Qt=n.get(C[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,Q,vt,0,0,Q,vt,ht,i.NEAREST),l===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+Lt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ge.push(Rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Lt=0;Lt<C.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let Qt=n.get(C[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let C=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Kt(P){return Math.min(s.maxSamples,P.samples)}function St(P){let C=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Be(P){let C=o.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function ae(P,C){let Q=P.colorSpace,vt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==no&&Q!==is&&(ke.getTransfer(Q)===Ye?(vt!==vi||ht!==Wn)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):be("WebGLTextures: Unsupported texture color space:",Q)),C}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ct,this.resetTextureUnits=Y,this.getTextureUnits=tt,this.setTextureUnits=$,this.setTexture2D=L,this.setTexture2DArray=nt,this.setTexture3D=gt,this.setTextureCube=pt,this.rebindTextures=jt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=St,this.dispose=Z}function Om(i,t){function e(n,s=is){let r,o=ke.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===L0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===D0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===P0)return i.BYTE;if(n===I0)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===U0)return i.ALPHA;if(n===N0)return i.RGB;if(n===vi)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Uo||n===No||n===Fo||n===Oo)if(o===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Rl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Bo||n===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return o===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Jl||n===Zl||n===$l||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===jl||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===zo||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zm=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:Bm,fragmentShader:zm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gn(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,m=null,y=typeof XRWebGLBinding<"u",g=new ih,x={},M=e.getContextAttributes(),R=null,v=null,E=[],b=[],_=new wt,w=null,F=null,I=new In;I.viewport=new Ke;let B=new In;B.viewport=new Ke;let K=[I,B],D=new vl,W=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let L=E[j];return L===void 0&&(L=new xr,E[j]=L),L.getTargetRaySpace()},this.getControllerGrip=function(j){let L=E[j];return L===void 0&&(L=new xr,E[j]=L),L.getGripSpace()},this.getHand=function(j){let L=E[j];return L===void 0&&(L=new xr,E[j]=L),L.getHandSpace()};function J(j){let L=b.indexOf(j.inputSource);if(L===-1)return;let nt=E[L];nt!==void 0&&(nt.update(j.inputSource,j.frame,c||o),nt.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",A);for(let j=0;j<E.length;j++){let L=b[j];L!==null&&(b[j]=null,E[j].disconnect(L))}W=null,Z=null,g.reset();for(let j in x)delete x[j];if(t.setRenderTarget(R),d=null,p=null,u=null,s=null,v=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),F!==null){let j=F.camera;j.fov=F.fov,j.zoom=F.zoom,j.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",V),s.addEventListener("inputsourceschange",A),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,gt=null,pt=null;M.depth&&(pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=M.stencil?Bi:Pi,gt=M.stencil?zs:xi);let Dt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Dt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Zn(p.textureWidth,p.textureHeight,{format:vi,type:Wn,depthTexture:new Qi(p.textureWidth,p.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let nt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Zn(d.framebufferWidth,d.framebufferHeight,{format:vi,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function A(j){for(let L=0;L<j.removed.length;L++){let nt=j.removed[L],gt=b.indexOf(nt);gt>=0&&(b[gt]=null,E[gt].disconnect(nt))}for(let L=0;L<j.added.length;L++){let nt=j.added[L],gt=b.indexOf(nt);if(gt===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=b.length){b.push(nt),gt=Dt;break}else if(b[Dt]===null){b[Dt]=nt,gt=Dt;break}if(gt===-1)break}let pt=E[gt];pt&&pt.connect(nt)}}function z(j,L){L===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(L.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let L=j.near,nt=j.far;g.texture!==null&&(g.depthNear>0&&(L=g.depthNear),g.depthFar>0&&(nt=g.depthFar)),D.near=B.near=I.near=L,D.far=B.far=I.far=nt,(W!==D.near||Z!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),W=D.near,Z=D.far),D.layers.mask=j.layers.mask|6,I.layers.mask=D.layers.mask&-5,B.layers.mask=D.layers.mask&-3;let gt=j.parent,pt=D.cameras;z(D,gt);for(let Dt=0;Dt<pt.length;Dt++)z(pt[Dt],gt);D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&j.isPerspectiveCamera&&(F={camera:j,fov:j.fov,zoom:j.zoom}),Y(j,D,gt)};function Y(j,L,nt){nt===null?j.matrix.copy(L.matrixWorld):(j.matrix.copy(nt.matrixWorld),j.matrix.invert(),j.matrix.multiply(L.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(L.projectionMatrix),j.projectionMatrixInverse.copy(L.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=pr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(j){return x[j]};let tt=null;function $(j,L){if(h=L.getViewerPose(c||o),m=L,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let gt=!1;nt.length!==D.cameras.length&&(D.cameras.length=0,gt=!0);for(let re=0;re<nt.length;re++){let fe=nt[re],Ce=null;if(d!==null)Ce=d.getViewport(fe);else{let lt=u.getViewSubImage(p,fe);Ce=lt.viewport,re===0&&(t.setRenderTargetTextures(v,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(v))}let O=K[re];O===void 0&&(O=new In,O.layers.enable(re),O.viewport=new Ke,K[re]=O),O.matrix.fromArray(fe.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(fe.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),re===0&&(D.matrix.copy(O.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),gt===!0&&D.cameras.push(O)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let re=u.getDepthInformation(nt[0]);re&&re.isValid&&re.texture&&g.init(re,s.renderState)}if(pt&&pt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let re=0;re<nt.length;re++){let fe=nt[re].camera;if(fe){let Ce=x[fe];Ce||(Ce=new uo,x[fe]=Ce);let O=u.getCameraImage(fe);Ce.sourceTexture=O}}}}for(let nt=0;nt<E.length;nt++){let gt=b[nt],pt=E[nt];gt!==null&&pt!==void 0&&pt.update(gt,L,c||o)}tt&&tt(j,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),m=null}let ct=new Of;ct.setAnimationLoop($),this.setAnimationLoop=function(j){tt=j},this.dispose=function(){}}},km=new Xe,Yf=new Pe;Yf.set(-1,0,0,0,1,0,0,0,1);function Gm(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,W0(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,M,R,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),u(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&d(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,M,R):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Mn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Mn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=t.get(x),R=M.envMap,v=M.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(km.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yf),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,M,R){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=R*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function u(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Mn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let M=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vm(i,t,e,n){let s={},r={};function o(M,R){let v=R.program;n.uniformBlockBinding(M,v,s[M.id])}function a(M,R){let v=s[M.id];v===void 0&&(m(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",g));let E=R.program;n.updateUBOMapping(M,E);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let R=i.createBuffer(),v=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(M){let R=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let b=0,_=v.length;b<_;b++){let w=v[b];if(Array.isArray(w))for(let F=0,I=w.length;F<I;F++)h(w[F],b,F,E);else h(w,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,R,v,E){if(p(M,R,v,E)===!0){let b=M.__offset,_=M.value;if(Array.isArray(_)){let w=0;for(let F=0;F<_.length;F++){let I=_[F],B=y(I,!0);u(I,M.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function u(M,R,v){typeof M=="number"||typeof M=="boolean"?R[v]=M:M.isMatrix3?(R[v]=M.elements[0],R[v+1]=M.elements[1],R[v+2]=M.elements[2],R[v+3]=0,R[v+4]=M.elements[3],R[v+5]=M.elements[4],R[v+6]=M.elements[5],R[v+7]=0,R[v+8]=M.elements[6],R[v+9]=M.elements[7],R[v+10]=M.elements[8],R[v+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-v),v):M.toArray(R,v)}function p(M,R,v,E){let b=M.value,_=R+"_"+v;if(Array.isArray(b)){E[_]===void 0&&(E[_]=[]);let w=E[_],F=!1;for(let I=0;I<b.length;I++)d(b[I],w,I)===!0&&(F=!0);return F}return d(b,E,_)}function d(M,R,v){if(R[v]===void 0)return typeof M=="number"||typeof M=="boolean"?R[v]=M:ArrayBuffer.isView(M)?R[v]=M.slice():R[v]=M.clone(),!0;{let E=R[v];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return R[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function m(M){let R=M.uniforms,v=0,E=16;for(let _=0,w=R.length;_<w;_++){let F=Array.isArray(R[_])?R[_]:[R[_]];for(let I=0,B=F.length;I<B;I++){let K=F[I],D=Array.isArray(K.value)?K.value:[K.value],W=Array.isArray(R[_])||Array.isArray(K.value),Z=v;for(let V=0,A=D.length;V<A;V++){let z=D[V],Y=y(z,W),tt=v%E,$=tt%Y.boundary,ct=tt+$;v+=$,ct!==0&&E-ct<Y.storage&&(v+=E-ct),V===0&&(Z=v),v+=Y.storage}let J=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new J((v-Z)/Float32Array.BYTES_PER_ELEMENT),K.__offset=Z}}let b=v%E;return b>0&&(v+=E-b),M.__size=v,M.__cache={},this}function y(M,R){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(M){let R=M.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var Hm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function Wm(){return zi===null&&(zi=new oo(Hm,16,16,Ms,_i),zi.name="DFG_LUT",zi.minFilter=Bn,zi.magFilter=Bn,zi.wrapS=Ei,zi.wrapT=Ei,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var cc=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=Wn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=d,g=new Set([Al,wl,Tl]),x=new Set([Wn,xi,Pr,zs,Sl,bl]),M=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,_=[],w=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,K=null,D=null,W=null,Z=null;this._outputColorSpace=Tn;let J=0,V=0,A=null,z=-1,Y=null,tt=new Ke,$=new Ke,ct=null,j=new ye(0),L=0,nt=e.width,gt=e.height,pt=1,Dt=null,ue=null,re=new Ke(0,0,nt,gt),fe=new Ke(0,0,nt,gt),Ce=!1,O=new ps,lt=new Za,st=!1,yt=!1,_t=new Xe,Zt=new k,Xt=new Ke,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function pe(){return A===null?pt:1}let G=n;function Ge(T,q){return e.getContext(T,q)}let Tt,Kt,St,Be,ae,me,P,C,Q,vt,ht,Rt,It,ft,dt,Lt,Qt,N,ut,Ct,Pt,Ft,zt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",At,!1),G===null){let q="webgl2";if(G=Ge(q,T),G===null)throw Ge(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),be("WebGLRenderer: "+T.message),T}function ce(){Tt=new e4(G),Tt.init(),Pt=new Om(G,Tt),Kt=new Wp(G,Tt,t,Pt),St=new Nm(G,Tt),Kt.reversedDepthBuffer&&p&&St.buffers.depth.setReversed(!0),D=G.createFramebuffer(),W=G.createFramebuffer(),Z=G.createFramebuffer(),Be=new s4(G),ae=new Mm,me=new Fm(G,Tt,St,ae,Kt,Pt,Be),P=new t4(I),C=new i2(G),Ft=new Vp(G,C),Q=new n4(G,C,Be,Ft),vt=new o4(G,Q,C,Ft,Be),N=new r4(G,Kt,me),dt=new Xp(ae),ht=new ym(I,P,Tt,Kt,Ft,dt),Rt=new Gm(I,ae),It=new bm,ft=new Rm(Tt),Qt=new Gp(I,P,St,vt,m,l),Lt=new Um(I,vt,Kt),zt=new Vm(G,Be,Kt,St),ut=new Hp(G,Tt,Be),Ct=new i4(G,Tt,Be),Be.programs=ht.programs,I.capabilities=Kt,I.extensions=Tt,I.properties=ae,I.renderLists=It,I.shadowMap=Lt,I.state=St,I.info=Be}y!==Wn&&(F=new l4(y,e.width,e.height,a,s,r));let bt=new sh(I,G);this.xr=bt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Tt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Tt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(T){T===void 0||T===pt||(pt=T,this.setSize(nt,gt,!1))},this.getSize=function(T){return T.set(nt,gt)},this.setSize=function(T,q,at=!0){if(bt.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=T,gt=q,e.width=Math.floor(T*pt),e.height=Math.floor(q*pt),at===!0&&(e.style.width=T+"px",e.style.height=q+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(nt*pt,gt*pt).floor()},this.setDrawingBufferSize=function(T,q,at){nt=T,gt=q,pt=at,e.width=Math.floor(T*at),e.height=Math.floor(q*at),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.setEffects=function(T){if(y===Wn){be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let q=0;q<T.length;q++)if(T[q].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(re)},this.setViewport=function(T,q,at,et){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,q,at,et),St.viewport(tt.copy(re).multiplyScalar(pe()).round())},this.getScissor=function(T){return T.copy(fe)},this.setScissor=function(T,q,at,et){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,q,at,et),St.scissor($.copy(fe).multiplyScalar(pe()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(T){St.setScissorTest(Ce=T)},this.setOpaqueSort=function(T){Dt=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,at=!0){let et=0;if(T){let it=!1;if(A!==null){let Ut=A.texture.format;it=g.has(Ut)}if(it){let Ut=A.texture.type,ne=x.has(Ut),Bt=Qt.getClearColor(),qt=Qt.getClearAlpha(),de=Bt.r,ie=Bt.g,Re=Bt.b;ne?(M[0]=de,M[1]=ie,M[2]=Re,M[3]=qt,G.clearBufferuiv(G.COLOR,0,M)):(R[0]=de,R[1]=ie,R[2]=Re,R[3]=qt,G.clearBufferiv(G.COLOR,0,R))}else et|=G.COLOR_BUFFER_BIT}q&&(et|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(et|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&G.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),K=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),F!==null&&F.dispose(),Qt.dispose(),It.dispose(),ft.dispose(),me.dispose(),ae.dispose(),P.dispose(),vt.dispose(),Q.dispose(),Ft.dispose(),zt.dispose(),ht.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Cn),bt.removeEventListener("sessionend",Xo),bi.stop()};function Ht(T){T.preventDefault(),k0("WebGLRenderer: Context Lost."),B=!0}function Jt(){k0("WebGLRenderer: Context Restored."),B=!1;let T=Be.autoReset,q=Lt.enabled,at=Lt.autoUpdate,et=Lt.needsUpdate,it=Lt.type;ce(),Be.autoReset=T,Lt.enabled=q,Lt.autoUpdate=at,Lt.needsUpdate=et,Lt.type=it}function At(T){be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Te(T){let q=T.target;q.removeEventListener("dispose",Te),Je(q)}function Je(T){bn(T),ae.remove(T)}function bn(T){let q=ae.get(T).programs;q!==void 0&&(q.forEach(function(at){ht.releaseProgram(at)}),(T.isShaderMaterial||T.isNodeMaterial)&&ht.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,at,et,it,Ut){q===null&&(q=Se);let ne=it.isMesh&&it.matrixWorld.determinantAffine()<0,Bt=Yo(T,q,at,et,it);St.setMaterial(et,ne);let qt=at.index,de=1;if(et.wireframe===!0){if(qt=Q.getWireframeAttribute(at),qt===void 0)return;de=2}let ie=at.drawRange,Re=at.attributes.position,te=ie.start*de,Ie=(ie.start+ie.count)*de;Ut!==null&&(te=Math.max(te,Ut.start*de),Ie=Math.min(Ie,(Ut.start+Ut.count)*de)),qt!==null?(te=Math.max(te,0),Ie=Math.min(Ie,qt.count)):Re!=null&&(te=Math.max(te,0),Ie=Math.min(Ie,Re.count));let Qe=Ie-te;if(Qe<0||Qe===1/0)return;Ft.setup(it,et,Bt,at,qt);let Ze,qe=ut;if(qt!==null&&(Ze=C.get(qt),qe=Ct,qe.setIndex(Ze)),it.isMesh)et.wireframe===!0?(St.setLineWidth(et.wireframeLinewidth*pe()),qe.setMode(G.LINES)):qe.setMode(G.TRIANGLES);else if(it.isLine){let pn=et.linewidth;pn===void 0&&(pn=1),St.setLineWidth(pn*pe()),it.isLineSegments?qe.setMode(G.LINES):it.isLineLoop?qe.setMode(G.LINE_LOOP):qe.setMode(G.LINE_STRIP)}else it.isPoints?qe.setMode(G.POINTS):it.isSprite&&qe.setMode(G.TRIANGLES);if(it.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))qe.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let pn=it._multiDrawStarts,ee=it._multiDrawCounts,mn=it._multiDrawCount,Ve=qt?C.get(qt).bytesPerElement:1,si=ae.get(et).currentProgram.getUniforms();for(let vn=0;vn<mn;vn++)si.setValue(G,"_gl_DrawID",vn),qe.render(pn[vn]/Ve,ee[vn])}else if(it.isInstancedMesh)qe.renderInstances(te,Qe,it.count);else if(at.isInstancedBufferGeometry){let pn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,ee=Math.min(at.instanceCount,pn);qe.renderInstances(te,Qe,ee)}else qe.render(te,Qe)};function bs(T,q,at,et){K!==null&&T.isNodeMaterial&&K.setObject(et,T),st===!0&&dt.setState(T,at,!1),T.transparent===!0&&T.side===An&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,rs(T,q,et),T.side=gi,T.needsUpdate=!0,rs(T,q,et),T.side=An):rs(T,q,et)}this.compile=function(T,q,at=null){at===null&&(at=T),K!==null&&K.renderStart(T,q,at),b=ft.get(at),b.init(q),w.push(b),at.traverseVisible(function(it){it.isLight&&it.layers.test(q.layers)&&(b.pushLight(it),it.castShadow&&b.pushShadow(it))}),T!==at&&T.traverseVisible(function(it){it.isLight&&it.layers.test(q.layers)&&(b.pushLight(it),it.castShadow&&b.pushShadow(it))}),b.setupLights(),K!==null&&K.updateLights(b.state.lightsArray),yt=this.localClippingEnabled,st=dt.init(this.clippingPlanes,yt),st===!0&&dt.setGlobalState(this.clippingPlanes,q),K!==null&&Lt.render(b.state.shadowsArray,at,q);let et=new Set;return T.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Ut=it.material;if(Ut)if(Array.isArray(Ut))for(let ne=0;ne<Ut.length;ne++){let Bt=Ut[ne];bs(Bt,at,q,it),et.add(Bt)}else bs(Ut,at,q,it),et.add(Ut)}),b=w.pop(),K!==null&&K.renderEnd(),et},this.compileAsync=function(T,q,at=null){let et=this.compile(T,q,at);return new Promise(it=>{function Ut(){if(et.forEach(function(ne){let qt=ae.get(ne).currentProgram;(qt===void 0||qt.isReady())&&et.delete(ne)}),et.size===0){it(T);return}setTimeout(Ut,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Cs=null;function En(T){Cs&&Cs(T)}function Cn(){bi.stop()}function Xo(){bi.start()}let bi=new Of;bi.setAnimationLoop(En),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(T){Cs=T,bt.setAnimationLoop(T),T===null?bi.stop():bi.start()},bt.addEventListener("sessionstart",Cn),bt.addEventListener("sessionend",Xo),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;K!==null&&K.renderStart(T,q);let at=bt.enabled===!0&&bt.isPresenting===!0,et=F!==null&&(A===null||at)&&F.begin(I,A);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(q),q=bt.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,q,A),b=ft.get(T,w.length),b.init(q),b.state.textureUnits=me.getTextureUnits(),w.push(b),_t.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?lt.setFromArrayCamera(q):O.setFromProjectionMatrix(_t,ti,q.reversedDepth),yt=this.localClippingEnabled,st=dt.init(this.clippingPlanes,yt),E=It.get(T,_.length),E.init(),_.push(E),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let ne=I.xr.getDepthSensingMesh();ne!==null&&Or(ne,q,-1/0,I.sortObjects)}Or(T,q,0,I.sortObjects),E.finish(),K!==null&&K.updateLights(b.state.lightsArray),I.sortObjects===!0&&E.sort(Dt,ue),jt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,jt&&Qt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),st===!0&&dt.beginShadows();let it=b.state.shadowsArray;if(Lt.render(it,T,q),st===!0&&dt.endShadows(),(et&&F.hasRenderPass())===!1){let ne=E.opaque,Bt=E.transmissive;if(b.setupLights(),q.isArrayCamera){let qt=q.cameras;if(Bt.length>0)for(let de=0,ie=qt.length;de<ie;de++){let Re=qt[de];Xs(ne,Bt,T,Re)}jt&&Qt.render(T);for(let de=0,ie=qt.length;de<ie;de++){let Re=qt[de];qo(E,T,Re,Re.viewport)}}else Bt.length>0&&Xs(ne,Bt,T,q),jt&&Qt.render(T),qo(E,T,q)}A!==null&&V===0&&(me.updateMultisampleRenderTarget(A),me.updateRenderTargetMipmap(A)),et&&F.end(I),T.isScene===!0&&T.onAfterRender(I,T,q),Ft.resetDefaultState(),z=-1,Y=null,w.pop(),w.length>0?(b=w[w.length-1],me.setTextureUnits(b.state.textureUnits),st===!0&&dt.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,K!==null&&K.renderEnd()};function Or(T,q,at,et){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)at=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let ne=q.isArrayCamera?lt:O;if(!T.frustumCulled||T.intersectsFrustum(ne)){et&&Xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let Bt=vt.update(T),qt=T.material;qt.visible&&E.push(T,Bt,qt,at,Xt.z,null,q)}}else if(T.isMesh||T.isLine||T.isPoints){let ne=q.isArrayCamera?lt:O;if(!T.frustumCulled||T.intersectsFrustum(ne)){let Bt=vt.update(T),qt=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xt.copy(T.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Xt.copy(Bt.boundingSphere.center)),Xt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(qt)){let de=Bt.groups;for(let ie=0,Re=de.length;ie<Re;ie++){let te=de[ie],Ie=qt[te.materialIndex];Ie&&Ie.visible&&E.push(T,Bt,Ie,at,Xt.z,te,q)}}else qt.visible&&E.push(T,Bt,qt,at,Xt.z,null,q)}}}let Ut=T.children;for(let ne=0,Bt=Ut.length;ne<Bt;ne++)Or(Ut[ne],q,at,et)}function qo(T,q,at,et){let{opaque:it,transmissive:Ut,transparent:ne}=T;b.setupLightsView(at),st===!0&&dt.setGlobalState(I.clippingPlanes,at),et&&St.viewport(tt.copy(et)),it.length>0&&qs(it,q,at),Ut.length>0&&qs(Ut,q,at),ne.length>0&&qs(ne,q,at),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Xs(T,q,at,et){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[et.id]===void 0){let te=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[et.id]=new Zn(1,1,{generateMipmaps:!0,type:te?_i:Wn,minFilter:Bs,samples:Math.max(4,Kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let Ut=b.state.transmissionRenderTarget[et.id],ne=et.viewport||tt;Ut.setSize(ne.z*I.transmissionResolutionScale,ne.w*I.transmissionResolutionScale);let Bt=I.getRenderTarget(),qt=I.getActiveCubeFace(),de=I.getActiveMipmapLevel();I.setRenderTarget(Ut),I.getClearColor(j),L=I.getClearAlpha(),L<1&&I.setClearColor(16777215,.5),I.clear(),jt&&Qt.render(at);let ie=I.toneMapping;I.toneMapping=Oi;let Re=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),b.setupLightsView(et),st===!0&&dt.setGlobalState(I.clippingPlanes,et),qs(T,at,et),me.updateMultisampleRenderTarget(Ut),me.updateRenderTargetMipmap(Ut),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ie=0,Qe=q.length;Ie<Qe;Ie++){let Ze=q[Ie],{object:qe,geometry:pn,material:ee,group:mn}=Ze;if(ee.side===An&&qe.layers.test(et.layers)){let Ve=ee.side;ee.side=Mn,ee.needsUpdate=!0,Br(qe,at,et,pn,ee,mn),ee.side=Ve,ee.needsUpdate=!0,te=!0}}te===!0&&(me.updateMultisampleRenderTarget(Ut),me.updateRenderTargetMipmap(Ut))}I.setRenderTarget(Bt,qt,de),I.setClearColor(j,L),Re!==void 0&&(et.viewport=Re),I.toneMapping=ie}function qs(T,q,at){let et=q.isScene===!0?q.overrideMaterial:null;for(let it=0,Ut=T.length;it<Ut;it++){let ne=T[it],{object:Bt,geometry:qt,group:de}=ne,ie=ne.material;ie.allowOverride===!0&&et!==null&&(ie=et),Bt.layers.test(at.layers)&&Br(Bt,q,at,qt,ie,de)}}function Br(T,q,at,et,it,Ut){K!==null&&it.isNodeMaterial&&K.setObject(T,it),T.onBeforeRender(I,q,at,et,it,Ut),T.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),it.onBeforeRender(I,q,at,et,T,Ut),it.transparent===!0&&it.side===An&&it.forceSinglePass===!1?(it.side=Mn,it.needsUpdate=!0,I.renderBufferDirect(at,q,et,it,T,Ut),it.side=gi,it.needsUpdate=!0,I.renderBufferDirect(at,q,et,it,T,Ut),it.side=An):I.renderBufferDirect(at,q,et,it,T,Ut),T.onAfterRender(I,q,at,et,it,Ut)}function Nn(T){let q=0;for(let at of T)at.texture!==null&&q++;return q}function rs(T,q,at){q.isScene!==!0&&(q=Se);let et=ae.get(T),it=b.state.lights,Ut=b.state.shadowsArray,ne=it.state.version,Bt=ht.getParameters(T,it.state,Ut,q,at,b.state.lightProbeGridArray),qt=ht.getProgramCacheKey(Bt),de=et.programs;et.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?q.environment:null,et.fog=q.fog;let ie=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;et.envMap=P.get(T.envMap||et.environment,ie),et.envMapRotation=et.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,de===void 0&&(T.addEventListener("dispose",Te),de=new Map,et.programs=de,et.programVariants=new Map);let Re=de.get(qt);if(Re!==void 0){if(et.currentProgram===Re&&et.lightsStateVersion===ne)return ii(T,Bt),Re}else Bt.uniforms=ht.getUniforms(T),K!==null&&T.isNodeMaterial&&K.build(T,at,Bt),T.onBeforeCompile(Bt,I),Re=ht.acquireProgram(Bt,qt),de.set(qt,Re),et.uniforms=Bt.uniforms;let te=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(te.clippingPlanes=dt.uniform),ii(T,Bt),et.needsLights=gh(T),et.lightsStateVersion=ne,et.needsLights&&(te.ambientLightColor.value=it.state.ambient,te.sunLights.value=it.state.sun,te.sunLightShadows.value=it.state.sunShadow,te.directionalLights.value=it.state.directional,te.directionalLightShadows.value=it.state.directionalShadow,te.spotLights.value=it.state.spot,te.spotLightShadows.value=it.state.spotShadow,te.rectAreaLights.value=it.state.rectArea,te.ltc_1.value=it.state.rectAreaLTC1,te.ltc_2.value=it.state.rectAreaLTC2,te.pointLights.value=it.state.point,te.pointLightShadows.value=it.state.pointShadow,te.hemisphereLights.value=it.state.hemi,te.sunShadowMatrix.value=it.state.sunShadowMatrix,te.sunShadowCascade.value=it.state.sunShadowCascade,te.directionalShadowMatrix.value=it.state.directionalShadowMatrix,te.spotLightMatrix.value=it.state.spotLightMatrix,te.spotLightMap.value=it.state.spotLightMap,te.pointShadowMatrix.value=it.state.pointShadowMatrix),et.numLightProbeGrids=Nn(b.state.lightProbeGridArray),et.currentProgram=Re,et.uniformsList=null,Re}function Ts(T,q,at,et,it){let Ut=ae.get(T),ne=Ut.currentProgram.id+","+et+","+it,Bt=Ut.programVariants.get(ne);return Bt===void 0?(Bt=rs(T,q,at),Ut.programVariants.set(ne,Bt)):(Ut.currentProgram=Bt,Ut.uniformsList=null,Ut.outputColorSpace=et,Ut.toneMapping=it),Bt}function zr(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=Ir.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function ii(T,q){let at=ae.get(T);at.outputColorSpace=q.outputColorSpace,at.batching=q.batching,at.batchingColor=q.batchingColor,at.instancing=q.instancing,at.instancingColor=q.instancingColor,at.instancingMorph=q.instancingMorph,at.skinning=q.skinning,at.morphTargets=q.morphTargets,at.morphNormals=q.morphNormals,at.morphColors=q.morphColors,at.morphTargetsCount=q.morphTargetsCount,at.numClippingPlanes=q.numClippingPlanes,at.numIntersection=q.numClipIntersection,at.vertexAlphas=q.vertexAlphas,at.vertexTangents=q.vertexTangents,at.toneMapping=q.toneMapping}function Yo(T,q,at,et,it){q.isScene!==!0&&(q=Se),me.resetTextureUnits();let Ut=q.fog,ne=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?q.environment:null,Bt=A===null?I.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ke.workingColorSpace,qt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,de=P.get(et.envMap||ne,qt),ie=et.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Re=!!at.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),te=!!at.morphAttributes.position,Ie=!!at.morphAttributes.normal,Qe=!!at.morphAttributes.color,Ze=Oi;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ze=I.toneMapping);let qe=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,pn=qe!==void 0?qe.length:0,ee=ae.get(et),mn=b.state.lights;if(st===!0&&(yt===!0||T!==Y)){let Le=T===Y&&et.id===z;dt.setState(et,T,Le)}let Ve=!1,si=!1;et.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==mn.state.version||it.isBatchedMesh&&ee.batching===!1||!it.isBatchedMesh&&ee.batching===!0||it.isBatchedMesh&&ee.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&ee.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&ee.instancing===!1||!it.isInstancedMesh&&ee.instancing===!0||it.isSkinnedMesh&&ee.skinning===!1||!it.isSkinnedMesh&&ee.skinning===!0||it.isInstancedMesh&&ee.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&ee.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&ee.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&ee.instancingMorph===!1&&it.morphTexture!==null||ee.envMap!==de||et.fog===!0&&ee.fog!==Ut||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==dt.numPlanes||ee.numIntersection!==dt.numIntersection)||ee.vertexAlphas!==ie||ee.vertexTangents!==Re||ee.morphTargets!==te||ee.morphNormals!==Ie||ee.morphColors!==Qe||ee.morphTargetsCount!==pn||ee.numLightProbeGrids!==Nn(b.state.lightProbeGridArray)?Ve=!0:(ee.outputColorSpace!==Bt||ee.toneMapping!==Ze)&&(si=!0):(Ve=!0,ee.__version=et.version);let vn=ee.currentProgram;(Ve===!0||si===!0)&&(vn=si===!0?Ts(et,q,it,Bt,Ze):rs(et,q,it),K&&et.isNodeMaterial&&K.onUpdateProgram(et,vn,ee));let ws=!1,ri=!1,Wi=!1,He=vn.getUniforms(),ln=ee.uniforms;if(St.useProgram(vn.program)&&(ws=!0,ri=!0,Wi=!0),et.id!==z&&(z=et.id,ri=!0),ws||Y!==T){St.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),He.setValue(G,"projectionMatrix",T.projectionMatrix),He.setValue(G,"viewMatrix",T.matrixWorldInverse);let nn=He.map.cameraPosition;nn!==void 0&&nn.setValue(G,Zt.setFromMatrixPosition(T.matrixWorld)),Kt.logarithmicDepthBuffer&&He.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&He.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,ri=!0,Wi=!0)}if(ee.needsLights&&(mn.state.sunShadowMap.length>0&&He.setValue(G,"sunShadowMap",mn.state.sunShadowMap,me),mn.state.directionalShadowMap.length>0&&He.setValue(G,"directionalShadowMap",mn.state.directionalShadowMap,me),mn.state.spotShadowMap.length>0&&He.setValue(G,"spotShadowMap",mn.state.spotShadowMap,me),mn.state.pointShadowMap.length>0&&He.setValue(G,"pointShadowMap",mn.state.pointShadowMap,me)),it.isSkinnedMesh){He.setOptional(G,it,"bindMatrix"),He.setOptional(G,it,"bindMatrixInverse");let Le=it.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),He.setValue(G,"boneTexture",Le.boneTexture,me))}it.isBatchedMesh&&(He.setOptional(G,it,"batchingTexture"),He.setValue(G,"batchingTexture",it._matricesTexture,me),He.setOptional(G,it,"batchingIdTexture"),He.setValue(G,"batchingIdTexture",it._indirectTexture,me),He.setOptional(G,it,"batchingColorTexture"),it._colorsTexture!==null&&He.setValue(G,"batchingColorTexture",it._colorsTexture,me));let yn=at.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&N.update(it,at,vn),(ri||ee.receiveShadow!==it.receiveShadow)&&(ee.receiveShadow=it.receiveShadow,He.setValue(G,"receiveShadow",it.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&q.environment!==null&&(ln.envMapIntensity.value=q.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Wm()),ri){if(He.setValue(G,"toneMappingExposure",I.toneMappingExposure),ee.needsLights&&xc(ln,Wi),Ut&&et.fog===!0&&Rt.refreshFogUniforms(ln,Ut),Rt.refreshMaterialUniforms(ln,et,pt,gt,b.state.transmissionRenderTarget[T.id]),ee.needsLights&&ee.numLightProbeGrids>0){let Le=v,nn=0;for(let Xn of b.state.lightProbeGridArray)Xn.texture!==null&&(Le.textures[nn]=Xn.texture,Le.min[nn]=Xn.boundingBox.min,Le.max[nn]=Xn.boundingBox.max,Le.resolution[nn]=Xn.resolution,Le.intensity[nn]=Xn.intensity,nn++);for(let Xn in Le)Le[Xn].length=nn;ln.probesSH.value=Le.textures,ln.probesMin.value=Le.min,ln.probesMax.value=Le.max,ln.probesResolution.value=Le.resolution,ln.probesIntensity.value=Le.intensity}Ir.upload(G,zr(ee),ln,me)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ir.upload(G,zr(ee),ln,me),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&He.setValue(G,"center",it.center),He.setValue(G,"modelViewMatrix",it.modelViewMatrix),He.setValue(G,"normalMatrix",it.normalMatrix),He.setValue(G,"modelMatrix",it.matrixWorld),et.uniformsGroups!==void 0){let Le=et.uniformsGroups;for(let nn=0,Xn=Le.length;nn<Xn;nn++){let Jo=Le[nn];zt.update(Jo,vn),zt.bind(Jo,vn)}}return vn}function xc(T,q){T.ambientLightColor.needsUpdate=q,T.sunLights.needsUpdate=q,T.sunLightShadows.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function gh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,q,at){let et=ae.get(T);et.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ae.get(T.texture).__webglTexture=q,ae.get(T.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:at,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){let at=ae.get(T);at.__webglFramebuffer=q,at.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,at=0){A=T,J=q,V=at;let et=null,it=!1,Ut=!1;if(T){let Bt=ae.get(T);if(Bt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(G.FRAMEBUFFER,Bt.__webglFramebuffer),tt.copy(T.viewport),$.copy(T.scissor),ct=T.scissorTest,St.viewport(tt),St.scissor($),St.setScissorTest(ct),z=-1;return}else if(Bt.__webglFramebuffer===void 0)me.setupRenderTarget(T);else if(Bt.__hasExternalTextures)me.rebindTextures(T,ae.get(T.texture).__webglTexture,ae.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ie=T.depthTexture;if(Bt.__boundDepthTexture!==ie){if(ie!==null&&ae.has(ie)&&(T.width!==ie.image.width||T.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(T)}}let qt=T.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ut=!0);let de=ae.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(de[q])?et=de[q][at]:et=de[q],it=!0):T.samples>0&&me.useMultisampledRTT(T)===!1?et=ae.get(T).__webglMultisampledFramebuffer:Array.isArray(de)?et=de[at]:et=de,tt.copy(T.viewport),$.copy(T.scissor),ct=T.scissorTest}else tt.copy(re).multiplyScalar(pt).round(),$.copy(fe).multiplyScalar(pt).round(),ct=Ce;if(at!==0&&(et=D),St.bindFramebuffer(G.FRAMEBUFFER,et)&&St.drawBuffers(T,et),St.viewport(tt),St.scissor($),St.setScissorTest(ct),it){let Bt=ae.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,Bt.__webglTexture,at)}else if(Ut){let Bt=q;for(let qt=0;qt<T.textures.length;qt++){let de=ae.get(T.textures[qt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+qt,de.__webglTexture,at,Bt)}}else if(T!==null&&at!==0){let Bt=ae.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Bt.__webglTexture,at)}z=-1};function kr(T){let q=ae.get(T);return(q.__readFormat!==T.format||q.__readType!==T.type)&&(q.__readFormat=T.format,q.__readType=T.type,q.__formatReadable=Kt.textureFormatReadable(T.format),q.__typeReadable=Kt.textureTypeReadable(T.type)),q}this.readRenderTargetPixels=function(T,q,at,et,it,Ut,ne,Bt=0){if(!(T&&T.isWebGLRenderTarget)){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ne!==void 0&&(qt=qt[ne]),Array.isArray(qt)&&(qt=qt[0]),qt){let de=St.getBoundFramebuffer(G.READ_FRAMEBUFFER);St.bindFramebuffer(G.READ_FRAMEBUFFER,qt);try{let ie=T.textures[Bt],Re=ie.format,te=ie.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Bt);let Ie=kr(ie);if(Ie.__formatReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-et&&at>=0&&at<=T.height-it&&G.readPixels(q,at,et,it,Pt.convert(Re),Pt.convert(te),Ut)}finally{St.bindFramebuffer(G.READ_FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(T,q,at,et,it,Ut,ne,Bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ne!==void 0&&(qt=qt[ne]),Array.isArray(qt)&&(qt=qt[0]),qt)if(q>=0&&q<=T.width-et&&at>=0&&at<=T.height-it){let de=St.getBoundFramebuffer(G.READ_FRAMEBUFFER);St.bindFramebuffer(G.READ_FRAMEBUFFER,qt);let ie=T.textures[Bt],Re=ie.format,te=ie.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Bt);let Ie=kr(ie);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Qe),G.bufferData(G.PIXEL_PACK_BUFFER,Ut.byteLength,G.STREAM_READ),G.readPixels(q,at,et,it,Pt.convert(Re),Pt.convert(te),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(G.READ_FRAMEBUFFER,de);let Ze=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await sf(G,Ze,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Qe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ut),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Qe),G.deleteSync(Ze),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,at=0){let et=Math.pow(2,-at),it=Math.floor(T.image.width*et),Ut=Math.floor(T.image.height*et),ne=q!==null?q.x:0,Bt=q!==null?q.y:0;me.setTexture2D(T,0),St.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,at,0,0,ne,Bt,it,Ut),St.unbindTexture()},this.copyTextureToTexture=function(T,q,at=null,et=null,it=0,Ut=0){let ne,Bt,qt,de,ie,Re,te,Ie,Qe,Ze=T.isCompressedTexture?T.mipmaps[Ut]:T.image;if(at!==null)ne=at.max.x-at.min.x,Bt=at.max.y-at.min.y,qt=at.isBox3?at.max.z-at.min.z:1,de=at.min.x,ie=at.min.y,Re=at.isBox3?at.min.z:0;else{let He=Math.pow(2,-it);ne=Math.floor(T.width*He),Bt=Math.floor(T.height*He),T.isDataArrayTexture?qt=Ze.depth:T.isData3DTexture?qt=Math.floor(Ze.depth*He):qt=1,de=0,ie=0,Re=0}et!==null?(te=et.x,Ie=et.y,Qe=et.z):(te=0,Ie=0,Qe=0);let qe=Pt.convert(q.format),pn=Pt.convert(q.type),ee;q.isData3DTexture?(me.setTexture3D(q,0),ee=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(me.setTexture2DArray(q,0),ee=G.TEXTURE_2D_ARRAY):(me.setTexture2D(q,0),ee=G.TEXTURE_2D),St.activeTexture(G.TEXTURE0),St.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),St.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),St.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let mn=St.getParameter(G.UNPACK_ROW_LENGTH),Ve=St.getParameter(G.UNPACK_IMAGE_HEIGHT),si=St.getParameter(G.UNPACK_SKIP_PIXELS),vn=St.getParameter(G.UNPACK_SKIP_ROWS),ws=St.getParameter(G.UNPACK_SKIP_IMAGES);St.pixelStorei(G.UNPACK_ROW_LENGTH,Ze.width),St.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ze.height),St.pixelStorei(G.UNPACK_SKIP_PIXELS,de),St.pixelStorei(G.UNPACK_SKIP_ROWS,ie),St.pixelStorei(G.UNPACK_SKIP_IMAGES,Re);let ri=T.isDataArrayTexture||T.isData3DTexture,Wi=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){let He=ae.get(T),ln=ae.get(q),yn=ae.get(He.__renderTarget),Le=ae.get(ln.__renderTarget);St.bindFramebuffer(G.READ_FRAMEBUFFER,yn.__webglFramebuffer),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let nn=0;nn<qt;nn++)ri&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ae.get(T).__webglTexture,it,Re+nn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ae.get(q).__webglTexture,Ut,Qe+nn)),G.blitFramebuffer(de,ie,de+ne,ie+Bt,te,Ie,te+ne,Ie+Bt,G.DEPTH_BUFFER_BIT,G.NEAREST);St.bindFramebuffer(G.READ_FRAMEBUFFER,null),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(it!==0||T.isRenderTargetTexture||ae.has(T)){let He=ae.get(T),ln=ae.get(q);St.bindFramebuffer(G.READ_FRAMEBUFFER,W),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,Z);for(let yn=0;yn<qt;yn++)ri?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,He.__webglTexture,it,Re+yn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,He.__webglTexture,it),Wi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ln.__webglTexture,Ut,Qe+yn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ln.__webglTexture,Ut),it!==0?G.blitFramebuffer(de,ie,de+ne,ie+Bt,te,Ie,te+ne,Ie+Bt,G.COLOR_BUFFER_BIT,G.NEAREST):Wi?G.copyTexSubImage3D(ee,Ut,te,Ie,Qe+yn,de,ie,ne,Bt):G.copyTexSubImage2D(ee,Ut,te,Ie,de,ie,ne,Bt);St.bindFramebuffer(G.READ_FRAMEBUFFER,null),St.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Wi?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(ee,Ut,te,Ie,Qe,ne,Bt,qt,qe,pn,Ze.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(ee,Ut,te,Ie,Qe,Ze.width,Ze.height,qt,qe,Ze.data):G.texSubImage3D(ee,Ut,te,Ie,Qe,ne,Bt,qt,qe,pn,Ze):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ut,te,Ie,ne,Bt,qe,pn,Ze.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ut,te,Ie,Ze.width,Ze.height,qe,Ze.data):G.texSubImage2D(G.TEXTURE_2D,Ut,te,Ie,ne,Bt,qe,pn,Ze);St.pixelStorei(G.UNPACK_ROW_LENGTH,mn),St.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ve),St.pixelStorei(G.UNPACK_SKIP_PIXELS,si),St.pixelStorei(G.UNPACK_SKIP_ROWS,vn),St.pixelStorei(G.UNPACK_SKIP_IMAGES,ws),Ut===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&G.generateMipmap(ee),St.unbindTexture()},this.initRenderTarget=function(T){ae.get(T).__webglFramebuffer===void 0&&me.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?me.setTextureCube(T,0):T.isData3DTexture?me.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?me.setTexture2DArray(T,0):me.setTexture2D(T,0),St.unbindTexture()},this.resetState=function(){J=0,V=0,A=null,St.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};function rh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Jf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][p]);let m=Jf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Jf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?kn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new wn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,d=h.count;p<d;p++)for(let m=0;m<e;m++){let y=h.getComponent(p,m);a.setComponent(p+u,m,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Xm=new Float64Array(1),s8=new Int32Array(Xm.buffer);function Zf(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let E=0;E<r;E++)o[3*E+0]=s.getX(E),o[3*E+1]=s.getY(E),o[3*E+2]=s.getZ(E)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let E=0;E<c;E++){let b=9*E,_=o[b+0],w=o[b+1],F=o[b+2],I=o[b+3],B=o[b+4],K=o[b+5],D=o[b+6],W=o[b+7],Z=o[b+8],J=D-I,V=W-B,A=Z-K,z=_-I,Y=w-B,tt=F-K,$=V*tt-A*Y,ct=A*z-J*tt,j=J*Y-V*z,L=1/(Math.sqrt($*$+ct*ct+j*j)||1);h[3*E+0]=$*L,h[3*E+1]=ct*L,h[3*E+2]=j*L}let u=new Int32Array(r),p=new Float64Array(r*3),d=1;for(;d<r*2;)d<<=1;let m=d-1,y=new Int32Array(d),g=0;for(let E=0;E<r;E++){let b=3*E,_=Math.trunc(o[b+0]*l),w=Math.trunc(o[b+1]*l),F=Math.trunc(o[b+2]*l),I=(Math.imul(_,73856093)^Math.imul(w,19349663)^Math.imul(F,83492791))&m;for(;;){let B=y[I];if(B===0){let D=3*g;p[D+0]=_,p[D+1]=w,p[D+2]=F,y[I]=g+1,u[E]=g++;break}let K=3*(B-1);if(p[K+0]===_&&p[K+1]===w&&p[K+2]===F){u[E]=B-1;break}I=I+1&m}}let x=new Int32Array(g+1);for(let E=0;E<r;E++)x[u[E]+1]++;for(let E=0;E<g;E++)x[E+1]+=x[E];let M=new Int32Array(r),R=x.slice(0,g);for(let E=0;E<c;E++){let b=3*E;M[R[u[b+0]]++]=E,M[R[u[b+1]]++]=E,M[R[u[b+2]]++]=E}let v=new Float32Array(r*3);for(let E=0;E<c;E++){let b=3*E,_=h[b+0],w=h[b+1],F=h[b+2];for(let I=0;I<3;I++){let B=b+I,K=u[B],D=0,W=0,Z=0;for(let V=x[K],A=x[K+1];V<A;V++){let z=3*M[V],Y=h[z+0],tt=h[z+1],$=h[z+2];_*Y+w*tt+F*$>a&&(D+=Y,W+=tt,Z+=$)}let J=1/(Math.sqrt(D*D+W*W+Z*Z)||1);v[3*B+0]=D*J,v[3*B+1]=W*J,v[3*B+2]=Z*J}}return n.setAttribute("normal",new wn(v,3,!1)),n}var Wo=[["C2547",550.12,343.72,2.32,4.63,0],["R2517",549.8,337.07,2.32,4.64,0],["C0191",553.89,434.87,2.32,4.63,0],["A0169",553.91,450.09,2.32,4.63,0],["A0195",553.89,443.42,2.32,4.63,0],["C0180",553.91,456.75,2.32,4.63,0],["FL2506",543.74,302.75,12.36,6.18,0],["L2503",534.57,302.57,2.32,4.63,0],["C2557",536.95,309.67,2.32,4.63,0],["C2559",540.47,309.67,2.32,4.63,0],["C2548",547.28,309.23,4.63,2.32,0],["C2540",533.1,309.61,2.78,5.1,0],["R2526",530.73,302.58,2.32,4.63,0],["U2501",535.11,329.13,23.17,30.9,0],["C2546",549.57,330.43,2.32,4.63,0],["C2549",549.52,323.7,2.32,4.63,0],["R2518",549.56,316.1,2.32,4.63,0],["C2554",537.86,348.7,2.32,4.63,0],["C2556",541.5,348.74,2.32,4.63,0],["C2545",532.03,347.46,5.1,2.78,0],["FL2509",547.58,353.7,6.18,12.36,0],["C2533",541.72,357.38,2.32,4.63,0],["C2534",534.66,357.41,2.32,4.63,0],["R2534",538.2,357.42,2.32,4.63,0],["J0130",546.92,376.92,16.99,9.27,0],["R3213",551.16,408.97,4.63,2.32,0],["R3212",551.16,405.11,4.63,2.32,0],["C7394",551.34,412.89,4.79,2.47,0],["C6249",534.17,408.2,2.32,4.63,0],["C7396",544.38,420.01,4.63,2.32,0],["C7393",551.31,416.53,4.63,2.32,0],["C7391",551.17,420.06,4.63,2.32,0],["C7390",535.18,426.06,7.72,3.86,0],["C7395",535.18,420.43,8.5,4.63,0],["C0138",548.58,435.4,4.63,2.32,0],["A0171",548.58,454.97,4.63,2.32,0],["J0131",538.42,443.73,16.99,9.27,0],["J0128",546.92,466.56,16.99,9.27,0],["C1801",532.21,510.93,2.32,4.63,0],["C2542",529.35,309.61,2.32,4.63,0],["C2532",526.91,302.37,2.32,4.63,0],["C2543",525.03,347.24,4.63,2.32,0],["R2516",524.19,354.55,3.86,7.72,0],["C2537",529.87,354.45,4.63,8.5,0],["C1838",531.13,492.48,4.63,2.32,0],["Y1800",520.57,509.38,12.36,9.27,0],["U1802",521.04,494.79,10.81,10.81,0],["C1853",531.08,496.18,4.63,2.32,0],["C1839",531.01,499.71,4.63,2.32,0],["C6766",511.87,528.5,2.32,4.63,0],["R6112",517.56,530.67,4.63,2.32,0],["R6703",517.59,526.72,4.63,2.32,0],["C6110",517.48,538.39,3.09,1.54,0],["R6110",517.48,541.9,4.63,2.32,0],["R6111",517.48,548.93,4.63,2.32,0],["C6112",517.48,534.88,4.63,2.32,0],["C6111",517.48,545.42,4.63,2.32,0],["J6101",532.24,542.59,20.08,32.44,0],["C1841",510.09,499.24,4.79,2.47,0],["C1840",510.09,495,5.1,2.78,0],["TP6106",500.79,557.77,1.8,1.8,0],["TP6103",503.42,570.03,1.8,1.8,0],["C6103",505.53,574.51,4.63,2.32,0],["C6102",505.46,578.59,4.63,2.32,0],["J0138",474.32,271.23,16,9,-90],["U6106",488.41,570.78,23.17,19.31,0],["TP6105",472.16,563.24,1.8,1.8,0],["TP6104",472.8,567.51,1.8,1.8,0],["TP5306",472.58,571.92,1.8,1.8,0],["TP6107",478.28,583.59,1.8,1.8,0],["C0192",460.58,274.85,4.63,2.32,0],["A0192",457.3,271.27,4.63,2.32,0],["C0100",453.93,274.85,4.63,2.32,0],["A0190",464.02,271.27,4.63,2.32,0],["A0181",466.42,276.46,2.32,4.63,0],["R7346",459.25,568.08,2.32,4.63,0],["TP6108",470.22,559.42,1.8,1.8,0],["C5334",458.87,574.65,1.54,3.09,0],["R3221",471.63,580.07,4.63,2.32,0],["R3220",471.63,576.2,4.63,2.32,0],["A0188",443.75,271.27,4.63,2.32,0],["C0113",448.85,273.07,2.32,4.63,0],["TP6005",434.73,429.27,1.8,1.8,0],["C6020",434.15,437.36,2.32,4.63,0],["U5303",444.53,570.74,23.17,15.45,0],["C6018",428.94,428.28,4.63,2.32,0],["C6017",428.94,431.95,4.79,2.47,0],["R3225",428.94,439.16,4.63,2.32,0],["R3224",428.94,435.62,4.63,2.32,0],["L6005",420.5,454.66,6.56,12.74,0],["L6006",411.87,454.62,6.56,12.74,0],["C6065",419.75,465.06,4.63,2.32,0],["C5388",428.64,567.07,4.63,8.5,0],["C5336",421.08,571.66,6.95,13.13,0],["C5330",427.6,576.31,2.32,4.63,0],["C6250",392.64,278.27,2.32,4.63,0],["L6004",397.47,436.97,12.36,15.45,0],["U6005",415.39,437.07,19.04,17.67,0],["C6024",398.31,450.7,13.13,6.95,0],["C6025",398.43,459.49,13.13,6.95,0],["C6026",398.24,468.25,13.13,6.95,0],["C6023",410.46,468.62,4.64,2.32,0],["C6066",411.86,464.97,4.63,2.32,0],["C4805",396.14,480.34,6.95,13.13,0],["C4804",406.09,480.24,6.95,13.13,0],["U4800",402.99,508.93,9.35,15.52,0],["L4804",401.6,494.71,15.45,9.27,0],["C5332",394.43,505.65,3.09,1.55,0],["C5331",394.43,502.7,3.09,1.55,0],["R4600",410.63,508.27,2.32,4.63,0],["C5333",406.84,523.42,8.88,5.02,0],["C6401",398.51,526.91,5.02,8.88,0],["C4803",406.88,529.81,8.88,5.02,0],["L6401",403.4,543.91,15.45,19.31,0],["L5301",407.45,572.09,15.45,12.36,0],["C5335",405.99,559.64,13.13,6.95,0],["DS6200",391.72,255.81,4.63,2.32,0],["R6204",391.63,268.52,4.63,2.32,0],["Q6200",383.32,266.81,7.61,4.52,0],["J6201",379.31,291.57,20.08,32.44,0],["C5108",384.84,314.65,8.5,4.63,0],["L2300",374.48,330.46,2.32,4.63,0],["FL2333",380.49,332.08,6.95,8.5,0],["C2523",380.16,351.95,4.63,2.32,0],["C2524",380.38,344.89,4.63,2.32,0],["R2512",380.25,348.41,4.63,2.32,0],["C2311",380.95,338.87,4.63,2.32,0],["FL2513",382.02,358.75,6.95,8.5,0],["C2511",372.48,357.05,2.32,4.63,0],["C2583",375.25,370.87,2.32,4.63,0],["C2582",380.41,365.56,4.63,2.32,0],["R2535",380.43,369.09,4.63,2.32,0],["C2522",376.31,379.6,4.63,2.32,0],["C2521",376.33,376.01,4.63,2.32,0],["C2564",376.72,385.24,4.63,2.32,0],["C2536",382.57,390.01,4.63,2.32,0],["R2528",375.2,391.47,2.32,4.64,0],["FL2510",377.1,403.35,8.5,6.95,0],["C2535",383.81,402.46,2.32,4.63,0],["C2565",376.34,397.12,4.63,2.32,0],["R2531",383.84,395.69,2.32,4.63,0],["C6021",385.42,424.98,4.63,2.32,0],["C6022",384.45,430.11,8.88,5.02,0],["TP2203",372.8,423.22,1.8,1.8,0],["TP2201",378.18,423.64,1.8,1.8,0],["C3866",382.26,453.49,2.47,4.79,0],["C5106",387.25,451.07,4.63,8.5,0],["R3133",384.37,472.17,4.63,2.32,0],["C5105",387.14,463.28,4.63,8.5,0],["R4706",384.33,475.78,4.63,2.32,0],["R3301",384.45,483.38,4.63,2.32,0],["R3302",384.53,487.95,4.63,2.32,0],["R3303",384.53,491.62,4.63,2.32,0],["C3988",384.06,479.43,4.79,2.47,0],["R3304",384.53,495.28,4.63,2.32,0],["C5100",384.53,498.95,4.79,2.47,0],["C3981",384.53,502.81,4.79,2.47,0],["RT4204",386.74,507.12,4.63,2.32,0],["TP6004",388.77,514.55,1.8,1.8,0],["TP3104",372.92,533.92,1.8,1.8,0],["TP3102",381.54,533.63,1.8,1.8,0],["TP3101",382.84,529.42,1.8,1.8,0],["C6406",384.63,544.85,13.13,6.95,0],["C6408",390.04,531.89,6.95,13.13,0],["C6438",372.23,544.39,6.18,12.36,0],["TP3103",377.22,533.91,1.8,1.8,0],["TP2402",378.63,537.92,1.8,1.8,0],["R6414",381.54,569.59,4.63,2.32,0],["L6403",387.25,557.94,12.36,15.45,0],["C6416",389.81,575.7,13.13,6.95,0],["RT4205",372.13,271.91,4.63,2.32,0],["R3215",364.65,286.24,4.63,2.32,0],["R3214",364.65,289.75,4.63,2.32,0],["R3226",364.65,282.72,4.63,2.32,0],["R3227",364.65,279.21,4.63,2.32,0],["R6210",364.65,293.27,4.63,2.32,0],["R6209",366.04,308.12,2.32,4.63,0],["C6243",374.05,314.7,7.72,3.86,0],["C2712",351.99,334.86,1.54,3.09,0],["C2356",369.38,327.25,4.63,2.32,0],["C2300",360.39,334.59,4.63,2.32,0],["C6251",365.98,315.09,2.32,4.64,0],["R2300",362.08,327.31,4.63,2.32,0],["R2333",360.51,330.99,4.63,2.32,0],["U2300",367.6,336.32,5.41,8.5,0],["R2511",365.33,347.53,7.72,3.86,0],["C2500",365.42,353.28,8.5,4.63,0],["RT2402",358.28,348.98,2.32,4.63,0],["L2303",360.58,340.61,4.63,2.32,0],["C2517",358.6,358.6,4.63,2.32,0],["C2518",366.87,358.87,5.1,2.78,0],["U2500",360.94,377.2,23.17,30.89,0],["C2574",355.98,395.28,4.63,2.32,0],["L2507",357.33,402.96,2.32,4.63,0],["C2576",369.51,396.98,2.32,4.63,0],["C2515",365.08,396.7,2.32,4.63,0],["C2513",361.16,396.68,2.78,5.1,0],["C3995",354.44,430.66,8.88,5.02,0],["R3124",358.41,533.22,4.63,2.32,0],["TP3109",364.04,533.71,1.8,1.8,0],["TP3108",368.5,533.77,1.8,1.8,0],["C3853",353.13,534.57,2.47,4.79,0],["C6459",364.22,544.35,6.18,12.36,0],["U6401",368.63,561.33,15.99,15.99,0],["C6418",373.1,575.75,13.13,6.95,0],["C6423",356.37,574.37,13.13,6.95,0],["C6030",334.63,312.71,4.63,2.32,0],["R6025",339.82,310.88,2.32,4.63,0],["J6202",353.83,307.79,16,9,0],["C2714",337.55,332.88,3.09,1.55,0],["C2713",339.79,335.97,3.09,1.54,0],["C2717",349.97,330.96,3.09,1.55,0],["C2704",341.79,329.71,2.32,4.63,0],["R2704",345.33,329.03,2.32,4.63,0],["R6069",334.6,316.31,4.63,2.32,0],["C2705",350.74,327.49,5.1,2.78,0],["C2703",347.28,335.75,5.1,2.78,0],["C2715",333.53,340.32,3.09,1.54,0],["R2520",342.14,347.23,4.63,2.32,0],["R2519",341.94,352.67,4.63,2.32,0],["R2525",340.76,340.65,2.32,4.63,0],["R2523",345.88,341.72,4.63,2.32,0],["R2524",351.16,340.94,2.32,4.63,0],["R2521",349.91,349.7,2.32,4.63,0],["L2504",341.96,375.53,4.64,2.32,0],["L2505",341.89,369.98,4.63,2.32,0],["L2501",341.59,364.52,4.63,2.32,0],["R2522",340.37,359.4,2.32,4.63,0],["R2502",345.47,357.85,4.63,2.32,0],["L2500",342.38,381,4.63,2.32,0],["L2508",346.71,393.93,2.32,4.63,0],["C2419",341.21,385.6,4.63,2.32,0],["C2596",346.72,387.06,2.32,4.63,0],["L2506",340.04,393.12,2.32,4.64,0],["C2726",332.34,397.4,3.09,1.55,0],["C2725",332.44,400.11,3.09,1.55,0],["C2579",333.4,404.86,2.32,4.63,0],["C2578",337.32,404.7,2.32,4.63,0],["C2519",338.36,398.72,4.63,2.32,0],["S2505",348.79,403.21,7.72,7.72,0],["C4808",339.39,430.15,8.11,5.02,0],["R3129",331.69,430.22,2.32,4.63,0],["C3705",347.05,430.93,2.47,4.79,0],["C6430",346.12,541.92,13.13,6.95,0],["C5523",334.22,543.53,4.63,2.32,0],["C3706",347.06,534.22,2.47,4.79,0],["C3710",337.14,534.4,2.78,5.1,0],["C3712",333.06,534.4,2.78,5.1,0],["TP6001",331.3,539.66,1.8,1.8,0],["L6404",351.55,567.26,7.72,3.86,0],["C5505",332.76,553.86,6.95,13.13,0],["L6402",348.79,555.27,19.31,15.45,0],["C2200",311.88,314.46,2.32,4.63,0],["C6031",327.77,312.72,4.63,2.32,0],["L6007",320.96,312.71,4.64,2.32,0],["C2731",324.74,335.81,5.1,2.78,0],["C2727",331.67,333.09,5.1,2.78,0],["C2721",325.82,331.41,1.54,3.09,0],["C2718",320.15,331.39,1.55,3.09,0],["C2724",322.88,331.39,1.55,3.09,0],["R2413",314.84,330.05,3.09,1.55,0],["C6032",327.73,316.32,4.63,2.32,0],["R6024",320.98,316.32,4.63,2.32,0],["C2710",333.58,328.07,8.5,4.63,0],["C2711",315.85,340,3.09,1.54,0],["C2719",319.89,338.89,1.54,3.09,0],["C2619",311.99,339.6,1.55,3.09,0],["R2711",332.15,336.87,4.63,2.32,0],["C2729",316.55,335.3,2.78,5.1,0],["C2707",324.69,339.81,5.1,2.78,0],["C2709",313.4,405.15,3.09,1.55,0],["C2723",323.42,404.52,1.55,3.09,0],["C2720",323.49,397.82,3.09,1.55,0],["C2730",328.54,405.82,3.09,1.55,0],["C2722",323.49,400.59,3.09,1.55,0],["C2403",315.41,399.37,2.32,4.63,0],["R2406",319.07,399.32,2.32,4.64,0],["C2716",327.74,399.26,2.78,5.1,0],["C3868",323.69,430.11,2.47,4.79,0],["C3709",317.39,429.99,2.47,4.79,0],["U3100",325.66,482.51,108.13,95.77,0],["TP4204",323.98,534.01,1.8,1.8,0],["R3130",328.28,534.26,2.32,4.63,0],["C3708",320.09,534.18,2.47,4.79,0],["TP6006",318.22,543.4,1.8,1.8,0],["TP6003",328.66,543,1.8,1.8,0],["TP6002",324.17,541.27,1.8,1.8,0],["C5506",315.27,555.53,6.95,13.13,0],["C5507",324.05,553.8,6.95,13.13,0],["C2202",301.02,314.3,2.32,4.64,0],["C2203",304.67,314.3,2.32,4.64,0],["C2213",295.78,312.6,4.63,2.32,0],["R2202",308.29,314.3,2.32,4.64,0],["C2615",292.54,331.88,1.54,3.09,0],["R2601",299.69,332.08,1.55,3.09,0],["R2414",310.91,331.2,1.55,3.09,0],["R2401",308.06,331.22,1.55,3.09,0],["C2205",295.74,316.17,4.63,2.32,0],["C2622",295.93,331.29,2.78,5.1,0],["C2621",304.14,331.05,2.78,5.1,0],["R2621",301.66,337.55,1.54,3.09,0],["R2612",298.9,337.55,1.54,3.09,0],["C2706",295.4,338.3,2.78,5.1,0],["C2708",305.72,338.35,2.78,5.1,0],["U2400",311.13,368.94,52.91,52.91,0],["C2618",297.44,398.93,1.54,3.09,0],["R2419",294.35,398.93,1.55,3.09,0],["C2728",307.37,405.15,4.63,2.32,0],["TP2406",298.63,404.31,1.8,1.8,0],["TP2405",304.26,398.76,1.8,1.8,0],["TP2404",308.47,398.12,1.8,1.8,0],["TP2403",293.21,404.71,1.8,1.8,0],["C3704",302.96,429.83,2.47,4.79,0],["C3711",309.42,429.83,2.78,5.1,0],["TP3106",297.17,533.86,1.8,1.8,0],["C4807",312.74,535.23,8.11,5.02,0],["C5522",303.08,543.51,2.32,4.63,0],["C5521",299.52,543.53,2.32,4.63,0],["R3128",292.78,534.52,2.32,4.63,0],["C3854",301.3,536.44,2.47,4.79,0],["C3703",305.27,534.77,2.47,4.79,0],["C5503",310.16,543.81,8.88,5.02,0],["TP3111",297.26,538.09,1.8,1.8,0],["R5504",303.55,575.88,2.32,4.63,0],["R5503",307.09,575.9,2.32,4.63,0],["C2218",290.54,314.31,2.32,4.63,0],["C2217",283.31,314.35,2.32,4.63,0],["C2216",279.39,314.35,2.32,4.63,0],["C2215",275.74,314.26,2.32,4.63,0],["C2211",272.2,314.32,2.32,4.64,0],["R2206",287,314.31,2.32,4.63,0],["C2616",282.98,333.73,3.09,1.55,0],["C2600",278.79,330.65,8.5,4.6,-45],["C2614",288.22,329.85,4.63,8.5,0],["C2702",291.38,338.62,2.78,5.1,0],["C2701",287.34,338.65,2.78,5.1,0],["C2625",276.7,344.04,5.1,2.78,0],["C2610",275.87,348.04,5.1,2.78,0],["C2609",283.34,338.4,2.78,5.1,0],["C2612",277.91,353.03,8.5,4.63,0],["C2623",282,361.47,2.78,5.1,0],["C2608",282,368.42,2.32,4.63,0],["C3601",280.5,375.1,4.63,2.32,0],["C2604",277.75,361.47,2.78,5.1,0],["C2607",277.75,368.42,2.78,5.1,0],["C2405",280.5,385.64,4.63,2.32,0],["C2406",280.5,382.13,4.63,2.32,0],["C3602",280.5,378.61,4.63,2.32,0],["R2410",280.5,392.67,4.63,2.32,0],["R2411",280.5,389.16,4.63,2.32,0],["TP4209",273.18,380.96,1.8,1.8,0],["R2408",287.02,400.86,3.09,1.55,0],["R2416",291.27,398.93,1.55,3.09,0],["R2415",287.02,397.77,3.09,1.55,0],["R2407",287.84,404.58,4.63,2.32,0],["TP2400",281.45,399.16,1.8,1.8,0],["R3123",289.55,431.59,4.63,2.32,0],["TP3105",287.82,423.06,1.8,1.8,0],["TP1611",271.67,428.57,1.8,1.8,0],["C3101",287.55,533.29,4.63,2.32,0],["C5610",284.52,538.91,4.63,2.32,0],["C5518",288.66,543.87,8.88,5.02,0],["C5605",278.31,534.08,8.5,4.63,0],["C5603",275.49,540.85,8.5,4.63,0],["U5503",297.29,558.47,25.73,21.5,0],["C5514",279.16,560.57,6.95,13.13,0],["C5509",276.23,571.16,4.63,2.32,0],["C5504",293.37,575.73,13.13,6.95,0],["RT5501",277.93,576.6,2.32,4.63,0],["C5511",282.51,575.09,4.25,8.11,0],["R2620",268.92,349.36,4.64,2.32,0],["C2601",274.95,338.99,8.5,4.63,0],["C2613",270.71,354.58,2.78,5.1,0],["C2620",270.53,373.98,5.1,2.78,0],["R2602",264.23,362.63,3.09,1.55,0],["R2428",264.23,366.11,3.09,1.55,0],["R2427",264.23,369.2,3.09,1.55,0],["R2409",264.23,375.38,3.09,1.55,0],["R2418",264.23,372.29,3.09,1.55,0],["R2613",264.23,359.54,3.09,1.55,0],["C2605",271.16,365.66,4.63,2.32,0],["C2624",266.52,354.64,2.47,4.79,0],["C2611",270.07,359.81,5.1,2.78,0],["C2606",271.15,369.46,5.1,2.78,0],["R2417",264.23,378.46,3.09,1.55,0],["TP2401",265.2,382.07,1.8,1.8,0],["R1609",262.16,412.94,4.63,2.32,0],["R1608",262.1,416.59,4.63,2.32,0],["R1612",262.03,432.39,4.63,2.32,0],["C1763",269.04,420.36,4.79,2.47,0],["C1754",262.19,420.33,4.79,2.47,0],["TP1615",266.38,428.9,1.8,1.8,0],["TP1614",261.31,424.19,1.8,1.8,0],["TP1610",265.91,424.55,1.8,1.8,0],["C1601",261.88,452.09,4.63,2.32,0],["C1766",262.1,447.88,4.79,2.47,0],["C1764",262.1,443.8,4.79,2.47,0],["C1762",262.08,436.39,4.79,2.47,0],["C1760",262.08,440.07,4.79,2.47,0],["C3605",262.04,473.59,4.63,2.32,0],["C3604",261.91,469.83,4.63,2.32,0],["C3603",261.86,466.27,4.63,2.32,0],["C1604",261.88,459.11,4.63,2.32,0],["C1603",261.88,462.63,4.63,2.32,0],["C1602",261.88,455.6,4.63,2.32,0],["R3134",269.02,465.14,2.32,4.63,0],["C3606",262.07,477.11,4.63,2.32,0],["R3126",268.68,479.26,2.32,4.63,0],["R1615",262.1,481.12,4.63,2.32,0],["C1774",261.76,485.85,4.79,2.47,0],["C1750",255,485.85,4.79,2.47,0],["TP5601",268.6,486.99,1.8,1.8,0],["C5601",267.76,508.68,2.47,4.79,0],["TP7307",268.6,500.79,6,6,0],["TP3303",268.53,495.99,1.8,1.8,0],["C5606",267.76,515.48,2.32,4.63,0],["C5609",267.74,529.77,2.47,4.79,0],["C5608",267.76,522.22,2.47,4.79,0],["C5502",274.43,548.28,13.13,6.95,0],["C5604",269.55,535.25,4.63,2.32,0],["C5607",267.75,540.8,2.47,4.79,0],["C5517",270.34,560.57,6.95,13.13,0],["C5524",269.05,571.13,4.63,2.32,0],["C5513",270.84,576.06,8.5,4.63,0],["C0529",236.03,369.12,3.09,1.54,0],["C0535",238.34,381.02,2.32,4.63,0],["L0537",235.28,387.87,2.32,4.63,0],["R1611",247.34,405.91,4.63,2.32,0],["C1773",254.11,405.88,4.79,2.47,0],["C1748",240.58,405.93,4.79,2.47,0],["TP1613",249.74,485.74,1.8,1.8,0],["TP1612",245.37,485.74,1.8,1.8,0],["TP1607",241.09,485.71,1.8,1.8,0],["L1100",224.23,343.67,1.54,3.09,0],["C1104",220.73,337.72,3.09,1.55,0],["C1106",215.63,337.73,3.09,1.55,0],["C1103",224.23,348.69,1.54,3.09,0],["C1109",230.07,355.4,3.09,1.55,0],["L1112",225.44,360.95,3.09,1.55,0],["C0517",221.82,365.62,1.54,3.09,0],["C0528",225.84,369.18,3.09,1.55,0],["C0508",217.88,367.65,3.09,1.55,0],["C0584",217.91,361.39,3.09,1.55,0],["C1175",224.22,357.05,1.54,3.09,0],["C0543",221.82,368.09,1.54,3.09,0],["S0501",233.72,373.84,8.5,5.41,0],["FL0528",232.65,362.4,6.95,8.5,0],["L0566",230.84,369.1,3.09,1.55,0],["L0565",224.69,365.23,1.55,3.09,0],["FL0525",218.22,381.05,15.45,19.31,0],["C0536",229.43,380.24,2.32,4.63,0],["C0537",229.95,385.96,4.63,2.32,0],["C1784",227.18,405.92,4.79,2.47,0],["C1780",233.83,405.8,4.79,2.47,0],["C1779",220.28,405.8,4.79,2.47,0],["R6401",233.54,485.66,4.63,2.32,0],["C1711",219.12,485.71,4.79,2.47,0],["C1710",225.99,485.71,4.79,2.47,0],["TP1602",213.85,485.83,1.8,1.8,0],["L1176",199.62,350.53,3.09,1.54,0],["L1101",194.92,346.75,3.09,1.54,0],["C1102",199.9,346.76,3.09,1.55,0],["C1105",210.28,337.67,3.09,1.55,0],["C1107",205.31,337.67,3.09,1.54,0],["C1157",195.64,350.89,1.54,3.09,0],["C0554",196.34,354.76,3.09,1.55,0],["C0553",193.87,354.76,3.09,1.55,0],["C0412",199.46,343.34,3.09,1.55,0],["L0419",199.46,340.31,3.09,1.55,0],["L0508",196.13,357.56,3.09,1.54,0],["C0542",207.41,371.79,1.55,3.09,0],["C0594",200.79,373.82,3.09,1.55,0],["S0502",212.19,364.86,5.41,8.5,0],["C0523",198.32,373.82,3.09,1.54,0],["C0533",194.1,375.03,1.54,3.09,0],["C0534",207.41,369.32,1.55,3.09,0],["L0511",204.45,369.33,1.55,3.09,0],["FL0527",196.67,365.71,8.5,11.58,0],["L0564",208,378.72,1.54,3.09,0],["L0543",200.79,376.79,3.09,1.54,0],["C0539",208.01,383.72,1.55,3.09,0],["C0505",197.94,389.66,3.09,1.55,0],["FL0512",201.88,383.09,6.95,8.5,0],["L0501",208.02,388.69,1.54,3.09,0],["L0542",203,389.64,3.09,1.55,0],["R1614",193.83,406.67,1.55,3.09,0],["C1783",213.59,405.82,4.79,2.47,0],["C1778",206.81,405.75,4.79,2.47,0],["C1749",199.83,405.84,4.79,2.47,0],["U1601",227.13,445.51,61.02,74.15,0],["TP1606",193.47,444.04,1.8,1.8,0],["C1755",204.05,485.61,4.79,2.47,0],["C1747",197.2,485.59,4.79,2.47,0],["TP1601",209.51,485.83,1.8,1.8,0],["C1136",183.2,350.83,3.09,1.55,0],["C1137",188.26,350.84,3.09,1.54,0],["C1129",179.56,342.99,1.54,3.09,0],["C1131",179.57,337.99,1.55,3.09,0],["C1142",188.24,348.02,3.09,1.55,0],["C1135",176.54,337.99,1.55,3.09,0],["C0418",182.47,343.69,1.54,3.09,0],["C1162",188.29,353.67,3.09,1.55,0],["FL0406",191.68,340.51,8.5,6.95,0],["C0419",182.47,341.22,1.54,3.09,0],["C1139",183.22,348.03,3.09,1.55,0],["L1110",173.74,338.03,1.54,3.09,0],["C1133",176.54,342.99,1.55,3.09,0],["L1107",173.73,342.99,1.54,3.09,0],["L0418",185.19,341.2,1.55,3.09,0],["L1160",183.15,353.68,3.09,1.55,0],["C1146",183.15,356.61,3.09,1.55,0],["C1125",173.21,371.13,1.55,3.09,0],["C0552",187.51,366.75,1.54,3.09,0],["C1119",181.1,369.02,1.55,3.09,0],["C1121",184.46,363.41,1.54,3.09,0],["C0551",187.51,369.22,1.54,3.09,0],["C1141",188.3,356.56,3.09,1.54,0],["L0529",191.37,375.06,1.54,3.09,0],["C1114",177.14,373.28,1.55,3.09,0],["C1118",181.65,363.46,1.54,3.09,0],["C1120",183.07,359.48,3.09,1.55,0],["L0554",190.27,366.76,1.54,3.09,0],["L0534",191.54,384.48,1.54,3.09,0],["L0589",174.63,381.17,1.54,3.09,0],["C0540",191.54,382.01,1.55,3.09,0],["C0545",177.46,380.35,1.55,3.09,0],["L0586",173.06,376.2,1.55,3.09,0],["L0574",176.51,386.79,3.09,1.54,0],["C0502",177.46,382.82,1.55,3.09,0],["FL0523",184.81,376,8.5,6.95,0],["L0562",176.54,389.54,3.09,1.55,0],["R1613",191.01,406.65,1.54,3.09,0],["C1782",192.7,411.58,4.79,2.47,0],["C1742",192.65,415.28,4.79,2.47,0],["C1741",192.65,418.95,4.79,2.47,0],["C1829",190.67,425.44,8.88,5.02,0],["C1827",190.81,431.82,8.88,5.02,0],["C1815",186.57,416.41,4.63,8.5,0],["C1770",192.14,454.37,4.79,2.47,0],["C1777",191.97,463.47,4.79,2.47,0],["C1776",192.03,467.34,4.79,2.47,0],["C1769",192.09,458.47,4.79,2.47,0],["TP1609",185.53,471.12,1.8,1.8,0],["R1310",190.71,482.96,3.09,1.55,0],["R1311",190.71,486.04,3.09,1.55,0],["C0131",190.14,479.2,4.79,2.47,0],["R0123",185.03,475.14,4.63,2.32,0],["U0102",182.39,482.48,7.72,7.72,0],["U5600",214.83,533.37,100.41,88.82,0],["C1158",155.31,344.02,3.09,1.55,0],["L1150",160.25,343.82,3.09,1.55,0],["L1151",156.91,349.62,3.09,1.54,0],["C1150",156.89,352.36,3.09,1.54,0],["C1110",169.56,338.2,3.09,1.54,0],["C1153",152.95,350.59,1.54,3.09,0],["C1159",155.33,346.74,3.09,1.54,0],["C1147",164.09,343.06,1.54,3.09,0],["C1144",166.79,342.17,1.55,3.09,0],["C1149",156.85,355.21,3.09,1.55,0],["L1104",169.52,342.29,1.54,3.09,0],["C1174",158.12,359.32,1.54,3.09,0],["C1124",173.45,367.27,3.09,1.54,0],["C1122",166.43,368.1,1.55,3.09,0],["C1123",169.17,368.08,1.54,3.09,0],["L0582",156.57,369.2,3.09,1.54,0],["C0571",164.25,371.96,3.09,1.55,0],["C1145",160.88,368.14,1.54,3.09,0],["C1130",158.05,364.68,1.54,3.09,0],["C1155",156.77,357.97,3.09,1.55,0],["L1111",153.97,360.82,3.09,1.55,0],["C1143",163.68,368.12,1.55,3.09,0],["C1128",155.12,364.69,1.54,3.09,0],["C0574",159.17,372,3.09,1.55,0],["L0576",169.25,371.96,3.09,1.55,0],["U1101",169.92,355.55,19.31,19.31,0],["C0562",171.11,389.21,3.09,1.55,0],["L0578",171.11,392.05,3.09,1.55,0],["C0580",170.73,383.54,3.09,1.54,0],["C0570",171.11,386.38,3.09,1.54,0],["C0572",171.11,394.89,3.09,1.55,0],["C0576",170.21,376.19,1.55,3.09,0],["L0567",162.68,410.68,3.09,1.55,0],["L0584",162.1,406.67,1.55,3.09,0],["L0588",165,406.67,1.54,3.09,0],["C0582",158.18,400.85,3.09,1.55,0],["C1231",163.12,414.31,4.63,2.32,0],["C1230",168.25,411.43,2.32,4.64,0],["C1235",159.56,414.31,4.63,2.32,0],["C1229",168.25,407.88,2.32,4.63,0],["C0575",162.1,401.65,1.55,3.09,0],["C0577",165,401.65,1.54,3.09,0],["C1402",166.92,426.74,5.1,2.78,0],["R1465",168.41,432.23,2.32,4.63,0],["R1420",164.04,431.92,2.32,4.63,0],["C1434",165.93,447.54,5.1,2.78,0],["C1404",157.75,445.19,2.78,5.1,0],["C1403",157.97,452.54,2.78,5.1,0],["C1406",152.61,453.86,1.54,3.09,0],["C1405",158.63,437.22,1.54,3.09,0],["R1417",166.09,443.14,4.63,2.32,0],["C1816",165.48,438.38,8.5,4.63,0],["L1301",155.18,461.68,3.09,1.54,0],["C1456",166.2,457.34,5.1,2.78,0],["C1414",154.36,457.96,3.09,1.55,0],["R1459",166.2,461.2,4.63,2.32,0],["R0122",173.95,486.01,4.63,2.32,0],["C0130",174.15,481.95,4.79,2.47,0],["TP1617",160.75,506.18,1.8,1.8,0],["TP1605",160.73,510.45,1.8,1.8,0],["TP1604",160.73,514.7,1.8,1.8,0],["TP5703",160.73,527.44,1.8,1.8,0],["TP5702",160.73,531.69,1.8,1.8,0],["TP5602",160.73,523.19,1.8,1.8,0],["TP1603",160.73,518.95,1.8,1.8,0],["TP5704",160.73,535.94,1.8,1.8,0],["TP5701",160.73,540.19,1.8,1.8,0],["J6005",139.11,284.62,16,9,0],["J6006",139.11,297.75,16,9,0],["C1151",151.51,355.28,3.09,1.55,0],["L0505",138.84,354.85,1.55,3.09,0],["C0589",151.48,345.48,1.54,3.09,0],["L0594",142.97,353.83,3.09,1.54,0],["FL0502",143.47,347.31,11.58,8.5,0],["L0503",142.86,356.8,3.09,1.54,0],["L0598",145.89,371.08,1.54,3.09,0],["L0580",149.93,366.67,3.09,1.54,0],["C1156",151.19,358.05,3.09,1.55,0],["L0509",140.19,371.19,1.54,3.09,0],["C0541",142.89,371.19,1.54,3.09,0],["C0573",151.38,371.05,1.54,3.09,0],["C0595",148.6,371.08,1.55,3.09,0],["L0523",137.1,380.5,1.54,3.09,0],["L0531",137.16,386.62,1.54,3.09,0],["C0550",137.17,393.09,1.54,3.09,0],["C0514",134.43,392.86,1.55,3.09,0],["C0561",134.37,386.54,1.55,3.09,0],["C0504",134.38,380.5,1.54,3.09,0],["U0506",153.47,386.4,28.58,24.72,0],["C0549",135.33,397.11,3.09,1.55,0],["C0531",135.33,399.94,3.09,1.55,0],["C1115",140.48,400.83,3.09,1.55,0],["C1111",145.37,409.15,1.54,3.09,0],["L0599",153.16,400.85,3.09,1.55,0],["C2333",133.56,404.63,2.32,4.63,0],["C1218",149.37,413.24,2.32,4.63,0],["C1217",148.82,405.94,2.32,4.63,0],["C1219",151.34,415.21,4.63,2.32,0],["C1216",148.82,402.39,2.32,4.63,0],["S1100",140.55,407.22,5.41,8.5,0],["C1407",153.47,433.39,5.1,2.78,0],["C1453",133.88,420,3.09,1.54,0],["C1459",138.08,418.8,1.55,3.09,0],["C1410",142.02,419.73,3.09,1.55,0],["R1430",133.92,417.22,3.09,1.55,0],["R1409",140.87,415.9,1.54,3.09,0],["C1446",153.56,450.02,3.09,1.55,0],["C1445",153.48,442.23,3.09,1.54,0],["C1411",153.5,439.44,3.09,1.54,0],["R1440",152.46,446.12,1.54,3.09,0],["R1403",153.5,436.74,3.09,1.55,0],["C1309",151.31,463.05,1.54,3.09,0],["C1460",134.89,479.28,1.54,3.09,0],["C1454",137.91,479.28,1.54,3.09,0],["C1415",140.96,479.28,1.55,3.09,0],["C1425",136.07,483.22,3.09,1.55,0],["R1410",143.73,479.29,1.55,3.09,0],["C0636",142.28,506.54,2.32,4.63,0],["L0613",138.48,509.79,2.32,4.63,0],["C0621",140.65,532.5,4.63,2.32,0],["C0620",140.65,528.95,4.63,2.32,0],["R0602",140.65,525.4,4.63,2.32,0],["C0616",142.22,513.39,2.32,4.63,0],["C0623",140.61,541.24,4.63,2.32,0],["C0625",140.62,537.2,4.64,2.32,0],["C0617",140.79,550.55,4.63,2.32,0],["L0610",140.78,546.42,4.63,2.32,0],["R0601",139.3,567.06,2.32,4.63,0],["C0627",139.3,560.33,2.32,4.63,0],["L0633",140.78,554.43,4.64,2.32,0],["C0626",139.28,574,2.32,4.63,0],["A0142",116.17,273.44,4.63,2.32,-105],["A0107",115.7,286.04,1.55,3.09,0],["C0193",121.87,278.79,4.63,2.32,45],["A0148",125.77,285.33,2.32,4.63,0],["A0187",125.77,291.97,2.32,4.63,0],["L0156",120.42,284.87,4.63,2.32,0],["L0127",116.5,299.57,2.32,4.63,0],["A0106",125.93,304.64,4.64,2.32,0],["C0137",121.13,299.57,2.32,4.63,0],["A0141",125.77,298.62,2.32,4.64,0],["C0827",130.85,319.08,2.32,4.63,0],["C0819",129.47,332.7,4.63,2.32,0],["C0826",130.86,326.25,2.32,4.63,0],["L0803",122.52,332.7,4.63,2.32,0],["L0804",117.1,334.44,2.32,4.63,0],["FL2104",121.88,349.11,15.45,19.31,0],["C2120",122.51,336.49,4.63,2.32,0],["C2121",126.06,336.49,4.63,2.32,0],["S0810",121.25,368.32,8.5,8.5,0],["C0830",128.07,361.82,1.55,3.09,0],["C0829",128.56,367.69,1.55,3.09,0],["R0808",117.88,361.4,4.63,2.32,0],["L0839",124.09,361.43,3.09,1.55,0],["L0415",126.51,383.07,1.54,3.09,0],["L0532",131.25,387.28,1.55,3.09,0],["L0533",130.37,381.89,3.09,1.54,0],["C2302",123.03,391.92,4.63,2.32,0],["C2306",117.44,391.45,2.32,4.63,0],["C2399",129.69,392.43,4.63,2.32,0],["FL0405",116.53,384.05,8.5,6.95,0],["C0410",125.08,386.98,3.09,1.55,0],["L0416",123.74,383.09,1.55,3.09,0],["C2301",126.05,408.26,2.32,4.63,0],["C2334",118.76,410,4.63,2.32,0],["C2397",119.05,396.59,4.63,2.32,0],["L2302",129.89,408.23,2.32,4.63,0],["FL2300",127.42,399.34,6.95,8.5,0],["FL2301",118.84,403.31,6.95,8.5,0],["C1470",124.28,418.8,1.55,3.09,0],["C1443",121.5,418.83,1.55,3.09,0],["C1422",127.06,418.8,1.55,3.09,0],["C1431",129.84,418.8,1.55,3.09,0],["C1462",113.19,418.87,1.55,3.09,0],["C1423",116.05,418.87,1.54,3.09,0],["R1438",118.76,418.87,1.55,3.09,0],["C1461",123.47,479.33,1.55,3.09,0],["C1401",126.17,479.33,1.55,3.09,0],["C1442",121.14,483.16,3.09,1.55,0],["C1471",129.22,479.28,1.55,3.09,0],["C1432",132.07,479.28,1.55,3.09,0],["C1424",115.26,479.25,1.55,3.09,0],["C1455",118.02,479.28,1.55,3.09,0],["C1408",120.77,479.33,1.55,3.09,0],["C1463",115.78,483.15,3.09,1.55,0],["R1431",126.09,483.16,3.09,1.55,0],["R1439",131.03,483.22,3.09,1.55,0],["C0635",115.23,509.04,2.32,4.63,0],["C0632",120.93,510.62,4.64,2.32,0],["C0618",120.93,507,4.64,2.32,0],["L0611",120.93,503.33,4.64,2.32,0],["L0635",120.91,499.63,4.63,2.32,0],["C0653",120.78,578.6,4.63,2.32,0],["C0642",129.94,576.9,2.32,4.63,0],["L0601",115.57,576.82,2.32,4.63,0],["L0636",126.42,576.9,2.32,4.63,0],["L0602",120.78,575.05,4.63,2.32,0],["C0103",94.58,259.48,2.32,4.63,0],["A0165",98.02,293.1,1.55,3.09,0],["A0160",105.97,290.5,4.63,2.32,0],["A0164",111.33,289.19,2.32,4.63,0],["J0146",106.07,280.66,16.99,9.27,-20],["C0126",97.47,300.75,3.09,1.54,0],["C0127",97.47,297.97,3.09,1.55,0],["C0176",99.06,305.49,4.64,2.32,0],["A0162",106.54,305.49,4.63,2.32,0],["A0163",114.88,305.49,4.63,2.32,0],["C0805",104.83,326.26,4.63,2.32,0],["C0806",104.8,329.93,4.63,2.32,0],["C0807",104.79,322.54,4.63,2.32,0],["C0828",95.27,317.1,2.32,4.63,0],["L0813",103,317.1,2.32,4.63,0],["L0815",99.13,317.1,2.32,4.63,0],["FL0803",106.94,337.92,8.5,10.81,0],["C0825",102.91,351.37,1.55,3.09,0],["C0831",102.91,353.84,1.55,3.09,0],["C0818",109.8,345.44,3.09,1.55,0],["C2123",111.52,354.28,2.32,4.63,0],["L0801",96.92,354.91,4.63,2.32,0],["L2123",110.3,348.79,4.63,2.32,0],["C2126",109.55,352.31,4.63,2.32,0],["C0820",102.9,346.3,1.55,3.09,0],["L0806",105.62,346.28,1.55,3.09,0],["U2102",105.34,363.78,6.18,12.36,0],["L2136",113.34,368.12,3.09,1.54,0],["C2124",112.26,361.78,1.55,3.09,0],["R2105",98.15,363.31,1.55,3.09,0],["C2125",112.26,364.25,1.55,3.09,0],["L0519",95.02,381.58,3.09,1.55,0],["C0519",103.35,385.81,1.55,3.09,0],["C0411",107.46,383.62,1.55,3.09,0],["S0503",97.02,386.38,8.5,5.41,0],["C0415",107.46,386.09,1.55,3.09,0],["C0501",107.15,390.93,3.09,1.54,0],["C0507",100,381.58,3.09,1.55,0],["C0532",95.14,391.1,3.09,1.55,0],["L0417",110.27,386.18,1.55,3.09,0],["L0527",95.14,393.88,3.09,1.55,0],["L0553",112.15,390.89,3.09,1.54,0],["L0550",112.15,405.04,1.54,3.09,0],["L0452",98.72,407.54,1.54,3.09,0],["L0512",102.1,404.92,1.55,3.09,0],["L2306",111.24,410,4.63,2.32,0],["FL0511",96.26,400.17,6.95,8.5,0],["L0552",104.99,404.92,1.55,3.09,0],["L0551",109.33,405.04,1.55,3.09,0],["FL0507",107.09,397.58,11.58,8.5,0],["C1444",96.23,418.39,1.55,3.09,0],["C1449",99.13,416.63,1.55,3.09,0],["C1457",104.62,418.89,1.55,3.09,0],["C1448",107.67,418.89,1.54,3.09,0],["C1409",110.39,418.87,1.55,3.09,0],["R1455",101.88,418.89,1.55,3.09,0],["U1301",113.6,449.11,71.21,53.99,0],["C1419",94.62,479.3,1.55,3.09,0],["C1458",97.47,479.3,1.55,3.09,0],["C1452",100.52,479.23,1.55,3.09,0],["C1421",103.38,479.23,1.55,3.09,0],["C1469",106.41,479.11,1.55,3.09,0],["C1430",109.23,479.11,1.55,3.09,0],["C1412",112.06,479.11,1.55,3.09,0],["R1456",110.82,483.15,3.09,1.55,0],["C0619",109.75,507.34,4.63,2.32,0],["L0607",108.52,501.01,2.32,4.63,0],["C0611",113.86,499.52,4.63,2.32,0],["L0615",109.75,511.01,4.63,2.32,0],["FL0601",100.31,504.95,10.81,13.9,0],["U0600",113.47,543.04,46.34,58.7,0],["C0608",108.54,576.82,2.32,4.63,0],["C0643",99.35,578.23,4.63,2.32,0],["C0631",93.48,576.33,2.32,4.63,0],["L0604",105.03,576.82,2.32,4.63,0],["L0600",112.06,576.82,2.32,4.63,0],["C0156",90.93,273.91,2.32,4.63,30],["C0142",91,259.48,2.32,4.63,0],["L0102",95.58,270.23,4.63,2.32,30],["J0145",82.49,264.54,16.99,9.27,-90],["A0140",76.92,277.38,4.63,2.32,45],["A0157",84.37,286.08,2.32,4.63,0],["C0106",94.43,275.87,2.32,4.63,30],["A0145",90.07,280.89,4.63,2.32,0],["A0105",88.23,292.98,2.32,4.63,0],["L0103",83.38,280.93,4.63,2.32,0],["A0155",94.31,286.21,4.63,2.32,45],["A0156",88.24,286.12,2.32,4.63,0],["R0801",76.32,317.12,2.32,4.63,0],["C0811",81.48,318.01,4.64,2.32,0],["C0809",80.05,354.82,4.63,2.32,0],["C0822",89.98,354.91,4.63,2.32,0],["L0817",93.13,371.71,4.63,2.32,0],["C0835",91.56,362.9,2.32,4.63,0],["L0816",93.07,368.17,4.63,2.32,0],["L1005",74.08,382.38,1.54,3.09,0],["L1000",82.9,382.42,1.54,3.09,0],["C0586",90.66,382.68,1.55,3.09,0],["C1004",90.75,393.32,1.55,3.09,0],["C1005",90.75,388.23,1.55,3.09,0],["C1020",76.79,382.38,1.55,3.09,0],["C1000",80.19,382.4,1.54,3.09,0],["C1009",75.98,408.35,1.55,3.09,0],["C1001",84.93,411.2,1.54,3.09,0],["L1001",86.18,407.33,3.09,1.55,0],["C0836",81.64,408.35,1.55,3.09,0],["C1002",90.71,403.37,1.55,3.09,0],["C1003",90.71,398.29,1.55,3.09,0],["C1011",78.78,408.35,1.55,3.09,0],["C1211",90.45,410.46,4.63,2.32,0],["C1201",90.44,414.09,4.63,2.32,0],["C1212",93.99,414.09,4.63,2.32,0],["C1209",94,410.46,4.63,2.32,0],["C1203",79.84,412.81,4.63,2.32,0],["L0451",93.5,407.31,3.09,1.55,0],["C1441",85.73,418.89,1.55,3.09,0],["C1465",74.4,434,3.09,1.55,0],["C1464",74.4,431.18,3.09,1.54,0],["C1413",76.62,419.87,3.09,1.55,0],["R1432",89.64,419.88,3.09,1.55,0],["R1441",81.73,419.99,3.09,1.55,0],["C1207",77.87,414.78,2.32,4.63,0],["C1467",74.4,454.23,3.09,1.54,0],["C1438",74.4,445.46,3.09,1.55,0],["C1417",74.4,442.6,3.09,1.55,0],["C1466",74.35,451.35,3.09,1.55,0],["C1428",74.4,456.94,3.09,1.55,0],["C1447",74.36,473.54,3.09,1.55,0],["C1435",74.38,470.67,3.09,1.55,0],["C1429",74.38,467.95,3.09,1.55,0],["C1468",74.41,465.24,3.09,1.54,0],["C1436",74.4,459.8,3.09,1.55,0],["C1416",74.39,462.5,3.09,1.54,0],["C1420",91.83,479.27,1.55,3.09,0],["C1418",88.73,479.29,1.55,3.09,0],["C1451",85.81,479.35,1.55,3.09,0],["R1309",74.21,481.48,2.32,4.63,0],["C0610",81.66,499.46,4.63,2.32,0],["C0651",82.39,503.15,4.63,2.32,0],["L0608",90.39,501.51,2.32,4.63,0],["C0633",90.71,510.59,4.63,2.32,0],["C0622",84.36,505.12,2.32,4.63,0],["C0612",90.71,506.92,4.63,2.32,0],["C0650",81.95,520.4,4.63,2.32,0],["L0603",76.07,522.2,2.32,4.63,0],["L0606",87.64,522.22,2.32,4.63,0],["C0624",83.92,518.44,2.32,4.64,0],["R0603",85.59,550.8,4.63,2.32,0],["C0603",78.72,549.17,4.63,8.5,0],["RT0701",75.08,540.14,2.32,4.63,0],["C0604",84.03,538.21,2.32,4.63,0],["C0606",80.52,538.21,2.32,4.63,0],["C0605",87.55,538.21,2.32,4.63,0],["C0629",87.58,571.33,2.32,4.63,0],["C0602",83.73,556.74,2.32,4.63,0],["C0601",87.29,556.7,2.32,4.63,0],["C0630",83.86,564.36,2.47,4.79,0],["C0628",87.52,564.36,2.32,4.63,0],["R0121",72.88,260.92,2.32,4.63,45],["J0147",63.75,270.43,16.99,9.27,-45],["U6202",72.65,291.4,5.87,5.87,0],["C0150",70.32,276.83,3.09,1.54,-45],["R0107",72.64,279.22,3.09,1.54,135],["C6206",72.58,285.67,4.63,2.32,0],["R0108",66.16,280.99,2.32,4.63,45],["C0824",60.7,317,2.32,4.64,0],["C0812",68.91,317.08,2.47,4.79,0],["C0801",72.8,317.08,2.32,4.63,0],["L0805",57.18,317,2.32,4.63,0],["U0800",74.38,336.75,52.52,30.89,0],["C0808",72.98,355.39,4.79,2.47,0],["A0126",58.11,372.72,4.63,2.32,45],["C0816",55.74,356.75,2.32,4.63,0],["C0814",67.69,356.81,2.32,4.63,0],["R0807",62.94,358.61,2.32,4.63,0],["L0800",59.25,356.75,2.32,4.63,0],["A0113",57.1,379.11,2.32,4.63,0],["A0125",58.32,384.31,4.63,2.32,0],["C1008",73.09,408.25,1.54,3.09,0],["C1007",70.19,408.16,1.54,3.09,0],["A0197",58.45,402.19,4.63,2.32,0],["C1439",73.2,422.61,3.09,1.54,0],["C1440",73.97,425.37,3.09,1.55,0],["C1450",74.02,428.36,3.09,1.55,0],["C1206",72.33,416.19,4.63,2.32,0],["C1205",70.36,414.22,2.32,4.63,0],["C1433",72.91,436.82,3.09,1.55,0],["C1437",73.54,439.77,3.09,1.55,0],["C1305",70.66,478.56,2.32,4.63,0],["C0609",75.39,503.27,4.63,2.32,0],["A0175",57.12,531.51,2.32,4.63,0],["C0716",71.54,540.16,2.32,4.63,0],["A0178",57.11,538.34,2.32,4.63,0],["CR0602",72.29,549.17,4.63,7.72,0],["C0155",53.88,565.49,2.32,4.63,0],["A0134",59.61,563.71,4.63,2.32,0],["CR0601",76.37,561.74,8.5,4.6,-135],["C0821",53.67,317,2.32,4.64,0],["C0800",45.33,331.62,2.32,4.63,0],["C0802",45.35,324.75,2.32,4.63,0],["C0837",48.43,355.01,4.63,2.32,0],["C0803",45.33,338.34,2.32,4.63,0],["C0817",45.31,345.38,2.32,4.63,0],["C0195",45.43,370.36,3.09,1.55,0],["C0196",51.4,370.36,3.09,1.55,0],["C0815",46.46,356.98,2.32,4.63,0],["S0101",50.15,378.26,8.5,11.59,0],["A0124",41.06,381.83,4.63,2.32,0],["A0123",43.2,376.54,2.32,4.63,0],["J0101",48.36,393.91,16.99,9.27,0],["A0183",42,448.13,4.63,2.32,0],["A0184",48.64,448.13,4.63,2.32,0],["A0180",55.8,448.13,4.63,2.32,0],["A0196",55.8,451.84,4.63,2.32,0],["J0100",48.42,440.19,16.99,9.27,0],["A0159",45.71,453.66,2.32,4.63,0],["A0110",50.73,453.66,2.32,4.63,0],["A0104",40.69,453.66,2.32,4.63,0],["C0197",46.07,522.56,1.55,3.09,0],["C0198",48.78,522.56,1.55,3.09,0],["A0179",54.48,522.88,4.64,2.32,0],["A0176",42.21,531.19,2.32,4.63,0],["S0103",49.61,531.95,9.27,12.36,0],["A0177",40.85,536.55,4.63,2.32,0],["A0133",51.48,540.95,4.63,2.32,0],["J0105",48.36,549.31,16.99,9.27,0],["A0128",51.34,558.58,4.63,2.32,45],["L1102",226.26,352.69,3.09,1.55,0],["C1161",228.74,352.69,3.09,1.54,0]],Nr=[["A0186",42.65,348.43,2.32,4.63,0],["A0101",42.65,341.63,2.32,4.63,0],["C0139",42.65,355.22,2.32,4.63,0],["A0185",42.65,362.02,2.32,4.63,0],["A0191",42.65,368.82,2.32,4.63,0],["R7349",42.95,397,4.63,2.32,0],["R3208",42.95,393.14,4.63,2.32,0],["C2510",59.16,339.03,4.64,2.32,0],["A0116",48.34,346.67,4.64,2.32,0],["R2532",64.43,337.81,2.32,4.63,0],["A0193",48.33,367.04,4.63,2.32,0],["C7397",49.9,397,4.63,2.32,0],["R3209",49.9,393.14,4.63,2.32,0],["J6801",50.29,428.67,16.99,56.38,0],["TP6709",64.52,420.1,1.8,1.8,0],["C2571",77.34,283.88,4.63,2.32,0],["C2570",75.04,289.63,2.32,4.63,0],["C2569",75.44,294.76,4.64,2.32,0],["FL2512",67.82,299.9,7.72,3.86,0],["FL2514",73.11,337.41,3.86,7.72,0],["C2527",78.24,330.46,2.32,4.63,0],["C2526",78.16,337.37,2.32,4.63,0],["C2514",67.98,337.75,2.32,4.64,0],["J0127",61.1,352.98,15.45,16.22,0],["TP7506",64.9,437.25,1.8,1.8,0],["TP7505",64.9,432.6,1.8,1.8,0],["TP7508",69.34,462.77,1.8,1.8,0],["TP7507",69.52,457.97,1.8,1.8,0],["TP4201",79.46,476,1.8,1.8,0],["TP1817",83.5,474.16,1.8,1.8,0],["C6767",76.27,483.3,2.32,4.63,0],["C6769",72.46,483.37,2.32,4.63,0],["R3207",83.99,483.3,2.32,4.63,0],["R3206",80.14,483.3,2.32,4.63,0],["C6770",68.68,483.4,2.47,4.79,0],["J6701",77.75,516.32,16.99,56.38,0],["C6765",70.52,548.01,4.63,2.32,0],["R6113",80.12,551.65,2.32,4.63,0],["CR6102",83.84,551.6,2.32,4.63,0],["CR6104",82.35,557.16,4.63,2.32,0],["C6762",75.39,555.3,3.86,7.72,0],["C6764",69.78,555.07,4.63,8.5,0],["A0166",102.08,269.4,4.63,2.32,0],["J0133",81.57,268.02,15.45,16.22,0],["A0158",95.93,273.68,5.02,8.11,0],["C2538",84,281.45,4.63,2.32,0],["C6771",87.71,483.26,2.32,4.63,0],["TP6706",91.72,516.86,1.8,1.8,0],["TP6705",91.72,512.61,1.8,1.8,0],["TP6704",91.72,508.36,1.8,1.8,0],["TP6707",91.72,521.11,1.8,1.8,0],["R6114",87.48,551.63,2.32,4.63,0],["CR6103",91.11,551.58,2.32,4.63,0],["R6116",93.72,561.29,4.63,2.32,0],["R6115",89.65,557.17,4.64,2.32,0],["CR6105",100.73,561.28,4.63,2.32,0],["J0111",114.01,261.27,15.5,9.6,0],["A0167",108.79,269.39,4.63,2.32,0],["A0143",115.66,269.39,4.63,2.32,0],["A0100",115.5,276.13,2.32,4.63,0],["A0154",111.86,276.16,2.32,4.63,0],["A0144",104.52,275.41,8.11,5.02,0],["R6117",107.7,561.24,4.63,2.32,0],["CR6101",121.87,561.19,4.79,2.47,0],["CR6106",114.66,561.2,4.79,2.47,0],["J6102",105.13,576.19,34.76,19.46,0],["J0137",128.68,276.51,16.22,15.45,0],["C0146",140.31,473.19,2.32,4.63,0],["L0157",136.63,473.21,2.32,4.63,0],["R6118",128.85,561.19,4.63,2.32,0],["C6113",129.64,588.54,2.32,4.63,0],["C6461",138.39,574.92,2.32,4.63,0],["R6406",142.78,587,2.32,4.63,0],["R6120",137.43,581.79,2.32,4.63,0],["C6114",133.32,588.55,2.47,4.79,0],["J0120",144.13,261.27,15.5,9.6,0],["C6455",143.55,562.87,4.63,2.32,0],["C6453",143.55,570.2,4.63,2.32,0],["R6410",143.55,566.54,4.63,2.32,0],["R6403",143.55,573.87,4.63,2.32,0],["C6457",161.36,586.96,2.32,4.63,0],["C6454",153.98,587,2.32,4.63,0],["R6409",157.84,587,2.32,4.63,0],["R6407",150.31,587,2.32,4.63,0],["R6402",143.55,581.4,4.63,2.32,0],["FL2511",172.49,269.84,6.18,12.36,0],["C2304",179.76,266.32,2.32,4.63,0],["C2303",179.79,273.15,2.32,4.63,0],["C2586",163.88,265.91,4.63,2.32,0],["L2502",163.66,269.56,4.63,2.32,0],["C2505",163.64,273.16,4.63,2.32,0],["C5016",178.1,434.69,8.88,5.02,0],["C5022",176.9,452.49,4.64,2.32,0],["C5015",178.18,441.12,8.88,5.02,0],["C5017",178.13,447.5,8.88,5.02,0],["R5003",181.34,463.98,2.32,4.63,0],["C4701",173.3,464,2.47,4.79,0],["C5004",178.28,470.36,8.88,5.02,0],["C5014",178.17,457.56,8.88,5.02,0],["C5107",184.26,489.11,2.78,5.1,0],["R5055",184.05,495.93,2.32,4.64,0],["R6211",180.9,519.4,2.32,4.63,0],["C6208",180.9,526.15,2.32,4.63,0],["R6212",180.9,539.3,2.32,4.63,0],["C6207",180.9,546.48,2.32,4.63,0],["C6422",184.43,557.75,2.32,4.63,0],["C6431",183.91,586.04,2.32,4.63,0],["C6419",180.05,586.04,2.32,4.63,0],["C6458",176.22,586.08,2.32,4.63,0],["R6408",168.65,586.23,2.32,4.63,0],["R6412",164.98,586.23,2.32,4.63,0],["U2301",200.42,263.74,5.41,8.5,0],["C2308",200.51,272.29,2.32,4.63,0],["R2302",196.6,272.43,2.32,4.63,0],["C2310",185.48,274.1,4.63,2.32,0],["L2304",193.07,261.81,4.63,2.32,0],["FL2334",189.24,268,8.5,6.95,0],["C5018",193.65,434.07,8.88,5.02,0],["L5003",192.37,443.34,15.45,9.27,0],["C4903",201.98,487.44,4.79,2.47,0],["C4905",191.36,490.74,8.88,5.02,0],["C4904",191.17,497.13,8.88,5.02,0],["C5102",194.76,509.92,5.1,2.78,0],["J6200",194.33,531.39,16.99,33.98,0],["C6247",192.14,552.21,4.63,2.32,0],["CR6201",184.88,552.22,4.79,2.47,0],["C6414",190.31,557.95,2.32,4.63,0],["C6456",193.95,557.85,2.32,4.63,0],["R6404",201.29,557.65,2.32,4.63,0],["C6434",187.58,586.04,2.32,4.63,0],["C2305",205.66,265.9,2.32,4.63,0],["J0139",208.24,293.5,16.99,9.27,0],["C0144",216.02,301.54,4.63,2.32,0],["C6761",207,316.97,2.32,4.63,0],["TP6703",206.52,331.2,1.8,1.8,0],["TP6702",206.52,335.44,1.8,1.8,0],["TP5309",206.25,326.72,1.8,1.8,0],["J6708",219.62,341.01,16.99,61.02,0],["TP6701",206.52,339.69,1.8,1.8,0],["R3228",210.22,386.43,2.32,4.63,0],["R3229",213.76,386.36,2.32,4.63,0],["C7025",211.51,395.38,4.79,2.47,0],["C7015",211.51,391.71,4.79,2.47,0],["C6740",218.59,388.5,4.64,8.5,0],["C7018",220.36,410.46,2.47,4.79,0],["C7020",224.02,410.46,2.47,4.79,0],["C7021",216.68,410.45,2.47,4.79,0],["C7024",211.51,399.05,4.79,2.47,0],["C7014",211.51,410.05,4.79,2.47,0],["C7012",211.51,402.72,4.79,2.47,0],["C7011",211.51,406.38,4.79,2.47,0],["C3805",211.7,425.84,13.13,6.95,0],["L4902",213.88,439.19,9.27,15.45,0],["C4902",204.76,447.59,4.79,2.47,0],["C5013",204.73,435.92,5.02,8.88,0],["C5101",204.56,443.44,5.1,2.78,0],["U4700",205.21,467.59,42.17,34.68,0],["C4700",202.27,509.85,4.63,2.32,0],["C3982",221.69,514.76,4.79,2.47,0],["C5003",223.1,494.71,5.02,8.88,0],["L4903",206.39,495.35,15.45,9.65,0],["C6245",221.69,521.87,4.63,2.32,0],["C6246",221.69,525.38,4.63,2.32,0],["L6201",221.69,518.36,4.63,2.32,0],["R6206",221.69,528.9,4.63,2.32,0],["R6207",221.69,535.93,4.63,2.32,0],["R6208",221.69,532.41,4.63,2.32,0],["C6242",203.05,552.33,4.63,2.32,0],["C6244",221.69,539.44,4.63,2.32,0],["R6413",216.46,557.32,2.32,4.63,0],["R6411",204.95,557.65,2.32,4.63,0],["CR6400",223.86,557.2,2.47,4.79,0],["CR6402",220.1,557.41,2.47,4.79,0],["J6400",195.48,571.94,91.52,16.84,0],["J0136",224.42,289.68,16.99,9.27,90],["C6725",240.05,317.34,4.63,2.32,0],["A0115",222.77,301.54,4.63,2.32,0],["C0145",228.27,302.89,2.32,4.63,0],["C6759",240.31,323.29,4.63,2.32,0],["R3211",233.56,334.45,4.63,2.32,0],["C6726",240.31,326.88,4.79,2.47,0],["C6773",241.42,334.45,3.86,7.72,0],["C6745",234,349.29,4.63,2.32,0],["R6702",234,345.77,4.63,2.32,0],["R3210",233.66,338.19,4.63,2.32,0],["C6775",241.47,345.15,4.63,8.5,0],["CR6706",233.91,341.99,4.79,2.47,0],["CR6707",233.99,352.92,4.79,2.47,0],["C6760",233.26,365.18,2.32,4.63,0],["C6776",233.33,358.4,2.32,4.63,0],["C7022",233.1,397.06,4.79,2.47,0],["C4303",238.86,392.01,8.88,5.02,0],["C4306",238.86,385.64,8.88,5.02,0],["C6742",224.21,388.59,3.86,7.72,0],["C7016",229.87,388.63,4.64,8.5,0],["U7006",222.35,400.22,14.21,11.66,0],["C7019",232.86,411.08,4.63,2.32,0],["R7001",240.41,413.38,4.63,2.32,0],["C7013",227.69,410.46,2.47,4.79,0],["C7017",233.09,404,4.63,8.5,0],["C4210",240.06,403.33,6.18,12.36,0],["C3804",228.76,425.73,13.13,6.95,0],["C5109",240.04,431.77,2.47,4.79,0],["L4901",225.8,439.08,9.27,15.45,0],["C3870",238.84,455.32,4.79,2.47,0],["C4900",229.01,451.33,2.47,4.79,0],["C4806",234.94,436.2,5.02,8.88,0],["C3859",236.73,471.41,4.79,2.47,0],["C4802",230,471.35,4.79,2.47,0],["C4800",222.35,487.43,4.79,2.47,0],["L4801",235.56,491.8,15.45,9.65,0],["C3848",239.08,511.83,2.47,4.79,0],["C3731",240.51,503.03,5.02,8.11,0],["L4800",227.38,506.23,15.45,9.65,0],["C5855",235.48,518.78,2.32,4.63,0],["R5803",236.21,524.76,7.72,3.86,0],["C5856",239.08,518.76,2.47,4.79,0],["C3714",228.47,518,5.02,8.88,0],["C3740",228.31,528.9,5.02,8.88,0],["R6004",232.19,543.11,4.63,2.32,0],["R6029",238.95,543.12,4.63,2.32,0],["R6030",230.24,538.56,7.72,3.86,0],["C6005",224.74,543.04,4.63,2.32,0],["TP5811",242.4,537.92,1.8,1.8,0],["TP5806",238.15,537.92,1.8,1.8,0],["C6432",234.95,557.15,2.32,4.63,0],["C6433",227.64,557.15,2.32,4.63,0],["C6417",231.36,557.15,2.47,4.79,0],["CR6401",238.94,556.73,2.47,4.79,0],["C6460",239.03,585.71,2.32,4.63,0],["R6405",235.25,585.75,2.32,4.63,0],["U6002",239.52,264.16,21.24,14.29,0],["J0135",254.58,316.68,10.81,9.27,0],["C6248",253.72,348.63,4.63,2.32,0],["R6205",250.18,336.82,9.65,15.45,0],["C4506",252.98,361.18,5.1,2.78,0],["C4505",252.97,365.16,5.1,2.78,0],["C4502",252.53,369.53,4.79,2.47,0],["C4590",245.29,369.53,4.79,2.47,0],["C4511",245.74,362.56,4.64,8.5,0],["L4304",253.13,389.93,15.45,9.27,0],["C4311",258.9,375.16,5.02,8.88,0],["C4308",252.41,376.76,5.02,8.88,0],["C4309",246.01,376.96,5.02,8.88,0],["L4303",253.15,401.71,15.45,9.27,0],["C4200",245.87,410.79,2.47,4.79,0],["L4401",253.79,416.61,9.27,15.45,0],["R4705",245.75,417.92,2.32,4.63,0],["C3857",254.83,448.01,4.79,2.47,0],["C3847",254.48,442.45,2.47,4.79,0],["C3802",243.74,438.13,8.88,5.02,0],["C3910",261.44,453.45,5.02,8.11,0],["L4900",241.64,447.4,15.45,9.66,0],["C3914",251.47,466.29,6.95,9.27,0],["L4803",237.32,463.24,15.45,9.27,0],["C3874",243.46,471.37,4.79,2.47,0],["C3994",254.03,455.05,5.02,8.88,0],["C3991",258.81,467.23,5.02,8.88,0],["C3729",251.49,490.55,9.27,6.95,0],["C3913",254.15,475.93,2.47,4.79,0],["C3864",252.45,484.52,4.79,2.47,0],["L4802",239.28,479.64,15.45,9.65,0],["C5858",251.04,512.55,2.32,4.63,0],["C5860",261.45,510.83,3.86,7.72,0],["C3856",247.89,507.41,4.79,2.47,0],["C5857",255.82,510.9,4.63,8.5,0],["C3730",248.98,500.24,5.02,8.11,0],["C3724",255.54,500.26,5.02,8.11,0],["U5800",262.02,528.89,23.17,24.1,0],["L5825",245.08,517.74,6.56,12.74,0],["L5823",240.52,531.52,12.74,6.57,0],["C5852",261.15,543.34,4.63,2.32,0],["C5853",254.47,543.41,4.79,2.47,0],["R6086",246.84,543.28,4.63,2.32,0],["TP5804",246.65,537.92,1.8,1.8,0],["TP7303",253.85,560.47,6,6,0],["TP7302",253.9,575.13,6,6,0],["C0194",276.95,317.19,4.63,2.32,0],["L0116",270.06,316.56,4.63,2.32,0],["L0117",264.07,318.4,2.32,4.63,0],["TP6600",283.26,323.96,1.8,1.8,0],["C6608",262.56,348.7,4.63,2.32,0],["C6605",261.03,337.85,7.72,3.86,0],["C6606",261.06,343.7,8.5,4.63,0],["L4400",265.11,363.7,15.45,9.27,0],["C4400",263.95,375.81,2.47,4.79,0],["C4401",279.33,360.65,8.88,5.02,0],["C4402",279.29,367.07,8.88,5.02,0],["C4305",264.01,389.49,2.47,4.79,0],["C4403",263.98,409.3,2.47,4.79,0],["L4403",278.12,422.51,9.65,15.45,0],["L4402",265.95,422.51,9.65,15.45,0],["C3808",264.18,443.35,9.27,6.95,0],["C3924",273.92,447.12,6.95,13.13,0],["C3876",266.68,453.74,2.47,4.79,0],["C3875",275.15,457.86,4.79,2.47,0],["C3909",265.24,466.91,5.02,8.88,0],["C3742",273.55,462.92,8.88,5.02,0],["C3747",274.15,469.36,8.88,5.02,0],["C3922",261.57,475.88,8.11,5.02,0],["C3725",274.52,475.76,8.11,5.02,0],["C3915",280.21,483.51,9.27,6.95,0],["C3715",267.51,492.38,13.13,6.95,0],["C3921",265.92,483.44,13.13,6.95,0],["C3916",279.49,494.13,5.02,8.11,0],["C3726",267.55,501.1,13.13,6.95,0],["C5859",271.07,512.5,2.32,4.63,0],["C5851",274.6,512.51,2.32,4.64,0],["R5805",279.77,513.38,4.63,2.32,0],["R5804",266.68,510.98,3.86,7.72,0],["C3996",272.79,507.31,4.79,2.47,0],["C3989",279.59,502.28,4.79,2.47,0],["C3986",279.69,509.74,4.79,2.47,0],["C3979",279.68,505.96,4.79,2.47,0],["C5861",277.31,528.94,4.63,2.32,0],["C5854",277.54,532.55,4.63,2.32,0],["R6079",282.67,528.62,2.32,4.63,0],["C5862",277.28,521.09,3.86,7.72,0],["C6074",281.88,521.55,2.32,4.63,0],["C5800",267.92,543.7,4.63,2.32,0],["C5819",277.43,540.01,4.63,2.32,0],["C5817",277.43,543.52,4.63,2.32,0],["C5801",277.43,536.49,4.63,2.32,0],["R6078",282.67,535.55,2.32,4.63,0],["C6075",282.67,542.26,2.32,4.63,0],["TP7310",268.31,560.23,6,6,0],["C6602",302.08,320.92,2.32,4.63,0],["TP6601",287.51,323.96,1.8,1.8,0],["C6658",299.47,348.91,4.64,2.32,0],["TP6603",290.19,348.91,1.8,1.8,0],["TP6602",285.89,348.95,1.8,1.8,0],["C4509",286.4,368.1,2.78,5.1,0],["C4208",291.5,369.45,4.63,2.32,0],["C4201",298.51,359.08,4.79,2.47,0],["C4504",286.46,361.04,2.47,4.79,0],["C4207",299.05,366.09,5.02,8.88,0],["C4512",291.41,362.5,4.63,8.5,0],["U4200",283.83,391.48,34.68,39.16,0],["C4405",286.04,414.71,2.47,4.79,0],["L4404",293.95,422.75,9.27,15.45,0],["C3728",286.78,442.84,13.13,6.95,0],["C3749",285.94,451.53,13.13,6.95,0],["C3858",296.03,451.43,2.47,4.79,0],["C3745",287.03,460.36,13.13,6.95,0],["C3720",296.08,474.82,8.88,5.02,0],["C3723",285.36,475.05,8.11,5.02,0],["C3739",296.09,468.36,8.11,5.02,0],["C3734",285.13,468.22,8.11,5.02,0],["C3732",293.58,483.06,5.02,8.11,0],["C3719",288.32,483.26,2.47,4.79,0],["C3718",299.08,481.31,2.47,4.79,0],["C3713",290.19,496.4,4.79,2.47,0],["C3920",297.06,494.13,5.02,8.11,0],["C3984",285.05,498.5,2.47,4.79,0],["C3983",286.8,507.75,4.79,2.47,0],["C3878",287.14,503.79,4.79,2.47,0],["C3702",290.3,500.11,4.79,2.47,0],["C6078",299.55,513.34,2.47,4.79,0],["C3926",296.97,501.28,4.79,2.47,0],["C3803",288.59,512.9,8.11,5.02,0],["C3806",296.04,506.31,8.11,5.02,0],["L6009",287.15,525.22,3.86,7.72,0],["C6077",287.9,532.19,4.63,2.32,0],["C3861",287.03,518.34,4.79,2.47,0],["S6000",300.4,526.91,17.61,17.3,0],["L6008",287.19,539.94,3.86,7.72,0],["C6076",291.75,540.83,2.32,4.63,0],["C6072",295.68,540.75,2.32,4.63,0],["TP5809",290.07,554.21,1.8,1.8,0],["TP5808",294.32,554.21,1.8,1.8,0],["TP5805",298.54,554.19,1.8,1.8,0],["R7301",287.77,561.84,4.63,2.32,0],["CR7309",286.65,566.59,7.88,4.79,0],["CR7306",299.2,583.82,2.32,4.63,0],["CR7305",295.49,583.84,2.32,4.63,0],["CR7307",288.18,574.84,4.63,7.72,0],["CR7308",288.18,585.26,4.63,7.72,0],["R3219",306.33,320.92,2.32,4.63,0],["R3218",310.19,320.92,2.32,4.63,0],["C6600",319.61,348.85,4.63,2.32,0],["R6610",312.85,348.88,4.63,2.32,0],["C6603",306.19,348.89,4.79,2.47,0],["J6600",296.23,336.75,51.67,16.99,0],["C4507",310.83,367.67,2.78,5.1,0],["C4558",309.36,373.71,4.63,2.32,0],["C4589",314.64,360.56,2.47,4.79,0],["C4510",318.31,360.56,2.47,4.79,0],["C4209",305.43,359.21,4.63,2.32,0],["C4202",318.17,372.72,8.88,5.02,0],["C4204",305.6,366.14,5.02,8.88,0],["C4557",310.8,360.92,2.78,5.1,0],["C4501",318.37,366.54,8.5,4.63,0],["C4508",303.82,378.68,2.78,5.1,0],["L4302",314.65,392.03,15.45,9.27,0],["C4205",320.16,377.74,4.79,2.47,0],["C4302",303.68,388.05,2.47,4.79,0],["C4313",318.4,382.76,8.88,5.02,0],["C4312",309.47,380.83,5.02,8.88,0],["L4301",315.05,404.2,15.45,9.27,0],["C4300",304.01,406.76,2.47,4.79,0],["L4300",312.08,416.36,15.45,9.27,0],["C3917",303.58,427.6,5.02,8.88,0],["C3918",309.95,427.6,5.02,8.88,0],["C3727",304.76,442.84,13.13,6.95,0],["C3741",306.43,451.58,13.13,6.95,0],["C4500",317.79,441.48,4.79,2.47,0],["C3869",316.63,446.85,2.47,4.79,0],["C3871",307.89,460.33,2.47,4.79,0],["C3867",318.9,463.24,2.47,4.79,0],["C3860",318.91,456.47,2.47,4.79,0],["C3872",312.1,470.46,2.32,4.63,0],["C5405",319.31,476.23,8.88,5.02,0],["C5406",319.3,469.81,8.88,5.02,0],["C3798",300.74,459.69,8.11,5.02,0],["C3736",312.99,460.84,5.02,8.11,0],["C3919",316.37,494.05,13.13,6.95,0],["C3722",305.72,477.27,6.95,13.13,0],["C3701",306.47,487.52,4.63,2.32,0],["C3987",311.96,484.49,2.47,4.79,0],["C3865",312.14,477.14,2.47,4.79,0],["C3925",316.18,502.74,13.13,6.95,0],["R6081",316.42,509.69,7.72,3.86,0],["R6080",316.43,515.04,7.72,3.86,0],["C3902",304.83,494.45,5.02,8.88,0],["C3997",304.24,504.93,5.02,8.88,0],["FL6001",307.48,513.97,3.86,5.02,0],["R6084",312.5,528.3,2.32,4.63,0],["R6085",312.51,521.52,2.32,4.63,0],["R6090",317.93,524.45,4.63,2.32,0],["R6089",317.9,528.11,4.63,2.32,0],["C5403",313.64,540.55,4.63,2.32,0],["R6082",316.01,535.03,2.32,4.63,0],["R6074",302.9,539.93,7.72,3.86,0],["C6073",312.38,535.05,2.32,4.63,0],["TP6000",319.98,541.7,1.8,1.8,0],["TP7306",309.24,584.94,6,6,0],["C2225",337.96,360.7,2.32,4.63,0],["C2226",341.52,360.7,2.32,4.63,0],["C2263",338.94,367.15,4.79,2.47,0],["C2219",326.86,372.52,2.47,4.79,0],["C2231",329.64,363.98,4.63,8.5,0],["R2209",334.41,360.46,2.32,4.63,0],["TP2200",324.16,361.69,1.8,1.8,0],["C2277",331.42,389.6,4.63,2.32,0],["C2270",331.42,393.24,4.63,2.32,0],["C2269",325.99,389.57,2.32,4.63,0],["C2207",326.56,382.72,2.32,4.63,0],["L2202",336.57,378.29,12.36,15.45,0],["TP2205",326.15,394.9,1.8,1.8,0],["TP2202",326.71,377.6,1.8,1.8,0],["C2291",329.14,403.1,4.63,2.32,-135],["C2280",331.89,400.52,4.63,2.32,-135],["R2204",329.01,413.42,4.63,2.32,-45],["R3205",325.63,411.7,4.63,2.32,135],["C2275",340,397.86,8.88,5.02,0],["C2201",334.42,406.66,8.5,4.6,135],["R3204",324.31,418.17,4.63,2.32,135],["R4502",326.91,433.84,4.63,2.32,0],["TP3112",337.96,420.6,1.8,1.8,0],["C1702",334.52,433.3,6.95,13.13,0],["C4503",326.94,441.32,5.1,2.78,0],["R4501",326.92,437.47,4.63,2.32,0],["C5407",328.41,448.67,5.02,8.88,0],["C1889",336.72,444.71,8.5,4.63,0],["C1809",335.05,461.79,5.02,8.88,0],["C1823",324.28,461.49,5.02,8.88,0],["C5479",337.76,470.72,2.32,4.63,0],["C1735",341.46,461.77,5.02,8.88,0],["TP5402",342.37,472.57,1.8,1.8,0],["C5458",339.15,487.56,4.63,2.32,0],["C5480",334.17,477.07,2.32,4.63,0],["C5413",339.15,479.84,5.02,8.88,0],["CR5401",322.35,484.6,12.36,7.72,0],["C5404",331.62,513.24,4.63,2.32,0],["L5400",333.55,500.31,15.45,19.31,0],["R3203",326.35,529.56,4.63,2.32,0],["R3202",326.35,533.19,4.63,2.32,0],["C5417",330.16,521.02,5.02,8.88,0],["C5401",336.62,521.02,5.02,8.88,0],["R6077",326.35,537,4.63,2.32,0],["R6072",326.29,542.34,4.63,2.32,0],["C5519",334.15,536.53,6.18,12.36,0],["J6501",329.88,568.85,73.3,16.99,0],["TP7308",337.05,584.95,6,6,0],["TP7305",323.14,584.94,6,6,0],["C2273",356.66,360.56,2.32,4.63,0],["C2272",360.22,360.6,2.32,4.63,0],["C2220",348.93,360.75,2.47,4.79,0],["C2274",352.91,360.57,2.78,5.1,0],["R2211",345.27,360.88,2.32,4.63,0],["U2200",358.92,376.12,27.34,23.09,0],["C2276",356.31,392.49,2.32,4.63,0],["C2279",359.84,392.71,2.32,4.63,0],["R2203",351.23,394.03,4.63,2.32,0],["C2290",340.07,391.48,8.88,5.02,0],["TP2207",347.82,409.29,1.8,1.8,0],["C1707",343.99,432.13,8.11,5.02,0],["C1706",344.56,420.17,6.95,13.13,0],["C1785",356.72,431.59,4.79,2.47,0],["C1701",345.55,442.2,5.02,8.11,0],["C1736",341.58,452.16,13.13,6.95,0],["C1708",360.58,462.8,5.02,8.11,0],["R5404",346.43,471.93,2.32,4.63,0],["C1740",353.95,471.81,2.47,4.79,0],["C1738",357.82,471.81,2.47,4.79,0],["C1703",361.68,471.81,2.47,4.79,0],["C5201",350.21,471.81,2.47,4.79,0],["C1734",348.03,461.78,5.02,8.88,0],["U5200",357.21,496.47,27.19,39.7,0],["C5481",360.33,523.74,4.63,2.32,0],["C5482",360.4,519.82,4.63,2.32,0],["C5400",345.7,519.91,8.11,4.25,0],["Q5501",348.17,537.06,15.45,15.45,0],["R7303",348.79,585.69,4.64,2.32,0],["C2289",363.77,360.53,2.32,4.63,0],["C2212",367.46,360.53,2.32,4.63,0],["C2271",371.23,360.52,2.32,4.63,0],["C2208",376.2,366.66,3.86,7.72,0],["TP2204",376.35,359.28,1.8,1.8,0],["L2201",376.19,376.51,4.63,8.11,0],["L2200",376.21,386.04,4.63,8.11,0],["C2288",366.89,392.2,2.32,4.63,0],["C2278",363.37,392.78,2.32,4.63,0],["C2204",373.9,393.39,7.72,3.86,0],["L1805",360.29,408.43,15.45,9.27,0],["C1832",372.6,407.64,4.79,2.47,0],["C1811",366.35,431.59,4.79,2.47,0],["L1804",358.57,422.04,15.45,12.36,0],["L1803",358.87,439.51,15.45,9.27,0],["C1806",372.04,449.04,2.47,4.79,0],["C1804",376.24,449.53,2.47,4.79,0],["C1803",380.47,453.38,2.47,4.79,0],["L1802",360.25,451.67,15.45,9.66,0],["C1737",372.07,471.58,13.13,6.95,0],["C1709",374.45,460.93,5.02,8.11,0],["C1713",367.62,462.5,5.02,8.11,0],["R1899",374.74,481.77,4.63,2.32,0],["R1808",374.74,493.49,4.63,2.32,0],["R7302",374.79,489.62,4.63,2.32,0],["C5200",374.8,485.71,4.79,2.47,0],["C1768",374.63,478.01,5.1,2.78,0],["C5410",374.68,508.61,4.63,2.32,0],["C5402",374.68,504.75,4.63,2.32,0],["C1802",374.74,497.23,4.79,2.47,0],["C5202",374.68,501.08,4.79,2.47,0],["TP5201",381.04,498.02,1.8,1.8,0],["R5507",370.1,521.81,2.32,4.63,0],["C5520",375.74,526.43,3.86,7.72,0],["C5411",366.19,522.4,2.47,4.79,0],["C5414",367.42,530.18,8.88,5.02,0],["C5409",374.87,515.75,4.63,8.5,0],["R6502",371.34,554.04,4.63,2.32,0],["R5405",368.23,539.68,15.68,9.81,0],["C6501",371.39,568.65,4.63,2.32,0],["C6502",371.34,561.31,4.63,2.32,0],["C6503",371.36,565.01,4.63,2.32,0],["R6501",371.25,557.61,4.63,2.32,0],["CR5424",380.38,559.84,7.72,12.36,0],["C5422",380.31,586.45,5.02,8.88,0],["TP7309",362.87,585.63,6,6,0],["TP7301",380.81,573.82,6,6,0],["R2213",393.9,349.25,4.63,2.32,0],["CR2202",386.75,349.24,4.79,2.47,0],["J2200",392.83,341,16,9,0],["C0919",390.5,363.38,4.79,2.47,0],["C0915",390.9,370.7,5.02,8.88,0],["C0916",397.22,363.61,4.63,8.5,0],["L0905",390.28,384.35,6.95,13.13,0],["C0912",398.47,391.97,5.1,2.78,0],["C1817",393.25,406.28,2.78,5.1,0],["C1805",389.48,406.26,2.32,4.63,0],["R1807",385.53,406.29,2.32,4.63,0],["U1801",387.81,427.51,33.98,34.76,0],["C1821",381.44,447.59,5.1,2.78,0],["C1818",395.53,447.59,5.1,2.78,0],["C1835",390.9,453.96,13.13,6.95,0],["C1819",388.78,447.59,4.63,2.32,0],["U6001",396.3,468.41,17.68,19.04,0],["C6039",383.15,464.06,4.63,2.32,0],["C6038",382.98,460.34,4.79,2.47,0],["C6011",383.61,471.11,5.02,8.88,0],["C6013",402.15,487.16,6.95,13.13,0],["C6009",382.26,478.27,4.63,2.32,0],["L6001",388.39,487.73,15.45,12.36,0],["C0903",391.05,514.75,2.78,5.1,0],["L0900",390.31,530.59,4.63,2.32,0],["C0904",390.05,523.43,5.02,8.88,0],["C0905",395.32,539.38,2.32,4.63,0],["R0903",400.48,541.31,4.63,2.32,0],["C0901",391.25,535.74,2.78,5.1,0],["C0902",400.47,537.55,5.1,2.78,0],["J0129",416,340.23,16.22,15.45,0],["L0904",411.27,363.37,15.45,9.27,0],["U0901",407.37,379.72,22.55,18.77,0],["L0903",414.31,392.71,2.32,4.63,0],["C0913",407.14,392.97,8.88,5.02,0],["C0910",419.48,392.8,5.1,2.78,0],["C0911",421.27,383.8,2.78,5.1,0],["C1834",409.91,412,6.95,13.13,0],["C1814",400.47,406.47,8.5,4.63,0],["L1806",420.25,411.68,9.27,15.45,0],["C1831",408.83,427.96,2.47,4.79,0],["L1807",408.41,451.58,15.45,9.27,0],["C1810",407.36,441.92,2.47,4.79,0],["L1808",418.51,435.04,12.36,15.45,0],["C1836",421.79,452.81,6.95,13.13,0],["C6040",409.24,459.37,4.63,2.32,0],["L6003",414.6,473.85,12.74,6.56,0],["L6002",414.6,465.35,12.74,6.56,0],["C6015",416.21,491.14,13.13,6.95,0],["C6012",408.26,480.93,2.32,4.63,0],["L0901",398.69,506.62,13.13,6.95,0],["C0900",419.9,506.5,2.47,4.79,0],["C0906",412.43,507.22,8.88,5.02,0],["U0900",403.3,523.65,18.77,22.55,0],["L0902",419.24,527.83,9.27,15.45,0],["C0909",420.36,540.46,2.47,4.79,0],["C0908",413.02,539.99,8.5,4.63,0],["J5400",409.05,574.65,38.62,20.08,0],["C5469",405.39,588.99,4.64,2.32,0],["R5425",418.83,588.51,4.63,2.32,0],["CR5455",412.17,588.5,4.71,2.39,0],["L0110",430.07,344.4,2.32,4.63,0],["C0122",428.53,349.97,4.63,2.32,0],["L0111",430.07,337.76,2.32,4.63,0],["C0918",423.3,363.14,4.79,2.47,0],["C0917",423.68,370.1,4.63,8.5,0],["C0914",423.06,389.05,4.63,2.32,0],["R0905",425.05,383.79,2.32,4.64,0],["C0300",440.72,410.13,1.55,3.09,0],["L0319",441.68,423.45,1.54,3.09,0],["C0328",441.29,442.31,1.55,3.09,0],["C6069",424.69,466.24,2.32,4.63,0],["C6068",424.75,474.39,2.32,4.63,0],["C6016",418.42,482.41,13.13,6.95,0],["C1888",426.72,490.87,2.47,4.79,0],["C0907",419.4,513.51,8.5,4.63,0],["R0700",440.04,545.16,2.32,4.63,0],["CR5404",425.82,588.51,4.79,2.47,0],["TP7304",437.85,588.33,6,6,0],["TP5415",437.24,574.73,1.8,1.8,0],["C1910",460.87,318.79,3.09,1.55,0],["R1915",447.22,336.25,2.32,4.63,0],["C1920",447.24,322.5,2.47,4.79,0],["L1902",447.14,329.2,2.32,4.63,0],["C1916",447.19,344.08,2.32,4.63,0],["C1914",445.09,357.43,4.63,2.32,0],["R1910",446.86,351.97,2.32,4.63,0],["C1918",459.09,363,1.55,3.09,0],["C1919",455.75,363.82,2.32,4.63,0],["C2022",443.63,370.7,2.32,4.63,0],["C2023",447.32,370.7,2.32,4.63,0],["C1913",451.88,363.82,2.47,4.79,0],["L2023",452.58,370.55,2.32,4.63,0],["C2025",457.81,371.97,4.63,2.32,0],["U2000",453.46,385.8,15.45,22.4,0],["L2020",442.65,392.37,2.32,4.63,0],["C2024",442.65,385.03,2.32,4.63,0],["L2021",442.65,378.08,2.32,4.63,0],["S0301",450.83,412.57,15.45,15.45,0],["C2133",458.48,430.47,1.55,3.09,0],["L0320",447.48,423.46,1.55,3.09,0],["C0319",454.04,423.46,1.55,3.09,0],["L0316",451.34,423.46,1.55,3.09,0],["C0327",444.58,423.46,1.54,3.09,0],["FL0306",443.03,432.72,6.18,12.36,0],["FL0304",452.5,432.92,6.18,12.36,0],["L0318",446.69,442.31,1.55,3.09,0],["C0310",456.94,442.57,1.54,3.09,0],["C0321",454.23,442.57,1.54,3.09,0],["C0326",443.99,442.31,1.55,3.09,0],["L0317",451.34,442.57,1.55,3.09,0],["C0453",447.49,465.78,1.54,3.09,0],["L0455",460.5,468.86,1.55,3.09,0],["C0455",456.43,473.25,4.63,2.32,0],["C0456",449.13,473.26,4.63,2.32,0],["L0453",447.5,460.79,1.54,3.09,0],["S0402",453.96,464.8,8.5,11.59,0],["C0513",449.69,482.5,3.09,1.54,0],["R0705",449.35,485.82,4.63,2.32,0],["L0700",456.27,485.91,4.63,2.32,0],["FL0517",457.29,479.47,8.5,6.95,0],["L0502",449.69,479.71,3.09,1.55,0],["C0726",442.21,520.63,4.63,2.32,0],["C0733",442.21,533.76,4.63,2.32,0],["L0710",442.23,530.12,4.63,2.32,0],["C0725",442.21,524.49,4.63,2.32,0],["C0718",443.59,545.1,2.32,4.63,0],["C0711",440.83,539.55,4.63,2.32,0],["C0712",443.55,551.78,2.32,4.63,0],["C0722",443.48,558.49,2.32,4.63,0],["C0701",450.67,559.35,2.32,4.63,0],["C0720",455.62,559.72,2.32,4.63,0],["L0702",447.07,559.19,2.32,4.63,0],["TP5412",449.22,581.13,1.8,1.8,0],["J0109",458.7,263,20.4,20.4,0],["L0123",465.47,286.32,4.63,2.32,45],["R0117",470.06,291.75,2.32,4.63,0],["R6002",478.86,298.28,2.32,4.63,0],["L1930",477.8,315.46,4.63,2.32,0],["L0122",472.17,298.71,2.32,4.63,0],["J0110",456.51,297.35,15.45,16.22,45],["L1901",477.79,326.72,4.63,2.32,0],["R1939",475.86,332.12,2.32,4.63,0],["R1913",477.79,318.99,4.63,2.32,0],["C1905",477.79,322.85,4.63,2.32,0],["U1901",461.57,340.33,23.17,38.62,0],["R1917",475.86,339.07,2.32,4.63,0],["C1909",475.86,355.68,2.32,4.63,0],["L2022",463.84,373.56,2.32,4.63,0],["R1907",464.15,363.48,2.32,4.63,0],["L2006",469.58,373.87,4.63,2.32,0],["L1915",467.91,363.46,2.32,4.63,0],["C2004",473.8,392.48,1.54,3.09,0],["C2005",476.61,392.45,1.54,3.09,0],["C2021",464.74,379.51,3.09,1.54,0],["C2020",463.54,383.52,1.55,3.09,0],["C2013",471.15,379.07,2.32,4.63,0],["C2027",465.08,391.8,4.63,2.32,0],["L2015",469.6,384.35,4.63,2.32,0],["L2027",465.08,388.13,4.63,2.32,0],["L2026",465.08,395.51,4.63,2.32,0],["L2007",481.8,393.17,2.32,4.63,0],["L0309",467.86,410.6,1.55,3.09,0],["C0313",463.75,409.46,3.09,1.55,0],["C0318",461.57,415.73,3.09,1.55,0],["C0512",467.17,405.69,3.09,1.55,0],["L0513",466.98,415.54,3.09,1.54,0],["S0515",477.79,412.45,15.45,15.45,0],["L0310",461.57,418.63,3.09,1.55,0],["L2122",478.39,432.68,1.55,3.09,0],["C0588",479.29,422.82,3.09,1.55,0],["L0590",474.04,422.2,3.09,1.55,0],["L2135",478.42,427.02,1.55,3.09,0],["C0522",467.41,419.41,1.55,3.09,0],["S2100",468.44,432.32,15.45,15.45,0],["L2102",469.47,442.38,3.09,1.54,0],["L2134",462.87,443.04,1.54,3.09,0],["L2139",478.48,440.07,1.54,3.09,0],["C2140",465.63,443.07,1.55,3.09,0],["C2141",474.45,442.36,3.09,1.54,0],["S0403",476.01,462.1,8.5,8.5,0],["C0461",463.46,468.88,1.54,3.09,0],["C0460",463.46,466.41,1.54,3.09,0],["C0459",467.36,458.78,3.09,1.55,0],["L0705",470.81,473.12,4.63,2.32,0],["C0454",462.14,462.39,3.09,1.54,0],["C0515",463.93,474.27,1.55,3.09,0],["L0454",462.14,459.67,3.09,1.54,0],["C0731",471.61,478.78,2.32,4.63,0],["C0723",469.64,476.81,4.63,2.32,0],["C0700",463.29,485.91,4.63,2.32,0],["L0707",478.37,485.92,4.63,2.32,0],["L0515",463.91,479.26,1.55,3.09,0],["U0700",471.33,522.06,50.2,66.42,0],["C0705",477.67,559.32,2.78,5.1,0],["C0707",469.95,559.32,2.32,4.63,0],["C0719",481.5,559.32,2.32,4.63,0],["C0706",473.81,559.32,2.32,4.63,0],["R5406",464.12,572.03,4.63,2.32,0],["Q5401",470.74,574.16,4.52,7.61,0],["CR0701",462.61,559.29,7.72,4.63,0],["CR5454",464.1,575.63,4.71,2.39,0],["C0189",480.14,576.87,2.32,4.63,0],["L0128",480.15,583.72,2.32,4.63,0],["TP5403",461.33,587.46,1.8,1.8,0],["J0112",488.22,259.52,16,9,90],["C6059",493.53,290.36,4.63,2.32,0],["C6063",481.1,290.31,4.63,2.32,0],["C0119",489.84,278.42,2.32,4.63,0],["R6065",481.04,285.53,7.72,3.86,0],["R6066",493.62,285.5,7.72,3.86,0],["L0113",493.36,278.42,2.32,4.63,0],["C0151",496.87,278.42,2.32,4.63,0],["L0118",500.39,278.42,2.32,4.63,0],["R6001",495.78,298.57,2.32,4.63,0],["C2137",499.34,316.97,4.63,2.32,0],["L2137",499.34,313.11,4.63,2.32,0],["L1931",488.52,311.79,4.63,2.32,0],["C1930",481.39,311.79,4.63,2.32,0],["S1901",486.29,318.61,8.5,8.5,0],["C1929",493.22,317.3,2.32,4.63,0],["C2116",488.14,334.55,4.64,2.32,0],["C2114",488.17,326.24,4.63,2.32,0],["C2113",488.17,329.89,4.63,2.32,0],["L2109",499.09,320.83,4.63,2.32,0],["C2117",488.14,338.07,4.64,2.32,0],["C2130",488.35,352.92,4.63,2.32,0],["R2101",488.22,342.94,4.63,2.32,0],["L2131",488.35,348.99,4.63,2.32,0],["L2130",488.3,356.69,4.63,2.32,0],["C2006",491.63,376.21,1.54,3.09,0],["C2010",496.78,370.33,4.63,2.32,0],["L2002",496.78,374.04,4.63,2.32,0],["L2008",496.78,366.5,4.63,2.32,0],["U2002",481.69,378.14,15.45,22.4,0],["C2007",492.48,380.24,3.09,1.55,0],["C2000",497.64,381.74,3.09,1.55,0],["C2001",497.68,378.91,3.09,1.54,0],["C2014",485.57,393.19,2.32,4.63,0],["L2004",498.44,392.58,2.32,4.63,0],["L2013",491.12,394.8,4.63,2.32,0],["L2012",493.28,384.99,4.63,2.32,0],["C2009",493.28,388.85,4.63,2.32,0],["S1900",498.06,414.57,8.5,8.5,0],["L0595",487.67,411.64,1.55,3.09,0],["C0587",487.67,406.42,1.55,3.09,0],["C1900",496.9,408.09,3.09,1.55,0],["R1906",491.41,417.01,1.55,3.09,0],["R1905",491.42,406.99,1.55,3.09,0],["R1904",491.41,412.05,1.55,3.09,0],["L2121",487.7,433.3,3.09,1.54,0],["C2143",482.5,428.18,3.09,1.54,0],["C2134",482.71,433.32,3.09,1.54,0],["C1907",492.48,430.27,1.54,3.09,0],["C1901",492.52,425.15,1.55,3.09,0],["R1902",497.04,421.26,3.09,1.54,0],["R1900",497.55,425.13,1.55,3.09,0],["R1901",500.26,429.66,1.54,3.09,0],["C1915",491.25,421.19,3.09,1.55,0],["C2145",495.56,440.51,1.55,3.09,0],["L2138",501.25,440.51,1.55,3.09,0],["C2144",498.54,440.5,1.55,3.09,0],["FL2105",487.14,439.87,12.36,6.18,0],["L0450",494.25,466.28,2.32,4.63,0],["C0452",492.72,459.93,4.63,2.32,0],["C0729",489.15,464.38,4.63,2.32,0],["C0708",485.59,464.38,4.63,2.32,0],["L0709",486.64,469.32,4.63,2.32,0],["C0737",483.62,462.41,2.32,4.64,0],["S0401",499.5,462.79,5.41,8.5,0],["C0717",499.07,493.18,2.32,4.64,0],["L0726",494.52,485.95,4.63,2.32,0],["C0728",485.29,485.9,4.63,2.32,0],["FL0702",481.03,477.45,12.36,9.27,0],["L0729",499.06,525.59,2.32,4.63,0],["C0703",492.12,557.98,4.63,2.32,0],["C0704",497.83,559.32,2.32,4.63,0],["J0106",493.62,580.44,16.22,15.45,0],["J0113",511.78,268.4,15.45,16.22,45],["R0104",518.51,282.93,2.32,4.63,0],["R0100",514.66,282.92,2.32,4.63,0],["J0143",506.3,292.35,16,9,90],["C2111",506,318.32,2.32,4.63,0],["C2109",512.05,320.6,4.63,2.32,0],["R2103",518.34,327.49,2.32,4.63,0],["C2108",518.34,338.3,2.32,4.63,0],["U2001",508.49,377.53,15.45,22.4,0],["L2010",519.22,392.99,2.32,4.63,0],["C2002",503.26,392.91,2.32,4.63,0],["C2003",506.79,392.91,2.32,4.63,0],["L2003",511.98,392.96,2.32,4.63,0],["C2015",515.58,392.96,2.32,4.63,0],["L0311",508.95,405.74,3.09,1.55,0],["C0301",521.7,416.4,1.54,3.09,0],["C0314",521.7,410.42,1.54,3.09,0],["C1908",503.43,408.1,3.09,1.55,0],["C0305",519.15,405.74,3.09,1.55,0],["C1927",504.51,416.98,1.54,3.09,0],["C0315",514.01,405.76,3.09,1.55,0],["C1903",504.54,411.99,1.55,3.09,0],["S0300",513.88,412.31,11.59,8.5,0],["C1906",504.32,428.1,1.55,3.09,0],["C1917",503.5,421.24,3.09,1.54,0],["C0404",516.23,420.52,2.32,4.63,0],["C0403",509.12,420.52,2.32,4.63,0],["L0401",512.67,420.52,2.32,4.63,0],["C1902",503.49,424,3.09,1.55,0],["FL0401",520.47,442.34,15.45,19.31,0],["L0155",515.42,454.66,4.63,2.32,0],["C0451",499.84,469.48,4.63,2.32,0],["L0107",513.67,459.84,2.32,4.63,0],["C0713",502.62,493.21,2.32,4.64,0],["C0332",517.3,493.88,4.63,2.32,0],["L0322",517.47,490.2,4.63,2.32,0],["L0727",501.16,486.01,4.63,2.32,0],["FL0701",496.65,478.03,13.9,10.81,0],["R0701",500.99,498.34,4.63,2.32,0],["C0709",500.91,514.64,4.63,2.32,0],["C0736",500.95,507.2,4.63,2.32,0],["C0735",500.95,510.8,4.63,2.32,0],["C0732",500.88,533.83,4.63,2.32,0],["C0710",500.91,518.51,4.63,2.32,0],["C0312",519.18,523.54,2.32,4.63,0],["C0730",502.73,525.58,2.32,4.63,0],["L0725",500.85,546.28,4.63,2.32,0],["L0703",500.93,537.38,4.63,2.32,0],["C0727",500.85,542.65,4.63,2.32,0],["C0190",505.41,571.06,3.09,1.54,0],["R0119",506.61,574.9,1.55,3.09,0],["R0120",509.82,571.87,2.32,4.63,0],["C0188",507.86,578.78,3.09,1.55,0],["J0142",533.29,273.03,16,9,45],["C0184",528.14,280.93,4.63,2.32,45],["C0187",530.72,283.42,2.32,4.63,45],["C0104",524.3,290.24,3.86,7.72,0],["L0124",525.61,278.46,2.32,4.63,45],["C0123",524.36,298.82,2.32,4.63,0],["C0185",533.86,326.82,2.32,4.63,0],["C0186",533.89,334.13,2.32,4.63,0],["C2115",519.88,322.08,4.63,2.32,0],["C2107",519.88,332.9,4.63,2.32,0],["C0120",533.92,319.96,2.32,4.63,0],["A0103",535.99,343.87,2.32,4.63,0],["R2100",519.86,357,4.63,2.32,0],["L2108",519.86,353.36,4.63,2.32,0],["R2214",534.22,367.68,2.32,4.63,0],["C0715",520.22,368.54,4.63,2.32,0],["CR2203",534.24,360.53,2.47,4.79,0],["RT0700",520.31,372.16,4.63,2.32,0],["L2107",519.86,360.69,4.63,2.32,0],["L2000",520.36,376.99,4.63,2.32,0],["L2011",520.36,384.1,4.63,2.32,0],["C2011",520.36,380.54,4.63,2.32,0],["R0401",531.04,437.05,2.32,4.63,0],["R0102",538.44,442.89,4.63,2.32,0],["C0405",531.14,445.05,2.32,4.63,0],["C0406",531.27,451.8,2.32,4.63,0],["J0102",524.99,470.4,16.22,15.45,0],["L0321",527.11,488.38,2.32,4.63,0],["C0331",528.86,494.06,4.63,2.32,0],["L0306",534.7,491.39,2.32,4.63,0],["FL0302",521.34,506.4,19.31,15.45,0],["C0333",525.16,528.62,4.63,2.32,0],["C0316",520.97,518.22,4.63,2.32,0],["L0300",523.34,523.49,2.32,4.63,0],["J0301",523.75,546.07,15.45,15.45,0],["J0141",547.69,324.78,15.45,16.22,0],["J0144",547.69,345.64,16.99,9.27,0],["J2201",547.69,366.1,16,9,0],["J0124",545.76,390.44,15.45,16.22,0],["J0125",548.46,451.45,16.99,9.27,0],["A0198",546.59,459.82,4.63,2.32,0],["C0125",539.94,459.82,4.63,2.32,0],["C0109",553.4,459.82,4.63,2.32,0],["J0123",548.46,468.06,16.99,9.27,0],["C0329",540.01,493.1,4.63,2.32,0],["L0323",545.28,491.28,2.32,4.63,0],["J0132",548.46,481.19,16.99,9.27,0],["J0300",545.37,510.54,15.45,15.45,0]],fc=[["C7600",113.89,349.34,4.64,2.32,0],["FL7600",115.24,361.47,19.31,15.45,0],["A7605",114.73,373.45,4.63,2.32,0],["A7606",121.45,373.43,4.63,2.32,0],["J7604",113.32,341.4,16.99,9.27,0],["J7600",113.7,391.6,15.4,15.4,0]],$f=[[[[515.4,358.35],[515.87,361.03],[516.49,362.35],[517.36,363.57],[518.41,364.58],[519.64,365.4],[521,365.97],[522.48,366.29],[550.81,366.31],[552.71,365.88],[554.44,365.01],[555.65,364.04],[556.86,362.51],[557.68,360.71],[558.05,358.32],[558.05,301.52],[557.74,299.32],[556.97,297.51],[555.76,295.92],[554.22,294.69],[552.44,293.87],[550.48,293.51],[522.93,293.51],[520.97,293.88],[519.16,294.72],[517.91,295.69],[516.64,297.24],[515.66,299.5],[515.39,301.52]],[[520.68,359.11],[520.67,301.6],[520.98,300.27],[522.01,299.17],[523.36,298.77],[549.93,298.77],[551.35,299.12],[552.42,300.19],[552.78,301.61],[552.82,358.46],[552.55,359.68],[551.61,360.73],[550.37,361.12],[523.07,361.12],[522.05,360.85],[521.12,360.07]]],[[[500.26,510.89],[500.4,512.7],[500.92,514.71],[501.5,516.06],[502.62,517.84],[504.04,519.39],[505.7,520.64],[507.01,521.34],[508.99,522.03],[511.78,522.37],[535.05,522.37],[538.2,521.92],[540.81,520.81],[543.04,519.12],[544.46,517.46],[545.77,514.99],[546.46,512.25],[546.49,489.99],[546.08,487.84],[544.98,485.28],[543.27,483.04],[541.1,481.29],[539.14,480.32],[536.42,479.65],[511.09,479.58],[508.26,480.11],[506.22,480.99],[503.92,482.65],[502.46,484.3],[501.34,486.2],[500.46,488.91],[500.26,491.09]],[[506.3,491.15],[506.66,489.15],[507.61,487.53],[509.08,486.32],[511.01,485.66],[535.27,485.62],[536.75,485.89],[538.1,486.56],[539,487.32],[539.78,488.38],[540.25,489.48],[540.47,490.66],[540.49,511.1],[540.21,512.58],[539.54,513.94],[538.66,514.94],[537.57,515.69],[536.31,516.17],[535.09,516.32],[511.53,516.32],[510.04,516.04],[508.69,515.37],[507.8,514.61],[507.09,513.67],[506.6,512.62],[506.34,511.48]]],[[[38.02,319.18],[38,356.07],[38.21,358.28],[38.84,360.46],[39.84,362.43],[41.19,364.18],[42.87,365.67],[44.19,366.51],[45.55,367.15],[48.02,367.9],[49.55,369.14],[52.91,369.27],[53.31,369.74],[53.55,371.09],[54.7,371.61],[55.48,371.48],[56.97,370.1],[57.75,370.17],[60.67,373.09],[60.81,373.61],[60.45,374.45],[60.52,375.04],[62.27,376.35],[62.85,377.75],[62.77,381.13],[62.3,382.05],[61.12,383.15],[61.03,385.06],[61.25,385.68],[62.54,386.92],[62.87,388.19],[62.89,479.2],[63.44,482.12],[64.35,484.24],[66.1,486.65],[69.23,489.24],[69.64,489.98],[69.78,490.9],[69.63,491.73],[69.14,492.56],[66.48,494.67],[64.65,496.94],[63.44,499.56],[62.96,501.76],[62.87,557.22],[63.11,559.66],[63.78,562.12],[65.83,565.14],[82.92,582.26],[84.87,583.85],[87.59,585.16],[90.63,585.75],[139.08,585.75],[141.97,585.21],[144.09,584.3],[146.5,582.54],[149.1,579.41],[149.85,579],[150.78,578.86],[151.61,579.03],[152.42,579.52],[154.38,582.03],[156.7,583.94],[159.37,585.19],[162.33,585.76],[306.86,585.74],[308.83,585.38],[310.68,584.67],[312.36,583.65],[313.83,582.32],[314.68,581.27],[315.65,579.62],[316.87,576.12],[317.9,574.1],[319.35,572.18],[320.65,570.94],[322.51,569.63],[324.69,568.63],[327.04,568.03],[328.83,567.87],[331.1,568.01],[333.43,568.59],[335.76,569.66],[337.14,570.59],[338.9,572.21],[340.36,574.16],[341.36,576.15],[342.67,579.84],[344.17,582.07],[345.57,583.42],[347.23,584.52],[349.03,585.27],[351,585.7],[456.62,585.77],[459.41,585.37],[461.75,584.38],[463.78,582.84],[465.38,580.84],[466.42,578.58],[466.84,576.65],[466.86,565.11],[466.32,562.71],[465.5,560.93],[464,558.95],[462.5,557.67],[459.73,556.29],[457.2,555.81],[427.27,555.79],[425.59,555.64],[424.65,555.4],[422.44,554.4],[421.15,553.43],[419.27,550.96],[418.66,549.52],[418.25,546.79],[418.25,484.74],[418.44,482.87],[419.24,480.59],[420.34,478.93],[428.87,470.3],[430.58,467.71],[431.36,465.6],[431.67,464.04],[431.77,459.25],[432.22,452.29],[433.06,450.45],[434.14,449.01],[435.67,447.69],[439.24,445.39],[440.74,443.83],[441.96,441.98],[442.8,439.99],[443.27,437.84],[443.35,432.59],[443.21,430.68],[442.39,427.83],[441.38,425.96],[440.48,424.77],[439.43,423.7],[437.74,422.42],[435.05,421.18],[433.61,420.82],[431.5,420.63],[404.84,420.63],[403.23,420.49],[400.49,419.53],[397.61,417.39],[395.72,416.3],[392.96,415.42],[389.63,415.1],[388.75,414.64],[388.1,413.86],[387.8,412.86],[387.96,411.7],[389.83,409.25],[390.91,407.37],[391.63,405.31],[391.97,403.12],[391.99,331.35],[391.52,328.05],[389.03,323.83],[385.69,321.05],[381.43,319.8],[329.01,319.8],[328.07,319.45],[281.04,319.45],[279.28,319.57],[277.1,320.1],[274.99,321.06],[273.09,322.43],[264.31,331.18],[262.37,333.73],[261.45,335.79],[261.04,337.34],[260.85,338.95],[261.08,339.91],[260.79,343.28],[260.34,345.46],[259.64,347.01],[256.24,352.96],[255.65,354.41],[255.13,356.68],[255.02,361.02],[254.83,361.81],[253.88,362.97],[252.43,363.41],[251.44,363.21],[250.59,362.65],[233.93,345.96],[233.12,344.85],[231.67,340.61],[231.26,338.57],[230.77,337.19],[229.32,334.68],[227.84,333.06],[226.65,332.1],[224.78,331.03],[222.72,330.31],[219.78,329.95],[170.74,329.98],[168.46,330.35],[165.68,331.48],[163.79,332.8],[160.96,335.38],[158.34,336.58],[156.46,336.88],[150.21,336.9],[147.21,336.46],[144.1,334.97],[143.03,334.11],[141.61,332.49],[140.43,330.34],[139.75,327.68],[139.51,318.05],[138.97,315.91],[138.03,313.91],[136.75,312.12],[134.61,310.19],[132.69,309.08],[129.96,308.22],[127.74,308.01],[119.22,308],[118.41,307.81],[117.14,307.06],[112.82,307.04],[112.23,306.57],[112,305.09],[111.26,304.67],[110.09,304.65],[109.57,304.89],[109.28,305.38],[109.2,306.54],[108.7,307.01],[104.53,307.04],[103.88,306.54],[103.67,304.89],[102.86,304.46],[102.33,304.55],[101.93,304.9],[101.74,306.5],[101.27,306.99],[96.86,307.05],[95.78,306.76],[94.45,307.69],[93.41,308],[48.7,308.08],[46.59,308.48],[44.55,309.28],[42.7,310.44],[41.11,311.9],[39.79,313.64],[39.07,314.99],[38.36,317.03]],[[156.43,496.83],[156.88,494.74],[157.96,492.92],[179.05,471.73],[180.73,469.34],[181.92,466.66],[182.55,463.91],[182.68,461.94],[182.69,406.56],[182.85,405.71],[183.33,404.88],[183.96,404.32],[184.78,403.97],[257.18,404],[258.94,404.58],[260.37,405.54],[271.16,416.31],[272.71,417.66],[275.9,419.46],[278.46,420.22],[280.28,420.46],[391.08,420.5],[392.46,420.72],[393.84,421.25],[396.6,423.32],[398.86,424.61],[400.51,425.24],[403.03,425.79],[431.38,425.9],[433.14,426.12],[434.64,426.72],[435.85,427.57],[436.79,428.6],[437.58,430],[438.05,431.97],[438.09,435.92],[438.64,437.46],[438.39,438.97],[437.54,440.59],[436.44,441.85],[435.36,442.45],[433.93,442.59],[432.12,443.74],[430.18,445.52],[428.59,447.64],[427.17,450.74],[426.6,453.35],[426.54,454.61],[427.13,455.78],[427.27,456.62],[427.24,463.06],[426.68,465.4],[425.91,466.67],[424.14,467.62],[415.85,476.1],[414.03,479.3],[413.1,482.8],[412.98,546.82],[413.23,549.48],[414.34,552.91],[415.67,555.16],[416.82,556.56],[418.15,557.81],[420.31,559.28],[423.67,560.62],[427.2,561.06],[455.95,561.06],[457.79,560.55],[459.4,561.03],[461.17,562.55],[462.11,564.45],[462.1,565.39],[461.64,566.74],[461.64,574.85],[462.1,576.17],[462.05,577.38],[461.38,578.72],[460.33,579.89],[458.93,580.77],[457.85,581.02],[455.96,580.5],[352.89,580.5],[351.61,580.97],[350.67,581.02],[348.76,580.18],[347.19,578.63],[346.73,577.48],[346.8,575.84],[345.38,572.3],[343.5,569.47],[341.12,567.02],[338.37,565.07],[335.28,563.65],[331.99,562.81],[328.63,562.59],[326.31,562.8],[323.02,563.62],[319.96,565.01],[317.2,566.94],[315.52,568.55],[313.47,571.23],[312.38,573.22],[310.99,577.12],[310.23,578.43],[308.58,579.82],[306.53,580.47],[163.12,580.5],[161.33,580.27],[159.43,579.42],[157.89,578.03],[156.86,576.23],[156.43,574.21]],[[263.98,348.43],[264.64,346.79],[265.21,344.29],[265.31,343.04],[264.95,341.82],[265.04,340.81],[266.05,339.24],[266.47,337.42],[267.22,335.91],[276.55,326.42],[277.95,325.45],[279.55,324.88],[281.05,324.72],[327.8,324.72],[328.13,324.57],[328.34,324.21],[328.39,321.61],[328.68,321.24],[329.13,321.1],[381.21,321.1],[385.01,322.19],[387.95,324.59],[389.26,327.07],[389.14,327.5],[388.78,327.81],[386.54,327.9],[386.12,328.48],[386.57,329.99],[386.72,331.45],[386.72,402.32],[386.59,403.71],[386.09,405.23],[385.05,406.8],[383.7,407.96],[382.01,408.75],[380.13,409.04],[282.9,409.04],[281.48,408.9],[280.02,408.41],[278.1,407.06],[262.24,391.19],[261.17,389.77],[260.53,388.2],[260.31,386.43],[260.33,357.66],[261,355.16],[261.14,353.5]],[[250.12,395.01],[252.37,392.06],[253.1,391.46],[254.28,391.14],[255.35,391.34],[256.33,392.05],[258.26,394.77],[258.57,395.95],[258.36,397.03],[257.63,398.02],[256.48,398.56],[252.51,398.61],[251.5,398.4],[250.4,397.51],[249.94,396.3]],[[43.27,319.93],[43.74,317.47],[45.04,315.42],[46.99,313.96],[49.33,313.32],[105.59,313.29],[107.61,312.67],[128.66,312.71],[130.33,313.36],[132.26,315.06],[133.3,316.29],[133.97,317.62],[134.4,319.54],[134.95,320.47],[135.15,321.28],[135.14,325.16],[134.41,326.98],[134.66,329.34],[135.5,332.23],[137.52,336.03],[137.75,337.9],[138.29,338.32],[140.07,338.6],[143.41,340.66],[146.24,341.68],[149.47,342.15],[150.87,341.53],[151.66,341.4],[154.9,341.45],[156.58,342.15],[159.6,341.71],[161.37,341.11],[163.77,339.85],[168.31,336.06],[169.51,335.54],[171.01,335.25],[219.77,335.22],[221.9,335.56],[224.02,336.73],[224.77,337.42],[225.58,338.57],[226.21,340.09],[226.71,343.08],[227.52,345.58],[228.35,347.24],[229.89,349.35],[246.49,366],[248.01,366.74],[248.81,367.74],[249.43,369.76],[248.85,371.66],[248.85,385.82],[248.51,387.88],[247.69,389.55],[246.48,390.88],[244.89,391.87],[242.98,392.39],[192.11,392.43],[190.52,392.8],[182.31,392.81],[179.03,393.97],[176.87,395.32],[175.51,396.49],[173.83,398.46],[172.52,400.73],[171.66,403.2],[171.26,405.78],[171.23,460.59],[170.99,462.43],[170.41,463.86],[169.56,465.06],[151.89,482.75],[151.25,484.14],[150.31,484.99],[149.12,485.51],[148.11,485.69],[146.18,485.12],[74.84,485.12],[72.66,484.77],[70.93,483.89],[69.46,482.45],[68.5,480.62],[68.15,478.81],[68.14,408.06],[67.47,406.63],[67.33,405.8],[67.31,384.71],[67.49,383.74],[68.11,382.65],[68.34,380.77],[69.26,379.64],[70.53,379.18],[123.09,379.17],[125.16,379.01],[126.75,378.65],[129.77,377.36],[131.74,375.95],[133.41,374.23],[134.76,372.19],[135.43,370.69],[135.27,369.39],[135.27,358.14],[135.46,357.16],[136.34,355.66],[136.34,340.45],[136.02,339.9],[135.42,339.68],[134.16,339.93],[132.61,339.7],[132.16,339.92],[131.88,340.36],[131.76,367.06],[131.22,369.14],[130.2,371],[128.75,372.58],[127.08,373.7],[125.08,374.44],[123.15,374.67],[92.13,374.67],[90.72,375.34],[89.87,375.48],[77.22,375.48],[76.39,375.33],[75.09,374.67],[69.52,374.62],[68.6,374.24],[67.88,373.54],[66.61,370.5],[64.71,367.65],[63.45,366.36],[61.38,364.81],[59.01,363.64],[55.68,362.81],[54.38,362.74],[52.65,363.46],[50.69,363.35],[49.56,362.73],[47.78,362.35],[46.28,361.62],[44.85,360.36],[43.94,358.96],[43.46,357.62],[43.27,356.09]],[[146.42,494.4],[145.98,493.43],[145.98,492.37],[146.46,491.3],[147.27,490.6],[148.79,490.21],[149.78,490.24],[150.74,490.66],[151.51,491.53],[151.82,492.52],[151.72,493.52],[151.24,494.8],[150.34,495.67],[149.36,496],[148.2,495.88],[147.34,495.38]],[[67.42,506.82],[68.12,505.11],[68.33,501.64],[69.18,499.65],[70.09,498.51],[71.18,497.63],[72.49,496.98],[74.02,496.62],[121.63,496.57],[123.01,495.99],[123.74,495.88],[137.02,495.9],[141.01,497.13],[142.85,498.34],[143.8,499.45],[144.46,500.65],[144.82,501.84],[144.97,503.28],[144.97,573.9],[144.83,575.19],[144.47,576.39],[143.12,578.46],[142.16,579.29],[141.06,579.92],[139.67,580.37],[138.38,580.5],[91.97,580.5],[90.05,581.08],[88.63,580.75],[87.24,579.95],[86.24,578.13],[69.84,561.72],[68.99,560.53],[68.36,558.98],[68.14,557.2],[68.14,517.79],[67.41,515.82]]]],Kf=[[[[162.26,468],[162.94,469.32],[163.06,470.1],[163.05,472.68],[162.48,474.28],[162.7,474.96],[163.25,475.28],[164.48,475.22],[165.46,475.51],[168.47,478.49],[173.29,480.87],[174.95,482.42],[176.31,484.66],[176.73,485.9],[177,487.56],[177.16,500.43],[178.02,502.83],[180.12,505.66],[180.31,506.81],[179.99,508.28],[180.71,509.61],[181.51,509.95],[182.16,509.79],[183.1,507.97],[184.36,507.11],[188.91,507],[190.07,507.28],[191.47,508.25],[197.17,508.15],[197.59,508.39],[198.05,509.09],[198.57,509.3],[199.13,509.17],[199.72,508.48],[200.23,508.29],[204.44,508.3],[204.85,508.51],[205.33,509.16],[205.84,509.35],[207.25,508.84],[208.28,508.81],[209.45,509.33],[210.62,510.6],[211.11,511.34],[212.15,513.9],[212.36,515.17],[212.4,538.72],[212.8,541.89],[213.96,544.82],[215.85,547.42],[218.3,549.45],[219.7,550.21],[221.88,551],[225.1,551.41],[286.21,551.42],[287.24,551.73],[288.04,552.4],[288.5,553.32],[288.72,554.8],[289.5,555.55],[290.25,555.64],[292.22,555.08],[294.37,555.65],[296.43,555.08],[298.57,555.66],[299.25,555.5],[299.77,555.04],[300.16,553.21],[300.68,552.3],[301.43,551.7],[302.42,551.42],[365.56,551.41],[366.6,551.63],[367.8,552.55],[368.3,552.7],[369.14,552.48],[373.56,552.48],[374.52,552.67],[375.92,551.69],[377.09,551.41],[417.95,551.41],[420.68,551.11],[422.92,550.39],[424.99,549.26],[427.65,547.07],[429.1,546.75],[430.55,547.32],[431.41,548.62],[431.6,556.9],[432.01,558.69],[432.75,560.35],[433.79,561.86],[437.33,565.94],[439.24,567.27],[441.4,568.11],[443.78,568.4],[498.61,568.4],[501.05,568.14],[503.03,567.5],[504.28,566.87],[505.91,565.7],[506.91,564.72],[508.1,563.14],[508.78,561.87],[509.43,560.01],[509.78,557.23],[509.73,460.61],[509.39,458.81],[508.48,456.68],[507.04,454.79],[504.34,452.6],[503.89,451.67],[503.85,450.5],[504.38,449.38],[506.56,447.09],[507.6,445.15],[508.16,442.91],[508.26,437.68],[508.69,435.49],[509.99,433],[512.26,430.76],[512.65,429.1],[513.16,428.2],[514.48,427.39],[517.41,427.03],[518.84,427.5],[519.9,428.81],[520.58,429.28],[521.9,429.15],[523.51,428.63],[525.48,427.48],[527.39,425.5],[528.47,423.49],[529.02,421.27],[529.08,381.53],[528.57,380.66],[527.23,379.58],[526.89,378.88],[526.77,378.08],[526.78,375.69],[526.96,374.93],[527.49,374.1],[528.86,373.02],[529.09,372.4],[529.09,314.56],[528.81,312.02],[528.15,309.96],[526.74,307.54],[524.75,305.51],[522.37,304.04],[519.65,303.18],[517.53,302.99],[494.34,302.99],[492.82,302.66],[488.75,302.67],[487.31,302.96],[486.04,302.67],[481.82,302.68],[480.39,302.99],[473.25,303.02],[470.42,303.7],[467.91,305.26],[463.49,309.52],[462.03,310.42],[460.42,311.02],[458.14,311.33],[449.95,311.38],[447.9,311.74],[445.92,312.48],[444.1,313.57],[442.49,315],[440.87,317.22],[440,319.19],[438.16,326.01],[438.37,327.74],[437.71,329.42],[437.68,333.19],[437.37,335.04],[436.75,336.67],[433.98,341.56],[433.24,343.79],[433.06,345.53],[433,354.5],[432.28,355.8],[430.9,356.51],[429.38,356.31],[426.82,354.23],[425.49,353.4],[423.36,352.49],[421.79,352.1],[419.47,351.89],[398.16,351.87],[397.31,351.65],[396.06,350.84],[391.71,350.8],[390.39,350.07],[389.88,350.21],[389.08,350.86],[384.3,350.89],[382.99,351.68],[381.96,351.88],[310.76,351.88],[309.55,351.59],[308.16,350.55],[303.91,350.52],[302.76,350.05],[301.64,350.47],[296.36,350.35],[294.84,351.58],[293.63,351.88],[244.18,351.89],[242.43,352.07],[240.98,352.54],[238.91,353.83],[237,355.92],[235.38,356.55],[234.95,357.05],[234.88,360.62],[234.32,361.76],[234.82,363.05],[234.82,367.4],[234.38,368.52],[235.25,370.14],[235.35,371.36],[235.1,372.15],[234.42,373.26],[232.52,375.2],[231.74,375.72],[229.26,376.72],[227.95,376.95],[210.6,376.99],[208.84,377.17],[207.4,377.63],[206.07,378.35],[204.63,379.59],[203.72,380.8],[202.89,382.59],[202.53,384.55],[202.51,410.07],[202.38,412.17],[201.79,414.84],[201.02,416.84],[199.57,419.34],[197.78,421.44],[196.29,422.74],[194.54,423.91],[192.06,425.07],[190.19,425.62],[188.18,425.95],[171.81,426.13],[170.37,426.51],[168.67,427.36],[167.49,428.31],[166.51,429.45],[165.44,431.6],[165.07,433.59],[165.04,464.62],[164.83,465.4],[164.29,466.2],[162.38,467.35]],[[438.25,345.34],[438.51,344.04],[441.53,338.91],[442.5,336.31],[442.94,333.58],[442.95,328.38],[444.7,322.03],[445.49,320.89],[445.83,319.94],[446.26,319.72],[447.6,319.7],[448.07,319.51],[448.89,317.72],[450.03,316.81],[451.02,316.61],[459.2,316.57],[462.77,315.82],[466.04,314.18],[467.49,313.06],[470.32,310.29],[472.78,308.48],[473.54,308.29],[517.56,308.27],[519.13,308.47],[520.79,309.16],[521.99,310.11],[523,311.44],[523.58,312.85],[523.81,314.48],[523.79,318.62],[523.52,319.53],[522.63,320.77],[522.6,323.09],[522.74,323.62],[523.55,324.64],[523.81,325.76],[523.81,349.47],[523.52,350.67],[522.59,352],[522.57,354.48],[522.4,355.18],[522.57,355.88],[522.57,358.07],[522.39,358.84],[522.57,359.57],[522.6,362.13],[523.61,363.58],[523.81,364.91],[523.63,365.87],[522.93,367.16],[522.81,370.29],[523.02,371.05],[523.01,373.23],[522.34,374.07],[522.2,374.56],[522.35,375.09],[523.05,375.87],[523.01,378.74],[523.62,379.9],[523.8,380.66],[523.81,396.01],[523.4,397.42],[522.44,398.3],[521.19,398.61],[440.96,398.61],[439.53,398.2],[438.64,397.24],[438.33,396.01]],[[439.36,412.5],[439.56,411.96],[439.55,408.65],[439.96,407.63],[439.45,406.22],[439.5,405.02],[440.35,403.71],[441.74,403.13],[519.15,403.13],[520.3,403.53],[521.08,404.3],[521.48,405.45],[521.47,407.85],[521.81,408.29],[522.61,408.66],[522.85,409.07],[522.8,411.88],[522.43,412.28],[521.29,412.63],[520.99,413.55],[521.35,414.25],[522.43,414.54],[522.83,415.01],[522.74,418.66],[523.5,420.11],[523.59,421.17],[523.38,421.93],[522.89,422.7],[521.37,423.81],[519.84,424.06],[519.08,423.86],[517.92,423.2],[515.03,423.28],[513.64,424.47],[511.57,425.26],[509.33,426.47],[507.27,428.13],[505.1,430.81],[503.91,433.21],[502.97,436.91],[502.29,438.18],[502.42,439.06],[502.34,442.02],[501.92,442.4],[501.08,442.48],[500.64,442.72],[499.88,444.63],[499.23,445.27],[498.51,445.62],[444.53,445.71],[443.39,445.32],[442.28,444.33],[440.77,444.24],[440.31,443.97],[440.12,443.52],[440.06,441.05],[438.81,439.79],[438.38,438.76],[438.33,414.58],[438.62,413.41]],[[436.51,506.68],[437,506.01],[438.05,505.2],[442.25,497.92],[442.33,496.32],[443.28,493.63],[443.75,491.01],[444.49,489.61],[444.53,462.59],[444.78,461.31],[445.27,460.16],[445.92,459.23],[446.88,458.34],[448.5,457.49],[450.4,457.18],[499.59,457.18],[501.45,456.71],[502.45,456.94],[503.43,457.57],[504.62,459.01],[504.97,460.27],[504.5,462.07],[504.5,557.26],[504.14,559.3],[503.17,560.99],[502.25,561.88],[501.19,562.54],[500,562.96],[498.58,563.13],[443.75,563.12],[442.29,562.87],[441,562.13],[437.58,558.13],[437.04,557.11],[436.81,556.04],[436.79,509.98],[436.19,507.96]],[[434.44,453.18],[434.32,451.88],[434.83,450.72],[435.82,449.93],[437.06,449.71],[441.9,451.26],[442.81,452.23],[443.12,453.65],[442.7,454.9],[440.66,457.46],[439.77,458.05],[438.61,458.24],[437.58,457.94],[436.79,457.3]],[[170.35,472.24],[170.37,460.61],[171.02,459.33],[172.57,458.41],[172.91,457.76],[172.92,433.9],[173.31,432.26],[173.71,431.83],[175.5,431.31],[188.7,431.2],[191.28,430.78],[194.92,429.61],[197.3,428.41],[200.46,426.15],[203.15,423.35],[205.76,419.37],[207.08,418.59],[207.88,418.53],[208.77,418.76],[210.09,419.92],[210.58,420.1],[230.23,420.11],[230.89,419.83],[231.44,418.91],[232.12,418.29],[233.59,417.89],[235.79,418.51],[237.88,419.74],[238.54,421.12],[238.29,422.89],[238.5,423.49],[249.62,434.6],[250.13,434.79],[250.69,434.65],[252.87,432.58],[253.02,431.97],[252.76,431.39],[241.03,419.66],[238.83,417.87],[236.48,416.64],[233.94,415.87],[232.11,415.63],[209.94,415.59],[209.02,415.31],[208.36,414.83],[207.88,414.16],[207.62,413.27],[207.78,410.11],[207.78,385.45],[208.22,384.01],[209.12,383.18],[210.18,382.86],[233.86,382.85],[236.65,382.73],[237.13,382.54],[237.51,381.72],[236.82,380.14],[236.88,378.84],[239.71,374.73],[240.71,372.37],[241.15,370.62],[241.35,368.57],[240.74,367.33],[240.61,366.54],[240.68,360.93],[241.95,358.25],[242.65,357.61],[243.5,357.24],[253.76,357.17],[254.76,357.49],[255.86,358.51],[256.41,358.69],[256.98,358.51],[258.11,357.47],[259.33,357.16],[326.27,357.16],[328.31,356.48],[333.63,357.17],[371.71,357.16],[377.13,356.55],[378.17,356.81],[379.48,357.74],[379.95,358.49],[380.15,359.51],[380.15,392.53],[380.31,394.55],[380.16,395.34],[379.72,396.13],[378.87,396.79],[377.73,397.07],[354.48,397.11],[351.05,397.82],[348.56,398.96],[345.75,401.13],[315.43,431.45],[315.21,432.02],[315.39,432.61],[317.81,434.76],[318.32,434.76],[318.73,434.51],[348.23,405.01],[348.49,404.36],[348.23,403.32],[348.27,402.41],[349,401.1],[350.33,400.27],[352.31,399.51],[353.41,399.35],[354.4,399.61],[355.2,400.21],[355.91,401.31],[356.47,401.56],[377.72,401.57],[378.47,401.18],[378.92,399.84],[379.55,399.05],[380.42,398.56],[381.4,398.44],[382.56,398.8],[383.9,399.87],[385.35,400.72],[388.06,401.5],[424.49,401.58],[425.93,402.16],[426.78,403.45],[426.88,445.81],[427.62,447.36],[427.98,449.83],[427.98,487.52],[428.35,488.56],[428.36,493.11],[427.85,494.9],[427.02,496.12],[425.58,496.69],[394.99,496.7],[392.47,496.9],[390.5,497.34],[387.81,498.4],[385.34,499.93],[383.81,501.24],[381.94,503.42],[380.88,505.15],[379.75,507.82],[379.12,510.66],[378.98,543.74],[378.4,545.18],[377.11,546.03],[224.86,546.13],[222.42,545.74],[220.52,544.77],[219.15,543.52],[218.13,541.95],[217.54,540.18],[217.39,538.68],[217.39,521.73],[216.9,519.91],[216.91,517.83],[217.39,516.35],[217.39,515.53],[217.15,513.72],[216.63,512.03],[216.66,510.71],[215.25,508.02],[213.6,505.99],[210.94,503.86],[208.57,502.68],[206.09,501.97],[203.42,501.72],[184.99,501.72],[184.13,501.56],[183.36,501.13],[182.67,500.34],[182.33,499.35],[182.25,487.06],[181.8,484.44],[180.88,481.96],[179.47,479.64],[177.68,477.65],[174.79,475.6],[171.45,474.13],[170.72,473.32]],[[383.79,393.82],[384.66,391.85],[384.66,359.75],[384.94,358.58],[385.61,357.75],[386.46,357.29],[387.26,357.16],[419.87,357.17],[421.36,357.41],[422.91,358],[424.17,358.84],[425.32,360.02],[426.48,362.16],[426.88,364.65],[426.88,394.47],[426.59,395.65],[425.92,396.48],[425.08,396.94],[424.28,397.07],[389.84,397.07],[388.35,397.82],[387.18,397.94],[386.4,397.72],[385.49,397.12],[384.61,396.25],[384.01,395.32]],[[387.29,531.65],[385.43,531.39],[384.64,531.04],[383.94,530.34],[383.54,529.35],[383.52,512.02],[383.87,509.77],[384.83,507.31],[386.08,505.42],[387.96,503.59],[389.28,502.71],[391.18,501.85],[393.08,501.36],[394.91,501.21],[421.2,501.2],[422.38,501.49],[423.21,502.16],[423.78,503.55],[423.82,508.17],[424.94,509.49],[425.33,510.67],[425.33,538.74],[425.13,540.45],[424.62,541.9],[423.67,543.41],[422.48,544.57],[420.51,545.67],[418.54,546.1],[393.38,546.13],[392.6,546.01],[391.8,545.6],[390.78,544.17],[390.32,543.86],[386.07,543.82],[385.15,543.63],[384.23,543.02],[383.6,541.93],[383.5,539.31],[383.7,538.3],[384.25,537.49],[384.91,537],[387.49,536.53],[388.27,536.03],[388.9,535.1],[389.08,534.19],[388.93,533.17],[388.49,532.43]]],[[[256.76,433.8],[256.71,437.19],[257.02,437.66],[257.56,437.87],[310.61,437.87],[311.18,437.69],[311.54,437.19],[311.64,434.31],[311.36,433.64],[310.69,433.37],[257.57,433.37]]],[[[154.56,264.96],[154.57,274.58],[154.95,276.61],[155.79,278.39],[156.76,279.64],[158.28,280.91],[160.11,281.77],[162.62,282.16],[207.43,282.14],[209.49,281.69],[211.73,280.46],[218.88,273.34],[219.93,272.05],[220.81,270.24],[221.17,268.66],[221.2,260.31],[220.58,257.9],[219.28,255.81],[217.41,254.22],[215.13,253.26],[213.15,253.02],[190.76,253.04],[188.19,253.66],[184.97,255.63],[182.76,256.53],[181.59,256.77],[162.61,256.88],[159.92,257.35],[157.73,258.52],[156.03,260.3],[154.93,262.49]],[[159.87,274.58],[159.87,264.03],[160.32,263.12],[161.04,262.48],[161.99,262.14],[181.25,262.12],[183.28,261.83],[186.12,260.94],[187.97,260.01],[190.03,258.57],[190.82,258.3],[206.03,258.35],[207.4,259.09],[207.91,259.86],[208.11,260.6],[208.07,274.8],[207.71,275.69],[207.17,276.3],[206.48,276.71],[205.55,276.89],[162.03,276.83],[160.63,276.06],[160.14,275.39]]]],Qf=[[[545.76,590.09],[545.53,591.39],[544.97,592.43],[544.12,593.25],[543.51,593.6],[542.84,593.84],[541.9,593.95],[531.86,593.95],[531.8,589.26],[531.42,587.8],[530.9,586.79],[529.94,585.62],[528.72,584.72],[527.33,584.14],[525.83,583.91],[524.32,584.06],[522.9,584.57],[521.64,585.41],[520.85,586.23],[520.42,586.85],[519.79,588.23],[519.55,589.34],[519.5,593.95],[97.06,593.95],[96.29,593.88],[95.56,593.65],[94.89,593.29],[93.91,592.44],[93.26,592.04],[92.55,591.77],[91.55,591.64],[75.18,591.65],[74.43,591.78],[73.72,592.05],[71.88,593.43],[71.19,593.75],[70.45,593.92],[55.31,593.95],[54.08,593.86],[53.16,593.65],[51.84,593.13],[51.02,592.65],[49.59,591.42],[48.73,590.28],[47.95,588.56],[47.6,586.7],[47.54,488.74],[47.37,488.03],[47.07,487.37],[46.48,486.6],[45.93,486.13],[45.07,485.68],[42.95,485.14],[41.21,484.39],[40.15,483.72],[38.73,482.47],[37.57,480.98],[36.71,479.29],[36.18,477.47],[36.02,476.22],[36,291.27],[36.07,290.54],[36.36,289.64],[51.41,257.46],[52.03,256.71],[52.81,256.14],[53.71,255.78],[54.68,255.66],[182.23,255.65],[183.38,255.39],[184.21,254.95],[184.91,254.31],[185.9,252.97],[186.64,252.38],[187.72,251.91],[188.67,251.8],[257.51,251.85],[258.63,252.21],[259.59,252.89],[260.05,253.43],[260.41,254.05],[260.73,255.19],[260.76,305.71],[260.91,306.78],[261.41,307.85],[262.03,308.57],[263.01,309.22],[263.91,309.51],[264.62,309.57],[324.48,309.57],[325.55,309.72],[326.42,310.09],[327.34,310.84],[327.88,311.61],[328.27,312.72],[328.34,313.43],[328.34,324.01],[328.56,325.31],[329.13,326.35],[329.79,327.03],[330.59,327.52],[331.73,327.85],[433.77,327.88],[435.07,327.65],[436.11,327.09],[436.92,326.24],[437.45,325.18],[437.63,324.01],[437.64,314.72],[437.77,314.02],[438.03,313.36],[438.55,312.57],[439.44,311.79],[440.3,311.39],[442.01,310.95],[443.01,310.33],[443.5,309.82],[444,309.01],[444.23,308.34],[444.34,307.64],[444.35,284.01],[444.26,283.19],[444.05,282.51],[443.71,281.88],[443.27,281.33],[442.73,280.86],[441.68,280.33],[439.97,279.9],[439.34,279.56],[438.79,279.11],[438.08,278.17],[437.81,277.51],[437.66,276.82],[437.63,251.8],[444.1,251.85],[444.85,252.05],[445.56,252.38],[446.57,253.19],[447.28,254.28],[447.6,255.27],[447.67,256.04],[447.67,263],[447.77,264.5],[448.23,266.51],[449.06,268.4],[450.21,270.1],[451.15,271.11],[452.2,271.99],[453.35,272.74],[454.58,273.34],[455.88,273.79],[457.23,274.08],[458.59,274.19],[459.97,274.14],[461.32,273.92],[462.64,273.54],[463.9,273],[465.09,272.31],[466.18,271.48],[467.61,269.99],[468.4,268.87],[469.32,267.03],[469.73,265.72],[469.98,264.37],[470.07,263],[470.07,256.04],[470.24,254.86],[470.65,253.91],[471.28,253.08],[472.31,252.3],[473.28,251.92],[474.32,251.8],[479.34,251.8],[480.17,252.34],[481.54,252.95],[482.5,253.2],[483.97,253.34],[484.01,258.55],[484.19,259],[484.5,259.37],[484.91,259.63],[485.38,259.75],[491,259.75],[491.46,259.65],[491.94,259.35],[492.29,258.9],[492.44,258.36],[492.47,253.34],[497.1,253.34],[497.88,254.04],[499.18,254.85],[500.6,255.39],[502.11,255.64],[526.01,255.66],[527.03,255.8],[528.16,256.31],[528.74,256.79],[558.14,286.2],[558.89,287.24],[559.15,287.94],[559.27,288.68],[559.28,557.65],[559.12,558.73],[558.62,559.8],[558.01,560.51],[557.02,561.16],[556.35,561.4],[555.65,561.51],[549.62,561.52],[548.77,561.61],[547.88,561.93],[547.1,562.45],[546.46,563.15],[546.02,563.99],[545.82,564.67],[545.76,565.38]],[[158.42,405.5],[158.43,408.96],[158.67,410.16],[159.04,411.01],[159.56,411.77],[160.7,412.79],[161.52,413.22],[162.7,413.55],[163.62,413.6],[164.54,413.48],[165.42,413.2],[166.23,412.76],[167.16,411.96],[167.71,411.22],[168.12,410.39],[168.42,409.2],[168.41,404.82],[168.1,403.63],[167.68,402.81],[167.12,402.08],[166.18,401.29],[165.07,400.75],[163.56,400.48],[162.34,400.6],[160.91,401.16],[159.93,401.9],[159.17,402.86],[158.65,403.98]],[[100.11,488.4],[99.99,489.35],[99.53,490.44],[98.93,491.17],[97.58,492.17],[96.95,492.87],[96.5,493.7],[96.25,494.86],[96.24,552.25],[96.34,553.09],[96.56,553.77],[97.03,554.58],[97.51,555.11],[98.08,555.53],[98.72,555.85],[99.4,556.04],[100.11,556.11],[168.07,556.11],[169.77,555.92],[171.12,555.48],[172.37,554.81],[173.8,553.57],[174.39,552.83],[175.1,551.6],[175.57,550.26],[175.78,548.86],[175.8,488.14],[175.61,486.45],[175.17,485.1],[174.5,483.85],[173.26,482.42],[172.13,481.56],[170.85,480.93],[169.49,480.55],[168.07,480.42],[103.59,480.43],[102.67,480.64],[101.63,481.2],[100.95,481.86],[100.46,482.67],[100.22,483.34],[100.11,484.04]],[[83.5,387.74],[83.42,388.51],[83.11,389.43],[82.59,390.24],[82.07,390.75],[81.46,391.15],[80.79,391.43],[79.31,391.66],[78.39,391.96],[77.57,392.48],[76.9,393.18],[76.44,394.03],[76.19,394.97],[76.15,400.17],[76.03,400.87],[75.78,401.53],[75.27,402.33],[74.39,403.11],[73.76,403.44],[72.11,403.98],[71.15,404.66],[70.69,405.2],[70.34,405.82],[70.1,406.49],[69.99,407.19],[70.02,450.46],[70.19,451.15],[70.48,451.8],[71.21,452.73],[72.18,453.39],[73.6,453.84],[74.45,454.26],[75.16,454.88],[75.71,455.66],[76.05,456.54],[76.16,457.24],[76.21,462.49],[76.48,463.4],[77.1,464.4],[77.61,464.89],[78.42,465.39],[79.32,465.68],[80.02,465.74],[146.45,465.74],[147.75,465.52],[148.39,465.22],[148.97,464.8],[149.61,464.1],[149.96,463.49],[150.24,462.59],[150.31,461.88],[150.31,399.32],[150.46,398.24],[150.84,397.37],[151.41,396.62],[152.15,396.03],[153.01,395.64],[153.93,395.46],[188.54,395.46],[189.39,395.36],[190.28,395.04],[191.06,394.52],[191.7,393.82],[192.14,392.98],[192.37,392.07],[192.4,377.69],[192.5,376.85],[192.82,375.96],[193.19,375.35],[193.67,374.83],[194.24,374.4],[194.88,374.09],[196.03,373.84],[198.42,373.78],[199.11,373.6],[199.75,373.3],[200.33,372.89],[200.97,372.19],[201.32,371.58],[201.56,370.91],[201.67,369.97],[201.65,311.66],[201.45,310.74],[201.02,309.9],[200.4,309.18],[199.84,308.75],[199.2,308.44],[198.52,308.24],[195.89,308.16],[194.74,307.87],[194.12,307.53],[193.57,307.08],[193.11,306.54],[192.75,305.93],[192.47,305.02],[192.4,304.32],[192.38,290.04],[192.25,289.34],[191.99,288.68],[191.31,287.72],[190.77,287.26],[189.93,286.81],[189.25,286.62],[188.54,286.55],[87.36,286.55],[86.52,286.65],[85.84,286.87],[85.22,287.2],[84.67,287.65],[84.2,288.19],[83.85,288.81],[83.57,289.71],[83.5,290.41]],[[441.68,259.14],[441.71,266.35],[441.89,266.81],[442.23,267.17],[442.67,267.39],[443.25,267.42],[443.64,267.29],[443.98,267.05],[444.23,266.72],[444.38,266.25],[444.36,258.87],[444.18,258.41],[443.84,258.05],[443.4,257.83],[442.9,257.79],[442.43,257.93],[442.03,258.23],[441.77,258.65]],[[473.35,259.14],[473.38,266.35],[473.56,266.81],[473.9,267.17],[474.34,267.39],[474.92,267.42],[475.31,267.29],[475.7,266.99],[475.93,266.65],[476.04,266.25],[476.03,258.87],[475.84,258.41],[475.51,258.05],[475.06,257.83],[474.57,257.79],[474.09,257.93],[473.7,258.23],[473.44,258.65]],[[484.93,268.4],[484.89,263.04],[484.68,262.59],[484.25,262.21],[483.7,262.04],[483.21,262.08],[482.83,262.26],[482.53,262.54],[482.24,263.22],[482.28,268.75],[482.49,269.2],[482.85,269.54],[483.3,269.72],[483.8,269.74],[484.26,269.57],[484.64,269.25],[484.85,268.89]],[[494.2,268.4],[494.16,263.04],[493.9,262.52],[493.52,262.21],[492.97,262.04],[492.48,262.08],[491.85,262.47],[491.62,262.82],[491.51,263.22],[491.55,268.75],[491.76,269.2],[492.12,269.54],[492.57,269.72],[493.07,269.74],[493.53,269.57],[493.91,269.25],[494.14,268.81]]],jf=[[[100.96,441.8],[99.66,441.57],[99.01,441.27],[98.43,440.86],[97.94,440.35],[97.55,439.76],[97.28,439.1],[97.12,438.41],[97.1,407.57],[97.32,406.55],[100.25,399.76],[100.54,398.74],[100.57,383.49],[102.07,383.47],[102.9,383.28],[103.83,382.78],[104.57,382.01],[104.97,381.26],[105.18,380.44],[105.2,376.92],[105.09,376.06],[104.77,375.24],[104.26,374.54],[103.77,374.11],[103.2,373.77],[102.38,373.51],[100.57,373.44],[100.57,324.64],[100.35,323.34],[99.42,321.19],[98.96,319.6],[98.7,317.96],[98.69,315.48],[99.14,313.03],[100.31,309.94],[100.5,308.36],[100.78,307.26],[101.08,306.56],[101.68,305.6],[102.74,304.52],[104.03,303.72],[105.1,303.35],[105.84,303.21],[113.17,303.2],[114.81,303.42],[116.42,303.85],[118.69,304.85],[120.75,306.24],[122.51,307.99],[123.83,309.77],[125.11,311.68],[126.29,313.66],[127.34,315.71],[128.26,317.83],[128.88,319.56],[129.52,321.77],[130.02,324.02],[130.48,327.21],[130.69,330.89],[130.69,369.75],[130.5,370.44],[130.08,371.01],[129.49,371.39],[128.11,371.69],[127.28,372.14],[126.62,372.82],[126.15,373.85],[126.06,374.6],[126.07,390.31],[126.37,391.4],[127.04,392.31],[127.99,392.92],[129.3,393.2],[129.73,393.39],[130.27,393.85],[130.6,394.47],[130.69,395.06],[130.69,411.56],[132.37,413.01],[133.46,414.26],[134.38,415.63],[135.13,417.11],[135.7,418.67],[136.07,420.28],[136.24,421.93],[136.21,423.59],[135.78,426.03],[135.25,427.6],[134.53,429.1],[133.63,430.49],[132.57,431.76],[130.69,433.42],[130.69,437.94],[130.6,438.78],[130.28,439.67],[129.9,440.28],[129.42,440.8],[128.65,441.34],[127.77,441.68],[126.83,441.8]]],td=[[[49.86,490.18],[49.37,490.85],[49.13,491.88],[49.13,583.8],[49.27,585.29],[50.05,587.53],[51.16,589.11],[52.76,590.45],[54.57,591.27],[57,591.64],[66.51,591.64],[69.19,591.36],[71.5,590.67],[73.68,589.53],[75.57,588.05],[77.6,585.61],[78.73,583.44],[79.43,581.13],[79.69,578.73],[79.36,575.57],[78.61,573.29],[77.59,571.3],[76.42,569.58],[75.02,568.02],[73.43,566.62],[71.52,565.34],[69.66,564.41],[66.87,563.39],[65.22,562.39],[64.22,561.45],[63.4,560.34],[62.43,557.88],[62.26,556.14],[62.4,547.13],[62.64,546.56],[63.07,546.13],[63.64,545.89],[64.74,545.72],[65.43,545.22],[65.76,544.62],[65.97,543.47],[66.64,542.38],[66.73,541.53],[66.27,540.01],[66.39,539.41],[66.93,538.28],[66.94,537.76],[66.64,536.34],[67.11,534.9],[67.12,533.03],[66.91,531.07],[66.24,529.35],[65.85,528.97],[65.37,528.72],[63.69,528.6],[63.1,528.41],[62.54,527.89],[62.28,527.17],[62.26,492.16],[62.1,491.25],[61.65,490.49],[60.63,489.67],[60.23,489.13],[60.08,488.51],[59.91,486.09],[59.66,485.43],[58.94,484.62],[57.98,484.29],[53.04,484.29],[51.9,484.7],[51.37,485.27],[51.09,486],[50.87,488.96],[50.56,489.52]]],ed=[[[329.41,329.81],[327.81,334.6],[327.19,339.51],[327.31,342.75],[327.84,345.99],[329.42,350.67],[375.95,350.6],[377.51,345.91],[378.14,341],[378.03,337.75],[377.5,334.51],[375.92,329.81]]],nd=[[[[462.81,277.79],[465.62,277.35],[467.46,276.64],[468.72,275.91],[469.81,275.08],[471.21,273.62],[472.72,271.14],[473.38,269.15],[473.66,266.94],[473.1,266.76],[472.83,266.26],[472.83,254.03],[469.52,254.03],[469.52,266.58],[469.3,268.35],[468.46,270.33],[467.06,271.96],[464.88,273.23],[462.79,273.63]]],[[[441.46,266.4],[441.73,267.05],[442.2,267.49],[442.84,267.74],[443.64,267.75],[444.07,268.04],[444.72,270.38],[445.46,272.03],[446.64,273.76],[448.11,275.23],[449.39,276.15],[451.23,277.05],[453.15,277.6],[454.94,277.79],[454.95,273.63],[452.73,273.18],[450.87,272.12],[449.42,270.54],[448.49,268.56],[448.22,266.6],[448.22,254.03],[444.9,254.03],[444.9,258.76],[444.63,259.26],[444.13,259.44],[444.09,266.36],[443.74,266.89],[443.11,267.12],[442.47,266.9],[442.11,266.37]]]],oh=[[516.85,511.86,4.24,1],[363.36,555.89,4.24,1],[538.94,406.77,2.32,0],[74.38,293.13,2.32,0],[479.47,564.14,4.24,1],[408.14,443.36,4.24,1],[241.39,508.15,4.24,1],[307.52,550.29,4.24,1],[452.11,565.28,4.24,1],[399.83,502.71,2.32,0],[376.25,526.37,4.24,1],[544.36,316.31,4.24,1],[370.19,364.39,4.24,1],[335.05,345.05,4.24,1],[366.11,333.31,2.32,0],[107.19,368.59,2.32,0],[525.28,499.02,2.32,0],[199.18,479.85,4.24,1],[80.72,425.24,4.24,1],[177.18,362.63,4.24,1],[205.29,342.49,4.24,1],[85.96,387.97,4.24,1],[50.46,349.15,4.24,1],[93.05,516.23,4.24,1],[141.81,396.66,4.24,1],[179.73,485.11,2.32,0],[351.49,405.91,2.32,0],[139.06,404.22,2.32,0],[124.29,371.36,2.32,0],[94.01,387.87,2.32,0],[210.69,361.85,2.32,0],[236.73,372.34,2.32,0],[121.92,290.18,2.32,0],[111.4,295.13,2.32,0],[52.44,536.6,2.32,0],[53.22,382.82,2.32,0],[385.88,267.89,2.32,0],[382.44,564.05,2.32,0],[393.5,442.07,4.24,1],[412.55,576.06,4.24,1],[406.81,497.13,4.24,1],[58.95,275.24,7.1,0],[99.57,282.99,3.95,0],[382.03,361.68,2.32,0],[374.17,403.36,2.32,0],[545.66,348.67,2.32,0],[548.77,300.83,2.32,0],[380.56,329,2.32,0],[118.92,400.24,2.32,0],[127.5,396.27,2.32,0],[126.81,354.74,4.24,1],[106.94,341.82,2.32,0],[80.63,360.94,4.24,1],[111.67,316.85,4.24,1],[133.62,509.5,4.24,1],[103.26,509.74,4.24,1],[79.49,513.01,2.32,0],[232.57,365.47,2.32,0],[199.74,370.33,2.32,0],[223.15,386.67,4.24,1],[187.88,376.07,2.32,0],[201.8,386.17,2.32,0],[96.34,397.09,2.32,0],[156,404.13,2.32,0],[181.73,386.46,2.32,0],[141.65,366.35,2.32,0],[111.71,394.5,2.32,0],[138.96,350.26,2.32,0],[194.76,340.59,2.32,0],[119.61,384.12,2.32,0],[385.08,258.32,1,0],[78.31,563.81,3.5,0],[80.72,425.24,4.24,1]],ah=[[216.62,395.83,2.32,0],[231.39,259.8,4.24,1],[402.59,475.66,4.24,1],[270.87,538.05,4.24,1],[368.27,479.03,4.24,1],[223.84,482.29,4.24,1],[298.47,374.3,4.24,1],[201.91,266.74,2.32,0],[347.52,385.09,4.24,1],[512.92,359.79,4.24,1],[476.69,369.31,4.24,1],[503.5,368.7,4.24,1],[458.46,394.63,4.24,1],[452.62,323.53,4.24,1],[373.43,412.49,4.24,1],[416.04,372.53,4.24,1],[410.49,532.32,4.24,1],[449.01,491.32,4.24,1],[514.39,298.28,2.32,0],[293.93,533.03,4.24,1],[463.24,437.39,4.24,1],[489.33,315.57,2.32,0],[495.03,411.53,2.32,0],[482.86,417.66,4.24,1],[472.97,459.06,2.32,0],[457.03,469.36,2.32,0],[501,465.79,2.32,0],[456.04,407.5,4.24,1],[518.34,409.4,2.32,0],[353.36,542.35,4.24,1],[471.82,571.6,2.32,0],[330.96,507.12,4.24,1],[197.59,445.76,4.24,1],[211.46,444.4,4.24,1],[223.38,444.29,4.24,1],[232.11,460.81,4.24,1],[296.38,417.53,4.24,1],[256.21,411.39,4.24,1],[259.9,361.28,4.24,1],[258.34,392.35,4.24,1],[258.37,404.14,4.24,1],[309.43,389.61,4.24,1],[309.83,401.77,4.24,1],[306.87,413.94,4.24,1],[413.62,454.01,4.24,1],[417.83,416.89,4.24,1],[365.51,410.86,4.24,1],[364.09,441.93,4.24,1],[392.4,379.13,2.32,0],[416.48,365.79,4.24,1],[416.81,533.05,4.24,1],[403.91,508.74,2.32,0],[372.49,278.59,4.24,1],[113.71,387.86,4.24,1],[56.24,412.71,4.24,1],[83.7,500.35,4.24,1],[281.74,333.98,4.24,1],[355.82,574.83,4.24,1],[162.78,565.96,4.24,1],[110.63,582.94,4.24,1],[402.43,567.53,4.24,1],[523.76,542.33,4.24,1],[545.38,506.8,4.24,1],[528.93,268.67,6.24,0],[547.66,329.76,4.24,1],[133.66,276.55,4.24,1],[258.74,319.11,2.32,0],[81.54,272.99,4.24,1],[420.98,340.27,4.24,1],[61.13,348,4.24,1],[545.79,385.46,4.24,1],[509.1,271.03,4.73,1],[459.18,294.72,4.73,1],[488.65,580.4,4.24,1],[520.02,470.37,4.24,1],[351.58,283.04,4.24,1],[109.25,366.95,4.24,1],[73.07,334.71,2.32,0],[70.53,299.86,2.32,0],[174.35,264.99,2.32,0],[186.16,267.93,2.32,0],[482.12,437.94,2.32,0],[485.84,474.14,2.32,0],[501.05,474.91,4.24,1],[454.22,479.39,2.32,0],[525.13,448.49,4.24,1],[444.96,427.7,2.32,0],[454.42,427.9,2.32,0],[515.35,511.88,4.24,1],[383.08,554.87,2.32,0],[317.38,481.9,2.32,0],[447.17,363.17,2.32,0],[510.9,315.04,2.32,0]],lh={FL0527:"SAWFD1G84",FL0507:"SAWFD1G84",FL0517:"SAFFB2G59",FL0405:"SAFFB2G35",FL0406:"SAFFB2G35",FL0401:"TPX255925",FL0302:"DPX252690",FL0601:"D5FC773M0",S0103:"QM13124C",U0506:"QDM2310|LGA28D",U0600:"QM77042",Q6200:"PMZ600UNE",Q5401:"PMZ600UNE",FL6001:"EXCX4CE",FL7600:"DP2520",U3100:"SM8250|MPSP1099",U5600:"KLUDG4UHDB|B2D1",U2400:"QCA6391|NSP265",U1301:"SDR865|PSP486",U1601:"SDX55M|PSP547",U1801:"PMX55|FOWPSP145",U1802:"PMK8002",U4200:"PM8250|FOWPSP161",U4700:"PM8150A|FOWPSP177",U5200:"PM8150B|FOWPSP126",U4800:"PM3003A",U7006:"PM8008",U5800:"WCD9380|FOWPSP60",U2200:"SN100TUK1|B201AW",U0700:"QM77048E",U0800:"VC7643|63HM",U0901:"QET5100",U0900:"QET5100",U1101:"QLN5030",U1901:"QM78200A",U2000:"QDM5577",U2001:"QDM5577",U2002:"QDM5577",U2500:"QM42391",U2501:"QM45391",U5303:"AW8697FCR",U5503:"BQ25968",U6001:"CS35L41B",U6005:"CS35L41B",U6106:"LSM6DSO",U6401:"SM3010B",U6002:"S15OB381",U6202:"AK09918C",U0102:"NCP163",U2102:"LDJ18829M",U2300:"MXDLN14TC",U2301:"MXDLN14TC",S6000:"FSA4480",S0101:"QM13346",S0300:"MXD8546C",S0301:"MXD8539S",S0515:"MXD8539S",S0402:"QM11122A",S0401:"MXD8625EH",S0501:"MXD8625EH",S0502:"MXD8625EH",S0503:"MXD8625EH",S1100:"MXD8625EH",S0403:"QM12114",S1900:"QM12114",S1901:"QM12114",S0810:"MXD8645M",S2100:"QM11033A",S2505:"MXD8723E",Q5501:"WNM3060A",FL0525:"DP2520",FL2104:"DP2520",FL0502:"SAFFB2G59",FL0523:"SAFFB1G90",FL0511:"SAFFB1G90",FL0512:"SAFFB2G59",FL0528:"SAFFB2G59",FL0701:"D6DA1G960",FL0702:"SAYRV2G53",FL0803:"QM23341",FL2511:"LFD181G58",FL2513:"QM22545",FL2510:"QM22545",FL2512:"LFD152G45",FL2514:"LFD152G45",FL2506:"LFB185G55",FL2509:"LFB185G55",FL2300:"SAFFB1G18",FL2333:"SAFFB1G18",FL2301:"SAFFB1G56",FL2334:"SAFFB1G56",FL2105:"168L2200",FL0304:"168L2200",FL0306:"168L2200",Y1800:"38.4M"},ch=[[55.4,280.5],[245.8,289.9],[70.2,383.7],[183.8,410.6],[543.9,295.3],[546.1,419],[266.1,583.8]],id=[["351K11AM0A",109.8,472.3,7,0],["7MV-2",159.2,435.6,7,-90],["A7",173.7,419.7,8,-90],["94V-0",198.4,399.1,7,-90],["11-01",535,416,7,-90],["UMT",59,373.8,7,-90],["GL 8+256",551.8,541,6,90]],sd=[[66.3,472.6,3.6],[532.9,576.1,4.8]],rd="C2547 C2548 C2533 C2534 C6249 C7390 C2532 C6110 C6112 C6111 A0181 C6065 C6066 C2523 C2524 C2582 C2564 C2536 C2565 C2574 C2596 C2519 R2612 R2416 R2415 C3101 C5610 R2613 R2417 L1100 C1104 C1106 C1103 C1109 L1112 C1175 C0543 L1176 L1101 C1102 C1105 C1107 C1157 C0554 L0508 C0542 C0594 L0564 L0543 C1142 C1135 C0418 C1162 C1119 C1121 C0551 L0534 L0589 C0502 R0123 C1110 C1153 C1159 C1145 C1130 C1155 L0567 C1235 C1229 L1301 C1151 L0503 L0598 C1156 L0523 C1219 C1216 C0636 L0613 C0616 C0617 L0610 C0627 L0633 C0626 A0142 C0137 C0827 C0819 C0826 L0803 L0804 C2121 C0829 L0415 L0532 L0533 C2399 C2397 C0632 C0618 L0611 L0601 L0636 C0103 A0160 C0126 C0127 A0162 C0805 C0806 C0807 C0828 L0813 L0815 C0831 C0818 C2123 L0801 L2123 L2136 C2124 C0411 L0550 L0452 L2306 L0604 C0156 C0142 C0811 C0835 L0816 L1005 L1000 C1004 C1005 C1020 C1000 C1009 C1001 L1001 C0836 C1002 C1003 C1011 C1212 C1209 C1203 C0610 C0651 L0608 C0650 L0603 L0606 C0628 C0801 L0800 C1008 C1007 A0197 C1205 C1305 C0609 C0716 A0134 C0800 C0802 C0803 C0195 C0196 C0815 A0159 A0110 A0104 C0197 C0198 L1102 C2510 A0116 C2571 C2527 C6762 C2538 A0100 C0146 L0157 C2304 C2303 C2586 C6208 C6207 C0144 C0145 C6773 C6742 C6005 R6086 C0194 L0117 C6605 C6074 C6075 C6072 C4209 C3872 C6073 R2209 R4502 R2211 L0319 C0328 L1902 L2023 L2020 L0320 L0700 C0711 C0712 L0702 L0123 L1930 L0122 R1939 R1913 L2006 L1915 L2015 L2027 L2026 L0309 L0310 L2122 L2102 L2134 L2139 C0460 C0459 L0705 C0723 L0113 C2137 L2137 L1931 C2116 C2114 C2113 L2109 C2117 C2130 R2101 L2131 L2130 L2002 L2008 L2004 L2013 L0595 R1906 R1905 L2121 C1907 C1901 C2145 C0708 C0704 R0104 R0100 C2111 C2109 R2103 C2108 L2003 L0311 C0305 C1927 C1917 C0404 C0403 L0155 C0332 C0709 C0736 C0312 L0703 C0187 C0104 L0124 C0123 C0186 C2115 C2107 R2100 L2108 C0715 L2107 C0331 C0333 C0125 C0109 A7606 A7611 A7615 A7616 C7610 C7611 C7612 C7613 L7610 L7611 L7613 R7610 L7601",dc=[["A7601",481.52,338.74,4.63,2.32,0],["C7601",473.49,401.53,2.32,4.63,0],["C7602",478.69,399.73,4.63,2.32,0],["C7603",487.04,340.54,2.32,4.63,0],["L7600",488.7,335.1,4.63,2.32,0],["L7601",488.8,346.08,4.63,2.32,0],["L7603",478.72,396.06,4.63,2.32,0],["R7600",473.49,394.29,2.32,4.63,0],["J7602",472.08,343.32,9.27,16.99,0],["J7603",483.12,383.49,9.27,16.99,0],["J7601",472.59,420.59,23.05,23.17,0]],pc=[["CR0100",144,473.21,2.51,4.83,0,1],["CR0801",72.91,363.35,5.25,8.34,0,-1],["CR1901",513.44,314.96,8.11,5.02,0,1],["CR2102",444.62,363.25,8.11,5.02,0,1],["CR6013",490.83,297.46,5.25,8.34,0,1],["CR6014",483.9,297.49,5.25,8.34,0,1],["CR6202",180.91,513.05,2.51,4.83,0,1],["CR6203",180.95,532.69,2.51,4.83,0,1],["CR6403",197.62,558.04,2.51,4.83,0,1],["CR6404",143.74,577.73,4.83,2.51,0,1],["CR6405",146.64,586.62,2.51,4.83,0,1],["CR6406",172.52,585.84,2.51,4.83,0,1],["FL0508",141.73,363.28,7.72,9.27,0,-1],["FL0509",184.81,386.53,8.88,7.34,0,-1],["FL0510",154.58,407.79,10.03,10.07,0,-1],["FL0600",75.46,511.36,13.13,6.95,0,-1],["FL0602",130.38,504.99,11.59,14.68,0,-1],["FL0800",118.57,322.19,20.08,16.22,0,-1],["FL0801",83.56,365.73,11.2,14.29,0,-1],["J0148",155.66,471.15,15.45,7.72,0,1],["J0149",48.36,471.92,16.99,9.27,0,1],["K7301",64.42,537.96,30.57,107.36,0,1],["K7302",352.66,340.24,50.95,20.86,0,1],["S0105",106.75,297.95,12.97,9.89,0,-1],["S0108",118.87,291.72,9.27,6.18,0,-1],["SH6201",72.55,291.15,18.2,10.5,0,-1],["SH6202",540.67,408.51,6.1,6.1,0,-1],["SH7300",323.55,366.95,136.3,94.1,0,-1],["SH7301",187.85,267.55,65.9,28.5,0,1],["SH7302",309.05,492.25,315.1,186.5,0,-1],["SH7303",470.7,510.15,77.6,115.9,0,1],["SH7304",536.7,329.9,42,72.2,0,-1],["SH7305",523.4,501,45.6,42.2,0,-1],["SH7306",146.05,399.25,215.5,181.7,0,-1],["SH7307",481.1,377,88.4,140.4,0,1],["SH7308",301.7,451.65,272.6,198.9,0,1],["SH7309",106.55,538.55,86.7,93.9,0,-1],["U0101",516.74,292.98,7.34,13.28,0,1],["U1000",78.88,395.23,19.69,19.7,0,-1],["U1100",212.55,349.57,19.7,19.7,0,-1],["U2101",503.96,342.99,23.94,39.39,0,1],["U6203",540.67,408.51,6.1,6.1,0,-1]],hh=[["A7611",269.97,276.61,2.32,4.63,0,-1],["A7615",358.08,277.57,2.32,4.63,0,1],["A7616",358.06,270.85,2.32,4.63,0,1],["C7610",333.97,278.41,2.32,4.63,0,1],["C7611",207.18,268.58,4.63,2.32,0,-1],["C7612",208.99,273.78,2.32,4.63,0,-1],["C7613",268.17,282.13,4.63,2.32,0,-1],["L7610",273.61,283.79,2.32,4.63,0,-1],["L7611",262.63,283.89,2.32,4.63,0,-1],["L7613",212.65,273.82,2.32,4.63,0,-1],["R7610",214.43,268.58,4.63,2.32,0,-1],["FL7610",346.1,277.05,16.61,20.47,0,1],["J7610",376.23,278.6,15.45,15.45,0,1],["J7611",188.12,267.69,23.17,23.05,0,-1],["J7612",265.39,267.17,16.99,9.27,0,-1],["J7613",225.23,278.21,16.99,9.27,0,-1],["J7614",326.02,279.37,9.27,16.99,0,1]],od=[[426.43,291.34],[426.41,291.72],[426.38,291.95],[426.34,292.18],[426.28,292.41],[426.21,292.64],[426.12,292.86],[426.02,293.07],[425.91,293.28],[425.78,293.48],[425.64,293.68],[425.49,293.86],[425.34,294.04],[425.17,294.2],[424.99,294.35],[424.8,294.5],[424.6,294.63],[424.39,294.75],[424.18,294.85],[423.96,294.94],[423.74,295.02],[423.51,295.09],[423.28,295.14],[423.05,295.17],[422.81,295.2],[422.57,295.2],[392.47,295.2],[392.2,295.2],[391.94,295.17],[391.68,295.12],[391.43,295.06],[391.18,294.98],[390.94,294.89],[384.39,292.05],[384.13,291.95],[383.88,291.87],[383.63,291.81],[383.37,291.77],[383.11,291.74],[382.85,291.73],[368.12,291.73],[368.12,290.57],[368.1,290.23],[368.07,290.02],[368.03,289.81],[367.98,289.6],[367.91,289.4],[367.83,289.2],[367.74,289.01],[367.64,288.82],[367.53,288.64],[367.41,288.47],[367.27,288.3],[367.13,288.14],[366.97,288],[366.81,287.86],[366.64,287.73],[366.46,287.61],[366.28,287.51],[366.09,287.41],[365.89,287.33],[365.69,287.26],[365.48,287.2],[365.28,287.15],[365.07,287.12],[364.85,287.1],[364.64,287.09],[361.55,287.09],[361.21,287.11],[361,287.14],[360.79,287.18],[360.58,287.23],[360.38,287.3],[360.18,287.38],[359.99,287.47],[359.8,287.57],[359.62,287.68],[359.45,287.8],[359.28,287.94],[359.12,288.08],[358.98,288.24],[358.84,288.4],[358.71,288.57],[358.59,288.75],[358.49,288.93],[358.39,289.12],[358.31,289.32],[358.24,289.52],[358.18,289.73],[358.13,289.93],[358.1,290.14],[358.08,290.36],[358.08,290.57],[358.08,291.73],[309.27,291.73],[308.99,291.74],[308.73,291.77],[308.47,291.81],[308.22,291.88],[307.97,291.95],[307.73,292.05],[307.5,292.16],[306.59,292.58],[305.82,292.88],[305.03,293.14],[304.23,293.34],[303.41,293.49],[302.59,293.6],[301.76,293.65],[300.93,293.65],[300.11,293.61],[299.28,293.51],[298.47,293.36],[297.66,293.16],[296.87,292.91],[296.1,292.61],[295.33,292.27],[295.08,292.16],[294.83,292.06],[294.57,291.99],[294.3,291.93],[294.03,291.89],[293.76,291.87],[293.36,291.85],[292.99,291.8],[292.62,291.73],[292.25,291.63],[291.89,291.52],[291.54,291.38],[291.19,291.22],[290.86,291.04],[290.54,290.84],[290.23,290.61],[289.93,290.38],[289.65,290.12],[289.39,289.85],[289.15,289.56],[288.92,289.26],[288.71,288.94],[288.52,288.61],[288.35,288.27],[288.21,287.92],[288.08,287.57],[287.98,287.2],[287.9,286.83],[287.84,286.45],[287.8,286.08],[287.79,285.7],[287.79,280.14],[287.83,279.13],[287.92,278.3],[288.05,277.49],[288.24,276.68],[288.48,275.89],[288.76,275.11],[289.1,274.35],[289.48,273.61],[289.9,272.89],[290.36,272.21],[290.87,271.55],[291.42,270.93],[292,270.34],[292.62,269.79],[293.27,269.27],[293.65,269],[294.02,268.73],[294.4,268.47],[294.78,268.2],[295.16,267.94],[295.54,267.69],[295.93,267.44],[296.31,267.19],[296.7,266.95],[297.1,266.71],[297.49,266.47],[297.89,266.24],[298.29,266.01],[298.7,265.79],[299.1,265.58],[299.51,265.36],[299.93,265.16],[300.34,264.96],[300.76,264.76],[301.18,264.57],[301.6,264.39],[302.03,264.21],[302.46,264.04],[302.89,263.88],[303.32,263.72],[303.75,263.56],[304.19,263.42],[304.63,263.28],[305.07,263.14],[305.51,263.01],[305.95,262.89],[306.4,262.77],[306.85,262.66],[307.3,262.56],[307.75,262.46],[308.2,262.37],[308.65,262.28],[309.1,262.2],[309.56,262.12],[310.01,262.05],[310.47,261.98],[310.93,261.92],[311.38,261.86],[311.84,261.82],[312.3,261.77],[312.76,261.73],[313.22,261.7],[313.68,261.67],[314.14,261.65],[314.6,261.63],[315.06,261.62],[315.52,261.61],[315.98,261.61],[354.23,261.61],[354.38,261.61],[354.5,261.63],[354.62,261.65],[354.73,261.67],[354.85,261.71],[354.96,261.75],[355.07,261.8],[355.17,261.85],[355.27,261.91],[355.37,261.98],[355.46,262.05],[355.55,262.13],[355.64,262.22],[355.71,262.31],[355.79,262.4],[355.85,262.5],[355.91,262.6],[355.97,262.7],[356.02,262.81],[356.06,262.92],[356.09,263.04],[356.12,263.15],[356.14,263.27],[356.15,263.39],[356.18,263.65],[356.22,263.83],[356.27,264.02],[356.33,264.2],[356.4,264.37],[356.48,264.54],[356.57,264.71],[356.67,264.87],[356.78,265.03],[356.9,265.17],[357.03,265.31],[357.16,265.44],[357.31,265.57],[357.46,265.68],[357.62,265.78],[357.78,265.88],[357.95,265.96],[358.13,266.04],[358.3,266.1],[358.49,266.15],[358.67,266.19],[358.86,266.22],[359.05,266.24],[359.23,266.24],[374.68,266.24],[374.94,266.23],[375.12,266.21],[375.31,266.18],[375.5,266.13],[375.68,266.08],[375.85,266.01],[376.03,265.93],[376.2,265.84],[376.36,265.75],[376.51,265.64],[376.66,265.52],[376.8,265.4],[376.94,265.26],[377.06,265.12],[377.18,264.97],[377.29,264.81],[377.38,264.65],[377.47,264.48],[377.55,264.31],[377.61,264.13],[377.67,263.95],[377.71,263.76],[377.74,263.58],[377.76,263.39],[377.78,263.23],[377.8,263.11],[377.83,263],[377.87,262.89],[377.91,262.78],[377.96,262.67],[378.02,262.57],[378.08,262.47],[378.15,262.37],[378.22,262.28],[378.3,262.19],[378.39,262.11],[378.48,262.03],[378.57,261.96],[378.67,261.89],[378.78,261.84],[378.88,261.78],[378.99,261.74],[379.1,261.7],[379.22,261.67],[379.33,261.64],[379.45,261.62],[379.57,261.61],[379.69,261.61],[396.19,261.61],[397.06,260.53],[397.64,259.93],[398.24,259.37],[398.89,258.84],[399.56,258.36],[400.26,257.92],[400.99,257.52],[401.74,257.16],[402.51,256.86],[403.3,256.6],[404.1,256.39],[404.91,256.23],[405.73,256.12],[406.56,256.06],[407.39,256.05],[408.22,256.09],[409.04,256.18],[409.86,256.33],[410.67,256.52],[411.46,256.76],[412.23,257.05],[412.99,257.39],[413.73,257.77],[414.44,258.2],[415.12,258.67],[415.77,259.18],[416.39,259.73],[416.98,260.32],[417.53,260.94],[418.05,261.61],[422.57,261.61],[422.94,261.63],[423.18,261.66],[423.41,261.7],[423.64,261.76],[423.86,261.83],[424.08,261.92],[424.3,262.02],[424.51,262.13],[424.71,262.26],[424.9,262.39],[425.09,262.54],[425.26,262.7],[425.42,262.87],[425.58,263.05],[425.72,263.24],[425.85,263.44],[425.97,263.64],[426.08,263.86],[426.17,264.07],[426.25,264.3],[426.31,264.53],[426.36,264.76],[426.4,264.99],[426.42,265.23],[426.43,265.47]];var Hs={views:{main:[[.56,-.5,43,.04,-.42,-.13],[-.45,0,38,.03,.5,-.03],[.38,-4.9,21,.12,3.661592653589793,-.1],[-.42,.7,42,.02,6.623185307179586,0],[.37,0,61,.12,9.92477796076938,.05]],tools:[[.42,0,66,.14,3.641592653589793,.06]]},layers:{front:[3.6,.5,6],frame:[1.9,.3,3.4],inside:[0,0,-.2],cover:[-5.5,-.3,-2.6],back:[-10.6,-.7,-4.6]},parts:{},labels:{}};var uh=new Map,ad={move:[0,0,0],turn:[0,0,0],size:1};function Ym(i){let{object:t,at:e,turn:n,size:s}=uh.get(i),r={...ad,...Hs.parts[i]};t.position.set(...e.map((o,a)=>o+r.move[a])),t.rotation.set(...n.map((o,a)=>o+r.turn[a]*Math.PI/180)),t.scale.set(...s.map(o=>o*r.size))}function yi(i,t){return uh.set(i,{object:t,at:t.position.toArray(),turn:t.rotation.toArray().slice(0,3),size:t.scale.toArray()}),t.userData.tune=i,Ym(i),t}function ld(i){let{at:t}=uh.get(i.userData.tune),e=Hs.parts[i.userData.tune]?.move??ad.move;return{x:t[0]+e[0],y:t[1]+e[1],z:t[2]+e[2]}}var on=(i,t)=>[(i-481)/108.9,8.185-(t-186)/108.9],Sn=(i,t)=>[(i-491)/109.7,-8.185+(778-t)/109.7],mc=Sn(829,622),Gn=(i,t)=>[(i-506.2)/110,8.092-(t-92)/110],Un=(i,t)=>[(i-452)/92.3,-8.185+(560-t)/92.3];function fh(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n);let s=(o,a)=>{i.fillStyle=a,i.beginPath(),i.arc(0,0,o,0,Math.PI*2),i.fill()},r=i.createRadialGradient(-.12,-.1,.02,0,0,1);for(let[o,a]of[[0,"#020609"],[.36,"#071922"],[.62,"#10343e"],[.84,"#091016"],[1,"#010305"]])r.addColorStop(o,a);s(1,r);for(let[o,a,l,c]of[[-.41,-.39,.58,"#29a0b2"],[.42,.46,.54,"#1e7889"],[.25,-.38,.37,"#112c52"]]){let h=i.createRadialGradient(o,a,0,o,a,l);h.addColorStop(0,c),h.addColorStop(1,c+"00"),s(1,h)}s(.34,"#03090d");for(let[o,a,l,c]of[[.68,3.38,1.2,"#71ccdb"],[.48,.15,1.3,"#388393"],[.78,.6,.7,"#66b7c5"],[.35,2.9,1,"#155c68"]])i.beginPath(),i.arc(0,0,o,a,a+l),i.strokeStyle=c,i.lineWidth=.048,i.stroke();i.restore()}var Gi={main:Gn(272,262),wide:Gn(237,391),macro:Gn(273,518),mic:Gn(308,391),flash:Gn(416,242)},dh=!1,p8=()=>{dh=!0},ud=(i,t)=>{for(let e=i;e&&e!==t;e=e.parent)if(e.userData.part)return e.userData.part};function Mi(i,t,e){if(dh){let n=new Set;i.traverse(s=>{s.isMesh&&n.add(ud(s,i))});for(let s of n)cd(i,t,e,s)}else cd(i,t,e)}function cd(i,t,e,n){let s=new Map(t.map(o=>[o,[]])),r=o=>{for(let a of o.children)a!==e&&(a.isGroup&&r(a),a.isMesh&&!a.isInstancedMesh&&(!dh||ud(a,i)===n)&&s.get(a.material)?.push(a))};r(i);for(let[o,a]of s){if(a.length<2)continue;let l=a.map(u=>{let p=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();for(let d=u;d!==i;d=d.parent)d.updateMatrix(),p.applyMatrix4(d.matrix);return p}),c=rh(l);if(!c)continue;for(let u of a)u.removeFromParent();let h=new gn(c,o);n&&(h.userData.part=n),i.add(h)}}var hd=(i,t,e=new mi)=>(i.map(n=>t(...n)).forEach(([n,s],r)=>r?e.lineTo(n,s):e.moveTo(n,s)),e.closePath(),e),we=(i,t,e,n)=>[[i,t],[e,t],[e,n],[i,n]],Nt=(i,t,e,n=.02,s=[])=>{let r=hd(i,t);for(let a of s)r.holes.push(hd(a,t,new Ni));return new ms(r,{depth:Math.max(e-n*2,.002),bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelOffset:-n,bevelSegments:2}).translate(0,0,n)},hn=(i,t,[e,n,s,r],o)=>{let[a,l]=t(e,n),[c,h]=t(s,r),u=i.attributes.position,p=i.attributes.uv,d=o&&t(...o),m=i.attributes.normal;for(let y=0;y<u.count;y++){let g=d&&m.getZ(y)<-.5;p.setXY(y,((g?d[0]:u.getX(y))-a)/(c-a),((g?d[1]:u.getY(y))-h)/(l-h))}return i};function fd(i,t,e,{canvasTexture:n,physical:s,standard:r,add:o,slab:a,grain:l,brushed:c,art:h}){let u=f=>{for(let S of[i,t,e])for(let U of S.children)U.userData.part??=f},p=41,d=()=>((p=p*16807%2147483647)-1)/2147483646,m=(f,S,U)=>n((f[2]-f[0])*S,(f[3]-f[1])*S,X=>{X.scale(S,S),X.translate(-f[0],-f[1]),U(X)}),y=f=>r({roughness:.6,metalness:.12,bumpMap:l,bumpScale:.5,...f}),g=r({color:11842216,roughness:.5,metalness:1,envMapIntensity:1,roughnessMap:c,studio:.55}),x=r({color:9606298,roughness:.42,metalness:1,envMapIntensity:1,roughnessMap:c,studio:.6}),M=r({color:14263361,roughness:.3,metalness:1,envMapIntensity:1.2}),R=r({color:12614226,roughness:.42,metalness:1,studio:.6}),v=y({color:1382171}),E=(f,S,U,X,H=17,rt="#cfd3d8")=>{f.fillStyle=rt;let mt=X/H;for(let ot=0;ot<H;ot++)for(let xt=0;xt<H;xt++){let Ot=(Et,kt)=>Et>=0&&Et<5&&kt>=0&&kt<5&&(Et%4===0||kt%4===0||Et===2&&kt===2);(Ot(ot,xt)||Ot(H-1-ot,xt)||Ot(ot,H-1-xt)||d()>.52&&!(ot<6&&xt<6||ot>H-7&&xt<6||ot<6&&xt>H-7))&&f.fillRect(S+ot*mt,U+xt*mt,mt*.96,mt*.96)}},b=(f,S,U,X,H,rt,mt=500,ot=0)=>{f.save(),f.translate(U,X),f.rotate(ot),f.fillStyle=rt,f.font=`${mt} ${H}px "Segoe UI", Roboto, system-ui, sans-serif`,f.fillText(S,0,0),f.restore()},_=r({roughness:.39,metalness:.95,studio:.65}),w=5418371,F=13289141,I=14197582,B=(f,S)=>{let U=[new wt(0,0),new wt(f*.62,0),new wt(f*.8,.02)],X=Math.round(S/.026);for(let H=1;H<X;H++)U.push(new wt(H%2?f:f*.8,.02+(S-.02)*H/X));return U.push(new wt(f*.8,S)),new gs(U,14)},K=(f,S,U,X,H=.115,rt=.3)=>{let mt=new cn,ot=new di(new $e(H,H,.07,20),_,S.length),xt=new di(new Fe(H*1.15,.024,.01),v,S.length*2),Ot=new di(B(H*.45,rt),_,S.length);S.forEach(([Et,kt,Gt=I],Wt)=>{let[xe,Mt]=U(Et,kt);mt.position.set(xe,Mt,X),mt.rotation.set(Math.PI/2,0,0),mt.updateMatrix(),ot.setMatrixAt(Wt,mt.matrix),ot.setColorAt(Wt,new ye(Gt)),mt.position.z=X-rt,mt.updateMatrix(),Ot.setMatrixAt(Wt,mt.matrix),Ot.setColorAt(Wt,new ye(Gt));for(let ve of[0,1])mt.position.z=X+.035,mt.rotation.set(0,0,Wt*.7+ve*Math.PI/2),mt.updateMatrix(),xt.setMatrixAt(Wt*2+ve,mt.matrix)}),f.add(ot,xt,Ot)},D=1.43/108.9,W=(f,S)=>[(f-297.6375)*D,on(481,233)[1]-(S-251.8)*D],Z=(f,S)=>W(595.275-f,S+1.931),J=new Map([...Nr,...Wo].filter(([f])=>f.startsWith("J")).map(f=>[f[0],f])),V=f=>{let S=J.get(f);return(Nr.includes(S)?W:Z)(S[1],S[2])},A=(f,S,U)=>Array.from({length:20},(X,H)=>[f+U*Math.cos(H*Math.PI/10),S+U*Math.sin(H*Math.PI/10)]),z=(f,S,U,X=.1,H=.02)=>o(i,Nt(f,on,S,H),U,0,0,X),[Y,...tt]=[...Qf,...ch.map(([f,S])=>A(f,S,4))];o(i,Nt(Y,W,.1,.004,tt),r({color:1644827,roughness:.55,metalness:.28}));let $={J6400:25,J6501:20,J6708:15,J6600:12,J6701:12,J6801:12,J6200:5,J6102:5,J5400:4},ct=f=>f==="J6102"?.05:2.704*D;function j(f,S,U,X){let H=$[f],rt=U>S,mt=f==="J5400",ot=f==="J6102";for(let xt=0;xt<H;xt++)for(let Ot of[-1,1]){let Et=mt?[-.106,-.028,.028,.106][xt]:(xt-(H-1)/2)*ct(f),kt=Ot*(mt?.075:ot?.062:3.91*D),Gt=mt?xt===0||xt===H-1?.078:.03:ot?.021:.93*D,Wt=mt?.046:ot?.042:3.04*D;X(rt?kt:Et,rt?Et:kt,rt?Wt:Gt,rt?Gt:Wt,Ot,rt)}}let L=r({color:16777215,roughness:.62}),nt=r({color:12170664,roughness:.46,metalness:.42}),gt=new Set(rd.split(" ")),pt=[Nr,Wo,fc,dc],Dt=pt.map(f=>f.filter(S=>!gt.has(S[0])&&!S[0].startsWith("TP"))),ue=(f,S,U)=>Dt.some((X,H)=>pt[H].some(rt=>rt[0]===f)&&X.some(([,rt,mt,ot,xt,Ot])=>{let Et=Math.cos(Ot*Math.PI/180),kt=Math.sin(Ot*Math.PI/180),Gt=S-rt,Wt=U-mt;return Math.abs(Gt*Et+Wt*kt)<ot/2+.35&&Math.abs(Wt*Et-Gt*kt)<xt/2+.35})),re=f=>(lh[f]??"").startsWith("DP2520");function fe(f,S,U,X,H,rt=[],mt=[]){let ot=[],xt=[],Ot=[],Et=[],kt=(Gt,Wt,xe,Mt,ve,le,Vt,ge=0)=>ot.push([Gt,Wt,H+X*(ve+le/2),xe,Mt,le,Vt,ge]);for(let[Gt,...Wt]of rt){let xe=o(f,Nt(Gt,U,.088,0,Wt),nt);xe.position.z=X>0?H:H-.088}for(let[Gt,Wt,xe,Mt,ve,le]of S){let[Vt,ge]=U(Wt,xe),oe=Mt*D,_e=ve*D,We=-X*le*Math.PI/180,Ee=Gt[0];if(Gt.startsWith("TP"))xt.push([Vt,ge,H+X*.004,oe,_e,.009,15187569,0]);else if($[Gt]){let he=_e>oe,Ae=Math.max(oe,_e),se=Math.min(oe,_e),$t=(en,On,oi,qn,Ci,as,Ti)=>kt(Vt+(he?On:en),ge+(he?en:On),he?qn:oi,he?oi:qn,Ci,as,Ti),Oe=Gt==="J5400"?.317:ct(Gt)*$[Gt],un=(Ae-Oe)*.5,Fn=Oe*.5+un*.5;$t(0,0,Ae,se,0,.019,4802121);for(let en of[-1,1])$t(0,en*se*.468,Ae*.96,se*.06,.019,.02,2631210);$t(0,0,Ae*.95,se*.87,.019,.018,1184021),$t(0,0,Oe+.026,se*.235,.037,.034,3749434),$t(0,0,Oe+.02,se*.17,.071,.004,5393996);for(let en of[-1,1]){$t(0,en*se*.385,Ae*.87,se*.098,.037,.04,2368297),$t(en*Fn,0,un*.82,se*.77,.037,.025,2236454),$t(en*(Fn+.009),0,un*.37,se*.42,.062,.005,1249813),$t(en*(Ae*.5-.025),0,.034,se*.31,.079,.004,11773582),$t(en*(Ae*.5-.019),0,.031,se*.69,.031,.048,9866103);for(let On of[-1,1])$t(en*Fn,On*se*.361,un*.88,se*.14,.062,.017,12168079),$t(en*(Oe*.5+.016),On*se*.29,.019,se*.21,.042,.031,9866366)}j(Gt,oe,_e,(en,On,oi,qn,Ci,as)=>{let Ti=as?On:en,ls=as?qn:oi;$t(Ti,Ci*se*.36,ls,se*.15,.019,.033,11040830),$t(Ti,Ci*se*.413,ls,se*.055,.019,.01,11573884),kt(Vt+en,ge+On,oi,qn,.037,.027,14130246)})}else if(Gt==="J7601"){let he=o(f,Nt(A(Wt,xe,Math.min(Mt,ve)/2),U,.018,.002,[A(Wt,xe,6.6)]),nt);he.position.z=X>0?H:H-.018;for(let Ae=0;Ae<3;Ae++){let se=Ae*2*Math.PI/3+.32;xt.push([Vt+.116*Math.cos(se),ge+.116*Math.sin(se),H+X*.019,.028,.028,.004,13478498,0])}}else if(Gt==="J0109"){let he=o(f,Nt(A(Wt,xe,10.2),U,.05,.004,[A(Wt,xe,6.4)]),nt);he.position.z=H+(X>0?0:-.05)}else if(Gt==="J6101"||Gt==="J6201"){kt(Vt,ge,oe,_e,0,.05,1513243);for(let he of[-1,1])for(let Ae of[-1,1]){let se=Vt+he*oe*.23,$t=ge+Ae*_e*.4;kt(se,$t,oe*.25,_e*.18,.05,.012,7497042),kt(se,$t,oe*.17,_e*.12,.062,.018,15056230)}}else if(Ee==="J"){let he=Math.cos(We),Ae=Math.sin(We),se=($t,Oe)=>[Vt+$t*he-Oe*Ae,ge+$t*Ae+Oe*he];if(/^J(030[01]|7600)$/.test(Gt)){kt(Vt,ge,oe*.84,_e*.84,0,.028,3420472);for(let $t of[-1,1])for(let Oe of[-1,1])kt(Vt+$t*oe*.39,ge+Oe*_e*.36,oe*.2,_e*.23,0,.033,12367789);for(let[$t,Oe,un,Fn]of[[.84,.048,.042,14201190],[.66,.063,.017,14735816],[.47,.069,.01,2696226],[.17,.078,.019,15252580]])xt.push([Vt,ge,H+X*Oe,oe*$t,_e*$t,un,Fn,0])}else if(Math.abs(oe-_e)<.04){let $t=Math.min(oe,_e,.2);kt(Vt,ge,$t*.99,$t*.99,0,.014,8615784,We),kt(Vt,ge,$t*.91,$t*.94,.014,.025,2631465,We);for(let Oe of[-1,1]){kt(...se(Oe*$t*.443,0),$t*.107,$t*.34,.014,.03,12165492,We);for(let un of[-1,1])kt(...se(Oe*$t*.39,un*$t*.39),$t*.19,$t*.18,.014,.023,12760736,We)}Et.push([Vt,ge,H+X*.036,$t,$t,.054,13539389,We]),xt.push([Vt,ge,H+X*.046,$t*.575,$t*.575,.016,1512730,0]),kt(Vt,ge,$t*.402,$t*.118,.054,.008,9528875,We),xt.push([Vt,ge,H+X*.065,$t*.17,$t*.17,.012,15909992,0])}else{let $t=_e>oe;kt(Vt,ge,oe*.94,_e*.94,0,.018,10326652,We),kt(Vt,ge,oe*.83,_e*.82,.018,.005,4800308,We),kt(...se($t?0:-oe*.1,$t?_e*.1:0),$t?oe*.7:oe*.66,$t?_e*.66:_e*.7,.018,.03,14464104,We),kt(...se($t?0:oe*.2,$t?-_e*.2:0),$t?oe*.42:oe*.4,$t?_e*.4:_e*.42,.048,.02,15781253,We)}}else if("USQY".includes(Ee)||Gt.startsWith("FL")){let he=Math.min(.115,.027+Math.min(oe,_e)*.21);kt(Vt,ge,oe,_e,0,.016,7694427,We),kt(Vt,ge,oe*.97,_e*.97,.016,he,Ee==="Y"?10066313:re(Gt)?11841188:2566449,We),Ot.push([Gt,Vt,ge,oe*.95,_e*.95,H+X*(he+.0175),We,Ee==="Y"||re(Gt)])}else if(gt.has(Gt)){let he=_e>oe,Ae=le*Math.PI/180;for(let se of[-1,1]){let $t=he?0:oe*.3*se,Oe=he?_e*.3*se:0,un=he?0:Mt*.3*se*X,Fn=he?-ve*.3*se:0;ue(Gt,Wt+un*Math.cos(Ae)-Fn*Math.sin(Ae),xe+un*Math.sin(Ae)+Fn*Math.cos(Ae))||kt(Vt+$t*Math.cos(We)-Oe*Math.sin(We),ge+$t*Math.sin(We)+Oe*Math.cos(We),he?oe*.86:oe*.34,he?_e*.34:_e*.86,0,.006,12168588,We)}}else{let he=_e>oe,Ae=Math.min(.072,.012+Math.min(oe,_e)*.58),se=Ee==="C"?10585191:Ee==="L"?5394514:2170918;kt(Vt,ge,oe*.94,_e*.94,0,Ae,se,We);for(let $t of[-1,1]){let Oe=he?0:oe*.37*$t,un=he?_e*.37*$t:0;kt(Vt+Oe*Math.cos(We)-un*Math.sin(We),ge+Oe*Math.sin(We)+un*Math.cos(We),he?oe*.98:oe*.21,he?_e*.21:_e*.98,0,Ae+.003,12039336,We)}}}if(Et.length){let Gt=[[.41,0],[.418,.16],[.403,.29],[.399,.82],[.381,.96],[.357,1],[.311,1],[.288,.88],[.286,.21],[.304,0],[.41,0]];O(f,new gs(Gt.map(([Wt,xe])=>new wt(Wt,xe)),36).rotateX(Math.PI/2),Et)}O(f,new Fe(1,1,1),ot),O(f,new $e(.5,.5,1,28).rotateX(Math.PI/2),xt),Ot.length&&Ce(f,Ot,mt.map(([Gt,Wt,xe,Mt])=>[...U(Gt,Wt),xe*D,Mt]),X)}function Ce(f,S,U,X){let H=S.length===1?512:2048,rt=6,mt=S.reduce((Mt,ve)=>Mt+ve[3]*ve[4],0),ot=Math.sqrt(H*H*.66/mt),xt;for(S.sort((Mt,ve)=>ve[4]-Mt[4]);;ot*=.96){let Mt=rt,ve=rt,le=0;xt=[];for(let Vt of S){let ge=Vt[3]*ot,oe=Vt[4]*ot;Mt+ge+rt>H&&(Mt=rt,ve+=le+rt,le=0),xt.push([Mt,ve,ge,oe]),Mt+=ge+rt,le=Math.max(le,oe)}if(ve+le+rt<=H)break}let Ot=n(H,H,Mt=>{Mt.fillStyle="#24262c",Mt.fillRect(0,0,H,H),Mt.textAlign="center",Mt.textBaseline="middle",S.forEach(([ve,le,Vt,ge,oe,,,_e],We)=>{let[Ee,he,Ae,se]=xt[We],$t=se>Ae*1.12,Oe=$t?se:Ae,un=$t?Ae:se,[Fn,en]=(lh[ve]??"").split("|");Mt.save(),Mt.beginPath(),Mt.rect(Ee-2,he-2,Ae+4,se+4),Mt.clip();let On=Mt.createLinearGradient(Ee,he,Ee+Ae,he+se);if(On.addColorStop(0,_e?"#a9a99c":"#2b2d34"),On.addColorStop(1,_e?"#8d8d82":"#212329"),Mt.fillStyle=On,Mt.fillRect(Ee-2,he-2,Ae+4,se+4),Mt.translate(Ee+Ae/2,he+se/2),$t&&Mt.rotate(-Math.PI/2),Mt.fillStyle=_e?"#34352f":"#c4c2ba",Fn){let oi=(Ci,as,Ti)=>(Mt.font='600 100px "Segoe UI", Roboto, sans-serif',Math.min(as,100*Ti/Mt.measureText(Ci).width)),qn=oi(Fn,un*(en?.27:.42),Oe*.59);if(Mt.font=`600 ${qn}px "Segoe UI", Roboto, sans-serif`,Mt.fillText(Fn,0,en?-qn*.42:0),en){let Ci=oi(en,qn*.66,Oe*.6);Mt.fillStyle="#8f9094",Mt.font=`500 ${Ci}px "Segoe UI", Roboto, sans-serif`,Mt.fillText(en,0,qn*.6)}}Mt.restore();for(let[oi,qn,Ci,as]of U)if(Math.abs(oi-le)<ge/2+.02&&Math.abs(qn-Vt)<oe/2+.02){let Ti=Ae/ge,ls=Ee+Ae/2+(oi-le)*Ti*X,Vr=he+se/2-(qn-Vt)*Ti,As=Math.max(1.6,Math.min(Ci*Ti*.3,un*.09));if(Mt.fillStyle=_e?"#34352f":"#b9b7ae",Mt.beginPath(),as){let Cc=Math.sign(ls-Ee-Ae/2)||1,Tc=Math.sign(Vr-he-se/2)||1;Mt.moveTo(ls+Cc*As,Vr+Tc*As),Mt.lineTo(ls-Cc*As,Vr+Tc*As),Mt.lineTo(ls+Cc*As,Vr-Tc*As)}else Mt.arc(ls,Vr,As,0,7);Mt.fill()}})}),Et=[],kt=[],Gt=[];S.forEach(([,Mt,ve,le,Vt,ge,oe],_e)=>{let[We,Ee,he,Ae]=xt[_e],se=Math.cos(oe),$t=Math.sin(oe);for(let[un,Fn]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let en=un*le/2,On=Fn*Vt/2;Et.push(Mt+en*se-On*$t,ve+en*$t+On*se,ge),kt.push((We+he*(un*X+1)/2)/H,1-(Ee+Ae*(1-Fn)/2)/H)}let Oe=_e*4;Gt.push(...X>0?[Oe,Oe+1,Oe+2,Oe,Oe+2,Oe+3]:[Oe,Oe+2,Oe+1,Oe,Oe+3,Oe+2])});let Wt=new tn;Wt.setAttribute("position",new Ne(Et,3)),Wt.setAttribute("uv",new Ne(kt,2)),Wt.setIndex(Gt),Wt.computeVertexNormals();let xe=L.clone();xe.map=Ot,o(f,Wt,xe)}function O(f,S,U){if(!U.length)return;let X=new di(S,r({metalness:.43,roughness:.48}),U.length),H=new cn,rt=new ye;U.forEach(([mt,ot,xt,Ot,Et,kt,Gt,Wt],xe)=>{H.position.set(mt,ot,xt),H.rotation.z=Wt,H.scale.set(Ot,Et,kt),H.updateMatrix(),X.setMatrixAt(xe,H.matrix),X.setColorAt(xe,rt.setHex(Gt))}),f.add(X)}fe(i,Nr,W,1,.1,Kf,ah),fe(i,Wo,Z,-1,0,$f,oh);{let[f,S,U,X]=[36,250,560,594],H=2048/(U-f),rt=n(2048,Math.round((X-S)*H),Et=>{Et.scale(H,H),Et.translate(-f,-S),Et.strokeStyle="#8f7440",Et.lineWidth=1.3;for(let[kt,Gt]of ch)Et.beginPath(),Et.arc(kt,Gt,5,0,7),Et.stroke();Et.fillStyle="#d9b264";for(let[kt,Gt,Wt]of sd)Et.beginPath(),Et.arc(kt,Gt,Wt,0,7),Et.fill();Et.textAlign="center",Et.textBaseline="middle";for(let[kt,Gt,Wt,xe,Mt]of id)Et.save(),Et.translate(Gt,Wt),Et.rotate(Mt*Math.PI/180),Et.font=`500 ${xe*1.3}px "Segoe UI", Roboto, sans-serif`,Et.fillStyle=kt.startsWith("GL")?"#c9c7bf":"#b88a56",Et.fillText(kt,0,0),Et.restore()}),[mt,ot]=W(f,X),[xt,Ot]=W(U,S);o(i,new dn(xt-mt,Ot-ot),r({map:rt,transparent:!0,roughness:.5,metalness:.35,polygonOffset:!0,polygonOffsetFactor:-2}),(mt+xt)/2,(ot+Ot)/2,.1012)}o(i,Nt(td[0],W,.045,.006,[A(63.05,580,7.4)]),nt,0,0,.102),o(i,Nt(ed[0],W,.022,.004),nt,0,0,.101);let lt=W(352.7,340.1);o(i,new $e(.061,.061,.003,28).rotateX(Math.PI/2),v,...lt,.124);let st=[[.096,0],[.096,.079],[.09,.089],[.069,.089],[.059,.079]];for(let f=4;f>=1;f--)st.push([.059,.016*f],[.054,.016*f-.007]);st.push([.059,0],[.096,0]),o(i,new gs(st.map(([f,S])=>new wt(f,S)),36).rotateX(Math.PI/2),x,...lt,.123);for(let[f,...S]of nd)o(i,Nt(f,W,.13,.006,S),nt,0,0,.101);u("board");let yt=m([440,215,534,305],3,f=>{f.fillStyle="#17191d",f.fillRect(440,215,94,90),f.fillStyle="#c59751",f.beginPath(),f.roundRect(451,229,66,64,5),f.fill(),f.fillStyle="#272628";for(let[S,U,X]of[[462,237,4],[470,242,5],[506,236,5],[499,241,4],[460,257,5],[482,254,7],[488,245,6],[481,265,5],[509,273,5],[464,282,6],[501,286,4]])f.beginPath(),f.arc(S,U,X,0,7),f.fill()});o(i,hn(Nt(we(442,220,530,304),on,.3,.02),on,[440,215,534,305]),r({map:yt,roughness:.44,metalness:.55}),0,0,-.02),u("selfie");let _t=[534,212,689,342],Zt=m(_t,3,f=>{f.fillStyle="#111419",f.fillRect(534,212,155,130),f.fillStyle="#181b20",f.fillRect(541,222,140,107),f.fillStyle="#d3cfc0";for(let S=0;S<16;S++)for(let U=0;U<16;U++)(!U||S===15||(S===0||U===15?(S+U)%2===0:d()>.5))&&f.fillRect(582+U*3.15,231+S*3.15,3.2,3.2);b(f,"GA11A811",657,284,13,"#999a99",400,-Math.PI/2),f.fillStyle="#a48346",f.fillRect(681,256,5,38)});o(i,hn(Nt(we(536,214,680,340),on,.29,.025),on,_t),r({map:Zt,roughness:.56,metalness:.33}),0,0,-.045),z(we(584,209,641,216),.062,v,.123,.008),o(i,Nt([[545,310],[583,310],[586,302],[638,302],[641,310],[675,310],[675,332],[625,332],[622,328],[617,328],[614,332],[562,332],[560,328],[554,328],[551,332],[545,332]],on,.017,.003,[[570,322],[598,311],[626,311],[651,322]].map(([f,S])=>A(f,S,5))),x,0,0,.245);for(let[f,S]of[[556.4,358],[692,344]])o(i,Nt(A(f,S,15),on,.02,.004,[A(f,S,7)]),x,0,0,-.102);o(i,Nt(we(547,318,566,345),on,.02,.004),x,0,0,-.102),o(i,Nt(we(674,336,683,353),on,.02,.004),x,0,0,-.102);let Se=i.children.length;K(i,[[556.4,358,w],[692,344,w]],on,-.045,.1);for(let f of i.children.slice(Se))f.userData.part="earScrews";let jt=(f,S,U,X,H)=>[[U-H,X-H,0],[f+H,X-H,1],[f+H,S+H,2],[U-H,S+H,3]].flatMap(([rt,mt,ot])=>Array.from({length:7},(xt,Ot)=>[rt+H*Math.cos((ot+Ot/6)*Math.PI/2),mt+H*Math.sin((ot+Ot/6)*Math.PI/2)]));o(i,Nt(we(543,226,679,330),on,.02,.004),r({color:2434602,roughness:1}),0,0,-.062),o(i,Nt(jt(552,235,670,322,14),on,.022,.006),g,0,0,-.076),o(i,Nt(jt(556,239,666,318,11),on,.012,.002),r({color:3421498,roughness:.9}),0,0,-.08);for(let f of[562,615])for(let S of[244,282])o(i,Nt(jt(f,S,f+45,S+31,5),on,.01,.002),v,0,0,-.086);for(let f of["J6005","J6006"]){let[S,U]=V(f);o(i,new Fe(.47,.16,.018),R,S-.108,U,-.09),o(i,new Fe(.19,.122,.012),M,S,U,-.075)}u("earpiece");let pe=n(128,128,f=>{f.fillStyle="#c07a2a",f.fillRect(0,0,128,128),f.strokeStyle="#8f5618",f.lineWidth=3;for(let S=-8;S<16;S++)f.beginPath(),f.moveTo(S*12,0),f.lineTo(S*12+128,128),f.moveTo(S*12+128,0),f.lineTo(S*12,128),f.stroke()});pe.wrapS=pe.wrapT=ds,pe.repeat.set(1.6,1.6);let G=(f,S,U,X,H,rt,mt,ot=220)=>{let xt=a(S,U,.015,.006,0),Ot=xt.attributes.position;for(let Et=0;Et<Ot.count;Et++)xt.attributes.uv.setXY(Et,Ot.getX(Et)/S+.5,Ot.getY(Et)/U+.5);return o(f,xt,new ts({transparent:!0,roughness:.5,map:n(S*ot,U*ot,Et=>mt(Et,S*ot,U*ot))}),X,H,rt)},Ge=(f,S,U,X,H)=>{let rt=J.get(S),mt=rt[3]*D,ot=rt[4]*D;o(f,new Fe(mt*.9,ot*.9,.018),v,U,X,H-.009);let xt=ot>mt,Ot=$[S]*ct(S)+.022;for(let Et of[-1,1]){let kt=Et*.052;o(f,new Fe(xt?.05:Ot,xt?Ot:.05,.016),v,U+(xt?kt:0),X+(xt?0:kt),H-.026)}j(S,mt,ot,(Et,kt,Gt,Wt)=>o(f,new Fe(Gt,Wt,.012),M,U+Et,X+kt,H-.04))},Tt=(f,[S,U],X,H,rt,[mt,ot],xt)=>{let[Ot,Et]=V(rt),kt=Nt(we(-mt/2,-ot/2,mt/2,ot/2),(Ee,he)=>[Ee,he],.054,.012);o(i,kt,x,Ot,Et,.184),Ge(i,rt,Ot,Et,.184),G(i,mt*.66,ot*.66,Ot,Et,.241,(Ee,he,Ae)=>{Ee.fillStyle="#363639",Ee.fillRect(0,0,he,Ae);let se=Math.min(he,Ae)/10;Ee.fillStyle="#c3c1b7";for(let $t=0;$t<he/se;$t++)for(let Oe=0;Oe<Ae/se;Oe++)d()>.49&&Ee.fillRect($t*se,Oe*se,se,se)});let Gt=n(256,192,(Ee,he,Ae)=>{Ee.fillStyle="#713a17",Ee.fillRect(0,0,he,Ae);for(let se=4;se<he;se+=9)Ee.fillStyle="#af6225",Ee.fillRect(se,0,3,Ae),Ee.fillStyle="#df954645",Ee.fillRect(se+3,0,1,Ae);Ee.fillStyle="#371e0dc0",Ee.fillRect(0,56,he,xt.length*44+8),Ee.textAlign="center",xt.forEach((se,$t)=>b(Ee,se,he/2,92+$t*44,39,"#f7e7cd",700))}),Wt=(S?mt:ot)*.42,xe=[f[0]+S*(X-.018),f[1]+U*(X-.018)],Mt=[Ot-S*Wt,Et-U*Wt],ve=new ji([new k(...xe,.155),new k(xe[0]+S*.045,xe[1]+U*.045,.245),new k(Mt[0]-S*.045,Mt[1]-U*.045,.265),new k(...Mt,.216)]),le=12,Vt=new dn(1,1,1,le),ge=Vt.attributes.position,oe=new k;for(let Ee=0;Ee<=le;Ee++){ve.getPoint(Ee/le,oe);let he=H*.5;ge.setXYZ(Ee*2,oe.x+U*he,oe.y-S*he,oe.z),ge.setXYZ(Ee*2+1,oe.x-U*he,oe.y+S*he,oe.z)}Vt.computeVertexNormals();let _e=Vt.attributes.normal.getZ(le)>0;o(i,Vt,r({map:Gt,roughness:.46,metalness:.24,side:_e?gi:Mn}));let We=rt==="J6600"?{map:n(192,80,(Ee,he,Ae)=>{Ee.fillStyle="#422b1c",Ee.fillRect(0,0,he,Ae),Ee.textAlign="center",b(Ee,"A20S11N",he/2,Ae*.68,32,"#f3e6d2",700)})}:{color:8209440};o(i,Vt.clone(),r({...We,roughness:.5,metalness:.24,side:_e?Mn:gi}))},Kt=r({color:1842465,roughness:.52,metalness:.28}),St=r({color:1447964,roughness:.39,metalness:.4,side:An,studio:.28}),Be=s({map:n(192,192,f=>fh(f,96,96,96)),roughness:.48,metalness:.15,clearcoat:.5,clearcoatRoughness:.12,studio:.15}),ae=(f,S,U,X,H,rt,mt)=>{let ot=Gi[f],xt=S/2,Ot=f!=="wide",Et=new Ue;Et.position.set(...ot,-.065),i.add(yi("camera-"+f,Et));let kt=(le,Vt)=>[[-le+Vt,-le],[le-Vt,-le],[le,-le+Vt],[le,le-Vt],[le-Vt,le],[-le+Vt,le],[-le,le-Vt],[-le,-le+Vt]],Gt=(le,Vt)=>[le,Vt],Wt=f==="main"?.465:.39;o(Et,Nt(kt(xt,.04),Gt,Wt-.045,.017),Kt);let xe=xt*(Ot?.854:.93);if(o(Et,Nt(kt(xt-.008,U),Gt,.065,.012),Ot?x:Kt,0,0,Wt-.06),Ot){o(Et,Nt(kt(xt-.021,U),Gt,.021,.004,[kt(xt-.045,U-.009)]),g,0,0,Wt);for(let le of[-1,1])o(Et,new Fe(.023,S*.39,.12),g,le*(xt-.004),0,Wt-.095)}let Mt=[[1,0],[1,.034],[.96,.052],[.88,.052],[.86,.048],[.83,.084],[.8,.094],[.73,.094],[.695,.14],[.64,.155],[.57,.155],[.51,.129],[X+.055,.092],[X,.092],[X,.071]],ve=new gs(Mt.map(([le,Vt])=>new wt(le*xe,Vt)),48);o(Et,ve.rotateX(Math.PI/2),St,0,0,Wt);for(let le=0;le<8;le++){let Vt=le*Math.PI/4+Math.PI/8,ge=o(Et,new Fe(.04,xe*.22,.028),Kt,Math.cos(Vt)*xe*.97,Math.sin(Vt)*xe*.97,Wt+.052);ge.rotation.z=Vt}o(Et,new pi(xe*X,40),Be,0,0,Wt+.075),Tt(ot,[mt,0],xt,S*.6,rt,[.34,mt>0?.9:.86],H)};ae("main",1.17,.26,.348,["A48N03J"],"J6708",1),u("cameraMain"),ae("wide",.84,.055,.24,["OFF2406","YL353 A0"],"J6801",-1),u("cameraWide"),ae("macro",.84,.14,.39,["F5S07D","R1331"],"J6701",-1),u("cameraMacro"),Tt(on(486,262),[0,-1],.4,.54,"J6600",[.72,.28],["R1305"]);{let[f,S]=on(486,262),U=new Ue;U.position.set(f,S,-.04),U.rotation.y=Math.PI,i.add(yi("selfie",U)),o(U,new $e(.36,.4,.1,8).rotateX(Math.PI/2).rotateZ(Math.PI/8),v),o(U,new $e(.22,.25,.14,40).rotateX(Math.PI/2),r({color:723983,roughness:.3,metalness:.4}),0,0,.06),o(U,new pi(.09,24),s({color:660770,roughness:.05,clearcoat:1}),0,0,.132)}u("selfie");let me=n(512,512,f=>{f.fillStyle="#808080",f.fillRect(0,0,512,512);for(let S=0;S<120;S++){let U=d()*512,X=d()*512,H=d()*7,rt=60+d()*190;f.strokeStyle=d()>.5?"#9a9a9a30":"#66666630",f.lineWidth=8+d()*34,f.beginPath(),f.moveTo(U,X),f.quadraticCurveTo(U+Math.cos(H)*rt*.5+12,X+Math.sin(H)*rt*.5,U+Math.cos(H)*rt,X+Math.sin(H)*rt),f.stroke()}}),P=s({color:921362,roughness:.3,metalness:.55,clearcoat:.7,clearcoatRoughness:.25,bumpMap:me,bumpScale:.8,envMapIntensity:1.25}),C=[220,390,780,1010];o(t,hn(Nt([[470,677],[690,677],[690,762],[704,770],[704,850],[668,905],[668,1e3],[236,1e3],[232,762],[470,762]],on,.02,.004),on,C),P,0,0,-.035),u("graphite");let Q=6.6,vt=8.5,ht=.1,Rt=-1.3;o(i,a(Q,vt,.16,.5,.1,4),r({color:1710879,roughness:.42,metalness:.35,bumpMap:l,bumpScale:.3}),ht,Rt,.24),o(i,a(Q-.12,.22,.06,.237,.04,3),r({color:1052948,roughness:.3,metalness:.4}),ht,Rt+vt/2+.075,-.012);for(let f of[-1,1])o(i,new $e(.07,.07,vt-.1,14),r({color:1316120,roughness:.3,metalness:.45}),ht+f*(Q/2-.02),Rt,.13);for(let f of[-1,1])o(i,new $e(.06,.06,Q-.2,14).rotateZ(Math.PI/2),r({color:1316120,roughness:.3,metalness:.45}),ht,Rt+f*(vt/2-.02),.15);let It=a(Q-.16,vt-.16,.1,.004,0),ft=It.attributes.position;for(let f=0;f<ft.count;f++)It.attributes.uv.setXY(f,ft.getX(f)/(Q-.16)+.5,ft.getY(f)/(vt-.16)+.5);o(i,It,s({map:h.battery,roughness:.5,metalness:.1,clearcoat:.35,clearcoatRoughness:.32,bumpMap:l,bumpScale:.15,studio:.7}),ht,Rt,.246);let dt=n(600,780,f=>{f.fillStyle="#17191d",f.fillRect(0,0,600,780);let S=f.createLinearGradient(0,0,600,0);S.addColorStop(0,"#555a63"),S.addColorStop(.08,"#999da6"),S.addColorStop(.42,"#646a74"),S.addColorStop(.94,"#989ba2"),S.addColorStop(1,"#5f636b"),f.fillStyle=S,f.fillRect(17,47,570,706),f.fillStyle="#111419",f.fillRect(100,47,230,40);for(let[U,X]of[[52,222],[494,252]])f.fillStyle="#0d0f12",f.beginPath(),f.roundRect(14,U,28,X,6),f.fill();for(let U=0;U<32;U++)for(let X=0;X<39;X++){let H=27+U*17.7,rt=58+X*18;H>97&&H<332&&rt<90||H<46&&(rt<278||rt>488)||(f.beginPath(),f.arc(H,rt,5.6,0,Math.PI*2),f.fill())}f.fillStyle="#ffffff28",f.fillRect(17,47,12,706),f.fillRect(564,47,16,706)}),Lt=o(i,new dn(Q-.18,vt-.19),r({map:dt,roughness:.58,metalness:.34,studio:.4}),ht,Rt,-.263);Lt.rotation.y=Math.PI;let Qt=new dn(1,1,8,1);for(let f=0;f<18;f++){let S=f%9/8,U=S*Math.PI*.95;Qt.attributes.position.setXYZ(f,ht+Q/2-.09+.159*Math.sin(U),Rt+(f<9?4.11:-3.68),.075+.17*Math.cos(U)),Qt.attributes.uv.setXY(f,.986+S*.014,f<9?.996:.058)}Qt.computeVertexNormals(),o(i,Qt,r({map:h.battery,roughness:.46,metalness:.13,side:An}));let N=[[628,695],[693,695],[693,744],[736,744],[773,773],[773,806],[700,806],[685,789],[642,789],[628,779]],ut=[620,680,780,940],Ct=m(ut,3,f=>{f.fillStyle="#151619",f.fillRect(620,680,160,260),f.save(),f.translate(0,130);for(let S=0;S<3;S++)f.strokeStyle="#2c2d32",f.lineWidth=2,f.beginPath(),f.moveTo(655+S*5,700),f.lineTo(655+S*5,750),f.quadraticCurveTo(655+S*5,780-S*5,690,780-S*5),f.lineTo(752,780-S*5),f.stroke();f.strokeStyle="#d9dde2",f.lineWidth=1.2;for(let S of[716,729])f.beginPath(),f.moveTo(628,S),f.lineTo(693,S),f.stroke();f.beginPath(),f.moveTo(756,762),f.lineTo(756,806),f.stroke(),f.fillStyle="#e8e6dc",f.beginPath(),f.arc(641,768,7,0,7),f.fill(),f.scale(-1,1),b(f,"TH  B+  P+",-692,759,7,"#d9dde2"),b(f,"BS  IO  P-",-692,767,7,"#d9dde2"),b(f,"FP2363Y",-750,800,7.5,"#d9dde2"),f.restore();for(let S=0;S<5;S++)f.strokeStyle="#393a3f",f.lineWidth=1.7,f.beginPath(),f.moveTo(650+S*5,709),f.lineTo(650+S*5,750),f.quadraticCurveTo(650+S*5,782-S*5,685,782-S*5),f.lineTo(751,782-S*5),f.stroke();f.fillStyle="#d8d3c6",f.beginPath(),f.arc(641,765,7,0,7),f.fill(),b(f,"TH  B+",637,739,8,"#c5c7c9"),b(f,"BS  ID",637,748,8,"#c5c7c9")}),Pt=hn(Nt(N,on,.032,.006),on,ut);{let{normal:f,uv:S}=Pt.attributes;for(let U=0;U<f.count;U++)f.getZ(U)<-.5&&S.setY(U,S.getY(U)-.5)}let Ft=on(660.5,695),zt=V("J5400");o(i,Pt,r({map:Ct,roughness:.48}),zt[0]-Ft[0],zt[1]-Ft[1],.25);{let[f,S]=zt,U=(X,H,rt,mt,ot,xt,Ot)=>o(i,new Fe(rt,mt,xt),Ot,f+X,S+H,ot);o(i,Nt(we(-.31,-.15,.31,.15),(X,H)=>[X,H],.04,.01),x,f,S,.251),U(0,0,.6,.29,.24,.026,v),U(0,0,.3,.1,.222,.012,r({color:723982,roughness:.8}));for(let X of[-.075,.075])U(0,X,.38,.04,.203,.05,v);for(let X of[-.2,.2])U(X,0,.045,.19,.203,.05,v);j("J5400",.507,.264,(X,H,rt,mt)=>{U(X,H,rt,mt,.193,.066,M),U(X,H*1.65,rt*.84,.041,.224,.01,g)});for(let X of[-.059,.059])for(let H of[-.2,.2])U(H,X,.049,.07,.201,.054,M)}u("battery");let ce=(f,S)=>Sn(352+f*.36,588+S*.37),bt=V("J6501"),Ht=ce(476,133),Jt=(f,S)=>{let U=(S-30)/525.5;return[bt[0]+(f-125)/54+U*(Ht[0]-bt[0]+10/54),bt[1]+(Ht[1]-bt[1])*U]},At=[85,16,160,570],Te=m(At,5,f=>{f.fillStyle="#15171b",f.fillRect(85,16,75,554),f.strokeStyle="#1f2228",f.lineWidth=.7;for(let S=0;S<30;S++)f.beginPath(),f.moveTo(95+S*2,20),f.lineTo(95+S*2,570),f.stroke();b(f,"MAIN",105,94,11,"#e8ebef",500),b(f,"SUB",113,474,11,"#e8ebef",500),b(f,"3610K11M0A",101,200,10,"#dfe3e8",500,Math.PI/2),b(f,"FPV01",101,264,5,"#dfe3e8",500,Math.PI/2),f.strokeStyle="#e8ebef",f.lineWidth=1,f.strokeRect(114,184,6,106),f.beginPath(),f.moveTo(108,184),f.lineTo(117,168),f.lineTo(126,184),f.closePath(),f.fillStyle="#15171b",f.fill(),f.stroke(),f.fillStyle="#30343b",f.fillRect(98,494,48,8),f.fillRect(98,507,48,2)}),Je={left:[[36,97],[384,97],[395,100],[530,100],[545,94]],right:[[36,151],[94,151],[137,156],[408,156],[465,145],[535,145],[545,138]]},bn=[[3.6,.256],[3.1,.256],[2.9,.28],[-5.42,.28],[-5.76,.42],[-6.58,.42],[-6.7,.3],[-6.76,.256],[-7.2,.256]],bs=(f,S)=>{let U=1;for(;U<f.length-1&&(f[0][0]<f[1][0]?S>f[U][0]:S<f[U][0]);)U++;let[X,H]=[f[U-1],f[U]];return X[1]+(H[1]-X[1])*Math.max(0,Math.min(1,(S-X[0])/(H[0]-X[0])))},Cs=[...new Set([...Array.from({length:60},(f,S)=>36+S*509/59),...Je.left.map(f=>f[0]),...Je.right.map(f=>f[0]),...Array.from({length:34},(f,S)=>440+S*3.2)])].sort((f,S)=>f-S);for(let f of[1,-1]){let S=[],U=[],X=[];Cs.forEach((rt,mt)=>{for(let ot of[Je.left,Je.right]){let xt=bs(ot,rt),[Ot,Et]=Jt(xt,rt);S.push(Ot,Et,bs(bn,Et)+(f>0?.012:0)),U.push((xt-At[0])/(At[2]-At[0]),1-(rt-At[1])/(At[3]-At[1]))}if(mt){let ot=mt*2-2;X.push(...f>0?[ot,ot+2,ot+1,ot+1,ot+2,ot+3]:[ot,ot+1,ot+2,ot+1,ot+3,ot+2])}});let H=new tn;H.setAttribute("position",new Ne(S,3)),H.setAttribute("uv",new Ne(U,2)),H.setIndex(X),H.computeVertexNormals(),o(i,H,r(f>0?{map:Te,roughness:.4,metalness:.3}:{color:1513757,roughness:.5,metalness:.25}))}for(let[f,S,U,X,H]of[[97,22,153,38,bt],[90,543,140,568,Ht]])o(i,Nt(we(f,S,U,X),Jt,.07,.012),x,0,0,.19),Ge(i,"J6501",...H,.19);u("mainCable");let En=new Ue;yi("displayFlex",En);let Cn=(f,S,U,X=0,H=.015)=>o(En,Nt(f,Sn,S,H),U,0,0,X),Xo=[[0,288],[9,279],[91,279],[110,266],[110,202],[120,192],[164,192],[177,179],[177,55],[188,40],[427,40],[428,55],[436,65],[449,69],[462,64],[469,53],[469,40],[664,40],[682,32],[696,6],[765,6],[779,20],[779,110],[750,143],[750,348],[730,366],[730,386],[619,386],[600,405],[560,405],[545,372],[269,372],[246,407],[131,407],[112,390],[8,390],[0,370]],bi=[[61,333],[708,182]],Or=(f,S)=>Array.from({length:20},(U,X)=>[f+25*Math.cos(X*Math.PI/10),S+25*Math.sin(X*Math.PI/10)]),qo=[0,0,780,445],Xs=(f,S)=>[708-(f-143)/1.519,182+(S-298)/1.536],qs=m([0,0,780,890],1,f=>{f.fillStyle="#19191d",f.fillRect(0,0,780,890),f.save(),f.translate(0,445),f.translate(708+143/1.519,182-298/1.536),f.scale(-1/1.519,1/1.536),f.strokeStyle="#33343a",f.lineWidth=5;for(let S=0;S<6;S++)f.beginPath(),f.moveTo(610+S*22,150),f.lineTo(610+S*22,190+S*8),f.lineTo(470+S*16,300),f.lineTo(455+S*16,345),f.stroke(),f.beginPath(),f.moveTo(700,205+S*11),f.lineTo(790+S*8,300),f.lineTo(1e3,318+S*4),f.stroke();f.strokeStyle="#c8a571",f.lineWidth=22,f.beginPath(),f.arc(143,298,58,0,7),f.stroke(),f.beginPath(),f.arc(1126,530,60,-.2,1.5),f.stroke(),f.beginPath(),f.arc(1126,530,60,1.75,3),f.stroke(),f.fillStyle="#c8a571",f.beginPath(),f.arc(1020,484,24,0,7),f.fill(),f.fillRect(786,138,24,50),f.fillRect(924,138,22,54),f.fillRect(720,277,36,7),b(f,"94V-0",62,102,44,"#d8be91",600),b(f,"06-02",62,162,44,"#d8be91",600),b(f,"156",950,606,52,"#d9d2c0",600);for(let[S,U,X,H,rt]of[[400,232,4,2,22],[832,150,4,2,21],[105,440,3,4,21],[164,460,2,3,21],[606,134,8,1,21],[660,158,2,1,21],[778,198,4,1,21]])for(let mt=0;mt<X;mt++)for(let ot=0;ot<H;ot++)f.fillStyle="#8f7f5e",f.fillRect(S+rt*mt,U+rt*ot,15,17),f.fillStyle="#dedbd0",f.fillRect(S+rt*mt+4,U+rt*ot+4,7,8);f.restore(),f.lineWidth=3,f.strokeStyle="#383438";for(let S=0;S<5;S++)f.beginPath(),f.moveTo(270,55+S*11),f.lineTo(315,55+S*11),f.lineTo(337,77+S*11),f.lineTo(605,77+S*11),f.lineTo(700,22+S*11),f.stroke();for(let[S,U]of bi)f.strokeStyle="#c8a571",f.lineWidth=11,f.beginPath(),f.arc(S,U,36,.15,5.85),f.stroke();for(let[S,U,X,H]of[[194,163,3,2],[140,341,6,4],[610,194,2,3],[611,264,5,4],[267,194,4,1],[308,78,1,7]])for(let rt=0;rt<X;rt++)for(let mt=0;mt<H;mt++)f.fillStyle="#786858",f.fillRect(S+13*rt,U+14*mt,9,10),f.fillStyle="#dad7c9",f.fillRect(S+13*rt+2,U+14*mt+1,5,5);b(f,"4\u20136",197,314,31,"#d8be91",600),b(f,"WCHMK40-5G",715,226,18,"#d8be91",600,Math.PI/2),b(f,"-CT2106C",689,241,19,"#d8be91",600,Math.PI/2)}),Br=hn(Nt(Xo,ce,.1,.005,bi.map(f=>Or(...f))),ce,qo);{let{normal:f,uv:S}=Br.attributes;for(let U=0;U<f.count;U++)S.setY(U,(S.getY(U)+(f.getZ(U)<-.5?0:1))/2)}o(i,Br,r({map:qs,roughness:.52,metalness:.3}));let Nn=(f,S,U,X,H,rt,mt)=>o(i,new Fe(U*.36/109.7,X*.37/109.7,rt),mt,...ce(f,S),H+rt/2);Nn(476,133,291,71,.1,.046,x),Nn(476,133,268,59,.146,.027,v);for(let f of[341,612]){Nn(f,133,19,63,.145,.055,g);for(let S of[107,159])Nn(f===341?359:593,S,22,9,.173,.014,x)}Nn(476,133,222,13,.173,.017,v);let rs=J.get("J6501");j("J6501",rs[3]*D,rs[4]*D,(f,S,U,X)=>{o(i,new Fe(U,X,.014),M,Ht[0]+f,Ht[1]+S,.179)}),Nn(159,263,58,84,.1,.07,x),Nn(159,263,42,66,.17,.027,g);for(let f of[79,131])Nn(235,f,71,34,.1,.022,g),Nn(239,f,55,21,.124,.023,M).rotation.y=-.23;for(let[f,S]of[[235,238],[235,361],[581,238],[581,361]])Nn(f,S,39,66,.1,.02,M),o(i,Nt(we(f-15,S-27,f+15,S+27),ce,.061,.018),g,0,0,.12);Nn(724,68,72,60,.1,.035,x),o(i,new $e(.082,.082,.04,18).rotateX(Math.PI/2),M,...ce(724,68),.152),Cn([[635,548],[649,535],[773,535],[792,552],[792,728],[636,728]],.009,v,.191,.002),Cn(we(636,549,651,728),.192,v,0,.004),Cn(we(777,552,792,728),.192,v,0,.004),Cn(we(651,537,777,551),.192,v,0,.004),Cn(we(645,545,784,722),.036,g,.2,.007),Cn(we(657,550,776,661),.015,Kt,.236,.003);for(let f=0;f<6;f++){let S=655+f*23;Cn(we(S,666,S+9,680),.006,v,.237,.001),o(En,new $e(.027,.027,.012,10).rotateX(Math.PI/2),v,...Sn(S+4,692),.24),f%2&&Cn(we(S-4,703,S+10,716),.008,x,.237,.002)}for(let f of[641,786])for(let S of[566,615,681])Cn(we(f-4,S-12,f+4,S+12),.06,x,.192,.008);let Ts=V("J6400"),zr=Sn(714,535),ii=(f,S)=>[Ts[0]+(f-75)*(zr[0]-Ts[0])/136,Ts[1]+(S-58)*(zr[1]-Ts[1])/420],Yo=[50,50,232,481],xc=m(Yo,3,f=>{f.fillStyle="#11151d",f.fillRect(50,50,182,431),f.strokeStyle="#232833",f.lineWidth=.35;for(let S=0;S<14;S++)f.beginPath(),f.moveTo(60+2.2*S,70),f.lineTo(60+2.2*S,342-S*1.45),f.lineTo(196+S*2,463),f.stroke();b(f,"3650K11M0A  >  FS2  \u2022  L",69,181,13,"#c4c8d0",500,Math.PI/2),f.fillStyle="#343844",f.fillRect(183,446,48,4)}),kr=hn(Nt([[57,76],[93,76],[93,320],[95,326],[215,439],[227,457],[227,465],[195,465],[191,458],[161,445],[60,350],[56,341]],ii,.03,.004),ii,Yo),{normal:T,uv:q}=kr.attributes;for(let f=0;f<T.count;f++)T.getZ(f)<-.99&&q.setXY(f,.04,.02);o(En,kr,r({map:xc,roughness:.47,metalness:.21}),0,0,-.313),o(En,Nt(we(57,120,59,145),ii,.006,0),M,0,0,-.319);let at=(f,S,U)=>{let X=Nt(U,(H,rt)=>[-rt,ii(75,H)[1]],ii(S,0)[0]-ii(f,0)[0],0);o(En,X.rotateY(Math.PI/2),v,ii(f,0)[0],0,0)};at(57,93,[[76,-.313],[73,-.266],[71,.155],[68,.19],[61,.19],[61,.22],[69,.22],[72.3,.161],[74.4,-.256],[76,-.283]]),o(En,Nt(we(51,52,99,64),ii,.065,.009),x,0,0,.186),Ge(En,"J6400",...Ts,.186),at(195,227,[[465,-.313],[468,-.295],[473,-.048],[476,-.025],[482,-.025],[482,.005],[475,.005],[472,-.028],[467,-.267],[465,-.283]]),Cn([[639,549],[653,537],[773,537],[787,552],[787,701],[779,702],[779,721],[652,721],[652,706],[639,706]],.032,g,-.032,.006),Cn([[785,552],[812,552],[819,563],[851,563],[851,682],[785,682]],.063,v,.006,.006),Cn(we(813,569,845,675),.035,x,.069,.004),Cn(we(817,573,841,671),.024,v,.104,.003),Cn(we(826,577,832,667),.01,v,.128,.001);for(let f=0;f<20;f++)for(let S of[-1,1])o(En,new Fe(.046,.019,.009),M,mc[0]+S*.073,mc[1]+(f-9.5)*.041,.132);u("usbBoard");{let[f,S]=Sn(555,559),U=new Ue;U.position.set(f,S,0),i.add(yi("motor",U)),o(U,a(.76,.745,.07,.32,.035,4),x,-.058,0,.32),o(U,a(.704,.68,.03,.008,.002,1),y({color:1711393,roughness:.8}),-.054,0,.328),G(U,.4,.4,-.054,.02,.332,(X,H,rt)=>{X.beginPath(),X.arc(H/2,rt/2,H/2,0,7),X.clip(),X.fillStyle="#c6c9cc",X.fillRect(0,0,H,rt);for(let mt=0;mt<16;mt++)for(let ot=0;ot<16;ot++)d()>.52&&(X.fillStyle="#4c5055",X.fillRect(mt*H/16,ot*rt/16,H/16,rt/16))});for(let X of[.12,.3])o(U,a(.16,.2,.02,.04,.008,2),M,X,-.47,.12),o(U,new $e(.018,.018,.01,12).rotateX(Math.PI/2),v,X,-.47,.122)}u("motor");{let[f,S]=Sn(497,714),U=new Ue;U.position.set(f,S,.16),i.add(yi("usb",U));let X=(ot,xt,Ot)=>{let Et=new mi,kt=xt/2,Gt=ot/2-kt;if(Et.absarc(Gt,0,kt,-Math.PI/2,Math.PI/2),Et.absarc(-Gt,0,kt,Math.PI/2,Math.PI*1.5),Ot){let Wt=new Ni,xe=Ot/2,Mt=ot/2-kt;Wt.absarc(Mt,0,xe,-Math.PI/2,Math.PI/2),Wt.absarc(-Mt,0,xe,Math.PI/2,Math.PI*1.5),Et.holes.push(Wt)}return Et},H=(ot,xt)=>new ms(ot,{depth:xt,bevelEnabled:!1,curveSegments:16}).rotateX(Math.PI/2);o(U,H(X(.92,.34,.26),.54),x,0,.3,0),o(U,H(X(1.02,.39,.34),.34),v,0,-.237,0),o(U,new Fe(.62,.5,.06),y({color:855568}),0,-.1,0);for(let ot=0;ot<8;ot++)o(U,new Fe(.03,.16,.066),M,-.24+ot*.069,-.27,0);o(U,new Fe(.79,.19,.024),g,0,.19,.176),o(U,new Fe(.83,.018,.011),x,0,.09,.188);for(let ot=0;ot<5;ot++)o(U,new $e(.018,.018,.009,10).rotateX(Math.PI/2),x,(ot-2)*.065,.195,.189);for(let ot of[-.505,.505])for(let xt of[.2,-.12])o(U,new Fe(.13,.1,.03),x,ot,xt,-.05);let rt=(ot,xt,Ot,Et,kt,Gt,Wt)=>Nn(...Xs(ot,xt),Ot/1.519,Et/1.536,-kt-Gt,Gt,Wt),mt=r({color:13224132,roughness:.36,metalness:.95,roughnessMap:c,studio:.6});rt(610,430,385,62,0,.075,mt),rt(605,575,415,130,0,.085,mt),rt(605,484,390,60,0,.05,mt);for(let ot of[470,545,602,658,735])rt(ot,484,ot===470||ot===735?40:26,ot===470||ot===735?22:50,.05,.006,v);for(let ot=0;ot<13;ot++)rt(436+ot*27.5,376,15,44,0,.03,ot%3===1?g:M);rt(600,376,350,12,.03,.012,v);for(let[ot,xt]of[[338,386],[866,386],[334,570],[862,570]])rt(ot,xt,56,100,0,.022,g),rt(ot+(ot<600?36:-36),xt-4,64,56,.022,.045,mt);for(let[ot,xt]of[[448,436],[510,436],[580,436],[638,436],[702,436],[768,434]])o(i,new $e(.016,.016,.008,12).rotateX(Math.PI/2),x,...ce(...Xs(ot,xt)),-.079);for(let[ot,xt]of[[486,540],[540,540],[662,540],[722,540],[490,608],[540,608],[662,608],[722,608]])o(i,new $e(.016,.016,.008,12).rotateX(Math.PI/2),x,...ce(...Xs(ot,xt)),-.089);for(let[ot,xt,Ot]of[[246,130,1],[382,130,-1],[898,274,-1]])rt(ot,xt,104,50,0,.02,g),rt(ot-Ot*22,xt,56,40,.02,.028,g),rt(ot+Ot*24,xt,44,28,.02,.05,M);for(let[ot,xt]of[[719,181],[754,181],[710,224],[746,224]])rt(ot,xt,29,30,0,.02,g);for(let[ot,xt]of[[409,188],[409,210],[166,427],[182,411]])rt(ot,xt,14,12,0,.018,g)}u("usbBoard");let et,it=(f,S)=>et(595.275-f,S+1.931);{let[f,S]=Sn(132,617),[U,X]=[116.55,372.65],H=et=(mt,ot)=>[f+(mt-U)*D,S-(ot-X)*D],rt=[[112.16,316.68],[122.69,422.52]];o(e,Nt(jf[0],H,.1,.006,rt.map(([mt,ot])=>A(mt,ot,6.1))),r({color:1776928,roughness:.55,metalness:.25}));for(let[mt,ot]of rt)o(e,new So(.083,.012,8,28),x,...H(mt,ot),.1),o(e,new $e(.05,.05,.02,20).rotateX(Math.PI/2),v,...H(mt,ot),.07);fe(e,fc,H,1,.1),fe(e,dc,it,-1,0)}u("antennaBoard");let Ut=[ce(724,68),Sn(613,585),Sn(622,540),Sn(660,516),Sn(800,512),Sn(866,505),Sn(874,470),[3.5,-4],[3.5,0],[3.5,2.6],[3.47,3.4],[3.36,3.98],V("J0300")],ne=new ji(Ut.map(([f,S])=>new k(f,S,.19)));o(i,new bo(ne,120,.033,8),r({color:15330028,roughness:.45,metalness:.05}));let Bt=V("J0301"),qt=([f,S],[U,X])=>Math.atan2(U-f,S-X),de=[3.2,3.52];for(let[f,S]of[[Ut[0],Ut[1]],[Ut.at(-1),Ut.at(-2)],[Bt,de]]){let U=qt(f,S),X=new Ue;f===Bt&&(X.userData.part="coaxBlack"),X.position.set(...f,.17),X.rotation.z=U,i.add(X),o(X,new $e(.092,.092,.05,24).rotateX(Math.PI/2),nt,0,0,.03),o(X,new Fe(.13,.15,.045),nt,0,-.11,.03),o(X,new Fe(.1,.08,.06),nt,0,-.215,.03)}u("coax");{let[f,S]=V("J6102"),U=yi("keyFlex",new Ue),X=(Vt,ge)=>[Vt,ge];i.add(U);let H=new Ue;H.position.z=.042,U.add(H);let rt=s({map:pe,roughness:.4,metalness:.25,clearcoat:.6,side:An}),mt=r({color:15784360,roughness:.5}),ot=[[-.25,.13],[-.21,.13],[-.19,.155],[.19,.155],[.21,.13],[.25,.13],[.25,.08],[.235,.06],[.235,-.06],[.25,-.08],[.25,-.13],[.21,-.13],[.19,-.155],[-.19,-.155],[-.21,-.13],[-.25,-.13],[-.25,-.08],[-.235,-.06],[-.235,.06],[-.25,.08]].map(([Vt,ge])=>[f+Vt,S+ge]);o(H,Nt(ot,X,.04,.008),r({color:10985358,roughness:.56,metalness:.75,bumpMap:l,bumpScale:.25,studio:.5}),0,0,.17),o(H,Nt(ot,X,.012,.003),rt,0,0,.158);let xt=(Vt,ge,oe,_e,We,Ee,he)=>o(H,Nt(we(f+Vt-oe/2,S+ge-_e/2,f+Vt+oe/2,S+ge+_e/2),X,Ee,.002),he,0,0,We);for(let Vt of[-.062,.062])xt(0,Vt,.3,.036,.118,.04,v);for(let Vt of[-.155,.155])xt(Vt,0,.05,.175,.112,.046,v);xt(0,0,.3,.1,.143,.015,r({color:526603,roughness:.7})),j("J6102",.456,.256,(Vt,ge,oe,_e)=>{xt(Vt,ge,oe,_e,.1145,.03,M),xt(Vt,Math.sign(ge)*.102,.017,.034,.15,.008,g)});let Ot=f+.02,Et=f+.17,kt=[[S-.13,.214],[S-.2,.208],[S-.25,.184],[S-.29,.14],[S-.31,.09],[S-.33,.055],[S-.37,.045]],Gt=new dn(1,1,1,kt.length-1),Wt=Gt.attributes.position;kt.forEach(([Vt,ge],oe)=>{Wt.setXYZ(oe*2,Ot,Vt,ge),Wt.setXYZ(oe*2+1,Et,Vt,ge)}),Gt.computeVertexNormals(),o(U,Gt,rt);let xe=S-.34,Mt=xe-.13,ve=-3.43,le=-3.3;o(U,Nt([[Et,xe],[Et,Mt],[le,Mt],[le,1.98],[le-.07,1.9],[le-.07,1.62],[-3.62,1.62],[-3.62,.28],[-3.7,.28],[-3.7,1.74],[ve-.07,1.74],[ve-.07,1.94],[ve,2.02],[ve,xe]],X,.016,.003),rt,0,0,.035),o(U,Nt(we(-3.1,Mt+.035,-2.72,xe-.035),X,.006,.001),mt,0,0,.05),o(U,Nt(we(ve+.03,2.2,le-.03,2.6),X,.006,.001),mt,0,0,.05)}u("powerCable");{let S=(rt,mt)=>[-3.52+(480-mt)/243*(rt>440?.135:.5),3.4-(rt-332)/243],U=r({color:2895668,roughness:.5,metalness:.25});o(e,Nt([[109,213],[173,213],[178,150],[240,150],[248,122],[380.6,122],[396.4,324],[445,122],[470,122],[488,140],[490,186],[690,190],[706,206],[706,440],[690,466],[606,468],[596,498],[462,498],[430,496],[424,474],[236,474],[226,504],[84,504],[82,446],[430,440],[654,438],[656,242],[450,240],[445,172],[380.6,339],[368.5,172],[278,170],[304,213],[304,326],[109,326]],S,.02,.004),U,0,0,.092);let[X,H]=V("J6101");o(e,new Fe(.188,.082,.008),M,X,H+.17,.116);for(let rt of[-1,1])o(e,new Fe(.08,.082,.008),M,X+rt*.061,H-.17,.116);for(let rt of[150,515])o(e,Nt(we(rt-52,458,rt+52,502),S,.03,.004),g,0,0,.112),o(e,new $e(.05,.05,.03,20).rotateX(Math.PI/2),v,...S(rt,480),.147)}u("volumeCable");let ie=new Ue;{let[f,S]=Sn(714,640);ie.position.set(f,S,.07),i.add(yi("tray",ie))}let Re=(f,S)=>[(f-360)/405,(290-S)/405],te=(f,S)=>[(895-f)/405,(290-S)/405],Ie=[30,20,1220,780],Qe=(f,S)=>[[f+14,66],[S-14,66],[S,80],[S,538],[S-12,553],[f+62,553],[f,492],[f,80]],Ze=n(1904,1216,f=>{f.scale(1.6,1.6),f.translate(-30,-20),f.fillStyle="#1a1b1e",f.fillRect(30,20,1190,760);for(let U=0;U<5e3;U++)f.fillStyle=U%2?"#ffffff0a":"#00000022",f.fillRect(30+d()*1190,20+d()*760,1.6,1.6);for(let U of[184,718]){f.save(),f.beginPath(),Qe(U+3,U+354).forEach(([X,H],rt)=>rt?f.lineTo(X,H-(H>500?3:-3)):f.moveTo(X,H+3)),f.closePath(),f.clip(),f.fillStyle="#c4c3be",f.fillRect(U-9,55,375,510);for(let X=0;X<1400;X++)f.fillStyle=X%2?"#ffffff2e":"#5a58521f",f.fillRect(U+d()*330,55+d()*510,12+d()*40,.8);f.restore()}let S=(U,X,H,rt,mt,ot=700)=>{f.save(),f.translate(X,H),f.rotate(Math.PI),f.textAlign="center",f.textBaseline="middle",f.font=`${ot} ${rt}px "Segoe UI", Roboto, sans-serif`,f.lineWidth=2,f.strokeStyle=mt,f.strokeText(U,0,0),f.restore()};S("SIM2",362,292,66,"#8f8a80"),S("SIM1",896,288,66,"#8f8a80"),S("Face To Screen",902,497,33,"#8f8a80",600),f.strokeStyle="#33353a",f.lineWidth=3,f.beginPath(),f.roundRect(224,612,278,44,16),f.stroke(),S("K11 J2-6",363,635,30,"#4a4c52",600),S("\u6B64\u9762\u671D\u5C4F",897,624,40,"#4a4c52",600)}),qe=[[180,36],[545,36],[558,45],[573,90],[573,240],[558,256],[558,325],[573,365],[573,602],[592,604],[592,678],[575,680],[575,732],[147,732],[147,680],[133,678],[133,604],[147,602],[147,365],[162,325],[162,256],[147,240],[147,90],[165,45]],pn=[[227,494,133,233],[228,494,350,468]].map(([f,S,U,X])=>[[S-16,U+16,-.5],[S-16,X-16,0],[f+16,X-16,.5],[f+16,U+16,1]].flatMap(([H,rt,mt])=>Array.from({length:6},(ot,xt)=>[H+16*Math.cos((mt+xt/10)*Math.PI),rt+16*Math.sin((mt+xt/10)*Math.PI)]))),ee=r({map:Ze,roughness:.55,metalness:.1,bumpMap:l,bumpScale:.5}),mn=r({map:Ze,roughness:.4,metalness:.85,roughnessMap:c,studio:.55}),Ve=f=>f.map(([S,U])=>[1255-S,U]);o(ie,hn(Nt(qe,Re,.064,.006,[Qe(184,541)]),Re,Ie),ee,0,0,.056),o(ie,hn(Nt(Ve(qe),te,.064,.006,[Qe(718,1075)]),te,Ie),ee,0,0,-.02),o(ie,hn(Nt(we(182,62,543,556),Re,.006,.001,pn),Re,Ie),mn,0,0,.05),o(ie,hn(Nt(we(716,62,1077,556),te,.006,.001,pn.map(Ve)),te,Ie),mn,0,0,.044);for(let[f,S,U]of[[Re,363,.1155],[te,897,-.0235]])o(ie,Nt([[S-85,580],[S-26,578],[S-12,566],[S+12,566],[S+26,578],[S+85,580],[S+85,592],[S-85,592]],f,.008,.002),x,0,0,U),o(ie,Nt([[S-20,540],[S+20,540],[S+26,556],[S-26,556]],f,.03,.004),v,0,0,U>0?.062:.008);let si=r({color:11740716,roughness:.5});o(ie,Nt(we(140,682,598,712),Re,.18,.03),si,0,0,-.04),o(ie,new $e(.03,.03,.012,18).rotateX(Math.PI/2),si,...te(790,674),-.024);let vn=s({color:1382429,roughness:.3,metalness:.7,clearcoat:.6});o(ie,a(1.45,.136,.045,.24,.03,5),vn,...Re(331,777),.17),o(ie,new $e(.034,.034,.012,20),v,Re(85,0)[0],Re(0,797)[1]-.001,.05),Mi(ie,[x,v,si,ee,mn]),u("simTray");let ws=[125,110,895,640],ri=[[156,173],[432,184],[736,147],[863,193],[177,320],[340,356,w],[587,259,w],[865,371],[164,605],[458,607],[831,613]],Wi=m(ws,2,f=>{f.fillStyle="#23262d",f.fillRect(125,110,770,530);let S="#b9b2a4",U=H=>{f.beginPath(),H.forEach(([rt,mt],ot)=>ot?f.lineTo(rt,mt):f.moveTo(rt,mt)),f.closePath(),f.fill()};f.fillStyle=S,U([[358,138],[480,140],[480,232],[456,232],[450,208],[392,204],[386,230],[386,330],[368,338],[368,405],[358,405]]),U([[795,140],[842,140],[866,172],[866,222],[852,236],[852,282],[842,282],[842,230],[830,226],[838,372],[782,372],[782,232],[795,228]]),U([[788,382],[866,382],[866,396],[852,402],[852,538],[788,538],[788,510],[820,510],[820,420],[836,414],[836,402],[788,398]]);let X=(H,rt,mt,ot,xt,Ot,Et)=>{f.beginPath(),f.roundRect(H,rt,mt,ot,xt),f.fillStyle=Ot,f.fill(),f.lineWidth=2,f.strokeStyle=Et,f.stroke()};X(490,146,262,477,15,"#191c22","#0e0f12"),X(526,221,176,369,[8,8,50,24],"#0b0d11","#34373d"),X(530,245,168,340,[6,6,46,22],"#292d34","#3f434b"),X(598,250,61,24,3,"#1a1d23","#353a42"),X(602,247,53,21,3,"#272b31","#16181b");for(let[H,rt]of[[564,324],[665,324],[614,356],[564,424],[665,424],[652,474],[614,490],[564,524],[665,524],[692,356],[692,422],[692,490],[570,559],[609,559],[648,557]])X(H-5,rt-5,10,11,5,"#101217","#3b3f45"),f.fillStyle="#25282d",f.fillRect(H-3,rt,6,4);for(let H=0;H<4;H++)X(371,503+H*15,97,6,2,"#1f2227","#292c31");b(f,"DM F0595 DG A 2021 10",513,208,17.5,"#e9ecef",500),b(f,"K11A0X5",582,382,13,"#a9b0ba",600),b(f,"1105",582,398,13,"#a9b0ba",600),E(f,580,412,56,17,"#9aa1ab");for(let[H,rt]of ri)X(H-18,rt-18,36,36,18,"#0c0d10","#595a5b");for(let[H,rt]of[[176,451],[271,608],[394,150],[821,154],[721,597],[796,350]])X(H-6,rt-6,12,12,6,"#0d0f12","#383a3d");f.fillStyle="#aeb1b5";for(let[H,rt]of[[465,368],[445,441],[395,484],[434,540],[384,580],[766,358],[766,414],[766,470],[766,526],[832,578]])f.fillRect(H-6,rt-7,12,14);f.fillStyle="#9c9c98",U([[178,578],[226,576],[232,584],[262,584],[268,562],[350,562],[350,622],[240,618],[178,606]]),f.strokeStyle="#1b1d22",f.lineWidth=2,f.beginPath(),f.moveTo(353,230),f.lineTo(353,620),f.stroke()});o(t,hn(Nt([[150,140],[360,138],[450,118],[552,118],[552,146],[700,146],[716,128],[800,134],[858,142],[888,190],[888,600],[862,628],[460,628],[366,622],[150,622],[136,600],[136,180]],Gn,.12,.015,[[[199,181],[351,181],[351,338],[293,338],[293,423],[272,445],[208,445],[208,436],[181,436],[181,347],[189,347],[189,332],[199,332]],[[218,459],[326,459],[326,478],[339,478],[339,549],[322,549],[322,569],[220,569],[220,548],[205,548],[205,478],[218,478]]]),Gn,ws),r({map:Wi,roughness:.56,metalness:.15,bumpMap:l,bumpScale:.6}),0,0,0),u("cover"),o(t,Nt([[294,350],[312,346],[344,350],[344,418],[294,418]],Gn,.055,.009),nt,0,0,.12).userData.part="micContact",o(t,new $e(.06,.06,.022,24).rotateX(Math.PI/2),nt,...Gi.mic,.174).userData.part="micContact",o(t,new $e(.035,.035,.025,24).rotateX(Math.PI/2),St,...Gi.mic,.177).userData.part="micContact",o(t,Nt(we(388,205,444,320),Gn,.045,.011),x,0,0,.12),o(t,Nt(we(396,213,436,273),Gn,.024,.006),g,0,0,.165),o(t,Nt(we(398,277,434,311),Gn,.035,.006),v,0,0,.165);for(let f=0;f<4;f++)for(let S of[279,304])o(t,Nt(we(402+8*f,S,406+8*f,S+7),Gn,.01,0),M,0,0,.2);o(t,Nt(we(408,287,424,302),Gn,.012,.002),R,0,0,.2),o(t,new pi(.12,24),new ni({color:16107635}),...Gi.flash,.192),u("flash"),K(t,ri,Gn,.15,.102,.31);let ln=(f,S,U,X)=>o(t,Nt(f,Gn,X,.003),S,0,0,U);ln(we(351,151,857,613),v,-.015,.014);{let f=(Mt,ve)=>[136+(ve-62)*1.0027,181+(Mt-805)],S=(Mt,ve,le,Vt)=>ln(Mt.map(([ge,oe])=>f(ge,oe)),ve,le,Vt),U=(Mt,ve,le,Vt)=>[[Mt,ve],[le,ve],[le,Vt],[Mt,Vt]],X=r({color:2434602,roughness:1,metalness:0,bumpMap:l,bumpScale:1.4}),H=r({color:4935252,roughness:.42,metalness:.1});S([[890,452],[940,452],[940,426],[974,426],[974,412],[1098,412],[1098,306],[1122,306],[1122,402],[1150,412],[1185,412],[1185,628],[888,628],[888,532],[902,522],[908,510],[902,496],[890,488]],x,-.03,.014);for(let[Mt,ve,le]of[[922,462,612],[955,436,610],[990,424,606],[1022,420,622],[1052,420,622],[1088,420,622],[1120,420,622],[1160,420,622]])S(U(Mt-4,ve,Mt+4,le),g,-.037,.009);for(let[Mt,ve,le,Vt]of[[975,445,1007,466],[1073,446,1106,468],[1070,570,1104,594],[970,607,1002,628]])S(U(Mt,ve,le,Vt),v,-.04,.012);u("cover"),S(U(837,305,938,368),g,-.046,.014);for(let[Mt,ve]of[[851,318],[886,353]])S(U(Mt-6,ve-6,Mt+6,ve+6),v,-.05,.006);let[rt,mt]=V("J6200"),ot=897+(8.092-mt)*110-181,xt=62+(506.2+rt*110-136)/1.0027,Ot=new ji([[930,323],[1e3,325],[1085,326],[1114,334],[1118,350],[1092,363],[1010,363],[976,373],[976,391],[1010,400],[1120,400],[1158,396],[1171,372],[ot,xt+45],[ot,xt+12]].map(([Mt,ve])=>new k(Mt,ve,0))),Et=[],kt=[],Gt=90,Wt=new k,xe=new k;for(let Mt=0;Mt<=Gt;Mt++)Ot.getPoint(Mt/Gt,Wt),Ot.getTangent(Mt/Gt,xe),Et.push([Wt.x-xe.y*10,Wt.y+xe.x*10]),kt.push([Wt.x+xe.y*10,Wt.y-xe.x*10]);for(let Mt=0;Mt<Gt;Mt+=15)S([...Et.slice(Mt,Mt+16),...kt.slice(Mt,Mt+16).reverse()],H,-.05-Mt*8e-5,.006);o(t,new Fe(.282,.49,.084),Kt,rt,mt,-.088),Ge(t,"J6200",rt,mt,-.13),u("flash");for(let Mt of["J2200","J2201"]){let ve=V(Mt);o(t,new Fe(.256,.165,.153),Kt,...ve,-.0765),o(t,new Fe(.23,.14,.009),M,...ve,-.1575)}for(let Mt of[[740,385,828,466],[858,376,896,466],[1090,104,1194,129],[1197,142,1236,370],[1128,290,1150,318]])S(U(...Mt),X,-.05,.036);S(U(1170,645,1194,738),r({color:9276035,roughness:1}),-.034,.02),S([[767,470],[840,470],[840,528],[856,534],[856,584],[840,590],[840,628],[796,628],[772,616],[765,598]],v,-.03,.016);for(let Mt of[[865,547,882,572],[895,768,912,790]])S(U(...Mt),M,-.036,.02);S(U(889,668,928,800),Kt,-.026,.012);for(let Mt of[1027,1049,1070])S(U(Mt-7,750,Mt+7,803),g,-.024,.01);for(let Mt of[[785,288,820,305],[766,320,812,334],[786,722,806,754],[836,770,884,790]])S(U(...Mt),g,-.024,.01)}u("cover");let yn=new Ue,Le=new Ue,nn=Un(452,424)[1];Le.position.y=-nn,yn.add(yi("speaker",Le));let Xn=[118,325,795,520],Jo=m(Xn,2,f=>{f.fillStyle="#1b1d21",f.fillRect(118,325,677,195),f.fillStyle="#8f8e88",f.beginPath(),[[196,336],[440,334],[440,374],[360,380],[360,464],[326,474],[192,472]].forEach(([S,U],X)=>X?f.lineTo(S,U):f.moveTo(S,U)),f.fill(),f.fillStyle="#b9b2a4",f.beginPath(),[[138,450],[168,452],[174,478],[350,482],[356,498],[350,512],[176,510],[150,500],[140,480]].forEach(([S,U],X)=>X?f.lineTo(S,U):f.moveTo(S,U)),f.fill();for(let[S,U,X]of[[136,358,17],[428,350,17],[738,350,17],[148,490,17],[342,502,17],[738,498,17],[550,455,14],[732,394,7],[730,434,11]])f.fillStyle="#101115",f.beginPath(),f.arc(S,U,X,0,7),f.fill(),f.strokeStyle="#46474c",f.lineWidth=2,f.stroke();f.fillStyle="#e4e6e8",f.beginPath(),f.roundRect(586,360,112,54,4),f.fill(),E(f,592,368,38,17,"#15171b"),E(f,496,364,38,13,"#7d828b"),b(f,"AAC 2108",468,424,12,"#a2a4aa",500),b(f,"IMEI1",638,378,10,"#212226"),b(f,"\u2022\u2022\u2022\u2022\u2022\u2022\u2022",638,391,9,"#212226"),b(f,"\u2022\u2022\u2022\u2022\u2022\u2022\u2022",638,403,9,"#212226")});o(Le,hn(Nt([[124,336],[440,330],[750,330],[772,350],[780,420],[772,500],[740,512],[150,512],[128,480]],Un,.044,.009),Un,Xn),r({map:Jo,roughness:.5,metalness:.15,bumpMap:l,bumpScale:.6}),0,0,.206),o(Le,hn(Nt([[226,312],[376,312],[370,316],[360,440],[330,470],[215,468],[192,440],[192,350]],Un,.02,.004),Un,[190,188,408,472]),P,0,0,.26);let _c=new Ue,xh=Un(226,314)[1];_c.position.set(0,xh,.27),Le.add(_c),o(_c,hn(Nt([[242,190],[404,190],[404,300],[376,314],[226,314]],Un,.02,.004),Un,[190,188,408,472]),P,0,-xh,-.01),K(Le,[[136,358,F],[428,350,F],[738,350,F],[148,490],[342,502],[550,455,F],[738,498,F]],Un,.27,.115,.46);let Ys=(f,S,U,X)=>o(Le,Nt(f,Un,X,.003),S,0,0,U+.256);Ys([[131,347],[746,341],[768,362],[769,490],[741,504],[155,504],[137,481]],v,-.066,.015),Ys([[171,349],[379,349],[394,374],[408,374],[408,461],[359,461],[333,489],[187,489],[172,467]],g,-.089,.024),Ys(we(701,369,738,471),x,-.086,.02);let vd=[79,131].map(f=>ce(239,f));for(let[f,S]of vd)o(Le,new Fe(.32,.133,.246),v,f,S,.055),o(Le,new Fe(.36,.136,.035),M,f,S,-.085);o(Le,Nt(we(177,355,332,480),Un,.24,.018),x,0,0,-.082),Ys(we(250,350,319,376),g,-.347,.009),Ys(we(446,366,689,482),Kt,-.08,.016),Ys(we(703,374,737,466),g,-.095,.011);for(let[f,S]of[[146,358],[428,350],[738,350],[148,490],[342,497],[738,489],[550,455]])o(Le,new $e(.139,.139,.041,16).rotateX(Math.PI/2),x,...Un(f,S),.17),o(Le,new $e(.089,.089,.042,16).rotateX(Math.PI/2),v,...Un(f,S),.165);let yd=o(Le,new dn(.64,.24),r({map:n(128,48,f=>{f.fillStyle="#202229",f.fillRect(0,0,128,48),b(f,"h K8",23,39,40,"#cdcaba",600)})}),...Un(613,378),.203);yd.rotation.y=Math.PI;let[vc,yc]=Un(755,343);o(Le,new Fe(.115,.146,.116),Kt,vc,yc,.126),o(Le,new $e(.049,.049,.083,12),g,vc,yc+.074,.126);let Md=new k(...Bt,.19),Hn=new k,Mc=new ji([Md,new k(...de,.19),new k,new k,new k,new k,Hn]),Zo=48,$o=6,Sc=new dn(1,1,$o,Zo),_h=o(i,Sc,r({color:2764342,roughness:.42}));_h.frustumCulled=!1,_h.userData.part="coaxBlack";let vh=Sc.attributes.position,yh=Sc.attributes.normal,Mh=new k,Ko=new k,os=new k,bc=new k,Sh=new k,bh,Ch,Th,wh;function Ah(f){let S=i.position.x-t.position.x,U=t.position.y-i.position.y,X=(i.position.z-t.position.z)/i.scale.z;if(wh===f&&bh===S&&Ch===U&&Th===X)return;Ch=U,Th=X,bh=S,wh=f,yn.position.set(0,nn,.25+.19*f-.33*(1-f)),yn.updateMatrix(),Hn.set(vc,yc-nn+.101,.126).applyMatrix4(yn.matrix),Hn.x+=S,Hn.y+=U,Hn.z+=X;let H=Mc.points,rt=.12*f;H[2].set(3.57+.12*S,3,.267+.12*(Hn.z-.376)),H[3].set(3.59+.55*S+rt,.5*(Hn.y+3),.267+.55*(Hn.z-.376)),H[4].set(Hn.x+.3*(1-f)-.6*f,Hn.y+.94,Hn.z-.109*(1-f)-.09*f),H[5].set(Hn.x+.26*(1-f)-.12*f,Hn.y+.32,Hn.z-.058*(1-f));for(let mt=0;mt<=Zo;mt++){Mc.getPoint(mt/Zo,Mh),Mc.getTangent(mt/Zo,Ko),bc.set(Ko.y,-Ko.x,0).normalize(),Sh.crossVectors(bc,Ko);for(let ot=0;ot<=$o;ot++){let xt=2*Math.PI*ot/$o,Ot=mt*($o+1)+ot;os.copy(bc).multiplyScalar(Math.cos(xt)).addScaledVector(Sh,Math.sin(xt)),yh.setXYZ(Ot,os.x,os.y,os.z),os.multiplyScalar(.032).add(Mh),vh.setXYZ(Ot,os.x,os.y,os.z)}}vh.needsUpdate=yh.needsUpdate=!0}Ah(0),u("speaker"),En.userData.part="displayCable",yn.userData.part="speaker",Mi(i,[x,g,M,v,Kt,St,Be,R],ie),Mi(En,[x,g,M,v,Kt]),i.add(En),Mi(t,[x,g,v,M,R,Kt]),Mi(Le,[x,g,v,M,Kt]),t.add(yn),Mi(e,[x,g,v,M]);let Qo=new Ue;Qo.visible=!1,e.add(Qo);{let f=(H,rt)=>[-3.52+(480-rt)/243,3.4-(H-332)/243],S=(H,rt,mt)=>{o(Qo,H,rt,0,0,mt).userData.part="volumeFlat"},U=r({color:2895668,roughness:.5,metalness:.25}),X=r({color:3817029,roughness:.5,metalness:.3});S(Nt([[12,171],[53,170],[58,160],[60,149],[66,147],[116,146],[122,140],[124,121],[472,120],[484,126],[489,138],[489,182],[497,189],[684,190],[698,196],[706,210],[706,452],[701,462],[690,466],[603,466],[599,474],[598,494],[590,499],[580,500],[568,505],[454,505],[446,498],[434,497],[430,490],[429,471],[244,470],[234,475],[231,484],[230,502],[222,508],[92,508],[83,501],[81,450],[90,442],[430,440],[648,438],[655,432],[655,250],[648,240],[464,239],[450,232],[442,218],[440,180],[432,172],[172,171],[162,180],[160,242],[153,250],[15,251],[7,243],[6,180]],f,.02,.004),U,0),S(Nt([[134,160],[146,148],[440,148],[452,156],[466,206],[476,216],[668,217],[680,228],[680,430],[676,430],[676,230],[666,221],[474,220],[462,208],[448,160],[438,152],[148,152],[138,162]],f,.003,0),X,.02);for(let[H,rt,mt,ot]of[[17,178,61,210],[105,178,149,208],[105,212,149,243]])S(Nt(we(H,rt,mt,ot),f,.008,.001),M,.02);for(let H of[148,515]){S(Nt(we(H-40,454,H+40,505),f,.024,.004),v,.02),S(Nt([[H-31,462],[H-26,458],[H+26,458],[H+31,462],[H+31,498],[H+26,502],[H-26,502],[H-31,498]],f,.012,.005),g,.042);for(let rt of[-1,1])S(Nt(we(H+rt*46-6,458,H+rt*46+6,497),f,.014,.003),g,.02);S(new $e(.04,.043,.012,28).rotateX(Math.PI/2).translate(...f(H,480),.06),v,0)}}let Gr=(f,S,U,X)=>[...f(S,U),X],jo=(f,S)=>[(f-357.1)*D,(275.5-S)*D],Eh=(f,S)=>jo(595.275-f,S+1.931);function Sd(){let f=new Ue;o(f,Nt(od,jo,.1,.005,[A(301.31,280.14,6.15),A(407.12,269.55,6.15)]),v);let S=[];for(let[U,X,H,rt,mt,,ot]of hh){let[xt,Ot]=(ot>0?jo:Eh)(X,H),Et=ot>0?.104:-.004,kt=rt*D,Gt=mt*D;if(/^(J|FL)/.test(U))for(let Wt of[-1,1])S.push([xt,Ot,Et,Math.hypot(kt,Gt),.007,.006,9998204,Wt*Math.atan2(Gt,kt)]);else for(let Wt of[-1,1])S.push(kt>Gt?[xt+Wt*kt*.31,Ot,Et,kt*.24,Gt*.79,.008,12168588,0]:[xt,Ot+Wt*Gt*.31,Et,kt*.79,Gt*.24,.008,12168588,0])}return O(f,new Fe(1,1,1),S),f}let Rh=new Map,ta=new Map,ea=(f,S,U,X,H)=>{for(let rt of f){let[mt,ot,xt,Ot,Et,kt]=rt,[Gt,Wt]=X(ot,xt),xe={x:Gt,y:Wt,w:Ot*D,h:Et*D,turn:-U*kt*Math.PI/180,side:U,board:S,row:rt,marks:H,unfitted:gt.has(mt)||S==="option"||pc.includes(rt)&&!/^SH|^K/.test(mt),standalone:!gt.has(mt)&&S!=="option"&&!pc.includes(rt)};if(Rh.set(mt,xe),/^(SH|K)/.test(mt))continue;let Mt=S+U;ta.has(Mt)||ta.set(Mt,[]),ta.get(Mt).push(xe)}};for(let f of[1,-1]){let S=f===1,U=S?W:Z,X=S?ah:oh;ea(S?Nr:Wo,"main",f,U,X),ea(pc.filter(H=>H[6]===f),"main",f,U,X),ea(S?fc:dc,"antenna",f,S?et:it,X),ea(hh.filter(H=>H[6]===f),"option",f,S?jo:Eh,X)}let Ph=f=>Rh.get(f),bd=f=>{let S=Ph(f);if(!S?.standalone)return null;let[,U,X,H,rt]=S.row,mt=new Ue,ot=S.marks.filter(xt=>Math.abs(xt[0]-U)<H/2+1&&Math.abs(xt[1]-X)<rt/2+1).map(xt=>[xt[0]-U,xt[1]-X,xt[2],xt[3]]);return fe(mt,[[f,0,0,H,rt,0]],(xt,Ot)=>[xt*D,-Ot*D],1,0,[],ot),mt},Ih=(f,S,U,X=0,H="main")=>{let rt=null,mt=1/0,ot=null,xt=X;for(let Ot of ta.get(H+U)){let Et=Math.cos(Ot.turn),kt=Math.sin(Ot.turn),Gt=f-Ot.x,Wt=S-Ot.y,xe=Math.abs(Gt*Et+Wt*kt)-Ot.w/2,Mt=Math.abs(Wt*Et-Gt*kt)-Ot.h/2;xe<.012&&Mt<.012&&Ot.w*Ot.h<mt&&(rt=Ot.row[0],mt=Ot.w*Ot.h);let ve=Math.hypot(Math.max(0,xe),Math.max(0,Mt));ve<xt&&(ot=Ot.row[0],xt=ve)}return rt??ot};return{tray:ie,poseSpeaker:Ah,component:bd,place:Ph,hit:Ih,hitAntenna:(f,S,U,X)=>Ih(f,S,U,X,"antenna"),makeOption:Sd,volumeFlat:Qo,points:{soc:[i,...Gr(Z,325.66,482.51,-.134)],battery:[i,-1.2,-4.7,.26],motor:[i,...Gr(Sn,557,558,.32)],sim:[ie,0,-.9,.1],antenna:[e,...Gr(Sn,132,617,.15)],usb:[i,...Gr(Sn,497,700,.32)],speaker:[Le,...Gr(Un,280,400,-.1)]}}}function dd(i,{canvasTexture:t,standard:e,physical:n,add:s}){let r=[306,14,578,588],o=(L,nt)=>[(L-442)/37.6,(301-nt)/36.3],a=t(1088,2296,L=>{L.scale(4,4),L.translate(-306,-14),L.fillStyle="#17181b",L.fillRect(306,14,272,574),L.fillStyle="#6a6a68",L.beginPath(),L.moveTo(328,38),L.lineTo(552,38),L.lineTo(552,470),L.lineTo(500,482),L.lineTo(392,482),L.lineTo(328,470),L.closePath(),L.fill();let nt=9,gt=()=>(nt=nt*16807%2147483647)/2147483647;for(let pt=0;pt<5200;pt++){let Dt=84+gt()*44|0;L.fillStyle=`rgba(${Dt},${Dt},${Dt-2},.35)`,L.fillRect(328+gt()*222,38+gt()*430,1.4,1.4)}L.strokeStyle="#77777533",L.lineWidth=1,L.beginPath(),L.moveTo(432,90),L.lineTo(429,352),L.quadraticCurveTo(448,420,468,384),L.stroke()}),l=(L,nt,gt)=>Array.from({length:8},(pt,Dt)=>[L+Math.cos(gt+Dt/7*Math.PI/2)*34,nt+Math.sin(gt+Dt/7*Math.PI/2)*34]),c=Nt([...l(544,48,-Math.PI/2),...l(544,554,0),...l(340,554,Math.PI/2),...l(340,48,Math.PI)],o,.012,0);hn(c,o,r);let h=new Ue;h.rotation.y=Math.PI,h.position.z=.27,i.add(h);let u=new Ue;u.scale.z=.4,u.position.z=.005,h.add(u),s(h,c,e({map:a,roughness:.62,metalness:.2,studio:.5}));let p=(L,nt)=>o(302.5+L*.275,360+nt*.275),d=(L,nt,gt,pt)=>[[L,nt],[gt,nt],[gt,pt],[L,pt]],m=(L,nt,gt,pt,Dt=.004,ue=[])=>s(u,Nt(L,p,nt,Dt,ue),gt,0,0,pt),y=[50,270,960,830],g=t(1820,1120,L=>{L.scale(2,2),L.translate(-50,-270),L.fillStyle="#cf8a2b",L.fillRect(50,270,910,560),L.lineWidth=2.2,L.strokeStyle="#b06f1b";for(let nt=0;nt<9;nt++)L.beginPath(),L.moveTo(66+nt*5,740),L.lineTo(66+nt*5,430-nt*6),L.lineTo(120+nt*6,380-nt*4),L.stroke(),L.beginPath(),L.moveTo(340,436+nt*6),L.lineTo(690,432+nt*6),L.lineTo(760+nt*8,500+nt*3),L.lineTo(812+nt*8,640),L.stroke();for(let[nt,gt]of[[118,304],[140,304],[162,304],[205,304],[228,304],[250,304],[120,330],[250,330],[120,356],[250,356],[303,370]])L.beginPath(),L.arc(nt,gt,6,0,7),L.fillStyle="#e4b968",L.fill(),L.strokeStyle="#8d5a17",L.stroke();L.fillStyle="#e7c98a",L.fillRect(875,462,38,36),L.strokeStyle="#f3e3c0",L.lineWidth=2.5;for(let nt of[[[110,550],[110,510],[200,510]],[[360,492],[368,492],[368,458],[488,458],[488,490],[660,490]],[[905,508],[940,522],[940,600]]])L.beginPath(),nt.forEach(([gt,pt],Dt)=>Dt?L.lineTo(gt,pt):L.moveTo(gt,pt)),L.stroke();L.fillStyle="#6d6a4e";for(let nt of[[138,372,80,106],[214,405,84,72],[76,576,82,112],[818,530,112,32]])L.fillRect(...nt)}),x=n({map:g,roughness:.45,metalness:.2,clearcoat:.5}),M=e({color:12169638,roughness:.55,metalness:.85,studio:.5}),R=e({color:1316121,roughness:.5}),v=e({color:12088380,roughness:.4,metalness:.45}),E=e({color:4867638,roughness:.6}),b=e({color:14275782,roughness:.45,metalness:.5}),_=e({color:14858332,roughness:.3,metalness:1});s(u,hn(Nt([[105,285],[322,285],[328,425],[440,440],[560,425],[690,395],[700,325],[915,320],[920,505],[945,520],[945,672],[885,672],[800,640],[795,520],[230,600],[150,680],[115,750],[58,750],[58,350],[100,345]],p,.018,.003),p,y),x,0,0,.012),m([[800,640],[885,668],[955,672],[955,730],[905,760],[880,815],[646,815],[645,792],[745,725]],.016,R,.012),m([[565,430],[738,425],[750,470],[812,498],[800,512],[760,498],[700,466],[535,466]],.01,R,.031,.002);let w=t(420,160,L=>{L.fillStyle="#141519",L.fillRect(0,0,420,160),L.fillStyle="#e6e8ea",L.font='600 44px "Segoe UI", system-ui, sans-serif',L.fillText("REV1",210,98),L.fillText("HW 2012.1.01",24,148)});{let[L,nt]=p(632,472),[gt,pt]=p(737,432);s(u,new dn(gt-L,pt-nt),e({map:w,roughness:.5}),(L+gt)/2,(nt+pt)/2,.044)}m([[118,510],[375,510],[375,465],[480,465],[480,510],[800,510],[800,606],[745,715],[640,790],[640,815],[80,815],[226,602],[226,560],[118,555]],.05,M,.034,.008);for(let[L,nt]of[[634,650],[280,746]])m(d(L-16,nt-17,L+16,nt+17),.012,E,.086,.002);m([[715,328],[900,328],[900,402],[866,446],[756,446],[715,402]],.03,v,.031,.008),m(d(745,338,872,372),.03,v,.058,.008);for(let L of[724,878])m(d(L,334,L+12,396),.008,R,.064,.001);for(let L of[780,840])s(u,new $e(.045,.045,.008,16).rotateX(Math.PI/2),E,...p(L,396),.066);m(d(862,568,934,640),.07,R,.031,.006),m(d(80,682,126,712),.05,R,.031,.005),m([[752,688],[776,684],[770,716],[748,722]],.02,v,.03,.003);let F=[];for(let[L,nt,gt,pt]of[[146,382,4,6],[222,414,4,4],[84,586,4,6],[826,540,7,2]])for(let Dt=0;Dt<gt;Dt++)for(let ue=0;ue<pt;ue++)(Dt*7+ue*3)%5&&F.push([L+8+Dt*17,nt+7+ue*16,(Dt+ue)%3]);{let L=new di(new Fe(.085,.05,.035),e({roughness:.5}),F.length),nt=new cn,gt=new ye;F.forEach(([pt,Dt,ue],re)=>{let[fe,Ce]=p(pt,Dt);nt.position.set(fe,Ce,.049),nt.rotation.z=ue===1?Math.PI/2:0,nt.updateMatrix(),L.setMatrixAt(re,nt.matrix),L.setColorAt(re,gt.setHex([10585191,13617851,2762274][ue]))}),u.add(L)}let I=new Ue,[B,K]=p(952,676),D=(L,nt)=>{let[gt,pt]=p(L,nt);return[gt-B,pt-K]};I.position.set(B,K,.012),h.add(I);let W=new Ue,Z=new Ue,J=D(1016,676)[0];I.add(W,Z);let V=(L,nt,gt,pt,Dt=.003)=>{let ue=L[0][0]>=1014;return s(ue?Z:W,Nt(L,D,nt,Dt),gt,ue?-J:0,0,pt)};V([[945,616],[1016,616],[1016,712],[990,712],[990,732],[945,732]],.014,R,0),V([[1014,612],[1052,604],[1052,744],[1014,712]],.012,e({color:13601323,roughness:.45,metalness:.25}),0);for(let L=0;L<6;L++)V([[1018,624+L*15],[1050,616+L*20],[1050,619+L*20],[1018,627+L*15]],.002,v,.0125,0);let A=t(128,192,L=>{L.fillStyle="#141519",L.fillRect(0,0,128,192),L.fillStyle="#e6e8ea",L.font='600 34px "Segoe UI", system-ui, sans-serif',L.textAlign="center",L.translate(64,96),L.rotate(Math.PI/2),L.fillText("40",-56,-8),L.fillText("2",56,-8),L.fillText("39",-56,34),L.fillText("1",56,34)});{let[L,nt]=D(958,726),[gt,pt]=D(1006,632);s(W,new dn(gt-L,pt-nt),e({map:A,roughness:.5}),(L+gt)/2,(nt+pt)/2,.0148)}V(d(1046,598,1088,750),.02,b,.012),V(d(1053,606,1081,742),.05,R,.03,.005),V(d(1062,616,1072,732),.006,E,.08,.001);for(let L=0;L<20;L++)for(let nt of[1057,1077])V(d(nt-3.2,621.32+L*5.412,nt+3.2,623.85+L*5.412),.006,_,.081,0);for(let L of[W,Z])Mi(L,[R,v,b,E,_]);Mi(u,[R,v,E,M]);let z=mc[0]+D(1067,674)[0]-J-B,Y=mc[1]-p(1067,674)[1],tt=h.position.z-I.position.z+.132*.5+.087,$=-Math.atan2(tt,z),ct=Math.hypot(z,tt),j=-1.26;return I.pose=(L,nt=0)=>{let gt=$+(j-$)*L+(-.3-j)*nt,pt=ct+(J-ct)*L;W.rotation.y=gt,W.scale.x=pt/J,Z.position.set(pt*Math.cos(gt),Y*(1-L),-pt*Math.sin(gt)),Z.rotation.y=-Math.PI+Math.PI/2*L+(Math.PI/2-.3)*nt},I.pose(0),I}function pd(i,{canvasTexture:t,standard:e,physical:n,add:s,place:r}){let o=77,a=()=>(o=o*16807%2147483647)/2147483647,l=(A,z)=>[(A-144)/33.28,8.777-z/34.17],c=(A,z)=>[(A-151)/34.8,8.185-(z-10)/35.3],h=(A,z)=>{A.beginPath(),z.forEach(([Y,tt],$)=>$?A.lineTo(Y,tt):A.moveTo(Y,tt)),A.closePath()},u=(A,z,Y="#a89f93")=>{A.save(),h(A,z),A.clip();let tt=z.map(gt=>gt[0]),$=z.map(gt=>gt[1]),ct=Math.min(...tt),j=Math.min(...$),L=Math.max(...tt)-ct,nt=Math.max(...$)-j;A.fillStyle=Y,A.fillRect(ct,j,L,nt);for(let gt=0;gt<L*nt*1.6;gt++)A.fillStyle=gt%2?"#d8d0c455":"#5e574e55",A.fillRect(ct+a()*L,j+a()*nt,.7,.7);A.restore()},p=(A,z,Y)=>Array.from({length:28},($,ct)=>[A+Math.cos(ct/28*Math.PI*2)*Y,z+Math.sin(ct/28*Math.PI*2)*Y]),d=(A,z,Y,tt,$=4)=>[[A+$,z],[Y-$,z],[Y,z+$],[Y,tt-$],[Y-$,tt],[A+$,tt],[A,tt-$],[A,z+$]],m=new Ue;m.rotation.y=Math.PI,i.add(m);let y=(A,z=.32)=>A.flatMap(([Y,tt],$)=>{let ct=A.at($-1),j=A[($+1)%A.length],L=Math.hypot(ct[0]-Y,ct[1]-tt),nt=Math.hypot(j[0]-Y,j[1]-tt),gt=Math.min(L*z,nt*z,5),pt=[Y+(ct[0]-Y)/L*gt,tt+(ct[1]-tt)/L*gt],Dt=[Y+(j[0]-Y)/nt*gt,tt+(j[1]-tt)/nt*gt];return[0,.33,.67,1].map(ue=>[0,1].map(re=>(1-ue)**2*pt[re]+2*ue*(1-ue)*[Y,tt][re]+ue*ue*Dt[re]))}),g=(A,z)=>[(A-276)/62.5,8.185-(z-58)/62.5],x=(A,z,Y,tt,$,ct=12)=>Array.from({length:ct+1},(j,L)=>{let nt=tt+($-tt)*L/ct;return[A+Math.cos(nt)*Y,z+Math.sin(nt)*Y]}),M=[[118,191],[160,191],[183,350],...x(163,367,20,-.11,Math.PI-.13)],R=t(524*5,579*5,A=>{A.scale(5,5),A.save(),A.beginPath(),A.rect(0,0,262,579),A.clip(),A.translate(-12,-11),A.fillStyle="#b3b5b9",A.fillRect(12,11,262,579);for(let $=0;$<9e3;$++)A.fillStyle=$%2?"#ffffff14":"#00000012",A.fillRect(12+a()*262,11+a()*579,1.6,.7);A.fillStyle="#1b1c1f",A.fillRect(12,11,262,20),A.fillRect(12,11,15,579),A.fillRect(260,11,14,579),A.fillRect(12,574,262,16);for(let $=0;$<46;$++)A.fillStyle=$%3?"#3a3c40":"#c79a45",A.fillRect($%2?19:262,30+a()*530,5,4+a()*9);let z=($,ct=2.4)=>{A.lineJoin="round",A.lineWidth=ct+1.6,A.strokeStyle="#6f727899",A.save(),A.translate(.9,1.2),h(A,$),A.stroke(),A.restore(),A.lineWidth=ct,A.strokeStyle="#dfe1e4",h(A,$),A.stroke()};z(M,2),A.fillStyle="#c3c5cb",h(A,[[76,190],[112,190],[114,380],[164,432],[206,476],[166,496],[76,404]]),A.fill(),z([[76,190],[112,190],[114,380],[206,476],[166,496],[76,404]],1.2),A.fillStyle="#cfd1d6",h(A,[[150,115],[176,115],[196,146],[196,181],[110,181],[110,115]]),A.fill(),z(d(40,98,82,124),1.4),z(d(40,126,84,167),1.4),z(d(232,67,246,92),1),z(d(224,98,246,118),1),u(A,d(47,102,74,121,2),"#c3beb0"),u(A,[[90,112],[97,112],[97,181],[90,181]]),u(A,[[110,107],[204,106],[205,163],[246,163],[240,179],[197,179],[197,146],[177,115],[110,114]]),u(A,d(81,220,110,246,1),"#c9c4b2"),u(A,d(145,504,171,526,2),"#8c867d"),u(A,d(191,503,220,530,1),"#b3ab9d"),u(A,d(242,512,252,550,1),"#aaa294"),u(A,d(42,565,92,574,1),"#8a8171"),A.fillStyle="#985838",h(A,y([[107,99],[145,94],[160,181],[117,181]])),A.fill();let Y=A.createLinearGradient(108,106,160,180);Y.addColorStop(0,"#e4ae90"),Y.addColorStop(.55,"#bd7959"),Y.addColorStop(1,"#da9977"),A.fillStyle=Y,h(A,y([[108,100],[144,95],[159,180],[118,180]])),A.fill(),u(A,[[109,102],[201,102],[201,117],[185,117],[177,110],[109,110]],"#a89f93");for(let $ of[[94,494,237,501],[160,507,208,545],[199,541,234,572],[56,514,92,553]])z(d(...$),1);for(let[$,ct]of[[24,341],[24,361],[24,382],[24,404],[26,443],[26,474]])A.fillStyle="#08090b",A.beginPath(),A.roundRect($,ct,6,13,2),A.fill();A.fillStyle="#f0f1f2",h(A,d(211,126,246,159,2)),A.fill(),A.fillStyle="#16181b";for(let $=0;$<21;$++)for(let ct=0;ct<21;ct++){let j=(nt,gt)=>nt>=0&&nt<7&&gt>=0&&gt<7&&(nt%6===0||gt%6===0||nt>1&&nt<5&&gt>1&&gt<5),L=$<8&&ct<8||$>12&&ct<8||$<8&&ct>12;(j($,ct)||j(20-$,ct)||j($,20-ct)||!L&&a()>.5)&&A.fillRect(217+$*1.1,131+ct*1.1,1.12,1.12)}A.fillStyle="#e9ebee",A.font="600 7px system-ui",A.globalAlpha=.55,A.fillText("K11A  MW2 M4",101,88),A.globalAlpha=1;for(let[$,ct]of[[34,45],[213,34],[253,48],[165,70],[207,65],[92,103],[128,179],[244,181],[134,508],[28,511],[256,508],[102,565],[250,565],[253,105]])A.fillStyle="#d5d7da",A.beginPath(),A.arc($,ct,5,0,7),A.fill(),A.strokeStyle="#7d8085",A.lineWidth=.8,A.stroke(),A.fillStyle="#0c0d0f",A.beginPath(),A.arc($,ct,2.3,0,7),A.fill();A.fillStyle="#121316",h(A,d(163,24,198,60)),A.fill(),h(A,d(187,532,233,571)),A.fill(),h(A,d(126,562,178,582)),A.fill();for(let[$,ct]of[[101,42],[101,55],[34,154],[34,166],[236,36],[254,92],[254,113],[254,160],[24,545]])A.fillStyle="#c4902f",A.fillRect($,ct,8,7);A.restore(),A.save(),A.beginPath(),A.rect(262,0,262,579),A.clip(),A.translate(242,-11),A.fillStyle="#b4b6ba",A.fillRect(20,11,262,579);for(let $=0;$<9e3;$++)A.fillStyle=$%2?"#ffffff12":"#00000010",A.fillRect(20+a()*262,11+a()*579,1.6,.7);let tt=($,ct)=>{for(let[j,L,nt]of[[.7,1.8,"#7a7d8399"],[0,1,"#dcdee1"]])A.save(),A.translate(j,j),A.lineWidth=L,A.strokeStyle=nt,A.lineJoin="round",A.beginPath(),$.forEach(([gt,pt],Dt)=>Dt?A.lineTo(gt,pt):A.moveTo(gt,pt)),ct&&A.closePath(),A.stroke(),A.restore()};tt([[98,442],[101,462],[118,465],[128,472],[160,474],[190,470],[196,462],[198,436],[255,435],[262,445],[262,500]]),tt([[45,474],[92,474],[100,483],[158,483],[160,478],[178,478],[181,486],[200,486],[204,494],[262,494]]),tt([[40,499],[255,499]]),tt(d(90,545,216,557,3),!0),u(A,d(91,533,123,541,1),"#9d968b"),u(A,d(44,536,56,556,2),"#8f887d"),A.fillStyle="#5d6270",A.font="600 8px system-ui",A.textAlign="center",A.save(),A.translate(146,428),A.rotate(Math.PI/2),A.fillText("8  8",0,0),A.restore();for(let[$,ct]of[[45,508],[269,512],[266,562],[119,551],[152,550]])A.fillStyle="#d5d7da",A.beginPath(),A.arc($,ct,4,0,7),A.fill(),A.strokeStyle="#7d8085",A.lineWidth=.8,A.stroke(),A.fillStyle="#0c0d0f",A.beginPath(),A.arc($,ct,1.8,0,7),A.fill();A.restore()}),v=[p(144,43,7),p(221.5,88.5,9),[[47,451],[50,448],[75,448],[83,455],[92,458],[93,480],[90,483],[50,483],[47,480]],[[195,439],[198,437],[245,436],[249,440],[249,461],[246,464],[198,464],[195,461]],[[206,480],[250,480],[252,492],[207,493]],[[42,503],[60,503],[60,515],[54,523],[53,543],[41,546],[39,520]],p(111.5,509,8),[[222,510],[235,510],[236,531],[224,529]],[[173,501],[187,501],[186,508],[175,508]],d(241,505,262,552,1)],E=Nt(d(22,24,266,575,23),l,.049,.005,v);hn(E,l,[12,11,274,590]);{let{position:A,normal:z,uv:Y}=E.attributes;for(let tt=0;tt<A.count;tt++)z.getZ(tt)<-.5?Y.setXY(tt,(393-A.getX(tt)*34.8)/524,1-((8.185-A.getY(tt))*35.3-1)/579):Y.setX(tt,Y.getX(tt)/2)}s(m,E,e({map:R,roughness:.5,metalness:.62,studio:.4}),0,0,-.218);let b=n({color:789776,roughness:.34,metalness:.4,clearcoat:.8,clearcoatRoughness:.1,studio:.16}),_=e({color:12172224,roughness:.45,metalness:.85,studio:.5}),w=e({color:1381914,roughness:.55,metalness:.1}),F=e({color:13208162,roughness:.42,metalness:1,studio:.5});for(let A of[M,[[142,419],[165,441],[142,463],[119,441]]])s(m,Nt(A,l,.008,.001),b,0,0,-.169);let I=(A,z,Y,tt,$=.16,ct=_)=>s(m,Nt([[A,z],[Y,z],[Y,tt],[A,tt]],l,$,.008),ct,0,0,-.17);I(33,186,42,189,.14),I(52.5,186,80,189,.14),I(121,186,245,189,.14),I(27,493,185,497,.137),I(232,493,260,497,.137),I(28,245,31,493),I(260,194,263,493),I(120,24,124,58,.08),I(158,24,161,62,.08),I(124,57,206,60,.08),I(50,48,98,52.5,.12,w),I(50,91,98,95.5,.12,w),I(50,48,54.5,95,.12,w),I(94,48,98.5,95,.12,w),s(m,Nt(d(56,55,93,89,2),l,.03,.006),F,0,0,-.169);for(let A of["J6201","J6202"]){let{x:z,y:Y,w:tt,h:$}=r(A),ct=A==="J6201",j=ct?-.04:-.034;s(m,new Fe(tt+.025,$+.026,.161+j),w,z,Y,(j-.177)/2);for(let L of ct?[-.23,.23]:[.2])for(let nt of ct?[-.4,.4]:[0])s(m,new Fe(ct?.085:.115,.078,.008),F,z+L*tt,Y+nt*$,j-.004)}Mi(m,[_,w,b,F]);let B=(A,z)=>{let[Y,tt]=l(A,z);return[151-Y*34.8,10+(8.185-tt)*35.3]},K=v.map(A=>A.map(([z,Y])=>B(z,Y))),D=new Ue;i.add(D);let W=(A,z,Y=.207,tt=[])=>s(D,Nt(A,c,.008,.001,tt),z,0,0,Y);W([...x(54,52,29,Math.PI,Math.PI*1.5),...x(248,52,29,-Math.PI/2,0),[277,188],[256,188],[256,39],[198,39],[194,54],[188,59],[50,59],[50,252],[25,252]],F,.207,[p(...B(144,43),13)]),W([[198,41],[250,41],[250,399],[52,399],[52,99],[70,98],[78,95],[84,87],[85,61],[145,61],[146,71],[151,76],[156,71],[157,61],[189,61],[196,55]],b,.209);let Z=t(780,260,A=>{A.scale(5,5),A.translate(-82,-500),A.fillStyle="#e8b400",A.fillRect(82,500,156,52),A.fillStyle="#f7efcf";for(let[z,Y]of[[89,[512]],[101,[512]],[95,[523]],[105,[523]],[115,[523]],[125,[523]],[140,[512,521,534]],[161,[512,521,534]],[178,[534]],[192,[534]],[204,[512,520,527,534]],[216,[512,520,527,534]],[227,[512,520,527,534]]])for(let tt of Y)A.beginPath(),A.arc(z,tt,1.9,0,7),A.fill()}),[J,V]=B(111.5,509);s(D,hn(Nt([[82,505],[104,505],[105,516],[122.5,516],[123,504],[172,504],...x(J,V,11,Math.PI*1.2,Math.PI*-.2,14),[198,506],[236,506],[236,539],[210,539],[208,541],[126,541],[126,531],[90,531],[88,520]],c,.008,.001),c,[82,500,238,552]),e({map:Z,roughness:.45,metalness:.3}),0,0,.209),W([[60,544],[89,544],[89,558],[217,558],[217,544],[242,544],[246,556],[262,565],[262,579],[52,579]],b,.209);for(let[A,z]of[[183,568],[200,567]])W(p(A,z,4),F,.218);s(D,Nt(p(...B(144,43),13),c,.02,.004,[p(...B(144,43),7)]),_,0,0,.204),Mi(D,[F,b,_])}var Jm=i=>{let t=i(128,128,e=>{e.clearRect(0,0,128,128),e.fillStyle="rgba(190,205,225,.07)",e.fillRect(0,0,128,128),e.fillStyle="rgba(225,235,250,.2)",e.beginPath(),e.moveTo(22,128),e.lineTo(74,0),e.lineTo(96,0),e.lineTo(44,128),e.fill()});return new ni({map:t,transparent:!0,blending:es,premultipliedAlpha:!0,toneMapped:!1})};function md(i,{canvasTexture:t,standard:e,add:n,grain:s,window:r}){let o=Jm(t),a=new Ue;a.rotation.y=Math.PI,a.position.z=.31,a.scale.z=.16,a.visible=!1,i.add(a);let l=(J,V)=>[(J-309)/75,(625-V)/75],c=(J,V,A,z,Y,tt=8)=>Array.from({length:tt+1},($,ct)=>{let j=Math.PI*(z+(Y-z)*ct/tt);return[J+A*Math.cos(j),V+A*Math.sin(j)]}),h=(J,V,A,z,Y,tt=8)=>[...c(J+Y,V+Y,Y,1,1.5,tt),...c(A-Y,V+Y,Y,1.5,2,tt),...c(A-Y,z-Y,Y,0,.5,tt),...c(J+Y,z-Y,Y,.5,1,tt)],u=(J,V,A=11.5)=>c(J,V,A,0,1.9,19),p=(J,V,A,z,Y=[],tt=.002)=>n(a,Nt(J,l,z,tt,Y),V,0,0,A),d=e({color:1383200,roughness:.75,studio:.2}),m=e({color:1053720,roughness:.56,studio:.32}),y=e({color:11585229,roughness:.52,metalness:.24}),g=t(620,1250,J=>{J.fillStyle="#293335",J.fillRect(0,0,620,1250),J.strokeStyle="#11171b",J.lineWidth=9,J.beginPath(),J.roundRect(48,35,522,1180,39),J.stroke(),J.save(),J.translate(455,550),J.rotate(Math.PI/2),J.font="500 24px monospace",J.fillStyle="#a9bdc4",J.fillText("BN11AM11WH",0,0);let V=23;for(let A=0;A<16;A++)for(let z=0;z<16;z++)V=V*16807%2147483647,V%2&&J.fillRect(215+A*3,-13+z*3,2,2);J.restore(),J.fillStyle="#202629";for(let[A,z,Y,tt]of[[60,56,66,111],[62,1128,79,77],[526,1102,35,56]])J.beginPath(),J.roundRect(A,z,Y,tt,6),J.fill()}),x=(J,V,A)=>{let z=309-r.x*75,Y=625-r.y*75;return h(z-J*37.5,Y-V*37.5,z+J*37.5,Y+V*37.5,A*75,22)},M=x(r.w,r.h,r.r),R=h(42,30,575,1220,55);n(a,hn(Nt(R,l,.009,0,[M]),l,[0,0,620,1250]),e({map:g,roughness:.78,studio:.2})),p(h(39,27,578,1223,58),d,.005,.022,[h(52,41,565,1209,41)],0);let v=[105,181,273,364].map(J=>u(217,J));for(let J of[455,546,637,728,819,910])for(let V of[194,339])v.push(u(V,J));let E=e({color:3161410,roughness:.93,map:s,studio:.15});p([[141,48],[305,48],[305,395],[385,395],[385,922],[137,922],[137,425],[107,425],[107,178],[141,178]],E,.01,.038,v,0),p(we(137,922,481,1071),e({color:5594443,roughness:.81,bumpMap:s,bumpScale:.4}),.01,.033,[194,340,432].map(J=>u(J,1003)),.003),p(h(312,36,554,390,75,22),y,.01,.028,[M],0);let b=new Ue;b.userData.part="cam",a.add(b);let _=(J,V,A,z,Y=[],tt=.002)=>n(b,Nt(J,l,z,tt,Y),V,0,0,A);_(x(2.74,4.25,.915),d,.004,.061,[],0),_(h(412,72,519,352,45),m,.065,.014,[],0);for(let[J,V,A]of[["main",42,!1],["wide",30,!0],["macro",30,!1]]){let[z,Y]=Gi[J],tt=309-z*75,$=625-Y*75,ct=L=>A?u(tt,$,L):h(tt-L,$-L,tt+L,$+L,9),j=V*(A?.7:J==="main"?.55:.53);_(ct(V),E,.08,.018,[u(tt,$,j)],0),n(b,hn(Nt(c(tt,$,j+1,0,2,40),l,.004,0),l,[tt-j,$-j,tt+j,$+j]),o,0,0,.086),_(ct(V+5),m,.078,.086,[ct(V)],.003);for(let L of[-1,1])for(let nt of[-.57,.57]){let gt=V+4,pt=nt*V;_(we(tt+pt-4,$+L*gt-3,tt+pt+4,$+L*gt+3),d,.16,.045),A||_(we(tt+L*gt-3,$+pt-4,tt+L*gt+3,$+pt+4),d,.16,.045)}}let[w,F]=Gi.mic,I=309-w*75,B=625-F*75;_(we(I-12,B-12,I+12,B+12),E,.08,.038,[u(I,B,6)],0);let[K,D]=Gi.flash,W=309-K*75,Z=625-D*75;return _(h(W-20,Z-31,W+20,Z+55,6),m,.065,.04,[h(W-12,Z-24,W+12,Z+46,10)],0),n(b,hn(Nt(h(W-10,Z-21,W+10,Z+21,9),l,.004,0),l,[W-10,Z-21,W+10,Z+21]),o,0,0,.086),_(u(W,Z+33,8),d,.067,.018,[],0),Mi(a,[m,d,y,E]),a}function gd(i,t,e,n,s,r){let l=t/2-1.05,c=e/2-1.05,h=-.31,u=.27,p=(M,R)=>[M,R],d=[],m=(M,R,v,E)=>Array.from({length:26},(b,_)=>{let w=_<13?1:-1,F=(_%13/12-.5)*Math.PI;return[M+w*((v-E)/2+E*.5*Math.cos(F)),R+w*E*.5*Math.sin(F)]}),y=Array.from({length:6},(M,R)=>m(1.17+R*.265,.015,.125,.125)),g=[m(-.055,-.08,1.044,.218),m(-1.962,-.06,1.478,.146),...y],x=[m(3.4,.05,2.136,.244),m(.94,.05,1.468,.246)];for(let M of[-1,1]){let R=(v,E)=>Nt(we(-v,h,v,u),p,.116,.006,E).rotateX(Math.PI/2);d.push(R(l,M<0?g:[]).translate(0,M<0?-e/2+.116:e/2,0)),d.push(R(c,M>0?x:[]).rotateZ(Math.PI/2).translate(M>0?t/2-.116:-t/2,0,0));for(let v of[-1,1]){let E=b=>Array.from({length:17},(_,w)=>[M*(l+b*Math.cos(w*Math.PI/32)),v*(c+b*Math.sin(w*Math.PI/32))]);d.push(Nt([...E(1.05),...E(1.05-.116).reverse()],p,u-h,.006).translate(0,0,h))}}r(i,rh(d),n),r(i,new Fe(1.55,.012,.15),s,1.836,-e/2+.116+.006,.015)}function xd(i,t,{canvasTexture:e,standard:n,physical:s,add:r,slab:o}){let a=new Ue,l=n({color:3487547,roughness:.4,metalness:.9,studio:.8}),c=n({color:1052947,roughness:.7}),h=n({color:12106432,roughness:.36,metalness:1,studio:.6});i.add(a);let u=(d,m,y)=>{let g=r(a,o(.21,m,.1,.13,.045,6),y,t/2+.05,d,.05);g.rotation.y=Math.PI/2};u(3.4,2.1,l);for(let d of[-1,1])r(a,o(.16,.2,.03,.16,.02,2),c,t/2-.13,3.4+d*.75,.12),r(a,o(.1,.3,.03,.1,.02,2),c,t/2-.09,3.4+d*.67,.1);let p=new Set(a.children);u(.94,1.43,s({color:2369323,roughness:.55,metalness:.3,clearcoat:.5,clearcoatRoughness:.3,studio:.7})),r(a,o(.09,1.36,.02,.19,.01,2),h,t/2-.11,.94,.145),r(a,o(.05,.3,.01,.2,.006,1),c,t/2-.165,.94,.15);for(let d of a.children)p.has(d)||(d.userData.part="powerKey");return a}var _d=i=>async t=>{for(let e=0;;e++)try{return await i.loadAsync(t)}catch(n){if(e===2)throw n;await new Promise(s=>setTimeout(s,500*(e+1)))}},Vn=7.64,Qn=16.37;var gc=Gs.clamp,Vi=Gs.lerp,Fr=Gs.smoothstep,ph=7,ss=()=>((ph=ph*16807%2147483647)-1)/2147483646,Hi=(i,t,e,n=new mi)=>{let s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n},Zm=(i,t,e)=>{let n=new mi,s=-i/2,r=-t/2,o=.05;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.absarc(s+i-e,r+e,e,-Math.PI/2,0),n.lineTo(s+i,r+t-e),n.absarc(s+i-e,r+t-e,e,0,Math.PI/2),n.lineTo(s+e,r+t),n.absarc(s+e,r+t-e,e,Math.PI/2,Math.PI),n.lineTo(s,5.75),n.bezierCurveTo(s,5.3,s+o,5.25,s+o,4.8),n.lineTo(s+o,.2),n.bezierCurveTo(s+o,-.25,s,-.3,s,-.75),n.lineTo(s,r+e),n.absarc(s+e,r+e,e,Math.PI,Math.PI*1.5),n},Ws=(i,t,e,n,s,r=5,o,a)=>{let l=(a?Zm:Hi)(i-s*2,t-s*2,Math.max(e-s,.01));o&&l.holes.push(new Ni(Hi(o.w,o.h,o.r).getPoints(14).map(m=>m.set(m.x+o.x,m.y+o.y))));let c=Math.min(s,n/2-.001),h=new ms(l,{depth:n-c*2,bevelEnabled:s>0,bevelSize:s,bevelThickness:c,bevelSegments:r,curveSegments:i<3?i<1?5:14:r>5?40:20});if(h.translate(0,0,c-n),o){let m=h.attributes.position;for(let y=0;y<m.count;y++){let g=m.getX(y)-o.x,x=m.getY(y)-o.y,M=Math.abs(g)-o.w/2+o.r,R=Math.abs(x)-o.h/2+o.r;if(!(Math.abs(g)>o.w/2||Math.abs(x)>o.h/2))if(M>0&&R>0){let v=Math.hypot(M,R);v<o.r&&m.setXY(y,o.x+Math.sign(g)*(o.w/2-o.r+M/v*o.r),o.y+Math.sign(x)*(o.h/2-o.r+R/v*o.r))}else M>R?m.setX(y,o.x+Math.sign(g)*o.w/2):m.setY(y,o.y+Math.sign(x)*o.h/2)}}if(r<4)return h;let u=Zf(h,.75),p=u.attributes.position,d=u.attributes.normal;for(let m=0;m<p.count;m+=3){let y=p.getZ(m);if(Math.abs(p.getZ(m+1)-y)<1e-5&&Math.abs(p.getZ(m+2)-y)<1e-5)for(let g=0;g<3;g++)d.setXYZ(m+g,0,0,y>-n/2?1:-1)}return u},Si=(i,t,e)=>{let n=document.createElement("canvas"),s=innerWidth<860&&Math.max(i,t)>700?.5:1;n.width=Math.round(i*s),n.height=Math.round(t*s);let r=n.getContext("2d",{willReadFrequently:!0});r.scale(s,s),e(r,i,t);let o=new co(n);return o.colorSpace=Tn,o.anisotropy=8,o},an=(i,t,e,n=0,s=0,r=0)=>{let o=new gn(t,e);return o.position.set(n,s,r),i.add(o),o};function $m(i){let t=new _r;t.background=new ye(131846);let e=(r,o,a,l,c,h,u,p=.5)=>{an(t,new dn(r,o),new zn({side:An,transparent:!0,blending:Fs,depthWrite:!1,uniforms:{c:{value:new ye(a).multiplyScalar(l)},s:{value:p}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 c; uniform float s; void main(){ vec2 d = smoothstep(vec2(0.), vec2(s), min(v, 1. - v)); gl_FragColor = vec4(c * d.x * d.y, 1.); }"}),c,h,u).lookAt(0,0,0)};e(7,34,15988479,12.24,-20,3,1),e(4,34,16777215,23.4,20,4,-3),e(30,9,16777215,9.36,0,22,2),e(9,26,16767446,11.52,13,-4,-18),e(8,26,13228287,10.8,-14,5,-18),e(12,44,15331071,3.2,-15,6,19,1),e(16,12,16771556,1.5,12,-12,20,1),e(9,9,16777215,3.4,8,15,18,1);let n=new Lr(i),s=n.fromScene(t,.025).texture;return n.dispose(),s}var Km=`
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
  return c; }`,Qm=i=>{let t={value:+(i.userData.studio??1)};return i.onBeforeCompile=e=>{e.uniforms.STUDIO=t,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float STUDIO;
`+Km).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float sf = pow(1. - saturate(dot(geometryNormal, geometryViewDir)), 5.);
        reflectedLight.directSpecular += studio(reflect(-geometryViewDir, geometryNormal), geometryPosition, material.roughness) * mix(material.specularColorBlended, vec3(1.), sf * (1. - material.roughness)) * STUDIO;
        #ifdef USE_CLEARCOAT
          float cf = pow(1. - saturate(dot(geometryClearcoatNormal, geometryViewDir)), 5.);
          clearcoatSpecularDirect += studio(reflect(-geometryViewDir, geometryClearcoatNormal), geometryPosition, material.clearcoatRoughness) * mix(.045, 1., cf) * STUDIO;
        #endif
      }`)},i.customProgramCacheKey=()=>"lit",i},jm=()=>new zn({uniforms:{from:{value:null},to:{value:null},mixing:{value:0},power:{value:1}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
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
      float hole = length((v - vec2(.5, .9775)) * vec2(${(Vn-.58).toFixed(3)}, ${(Qn-.66).toFixed(3)}));
      c *= smoothstep(.135, .15, hole);
      gl_FragColor = vec4(c * power, 1.);
      #include <colorspace_fragment>
    }`});function t5(i,t){let e=new Ue,n={},s=(O,{studio:lt,...st})=>{let yt=new O({envMap:i,...st});return lt&&(yt.userData.studio=lt),Qm(yt)},r=O=>s(Co,O),o=O=>s(ts,O),a=(O,lt,st)=>{let yt=Si(O,O,lt);return yt.colorSpace="",yt.wrapS=yt.wrapT=ds,yt.repeat.set(st,st),yt},l=a(256,O=>{let lt=O.createImageData(256,256);for(let st=0;st<65536;st++){let yt=118+ss()*26;lt.data.set([yt,yt,yt,255],st*4)}O.putImageData(lt,0,0)},2.2),c=a(512,O=>{O.fillStyle="#8c8c8c",O.fillRect(0,0,512,512);for(let lt=0;lt<2600;lt++){let st=110+ss()*70|0;O.fillStyle=`rgba(${st},${st},${st},.35)`,O.fillRect(ss()*512,ss()*512,30+ss()*190,.8)}},.6),h=r({color:658449,roughness:.2,metalness:.35,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.8,studio:.6}),u=r({color:460810,roughness:1,specularIntensity:0,metalness:0,clearcoat:1,clearcoatRoughness:.008,envMapIntensity:.9,studio:1}),p=o({color:3816254,roughness:.34,metalness:1,envMapIntensity:.9,studio:.8}),d=o({color:2303533,roughness:.36,metalness:1,envMapIntensity:1.3}),m=o({color:14212582,roughness:.12,metalness:1,envMapIntensity:1.3}),y=o({color:724242,roughness:.75,metalness:.1}),g=O=>{let lt=n[O]=new Ue;return e.add(lt),lt},x=g("front");an(x,Ws(Vn-.06,Qn-.06,1,.12,.05,4),h,0,0,.39);let M=Vn-.58,R=Qn-.66,v=new Fi(Hi(M,R,.74),20),E=v.attributes.position,b=v.attributes.uv;for(let O=0;O<E.count;O++)b.setXY(O,E.getX(O)/M+.5,E.getY(O)/R+.5);let _=jm();an(x,v,_,0,-.02,.393),an(x,new Fi(Hi(Vn-.2,Qn-.2,.92),20),r({color:0,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.02,studio:.16,blending:Fs,transparent:!0,depthWrite:!1,envMapIntensity:.07}),0,0,.396),an(x,new pi(.085,24),r({color:66e4,roughness:.05,clearcoat:1,iridescence:1}),0,R*.4775-.02,.3965),an(x,Ws(2.5,.05,.025,.01,0),d,0,Qn/2-.13,.397),n.panelTail=dd(x,{canvasTexture:Si,standard:o,physical:r,add:an});let w=g("frame");gd(w,Vn,Qn,p,y,an),n.keys=xd(w,Vn,{canvasTexture:Si,standard:o,physical:r,add:an,slab:Ws});for(let O of[Qn/2-2.1,-Qn/2+2.1])for(let lt of[-1,1])an(w,new Fe(.02,.1,.4),y,lt*(Vn/2-.003),O,.05);let F=g("inside"),I=g("cover"),B=n.seat=new Ue;F.rotation.y=I.rotation.y=B.rotation.y=Math.PI,B.position.z=.1,w.add(B);let{points:K,tray:D,poseSpeaker:W,component:Z,place:J,hit:V,hitAntenna:A,makeOption:z,volumeFlat:Y}=fd(F,I,B,{canvasTexture:Si,physical:r,standard:o,add:an,slab:Ws,grain:l,brushed:c,art:t});pd(w,{canvasTexture:Si,standard:o,physical:r,add:an,place:J}),F.scale.z=I.scale.z=B.scale.z=.5;let tt=g("back");tt.rotation.y=Math.PI;let $={x:-1.715,y:5.454,w:2.8,h:4.31,r:.945};an(tt,Ws(Vn-.05,Qn-.05,1.02,.08,.063,10,$,!0),u,0,0,.39),an(tt,new dn(Vn,Qn),o({map:t.back,transparent:!0,depthWrite:!1,roughness:.3,metalness:.35,color:16777215,emissive:2764083,emissiveMap:t.back,polygonOffset:!0,polygonOffsetFactor:-2}),0,0,.3925),n.liner=md(tt,{canvasTexture:Si,standard:o,add:an,grain:l,window:$});let ct=new Ue;ct.position.set($.x,$.y,.385),tt.add(ct),n.cam=yi("cameraBlock",ct);let j=(O,lt)=>[(O-274.5)/120.4,(345-lt)/120.4],L=O=>[Gi[O][0]-ct.position.x,Gi[O][1]-ct.position.y],nt=(O,lt)=>Si(64,512,(st,yt,_t)=>{let Zt=st.createLinearGradient(0,0,yt*.6,_t);Zt.addColorStop(0,O),Zt.addColorStop(.42,lt),Zt.addColorStop(1,lt),st.fillStyle=Zt,st.fillRect(0,0,yt,_t)}),gt=(O,lt,st)=>{let yt=O.attributes.position;for(let _t=0;_t<yt.count;_t++)O.attributes.uv.setXY(_t,yt.getX(_t)/lt+.5,yt.getY(_t)/st+.5);return O},pt=(O,lt)=>r({map:O,roughness:1,specularIntensity:0,clearcoat:1,clearcoatRoughness:.008,envMapIntensity:.7,studio:lt}),Dt=(O,lt,st,yt,_t)=>{let Zt=Hi(O,lt,st);return Zt.holes.push(Hi(O-yt*2,lt-yt*2,st-yt)),new gn(new Fi(Zt,48),o({color:_t,roughness:.3,metalness:1,studio:.7}))},ue=(O,lt,st,yt,_t,Zt,Xt,Se,jt,pe,G)=>{an(ct,gt(Ws(O,lt,st,yt,_t,8),O,lt),pt(Zt,pe),Xt,Se,jt);let Ge=Dt(O-_t*.7,lt-_t*.7,st-_t*.35,.026,G);Ge.position.set(Xt,Se,jt+.0012),ct.add(Ge)};ue(2.77,4.28,.93,.148,.03,nt("#33353a","#0a0b0d"),0,0,.075,.3,7040628),ue(1.71,4.04,.855,.1,.04,nt("#2c2e32","#070809"),...j(231,343.5),.15,.14,7040628);let re=Si(128,1024,(O,lt,st)=>{O.translate(lt/2,st/2),O.rotate(-Math.PI/2),O.textBaseline="middle",O.fillStyle="#eceef1",O.save(),O.translate(-500,0),O.scale(1.22,1),O.font='700 66px "Segoe UI", Roboto, system-ui, sans-serif',O.fillText("48MP",0,0),O.restore(),O.font='400 66px "Segoe UI", Roboto, system-ui, sans-serif',O.fillText("AI TRIPLE CAMERA",-215,0,700)});an(ct,new dn(.262,2.1),new ni({map:re,transparent:!0}),...j(388,409),.077),an(ct,new Fi(Hi(.3,.88,.15),24),new ni({color:131587}),L("flash")[0],L("flash")[1]-.13,.0765),n.flash=an(ct,gt(new Fi(Hi(.2,.53,.1),24),.2,.53),new ni({map:Si(96,256,(O,lt,st)=>{O.fillStyle="#e4dccb",O.fillRect(0,0,lt,st);let yt=O.createRadialGradient(lt/2,st*.52,2,lt/2,st*.52,st*.36);yt.addColorStop(0,"#ffc266"),yt.addColorStop(.45,"#f0c98b"),yt.addColorStop(1,"#e8e1d200"),O.fillStyle=yt,O.fillRect(0,0,lt,st),O.strokeStyle="#a8987a66",O.lineWidth=2;for(let _t=1;_t<14;_t++)O.beginPath(),O.arc(lt/2,st*.52,_t*9,0,7),O.stroke()})}),...L("flash"),.0772);let fe=(O,lt,st,yt=!1)=>{let _t=new Ue;_t.position.set(...L(O),.151),ct.add(_t);let Zt=Si(O==="wide"?192:448,O==="wide"?192:448,(Xt,Se)=>{let jt=Se/2,pe=(G,Ge,Tt)=>{let Kt=Xt.createLinearGradient(jt-G*jt*.6,jt-G*jt*.8,jt+G*jt*.6,jt+G*jt*.8);Kt.addColorStop(0,Ge),Kt.addColorStop(.52,Tt),Kt.addColorStop(1,Ge),Xt.beginPath(),Xt.arc(jt,jt,G*jt,0,Math.PI*2),Xt.fillStyle=Kt,Xt.fill()};pe(1,"#4b4c50","#16171a"),pe(.95,"#0c0c0e","#030405"),pe(st*1.9,"#404145","#16171a"),pe(st*1.64,"#101113","#020203"),pe(st*1.38,"#232529","#08090a"),pe(st*1.17,"#030406","#090a0b"),fh(Xt,jt,jt,st*jt)});return an(_t,new pi(lt,80),pt(Zt,.045),0,0,.002),yt&&an(_t,new Mo(lt-.036,lt,96),o({color:15922165,roughness:.28,metalness:.9,envMapIntensity:1.4,emissive:10132898,emissiveIntensity:.52}),0,0,.004),_t};n.main=fe("main",.71,.29,!0),n.wide=fe("wide",.27,.48),n.macro=fe("macro",.699,.26);let Ce=new Ue;return Ce.position.set(...L("mic"),.151),ct.add(Ce),an(Ce,new pi(.262,64),pt(Si(384,384,(O,lt)=>{let st=lt/2;O.fillStyle="#0b0c0e",O.fillRect(0,0,lt,lt);let yt=O.createLinearGradient(0,0,lt,lt);yt.addColorStop(0,"#34363a"),yt.addColorStop(1,"#0a0b0c"),O.fillStyle=yt,O.beginPath(),O.arc(st,st,st,0,7),O.fill(),O.fillStyle="#0c0d0f",O.beginPath(),O.arc(st,st,st*.94,0,7),O.fill(),O.strokeStyle="#26282c",O.lineWidth=5,O.beginPath(),O.arc(st,st,st*.6,0,7),O.stroke(),O.save(),O.beginPath(),O.arc(st,st,st*.52,0,7),O.clip(),O.fillStyle="#85888d",O.fillRect(0,0,lt,lt),O.fillStyle="#050506";for(let _t=0;_t<24;_t++)for(let Zt=0;Zt<27;Zt++)O.beginPath(),O.arc(_t*17+Zt%2*8.5,Zt*15,6.6,0,7),O.fill();O.restore()}),.2),0,0,.002),n.tray=D,n.spread=(O,lt=1)=>{let st=(jt,pe)=>Fr(O,jt,pe),yt=st(.06,.86),_t=st(.32,.94),Zt=st(.34,1),Xt=st(.36,1),Se=st(.5,1);for(let[jt,pe,G]of[["front",_t,Se],["frame",_t,Se],["inside",_t,Xt],["cover",yt,Xt],["back",yt,Xt]]){let[Ge,Tt,Kt]=Hs.layers[jt];n[jt].position.set(Ge*lt*G,Tt*G,Kt*pe)}n.cover.position.z-=.165*(1-Zt),n.inside.scale.z=n.cover.scale.z=n.seat.scale.z=.5+.5*Zt,n.keys.position.x=st(.35,.95)*1.15,n.tray.position.y=ld(D).y-2.12*st(.04,.2),n.back.rotation.y=Math.PI-.2*Xt,n.liner.visible=n.panelTail.visible=O>.002,n.panelTail.pose(st(.2,.34),st(.6,.94)),W(Zt)},{phone:e,parts:n,display:_,poseSpeaker:W,component:Z,place:J,hit:V,hitAntenna:A,makeOption:z,volumeFlat:Y,points:{...K,volume:[n.keys,Vn/2+.1,3.4,0],finger:[n.keys,Vn/2+.1,.94,0],panel:[x,Vn/2-.5,6.2,.2],main:[ct,...L("main"),.17],wide:[ct,...L("wide"),.17],macro:[ct,...L("macro"),.17],mic:[ct,...L("mic"),.17]}}}var e5=i=>{let t=new tn,e=new Float32Array(i*3),n=new Float32Array(i);ph=5;for(let o=0;o<i;o++)e[o*3]=(ss()-.5)*62,e[o*3+1]=(ss()-.5)*34,e[o*3+2]=(ss()-.6)*36,n[o]=ss();t.setAttribute("position",new wn(e,3)),t.setAttribute("k",new wn(n,1));let s=new zn({transparent:!0,depthWrite:!1,blending:Fs,uniforms:{time:{value:0},heat:{value:0},size:{value:1}},vertexShader:`attribute float k; uniform float time, heat, size; varying float o; varying float w; void main(){ vec3 p = position; float t = time * (.25 + k * .5) * (1. + heat * 1.6);
      p.y = mod(p.y + t + 17., 34.) - 17.; p.x += sin(time * .22 + k * 40.) * 1.4; p.z += cos(time * .17 + k * 23.); vec4 q = modelViewMatrix * vec4(p,1.);
      o = (.22 + .78 * pow(.5 + .5 * sin(time * (.6 + k) + k * 90.), 2.)) * smoothstep(17., 11., abs(p.y)); w = k; gl_PointSize = size * (18. + 46. * k * k) * (1. + heat * .5) / -q.z * 2.2; gl_Position = projectionMatrix * q; }`,fragmentShader:`uniform float heat; varying float o, w; void main(){ float d = length(gl_PointCoord - .5); float a = smoothstep(.5, 0., d); a = a * a * a + smoothstep(.12, 0., d) * .6;
      vec3 c = mix(mix(vec3(.62,.7,.9), vec3(1.,.42,.44), step(.45, w)), vec3(1.,.5,.26), heat * .75); gl_FragColor = vec4(c, a * o * (.22 + heat * .3)); }`}),r=new ao(t,s);return r.frustumCulled=!1,r},n5=()=>new gn(new dn(64,64),new zn({transparent:!0,depthWrite:!1,uniforms:{color:{value:new ye(16734819)},power:{value:.3}},vertexShader:"varying vec2 v; void main(){ v = uv - .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"varying vec2 v; uniform vec3 color; uniform float power; float h(vec2 p){ return fract(sin(dot(p, vec2(12.98,78.23))) * 43758.5); } void main(){ float d = length(v) * 2.; float a = pow(max(1. - d, 0.), 2.4) * power; gl_FragColor = vec4(color, a + (h(gl_FragCoord.xy) - .5) / 200.); }"})),i5=()=>{let i=new Ue;for(let t=0;t<6;t++){let e=Hi(Vn+.1,Qn+.1,1.1);e.holes.push(Hi(Vn,Qn,1.05)),i.add(new gn(new Fi(e,24),new ni({transparent:!0,depthWrite:!1,side:An})))}return i},Ss=20,s5=i=>{let t=new di(Ws(.42,1,.2,.42,.06,3).translate(0,.5,.21),new ts({color:16777215,roughness:.38,metalness:.1,envMap:i,envMapIntensity:.3,transparent:!0}),Ss*2),e=new ye;for(let n=0;n<Ss*2;n++)t.setColorAt(n,e.setHSL(Vi(.985,.64,n%Ss/(Ss-1)),.9,.6));return t.frustumCulled=!1,t},r5=Math.PI*2,mh={main:[{open:0,screen:"home",heat:0,bars:0,halo:.13,color:9279923},{open:0,screen:"thermal",heat:1,bars:0,halo:.13,color:11569792},{open:0,screen:"thermal",heat:0,bars:0,halo:.13,color:8362664},{open:0,screen:"dolby",heat:0,bars:1,halo:.13,color:9146564},{open:1,screen:"home",heat:0,bars:0,halo:.13,color:9279923}],tools:[{open:1,screen:"home",heat:0,bars:0,halo:.13,color:9279923}]},o5={main:{2:["main","macro","mic","wide"],4:["soc","battery","motor","speaker","sim","panel","volume","finger","antenna","usb"]},tools:{0:["soc","battery"]}},a5=()=>{for(let i in mh)mh[i].forEach((t,e)=>{let[n,s,r,...o]=Hs.views[i][e];Object.assign(t,{x:n,y:s,d:r,r:o})})};a5();var l5=async(i,t,e=16e5)=>{let n=new Set,s=0;t.traverse(r=>{for(let o of[r.material].flat())if(o)for(let a of Object.values(o))a?.isTexture&&a.image&&!a.isRenderTargetTexture&&a.mapping!==306&&n.add(a)});for(let r of n)i.initTexture(r),s+=(r.image.width??0)*(r.image.height??0),s>e&&(s=0,await new Promise(o=>{let a=setTimeout(o,120);requestAnimationFrame(()=>{clearTimeout(a),o()})}))};async function b8(i,t,e){let n=i.querySelector("canvas"),s=i.dataset.scene,r=mh[s],o=matchMedia("(prefers-reduced-motion: reduce)"),a=new cc({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});a.toneMapping=Io,a.toneMappingExposure=1.05;let l=new _r,c=new In(28,1,1,140),h=$m(a),u=new wo,p={};await Promise.all(["battery","back"].map(async Tt=>{let Kt=p[Tt]=await _d(u)(`${e}img/part-${Tt}.webp`);Kt.colorSpace=Tn,Kt.anisotropy=a.capabilities.getMaxAnisotropy()}));let{phone:d,parts:m,display:y,points:g,poseSpeaker:x}=t5(h,p),M=new Ue;M.add(d),l.add(M);let R=s==="main"?new Ue().add(d.clone(!0)):null;if(R){let Tt=R.children[0],Kt=Object.keys(m).filter(St=>m[St].parent===d).map(St=>[St,d.children.indexOf(m[St])]);for(let[St,Be]of Kt.sort((ae,me)=>me[1]-ae[1]))(St==="inside"||St==="cover")&&Tt.remove(Tt.children[Be]);l.add(R)}let v=new wr(16777215,1.5);v.position.set(-15,17,24),l.add(v,v.target),innerWidth>=860&&(a.shadowMap.enabled=!0,a.shadowMap.autoUpdate=!1,a.shadowMap.type=Ns,v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.bias=-6e-4,v.shadow.normalBias=.02,v.shadow.radius=5,Object.assign(v.shadow.camera,{left:-17,right:17,top:15,bottom:-15,near:4,far:70}),d.traverse(Tt=>{Tt.isMesh&&!Tt.material.transparent&&Tt.material!==y&&(Tt.castShadow=Tt.receiveShadow=!0)}));let E=new Ro(15922687,0,60,1.7);E.position.set(4,5,17),l.add(E);let b=new wr(16770272,1.2);b.position.set(14,-4,-14),l.add(b);let _=n5(),w=e5(innerWidth<760?60:130),F=s5(h),I=i5();_.position.z=-14,l.add(_,w,F,I);let B={};for(let Tt of s==="main"?["home","thermal","dolby"]:["home"])B[Tt]=await _d(u)(`${e}img/screen-${Tt}.webp`),B[Tt].colorSpace=Tn,B[Tt].anisotropy=a.capabilities.getMaxAnisotropy();let K=[...i.querySelectorAll("[data-point]")],D=0,W=0,Z=!1,J=1,V=()=>{D=i.clientWidth,W=i.clientHeight,Z=D<860&&innerHeight>innerWidth*.8,g.battery[2]=Z?-1.65:-4.7;for(let Tt of K)Tt.dataset.point==="motor"&&Tt.classList.toggle("low",Z);J=Math.min(devicePixelRatio,Z?1.5:2)*A,a.setPixelRatio(J),a.setSize(D,W,!1),c.aspect=D/W,c.updateProjectionMatrix(),w.material.uniforms.size.value=J*W/900,z=!1},A=1,z=!1,Y=null,tt=()=>{if(Y!==null)return Y;if(!t.length)return 0;let Tt=innerHeight/2,Kt=0,St=t.map(Be=>{let ae=Be.getBoundingClientRect();return ae.top+ae.height/2-Tt});for(let Be=0;Be<St.length-1;Be++)St[Be]<=0&&(Kt=Be+gc(-St[Be]/(St[Be+1]-St[Be]),0,1));return Kt},$={x:0,y:0,vx:0,on:!1,px:0},ct={x:0,y:0,sx:0,sy:0};addEventListener("pointermove",Tt=>{Tt.pointerType==="mouse"&&(ct.x=Tt.clientX/innerWidth-.5,ct.y=Tt.clientY/innerHeight-.5),$.on&&($.vx=(Tt.clientX-$.px)*.008,$.x+=$.vx,$.px=Tt.clientX)});let j=i.closest(".journey")??i.parentElement;j.addEventListener("pointerdown",Tt=>{Tt.target.closest("a, button, p, h1, h2, input, .panel")||($.on=!0,$.px=Tt.clientX,j.classList.add("dragging"))});for(let Tt of["pointerup","pointercancel"])addEventListener(Tt,()=>{$.on=!1,j.classList.remove("dragging")});let L={at:tt(),speed:0,from:"home",to:"home",mixing:1},nt=new ye,gt=new ye,pt=new k,Dt=new cn,ue=(Tt,Kt)=>{y.uniforms[Tt].value=B[Kt]};ue("from","home"),ue("to","home");let re=null,fe=(Tt,Kt)=>{let St=o.matches||!1,Be=tt(),ae=St?1:1-Math.exp(-Kt*6.5);if(St||!Kt)L.at=Be,L.speed=0;else for(let Ht=0;Ht<4;Ht++){let Jt=Kt/4;L.speed+=(200*(Be-L.at)-2*.8*Math.sqrt(200)*L.speed)*Jt,L.at+=L.speed*Jt}L.at=gc(L.at,0,r.length-1);let me=Math.min(Math.floor(L.at),r.length-1),P=r[me],C=r[Math.min(me+1,r.length-1)],Q=Fr(L.at-me,.16,.84),vt=Ht=>Vi(P[Ht],C[Ht],Q),ht=St?0:Tt,Rt=Z?1:0,It=vt("open"),ft=Vi(1.42,Math.max(1.78,.84/c.aspect),It),dt=vt("d")*(Z?ft:Math.max(1,1.5/c.aspect)),Lt=Math.tan(Gs.degToRad(14))*dt,Qt=Lt*c.aspect;c.position.z=dt,ct.sx=Vi(ct.sx,St?0:ct.x,ae*.5),ct.sy=Vi(ct.sy,St?0:ct.y,ae*.5),$.on||($.x+=$.vx,$.vx*=Math.exp(-Kt*3),$.x*=Math.exp(-Kt*1.1)),M.position.set(Z?-1.67*It:vt("x")*Qt,vt("y")*(Z?.9:1)+Rt*Lt*.36+Math.sin(ht*.8)*.16,0);let N=Math.sin(Q*Math.PI);if(M.rotation.set(Vi(P.r[0],C.r[0],Q)+ct.sy*.22+Math.sin(ht*.55)*.02,Vi(P.r[1],C.r[1],Q)+0+ct.sx*.4+$.x+Math.sin(ht*.42)*.05,Vi(P.r[2],C.r[2],Q)+N*.1),M.position.z=N*2.2,R){let Ht=Fr(L.at,.04,.62);R.visible=Ht<1,R.position.set(Z?3.4:M.position.x-5.6+Ht*2,M.position.y+1.1+Ht*26,-5.5-Ht*6),R.rotation.set(.06+ct.sy*.16,Math.PI-.42+ct.sx*.3+$.x*.6+Ht*1.6,.2+Math.sin(ht*.5+1)*.015)}m.spread(It,Z?.84:1),m.inside.visible=m.cover.visible=m.seat.visible=It>.002,a.shadowMap.needsUpdate=It>.002,v.target.position.copy(M.position),v.position.set(M.position.x-15,M.position.y+17,24),E.intensity=It*300;let ut=(Q>.5?C:P).screen;ut!==L.to&&(L.from=L.mixing>.5?L.to:L.from,ue("from",L.from),L.to=ut,ue("to",ut),L.mixing=St?1:0),L.mixing=Math.min(1,L.mixing+Kt*1.25),y.uniforms.mixing.value=L.mixing;let Ct=vt("heat");w.material.uniforms.time.value=ht,w.material.uniforms.heat.value=Ct,_.position.x=M.position.x*1.2,_.position.y=Rt*Lt*.36,_.material.uniforms.power.value=vt("halo")*(1+Math.sin(ht*.9)*.06),_.material.uniforms.color.value.copy(nt.set(P.color).lerp(gt.set(C.color),Q)),I.visible=Ct>.01,I.visible&&(I.position.copy(M.position),I.rotation.copy(M.rotation),I.children.forEach((Ht,Jt)=>{let At=(Jt/6+ht*.09)%1;Ht.scale.set(1+At*.85,1+At*.4,1),Ht.position.z=-.6-At*5,Ht.material.opacity=Ct*Math.sin(Math.min(At*5,1)*Math.PI/2)*Math.pow(1-At,1.6)*.75,Ht.material.color.setHSL((Vi(.085,-.015,At)+1)%1,1,Vi(.68,.56,At))}));let Pt=L.at-me,Ft=Math.max(P.bars*(1-Fr(Pt,.08,.3)),C.bars*Fr(Pt,.68,.95));if(F.visible=Ft>.01,F.material.opacity=Math.min(1,Ft*1.6),F.visible){F.position.copy(M.position),F.rotation.y=M.rotation.y-r5;for(let Ht=0;Ht<Ss*2;Ht++){let Jt=Ht%Ss,At=Ht<Ss?1:-1,Te=Jt/(Ss-1),Je=Math.pow(.5+.5*Math.sin(ht*3.6),6)*Math.exp(-Te*4)*2.2,bn=(.5+Je+(1.1+Math.sin(ht*(1.6+Te*2.3)+Jt*1.7)*.9)*(1.1-Te*.45)+Math.sin(ht*5.1+Jt*2.9)*.28)*Ft;Dt.position.set(At*(Vn/2+1),(Te-.5)*(Qn-1.4),-.2),Dt.rotation.set(0,0,At>0?-Math.PI/2:Math.PI/2),Dt.scale.set(1,Math.max(bn,.02),1),Dt.updateMatrix(),F.setMatrixAt(Ht,Dt.matrix)}F.instanceMatrix.needsUpdate=!0}if(a.render(l,c),Y!==null)return;let zt=Math.round(L.at),ce=o5[s][zt]??[],bt=gc(1-Math.abs(L.at-zt)*5,0,1)*(1-Fr(Math.abs($.x),.08,.38));for(let Ht of K){let Jt=ce.includes(Ht.dataset.point)&&bt>0&&!(Z&&Ht.dataset.wide!==void 0);if(Jt){let[At,Te,Je,bn]=g[Ht.dataset.point],[bs,Cs,En]=Hs.labels[Ht.dataset.point]??[0,0,0];At.localToWorld(pt.set(Te+bs,Je+Cs,bn+En)).project(c),Ht.style.transform=`translate(${((pt.x+1)/2*D).toFixed(1)}px, ${((1-pt.y)/2*W).toFixed(1)}px)`}Ht.style.opacity=Jt?bt:0}},Ce=!1,O=0,lt=0,st=0,yt=0,_t=!0,Zt=null,Xt=()=>{let Tt={...L};Y=Zt++,Zt===r.length&&(Zt=null),a.setViewport(0,0,32,32),a.setScissor(0,0,32,32),a.setScissorTest(!0),fe(st,0),a.setScissorTest(!1),a.setViewport(0,0,D,W),Y=null,Object.assign(L,Tt),ue("from",L.from),ue("to",L.to)},Se=Tt=>{O=0;let Kt=(Tt-lt)/1e3,St=gc(Kt,0,.05);lt=Tt,st+=St,Zt!==null&&Xt(),fe(st,St||.016),Kt<.2&&Kt>.019?yt++:yt>0&&(yt-=.5),yt>40&&A>.5&&(A-=.2,yt=0,V()),Ce&&_t&&!document.hidden&&(O=requestAnimationFrame(Se))},jt=()=>{Ce&&!O&&_t&&!document.hidden&&(lt=performance.now(),O=requestAnimationFrame(Se))};new IntersectionObserver(Tt=>{_t=Tt[0].isIntersecting,jt()},{rootMargin:"80px"}).observe(i),document.addEventListener("visibilitychange",jt),new ResizeObserver(()=>{V(),Ce&&fe(st,0)}).observe(i),n.addEventListener("webglcontextlost",Tt=>{Tt.preventDefault(),Ce=!1,document.documentElement.classList.remove("has3d","ready")}),n.addEventListener("webglcontextrestored",()=>{document.documentElement.classList.add("has3d","ready"),Ce=!0,V(),fe(st,0),jt()}),V();for(let Tt of[...Object.values(B),...Object.values(p)])a.initTexture(Tt);let pe=[m.inside,m.cover,m.liner,F,I];if(s==="main"&&tt()<.5){for(let Tt of pe)Tt.visible=!1;await a.compileAsync(l,c)}else{for(let Tt of pe)Tt.visible=!0;await a.compileAsync(l,c)}Ce=!0,fe(0,0),document.documentElement.classList.add("ready"),jt();let G=pe.map(Tt=>Tt.visible);for(let Tt of pe)Tt.visible=!0;F.material.opacity=1;let Ge=a.compileAsync(l,c);pe.forEach((Tt,Kt)=>{Tt.visible=G[Kt]}),await Ge,await l5(a,l),s==="main"&&(Zt=1)}export{Cd as a,Td as b,Io as c,Tn as d,Gs as e,wt as f,Ii as g,k as h,Ue as i,_r as j,Li as k,Ne as l,tn as m,ui as n,Ds as o,ni as p,gn as q,$a as r,n0 as s,dn as t,wo as u,In as v,wr as w,c0 as x,u0 as y,d0 as z,m0 as A,cc as B,p8 as C,_d as D,an as E,$m as F,t5 as G,l5 as H,b8 as I};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
