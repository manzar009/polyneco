var qh=0,oc=1,Yh=2;var di=1,Zh=2,Gs=3,Li=0,dn=1,Fe=2,es=0,Hs=1,lc=2,cc=3,hc=4,Jh=5;var ns=100,$h=101,Kh=102,Qh=103,jh=104,tu=200,eu=201,nu=202,iu=203,uc=204,fc=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,fu=214,Ba=0,Oa=1,za=2,Cs=3,ka=4,Ga=5,Ha=6,Va=7,dc=0,du=1,pu=2,qn=0,pc=1,mc=2,gc=3,is=4,_c=5,xc=6,yc=7;var vc=300,ss=301,Vs=302,So=303,bo=304,ze=1e3,kn=1001,Wa=1002,Qe=1003,mu=1004;var Gr=1005;var un=1006,Eo=1007;var pi=1008;var yn=1009,Mc=1010,Sc=1011,Ws=1012,To=1013,Nn=1014,Un=1015,Bn=1016,Ao=1017,wo=1018,rs=1020,bc=35902,Ec=35899,Tc=1021,Ac=1022,On=1023,ci=1026,mi=1027,wc=1028,Co=1029,Di=1030,Ro=1031;var Fo=1033,Hr=33776,Vr=33777,Wr=33778,Xr=33779,Po=35840,Io=35841,Lo=35842,Do=35843,No=36196,Uo=37492,Bo=37496,Oo=37488,zo=37489,qr=37490,ko=37491,Go=37808,Ho=37809,Vo=37810,Wo=37811,Xo=37812,qo=37813,Yo=37814,Zo=37815,Jo=37816,$o=37817,Ko=37818,Qo=37819,jo=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,Yr=36285,al=36286;var dr=2300,Xa=2301,Na=2302,Jl=2303,$l=2400,Kl=2401,Ql=2402;var gu=3200;var ol=0,_u=1,gi="",Xe="srgb",pr="srgb-linear",mr="linear",Ce="srgb";var Ua=7680;var xu=519,yu=512,vu=513,Mu=514,Cc=515,Su=516,bu=517,Rc=518,Fc=519,Pc=35044;var Ic="300 es",An=2e3,Rs=2001;function qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){let i=gr("canvas");return i.style.display="block",i}var hh={},Fs=null;function _r(...i){let t="THREE."+i.shift();Fs?Fs("log",t,...i):console.log(t,...i)}function Tu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=Tu(i);let t="THREE."+i.shift();if(Fs)Fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=Tu(i);let t="THREE."+i.shift();if(Fs)Fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hr(...i){let t=i.join(" ");t in hh||(hh[t]=!0,se(...i))}function Au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wu={[Ba]:Ba,[za]:Ha,[ka]:ka,[Cs]:Ga,[Oa]:Oa,[Ha]:za,[Va]:Va,[Ga]:Cs},Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sl=Math.PI/180,qa=180/Math.PI;function Ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Zf(i,t){return(i%t+t)%t}function bl(i,t,e){return(1-e)*i+e*t}function Cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(i,t){if(t.constructor===Float32Array)return i;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fu(i,t){if(t.constructor===Float32Array)return i;let e=ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Oc=class Oc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;var vt=Oc,Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],_=r[a+2],y=r[a+3];if(f!==y||l!==d||c!==u||h!==_){let m=l*d+c*u+h*_+f*y;m<0&&(d=-d,u=-u,_=-_,y=-y,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,l=l*p+d*o,c=c*p+u*o,h=h*p+_*o,f=f*p+y*o}else{l=l*p+d*o,c=c*p+u*o,h=h*p+_*o,f=f*p+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*u-c*d,t[e+1]=l*_+h*d+c*f-o*u,t[e+2]=c*_+h*u+o*d-l*f,t[e+3]=h*_-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"YXZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"ZXY":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"ZYX":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"YZX":this._x=d*h*f+c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f-d*u*_;break;case"XZY":this._x=d*h*f-c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f+d*u*_;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zc=class zc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zc.prototype.isVector3=!0;var k=zc,El=new k,uh=new Hn,kc=class kc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],_=n[8],y=s[0],m=s[3],p=s[6],v=s[1],b=s[4],x=s[7],R=s[2],A=s[5],g=s[8];return r[0]=a*y+o*v+l*R,r[3]=a*m+o*b+l*A,r[6]=a*p+o*x+l*g,r[1]=c*y+h*v+f*R,r[4]=c*m+h*b+f*A,r[7]=c*p+h*x+f*g,r[2]=d*y+u*v+_*R,r[5]=d*m+u*b+_*A,r[8]=d*p+u*x+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,_=e*f+n*d+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=u*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kc.prototype.isMatrix3=!0;var le=kc,Tl=new le,fh=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jf(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var ye=Jf();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,Ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=gr("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$f=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Al(s[a].image)):r.push(Al(s[a]))}else r=Al(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Kf=0,wl=new k,fn=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,s=kn,r=un,a=pi,o=On,l=yn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ni(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ze:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ze:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=vc;fn.DEFAULT_ANISOTROPY=1;var Gc=class Gc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],_=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,x=(u+1)/2,R=(p+1)/2,A=(h+d)/4,g=(f+y)/4,S=(_+m)/4;return b>x&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=g/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(f-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gc.prototype.isVector4=!0;var Ue=Gc,Za=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Za{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Mo=class Mo{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,_,y,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,_,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,_=o*h,y=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+_*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=_+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,_=c*h,y=c*f;e[0]=d+y*o,e[4]=_*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-_,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,_=c*h,y=c*f;e[0]=d-y*o,e[4]=-a*f,e[8]=_+u*o,e[1]=u+_*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,_=o*h,y=o*f;e[0]=l*h,e[4]=_*c-u,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=u*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-d*f,e[8]=_*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+_,e[10]=d-y*f}else if(t.order==="XZY"){let d=a*l,u=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=a*h,e[9]=u*f-_,e[2]=_*f-u,e[6]=o*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qf,t,jf)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),yi.crossVectors(n,vn),yi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),yi.crossVectors(n,vn)),yi.normalize(),la.crossVectors(vn,yi),s[0]=yi.x,s[4]=la.x,s[8]=vn.x,s[1]=yi.y,s[5]=la.y,s[9]=vn.y,s[2]=yi.z,s[6]=la.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],_=n[2],y=n[6],m=n[10],p=n[14],v=n[3],b=n[7],x=n[11],R=n[15],A=s[0],g=s[4],S=s[8],U=s[12],L=s[1],G=s[5],F=s[9],$=s[13],D=s[2],Y=s[6],J=s[10],Z=s[14],pt=s[3],nt=s[7],Q=s[11],it=s[15];return r[0]=a*A+o*L+l*D+c*pt,r[4]=a*g+o*G+l*Y+c*nt,r[8]=a*S+o*F+l*J+c*Q,r[12]=a*U+o*$+l*Z+c*it,r[1]=h*A+f*L+d*D+u*pt,r[5]=h*g+f*G+d*Y+u*nt,r[9]=h*S+f*F+d*J+u*Q,r[13]=h*U+f*$+d*Z+u*it,r[2]=_*A+y*L+m*D+p*pt,r[6]=_*g+y*G+m*Y+p*nt,r[10]=_*S+y*F+m*J+p*Q,r[14]=_*U+y*$+m*Z+p*it,r[3]=v*A+b*L+x*D+R*pt,r[7]=v*g+b*G+x*Y+R*nt,r[11]=v*S+b*F+x*J+R*Q,r[15]=v*U+b*$+x*Z+R*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],_=t[3],y=t[7],m=t[11],p=t[15],v=l*u-c*d,b=o*u-c*f,x=o*d-l*f,R=a*u-c*h,A=a*d-l*h,g=a*f-o*h;return e*(y*v-m*b+p*x)-n*(_*v-m*R+p*A)+s*(_*b-y*R+p*g)-r*(_*x-y*A+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],_=t[12],y=t[13],m=t[14],p=t[15],v=e*o-n*a,b=e*l-s*a,x=e*c-r*a,R=n*l-s*o,A=n*c-r*o,g=s*c-r*l,S=h*y-f*_,U=h*m-d*_,L=h*p-u*_,G=f*m-d*y,F=f*p-u*y,$=d*p-u*m,D=v*$-b*F+x*G+R*L-A*U+g*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/D;return t[0]=(o*$-l*F+c*G)*Y,t[1]=(s*F-n*$-r*G)*Y,t[2]=(y*g-m*A+p*R)*Y,t[3]=(d*A-f*g-u*R)*Y,t[4]=(l*L-a*$-c*U)*Y,t[5]=(e*$-s*L+r*U)*Y,t[6]=(m*x-_*g-p*b)*Y,t[7]=(h*g-d*x+u*b)*Y,t[8]=(a*F-o*L+c*S)*Y,t[9]=(n*L-e*F-r*S)*Y,t[10]=(_*A-y*x+p*v)*Y,t[11]=(f*x-h*A-u*v)*Y,t[12]=(o*U-a*G-l*S)*Y,t[13]=(e*G-n*U+s*S)*Y,t[14]=(y*b-_*R-m*v)*Y,t[15]=(h*R-f*b+d*v)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,_=r*f,y=a*h,m=a*f,p=o*f,v=l*c,b=l*h,x=l*f,R=n.x,A=n.y,g=n.z;return s[0]=(1-(y+p))*R,s[1]=(u+x)*R,s[2]=(_-b)*R,s[3]=0,s[4]=(u-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(_+b)*g,s[9]=(m-v)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,h=1/o,f=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,e.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===An)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Rs)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===An)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Rs)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Mo.prototype.isMatrix4=!0;var Re=Mo,us=new k,Fn=new Re,Qf=new k(0,0,0),jf=new k(1,1,1),yi=new k,la=new k,vn=new k,ph=new Re,mh=new Hn,hi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},td=0,gh=new k,fs=new Hn,ni=new Re,ca=new k,er=new k,ed=new k,nd=new Hn,_h=new k(1,0,0),xh=new k(0,1,0),yh=new k(0,0,1),vh={type:"added"},id={type:"removed"},ds={type:"childadded",child:null},Cl={type:"childremoved",child:null},je=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new hi,n=new Hn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new le}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(yh,t)}translateOnAxis(t,e){return gh.copy(t).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(er,ca,this.up):ni.lookAt(ca,er,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ni),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),ds.child=t,this.dispatchEvent(ds),ds.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(id),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,nd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new k(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},sd={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,_=.005;c.inputState.pinching&&d>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=Zf(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rl(a,r,t+1/3),this.g=Rl(a,r,t),this.b=Rl(a,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ye.workingToColorSpace(an.copy(this),t),Math.round(me(an.r*255,0,255))*65536+Math.round(me(an.g*255,0,255))*256+Math.round(me(an.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Xe){ye.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(ha);let n=bl(vi.h,ha.h,e),s=bl(vi.s,ha.s,e),r=bl(vi.l,ha.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ue;ue.NAMES=Pu;var qi=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new k,ii=new k,Fl=new k,si=new k,ps=new k,ms=new k,Mh=new k,Pl=new k,Il=new k,Ll=new k,Dl=new Ue,Nl=new Ue,Ul=new Ue,oi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),ii.subVectors(n,e),Fl.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(ii),l=Pn.dot(Fl),c=ii.dot(ii),h=ii.dot(Fl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,n),Ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dl,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Ul,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),ii.subVectors(t,e),Pn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Pn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),Pl.subVectors(t,n);let l=ps.dot(Pl),c=ms.dot(Pl);if(l<=0&&c<=0)return e.copy(n);Il.subVectors(t,s);let h=ps.dot(Il),f=ms.dot(Il);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ps,a);Ll.subVectors(t,r);let u=ps.dot(Ll),_=ms.dot(Ll);if(_>=0&&u<=_)return e.copy(r);let y=u*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(ms,o);let m=h*_-u*f;if(m<=0&&f-h>=0&&u-_>=0)return Mh.subVectors(r,s),o=(f-h)/(f-h+(u-_)),e.copy(s).addScaledVector(Mh,o);let p=1/(m+y+d);return a=y*p,o=d*p,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),fa.subVectors(this.max,nr),gs.subVectors(t.a,nr),_s.subVectors(t.b,nr),xs.subVectors(t.c,nr),Mi.subVectors(_s,gs),Si.subVectors(xs,_s),Gi.subVectors(gs,xs);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Gi.z,Gi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Gi.z,0,-Gi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Gi.y,Gi.x,0];return!Bl(e,gs,_s,xs,fa)||(e=[1,0,0,0,1,0,0,0,1],!Bl(e,gs,_s,xs,fa))?!1:(da.crossVectors(Mi,Si),e=[da.x,da.y,da.z],Bl(e,gs,_s,xs,fa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new k,new k,new k,new k,new k,new k,new k,new k],In=new k,ua=new Ei,gs=new k,_s=new k,xs=new k,Mi=new k,Si=new k,Gi=new k,nr=new k,fa=new k,da=new k,Hi=new k;function Bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hi.fromArray(i,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new k,pa=new vt,rd=0,Ln=class extends Gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}};var yr=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},ad=new Ei,ir=new k,Ol=new k,Yi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ad.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Ol)),this.expandByPoint(ir.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},od=0,Tn=new Re,zl=new je,ys=new k,Mn=new Ei,sr=new Ei,Je=new k,Ge=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qf(t)?vr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(Mn.min,sr.min),Mn.expandByPoint(Je),Je.addVectors(Mn.max,sr.max),Mn.expandByPoint(Je)):(Mn.expandByPoint(sr.min),Mn.expandByPoint(sr.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Je.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(t,c),Je.add(ys)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new k,l[U]=new k;let h=new k,f=new k,d=new k,u=new vt,_=new vt,y=new vt,m=new k,p=new k;function v(U,L,G){c[U]=c[L]=c[G]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,L),d.fromBufferAttribute(n,G),u.fromBufferAttribute(r,U),_.fromBufferAttribute(r,L),y.fromBufferAttribute(r,G),f.sub(h),d.sub(h),_.sub(u),y.sub(u);let F=1/(_.x*y.y-y.x*_.y);isFinite(F)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(d,-_.y).multiplyScalar(F),p.copy(d).multiplyScalar(_.x).addScaledVector(f,-y.x).multiplyScalar(F),o[U].add(m),o[L].add(m),o[G].add(m),l[U].add(p),l[L].add(p),l[G].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let U=0,L=b.length;U<L;++U){let G=b[U],F=G.start,$=G.count;for(let D=F,Y=F+$;D<Y;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new k,R=new k,A=new k,g=new k;function S(U){A.fromBufferAttribute(s,U),g.copy(A);let L=o[U];x.copy(L),x.sub(A.multiplyScalar(A.dot(L))).normalize(),R.crossVectors(g,L);let F=R.dot(l[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,F)}for(let U=0,L=n.count;U<L;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,f=new k;if(t)for(let d=0,u=t.count;d<u;d+=3){let _=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let p=0;p<h;p++)d[_++]=c[u++]}return new Ln(d,h,f)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ni()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new k,Mr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ll(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.data.array)}},kl=new k,ld=new k,cd=new le,gn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kl.subVectors(n,e).cross(ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cd.getNormalMatrix(t),s=this.coplanarPoint(kl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hd=0,Vn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Hs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=fc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ti=class extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vs,rr=new k,Ms=new k,Ss=new k,bs=new vt,ar=new vt,Iu=new Re,ma=new k,or=new k,ga=new k,bh=new vt,Gl=new vt,Eh=new vt,Zi=class extends je{constructor(t=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $a(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Mr(n,3,0,!1)),vs.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Ss.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;_a(ma.set(-.5,-.5,0),Ss,a,Ms,s,r),_a(or.set(.5,-.5,0),Ss,a,Ms,s,r),_a(ga.set(.5,.5,0),Ss,a,Ms,s,r),bh.set(0,0),Gl.set(1,0),Eh.set(1,1);let o=t.ray.intersectTriangle(ma,or,ga,!1,rr);if(o===null&&(_a(or.set(-.5,.5,0),Ss,a,Ms,s,r),Gl.set(0,1),o=t.ray.intersectTriangle(ma,ga,or,!1,rr),o===null))return;let l=t.ray.origin.distanceTo(rr);l<t.near||l>t.far||e.push({distance:l,point:rr.clone(),uv:oi.getInterpolation(rr,ma,or,ga,bh,Gl,Eh,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function _a(i,t,e,n,s,r){bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ar.x=r*bs.x-s*bs.y,ar.y=s*bs.x+r*bs.y):ar.copy(bs),i.copy(t),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(Iu)}var ai=new k,Hl=new k,xa=new k,ya=new k,Ds=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hl.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),ya.copy(this.origin).sub(Hl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=ya.dot(this.direction),l=-ya.dot(xa),c=ya.lengthSq(),h=Math.abs(1-a*a),f,d,u,_;if(h>0)if(f=a*l-o,d=a*o-l,_=r*h,f>=0)if(d>=-_)if(d<=_){let y=1/h;f*=y,d*=y,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hl).addScaledVector(xa,d),u}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,_=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=n.x-a.x,v=n.y-a.y,b=n.z-a.z,x=Math.abs(l),R=Math.abs(c),A=Math.abs(h),g,S,U,L,G,F,$,D,Y,J,Z,pt;if(x>=R&&x>=A?(U=l,F=f,Y=_,pt=p,l>=0?(g=c,S=h,L=d,G=u,$=y,D=m,J=v,Z=b):(g=h,S=c,L=u,G=d,$=m,D=y,J=b,Z=v)):R>=A?(U=c,F=d,Y=y,pt=v,c>=0?(g=h,S=l,L=u,G=f,$=m,D=_,J=b,Z=p):(g=l,S=h,L=f,G=u,$=_,D=m,J=p,Z=b)):(U=h,F=u,Y=m,pt=b,h>=0?(g=l,S=c,L=f,G=d,$=_,D=y,J=p,Z=v):(g=c,S=l,L=d,G=f,$=y,D=_,J=v,Z=p)),U===0)return null;let nt=g/U,Q=S/U,it=1/U,Dt=L-nt*F,Nt=G-Q*F,tt=$-nt*Y,Mt=D-Q*Y,Lt=J-nt*pt,zt=Z-Q*pt,rt=Lt*Mt-zt*tt,Yt=Dt*zt-Nt*Lt,ne=tt*Nt-Mt*Dt;if(s){if(rt<0||Yt<0||ne<0)return null}else if((rt<0||Yt<0||ne<0)&&(rt>0||Yt>0||ne>0))return null;let Jt=rt+Yt+ne;if(Jt===0)return null;let oe=it*(rt*F+Yt*Y+ne*pt);return(Jt>0?oe<0:oe>0)?null:this.at(oe/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Th=new Re,Vi=new Ds,va=new Yi,Ah=new k,Ma=new k,Sa=new k,ba=new k,Vl=new k,Ea=new k,wh=new k,Ta=new k,_n=class extends je{constructor(t=new Ge,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Vl.fromBufferAttribute(f,t),a?Ea.addScaledVector(Vl,h):Ea.addScaledVector(Vl.sub(e),h))}e.add(Ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(va.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(va,Ah)===null||Vi.origin.distanceToSquared(Ah)>(t.far-t.near)**2))&&(Th.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Th),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let m=d[_],p=a[m.materialIndex],v=Math.max(m.start,u.start),b=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let x=v,R=b;x<R;x+=3){let A=o.getX(x),g=o.getX(x+1),S=o.getX(x+2);s=Aa(this,p,t,n,c,h,f,A,g,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let m=_,p=y;m<p;m+=3){let v=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);s=Aa(this,a,t,n,c,h,f,v,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=d.length;_<y;_++){let m=d[_],p=a[m.materialIndex],v=Math.max(m.start,u.start),b=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=v,R=b;x<R;x+=3){let A=x,g=x+1,S=x+2;s=Aa(this,p,t,n,c,h,f,A,g,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let m=_,p=y;m<p;m+=3){let v=m,b=m+1,x=m+2;s=Aa(this,a,t,n,c,h,f,v,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ud(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ta);return c<e.near||c>e.far?null:{distance:c,point:Ta.clone(),object:i}}function Aa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ma),i.getVertexPosition(l,Sa),i.getVertexPosition(c,ba);let h=ud(i,t,e,n,Ma,Sa,ba,wh);if(h){let f=new k;oi.getBarycoord(wh,Ma,Sa,ba,f),s&&(h.uv=oi.getInterpolatedAttribute(s,o,l,c,f,new vt)),r&&(h.uv1=oi.getInterpolatedAttribute(r,o,l,c,f,new vt)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,l,c,f,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};oi.getNormal(Ma,Sa,ba,d.normal),h.face=d,h.barycoord=f}return h}var Ka=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Qe,h=Qe,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=new Yi,fd=new vt(.5,.5),wa=new k,Ai=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],_=r[8],y=r[9],m=r[10],p=r[11],v=r[12],b=r[13],x=r[14],R=r[15];if(s[0].setComponents(c-a,u-h,p-_,R-v).normalize(),s[1].setComponents(c+a,u+h,p+_,R+v).normalize(),s[2].setComponents(c+o,u+f,p+y,R+b).normalize(),s[3].setComponents(c-o,u-f,p-y,R-b).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,u-d,p-m,R-x).normalize();else if(s[4].setComponents(c-l,u-d,p-m,R-x).normalize(),e===An)s[5].setComponents(c+l,u+d,p+m,R+x).normalize();else if(e===Rs)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=fd.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ch=new Re,Qa=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ai),n[s].setFromProjectionMatrix(Ch,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ai),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wi=class extends Vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ja=new k,to=new k,Rh=new Re,lr=new Ds,Ca=new Yi,Wl=new k,Fh=new k,Ji=class extends je{constructor(t=new Ge,e=new wi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ja.fromBufferAttribute(e,s-1),to.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ja.distanceTo(to);t.setAttribute("lineDistance",new Te(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Rh.copy(s).invert(),lr.copy(t.ray).applyMatrix4(Rh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let y=u,m=_-1;y<m;y+=c){let p=h.getX(y),v=h.getX(y+1),b=Ra(this,t,lr,l,p,v,y);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(_-1),m=h.getX(u),p=Ra(this,t,lr,l,y,m,_-1);p&&e.push(p)}}else{let u=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let y=u,m=_-1;y<m;y+=c){let p=Ra(this,t,lr,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=Ra(this,t,lr,l,_-1,u,_-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ra(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ja.fromBufferAttribute(o,s),to.fromBufferAttribute(o,r),e.distanceSqToSegment(ja,to,Wl,Fh)>n)return;Wl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wl);if(!(c<t.near||c>t.far))return{distance:c,point:Fh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Sr=class extends fn{constructor(t=[],e=ss,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},br=class extends fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends fn{constructor(t,e,n=Nn,s,r,a,o=Qe,l=Qe,c,h=ci,f=1){if(h!==ci&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Er=class extends ui{constructor(t,e=Nn,n=ss,s,r,a=Qe,o=Qe,l,c=ci){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Dn=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2));function _(y,m,p,v,b,x,R,A,g,S,U){let L=x/g,G=R/S,F=x/2,$=R/2,D=A/2,Y=g+1,J=S+1,Z=0,pt=0,nt=new k;for(let Q=0;Q<J;Q++){let it=Q*G-$;for(let Dt=0;Dt<Y;Dt++){let Nt=Dt*L-F;nt[y]=Nt*v,nt[m]=it*b,nt[p]=D,c.push(nt.x,nt.y,nt.z),nt[y]=0,nt[m]=0,nt[p]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(Dt/g),f.push(1-Q/S),Z+=1}}for(let Q=0;Q<S;Q++)for(let it=0;it<g;it++){let Dt=d+it+Y*Q,Nt=d+it+Y*(Q+1),tt=d+(it+1)+Y*(Q+1),Mt=d+(it+1)+Y*Q;l.push(Dt,Nt,Mt),l.push(Nt,tt,Mt),pt+=6}o.addGroup(u,pt,U),u+=pt,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wn=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ci=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],_=0,y=[],m=n/2,p=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(u,2));function v(){let x=new k,R=new k,A=0,g=(e-t)/n;for(let S=0;S<=r;S++){let U=[],L=S/r,G=L*(e-t)+t;for(let F=0;F<=s;F++){let $=F/s,D=$*l+o,Y=Math.sin(D),J=Math.cos(D);R.x=G*Y,R.y=-L*n+m,R.z=G*J,f.push(R.x,R.y,R.z),x.set(Y,g,J).normalize(),d.push(x.x,x.y,x.z),u.push($,1-L),U.push(_++)}y.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let L=y[U][S],G=y[U+1][S],F=y[U+1][S+1],$=y[U][S+1];(t>0||U!==0)&&(h.push(L,G,$),A+=3),(e>0||U!==r-1)&&(h.push(G,F,$),A+=3)}c.addGroup(p,A,0),p+=A}function b(x){let R=_,A=new vt,g=new k,S=0,U=x===!0?t:e,L=x===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*L,0),d.push(0,L,0),u.push(.5,.5),_++;let G=_;for(let F=0;F<=s;F++){let D=F/s*l+o,Y=Math.cos(D),J=Math.sin(D);g.x=U*J,g.y=m*L,g.z=U*Y,f.push(g.x,g.y,g.z),d.push(0,L,0),A.x=Y*.5+.5,A.y=J*.5*L+.5,u.push(A.x,A.y),_++}for(let F=0;F<s;F++){let $=R+F,D=G+F;x===!0?h.push(D,D+1,$):h.push(D+1,D,$),S+=3}c.addGroup(p,S,x===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},on=class i extends Ci{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new Re;for(let u=0;u<=t;u++){let _=u/t;s[u]=this.getTangentAt(_,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(me(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,_))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(me(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends bn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},eo=class extends Ns{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ph=new k,Ih=new k,Xl=new Lc,ql=new Lc,Yl=new Lc,Ri=class extends bn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ih.subVectors(s[0],s[1]).add(s[0]),c=Ih);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Xl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,_,y,m),ql.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,_,y,m),Yl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,_,y,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),ql.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Yl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function dd(i,t){let e=1-i;return e*e*t}function pd(i,t){return 2*(1-i)*i*t}function md(i,t){return i*i*t}function ur(i,t,e,n){return dd(i,t)+pd(i,e)+md(i,n)}function gd(i,t){let e=1-i;return e*e*e*t}function _d(i,t){let e=1-i;return 3*e*e*i*t}function xd(i,t){return 3*(1-i)*i*i*t}function yd(i,t){return i*i*i*t}function fr(i,t,e,n,s){return gd(i,t)+_d(i,e)+xd(i,n)+yd(i,s)}var Ar=class extends bn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends bn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y),fr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends bn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends bn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends bn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,s.x,r.x,a.x),ur(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends bn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,s.x,r.x,a.x),ur(t,s.y,r.y,a.y),ur(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Lh(o,l.x,c.x,h.x,f.x),Lh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},so=Object.freeze({__proto__:null,ArcCurve:eo,CatmullRomCurve3:Ri,CubicBezierCurve:Ar,CubicBezierCurve3:no,EllipseCurve:Ns,LineCurve:wr,LineCurve3:io,QuadraticBezierCurve:Cr,QuadraticBezierCurve3:Rr,SplineCurve:Fr}),ro=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new so[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new so[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pr=class extends ro{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wr(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Cr(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ar(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Fr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ns(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$i=class extends Pr{constructor(t){super(t),this.uuid=Ni(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Pr().fromJSON(s))}return this}};function vd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Td(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=i[d],_=i[d+1];u<o&&(o=u),_<l&&(l=_),u>h&&(h=u),_>f&&(f=_)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Ir(r,a,e,o,l,c,0),a}function Lu(i,t,e,n,s){let r;if(s===Ud(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Dh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Dh(a/n|0,i[a],i[a+1],r);return r&&Us(r,r.next)&&(Dr(r),r=r.next),r}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Us(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sd(i,n,s,r):Md(i)){t.push(l.i,i.i,c.i),Dr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=bd(Ki(i),t),Ir(i,t,e,n,s,r,2)):a===2&&Ed(i,t,e,n,s,r):Ir(Ki(i),t,e,n,s,r,1);break}}}function Md(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=f&&_.y<=u&&cr(s,o,r,l,a,c,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Sd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),_=Math.min(h,f,d),y=Math.max(o,l,c),m=Math.max(h,f,d),p=jl(u,_,t,e,n),v=jl(y,m,t,e,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=p&&x&&x.z<=v;){if(b.x>=u&&b.x<=y&&b.y>=_&&b.y<=m&&b!==s&&b!==a&&cr(o,h,l,f,c,d,b.x,b.y)&&Oe(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=u&&x.x<=y&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&cr(o,h,l,f,c,d,x.x,x.y)&&Oe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=p;){if(b.x>=u&&b.x<=y&&b.y>=_&&b.y<=m&&b!==s&&b!==a&&cr(o,h,l,f,c,d,b.x,b.y)&&Oe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=v;){if(x.x>=u&&x.x<=y&&x.y>=_&&x.y<=m&&x!==s&&x!==a&&cr(o,h,l,f,c,d,x.x,x.y)&&Oe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function bd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Us(n,s)&&Nu(n,e,e.next,s)&&Lr(n,s)&&Lr(s,n)&&(t.push(n.i,e.i,s.i),Dr(e),Dr(e.next),e=i=s),e=e.next}while(e!==i);return Ki(e)}function Ed(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ld(a,o)){let l=Uu(a,o);a=Ki(a,a.next),l=Ki(l,l.next),Ir(a,t,e,n,s,r,0),Ir(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Td(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Lu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Id(c))}s.sort(Ad);for(let r=0;r<s.length;r++)e=wd(s[r],e);return e}function Ad(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wd(i,t){let e=Cd(i,t);if(!e)return t;let n=Uu(e,i);return Ki(n,n.next),Ki(e,e.next)}function Cd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Us(i,e))return e;do{if(Us(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Du(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Lr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Rd(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Rd(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Fd(i,t,e,n){let s=i;do s.z===0&&(s.z=jl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pd(s)}function Pd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function jl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Id(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Du(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function cr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Du(i,t,e,n,s,r,a,o)}function Ld(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Dd(i,t)&&(Lr(i,t)&&Lr(t,i)&&Nd(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||Us(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Us(i,t){return i.x===t.x&&i.y===t.y}function Nu(i,t,e,n){let s=Pa(Oe(i,t,e)),r=Pa(Oe(i,t,n)),a=Pa(Oe(e,n,i)),o=Pa(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&Fa(i,e,t)||r===0&&Fa(i,n,t)||a===0&&Fa(e,i,n)||o===0&&Fa(e,t,n))}function Fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Pa(i){return i>0?1:i<0?-1:0}function Dd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lr(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function Nd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uu(i,t){let e=tc(i.i,i.x,i.y),n=tc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Dh(i,t,e,n){let s=tc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ud(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ec=class{static triangulate(t,e,n=2){return vd(t,e,n)}},Xi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nh(t),Uh(n,t);let a=t.length;e.forEach(Nh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Uh(n,e[l]);let o=ec.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Bs=class i extends Ge{constructor(t=new $i([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Bd,b,x=!1,R,A,g,S;if(p){b=p.getSpacedPoints(h),x=!0,d=!1;let ut=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,ut),A=new k,g=new k,S=new k}d||(m=0,u=0,_=0,y=0);let U=o.extractPoints(c),L=U.shape,G=U.holes;if(!Xi.isClockWise(L)){L=L.reverse();for(let ut=0,dt=G.length;ut<dt;ut++){let gt=G[ut];Xi.isClockWise(gt)&&(G[ut]=gt.reverse())}}function $(ut){let gt=10000000000000001e-36,Rt=ut[0];for(let Ct=1;Ct<=ut.length;Ct++){let te=Ct%ut.length,kt=ut[te],jt=kt.x-Rt.x,Zt=kt.y-Rt.y,fe=jt*jt+Zt*Zt,H=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Me=gt*H*H;if(fe<=Me){ut.splice(te,1),Ct--;continue}Rt=kt}}$(L),G.forEach($);let D=G.length,Y=L;for(let ut=0;ut<D;ut++){let dt=G[ut];L=L.concat(dt)}function J(ut,dt,gt){return dt||re("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(dt,gt)}let Z=L.length;function pt(ut,dt,gt){let Rt,Ct,te,kt=ut.x-dt.x,jt=ut.y-dt.y,Zt=gt.x-ut.x,fe=gt.y-ut.y,H=kt*kt+jt*jt,Me=kt*fe-jt*Zt;if(Math.abs(Me)>Number.EPSILON){let ee=Math.sqrt(H),Se=Math.sqrt(Zt*Zt+fe*fe),St=dt.x-jt/ee,ve=dt.y+kt/ee,lt=gt.x-fe/Se,_t=gt.y+Zt/Se,w=((lt-St)*fe-(_t-ve)*Zt)/(kt*fe-jt*Zt);Rt=St+kt*w-ut.x,Ct=ve+jt*w-ut.y;let M=Rt*Rt+Ct*Ct;if(M<=2)return new vt(Rt,Ct);te=Math.sqrt(M/2)}else{let ee=!1;kt>Number.EPSILON?Zt>Number.EPSILON&&(ee=!0):kt<-Number.EPSILON?Zt<-Number.EPSILON&&(ee=!0):Math.sign(jt)===Math.sign(fe)&&(ee=!0),ee?(Rt=-jt,Ct=kt,te=Math.sqrt(H)):(Rt=kt,Ct=jt,te=Math.sqrt(H/2))}return new vt(Rt/te,Ct/te)}let nt=[];for(let ut=0,dt=Y.length,gt=dt-1,Rt=ut+1;ut<dt;ut++,gt++,Rt++)gt===dt&&(gt=0),Rt===dt&&(Rt=0),nt[ut]=pt(Y[ut],Y[gt],Y[Rt]);let Q=[],it,Dt=nt.concat();for(let ut=0,dt=D;ut<dt;ut++){let gt=G[ut];it=[];for(let Rt=0,Ct=gt.length,te=Ct-1,kt=Rt+1;Rt<Ct;Rt++,te++,kt++)te===Ct&&(te=0),kt===Ct&&(kt=0),it[Rt]=pt(gt[Rt],gt[te],gt[kt]);Q.push(it),Dt=Dt.concat(it)}let Nt;if(m===0)Nt=Xi.triangulateShape(Y,G);else{let ut=[],dt=[];for(let gt=0;gt<m;gt++){let Rt=gt/m,Ct=u*Math.cos(Rt*Math.PI/2),te=_*Math.sin(Rt*Math.PI/2)+y;for(let kt=0,jt=Y.length;kt<jt;kt++){let Zt=J(Y[kt],nt[kt],te);Yt(Zt.x,Zt.y,-Ct),Rt===0&&ut.push(Zt)}for(let kt=0,jt=D;kt<jt;kt++){let Zt=G[kt];it=Q[kt];let fe=[];for(let H=0,Me=Zt.length;H<Me;H++){let ee=J(Zt[H],it[H],te);Yt(ee.x,ee.y,-Ct),Rt===0&&fe.push(ee)}Rt===0&&dt.push(fe)}}Nt=Xi.triangulateShape(ut,dt)}let tt=Nt.length,Mt=_+y;for(let ut=0;ut<Z;ut++){let dt=d?J(L[ut],Dt[ut],Mt):L[ut];x?(g.copy(R.normals[0]).multiplyScalar(dt.x),A.copy(R.binormals[0]).multiplyScalar(dt.y),S.copy(b[0]).add(g).add(A),Yt(S.x,S.y,S.z)):Yt(dt.x,dt.y,0)}for(let ut=1;ut<=h;ut++)for(let dt=0;dt<Z;dt++){let gt=d?J(L[dt],Dt[dt],Mt):L[dt];x?(g.copy(R.normals[ut]).multiplyScalar(gt.x),A.copy(R.binormals[ut]).multiplyScalar(gt.y),S.copy(b[ut]).add(g).add(A),Yt(S.x,S.y,S.z)):Yt(gt.x,gt.y,f/h*ut)}for(let ut=m-1;ut>=0;ut--){let dt=ut/m,gt=u*Math.cos(dt*Math.PI/2),Rt=_*Math.sin(dt*Math.PI/2)+y;for(let Ct=0,te=Y.length;Ct<te;Ct++){let kt=J(Y[Ct],nt[Ct],Rt);Yt(kt.x,kt.y,f+gt)}for(let Ct=0,te=G.length;Ct<te;Ct++){let kt=G[Ct];it=Q[Ct];for(let jt=0,Zt=kt.length;jt<Zt;jt++){let fe=J(kt[jt],it[jt],Rt);x?Yt(fe.x,fe.y+b[h-1].y,b[h-1].x+gt):Yt(fe.x,fe.y,f+gt)}}}Lt(),zt();function Lt(){let ut=s.length/3;if(d){let dt=0,gt=Z*dt;for(let Rt=0;Rt<tt;Rt++){let Ct=Nt[Rt];ne(Ct[2]+gt,Ct[1]+gt,Ct[0]+gt)}dt=h+m*2,gt=Z*dt;for(let Rt=0;Rt<tt;Rt++){let Ct=Nt[Rt];ne(Ct[0]+gt,Ct[1]+gt,Ct[2]+gt)}}else{for(let dt=0;dt<tt;dt++){let gt=Nt[dt];ne(gt[2],gt[1],gt[0])}for(let dt=0;dt<tt;dt++){let gt=Nt[dt];ne(gt[0]+Z*h,gt[1]+Z*h,gt[2]+Z*h)}}n.addGroup(ut,s.length/3-ut,0)}function zt(){let ut=s.length/3,dt=0;rt(Y,dt),dt+=Y.length;for(let gt=0,Rt=G.length;gt<Rt;gt++){let Ct=G[gt];rt(Ct,dt),dt+=Ct.length}n.addGroup(ut,s.length/3-ut,1)}function rt(ut,dt){let gt=ut.length;for(;--gt>=0;){let Rt=gt,Ct=gt-1;Ct<0&&(Ct=ut.length-1);for(let te=0,kt=h+m*2;te<kt;te++){let jt=Z*te,Zt=Z*(te+1),fe=dt+Rt+jt,H=dt+Ct+jt,Me=dt+Ct+Zt,ee=dt+Rt+Zt;Jt(fe,H,Me,ee)}}}function Yt(ut,dt,gt){l.push(ut),l.push(dt),l.push(gt)}function ne(ut,dt,gt){oe(ut),oe(dt),oe(gt);let Rt=s.length/3,Ct=v.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Qt(Ct[0]),Qt(Ct[1]),Qt(Ct[2])}function Jt(ut,dt,gt,Rt){oe(ut),oe(dt),oe(Rt),oe(dt),oe(gt),oe(Rt);let Ct=s.length/3,te=v.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);Qt(te[0]),Qt(te[1]),Qt(te[3]),Qt(te[1]),Qt(te[2]),Qt(te[3])}function oe(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function Qt(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Od(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new so[s.type]().fromJSON(s)),new i(n,t.options)}},Bd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],_=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-f),new vt(d,1-_),new vt(y,1-p)]:[new vt(o,1-l),new vt(h,1-f),new vt(u,1-_),new vt(m,1-p)]}};function Od(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var xn=class i extends Ge{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new k,d=new vt,u=new k,_=new k,y=new k,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(_)}for(let v=0;v<=e;v++){let b=n+v*h*s,x=Math.sin(b),R=Math.cos(b);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*x,f.y=t[A].y,f.z=t[A].x*R,a.push(f.x,f.y,f.z),d.x=v/e,d.y=A/(t.length-1),o.push(d.x,d.y);let g=l[3*A+0]*x,S=l[3*A+1],U=l[3*A+0]*R;c.push(g,S,U)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let x=b+v*t.length,R=x,A=x+t.length,g=x+t.length+1,S=x+1;r.push(R,A,S),r.push(g,S,A)}this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ae=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],_=[],y=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let b=0;b<c;b++){let x=b*f-r;_.push(x,-v,0),y.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let b=v+c*p,x=v+c*(p+1),R=v+1+c*(p+1),A=v+1+c*p;u.push(b,x,A),u.push(x,R,A)}this.setIndex(u),this.setAttribute("position",new Te(_,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Nr=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new k,d=new k,u=[],_=[],y=[],m=[];for(let p=0;p<=n;p++){let v=[],b=p/n,x=a+b*o,R=t*Math.cos(x),A=Math.sqrt(t*t-R*R),g=0;p===0&&a===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let U=S/e,L=s+U*r;f.x=-A*Math.cos(L),f.y=R,f.z=A*Math.sin(L),_.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(U+g,1-b),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let b=h[p][v+1],x=h[p][v],R=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&u.push(b,x,A),(p!==n-1||l<Math.PI)&&u.push(x,R,A)}this.setIndex(u),this.setAttribute("position",new Te(_,3)),this.setAttribute("normal",new Te(y,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var We=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new k,u=new k,_=new k;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let p=0;p<=s;p++){let v=p/s*r;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),_.subVectors(u,d).normalize(),h.push(_.x,_.y,_.z),f.push(p/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,b=(s+1)*(y-1)+m,x=(s+1)*y+m;l.push(p,v,x),l.push(v,b,x)}this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ur=class i extends Ge{constructor(t=new Rr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new vt,h=new k,f=[],d=[],u=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(u,2));function y(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),p()}function m(b){h=t.getPointAt(b/e,h);let x=a.normals[b],R=a.binormals[b];for(let A=0;A<=s;A++){let g=A/s*Math.PI*2,S=Math.sin(g),U=-Math.cos(g);l.x=U*x.x+S*R.x,l.y=U*x.y+S*R.y,l.z=U*x.z+S*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let x=1;x<=s;x++){let R=(s+1)*(b-1)+(x-1),A=(s+1)*b+(x-1),g=(s+1)*b+x,S=(s+1)*(b-1)+x;_.push(R,A,S),_.push(A,g,S)}}function v(){for(let b=0;b<=e;b++)for(let x=0;x<=s;x++)c.x=b/e,c.y=x/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new so[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Bh(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Bh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function Bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Bu={clone:as,merge:ln},kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ao=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fi=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var oo=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lo=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},co=class extends Fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-n;break;case Ql:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*n-e;break;case Ql:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,p=-d*m+2*d*y-d*_,v=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*_+1,b=(-1-u)*m+(1.5+u)*y+.5*_,x=u*m-u*y;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+v*a[c+R]+b*a[l+R]+x*a[f+R];return r}},ho=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},uo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fo=class extends Fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*_;return r}let d=o*2,u=t-1;for(let _=0;_!==o;++_){let y=a[c+_],m=a[l+_],p=u*d+_*2,v=f[p],b=f[p+1],x=t*d+_*2,R=h[x],A=h[x+1],g=Vd(n,e,v,R,s);r[_]=Ou(g,y,b,A,m)}return r}};function Ou(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Vd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ou(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Hd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ia(t.settings)&&(n.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case Jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ia(this.settings)&&(Oh(this.settings.inTangents,t),Oh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ia(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let _=0;_!==n;++_){let y=e[f+_];if(y!==e[d+_]||y!==e[u+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Xa;var Pi=class extends En{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=dr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};po.prototype.ValueTypeName="color";var mo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="number";var go=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends En{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=dr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="vector";var xo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],_=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zu=new xo,yo=class{constructor(t){this.manager=t!==void 0?t:zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qi=class extends Os{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zl=new Re,kh=new k,Gh=new k,Or=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},La=new k,Da=new Hn,zn=new k,zr=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(La,Da,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(La,Da,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Da,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new k,Hh=new vt,Vh=new vt,$e=class extends zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Vh),e.subVectors(Vh,Hh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nc=class extends Or{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0}},zs=class extends Os{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},kr=class extends zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ic=class extends Or{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Os{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=-90,As=1,ks=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Ts,As,t,e);s.layers=this.layers,this.add(s);let r=new $e(Ts,As,t,e);r.layers=this.layers,this.add(r);let a=new $e(Ts,As,t,e);a.layers=this.layers,this.add(a);let o=new $e(Ts,As,t,e);o.layers=this.layers,this.add(o);let l=new $e(Ts,As,t,e);l.layers=this.layers,this.add(l);let c=new $e(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},vo=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nc="\\[\\]\\.:\\/",Wd=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",Xd="[^"+Nc.replace("\\.","")+"]",qd=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Yd=/(WCOD+)?/.source.replace("WCOD",Xd),Zd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),$d=new RegExp("^"+qd+Yd+Zd+Jd+"$"),Kd=["material","materials","bones","map"],sc=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wd,"")}static parseTrackName(t){let e=$d.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=sc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ox=new Float32Array(1);var Wh=new Re,ts=class{constructor(t,e,n=0,s=1/0){this.ray=new Ds(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wh),this}intersectObject(t,e=!0,n=[]){return rc(t,this,n,e),n.sort(Xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rc(t[s],this,n,e);return n.sort(Xh),n}};function Xh(i,t){return i.distance-t.distance}function rc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)rc(r[a],t,e,!0)}}var Hc=class Hc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Hc.prototype.isMatrix2=!0;var ac=Hc;function Bc(i,t,e,n){let s=Qd(n);switch(e){case Tc:return i*t;case wc:return i*t/s.components*s.byteLength;case Co:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case Ro:return i*t*2/s.components*s.byteLength;case Ac:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case Hr:case Vr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:case Do:return Math.max(i,16)*Math.max(t,8)/4;case Po:case Lo:return Math.max(i,8)*Math.max(t,8)/2;case No:case Uo:case Oo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case qr:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yr:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qd(i){switch(i){case yn:case Mc:return{byteLength:1,components:1};case Ws:case Sc:case Bn:return{byteLength:2,components:1};case Ao:case wo:return{byteLength:2,components:4};case Nn:case To:case Un:return{byteLength:4,components:1};case bc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function lf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<f.length;u++){let _=f[d],y=f[u];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++d,f[d]=y)}f.length=d+1;for(let u=0,_=f.length;u<_;u++){let y=f[u];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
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
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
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
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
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
#endif`,hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pp=`#ifdef USE_IRIDESCENCE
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
#endif`,mp=`#ifdef USE_BUMPMAP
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Tp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,qp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,Qp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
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
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,_m=`#define LAMBERT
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
}`,xm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,wm=`#define TOON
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
}`,Cm=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:ep,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:sp,alphatest_fragment:rp,alphatest_pars_fragment:ap,aomap_fragment:op,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:hp,begin_vertex:up,beginnormal_vertex:fp,bsdfs:dp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:xp,clipping_planes_vertex:yp,color_fragment:vp,color_pars_fragment:Mp,color_pars_vertex:Sp,color_vertex:bp,common:Ep,defaultnormal_vertex:Tp,displacementmap_pars_vertex:Ap,displacementmap_vertex:wp,emissivemap_fragment:Cp,emissivemap_pars_fragment:Rp,colorspace_fragment:Fp,colorspace_pars_fragment:Pp,envmap_fragment:Ip,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Dp,envmap_pars_vertex:Np,envmap_physical_pars_fragment:qp,envmap_vertex:Up,fog_vertex:Bp,fog_pars_vertex:Op,fog_fragment:zp,fog_pars_fragment:kp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Hp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Wp,lights_pars_begin:Xp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:Jp,lights_phong_pars_fragment:$p,lights_physical_fragment:Kp,lights_physical_pars_fragment:Qp,lights_fragment_begin:jp,lights_fragment_maps:t0,lights_fragment_end:e0,lightprobes_pars_fragment:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:f0,morphinstance_vertex:d0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:_0,normal_fragment_begin:x0,normal_fragment_maps:y0,normal_pars_fragment:v0,normal_pars_vertex:M0,normal_vertex:S0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:w0,opaque_fragment:C0,packing:R0,premultiplied_alpha_fragment:F0,project_vertex:P0,dithering_fragment:I0,dithering_pars_fragment:L0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:B0,shadowmap_vertex:O0,shadowmask_pars_fragment:z0,skinbase_vertex:k0,skinning_pars_vertex:G0,skinning_vertex:H0,skinnormal_vertex:V0,specularmap_fragment:W0,specularmap_pars_fragment:X0,tonemapping_fragment:q0,tonemapping_pars_fragment:Y0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:$0,uv_pars_vertex:K0,uv_vertex:Q0,worldpos_vertex:j0,background_vert:tm,background_frag:em,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:am,depth_frag:om,distance_vert:lm,distance_frag:cm,equirect_vert:hm,equirect_frag:um,linedashed_vert:fm,linedashed_frag:dm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:_m,meshmatcap_vert:xm,meshmatcap_frag:ym,meshnormal_vert:vm,meshnormal_frag:Mm,meshphong_vert:Sm,meshphong_frag:bm,meshphysical_vert:Em,meshphysical_frag:Tm,meshtoon_vert:Am,meshtoon_frag:wm,points_vert:Cm,points_frag:Rm,shadow_vert:Fm,shadow_frag:Pm,sprite_vert:Im,sprite_frag:Lm},Bt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Zn={basic:{uniforms:ln([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:ln([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:ln([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:ln([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:ln([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new ue(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:ln([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:ln([Bt.points,Bt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:ln([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:ln([Bt.common,Bt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:ln([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:ln([Bt.sprite,Bt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:ln([Bt.common,Bt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:ln([Bt.lights,Bt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Zn.physical={uniforms:ln([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var cl={r:0,b:0,g:0},Dm=new Re,cf=new le;cf.set(-1,0,0,0,1,0,0,0,1);function Nm(i,t,e,n,s,r){let a=new ue(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let x=v.backgroundBlurriness>0;b=t.get(b,x)}return b}function _(v){let b=!1,x=u(v);x===null?m(a,o):x&&x.isColor&&(m(x,1),b=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,b){let x=u(b);x&&x.isCubeTexture?(c===void 0&&(c=new _n(new Dn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:as(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cf),c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ce,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new _n(new Ae(2,2),new Xn({name:"BackgroundMaterial",uniforms:as(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(cl,Dc(i)),e.buffers.color.setClear(cl.r,cl.g,cl.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:_,addToRenderList:y,dispose:p}}function Um(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(G,F,$,D,Y){let J=!1,Z=f(G,D,$,F);r!==Z&&(r=Z,c(r.object)),J=u(G,D,$,Y),J&&_(G,D,$,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,x(G,F,$,D),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function f(G,F,$,D){let Y=D.wireframe===!0,J=n[F.id];J===void 0&&(J={},n[F.id]=J);let Z=G.isInstancedMesh===!0?G.id:0,pt=J[Z];pt===void 0&&(pt={},J[Z]=pt);let nt=pt[$.id];nt===void 0&&(nt={},pt[$.id]=nt);let Q=nt[Y];return Q===void 0&&(Q=d(l()),nt[Y]=Q),Q}function d(G){let F=[],$=[],D=[];for(let Y=0;Y<e;Y++)F[Y]=0,$[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:$,attributeDivisors:D,object:G,attributes:{},index:null}}function u(G,F,$,D){let Y=r.attributes,J=F.attributes,Z=0,pt=$.getAttributes();for(let nt in pt)if(pt[nt].location>=0){let it=Y[nt],Dt=J[nt];if(Dt===void 0&&(nt==="instanceMatrix"&&G.instanceMatrix&&(Dt=G.instanceMatrix),nt==="instanceColor"&&G.instanceColor&&(Dt=G.instanceColor)),it===void 0||it.attribute!==Dt||Dt&&it.data!==Dt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==D}function _(G,F,$,D){let Y={},J=F.attributes,Z=0,pt=$.getAttributes();for(let nt in pt)if(pt[nt].location>=0){let it=J[nt];it===void 0&&(nt==="instanceMatrix"&&G.instanceMatrix&&(it=G.instanceMatrix),nt==="instanceColor"&&G.instanceColor&&(it=G.instanceColor));let Dt={};Dt.attribute=it,it&&it.data&&(Dt.data=it.data),Y[nt]=Dt,Z++}r.attributes=Y,r.attributesNum=Z,r.index=D}function y(){let G=r.newAttributes;for(let F=0,$=G.length;F<$;F++)G[F]=0}function m(G){p(G,0)}function p(G,F){let $=r.newAttributes,D=r.enabledAttributes,Y=r.attributeDivisors;$[G]=1,D[G]===0&&(i.enableVertexAttribArray(G),D[G]=1),Y[G]!==F&&(i.vertexAttribDivisor(G,F),Y[G]=F)}function v(){let G=r.newAttributes,F=r.enabledAttributes;for(let $=0,D=F.length;$<D;$++)F[$]!==G[$]&&(i.disableVertexAttribArray($),F[$]=0)}function b(G,F,$,D,Y,J,Z){Z===!0?i.vertexAttribIPointer(G,F,$,Y,J):i.vertexAttribPointer(G,F,$,D,Y,J)}function x(G,F,$,D){y();let Y=D.attributes,J=$.getAttributes(),Z=F.defaultAttributeValues;for(let pt in J){let nt=J[pt];if(nt.location>=0){let Q=Y[pt];if(Q===void 0&&(pt==="instanceMatrix"&&G.instanceMatrix&&(Q=G.instanceMatrix),pt==="instanceColor"&&G.instanceColor&&(Q=G.instanceColor)),Q!==void 0){let it=Q.normalized,Dt=Q.itemSize,Nt=t.get(Q);if(Nt===void 0)continue;let tt=Nt.buffer,Mt=Nt.type,Lt=Nt.bytesPerElement,zt=Mt===i.INT||Mt===i.UNSIGNED_INT||Q.gpuType===To;if(Q.isInterleavedBufferAttribute){let rt=Q.data,Yt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,ne=Q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Jt=0;Jt<nt.locationSize;Jt++)p(nt.location+Jt,rt.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Jt=0;Jt<nt.locationSize;Jt++)m(nt.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Jt=0;Jt<nt.locationSize;Jt++)b(nt.location+Jt,Dt/nt.locationSize,Mt,it,Yt*Lt,(ne+Dt/nt.locationSize*Jt)*Lt,zt)}else{if(Q.isInstancedBufferAttribute){for(let rt=0;rt<nt.locationSize;rt++)p(nt.location+rt,Q.meshPerAttribute);G.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let rt=0;rt<nt.locationSize;rt++)m(nt.location+rt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let rt=0;rt<nt.locationSize;rt++)b(nt.location+rt,Dt/nt.locationSize,Mt,it,Dt*Lt,Dt/nt.locationSize*rt*Lt,zt)}}else if(Z!==void 0){let it=Z[pt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(nt.location,it);break;case 3:i.vertexAttrib3fv(nt.location,it);break;case 4:i.vertexAttrib4fv(nt.location,it);break;default:i.vertexAttrib1fv(nt.location,it)}}}}v()}function R(){U();for(let G in n){let F=n[G];for(let $ in F){let D=F[$];for(let Y in D){let J=D[Y];for(let Z in J)h(J[Z].object),delete J[Z];delete D[Y]}}delete n[G]}}function A(G){if(n[G.id]===void 0)return;let F=n[G.id];for(let $ in F){let D=F[$];for(let Y in D){let J=D[Y];for(let Z in J)h(J[Z].object),delete J[Z];delete D[Y]}}delete n[G.id]}function g(G){for(let F in n){let $=n[F];for(let D in $){let Y=$[D];if(Y[G.id]===void 0)continue;let J=Y[G.id];for(let Z in J)h(J[Z].object),delete J[Z];delete Y[G.id]}}}function S(G){for(let F in n){let $=n[F],D=G.isInstancedMesh===!0?G.id:0,Y=$[D];if(Y!==void 0){for(let J in Y){let Z=Y[J];for(let pt in Z)h(Z[pt].object),delete Z[pt];delete Y[J]}delete $[D],Object.keys($).length===0&&delete n[F]}}}function U(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function Bm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Om(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==On&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==yn&&g!==Un&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:x,maxSamples:R,samples:A}}function zm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,x=p.clippingState||null;l.value=x,x=h(_,d,b,u);for(let R=0;R!==b;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,_){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let p=u+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=u;b!==y;++b,x+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var $r=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:es});r.uniforms.tEquirect.value=e;let a=new _n(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=un),new ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ku=256,km=3,Gm=20,hf=256,uf=16,Hm=3,Vm=new k,Wm=new ue,ul=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new _n(new Dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Wm));let m=new ks(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ku,Cu(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Vs?this._setSize(t.image.length===0?ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gu(t,!1,!1),n=Math.log2(t)-km;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ss||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xm(),this._integrationMaterial=qm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/uf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(hf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ym());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Gu(i,t,e){return new $r(i,{minFilter:pi,generateMipmaps:t,type:Bn,colorSpace:pr,depthBuffer:e})}function Kr(i,t,e){return new Xn({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:dn,blending:es,depthTest:!1,depthWrite:!1})}function Xm(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function qm(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function Ym(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gm}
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
	`)}function Hu(){return Kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vu(){return Kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===So||u===bo)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let y=new $r(_.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,_=u===So||u===bo,y=u===ss||u===Vs;if(_||y){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ul(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return _&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new ul(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===So?d.mapping=ss:u===bo&&(d.mapping=Vs),d}function l(d){let u=0,_=6;for(let y=0;y<_;y++)d[y]!==void 0&&u++;return u===_}function c(d){let u=d.target;u.removeEventListener("dispose",c);let _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Jm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hr("WebGLRenderer: "+n+" extension not supported."),s}}}function $m(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function f(_){let y=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,b=m.count>=65535?vr:yr,x=new b(Math.ceil(v/3)*6,1),R=x.array;if(y!==null){let g=y.array;p=y.version;for(let S=0,U=0;S<v;S+=3){let L=g[S+0],G=g[S+1],F=g[S+2];R[U++]=L,R[U++]=G,R[U++]=G,R[U++]=F,R[U++]=F,R[U++]=L}}else{p=m.version;for(let g=0,S=0;g<v;g+=3){let U=g+0,L=g+1,G=g+2;R[S++]=U,R[S++]=L,R[S++]=L,R[S++]=G,R[S++]=G,R[S++]=U}}x.version=p;let A=r.get(_);A&&t.remove(A),r.set(_,x)}function d(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&f(_)}else f(_);return r.get(_)}function u(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function Km(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let y=0;for(let m=0;m<u;m++)y+=d[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jm(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;u===!0&&(b=1),_===!0&&(b=2),y===!0&&(b=3);let x=o.attributes.position.count*b,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*R*4*f),g=new xr(A,x,R,f);g.type=Un,g.needsUpdate=!0;let S=b*4;for(let L=0;L<f;L++){let G=m[L],F=p[L],$=v[L],D=x*R*4*L;for(let Y=0;Y<G.count;Y++){let J=Y*S;u===!0&&(s.fromBufferAttribute(G,Y),A[D+J+0]=s.x,A[D+J+1]=s.y,A[D+J+2]=s.z,A[D+J+3]=0),_===!0&&(s.fromBufferAttribute(F,Y),A[D+J+4]=s.x,A[D+J+5]=s.y,A[D+J+6]=s.z,A[D+J+7]=0),y===!0&&(s.fromBufferAttribute($,Y),A[D+J+8]=s.x,A[D+J+9]=s.y,A[D+J+10]=s.z,A[D+J+11]=$.itemSize===4?s.w:1)}}d={count:f,texture:g,size:new vt(x,R)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let _=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function tg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var eg={[pc]:"LINEAR_TONE_MAPPING",[mc]:"REINHARD_TONE_MAPPING",[gc]:"CINEON_TONE_MAPPING",[is]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[yc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function ng(i,t,e,n,s,r){let a=new Sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ge;h.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Te([0,2,0,0,2,0],2));let f=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _n(h,f),u=new kr(-1,1,1,-1,0,1),_=null,y=null,m=!1,p,v=null,b=[],x=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let g=0;g<b.length;g++){let S=b[g];S.setSize&&S.setSize(R,A)}},this.setEffects=function(R){b=R,x=b.length>0&&b[0].isRenderPass===!0;let A=a.width,g=a.height;b.length>0&&o===null&&(o=new Sn(A,g,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(A,g,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(U=>U.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ui(A,g),r===!0&&(c.format=mi,c.type=rs)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let U=0;U<b.length;U++){let L=b[U];L.setSize&&L.setSize(A,g),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,A){if(m||R.toneMapping===qn&&b.length===0)return!1;if(v=A,A!==null){let g=A.width,S=A.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return x===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=qn,!0},this.hasRenderPass=function(){return x},this.end=function(R,A){R.toneMapping=p,m=!0;let g=a,S=o;for(let U=0;U<b.length;U++){let L=b[U];L.enabled!==!1&&(L.render(R,S,g,A),L.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(_!==R.outputColorSpace||y!==R.toneMapping){_=R.outputColorSpace,y=R.toneMapping,f.defines={},ye.getTransfer(_)===Ce&&(f.defines.SRGB_TRANSFER="");let U=eg[y];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(v),R.render(d,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var ff=new fn,df=new ui(1,1),pf=new Er(1),mf=new xr,gf=new Ja,_f=new Sr,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fl(i,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),Ye(e,n)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),Ye(e,n)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),Ye(e,n)}}function hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function dl(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dl(df):r=ff,e.setTexture2D(t||r,s)}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gf,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dl(pf):r=_f,e.setTextureCube(t||r,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mf,s)}function Sg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return fg;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return Mg}}function bg(i,t){i.uniform1fv(this.addr,t)}function Eg(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Tg(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function Ag(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function wg(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cg(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rg(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fg(i,t){i.uniform1iv(this.addr,t)}function Pg(i,t){i.uniform2iv(this.addr,t)}function Ig(i,t){i.uniform3iv(this.addr,t)}function Lg(i,t){i.uniform4iv(this.addr,t)}function Dg(i,t){i.uniform1uiv(this.addr,t)}function Ng(i,t){i.uniform2uiv(this.addr,t)}function Ug(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function Og(i,t,e){let n=this.cache,s=t.length,r=fl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=dl(df):a=ff;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function zg(i,t,e){let n=this.cache,s=t.length,r=fl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gf,r[a])}function kg(i,t,e){let n=this.cache,s=t.length,r=fl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=dl(pf):a=_f;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Gg(i,t,e){let n=this.cache,s=t.length,r=fl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mf,r[a])}function Hg(i){switch(i){case 5126:return bg;case 35664:return Eg;case 35665:return Tg;case 35666:return Ag;case 35674:return wg;case 35675:return Cg;case 35676:return Rg;case 5124:case 35670:return Fg;case 35667:case 35671:return Pg;case 35668:case 35672:return Ig;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ng;case 36295:return Ug;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Gg}}var Xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sg(e.type)}},qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hg(e.type)}},Yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function Ju(i,t){i.seq.push(t),i.map[t.id]=t}function Vg(i,t,e){let n=i.name,s=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ju(e,c===void 0?new Xc(o,i,t):new qc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Yc(o),Ju(e,f)),e=f}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $u(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wg=37297,Xg=0;function qg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ku=new le;function Yg(i){ye._getMatrix(Ku,ye.workingColorSpace,i);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qg(i.getShaderSource(t),o)}else return r}function Zg(i,t){let e=Yg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jg={[pc]:"Linear",[mc]:"Reinhard",[gc]:"Cineon",[is]:"ACESFilmic",[xc]:"AgX",[yc]:"Neutral",[_c]:"Custom"};function $g(i,t){let e=Jg[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hl=new k;function Kg(){ye.getLuminanceCoefficients(hl);let i=hl.x.toFixed(4),t=hl.y.toFixed(4),e=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function jg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Jr(i){return i!==""}function ju(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(e_,n_)}function n_(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(i_,s_)}function s_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var r_={[di]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function a_(i){return r_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o_={[Vs]:"ENVMAP_MODE_REFRACTION"};function l_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c_={[dc]:"ENVMAP_BLENDING_MULTIPLY",[du]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function h_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c_[i.combine]||"ENVMAP_BLENDING_NONE"}function u_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l_(e),f=h_(e),d=Qg(e),u=jg(r),_=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Jr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Jr).join(`
`),m.length>0&&(m+=`
`)):(y=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),m=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?de.tonemapping_pars_fragment:"",e.toneMapping!==qn?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Zg("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),a=Zc(a),a=ju(a,e),a=tf(a,e),o=Zc(o),o=ju(o,e),o=tf(o,e),a=ef(a),o=ef(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+y+a,b=p+m+o,x=$u(s,s.VERTEX_SHADER,v),R=$u(s,s.FRAGMENT_SHADER,b);s.attachShader(_,x),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(x)||"",$=s.getShaderInfoLog(R)||"",D=G.trim(),Y=F.trim(),J=$.trim(),Z=!0,pt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,R);else{let nt=Qu(s,x,"vertex"),Q=Qu(s,R,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+nt+`
`+Q)}else D!==""?se("WebGLProgram: Program Info Log:",D):(Y===""||J==="")&&(pt=!1);pt&&(L.diagnostics={runnable:Z,programLog:D,vertexShader:{log:Y,prefix:y},fragmentShader:{log:J,prefix:m}})}s.deleteShader(x),s.deleteShader(R),g=new Xs(s,_),S=t_(s,_)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,Wg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=R,this}var f_=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=f_++,this.code=t,this.usedTimes=0}};function d_(i){return i===Di||i===qr||i===Yr}function p_(i,t,e,n,s,r){let a=new Is,o=new Jc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,U,L,G,F){let $=L.fog,D=G.geometry,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Z=t.get(g.envMap||Y,J),pt=d[g.type],nt=n.precision;g.precision!==null&&(nt=n.getMaxPrecision(g.precision),nt!==g.precision&&se("WebGLProgram.getParameters:",g.precision,"not supported, using",nt,"instead."));let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,it=Q!==void 0?Q.length:0,Dt=0;D.morphAttributes.position!==void 0&&(Dt=1),D.morphAttributes.normal!==void 0&&(Dt=2),D.morphAttributes.color!==void 0&&(Dt=3);let Nt,tt,Mt,Lt;if(pt){let Pt=Zn[pt];Nt=Pt.vertexShader,tt=Pt.fragmentShader}else{Nt=g.vertexShader,tt=g.fragmentShader;let Pt=o.getVertexShaderStage(g),ce=o.getFragmentShaderStage(g);o.update(g,Pt,ce),Mt=Pt.id,Lt=ce.id}let zt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Yt=G.isInstancedMesh===!0,ne=G.isBatchedMesh===!0,Jt=!!g.map,oe=!!g.matcap,Qt=!!Z,ut=Qt&&Z.isPMREMTexture===!0,dt=!!g.aoMap,gt=!!g.lightMap,Rt=!!g.bumpMap&&g.wireframe===!1,Ct=!!g.normalMap,te=!!g.displacementMap,kt=!!g.emissiveMap,jt=!!g.metalnessMap,Zt=!!g.roughnessMap,fe=g.anisotropy>0,H=g.clearcoat>0,Me=g.diffuseRoughness>0,ee=g.dispersion>0,Se=g.retroreflectivity>0,St=g.iridescence>0,ve=g.sheen>0,lt=g.transmission>0,_t=fe&&!!g.anisotropyMap,w=H&&!!g.clearcoatMap,M=H&&!!g.clearcoatNormalMap,q=H&&!!g.clearcoatRoughnessMap,ht=Me&&!!g.diffuseRoughnessMap,ct=St&&!!g.iridescenceMap,Et=St&&!!g.iridescenceThicknessMap,B=ve&&!!g.sheenColorMap,z=ve&&!!g.sheenRoughnessMap,V=!!g.specularMap,st=!!g.specularColorMap,I=!!g.specularIntensityMap,W=lt&&!!g.transmissionMap,K=lt&&!!g.thicknessMap,yt=!!g.gradientMap,xt=!!g.alphaMap,bt=g.alphaTest>0,Ut=!!g.alphaHash,ie=!!g.extensions,mt=qn;g.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Gt=ut?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,ae={shaderID:pt,shaderType:g.type,shaderName:g.name,vertexShader:Nt,fragmentShader:tt,defines:g.defines,customVertexShaderID:Mt,customFragmentShaderID:Lt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:nt,batching:ne,batchingColor:ne&&G._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&G.instanceColor!==null,instancingMorph:Yt&&G.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Jt,matcap:oe,envMap:Qt,envMapMode:Qt&&Z.mapping,envMapPMREM:ut,envMapMaxLod:ut?Gt.length-1:null,envMapSize:ut?Gt[0].width:null,aoMap:dt,lightMap:gt,bumpMap:Rt,normalMap:Ct,displacementMap:te,emissiveMap:kt,normalMapObjectSpace:Ct&&g.normalMapType===_u,normalMapTangentSpace:Ct&&g.normalMapType===ol,packedNormalMap:Ct&&g.normalMapType===ol&&d_(g.normalMap.format),metalnessMap:jt,roughnessMap:Zt,anisotropy:fe,anisotropyMap:_t,clearcoat:H,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:Me,diffuseRoughnessMap:ht,dispersion:ee,retroreflection:Se,iridescence:St,iridescenceMap:ct,iridescenceThicknessMap:Et,sheen:ve,sheenColorMap:B,sheenRoughnessMap:z,specularMap:V,specularColorMap:st,specularIntensityMap:I,transmission:lt,transmissionMap:W,thicknessMap:K,gradientMap:yt,opaque:g.transparent===!1&&g.blending===Hs&&g.alphaToCoverage===!1,alphaMap:xt,alphaTest:bt,alphaHash:Ut,combine:g.combine,mapUv:Jt&&u(g.map.channel),aoMapUv:dt&&u(g.aoMap.channel),lightMapUv:gt&&u(g.lightMap.channel),bumpMapUv:Rt&&u(g.bumpMap.channel),normalMapUv:Ct&&u(g.normalMap.channel),displacementMapUv:te&&u(g.displacementMap.channel),emissiveMapUv:kt&&u(g.emissiveMap.channel),metalnessMapUv:jt&&u(g.metalnessMap.channel),roughnessMapUv:Zt&&u(g.roughnessMap.channel),anisotropyMapUv:_t&&u(g.anisotropyMap.channel),clearcoatMapUv:w&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:B&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:z&&u(g.sheenRoughnessMap.channel),specularMapUv:V&&u(g.specularMap.channel),specularColorMapUv:st&&u(g.specularColorMap.channel),specularIntensityMapUv:I&&u(g.specularIntensityMap.channel),transmissionMapUv:W&&u(g.transmissionMap.channel),thicknessMapUv:K&&u(g.thicknessMap.channel),alphaMapUv:xt&&u(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ct||fe),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!D.attributes.uv&&(Jt||xt),fog:!!$,useFog:g.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&Ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Jt&&g.map.isVideoTexture===!0&&ye.getTransfer(g.map.colorSpace)===Ce,decodeVideoTextureEmissive:kt&&g.emissiveMap.isVideoTexture===!0&&ye.getTransfer(g.emissiveMap.colorSpace)===Ce,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Fe,flipSided:g.side===dn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ie&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&g.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)S.push(U),S.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(m(S,g),p(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let S=d[g.type],U;if(S){let L=Zn[S];U=Bu.clone(L.uniforms)}else U=g.uniforms;return U}function b(g,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new u_(i,S,g,s),c.push(U),h.set(S,U)),U}function x(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:x,releaseShaderCache:R,programs:c,dispose:A}}function m_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,_,y,m,p){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:_,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:p},i[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=_,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=m,v.group=p),t++,v}function l(d,u,_,y,m,p,v){v.reversedDepth===!0&&(m=-m);let b=o(d,u,_,y,m,p);_.transmission>0?n.push(b):_.transparent===!0?s.push(b):e.push(b)}function c(d,u,_,y,m,p){let v=o(d,u,_,y,m,p);_.transmission>0?n.unshift(v):_.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,u){e.length>1&&e.sort(d||g_),n.length>1&&n.sort(u||sf),s.length>1&&s.sort(u||sf)}function f(){for(let d=t,u=i.length;d<u;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function __(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new rf,i.set(n,[a])):s>=r.length?(a=new rf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ue};break;case"SpotLight":e={position:new k,direction:new k,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v_=0;function M_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function S_(i){let t=new x_,e=y_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Re,a=new Re;function o(c){let h=0,f=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let u=0,_=0,y=0,m=0,p=0,v=0,b=0,x=0,R=0,A=0,g=0,S=0,U=0,L=0;c.sort(M_);for(let F=0,$=c.length;F<$;F++){let D=c[F],Y=D.color,J=D.intensity,Z=D.distance,pt=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Di?pt=D.shadow.map.texture:pt=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=Y.r*J,f+=Y.g*J,d+=Y.b*J;else if(D.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(D.sh.coefficients[nt],J);L++}else if(D.isSunLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,it=e.get(D);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[_]=it,n.sunShadowMap[_]=pt;let Dt=Q.getViewportCount();for(let Nt=0;Nt<Dt;Nt++)n.sunShadowMatrix[y+Nt]=Q.getMatrix(Nt),n.sunShadowCascade[y+Nt]=Q._cascadeData[Nt];y+=Dt,_++}n.sun[u]=nt,u++}else if(D.isDirectionalLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Q=D.shadow,it=e.get(D);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=pt,n.directionalShadowMatrix[m]=D.shadow.matrix,R++}n.directional[m]=nt,m++}else if(D.isSpotLight){let nt=t.get(D);nt.position.setFromMatrixPosition(D.matrixWorld),nt.color.copy(Y).multiplyScalar(J),nt.distance=Z,nt.coneCos=Math.cos(D.angle),nt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),nt.decay=D.decay,n.spot[v]=nt;let Q=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,Q.updateMatrices(D),D.castShadow&&U++),n.spotLightMatrix[v]=Q.matrix,D.castShadow){let it=e.get(D);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,n.spotShadow[v]=it,n.spotShadowMap[v]=pt,g++}v++}else if(D.isRectAreaLight){let nt=t.get(D);nt.color.copy(Y).multiplyScalar(J),nt.halfWidth.set(D.width*.5,0,0),nt.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=nt,b++}else if(D.isPointLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),nt.distance=D.distance,nt.decay=D.decay,D.castShadow){let Q=D.shadow,it=e.get(D);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,it.shadowCameraNear=Q.camera.near,it.shadowCameraFar=Q.camera.far,n.pointShadow[p]=it,n.pointShadowMap[p]=pt,n.pointShadowMatrix[p]=D.shadow.matrix,A++}n.point[p]=nt,p++}else if(D.isHemisphereLight){let nt=t.get(D);nt.skyColor.copy(D.color).multiplyScalar(J),nt.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[x]=nt,x++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let G=n.hash;(G.sunLength!==u||G.directionalLength!==m||G.pointLength!==p||G.spotLength!==v||G.rectAreaLength!==b||G.hemiLength!==x||G.numSunShadows!==_||G.numDirectionalShadows!==R||G.numPointShadows!==A||G.numSpotShadows!==g||G.numSpotMaps!==S||G.numLightProbes!==L)&&(n.sun.length=u,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=p,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=L,G.sunLength=u,G.directionalLength=m,G.pointLength=p,G.spotLength=v,G.rectAreaLength=b,G.hemiLength=x,G.numSunShadows=_,G.numDirectionalShadows=R,G.numPointShadows=A,G.numSpotShadows=g,G.numSpotMaps=S,G.numLightProbes=L,n.version=v_++)}function l(c,h){let f=0,d=0,u=0,_=0,y=0,m=0,p=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let x=c[v];if(x.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(p),f++}else if(x.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(x.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),_++}else if(x.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(x.width*.5,0,0),R.halfHeight.set(0,x.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let R=n.point[u];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function af(i){let t=new S_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function b_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new af(i),t.set(s,[o])):r>=a.length?(o=new af(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,A_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],w_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],of=new Re,Zr=new k,Wc=new k;function C_(i,t,e){let n=new Ai,s=new vt,r=new vt,a=new Ue,o=new oo,l=new lo,c={},h=e.maxTextureSize,f={[Li]:dn,[dn]:Li,[Fe]:Fe},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:E_,fragmentShader:T_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let _=new Ge;_.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _n(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=di;let p=this.type;this.render=function(A,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Zh&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=di);let U=i.getRenderTarget(),L=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),F=i.state;F.setBlending(es),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let $=p!==this.type;$&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Y=>Y.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Y=A.length;D<Y;D++){let J=A[D],Z=J.shadow;if(Z===void 0){se("WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let pt=Z.getFrameExtents();s.multiply(pt),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,Z.mapSize.y=r.y));let nt=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=nt,Z.map===null||$===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Gs){if(J.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Sn(s.x,s.y,{format:Di,type:Bn,minFilter:un,magFilter:un,generateMipmaps:!1}),Z.map.texture.name=J.name+".shadowMap",Z.map.depthTexture=new ui(s.x,s.y,Un),Z.map.depthTexture.name=J.name+".shadowMapDepth",Z.map.depthTexture.format=ci,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Qe,Z.map.depthTexture.magFilter=Qe}else J.isPointLight?(Z.map=new $r(s.x),Z.map.depthTexture=new Er(s.x,Nn)):(Z.map=new Sn(s.x,s.y),Z.map.depthTexture=new ui(s.x,s.y,Nn)),Z.map.depthTexture.name=J.name+".shadowMap",Z.map.depthTexture.format=ci,this.type===di?(Z.map.depthTexture.compareFunction=nt?Rc:Cc,Z.map.depthTexture.minFilter=un,Z.map.depthTexture.magFilter=un):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Qe,Z.map.depthTexture.magFilter=Qe);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let Q=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();J.isPointLight!==!0&&Z.updateMatrices(J,S);let it=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:S.layers;for(let Dt=0;Dt<Q;Dt++){let Nt=Z.getCamera(Dt);if(J.isPointLight){let tt=Z.camera,Mt=Z.matrix,Lt=J.distance||tt.far;Lt!==tt.far&&(tt.far=Lt,tt.updateProjectionMatrix()),Zr.setFromMatrixPosition(J.matrixWorld),tt.position.copy(Zr),Wc.copy(tt.position),Wc.add(A_[Dt]),tt.up.copy(w_[Dt]),tt.lookAt(Wc),tt.updateMatrixWorld(),Mt.makeTranslation(-Zr.x,-Zr.y,-Zr.z),of.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(of,tt.coordinateSystem,tt.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Dt),i.clear();else{Dt===0&&(i.setRenderTarget(Z.map),i.clear());let tt=Z.getViewport(Dt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),F.viewport(a)}n=Z.getFrustum(Dt),x(g,S,Nt,J,it,this.type)}Z.isPointLightShadow!==!0&&this.type===Gs&&v(Z,S),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(U,L,G)};function v(A,g){let S=t.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new Sn(s.x,s.y,{format:Di,type:Bn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,y,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(g,null,S,u,y,null)}function b(A,g,S,U){let L=null,G=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(G!==void 0)L=G;else if(L=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=L.uuid,$=g.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let Y=D[$];Y===void 0&&(Y=L.clone(),D[$]=Y,g.addEventListener("dispose",R)),L=Y}if(L.visible=g.visible,L.wireframe=g.wireframe,U===Gs?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:f[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let F=i.properties.get(L);F.light=S}return L}function x(A,g,S,U,L,G){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===Gs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let D=t.update(A),Y=A.material;if(Array.isArray(Y)){let J=D.groups;for(let Z=0,pt=J.length;Z<pt;Z++){let nt=J[Z],Q=Y[nt.materialIndex];if(Q&&Q.visible){let it=b(A,Q,U,G);A.onBeforeShadow(i,A,g,S,D,it,nt),i.renderBufferDirect(S,null,D,it,A,nt),A.onAfterShadow(i,A,g,S,D,it,nt)}}}else if(Y.visible){let J=b(A,Y,U,G);A.onBeforeShadow(i,A,g,S,D,J,null),i.renderBufferDirect(S,null,D,J,A,null),A.onAfterShadow(i,A,g,S,D,J,null)}}let $=A.children;for(let D=0,Y=$.length;D<Y;D++)x($[D],g,S,U,L,G)}function R(A){A.target.removeEventListener("dispose",R);for(let S in c){let U=c[S],L=A.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function R_(i,t){function e(){let I=!1,W=new Ue,K=null,yt=new Ue(0,0,0,0);return{setMask:function(xt){K!==xt&&!I&&(i.colorMask(xt,xt,xt,xt),K=xt)},setLocked:function(xt){I=xt},setClear:function(xt,bt,Ut,ie,mt){mt===!0&&(xt*=ie,bt*=ie,Ut*=ie),W.set(xt,bt,Ut,ie),yt.equals(W)===!1&&(i.clearColor(xt,bt,Ut,ie),yt.copy(W))},reset:function(){I=!1,K=null,yt.set(-1,0,0,0)}}}function n(){let I=!1,W=!1,K=null,yt=null,xt=null;return{setReversed:function(bt){if(W!==bt){let Ut=t.get("EXT_clip_control");bt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),W=bt;let ie=xt;xt=null,this.setClear(ie)}},getReversed:function(){return W},setTest:function(bt){bt?rt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(bt){K!==bt&&!I&&(i.depthMask(bt),K=bt)},setFunc:function(bt){if(W&&(bt=wu[bt]),yt!==bt){switch(bt){case Ba:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=bt}},setLocked:function(bt){I=bt},setClear:function(bt){xt!==bt&&(xt=bt,W&&(bt=1-bt),i.clearDepth(bt))},reset:function(){I=!1,K=null,yt=null,xt=null,W=!1}}}function s(){let I=!1,W=null,K=null,yt=null,xt=null,bt=null,Ut=null,ie=null,mt=null;return{setTest:function(Gt){I||(Gt?rt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Gt){W!==Gt&&!I&&(i.stencilMask(Gt),W=Gt)},setFunc:function(Gt,ae,Pt){(K!==Gt||yt!==ae||xt!==Pt)&&(i.stencilFunc(Gt,ae,Pt),K=Gt,yt=ae,xt=Pt)},setOp:function(Gt,ae,Pt){(bt!==Gt||Ut!==ae||ie!==Pt)&&(i.stencilOp(Gt,ae,Pt),bt=Gt,Ut=ae,ie=Pt)},setLocked:function(Gt){I=Gt},setClear:function(Gt){mt!==Gt&&(i.clearStencil(Gt),mt=Gt)},reset:function(){I=!1,W=null,K=null,yt=null,xt=null,bt=null,Ut=null,ie=null,mt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,_=[],y=null,m=!1,p=null,v=null,b=null,x=null,R=null,A=null,g=null,S=new ue(0,0,0),U=0,L=!1,G=null,F=null,$=null,D=null,Y=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,pt=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Z=pt>=1):nt.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Z=pt>=2);let Q=null,it={},Dt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),tt=new Ue().fromArray(Dt),Mt=new Ue().fromArray(Nt);function Lt(I,W,K,yt){let xt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(I,bt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<K;Ut++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(W+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return bt}let zt={};zt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(Cs),Rt(!1),Ct(oc),rt(i.CULL_FACE),dt(es);function rt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Yt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ne(I,W){return d[I]!==W?(i.bindFramebuffer(I,W),d[I]=W,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=W),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=W),!0):!1}function Jt(I,W){let K=_,yt=!1;if(I){K=u.get(W),K===void 0&&(K=[],u.set(W,K));let xt=I.textures;if(K.length!==xt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Ut=xt.length;bt<Ut;bt++)K[bt]=i.COLOR_ATTACHMENT0+bt;K.length=xt.length,yt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,yt=!0);yt&&i.drawBuffers(K)}function oe(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let Qt={[ns]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[Kh]:i.FUNC_REVERSE_SUBTRACT};Qt[Qh]=i.MIN,Qt[jh]=i.MAX;let ut={[tu]:i.ZERO,[eu]:i.ONE,[nu]:i.SRC_COLOR,[uc]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[fc]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[fu]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(I,W,K,yt,xt,bt,Ut,ie,mt,Gt){if(I===es){m===!0&&(Yt(i.BLEND),m=!1);return}if(m===!1&&(rt(i.BLEND),m=!0),I!==Jh){if(I!==p||Gt!==L){if((v!==ns||R!==ns)&&(i.blendEquation(i.FUNC_ADD),v=ns,R=ns),Gt)switch(I){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",I);break}else switch(I){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cc:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",I);break}b=null,x=null,A=null,g=null,S.set(0,0,0),U=0,p=I,L=Gt}return}xt=xt||W,bt=bt||K,Ut=Ut||yt,(W!==v||xt!==R)&&(i.blendEquationSeparate(Qt[W],Qt[xt]),v=W,R=xt),(K!==b||yt!==x||bt!==A||Ut!==g)&&(i.blendFuncSeparate(ut[K],ut[yt],ut[bt],ut[Ut]),b=K,x=yt,A=bt,g=Ut),(ie.equals(S)===!1||mt!==U)&&(i.blendColor(ie.r,ie.g,ie.b,mt),S.copy(ie),U=mt),p=I,L=!1}function gt(I,W){I.side===Fe?Yt(i.CULL_FACE):rt(i.CULL_FACE);let K=I.side===dn;W&&(K=!K),Rt(K),I.blending===Hs&&I.transparent===!1?dt(es):dt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let yt=I.stencilWrite;o.setTest(yt),yt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),kt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(I){G!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),G=I)}function Ct(I){I!==qh?(rt(i.CULL_FACE),I!==F&&(I===oc?i.cullFace(i.BACK):I===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),F=I}function te(I){I!==$&&(Z&&i.lineWidth(I),$=I)}function kt(I,W,K){I?(rt(i.POLYGON_OFFSET_FILL),(D!==W||Y!==K)&&(D=W,Y=K,a.getReversed()&&(W=-W,K=-K),i.polygonOffset(W,K))):Yt(i.POLYGON_OFFSET_FILL)}function jt(I){I?rt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function Zt(I){I===void 0&&(I=i.TEXTURE0+J-1),Q!==I&&(i.activeTexture(I),Q=I)}function fe(I,W,K){K===void 0&&(Q===null?K=i.TEXTURE0+J-1:K=Q);let yt=it[K];yt===void 0&&(yt={type:void 0,texture:void 0},it[K]=yt),(yt.type!==I||yt.texture!==W)&&(Q!==K&&(i.activeTexture(K),Q=K),i.bindTexture(I,W||zt[I]),yt.type=I,yt.texture=W)}function H(){let I=it[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function Se(){try{i.texSubImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function St(){try{i.texSubImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function lt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function _t(){try{i.texStorage2D(...arguments)}catch(I){re("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){re("WebGLState:",I)}}function M(){try{i.texImage2D(...arguments)}catch(I){re("WebGLState:",I)}}function q(){try{i.texImage3D(...arguments)}catch(I){re("WebGLState:",I)}}function ht(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function ct(I,W){f[I]!==W&&(i.pixelStorei(I,W),f[I]=W)}function Et(I){tt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function B(I){Mt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Mt.copy(I))}function z(I,W){let K=c.get(W);K===void 0&&(K=new WeakMap,c.set(W,K));let yt=K.get(I);yt===void 0&&(yt=i.getUniformBlockIndex(W,I.name),i.uniformBlockBinding(W,yt,yt),K.set(I,yt))}function V(I,W,K){let xt=c.get(W).get(I);l[xt]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,K),l[xt]=K)}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,it={},d={},l={},u=new WeakMap,_=[],y=null,m=!1,p=null,v=null,b=null,x=null,R=null,A=null,g=null,S=new ue(0,0,0),U=0,L=!1,G=null,F=null,$=null,D=null,Y=null,tt.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Yt,bindFramebuffer:ne,drawBuffers:Jt,useProgram:oe,setBlending:dt,setMaterial:gt,setFlipSided:Rt,setCullFace:Ct,setLineWidth:te,setPolygonOffset:kt,setScissorTest:jt,activeTexture:Zt,bindTexture:fe,unbindTexture:H,compressedTexImage2D:Me,compressedTexImage3D:ee,texImage2D:M,texImage3D:q,pixelStorei:ct,getParameter:ht,updateUBOMapping:z,uniformBlockBinding:V,texStorage2D:_t,texStorage3D:w,texSubImage2D:Se,texSubImage3D:St,compressedTexSubImage2D:ve,compressedTexSubImage3D:lt,scissor:Et,viewport:B,reset:st}}function F_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,d,u=new WeakMap,_=new Set,y=new FinalizationRegistry(w=>_.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,M){return m?new OffscreenCanvas(w,M):gr("canvas")}function v(w,M,q){let ht=1,ct=_t(w);if((ct.width>q||ct.height>q)&&(ht=q/Math.max(ct.width,ct.height)),ht<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Et=Math.floor(ht*ct.width),B=Math.floor(ht*ct.height);d===void 0&&(d=p(Et,B));let z=M?p(Et,B):d;return z.width=Et,z.height=B,z.getContext("2d").drawImage(w,0,0,Et,B),se("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Et+"x"+B+")."),z}else return"data"in w&&se("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),w;return w}function b(w){return w.generateMipmaps}function x(w){i.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,M,q,ht,ct,Et=!1){if(w!==null){if(i[w]!==void 0)return i[w];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let B;ht&&(B=t.get("EXT_texture_norm16"),B||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=M;if(M===i.RED&&(q===i.FLOAT&&(z=i.R32F),q===i.HALF_FLOAT&&(z=i.R16F),q===i.UNSIGNED_BYTE&&(z=i.R8),q===i.UNSIGNED_SHORT&&B&&(z=B.R16_EXT),q===i.SHORT&&B&&(z=B.R16_SNORM_EXT)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(z=i.R8UI),q===i.UNSIGNED_SHORT&&(z=i.R16UI),q===i.UNSIGNED_INT&&(z=i.R32UI),q===i.BYTE&&(z=i.R8I),q===i.SHORT&&(z=i.R16I),q===i.INT&&(z=i.R32I)),M===i.RG&&(q===i.FLOAT&&(z=i.RG32F),q===i.HALF_FLOAT&&(z=i.RG16F),q===i.UNSIGNED_BYTE&&(z=i.RG8),q===i.UNSIGNED_SHORT&&B&&(z=B.RG16_EXT),q===i.SHORT&&B&&(z=B.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(z=i.RG8UI),q===i.UNSIGNED_SHORT&&(z=i.RG16UI),q===i.UNSIGNED_INT&&(z=i.RG32UI),q===i.BYTE&&(z=i.RG8I),q===i.SHORT&&(z=i.RG16I),q===i.INT&&(z=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(z=i.RGB8UI),q===i.UNSIGNED_SHORT&&(z=i.RGB16UI),q===i.UNSIGNED_INT&&(z=i.RGB32UI),q===i.BYTE&&(z=i.RGB8I),q===i.SHORT&&(z=i.RGB16I),q===i.INT&&(z=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),q===i.UNSIGNED_INT&&(z=i.RGBA32UI),q===i.BYTE&&(z=i.RGBA8I),q===i.SHORT&&(z=i.RGBA16I),q===i.INT&&(z=i.RGBA32I)),M===i.RGB&&(q===i.UNSIGNED_SHORT&&B&&(z=B.RGB16_EXT),q===i.SHORT&&B&&(z=B.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),M===i.RGBA){let V=Et?mr:ye.getTransfer(ct);q===i.FLOAT&&(z=i.RGBA32F),q===i.HALF_FLOAT&&(z=i.RGBA16F),q===i.UNSIGNED_BYTE&&(z=V===Ce?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&B&&(z=B.RGBA16_EXT),q===i.SHORT&&B&&(z=B.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function g(w,M){let q;return w?M===null||M===Nn||M===rs?q=i.DEPTH24_STENCIL8:M===Un?q=i.DEPTH32F_STENCIL8:M===Ws&&(q=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Nn||M===rs?q=i.DEPTH_COMPONENT24:M===Un?q=i.DEPTH_COMPONENT32F:M===Ws&&(q=i.DEPTH_COMPONENT16),q}function S(w,M){return b(w)===!0||w.isFramebufferTexture&&w.minFilter!==Qe&&w.minFilter!==un?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function U(w){let M=new WeakRef(w);n.get(w).__ref=M,_.add(M),y.register(w,M,M)}function L(w){let M=n.get(w).__ref;M!==void 0&&(_.delete(M),y.unregister(M))}function G(w){$(w.target)}function F(w){D(w.target)}function $(w){w.removeEventListener("dispose",G),L(w),J(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&f.delete(w)}function D(w){w.removeEventListener("dispose",F),L(w),pt(w)}function Y(){for(let w of _){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):$(M))}_.clear(),f.clear()}function J(w){let M=n.get(w);if(M.__webglInit===void 0)return;let q=w.source,ht=u.get(q);if(ht){let ct=ht[M.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&Z(w),Object.keys(ht).length===0&&u.delete(q)}n.remove(w)}function Z(w){let M=n.get(w);i.deleteTexture(M.__webglTexture);let q=w.source,ht=u.get(q);delete ht[M.__cacheKey],a.memory.textures--}function pt(w){let M=n.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=w.depthTexture;if(q&&q.renderTarget===w&&$(q),w.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(M.__webglFramebuffer[ct]))for(let Et=0;Et<M.__webglFramebuffer[ct].length;Et++)i.deleteFramebuffer(M.__webglFramebuffer[ct][Et]);else i.deleteFramebuffer(M.__webglFramebuffer[ct]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ct])}else{if(Array.isArray(M.__webglFramebuffer))for(let ct=0;ct<M.__webglFramebuffer.length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[ct]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ct=0;ct<M.__webglColorRenderbuffer.length;ct++)M.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ct]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ht=w.textures;for(let ct=0,Et=ht.length;ct<Et;ct++){let B=n.get(ht[ct]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(ht[ct])}n.remove(w)}let nt=0;function Q(){nt=0}function it(){return nt}function Dt(w){nt=w}function Nt(){let w=nt;return w>=s.maxTextures&&se("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,w}function tt(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function Mt(w,M){let q=n.get(w);if(w.isVideoTexture&&ve(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&q.__version!==w.version){let ht=w.image;if(ht===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(q,w,M);return}}else w.isExternalTexture&&(q.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function Lt(w,M){let q=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&q.__version!==w.version){gt(q,w,M);return}else w.isExternalTexture&&(q.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function zt(w,M){let q=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&q.__version!==w.version){gt(q,w,M);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function rt(w,M){let q=n.get(w);if(w.version>0&&q.__version!==w.version){Rt(q,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let Yt={[ze]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},ne={[Qe]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Eo]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Jt={[yu]:i.NEVER,[Fc]:i.ALWAYS,[vu]:i.LESS,[Cc]:i.LEQUAL,[Mu]:i.EQUAL,[Rc]:i.GEQUAL,[Su]:i.GREATER,[bu]:i.NOTEQUAL};function oe(w,M){if(M.type===Un&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===un||M.magFilter===Eo||M.magFilter===Gr||M.magFilter===pi||M.minFilter===un||M.minFilter===Eo||M.minFilter===Gr||M.minFilter===pi)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Yt[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Yt[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Yt[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ne[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ne[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Jt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qe||M.minFilter!==Gr&&M.minFilter!==pi||M.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qt(w,M){let q=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",G),U(M));let ht=M.source,ct=u.get(ht);ct===void 0&&(ct={},u.set(ht,ct));let Et=tt(M);if(Et!==w.__cacheKey){ct[Et]===void 0&&(ct[Et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ct[Et].usedTimes++;let B=ct[w.__cacheKey];B!==void 0&&(ct[w.__cacheKey].usedTimes--,B.usedTimes===0&&Z(M)),w.__cacheKey=Et,w.__webglTexture=ct[Et].texture}return q}function ut(w,M,q){return Math.floor(Math.floor(w/q)/M)}function dt(w,M,q,ht){let Et=w.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,ht,M.data);else{Et.sort((I,W)=>I.start-W.start);let B=0;for(let I=1;I<Et.length;I++){let W=Et[B],K=Et[I],yt=W.start+W.count,xt=ut(K.start,M.width,4),bt=ut(W.start,M.width,4);K.start<=yt+1&&xt===bt&&ut(K.start+K.count-1,M.width,4)===xt?W.count=Math.max(W.count,K.start+K.count-W.start):(++B,Et[B]=K)}Et.length=B+1;let z=e.getParameter(i.UNPACK_ROW_LENGTH),V=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let I=0,W=Et.length;I<W;I++){let K=Et[I],yt=Math.floor(K.start/4),xt=Math.ceil(K.count/4),bt=yt%M.width,Ut=Math.floor(yt/M.width),ie=xt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,bt,Ut,ie,mt,q,ht,M.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,V),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function gt(w,M,q){let ht=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ht=i.TEXTURE_3D);let ct=Qt(w,M),Et=M.source;e.bindTexture(ht,w.__webglTexture,i.TEXTURE0+q);let B=n.get(Et);if(Et.version!==B.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let mt=ye.getPrimaries(ye.workingColorSpace),Gt=M.colorSpace===gi?null:ye.getPrimaries(M.colorSpace),ae=M.colorSpace===gi||mt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let V=v(M.image,!1,s.maxTextureSize);V=lt(M,V);let st=r.convert(M.format,M.colorSpace),I=r.convert(M.type),W=A(M.internalFormat,st,I,M.normalized,M.colorSpace,M.isVideoTexture);oe(ht,M);let K,yt=M.mipmaps,xt=M.isVideoTexture!==!0,bt=B.__version===void 0||ct===!0,Ut=Et.dataReady,ie=S(M,V);if(M.isDepthTexture)W=g(M.format===mi,M.type),bt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,W,V.width,V.height):e.texImage2D(i.TEXTURE_2D,0,W,V.width,V.height,0,st,I,null));else if(M.isDataTexture)if(yt.length>0){xt&&bt&&e.texStorage2D(i.TEXTURE_2D,ie,W,yt[0].width,yt[0].height);for(let mt=0,Gt=yt.length;mt<Gt;mt++)K=yt[mt],xt?Ut&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,K.width,K.height,st,I,K.data):e.texImage2D(i.TEXTURE_2D,mt,W,K.width,K.height,0,st,I,K.data);M.generateMipmaps=!1}else xt?(bt&&e.texStorage2D(i.TEXTURE_2D,ie,W,V.width,V.height),Ut&&dt(M,V,st,I)):e.texImage2D(i.TEXTURE_2D,0,W,V.width,V.height,0,st,I,V.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){xt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,W,yt[0].width,yt[0].height,V.depth);for(let mt=0,Gt=yt.length;mt<Gt;mt++)if(K=yt[mt],M.format!==On)if(st!==null)if(xt){if(Ut)if(M.layerUpdates.size>0){let ae=Bc(K.width,K.height,M.format,M.type);for(let Pt of M.layerUpdates){let ce=K.data.subarray(Pt*ae/K.data.BYTES_PER_ELEMENT,(Pt+1)*ae/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Pt,K.width,K.height,1,st,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,K.width,K.height,V.depth,st,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,W,K.width,K.height,V.depth,0,K.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,K.width,K.height,V.depth,st,I,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,W,K.width,K.height,V.depth,0,st,I,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{xt&&bt&&e.texStorage2D(i.TEXTURE_2D,ie,W,yt[0].width,yt[0].height);for(let mt=0,Gt=yt.length;mt<Gt;mt++)K=yt[mt],M.format!==On?st!==null?xt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,K.width,K.height,st,K.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,W,K.width,K.height,0,K.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ut&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,K.width,K.height,st,I,K.data):e.texImage2D(i.TEXTURE_2D,mt,W,K.width,K.height,0,st,I,K.data)}else if(M.isDataArrayTexture)if(xt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,W,V.width,V.height,V.depth),Ut)if(M.layerUpdates.size>0){let mt=Bc(V.width,V.height,M.format,M.type);for(let Gt of M.layerUpdates){let ae=V.data.subarray(Gt*mt/V.data.BYTES_PER_ELEMENT,(Gt+1)*mt/V.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,V.width,V.height,1,st,I,ae)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,st,I,V.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,W,V.width,V.height,V.depth,0,st,I,V.data);else if(M.isData3DTexture)xt?(bt&&e.texStorage3D(i.TEXTURE_3D,ie,W,V.width,V.height,V.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,st,I,V.data)):e.texImage3D(i.TEXTURE_3D,0,W,V.width,V.height,V.depth,0,st,I,V.data);else if(M.isFramebufferTexture){if(bt)if(xt)e.texStorage2D(i.TEXTURE_2D,ie,W,V.width,V.height);else{let mt=V.width,Gt=V.height;for(let ae=0;ae<ie;ae++)e.texImage2D(i.TEXTURE_2D,ae,W,mt,Gt,0,st,I,null),mt>>=1,Gt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),V.parentNode!==mt){mt.appendChild(V),f.add(M),mt.onpaint=Gt=>{let ae=Gt.changedElements;for(let Pt of f)ae.includes(Pt.image)&&(Pt.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,V);else{let ae=i.RGBA,Pt=i.RGBA,ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Pt,ce,V)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(xt&&bt){let mt=_t(yt[0]);e.texStorage2D(i.TEXTURE_2D,ie,W,mt.width,mt.height)}for(let mt=0,Gt=yt.length;mt<Gt;mt++)K=yt[mt],xt?Ut&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,st,I,K):e.texImage2D(i.TEXTURE_2D,mt,W,st,I,K);M.generateMipmaps=!1}else if(xt){if(bt){let mt=_t(V);e.texStorage2D(i.TEXTURE_2D,ie,W,mt.width,mt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,I,V)}else e.texImage2D(i.TEXTURE_2D,0,W,st,I,V);b(M)&&M.mipmapsAutoUpdate===!0&&x(ht),B.__version=Et.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Rt(w,M,q){if(M.image.length!==6)return;let ht=Qt(w,M),ct=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+q);let Et=n.get(ct);if(ct.version!==Et.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);let B=ye.getPrimaries(ye.workingColorSpace),z=M.colorSpace===gi?null:ye.getPrimaries(M.colorSpace),V=M.colorSpace===gi||B===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let st=M.isCompressedTexture||M.image[0].isCompressedTexture,I=M.image[0]&&M.image[0].isDataTexture,W=[];for(let Pt=0;Pt<6;Pt++)!st&&!I?W[Pt]=v(M.image[Pt],!0,s.maxCubemapSize):W[Pt]=I?M.image[Pt].image:M.image[Pt],W[Pt]=lt(M,W[Pt]);let K=W[0],yt=r.convert(M.format,M.colorSpace),xt=r.convert(M.type),bt=A(M.internalFormat,yt,xt,M.normalized,M.colorSpace),Ut=M.isVideoTexture!==!0,ie=Et.__version===void 0||ht===!0,mt=ct.dataReady,Gt=S(M,K);oe(i.TEXTURE_CUBE_MAP,M);let ae;if(M.isDepthTexture){if(bt=g(M.format===mi,M.type),ie)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,K.width,K.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,bt,K.width,K.height,0,yt,xt,null)}else if(st){Ut&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,bt,K.width,K.height);for(let Pt=0;Pt<6;Pt++){ae=W[Pt].mipmaps;for(let ce=0;ce<ae.length;ce++){let P=ae[ce];M.format!==On?yt!==null?Ut?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce,0,0,P.width,P.height,yt,P.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce,bt,P.width,P.height,0,P.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce,0,0,P.width,P.height,yt,xt,P.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce,bt,P.width,P.height,0,yt,xt,P.data)}}}else{if(ae=M.mipmaps,Ut&&ie){ae.length>0&&Gt++;let Pt=_t(W[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,bt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(I){Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,W[Pt].width,W[Pt].height,yt,xt,W[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,bt,W[Pt].width,W[Pt].height,0,yt,xt,W[Pt].data);for(let ce=0;ce<ae.length;ce++){let N=ae[ce].image[Pt].image;Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce+1,0,0,N.width,N.height,yt,xt,N.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce+1,bt,N.width,N.height,0,yt,xt,N.data)}}else{Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,yt,xt,W[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,bt,yt,xt,W[Pt]);for(let ce=0;ce<ae.length;ce++){let P=ae[ce];Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce+1,0,0,yt,xt,P.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ce+1,bt,yt,xt,P.image[Pt])}}}b(M)&&M.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Et.__version=ct.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Ct(w,M,q,ht,ct,Et){let B=r.convert(q.format,q.colorSpace),z=r.convert(q.type),V=A(q.internalFormat,B,z,q.normalized,q.colorSpace),st=n.get(M),I=n.get(q);if(I.__renderTarget=M,!st.__hasExternalTextures){let W=Math.max(1,M.width>>Et),K=Math.max(1,M.height>>Et);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,Et,V,W,K,M.depth,0,B,z,null):e.texImage2D(ct,Et,V,W,K,0,B,z,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),St(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ct,I.__webglTexture,0,Se(M)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ct,I.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(w,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){let ht=M.depthTexture,ct=ht&&ht.isDepthTexture?ht.type:null,Et=g(M.stencilBuffer,ct),B=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),Et,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),Et,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Et,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,w)}else{let ht=M.textures;for(let ct=0;ct<ht.length;ct++){let Et=ht[ct],B=r.convert(Et.format,Et.colorSpace),z=r.convert(Et.type),V=A(Et.internalFormat,B,z,Et.normalized,Et.colorSpace);St(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),V,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),V,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,V,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(w,M,q){let ht=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(M.depthTexture);ct.__renderTarget=M;let Et=ht?M.depthTexture.image[0]:M.depthTexture.image;(!ct.__webglTexture||Et.width!==M.width||Et.height!==M.height)&&(Et.width=M.width,Et.height=M.height,M.depthTexture.needsUpdate=!0),ht?rt(M.depthTexture,0):Mt(M.depthTexture,0);let B=ct.__webglTexture,z=Se(M),V=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,st=M.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ci)St(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,V,B,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,st,V,B,0);else if(M.depthTexture.format===mi)St(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,V,B,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,st,V,B,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(w){let M=n.get(w),q=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let ht=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ht){let ct=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ht.removeEventListener("dispose",ct)};ht.addEventListener("dispose",ct),M.__depthDisposeCallback=ct}M.__boundDepthTexture=ht}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let ht=0;ht<6;ht++)kt(M.__webglFramebuffer[ht],w,ht);else w.texture.mipmaps.length>0?kt(M.__webglFramebuffer[0],w,0):kt(M.__webglFramebuffer,w,0);else if(q){M.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ht]),M.__webglDepthbuffer[ht]===void 0)M.__webglDepthbuffer[ht]=i.createRenderbuffer(),te(M.__webglDepthbuffer[ht],w,!1);else{let ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=M.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Et)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),te(M.__webglDepthbuffer,w,!1);else{let ct=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(w,M,q){let ht=n.get(w);M!==void 0&&Ct(ht.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&jt(w)}function fe(w){let M=w.texture,q=n.get(w),ht=n.get(M);w.addEventListener("dispose",F),U(w);let ct=w.textures,Et=w.isWebGLCubeRenderTarget===!0,B=ct.length>1;if(B||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=M.version,a.memory.textures++),Et){q.__webglFramebuffer=[];for(let z=0;z<6;z++)if(M.mipmaps.length>0){q.__webglFramebuffer[z]=[];for(let V=0;V<M.mipmaps.length;V++)q.__webglFramebuffer[z][V]=i.createFramebuffer()}else q.__webglFramebuffer[z]=i.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let z=0;z<M.mipmaps.length;z++)q.__webglFramebuffer[z]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(B)for(let z=0,V=ct.length;z<V;z++){let st=n.get(ct[z]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&St(w)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let z=0;z<ct.length;z++){let V=ct[z];q.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[z]);let st=r.convert(V.format,V.colorSpace),I=r.convert(V.type),W=A(V.internalFormat,st,I,V.normalized,V.colorSpace,w.isXRRenderTarget===!0),K=Se(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,W,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,q.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),te(q.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),oe(i.TEXTURE_CUBE_MAP,M);for(let z=0;z<6;z++)if(M.mipmaps.length>0)for(let V=0;V<M.mipmaps.length;V++)Ct(q.__webglFramebuffer[z][V],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,V);else Ct(q.__webglFramebuffer[z],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);b(M)?x(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(B){for(let z=0,V=ct.length;z<V;z++){let st=ct[z],I=n.get(st),W=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(W=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,I.__webglTexture),oe(W,st),Ct(q.__webglFramebuffer,w,st,i.COLOR_ATTACHMENT0+z,W,0),b(st)&&x(W)}e.unbindTexture()}else{let z=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(z=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,ht.__webglTexture),oe(z,M),M.mipmaps.length>0)for(let V=0;V<M.mipmaps.length;V++)Ct(q.__webglFramebuffer[V],w,M,i.COLOR_ATTACHMENT0,z,V);else Ct(q.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,z,0);b(M)?x(z):M.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&jt(w)}function H(w){let M=w.textures;for(let q=0,ht=M.length;q<ht;q++){let ct=M[q];if(b(ct)&&ct.mipmapsAutoUpdate===!0){let Et=R(w),B=n.get(ct).__webglTexture;e.bindTexture(Et,B),x(Et),e.unbindTexture()}}}let Me=[];function ee(w){if(w.samples>0){if(St(w)===!1){let M=w.textures,q=w.width,ht=w.height,ct=i.COLOR_BUFFER_BIT,Et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=n.get(w),z=M.length>1;if(z)for(let st=0;st<M.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let st=0;st<M.length;st++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,B.__webglColorRenderbuffer[st]);let I=n.get(M[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,q,ht,0,0,q,ht,ct,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+st),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Me.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let st=0;st<M.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,B.__webglColorRenderbuffer[st]);let I=n.get(M[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,B.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Se(w){return Math.min(s.maxSamples,w.samples)}function St(w){let M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ve(w){let M=a.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function lt(w,M){let q=w.colorSpace,ht=w.format,ct=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||q!==pr&&q!==gi&&(ye.getTransfer(q)===Ce?(ht!==On||ct!==yn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",q)),M}function _t(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=Q,this.getTextureUnits=it,this.setTextureUnits=Dt,this.setTexture2D=Mt,this.setTexture2DArray=Lt,this.setTexture3D=zt,this.setTextureCube=rt,this.rebindTextures=Zt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=St,this.dispose=Y}function P_(i,t){function e(n,s=gi){let r,a=ye.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===To)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Tc)return i.ALPHA;if(n===Ac)return i.RGB;if(n===On)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===Hr||n===Vr||n===Wr||n===Xr)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Io||n===Lo||n===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Uo||n===Bo||n===Oo||n===zo||n===qr||n===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Uo)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oo)return r.COMPRESSED_R11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return r.COMPRESSED_RG11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Go||n===Ho||n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===Qo||n===jo||n===tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Go)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===Yr||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:I_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _n(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,_=null,y=typeof XRWebGLBinding<"u",m=new Kc,p={},v=e.getContextAttributes(),b=null,x=null,R=[],A=[],g=new vt,S=null,U=null,L=new $e;L.viewport=new Ue;let G=new $e;G.viewport=new Ue;let F=[L,G],$=new vo,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let Mt=R[tt];return Mt===void 0&&(Mt=new Ls,R[tt]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(tt){let Mt=R[tt];return Mt===void 0&&(Mt=new Ls,R[tt]=Mt),Mt.getGripSpace()},this.getHand=function(tt){let Mt=R[tt];return Mt===void 0&&(Mt=new Ls,R[tt]=Mt),Mt.getHandSpace()};function J(tt){let Mt=A.indexOf(tt.inputSource);if(Mt===-1)return;let Lt=R[Mt];Lt!==void 0&&(Lt.update(tt.inputSource,tt.frame,c||a),Lt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",pt);for(let tt=0;tt<R.length;tt++){let Mt=A[tt];Mt!==null&&(A[tt]=null,R[tt].disconnect(Mt))}D=null,Y=null,m.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(b),u=null,d=null,f=null,s=null,x=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),U!==null){let tt=U.camera;tt.fov=U.fov,tt.zoom=U.zoom,tt.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",pt),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,zt=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=v.stencil?mi:ci,zt=v.stencil?rs:Nn);let Yt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Sn(d.textureWidth,d.textureHeight,{format:On,type:yn,depthTexture:new ui(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Sn(u.framebufferWidth,u.framebufferHeight,{format:On,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pt(tt){for(let Mt=0;Mt<tt.removed.length;Mt++){let Lt=tt.removed[Mt],zt=A.indexOf(Lt);zt>=0&&(A[zt]=null,R[zt].disconnect(Lt))}for(let Mt=0;Mt<tt.added.length;Mt++){let Lt=tt.added[Mt],zt=A.indexOf(Lt);if(zt===-1){for(let Yt=0;Yt<R.length;Yt++)if(Yt>=A.length){A.push(Lt),zt=Yt;break}else if(A[Yt]===null){A[Yt]=Lt,zt=Yt;break}if(zt===-1)break}let rt=R[zt];rt&&rt.connect(Lt)}}function nt(tt,Mt){Mt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(Mt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let Mt=tt.near,Lt=tt.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),$.near=G.near=L.near=Mt,$.far=G.far=L.far=Lt,(D!==$.near||Y!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),D=$.near,Y=$.far),$.layers.mask=tt.layers.mask|6,L.layers.mask=$.layers.mask&-5,G.layers.mask=$.layers.mask&-3;let zt=tt.parent,rt=$.cameras;nt($,zt);for(let Yt=0;Yt<rt.length;Yt++)nt(rt[Yt],zt);$.projectionMatrix.copy(L.projectionMatrix),$.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&tt.isPerspectiveCamera&&(U={camera:tt,fov:tt.fov,zoom:tt.zoom}),Q(tt,$,zt)};function Q(tt,Mt,Lt){Lt===null?tt.matrix.copy(Mt.matrixWorld):(tt.matrix.copy(Lt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(Mt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(Mt.projectionMatrix),tt.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=qa*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh($)},this.getCameraTexture=function(tt){return p[tt]};let it=null;function Dt(tt,Mt){if(h=Mt.getViewerPose(c||a),_=Mt,h!==null){let Lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let zt=!1;Lt.length!==$.cameras.length&&($.cameras.length=0,zt=!0);for(let Jt=0;Jt<Lt.length;Jt++){let oe=Lt[Jt],Qt=null;if(u!==null)Qt=u.getViewport(oe);else{let dt=f.getViewSubImage(d,oe);Qt=dt.viewport,Jt===0&&(t.setRenderTargetTextures(x,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(x))}let ut=F[Jt];ut===void 0&&(ut=new $e,ut.layers.enable(Jt),ut.viewport=new Ue,F[Jt]=ut),ut.matrix.fromArray(oe.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(oe.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Jt===0&&($.matrix.copy(ut.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),zt===!0&&$.cameras.push(ut)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Jt=f.getDepthInformation(Lt[0]);Jt&&Jt.isValid&&Jt.texture&&m.init(Jt,s.renderState)}if(rt&&rt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Jt=0;Jt<Lt.length;Jt++){let oe=Lt[Jt].camera;if(oe){let Qt=p[oe];Qt||(Qt=new Tr,p[oe]=Qt);let ut=f.getCameraImage(oe);Qt.sourceTexture=ut}}}}for(let Lt=0;Lt<R.length;Lt++){let zt=A[Lt],rt=R[Lt];zt!==null&&rt!==void 0&&rt.update(zt,Mt,c||a)}it&&it(tt,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),_=null}let Nt=new lf;Nt.setAnimationLoop(Dt),this.setAnimationLoop=function(tt){it=tt},this.dispose=function(){}}},D_=new Re,xf=new le;xf.set(-1,0,0,0,1,0,0,0,1);function N_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Dc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,b,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,x=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U_(i,t,e,n){let s={},r={};function a(v,b){let x=b.program;n.uniformBlockBinding(v,x,s[v.id])}function o(v,b){let x=s[v.id];x===void 0&&(_(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",m));let R=b.program;n.updateUBOMapping(v,R);let A=t.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let b=i.createBuffer(),x=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,x,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],x=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,g=x.length;A<g;A++){let S=x[A];if(Array.isArray(S))for(let U=0,L=S.length;U<L;U++)h(S[U],A,U,R);else h(S,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,x,R){if(d(v,b,x,R)===!0){let A=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let U=0;U<g.length;U++){let L=g[U],G=y(L,!0);f(L,v.__data,S),S+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function f(v,b,x){typeof v=="number"||typeof v=="boolean"?b[x]=v:v.isMatrix3?(b[x]=v.elements[0],b[x+1]=v.elements[1],b[x+2]=v.elements[2],b[x+3]=0,b[x+4]=v.elements[3],b[x+5]=v.elements[4],b[x+6]=v.elements[5],b[x+7]=0,b[x+8]=v.elements[6],b[x+9]=v.elements[7],b[x+10]=v.elements[8],b[x+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-x),x):v.toArray(b,x)}function d(v,b,x,R){let A=v.value,g=b+"_"+x;if(Array.isArray(A)){R[g]===void 0&&(R[g]=[]);let S=R[g],U=!1;for(let L=0;L<A.length;L++)u(A[L],S,L)===!0&&(U=!0);return U}return u(A,R,g)}function u(v,b,x){if(b[x]===void 0)return typeof v=="number"||typeof v=="boolean"?b[x]=v:ArrayBuffer.isView(v)?b[x]=v.slice():b[x]=v.clone(),!0;{let R=b[x];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return b[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function _(v){let b=v.uniforms,x=0,R=16;for(let g=0,S=b.length;g<S;g++){let U=Array.isArray(b[g])?b[g]:[b[g]];for(let L=0,G=U.length;L<G;L++){let F=U[L],$=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(b[g])||Array.isArray(F.value),Y=x;for(let Z=0,pt=$.length;Z<pt;Z++){let nt=$[Z],Q=y(nt,D),it=x%R,Dt=it%Q.boundary,Nt=it+Dt;x+=Dt,Nt!==0&&R-Nt<Q.storage&&(x+=R-Nt),Z===0&&(Y=x),x+=Q.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((x-Y)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Y}}let A=x%R;return A>0&&(x+=R-A),v.__size=x,v.__cache={},this}function y(v,b){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):se("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var B_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function O_(){return Yn===null&&(Yn=new Ka(B_,16,16,Di,Bn),Yn.name="DFG_LUT",Yn.minFilter=un,Yn.magFilter=un,Yn.wrapS=kn,Yn.wrapT=kn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var qs=class{constructor(t={}){let{canvas:e=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=yn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=u,m=new Set([Fo,Ro,Co]),p=new Set([yn,Nn,Ws,rs,Ao,wo]),v=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},R=null,A=null,g=[],S=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,G=!1,F=null,$=null,D=null,Y=null;this._outputColorSpace=Xe;let J=0,Z=0,pt=null,nt=-1,Q=null,it=new Ue,Dt=new Ue,Nt=null,tt=new ue(0),Mt=0,Lt=e.width,zt=e.height,rt=1,Yt=null,ne=null,Jt=new Ue(0,0,Lt,zt),oe=new Ue(0,0,Lt,zt),Qt=!1,ut=new Ai,dt=new Qa,gt=!1,Rt=!1,Ct=new Re,te=new k,kt=new Ue,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function fe(){return pt===null?rt:1}let H=n;function Me(E,X){return e.getContext(E,X)}let ee,Se,St,ve,lt,_t,w,M,q,ht,ct,Et,B,z,V,st,I,W,K,yt,xt,bt,Ut;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),H===null){let X="webgl2";if(H=Me(X,E),H===null)throw Me(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(E){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),re("WebGLRenderer: "+E.message),E}function ie(){ee=new Jm(H),ee.init(),xt=new P_(H,ee),Se=new Om(H,ee,t,xt),St=new R_(H,ee),Se.reversedDepthBuffer&&d&&St.buffers.depth.setReversed(!0),$=H.createFramebuffer(),D=H.createFramebuffer(),Y=H.createFramebuffer(),ve=new Qm(H),lt=new m_,_t=new F_(H,ee,St,lt,Se,xt,ve),w=new Zm(L),M=new tp(H),bt=new Um(H,M),q=new $m(H,M,ve,bt),ht=new tg(H,q,M,bt,ve),W=new jm(H,Se,_t),V=new zm(lt),ct=new p_(L,w,ee,Se,bt,V),Et=new N_(L,lt),B=new __,z=new b_(ee),I=new Nm(L,w,St,ht,_,l),st=new C_(L,ht,Se),Ut=new U_(H,ve,Se,St),K=new Bm(H,ee,ve),yt=new Km(H,ee,ve),ve.programs=ct.programs,L.capabilities=Se,L.extensions=ee,L.properties=lt,L.renderLists=B,L.shadowMap=st,L.state=St,L.info=ve}y!==yn&&(U=new ng(y,e.width,e.height,o,s,r));let mt=new Qc(L,H);this.xr=mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(E){E!==void 0&&(rt=E,this.setSize(Lt,zt,!1))},this.getSize=function(E){return E.set(Lt,zt)},this.setSize=function(E,X,ot=!0){if(mt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=E,zt=X,e.width=Math.floor(E*rt),e.height=Math.floor(X*rt),ot===!0&&(e.style.width=E+"px",e.style.height=X+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(Lt*rt,zt*rt).floor()},this.setDrawingBufferSize=function(E,X,ot){Lt=E,zt=X,rt=ot,e.width=Math.floor(E*ot),e.height=Math.floor(X*ot),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(y===yn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(it)},this.getViewport=function(E){return E.copy(Jt)},this.setViewport=function(E,X,ot,j){E.isVector4?Jt.set(E.x,E.y,E.z,E.w):Jt.set(E,X,ot,j),St.viewport(it.copy(Jt).multiplyScalar(fe()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,X,ot,j){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,X,ot,j),St.scissor(Dt.copy(oe).multiplyScalar(fe()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(E){St.setScissorTest(Qt=E)},this.setOpaqueSort=function(E){Yt=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,ot=!0){let j=0;if(E){let et=!1;if(pt!==null){let It=pt.texture.format;et=m.has(It)}if(et){let It=pt.texture.type,Vt=p.has(It),Ft=I.getClearColor(),Ot=I.getClearAlpha(),$t=Ft.r,he=Ft.g,_e=Ft.b;Vt?(v[0]=$t,v[1]=he,v[2]=_e,v[3]=Ot,H.clearBufferuiv(H.COLOR,0,v)):(b[0]=$t,b[1]=he,b[2]=_e,b[3]=Ot,H.clearBufferiv(H.COLOR,0,b))}else j|=H.COLOR_BUFFER_BIT}X&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),I.dispose(),B.dispose(),z.dispose(),_t.dispose(),lt.dispose(),w.dispose(),ht.dispose(),q.dispose(),bt.dispose(),Ut.dispose(),ct.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Tt),mt.removeEventListener("sessionend",be),Le.stop()};function Gt(E){E.preventDefault(),_r("WebGLRenderer: Context Lost."),G=!0}function ae(){_r("WebGLRenderer: Context Restored."),G=!1;let E=ve.autoReset,X=st.enabled,ot=st.autoUpdate,j=st.needsUpdate,et=st.type;ie(),ve.autoReset=E,st.enabled=X,st.autoUpdate=ot,st.needsUpdate=j,st.type=et}function Pt(E){re("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let X=E.target;X.removeEventListener("dispose",ce),P(X)}function P(E){N(E),lt.remove(E)}function N(E){let X=lt.get(E).programs;X!==void 0&&(X.forEach(function(ot){ct.releaseProgram(ot)}),E.isShaderMaterial&&ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,ot,j,et,It){X===null&&(X=jt);let Vt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Ft=Vf(E,X,ot,j,et);St.setMaterial(j,Vt);let Ot=ot.index,$t=1;if(j.wireframe===!0){if(Ot=q.getWireframeAttribute(ot),Ot===void 0)return;$t=2}let he=ot.drawRange,_e=ot.attributes.position,Wt=he.start*$t,xe=(he.start+he.count)*$t;It!==null&&(Wt=Math.max(Wt,It.start*$t),xe=Math.min(xe,(It.start+It.count)*$t)),Ot!==null?(Wt=Math.max(Wt,0),xe=Math.min(xe,Ot.count)):_e!=null&&(Wt=Math.max(Wt,0),xe=Math.min(xe,_e.count));let He=xe-Wt;if(He<0||He===1/0)return;bt.setup(et,j,Ft,ot,Ot);let Ie,Pe=K;if(Ot!==null&&(Ie=M.get(Ot),Pe=yt,Pe.setIndex(Ie)),et.isMesh)j.wireframe===!0?(St.setLineWidth(j.wireframeLinewidth*fe()),Pe.setMode(H.LINES)):Pe.setMode(H.TRIANGLES);else if(et.isLine){let nn=j.linewidth;nn===void 0&&(nn=1),St.setLineWidth(nn*fe()),et.isLineSegments?Pe.setMode(H.LINES):et.isLineLoop?Pe.setMode(H.LINE_LOOP):Pe.setMode(H.LINE_STRIP)}else et.isPoints?Pe.setMode(H.POINTS):et.isSprite&&Pe.setMode(H.TRIANGLES);if(et.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Pe.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let nn=et._multiDrawStarts,Xt=et._multiDrawCounts,cn=et._multiDrawCount,we=Ot?M.get(Ot).bytesPerElement:1,zi=lt.get(j).currentProgram.getUniforms();for(let sn=0;sn<cn;sn++)zi.setValue(H,"_gl_DrawID",sn),Pe.render(nn[sn]/we,Xt[sn])}else if(et.isInstancedMesh)Pe.renderInstances(Wt,He,et.count);else if(ot.isInstancedBufferGeometry){let nn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Xt=Math.min(ot.instanceCount,nn);Pe.renderInstances(Wt,He,Xt)}else Pe.render(Wt,He)};function O(E,X,ot,j){F!==null&&E.isNodeMaterial&&F.setObject(j,E),gt===!0&&V.setState(E,ot,!1),E.transparent===!0&&E.side===Fe&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,ti(E,X,j),E.side=Li,E.needsUpdate=!0,ti(E,X,j),E.side=Fe):ti(E,X,j)}this.compile=function(E,X,ot=null){ot===null&&(ot=E),F!==null&&F.renderStart(E,X,ot),A=z.get(ot),A.init(X),S.push(A),ot.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(A.pushLight(et),et.castShadow&&A.pushShadow(et))}),E!==ot&&E.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(A.pushLight(et),et.castShadow&&A.pushShadow(et))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),Rt=this.localClippingEnabled,gt=V.init(this.clippingPlanes,Rt),gt===!0&&V.setGlobalState(this.clippingPlanes,X),F!==null&&st.render(A.state.shadowsArray,ot,X);let j=new Set;return E.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let It=et.material;if(It)if(Array.isArray(It))for(let Vt=0;Vt<It.length;Vt++){let Ft=It[Vt];O(Ft,ot,X,et),j.add(Ft)}else O(It,ot,X,et),j.add(It)}),A=S.pop(),F!==null&&F.renderEnd(),j},this.compileAsync=function(E,X,ot=null){let j=this.compile(E,X,ot);return new Promise(et=>{function It(){if(j.forEach(function(Vt){let Ot=lt.get(Vt).currentProgram;(Ot===void 0||Ot.isReady())&&j.delete(Vt)}),j.size===0){et(E);return}setTimeout(It,10)}ee.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ft=null;function At(E){ft&&ft(E)}function Tt(){Le.stop()}function be(){Le.start()}let Le=new lf;Le.setAnimationLoop(At),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(E){ft=E,mt.setAnimationLoop(E),E===null?Le.stop():Le.start()},mt.addEventListener("sessionstart",Tt),mt.addEventListener("sessionend",be),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;F!==null&&F.renderStart(E,X);let ot=mt.enabled===!0&&mt.isPresenting===!0,j=U!==null&&(pt===null||ot)&&U.begin(L,pt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(X),X=mt.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,X,pt),A=z.get(E,S.length),A.init(X),A.state.textureUnits=_t.getTextureUnits(),S.push(A),Ct.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?dt.setFromArrayCamera(X):ut.setFromProjectionMatrix(Ct,An,X.reversedDepth),Rt=this.localClippingEnabled,gt=V.init(this.clippingPlanes,Rt),R=B.get(E,g.length),R.init(),g.push(R),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Vt=L.xr.getDepthSensingMesh();Vt!==null&&jn(Vt,X,-1/0,L.sortObjects)}jn(E,X,0,L.sortObjects),R.finish(),F!==null&&F.updateLights(A.state.lightsArray),L.sortObjects===!0&&R.sort(Yt,ne),Zt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Zt&&I.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),gt===!0&&V.beginShadows();let et=A.state.shadowsArray;if(st.render(et,E,X),gt===!0&&V.endShadows(),(j&&U.hasRenderPass())===!1){let Vt=R.opaque,Ft=R.transmissive;if(A.setupLights(),X.isArrayCamera){let Ot=X.cameras;if(Ft.length>0)for(let $t=0,he=Ot.length;$t<he;$t++){let _e=Ot[$t];Oi(Vt,Ft,E,_e)}Zt&&I.render(E);for(let $t=0,he=Ot.length;$t<he;$t++){let _e=Ot[$t];ra(R,E,_e,_e.viewport)}}else Ft.length>0&&Oi(Vt,Ft,E,X),Zt&&I.render(E),ra(R,E,X)}pt!==null&&Z===0&&(_t.updateMultisampleRenderTarget(pt),_t.updateRenderTargetMipmap(pt)),j&&U.end(L),E.isScene===!0&&E.onAfterRender(L,E,X),bt.resetDefaultState(),nt=-1,Q=null,S.pop(),S.length>0?(A=S[S.length-1],_t.setTextureUnits(A.state.textureUnits),gt===!0&&V.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,F!==null&&F.renderEnd()};function jn(E,X,ot,j){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)ot=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let Vt=X.isArrayCamera?dt:ut;if(!E.frustumCulled||E.intersectsFrustum(Vt)){j&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);let Ft=ht.update(E),Ot=E.material;Ot.visible&&R.push(E,Ft,Ot,ot,kt.z,null,X)}}else if(E.isMesh||E.isLine||E.isPoints){let Vt=X.isArrayCamera?dt:ut;if(!E.frustumCulled||E.intersectsFrustum(Vt)){let Ft=ht.update(E),Ot=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),kt.copy(Ft.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(Ot)){let $t=Ft.groups;for(let he=0,_e=$t.length;he<_e;he++){let Wt=$t[he],xe=Ot[Wt.materialIndex];xe&&xe.visible&&R.push(E,Ft,xe,ot,kt.z,Wt,X)}}else Ot.visible&&R.push(E,Ft,Ot,ot,kt.z,null,X)}}}let It=E.children;for(let Vt=0,Ft=It.length;Vt<Ft;Vt++)jn(It[Vt],X,ot,j)}function ra(E,X,ot,j){let{opaque:et,transmissive:It,transparent:Vt}=E;A.setupLightsView(ot),gt===!0&&V.setGlobalState(L.clippingPlanes,ot),j&&St.viewport(it.copy(j)),et.length>0&&Cn(et,X,ot),It.length>0&&Cn(It,X,ot),Vt.length>0&&Cn(Vt,X,ot),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Oi(E,X,ot,j){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[j.id]===void 0){let Wt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[j.id]=new Sn(1,1,{generateMipmaps:!0,type:Wt?Bn:yn,minFilter:pi,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let It=A.state.transmissionRenderTarget[j.id],Vt=j.viewport||it;It.setSize(Vt.z*L.transmissionResolutionScale,Vt.w*L.transmissionResolutionScale);let Ft=L.getRenderTarget(),Ot=L.getActiveCubeFace(),$t=L.getActiveMipmapLevel();L.setRenderTarget(It),L.getClearColor(tt),Mt=L.getClearAlpha(),Mt<1&&L.setClearColor(16777215,.5),L.clear(),Zt&&I.render(ot);let he=L.toneMapping;L.toneMapping=qn;let _e=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),A.setupLightsView(j),gt===!0&&V.setGlobalState(L.clippingPlanes,j),Cn(E,ot,j),_t.updateMultisampleRenderTarget(It),_t.updateRenderTargetMipmap(It),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let xe=0,He=X.length;xe<He;xe++){let Ie=X[xe],{object:Pe,geometry:nn,material:Xt,group:cn}=Ie;if(Xt.side===Fe&&Pe.layers.test(j.layers)){let we=Xt.side;Xt.side=dn,Xt.needsUpdate=!0,tr(Pe,ot,j,nn,Xt,cn),Xt.side=we,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(_t.updateMultisampleRenderTarget(It),_t.updateRenderTargetMipmap(It))}L.setRenderTarget(Ft,Ot,$t),L.setClearColor(tt,Mt),_e!==void 0&&(j.viewport=_e),L.toneMapping=he}function Cn(E,X,ot){let j=X.isScene===!0?X.overrideMaterial:null;for(let et=0,It=E.length;et<It;et++){let Vt=E[et],{object:Ft,geometry:Ot,group:$t}=Vt,he=Vt.material;he.allowOverride===!0&&j!==null&&(he=j),Ft.layers.test(ot.layers)&&tr(Ft,X,ot,Ot,he,$t)}}function tr(E,X,ot,j,et,It){F!==null&&et.isNodeMaterial&&F.setObject(E,et),E.onBeforeRender(L,X,ot,j,et,It),E.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),et.onBeforeRender(L,X,ot,j,E,It),et.transparent===!0&&et.side===Fe&&et.forceSinglePass===!1?(et.side=dn,et.needsUpdate=!0,L.renderBufferDirect(ot,X,j,et,E,It),et.side=Li,et.needsUpdate=!0,L.renderBufferDirect(ot,X,j,et,E,It),et.side=Fe):L.renderBufferDirect(ot,X,j,et,E,It),E.onAfterRender(L,X,ot,j,et,It)}function aa(E){let X=0;for(let ot of E)ot.texture!==null&&X++;return X}function ti(E,X,ot){X.isScene!==!0&&(X=jt);let j=lt.get(E),et=A.state.lights,It=A.state.shadowsArray,Vt=et.state.version,Ft=ct.getParameters(E,et.state,It,X,ot,A.state.lightProbeGridArray),Ot=ct.getProgramCacheKey(Ft),$t=j.programs;j.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let he=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;j.envMap=w.get(E.envMap||j.environment,he),j.envMapRotation=j.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",ce),$t=new Map,j.programs=$t,j.programVariants=new Map);let _e=$t.get(Ot);if(_e!==void 0){if(j.currentProgram===_e&&j.lightsStateVersion===Vt)return oh(E,Ft),_e}else Ft.uniforms=ct.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,ot,Ft),E.onBeforeCompile(Ft,L),_e=ct.acquireProgram(Ft,Ot),$t.set(Ot,_e),j.uniforms=Ft.uniforms;let Wt=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Wt.clippingPlanes=V.uniform),oh(E,Ft),j.needsLights=Xf(E),j.lightsStateVersion=Vt,j.needsLights&&(Wt.ambientLightColor.value=et.state.ambient,Wt.lightProbe.value=et.state.probe,Wt.sunLights.value=et.state.sun,Wt.sunLightShadows.value=et.state.sunShadow,Wt.directionalLights.value=et.state.directional,Wt.directionalLightShadows.value=et.state.directionalShadow,Wt.spotLights.value=et.state.spot,Wt.spotLightShadows.value=et.state.spotShadow,Wt.rectAreaLights.value=et.state.rectArea,Wt.ltc_1.value=et.state.rectAreaLTC1,Wt.ltc_2.value=et.state.rectAreaLTC2,Wt.pointLights.value=et.state.point,Wt.pointLightShadows.value=et.state.pointShadow,Wt.hemisphereLights.value=et.state.hemi,Wt.sunShadowMatrix.value=et.state.sunShadowMatrix,Wt.sunShadowCascade.value=et.state.sunShadowCascade,Wt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Wt.spotLightMatrix.value=et.state.spotLightMatrix,Wt.spotLightMap.value=et.state.spotLightMap,Wt.pointShadowMatrix.value=et.state.pointShadowMatrix),j.numLightProbeGrids=aa(A.state.lightProbeGridArray),j.currentProgram=_e,j.uniformsList=null,_e}function Hf(E,X,ot,j,et){let It=lt.get(E),Vt=It.currentProgram.id+","+j+","+et,Ft=It.programVariants.get(Vt);return Ft===void 0?(Ft=ti(E,X,ot),It.programVariants.set(Vt,Ft)):(It.currentProgram=Ft,It.uniformsList=null,It.outputColorSpace=j,It.toneMapping=et),Ft}function ah(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=Xs.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function oh(E,X){let ot=lt.get(E);ot.outputColorSpace=X.outputColorSpace,ot.batching=X.batching,ot.batchingColor=X.batchingColor,ot.instancing=X.instancing,ot.instancingColor=X.instancingColor,ot.instancingMorph=X.instancingMorph,ot.skinning=X.skinning,ot.morphTargets=X.morphTargets,ot.morphNormals=X.morphNormals,ot.morphColors=X.morphColors,ot.morphTargetsCount=X.morphTargetsCount,ot.numClippingPlanes=X.numClippingPlanes,ot.numIntersection=X.numClipIntersection,ot.vertexAlphas=X.vertexAlphas,ot.vertexTangents=X.vertexTangents,ot.toneMapping=X.toneMapping}function Vf(E,X,ot,j,et){X.isScene!==!0&&(X=jt),_t.resetTextureUnits();let It=X.fog,Vt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Ft=pt===null?L.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ye.workingColorSpace,Ot=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,$t=w.get(j.envMap||Vt,Ot),he=j.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,_e=!!ot.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Wt=!!ot.morphAttributes.position,xe=!!ot.morphAttributes.normal,He=!!ot.morphAttributes.color,Ie=qn;j.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Ie=L.toneMapping);let Pe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,nn=Pe!==void 0?Pe.length:0,Xt=lt.get(j),cn=A.state.lights;if(gt===!0&&(Rt===!0||E!==Q)){let Be=E===Q&&j.id===nt;V.setState(j,E,Be)}let we=!1,zi=!1;j.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==cn.state.version||et.isBatchedMesh&&Xt.batching===!1||!et.isBatchedMesh&&Xt.batching===!0||et.isBatchedMesh&&Xt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Xt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Xt.instancing===!1||!et.isInstancedMesh&&Xt.instancing===!0||et.isSkinnedMesh&&Xt.skinning===!1||!et.isSkinnedMesh&&Xt.skinning===!0||et.isInstancedMesh&&Xt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Xt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Xt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Xt.instancingMorph===!1&&et.morphTexture!==null||Xt.envMap!==$t||j.fog===!0&&Xt.fog!==It||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==V.numPlanes||Xt.numIntersection!==V.numIntersection)||Xt.vertexAlphas!==he||Xt.vertexTangents!==_e||Xt.morphTargets!==Wt||Xt.morphNormals!==xe||Xt.morphColors!==He||Xt.morphTargetsCount!==nn||Xt.numLightProbeGrids!==aa(A.state.lightProbeGridArray)?we=!0:(Xt.outputColorSpace!==Ft||Xt.toneMapping!==Ie)&&(zi=!0):(we=!0,Xt.__version=j.version);let sn=Xt.currentProgram;(we===!0||zi===!0)&&(sn=zi===!0?Hf(j,X,et,Ft,Ie):ti(j,X,et),F&&j.isNodeMaterial&&F.onUpdateProgram(j,sn,Xt));let oa=!1,xi=!1,ki=!1,Ee=sn.getUniforms(),en=Xt.uniforms;if(St.useProgram(sn.program)&&(oa=!0,xi=!0,ki=!0),j.id!==nt&&(nt=j.id,xi=!0),oa||Q!==E){St.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(H,"projectionMatrix",E.projectionMatrix),Ee.setValue(H,"viewMatrix",E.matrixWorldInverse);let Ze=Ee.map.cameraPosition;Ze!==void 0&&Ze.setValue(H,te.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&Ee.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ee.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,xi=!0,ki=!0)}if(Xt.needsLights&&(cn.state.sunShadowMap.length>0&&Ee.setValue(H,"sunShadowMap",cn.state.sunShadowMap,_t),cn.state.directionalShadowMap.length>0&&Ee.setValue(H,"directionalShadowMap",cn.state.directionalShadowMap,_t),cn.state.spotShadowMap.length>0&&Ee.setValue(H,"spotShadowMap",cn.state.spotShadowMap,_t),cn.state.pointShadowMap.length>0&&Ee.setValue(H,"pointShadowMap",cn.state.pointShadowMap,_t)),et.isSkinnedMesh){Ee.setOptional(H,et,"bindMatrix"),Ee.setOptional(H,et,"bindMatrixInverse");let Be=et.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ee.setValue(H,"boneTexture",Be.boneTexture,_t))}et.isBatchedMesh&&(Ee.setOptional(H,et,"batchingTexture"),Ee.setValue(H,"batchingTexture",et._matricesTexture,_t),Ee.setOptional(H,et,"batchingIdTexture"),Ee.setValue(H,"batchingIdTexture",et._indirectTexture,_t),Ee.setOptional(H,et,"batchingColorTexture"),et._colorsTexture!==null&&Ee.setValue(H,"batchingColorTexture",et._colorsTexture,_t));let Rn=ot.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&W.update(et,ot,sn),(xi||Xt.receiveShadow!==et.receiveShadow)&&(Xt.receiveShadow=et.receiveShadow,Ee.setValue(H,"receiveShadow",et.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(en.envMapIntensity.value=X.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=O_()),xi){if(Ee.setValue(H,"toneMappingExposure",L.toneMappingExposure),Xt.needsLights&&Wf(en,ki),It&&j.fog===!0&&Et.refreshFogUniforms(en,It),Et.refreshMaterialUniforms(en,j,rt,zt,A.state.transmissionRenderTarget[E.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Be=x,Ze=0;for(let ei of A.state.lightProbeGridArray)ei.texture!==null&&(Be.textures[Ze]=ei.texture,Be.min[Ze]=ei.boundingBox.min,Be.max[Ze]=ei.boundingBox.max,Be.resolution[Ze]=ei.resolution,Ze++);for(let ei in Be)Be[ei].length=Ze;en.probesSH.value=Be.textures,en.probesMin.value=Be.min,en.probesMax.value=Be.max,en.probesResolution.value=Be.resolution}Xs.upload(H,ah(Xt),en,_t)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Xs.upload(H,ah(Xt),en,_t),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ee.setValue(H,"center",et.center),Ee.setValue(H,"modelViewMatrix",et.modelViewMatrix),Ee.setValue(H,"normalMatrix",et.normalMatrix),Ee.setValue(H,"modelMatrix",et.matrixWorld),j.uniformsGroups!==void 0){let Be=j.uniformsGroups;for(let Ze=0,ei=Be.length;Ze<ei;Ze++){let ch=Be[Ze];Ut.update(ch,sn),Ut.bind(ch,sn)}}return sn}function Wf(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function Xf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(E,X,ot){let j=lt.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=X,lt.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ot,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let ot=lt.get(E);ot.__webglFramebuffer=X,ot.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,ot=0){pt=E,J=X,Z=ot;let j=null,et=!1,It=!1;if(E){let Ft=lt.get(E);if(Ft.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(H.FRAMEBUFFER,Ft.__webglFramebuffer),it.copy(E.viewport),Dt.copy(E.scissor),Nt=E.scissorTest,St.viewport(it),St.scissor(Dt),St.setScissorTest(Nt),nt=-1;return}else if(Ft.__webglFramebuffer===void 0)_t.setupRenderTarget(E);else if(Ft.__hasExternalTextures)_t.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let he=E.depthTexture;if(Ft.__boundDepthTexture!==he){if(he!==null&&lt.has(he)&&(E.width!==he.image.width||E.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(E)}}let Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(It=!0);let $t=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($t[X])?j=$t[X][ot]:j=$t[X],et=!0):E.samples>0&&_t.useMultisampledRTT(E)===!1?j=lt.get(E).__webglMultisampledFramebuffer:Array.isArray($t)?j=$t[ot]:j=$t,it.copy(E.viewport),Dt.copy(E.scissor),Nt=E.scissorTest}else it.copy(Jt).multiplyScalar(rt).floor(),Dt.copy(oe).multiplyScalar(rt).floor(),Nt=Qt;if(ot!==0&&(j=$),St.bindFramebuffer(H.FRAMEBUFFER,j)&&St.drawBuffers(E,j),St.viewport(it),St.scissor(Dt),St.setScissorTest(Nt),et){let Ft=lt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ft.__webglTexture,ot)}else if(It){let Ft=X;for(let Ot=0;Ot<E.textures.length;Ot++){let $t=lt.get(E.textures[Ot]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ot,$t.__webglTexture,ot,Ft)}}else if(E!==null&&ot!==0){let Ft=lt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ft.__webglTexture,ot)}nt=-1};function lh(E){let X=lt.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=Se.textureFormatReadable(E.format),X.__typeReadable=Se.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,ot,j,et,It,Vt,Ft=0){if(!(E&&E.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){St.bindFramebuffer(H.FRAMEBUFFER,Ot);try{let $t=E.textures[Ft],he=$t.format,_e=$t.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ft);let Wt=lh($t);if(Wt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-j&&ot>=0&&ot<=E.height-et&&H.readPixels(X,ot,j,et,xt.convert(he),xt.convert(_e),It)}finally{let $t=pt!==null?lt.get(pt).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(E,X,ot,j,et,It,Vt,Ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(X>=0&&X<=E.width-j&&ot>=0&&ot<=E.height-et){St.bindFramebuffer(H.FRAMEBUFFER,Ot);let $t=E.textures[Ft],he=$t.format,_e=$t.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ft);let Wt=lh($t);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,xe),H.bufferData(H.PIXEL_PACK_BUFFER,It.byteLength,H.STREAM_READ),H.readPixels(X,ot,j,et,xt.convert(he),xt.convert(_e),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let He=pt!==null?lt.get(pt).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,He);let Ie=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Au(H,Ie,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,xe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,It),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(xe),H.deleteSync(Ie),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,ot=0){let j=Math.pow(2,-ot),et=Math.floor(E.image.width*j),It=Math.floor(E.image.height*j),Vt=X!==null?X.x:0,Ft=X!==null?X.y:0;_t.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,ot,0,0,Vt,Ft,et,It),St.unbindTexture()},this.copyTextureToTexture=function(E,X,ot=null,j=null,et=0,It=0){let Vt,Ft,Ot,$t,he,_e,Wt,xe,He,Ie=E.isCompressedTexture?E.mipmaps[It]:E.image;if(ot!==null)Vt=ot.max.x-ot.min.x,Ft=ot.max.y-ot.min.y,Ot=ot.isBox3?ot.max.z-ot.min.z:1,$t=ot.min.x,he=ot.min.y,_e=ot.isBox3?ot.min.z:0;else{let Ee=Math.pow(2,-et);Vt=Math.floor(Ie.width*Ee),Ft=Math.floor(Ie.height*Ee),E.isDataArrayTexture?Ot=Ie.depth:E.isData3DTexture?Ot=Math.floor(Ie.depth*Ee):Ot=1,$t=0,he=0,_e=0}j!==null?(Wt=j.x,xe=j.y,He=j.z):(Wt=0,xe=0,He=0);let Pe=xt.convert(X.format),nn=xt.convert(X.type),Xt;X.isData3DTexture?(_t.setTexture3D(X,0),Xt=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(_t.setTexture2DArray(X,0),Xt=H.TEXTURE_2D_ARRAY):(_t.setTexture2D(X,0),Xt=H.TEXTURE_2D),St.activeTexture(H.TEXTURE0),St.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),St.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),St.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let cn=St.getParameter(H.UNPACK_ROW_LENGTH),we=St.getParameter(H.UNPACK_IMAGE_HEIGHT),zi=St.getParameter(H.UNPACK_SKIP_PIXELS),sn=St.getParameter(H.UNPACK_SKIP_ROWS),oa=St.getParameter(H.UNPACK_SKIP_IMAGES);St.pixelStorei(H.UNPACK_ROW_LENGTH,Ie.width),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie.height),St.pixelStorei(H.UNPACK_SKIP_PIXELS,$t),St.pixelStorei(H.UNPACK_SKIP_ROWS,he),St.pixelStorei(H.UNPACK_SKIP_IMAGES,_e);let xi=E.isDataArrayTexture||E.isData3DTexture,ki=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let Ee=lt.get(E),en=lt.get(X),Rn=lt.get(Ee.__renderTarget),Be=lt.get(en.__renderTarget);St.bindFramebuffer(H.READ_FRAMEBUFFER,Rn.__webglFramebuffer),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ze=0;Ze<Ot;Ze++)xi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,et,_e+Ze),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,lt.get(X).__webglTexture,It,He+Ze)),H.blitFramebuffer($t,he,$t+Vt,he+Ft,Wt,xe,Wt+Vt,xe+Ft,H.DEPTH_BUFFER_BIT,H.NEAREST);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(et!==0||E.isRenderTargetTexture||lt.has(E)){let Ee=lt.get(E),en=lt.get(X);St.bindFramebuffer(H.READ_FRAMEBUFFER,D),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,Y);for(let Rn=0;Rn<Ot;Rn++)xi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ee.__webglTexture,et,_e+Rn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ee.__webglTexture,et),ki?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,en.__webglTexture,It,He+Rn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,en.__webglTexture,It),et!==0?H.blitFramebuffer($t,he,$t+Vt,he+Ft,Wt,xe,Wt+Vt,xe+Ft,H.COLOR_BUFFER_BIT,H.NEAREST):ki?H.copyTexSubImage3D(Xt,It,Wt,xe,He+Rn,$t,he,Vt,Ft):H.copyTexSubImage2D(Xt,It,Wt,xe,$t,he,Vt,Ft);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ki?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Xt,It,Wt,xe,He,Vt,Ft,Ot,Pe,nn,Ie.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Xt,It,Wt,xe,He,Vt,Ft,Ot,Pe,Ie.data):H.texSubImage3D(Xt,It,Wt,xe,He,Vt,Ft,Ot,Pe,nn,Ie):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,It,Wt,xe,Vt,Ft,Pe,nn,Ie.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,It,Wt,xe,Ie.width,Ie.height,Pe,Ie.data):H.texSubImage2D(H.TEXTURE_2D,It,Wt,xe,Vt,Ft,Pe,nn,Ie);St.pixelStorei(H.UNPACK_ROW_LENGTH,cn),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,we),St.pixelStorei(H.UNPACK_SKIP_PIXELS,zi),St.pixelStorei(H.UNPACK_SKIP_ROWS,sn),St.pixelStorei(H.UNPACK_SKIP_IMAGES,oa),It===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&H.generateMipmap(Xt),St.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&_t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?_t.setTextureCube(E,0):E.isData3DTexture?_t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?_t.setTexture2DArray(E,0):_t.setTexture2D(E,0),St.unbindTexture()},this.resetState=function(){J=0,Z=0,pt=null,St.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var jr=new k;function wn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;jr.copy(t),jr[n]=0,jr.normalize();let c=.5*a/(a+o),h=1-jr.angleTo(i)/l;return Math.sign(jr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var pl=class i extends Dn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,h=new k(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,_=f.length/6,y=new k,m=.5/a;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/_)){case 0:y.set(1,0,0),u[v+0]=wn(y,c,"z","y",r,n),u[v+1]=1-wn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),u[v+0]=1-wn(y,c,"z","y",r,n),u[v+1]=1-wn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),u[v+0]=1-wn(y,c,"x","z",r,t),u[v+1]=wn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),u[v+0]=1-wn(y,c,"x","z",r,t),u[v+1]=1-wn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),u[v+0]=1-wn(y,c,"x","y",r,t),u[v+1]=1-wn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),u[v+0]=wn(y,c,"x","y",r,t),u[v+1]=1-wn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Ne(i,t,e,{repeat:n}={}){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d");e(r,i,t);let a=new br(s);return a.colorSpace=Xe,a.anisotropy=4,n&&(a.wrapS=a.wrapT=ze,a.repeat.set(n[0],n[1])),a._canvas=s,a._g=r,a}var z_=(i,t,e,n,s,r)=>{i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()},yf=7,Jn=()=>(yf=yf*16807%2147483647)/2147483647,vf=()=>Ne(1024,1024,(i,t,e)=>{let n=["#E9B583","#E3AA76","#EDBD8D","#DFA36F","#E6B07D"],r=t/8;for(let a=0;a<8;a++){let o=-Jn()*300;for(;o<e;){let l=260+Jn()*300;i.fillStyle=n[Math.floor(Jn()*n.length)],i.fillRect(a*r,o,r,l),i.strokeStyle="rgba(150,90,50,.08)",i.lineWidth=2;for(let c=0;c<4;c++){i.beginPath();let h=a*r+10+Jn()*(r-20);i.moveTo(h,o+10),i.bezierCurveTo(h+8,o+l*.3,h-8,o+l*.6,h+4,o+l-10),i.stroke()}i.fillStyle="rgba(120,70,35,.35)",i.fillRect(a*r,o,r,3),o+=l}i.fillStyle="rgba(120,70,35,.3)",i.fillRect(a*r,0,3,e)}}),Mf=(i,t,e,n)=>Ne(1024,768,(s,r,a)=>{s.fillStyle=i,s.fillRect(0,0,r,a);let o=a*.7;s.fillStyle=t;for(let l=32;l<o-10;l+=64)for(let c=(l-32)/64%2?0:32;c<r;c+=64)s.beginPath(),s.arc(c,l,5,0,7),s.fill();s.fillStyle=e,s.fillRect(0,o,r,a-o),s.fillStyle=n,s.fillRect(0,o,r,10),s.globalAlpha=.5;for(let l=0;l<r;l+=64)s.fillRect(l,o+18,4,a-o-18);s.globalAlpha=1}),Sf=(i,t)=>Ne(1024,768,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t;for(let a=0;a<n;a+=64)e.fillRect(a,0,28,s*.7);let r=s*.7;e.fillStyle="#FFFFFF",e.globalAlpha=.55,e.fillRect(0,r,n,s-r),e.globalAlpha=1,e.fillStyle="rgba(0,0,0,.08)",e.fillRect(0,r,n,10)}),bf=()=>Ne(512,512,(i,t,e)=>{let n=["#FF8FB1","#FFC93C","#FF9F59","#7FD1C1","#FFF3E4","#FF8FB1","#FFC93C"];for(let s=0;s<n.length;s++)i.fillStyle=n[s],i.beginPath(),i.arc(t/2,e/2,t/2-s*34,0,7),i.fill();i.strokeStyle="rgba(255,255,255,.55)",i.setLineDash([6,10]),i.lineWidth=3;for(let s=40;s<t/2;s+=34)i.beginPath(),i.arc(t/2,e/2,s,0,7),i.stroke()}),ta=()=>Ne(256,128,(i,t,e)=>{i.fillStyle="#D69A5C",i.fillRect(0,0,t,e);for(let n=0;n<e;n+=16)for(let s=0;s<t;s+=32){let r=n/16%2?16:0;i.fillStyle="#E8B47A",z_(i,s+r+2,n+2,26,12,6),i.fill(),i.fillStyle="rgba(120,70,30,.25)",i.fillRect(s+r+2,n+12,26,2)}},{repeat:[3,1]}),Zs=i=>Ne(256,128,(t,e,n)=>{t.fillStyle=i,t.fillRect(0,0,e,n),t.lineWidth=3;for(let s=0;s<3;s++){t.strokeStyle=s===1?"rgba(255,255,255,.35)":"rgba(0,0,0,.13)";for(let r=-n;r<e+n;r+=10)t.beginPath(),t.moveTo(r+s*3,0),t.bezierCurveTo(r+20,n*.4,r-20,n*.6,r+(s-1)*30,n),t.stroke()}}),Ef=()=>Ne(256,256,(i,t,e)=>{i.fillStyle="#D9A467",i.fillRect(0,0,t,e),i.fillStyle="rgba(160,100,40,.18)";for(let n=0;n<e;n+=8)i.fillRect(0,n,t,2);i.fillStyle="#E9C9A0",i.fillRect(t*.42,0,t*.16,e),i.fillStyle="#B9763A",i.font="bold 44px Nunito, sans-serif",i.textAlign="center",i.globalAlpha=.7,i.fillText("NEKO",t/2,e*.68),i.globalAlpha=1,i.fillStyle="#C0784A",i.beginPath(),i.ellipse(t*.5,e*.33,16,13,0,0,7),i.fill(),[[-22,-18],[-8,-30],[8,-30],[22,-18]].forEach(([n,s])=>{i.beginPath(),i.ellipse(t*.5+n,e*.33+s,6,8,0,0,7),i.fill()})}),Tf=(i,t)=>Ne(64,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),e.fillStyle=t,e.fillRect(0,26,n,14),e.fillRect(0,s-40,n,14),e.fillStyle="rgba(255,255,255,.75)",e.fillRect(14,80,n-28,6),e.fillRect(18,96,n-36,6)}),Af=()=>Ne(256,256,(i,t,e)=>{i.fillStyle="#FFFDF8",i.beginPath(),i.arc(t/2,e/2,t/2,0,7),i.fill(),i.fillStyle="#3A2A20",i.font="bold 30px Nunito, sans-serif",i.textAlign="center",i.textBaseline="middle";for(let n=1;n<=12;n++){let s=n/12*Math.PI*2;i.fillText(n%3?"\xB7":String(n),t/2+Math.sin(s)*98,e/2-Math.cos(s)*98)}i.fillStyle="#F07A1F",i.beginPath(),i.ellipse(t/2,e*.68,12,9,0,0,7),i.fill(),[[-13,-11],[-5,-17],[5,-17],[13,-11]].forEach(([n,s])=>{i.beginPath(),i.arc(t/2+n,e*.68+s,4.5,0,7),i.fill()})}),ml=i=>Ne(256,320,(t,e,n)=>{if(i===0){let s=t.createLinearGradient(0,0,0,n);s.addColorStop(0,"#8FD3FF"),s.addColorStop(1,"#3BA8F5"),t.fillStyle=s,t.fillRect(0,0,e,n),t.fillStyle="rgba(255,255,255,.5)",[[60,80,10],[190,60,7],[170,250,12],[70,260,6]].forEach(([r,a,o])=>{t.beginPath(),t.arc(r,a,o,0,7),t.fill()}),t.fillStyle="#FF9F59",t.beginPath(),t.ellipse(128,165,70,42,0,0,7),t.fill(),t.beginPath(),t.moveTo(190,165),t.lineTo(235,130),t.lineTo(235,200),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(90,155,12,0,7),t.fill(),t.fillStyle="#3A2A20",t.beginPath(),t.arc(88,155,6,0,7),t.fill(),t.strokeStyle="#FFC93C",t.lineWidth=8,[130,160].forEach(r=>{t.beginPath(),t.arc(r,165,34,-.9,.9),t.stroke()})}else if(i===1){let s=t.createLinearGradient(0,0,0,n);s.addColorStop(0,"#FFE2A8"),s.addColorStop(1,"#FFB3A1"),t.fillStyle=s,t.fillRect(0,0,e,n),t.fillStyle="#FFC93C",t.beginPath(),t.arc(170,110,42,0,7),t.fill(),t.fillStyle="#7FD1A1",t.beginPath(),t.ellipse(60,300,170,110,0,0,7),t.fill(),t.fillStyle="#4FB58A",t.beginPath(),t.ellipse(220,320,150,100,0,0,7),t.fill()}else if(i===2)t.fillStyle="#FFD6E5",t.fillRect(0,0,e,n),t.fillStyle="#FF6FA8",t.beginPath(),t.moveTo(128,120),t.bezierCurveTo(128,80,70,80,70,120),t.bezierCurveTo(70,160,128,180,128,200),t.bezierCurveTo(128,180,186,160,186,120),t.bezierCurveTo(186,80,128,80,128,120),t.fill(),t.fillStyle="#3A2A20",t.beginPath(),t.ellipse(128,270,46,40,0,0,7),t.fill(),t.beginPath(),t.arc(128,222,30,0,7),t.fill(),t.beginPath(),t.moveTo(102,210),t.lineTo(104,180),t.lineTo(122,198),t.fill(),t.beginPath(),t.moveTo(154,210),t.lineTo(152,180),t.lineTo(134,198),t.fill();else{t.fillStyle="#C9B6FF",t.fillRect(0,0,e,n);let s=[["\u3042","#FF6FA8"],["A","#FFC93C"],["\xF1","#34C77B"],["\u0639","#3BA8F5"]];t.font="bold 84px Nunito, sans-serif",t.textAlign="center",t.textBaseline="middle",s.forEach(([r,a],o)=>{t.fillStyle=a,t.fillText(r,72+o%2*112,100+Math.floor(o/2)*130)})}}),_i=i=>Ne(256,256,(t,e,n)=>{let s={day:["#7CC8FF","#CDEBFF"],evening:["#FF9A76","#FFD39A"],night:["#1D2350","#3B3F7A"]}[i],r=t.createLinearGradient(0,0,0,n);if(r.addColorStop(0,s[0]),r.addColorStop(1,s[1]),t.fillStyle=r,t.fillRect(0,0,e,n),i==="night"){t.fillStyle="#FFF6D6";for(let a=0;a<40;a++)t.globalAlpha=.4+Jn()*.6,t.beginPath(),t.arc(Jn()*e,Jn()*n*.8,Jn()*1.8+.5,0,7),t.fill();t.globalAlpha=1,t.fillStyle="#FFF3C4",t.beginPath(),t.arc(190,60,24,0,7),t.fill(),t.fillStyle=s[0],t.beginPath(),t.arc(200,54,21,0,7),t.fill()}else t.fillStyle=i==="day"?"#FFF1A8":"#FFE08A",t.beginPath(),t.arc(196,i==="day"?62:190,26,0,7),t.fill();t.fillStyle=i==="night"?"#2A2F66":i==="evening"?"#E98A7A":"#9ED8B5",t.beginPath(),t.moveTo(0,n);for(let a=0;a<=e;a+=32)t.lineTo(a,n-40-24*Math.sin(a*.03)-(a%64?8:0));if(t.lineTo(e,n),t.fill(),i==="night"){t.fillStyle="#FFD86B";for(let a=0;a<10;a++)t.fillRect(Jn()*e,n-30+Jn()*20,4,5)}}),os=()=>{let i=Ne(512,256,(t,e,n)=>{t.clearRect(0,0,e,n),t.fillStyle="rgba(255,255,255,.92)";let s=(r,a,o)=>{[[0,0,26],[24,-10,30],[52,0,24],[26,8,26]].forEach(([l,c,h])=>{t.beginPath(),t.arc(r+l*o,a+c*o,h*o,0,7),t.fill()})};s(40,70,1),s(300,120,.8),s(170,40,.6),s(420,60,.9)});return i.wrapS=ze,i},ea=i=>Ne(128,128,(t,e,n)=>{if(t.clearRect(0,0,e,n),i==="heart")t.fillStyle="#FF5C8A",t.beginPath(),t.moveTo(64,40),t.bezierCurveTo(64,14,18,14,18,48),t.bezierCurveTo(18,78,64,96,64,112),t.bezierCurveTo(64,96,110,78,110,48),t.bezierCurveTo(110,14,64,14,64,40),t.fill(),t.fillStyle="rgba(255,255,255,.6)",t.beginPath(),t.ellipse(40,44,9,6,-.6,0,7),t.fill();else if(i==="note"||i==="note2")t.fillStyle=i==="note"?"#9B7BF7":"#3BA8F5",t.strokeStyle=t.fillStyle,t.lineWidth=9,t.lineCap="round",t.beginPath(),t.ellipse(46,92,17,13,-.4,0,7),t.fill(),t.beginPath(),t.moveTo(61,88),t.lineTo(61,22),t.stroke(),i==="note"?(t.beginPath(),t.moveTo(61,22),t.quadraticCurveTo(86,34,92,60),t.stroke()):(t.beginPath(),t.ellipse(96,84,17,13,-.4,0,7),t.fill(),t.beginPath(),t.moveTo(111,80),t.lineTo(111,16),t.stroke(),t.beginPath(),t.moveTo(61,24),t.lineTo(111,16),t.stroke());else if(i==="star"){t.fillStyle="#FFC93C",t.beginPath();for(let s=0;s<10;s++){let r=s%2?22:54,a=s/10*Math.PI*2-Math.PI/2;t.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r)}t.fill()}else if(i==="fish")t.fillStyle="#3BA8F5",t.beginPath(),t.ellipse(56,64,36,22,0,0,7),t.fill(),t.beginPath(),t.moveTo(88,64),t.lineTo(116,42),t.lineTo(116,86),t.fill(),t.fillStyle="#fff",t.beginPath(),t.arc(38,58,7,0,7),t.fill();else if(i==="zz")t.fillStyle="#9B7BF7",t.font="bold 72px Nunito, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("z",64,64);else if(i==="q")t.fillStyle="#F07A1F",t.font="bold 84px Nunito, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("?",64,68);else if(i==="shadow"){let s=t.createRadialGradient(64,64,4,64,64,62);s.addColorStop(0,"rgba(70,35,15,.45)"),s.addColorStop(1,"rgba(70,35,15,0)"),t.fillStyle=s,t.fillRect(0,0,e,n)}});var C=(i,t={})=>new fi(Object.assign({color:i,roughness:.78,metalness:0},t));function T(i,t,e=0,n=0,s=0,r){let a=new _n(i,t);return a.position.set(e,n,s),a.castShadow=!0,a.receiveShadow=!0,r&&r.add(a),a}var at=(i,t,e,n=.04,s=3)=>new pl(i,t,e,s,Math.min(n,i/2-.001,t/2-.001,e/2-.001)),qt=(i=1,t=28,e=18)=>new Nr(i,t,e),wt=(i,t,e,n=32,s=!1)=>new Ci(i,t,e,n,1,s),ke=(i=0,t=0,e=0,n)=>{let s=new Ke;return s.position.set(i,t,e),n&&n.add(s),s},pn=(i,t)=>(i.userData.pick=t,i);function wf(i){let t={pick:[],wiggle:{},spots:{}},e=ke(0,0,0,i);t.root=e;let n=vf();n.wrapS=n.wrapT=ze,n.repeat.set(3,3);let s=T(new Ae(12,12),C("#ffffff",{map:n,roughness:.62}),4,.002,4,e);s.rotation.x=-Math.PI/2,s.castShadow=!1,pn(s,"floor"),t.pick.push(s),t.floor=s;let r=Mf("#FFE3CC","#FFCDAA","#FFB98C","#F49A68");r.wrapS=ze,r.repeat.set(3,1);let a=T(new Ae(12,3),C("#fff",{map:r}),4,1.5,-1.999,e);a.castShadow=!1,pn(a,"wall"),t.pick.push(a);let o=Sf("#BFE8DE","#AEDFD3");o.wrapS=ze,o.repeat.set(3,1);let l=T(new Ae(12,3),C("#fff",{map:o}),-1.999,1.5,4,e);l.rotation.y=Math.PI/2,l.castShadow=!1,pn(l,"wall"),t.pick.push(l);let c=T(new Ae(12,4),C("#FFE3CC"),4,5,-1.999,e);c.castShadow=!1;let h=T(new Ae(12,4),C("#BFE8DE"),-1.999,5,4,e);h.rotation.y=Math.PI/2,h.castShadow=!1,T(at(12,.08,.06,.02),C("#FFF6EC"),4,3,-1.97,e),T(at(.06,.08,12,.02),C("#FFF6EC"),-1.97,3,4,e),T(at(12,.1,.05,.02),C("#FFF6EC"),4,.05,-1.975,e),T(at(.05,.1,12,.02),C("#FFF6EC"),-1.975,.05,4,e);let f=ke(-.45,1.95,-1.99,e);t.window=f;let d=T(new Ae(1.3,.95),new tn({map:_i("day")}),0,0,.005,f);d.castShadow=!1,t.sky=d;let u=T(new Ae(1.3,.95),new tn({map:os(),transparent:!0,depthWrite:!1}),0,0,.008,f);u.castShadow=!1,t.clouds=u;let _=C("#FFFFFF",{roughness:.5});[[0,.5,1.42,.08],[0,-.5,1.42,.08]].forEach(([lt,_t,w,M])=>T(at(w,M,.08,.02),_,lt,_t,.04,f)),[[-.69,0],[.69,0]].forEach(([lt])=>T(at(.08,1.06,.08,.02),_,lt,0,.04,f)),T(at(.04,.95,.05,.01),_,0,0,.03,f),T(at(1.3,.04,.05,.01),_,0,.05,.03,f),T(at(1.56,.06,.2,.02),_,0,-.56,.09,f),T(wt(.05,.04,.08),C("#E07B4F"),.48,-.49,.1,f),T(qt(.045),C("#5CC48A"),.48,-.41,.1,f).scale.set(.8,1.4,.8),T(wt(.012,.012,1.8,8),C("#C98B5B",{roughness:.4}),0,.64,.14,f).rotation.z=Math.PI/2;let m=new Ae(.42,1.32,24,1);{let lt=m.attributes.position;for(let _t=0;_t<lt.count;_t++){let w=lt.getX(_t),M=lt.getY(_t);lt.setZ(_t,Math.sin(w*46)*.025*(.55+(.66-M)*.4))}m.computeVertexNormals()}let p=C("#FF8FB1",{side:Fe,roughness:.9});t.curtains=[-1,1].map(lt=>{let _t=T(m,p,lt*.78,-.02,.15,f);return _t.scale.x=lt,_t}),[-1,1].forEach(lt=>T(new We(.06,.014,8,20),C("#FFC93C"),lt*.78,-.12,.18,f)),pn(f,"window"),t.pick.push(f);let v=ke(-.45,0,-1.55,e);t.sofa=v;let b=C("#3FB4A2",{roughness:.92}),x=C("#36A090",{roughness:.92});T(at(1.8,.26,.8,.08),x,0,.23,0,v),T(at(.84,.16,.7,.07),b,-.43,.42,.04,v),T(at(.84,.16,.7,.07),b,.43,.42,.04,v);let R=T(at(1.8,.62,.22,.1),b,0,.6,-.3,v);R.rotation.x=-.08,[-.9,.9].forEach(lt=>T(at(.2,.44,.82,.09),x,lt,.42,0,v)),[[-.8,.3],[.8,.3],[-.8,-.3],[.8,-.3]].forEach(([lt,_t])=>T(wt(.035,.025,.1,12),C("#8A5634"),lt,.05,_t,v)),T(at(.32,.3,.12,.1),C("#FFC93C",{roughness:.95}),-.62,.62,-.14,v).rotation.set(-.25,.25,.12),T(at(.3,.28,.12,.1),C("#FF8FB1",{roughness:.95}),.64,.61,-.14,v).rotation.set(-.25,-.3,-.1);let S=T(at(.5,.03,.6,.015),C("#FFF3E4",{roughness:1}),.62,.52,.05,v);S.rotation.y=.15,pn(v,"sofa"),t.pick.push(v),t.spots.sofa={p:new k(-.62,.5,-1.45),floor:new k(-.5,0,-.72)};let U=ke(1.06,0,-.55,e);t.table=U;let L=C("#D08E5C",{roughness:.55});T(wt(.47,.47,.06,48),L,0,.66,0,U),T(wt(.44,.44,.02,48),C("#FFF6EC",{roughness:.6}),0,.695,0,U).castShadow=!1,[0,2.094,4.189].forEach(lt=>{T(wt(.03,.022,.66,12),C("#FFFFFF",{roughness:.5}),Math.cos(lt)*.3,.33,Math.sin(lt)*.3,U).rotation.set(Math.sin(lt)*.12,0,-Math.cos(lt)*.12)});let G=[[0,0],[.09,0],[.11,.03],[.12,.1],[.1,.19],[.065,.25],[.07,.29],[.085,.31]].map(([lt,_t])=>new vt(lt,_t)),F=ke(.16,.7,-.2,U);T(new xn(G,32),C("#3BA8F5",{roughness:.35,side:Fe}),0,0,0,F),T(wt(.118,.118,.03,32),C("#FFFFFF",{roughness:.4}),0,.12,0,F);let $=T(new We(.06,.016,10,24,Math.PI*1.2),C("#3BA8F5",{roughness:.35}),-.11,.17,0,F);$.rotation.z=Math.PI*.4,t.jug=F;let D=ke(.22,.7,.16,U);t.pot=D;let Y=[[0,0],[.07,0],[.09,.12],[.1,.13],[.1,.15],[.085,.15]].map(([lt,_t])=>new vt(lt,_t));T(new xn(Y,28),C("#F07A4F",{roughness:.8,side:Fe}),0,0,0,D),T(wt(.085,.085,.01,20),C("#6B4430"),0,.14,0,D);let J=["#FF6FA8","#FFC93C","#9B7BF7","#FF8F5A"];for(let lt=0;lt<5;lt++){let _t=lt/5*Math.PI*2,w=lt?.06:0,M=Math.cos(_t)*w,q=Math.sin(_t)*w,ht=.26+lt%2*.07;T(wt(.006,.006,ht,6),C("#4FB55A"),M*.5,.14+ht/2,q*.5,D).rotation.set(q*2.5,0,-M*2.5);let Et=ke(M*1.3,.14+ht,q*1.3,D);for(let B=0;B<5;B++){let z=B/5*Math.PI*2;T(qt(.026,12,8),C(J[lt%4],{roughness:.7}),Math.cos(z)*.03,0,Math.sin(z)*.03,Et).scale.set(1,.45,1)}if(T(qt(.018,10,8),C("#FFF3C4"),0,.008,0,Et),lt%2){let B=T(qt(.04,12,8),C("#5CC48A"),M*.8,.2,q*.8,D);B.scale.set(1,.25,.5),B.rotation.z=.6}}pn(U,"table"),t.pick.push(U),t.spots.table={p:new k(.84,.7,-.42),floor:new k(.62,0,.05)};let Z=ke(1.47,0,-1.76,e);t.shelf=Z;let pt=C("#F2A766",{roughness:.6}),nt=C("#E08F4E",{roughness:.7});T(at(.8,.04,.42,.015),pt,0,1.02,0,Z),T(at(.8,.04,.42,.015),pt,0,.04,0,Z),T(at(.8,.03,.4,.01),pt,0,.53,0,Z),[-.38,.38].forEach(lt=>T(at(.04,1.04,.42,.015),pt,lt,.52,0,Z)),T(new Ae(.76,1),nt,0,.52,-.2,Z);let Q=[["#3BA8F5","#FFF"],["#FF6FA8","#FFC93C"],["#34C77B","#FFF"],["#9B7BF7","#FFC93C"],["#FFC93C","#F07A1F"],["#F2545B","#FFF"],["#19B5A5","#FFF"]],it=(lt,_t,w)=>at(lt,_t,w,.008,2),Dt=(lt,_t,w)=>{let M=w;for(let q=0;q<_t;q++){let[ht,ct]=Q[(q*3+Math.round(lt*10))%Q.length],Et=.32+q*7%5*.025,B=.05+q*5%3*.012,z=[C(ht),C(ht),C("#FFF8EC"),C(ht),C("#fff",{map:Tf(ht,ct)}),C(ht)],V=T(it(B,Et,.28),z,M+B/2,lt+Et/2,.04,Z);q===_t-1&&(V.rotation.z=-.32,V.position.x+=.06,V.position.y-=.02),M+=B+.006}};Dt(.06,8,-.35),Dt(.545,6,-.35),T(qt(.07,16,12),C("#FFC93C"),.24,.62,.02,Z);let Nt=ke(0,1.04,.02,Z);t.books=Nt,[[.5,"#9B7BF7",.05],[.46,"#34C77B",-.12],[.44,"#FF6FA8",.08]].forEach(([lt,_t,w],M)=>{let q=T(at(lt,.06,.32,.012,2),[C(_t),C(_t),C(_t),C("#FFF8EC"),C(_t),C("#FFF8EC")],0,.03+M*.062,0,Nt);q.rotation.y=w}),pn(Z,"books"),t.pick.push(Z),t.spots.books={p:new k(1.47,1.226,-1.72),floor:null};let tt=ke(-1.7,0,-1.68,e);T(at(.46,.5,.4,.05),C("#FFC93C",{roughness:.6}),0,.25,0,tt),T(at(.36,.16,.02,.02),C("#F5B524"),0,.3,.2,tt),T(qt(.018),C("#8A5634"),0,.3,.215,tt);let Mt=ke(0,.5,.02,tt);t.radio=Mt;let Lt=ke(0,0,0,Mt);t.radioBody=Lt,T(at(.4,.26,.18,.06),C("#F2545B",{roughness:.45}),0,.13,0,Lt),T(wt(.075,.075,.02,28),C("#FFF3E4"),-.08,.13,.09,Lt).rotation.x=Math.PI/2;for(let lt=-2;lt<=2;lt++)T(at(.11,.008,.01,.003,1),C("#E0C9B0"),-.08,.13+lt*.022,.102,Lt);T(at(.12,.05,.02,.01),C("#FFF6D6",{emissive:"#FFB347",emissiveIntensity:0}),.1,.17,.09,Lt),t.radioDial=Lt.children[Lt.children.length-1],[.07,.13].forEach(lt=>T(wt(.022,.022,.03,16),C("#3A2A20"),lt,.08,.095,Lt).rotation.x=Math.PI/2);let zt=ke(.14,.26,-.04,Lt);t.antenna=zt,T(wt(.006,.006,.36,8),C("#C0C4CC",{metalness:.6,roughness:.3}),0,.18,0,zt),T(qt(.015),C("#F2545B"),0,.36,0,zt),zt.rotation.z=-.35,T(at(.3,.03,.04,.012),C("#3A2A20"),0,.29,0,Lt),pn(Mt,"radio"),t.pick.push(Mt),t.radioTop=new k(-1.7,.85,-1.66);let rt=ke(-1.58,0,-.42,e);t.bucket=rt;let Yt=ta();T(wt(.27,.22,.34,32,!0),C("#fff",{map:Yt,side:Fe,roughness:.9}),0,.17,0,rt),T(wt(.22,.22,.02,32),C("#C48A50"),0,.01,0,rt),T(new We(.27,.025,10,40),C("#B9783F",{roughness:.8}),0,.34,0,rt).rotation.x=Math.PI/2,t.yarnCols=["#FF6FA8","#3BA8F5","#FFC93C","#9B7BF7","#34C77B"],[[-.08,.36,.06,0],[.09,.37,-.05,1],[.02,.4,.1,2],[-.05,.33,-.12,3]].forEach(([lt,_t,w,M])=>{T(qt(.105),C("#fff",{map:Zs(t.yarnCols[M]),roughness:1}),lt,_t,w,rt).rotation.set(M,M*2,0)}),[.4,-.5].forEach(lt=>{let _t=T(wt(.007,.007,.5,8),C("#E7D3BA",{roughness:.4}),.02,.48,0,rt);_t.rotation.set(.3,0,lt),T(qt(.017),C("#F07A1F"),0,.25,0,_t)}),pn(rt,"wool"),t.pick.push(rt);let ne=ke(-1.12,0,.98,e);ne.rotation.y=.18,t.box=ne;let Jt=Ef(),oe=C("#fff",{map:Jt,roughness:.95}),Qt=C("#C38E55",{roughness:1}),ut=.74,dt=.6,gt=.3,Rt=.025;T(at(ut,Rt,dt,.008),Qt,0,Rt/2,0,ne),T(at(ut,gt,Rt,.008),[Qt,Qt,Qt,Qt,oe,Qt],0,gt/2,dt/2,ne),T(at(ut,gt,Rt,.008),Qt,0,gt/2,-dt/2,ne),T(at(Rt,gt,dt,.008),Qt,ut/2,gt/2,0,ne),T(at(Rt,gt,dt,.008),Qt,-ut/2,gt/2,0,ne);let Ct=C("#D39B5E",{roughness:.95}),te=(lt,_t,w,M,q,ht)=>{let ct=ke(lt,gt,_t,ne);return q==="x"?(T(at(w,Rt*.8,M,.006),Ct,0,0,Math.sign(_t)*M/2,ct),ct.rotation.x=ht*Math.sign(_t)):(T(at(M,Rt*.8,w,.006),Ct,Math.sign(lt)*M/2,0,0,ct),ct.rotation.z=-ht*Math.sign(lt)),ct};te(0,dt/2,ut,.22,"x",.5),te(0,-dt/2,ut,.22,"x",-.35),te(ut/2,0,dt,.2,"z",.25),te(-ut/2,0,dt,.2,"z",.6),T(at(.6,.04,.46,.02),C("#FFD6E5",{roughness:1}),0,.04,0,ne),pn(ne,"box"),t.pick.push(ne),t.spots.box={p:new k(-1.12,.06,.98),floor:new k(-.42,0,.92)};let kt=T(new Wn(1.05,64),C("#fff",{map:bf(),roughness:1}),.12,.006,.3,e);kt.rotation.x=-Math.PI/2,kt.scale.set(1.1,.85,1),kt.castShadow=!1,pn(kt,"floor"),t.pick.push(kt);let jt=ke(-1.96,2.3,-.75,e);jt.rotation.y=Math.PI/2,t.clock=jt,T(wt(.27,.27,.06,48),C("#F07A1F",{roughness:.4}),0,0,.03,jt).rotation.x=Math.PI/2;let Zt=T(new Wn(.23,48),C("#fff",{map:Af(),roughness:.5}),0,0,.062,jt);Zt.castShadow=!1;let fe=(lt,_t,w,M)=>{let q=ke(0,0,M,jt);return T(at(_t,lt,.006,.003,1),C(w),0,lt/2-.02,0,q),q};t.hands={h:fe(.12,.022,"#3A2A20",.07),m:fe(.18,.016,"#3A2A20",.076),s:fe(.2,.006,"#F2545B",.082)},T(qt(.018),C("#F2545B"),0,0,.085,jt),[-1,1].forEach(lt=>{let _t=T(qt(.07,16,10),C("#F07A1F",{roughness:.4}),lt*.17,.2,.03,jt);_t.scale.set(1,1.3,.5),_t.rotation.z=-lt*.5}),pn(jt,"clock"),t.pick.push(jt);let H=(lt,_t,w,M,q,ht,ct,Et,B)=>{let z=ke(_t,w,M,lt);z.rotation.y=q,T(at(ht,ct,.04,.015),C(B,{roughness:.5}),0,0,.02,z);let V=T(new Ae(ht-.08,ct-.08),C("#fff",{map:ml(Et),roughness:.6}),0,0,.042,z);return V.castShadow=!1,pn(z,"frame"),t.pick.push(z),z};t.frames=[H(e,-1.97,1.72,.45,Math.PI/2,.5,.62,0,"#FFFFFF"),H(e,-1.97,2.32,.98,Math.PI/2,.36,.44,2,"#FFC93C"),H(e,-1.97,1.62,1.28,Math.PI/2,.3,.36,1,"#9B7BF7"),H(e,1.46,1.95,-1.98,0,.44,.54,3,"#FF6FA8")];let Me=["#FF6FA8","#FFC93C","#3BA8F5","#34C77B","#9B7BF7"];for(let lt=0;lt<11;lt++){let _t=-1.8+lt*.36,w=2.82-Math.sin(lt/10*Math.PI)*.18,M=T(new on(.07,.16,3),C(Me[lt%5],{roughness:.8}),-1.97,w-.08,_t,e);M.rotation.set(Math.PI,0,0),M.scale.z=.25,M.rotation.y=Math.PI/2,M.castShadow=!1}let ee=ke(1.68,0,1.62,e);ee.scale.setScalar(.85),t.plant=ee;let Se=[[0,0],[.16,0],[.2,.3],[.22,.32],[.22,.35],[.19,.35]].map(([lt,_t])=>new vt(lt,_t));T(new xn(Se,32),C("#FFFFFF",{roughness:.5,side:Fe}),0,0,0,ee),T(wt(.19,.19,.02,24),C("#6B4430"),0,.33,0,ee),t.leaves=[];for(let lt=0;lt<7;lt++){let _t=lt/7*Math.PI*2+.3,w=ke(0,.34,0,ee);w.rotation.y=_t,t.leaves.push(w);let M=.5+lt%3*.22,q=.42+lt%2*.12,ht=T(wt(.008,.01,q,6),C("#3E9A5B"),0,q/2*Math.cos(M),q/2*Math.sin(M),w);ht.rotation.x=M;let ct=T(qt(.13,16,10),C(lt%2?"#4CBF7A":"#3EAA6A",{roughness:.6}),0,q*Math.cos(M)+.02,q*Math.sin(M)+.05,w);ct.scale.set(.75,.16,1.15),ct.rotation.x=M-.4}pn(ee,"plant"),t.pick.push(ee);let St=ke(-1.72,0,1.72,e);t.lamp=St,T(wt(.16,.18,.04,24),C("#3A2A20",{roughness:.4}),0,.02,0,St),T(wt(.015,.015,1.5,10),C("#3A2A20",{roughness:.4}),0,.77,0,St);let ve=C("#FFE9B8",{side:Fe,roughness:.8,emissive:"#FFC56B",emissiveIntensity:0});return t.shadeM=ve,T(wt(.13,.25,.3,32,!0),ve,0,1.55,0,St),pn(St,"lamp"),t.pick.push(St),t}var k_=i=>{let t=new ue(i);return .2126*t.r+.7152*t.g+.0722*t.b},Ui=(i=0,t=0,e=0,n)=>{let s=new Ke;return s.position.set(i,t,e),n&&n.add(s),s},Cf=(i,t,e)=>Math.max(t,Math.min(e,i)),th=.46;function Rf(i){let t=i/th;if(t<.06)return .2*Math.sqrt(t/.06);let e=.235-.05*t,n=t>.72?Math.sqrt(Math.max(0,1-Math.pow((t-.72)/.28,2))):1;return e*n+(t<.25?.012*Math.sin(t/.25*Math.PI):0)}function G_(){let i=[];for(let e=0;e<=40;e++){let n=e/40*th;i.push(new vt(Math.max(1e-4,Rf(n)),n))}let t=new xn(i,48);return t.computeVertexNormals(),t}var gl=(i,t,e=0)=>{let n=Rf(i)+e;return new k(Math.sin(t)*n,i,Math.cos(t)*n)};function _l(i){let t=Object.assign({c:"#F19854",t:"#E07A3B",k:"#4A2A20",b:"#F8A39D"},i||{}),e=k_(t.c)<.3,n=C(t.c,{roughness:.62}),s=C(t.t,{roughness:.62}),r=C(t.k,{roughness:.4,emissive:e?t.k:"#000000",emissiveIntensity:e?.35:0}),a=Array.isArray(t.p)?t.p:[],o=new Ke;o.userData.pick="cat";let l=Ui(0,0,0,o),c=Ui(0,0,0,l);T(G_(),n,0,0,0,c);let h=new on(.075,.13,24,1);h.translate(0,.065,0);let f=[-1,1].map((F,$)=>{let D=Ui(F*.105,th-.075,-.005,c),Y=a.length?C($===0?a[a.length>1?1:0]:a[0],{roughness:.62}):n;return T(h,$===1&&a.length<2?n:Y,0,0,0,D).scale.set(1,1,.72),D.rotation.z=-F*.42,D.userData.s=F,D});a.length&&[[.1,1.35,.11,a[a.length>1?1:0]],[.04,-1.1,.12,a[0]],[.02,.5,.08,a[0]]].forEach(([F,$,D,Y])=>{let J=T(qt(D,20,14),C(Y,{roughness:.62}),0,0,0,c);J.position.copy(gl(F+D,$,-D*.7)),J.scale.set(1,.85,1),J.castShadow=!1});let d=Ui(0,.27,0,c),u=Ui(0,-.27,0,d),_=.29,y=.36,m=[-1,1].map(F=>{let $=Ui(0,0,0,u);$.position.copy(gl(_,F*y,-.002)),$.lookAt($.position.clone().multiplyScalar(2).setY(_));let D=T(qt(.024,16,12),r,0,0,0,$);D.scale.set(.82,1.05,.45),D.castShadow=!1;let Y=T(qt(.0055,8,6),new tn({color:"#ffffff"}),.006,.008,.008,$);Y.castShadow=!1;let J=T(new We(.017,.0045,6,16,Math.PI),r,0,-.004,.004,$);J.visible=!1,J.castShadow=!1;let Z=T(new We(.02,.0035,6,16,Math.PI*.8),r,0,.032,.002,$);return Z.rotation.z=Math.PI*.1,Z.castShadow=!1,$.userData={e:D,hl:Y,arc:J,brow:Z,s:F},$}),p=Ui(0,0,0,u);p.position.copy(gl(.235,0,-.006)),p.lookAt(0,.235,1);let v=T(qt(.026,16,12),C("#5A2230",{roughness:.6}),0,0,0,p);v.scale.set(1,.1,.35),v.castShadow=!1;let b=T(qt(.015,12,10),C("#FF7F9F",{roughness:.5}),0,-.006,.004,p);b.scale.set(1,.4,.5),b.castShadow=!1,p.visible=!1;let x=new wi({color:e?"#8C8794":t.k,transparent:!0,opacity:e?.75:.45});[-1,1].forEach(F=>[.012,-.004,-.02].forEach(($,D)=>{let Y=gl(.255+$*.5,F*.62,.002),J=Y.clone().add(new k(F*.13,$*1.6-.004+(D-1)*.008,.02));u.add(new Ji(new Ge().setFromPoints([Y,J]),x))}));let R=[-1,1].map(F=>{let $=T(qt(.05,16,10),n,F*.085,.02,.16,l);return $.scale.set(1,.55,1.2),$}),A=Ui(-.13,.06,-.16,l),g=T(qt(.065,20,14),s,0,0,0,A);o.traverse(F=>{F.isMesh&&(F.userData.cat=!0)});let S={sit:1,walk:0,walkPh:0,crouch:0,stretch:0,air:0,yaw:0,pitch:0,roll:0,tYaw:0,tPitch:0,tRoll:0,blink:0,nextBlink:2,happy:0,mouth:0,talk:!1,listen:0,eat:0,earFlick:0,tailAmp:.4,tailSpeed:1.6,musicBob:0,sleep:0,t:0},U=new k,L=new k(0,.27,0);function G(F,$){S.t+=F;let D=S.t,Y=S.walk,J=Math.sin(D*2.2)*.012,Z=Math.sin(S.walkPh)*Y;c.rotation.x=S.eat*.42+Y*.06,c.position.y=Math.abs(Math.sin(S.walkPh))*.03*Y,R.forEach((Nt,tt)=>{let Mt=S.walkPh+tt*Math.PI;Nt.position.z=.16+Math.sin(Mt)*.05*Y,Nt.position.y=.02+Math.max(0,Math.cos(Mt))*.03*Y}),A.position.set(-.13+Math.sin(D*S.tailSpeed*Math.PI)*.025*S.tailAmp,.06+Y*.05+S.tailAmp*.02,-.16-Y*.03),g.scale.setScalar(1+S.tailAmp*.06),$&&(U.copy($),l.worldToLocal(U),U.sub(L),S.tYaw=Cf(Math.atan2(U.x,Math.max(.05,U.z))*(U.z<0?.5:1),-1,1),S.tPitch=Cf(-Math.atan2(U.y,Math.hypot(U.x,U.z)),-.5,.5));let pt=1-Math.exp(-F*7);S.yaw+=(S.tYaw-S.yaw)*pt,S.pitch+=(S.tPitch-S.pitch)*pt,S.roll+=(S.tRoll-S.roll)*pt,d.rotation.set(S.pitch*.3,S.yaw*.42,0,"YXZ"),l.rotation.y=S.yaw*.25,c.rotation.z=Z*.12+S.musicBob*.06+S.roll*.6+S.listen*.12,S.nextBlink-=F,S.nextBlink<0&&(S.blink=1,S.nextBlink=1.8+Math.random()*3.5),S.blink=Math.max(0,S.blink-F*7);let nt=Math.sin(S.blink*Math.PI),Q=Math.max(S.happy,S.sleep);m.forEach(Nt=>{let tt=Nt.userData,Mt=1-Math.max(nt,Q);tt.e.visible=tt.hl.visible=Q<.6,tt.e.scale.y=Math.max(.08,Mt)*1.05*(1+S.listen*.25),tt.e.scale.x=.82*(1+S.listen*.15),tt.arc.visible=Q>=.6,tt.arc.rotation.z=S.sleep>S.happy?Math.PI:0,tt.brow.position.y=.032+S.listen*.008,tt.brow.rotation.z=Math.PI*.1-tt.s*S.listen*.15}),S.earFlick=Math.max(0,S.earFlick-F*5),f.forEach(Nt=>{Nt.rotation.z=-Nt.userData.s*(.42-S.listen*.15)+Math.sin(S.earFlick*9)*.25*S.earFlick*Nt.userData.s,Nt.scale.y=1+S.listen*.12-S.sleep*.15});let it=S.mouth;S.talk&&(it=Math.max(it,.25+.6*Math.abs(Math.sin(D*13)*Math.sin(D*5.3+1)))),p.visible=it>.08,v.scale.y=.1+it*.8,b.position.y=-.006-it*.008;let Dt=S.crouch*.24-S.stretch*.2+J;l.scale.set(1+Dt*.55,1-Dt,1+Dt*.55)}return{group:o,rig:l,head:u,neck:u,P:S,update:G,ears:f,eyes:m,coat:t}}function Ff(i,t,e="normal",n=1){let r={normal:{f:[560,830,520],d:.62,v:"iau",g:1},short:{f:[700,900,700],d:.3,v:"ia",g:.85},long:{f:[520,780,430],d:.98,v:"iau",g:1},happy:{f:[640,980,760],d:.42,v:"ia",g:.95,trill:!0},sad:{f:[600,650,380],d:.95,v:"iu",g:.85},ask:{f:[520,600,860],d:.5,v:"ai",g:.9}}[e]||null||{f:[560,830,520],d:.62,v:"iau",g:1},a=.94+Math.random()*.12,o=r.d*(.9+Math.random()*.2),l=i.currentTime+.012,c=l+o;if(!i.__nekoWave){let Z=new Float32Array(40),pt=new Float32Array(40);for(let nt=1;nt<40;nt++)pt[nt]=Math.pow(nt,-1.25)*(nt%2?1:.8);i.__nekoWave=i.createPeriodicWave(Z,pt)}let h=i.createOscillator();h.setPeriodicWave(i.__nekoWave);let f=h.frequency,[d,u,_]=r.f.map(J=>J*a);if(f.setValueAtTime(d*.92,l),r.trill)for(let J=0;J<4;J++)f.linearRampToValueAtTime(d*(J%2?.9:1.08),l+.025*(J+1));f.linearRampToValueAtTime(u,l+o*.32),f.linearRampToValueAtTime(u*.96,l+o*.55),f.exponentialRampToValueAtTime(_,c);let y=i.createOscillator(),m=i.createGain();y.frequency.value=5.2+Math.random(),m.gain.value=u*.012,y.connect(m).connect(f);let p=i.__nekoNoise;if(!p){p=i.createBuffer(1,i.sampleRate,i.sampleRate);let J=p.getChannelData(0);for(let Z=0;Z<J.length;Z++)J[Z]=Math.random()*2-1;i.__nekoNoise=p}let v=i.createBufferSource();v.buffer=p,v.loop=!0;let b=i.createBiquadFilter();b.type="bandpass",b.frequency.value=3800,b.Q.value=.8;let x=i.createGain();x.gain.value=.05,v.connect(b).connect(x);let R={i:[520,2700,3700],a:[1050,1750,3300],u:[620,1150,3e3]},A=r.v.split("").map(J=>R[J]),g=i.createGain();g.gain.value=1,[[0,1,7],[1,.62,10],[2,.22,12]].forEach(([J,Z,pt])=>{let nt=i.createBiquadFilter();nt.type="bandpass",nt.Q.value=pt,nt.frequency.setValueAtTime(A[0][J],l),A.forEach((it,Dt)=>{Dt&&nt.frequency.linearRampToValueAtTime(it[J],l+o*(Dt===A.length-1?.92:.38))});let Q=i.createGain();Q.gain.value=Z*2.4,h.connect(nt).connect(Q).connect(g),J===2&&x.connect(nt)});let S=i.createGain();S.gain.value=.06,h.connect(S).connect(g);let U=i.createBiquadFilter();U.type="lowpass",U.Q.value=.7,U.frequency.setValueAtTime(700,l),U.frequency.exponentialRampToValueAtTime(7e3,l+Math.min(.09,o*.2)),U.frequency.setValueAtTime(7e3,l+o*.7),U.frequency.exponentialRampToValueAtTime(r.v.endsWith("u")?1100:2600,c);let L=i.createGain(),G=.32*r.g*n;L.gain.setValueAtTime(1e-4,l),L.gain.exponentialRampToValueAtTime(G*.55,l+.04),L.gain.linearRampToValueAtTime(G,l+o*.3),L.gain.linearRampToValueAtTime(G*.8,l+o*.7),L.gain.exponentialRampToValueAtTime(1e-4,c);let F=i.createDelay(.2);F.delayTime.value=.045;let $=i.createGain();$.gain.value=.18;let D=i.createGain();D.gain.value=.16,g.connect(U).connect(L),L.connect(t),L.connect(F),F.connect($).connect(F),F.connect(D).connect(t),h.start(l),y.start(l),v.start(l);let Y=c+.05;return h.stop(Y),y.stop(Y),v.stop(Y),setTimeout(()=>{try{D.disconnect(),F.disconnect(),$.disconnect()}catch{}},(o+.8)*1e3),o}var Js=class{constructor(){this.ctx=null,this.on=!0,this.music=null}get c(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.9,this.master.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}noiseBuf(){let t=this.c;if(this._nb)return this._nb;let e=t.createBuffer(1,t.sampleRate*2,t.sampleRate),n=e.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;return this._nb=e}meow(t="normal"){let e=this.c;return!e||!this.on?.6:Ff(e,this.master,t)}purr(t=1.6){let e=this.c;if(!e||!this.on)return;let n=e.currentTime+.01,s=e.createBufferSource();s.buffer=this.noiseBuf(),s.loop=!0;let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=260;let a=e.createGain();a.gain.value=0;let o=e.createOscillator();o.frequency.value=26;let l=e.createGain();l.gain.value=.5,o.connect(l).connect(a.gain);let c=e.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.exponentialRampToValueAtTime(.9,n+.25),c.gain.setValueAtTime(.9,n+t-.35),c.gain.exponentialRampToValueAtTime(1e-4,n+t),s.connect(r).connect(a).connect(c).connect(this.master),s.start(n),o.start(n),s.stop(n+t),o.stop(n+t)}crunch(){let t=this.c;if(!t||!this.on)return;let e=t.currentTime;for(let n=0;n<3;n++){let s=t.createBufferSource();s.buffer=this.noiseBuf();let r=t.createBiquadFilter();r.type="bandpass",r.frequency.value=1500+Math.random()*1800,r.Q.value=1.2;let a=t.createGain(),o=e+n*.055+Math.random()*.02;a.gain.setValueAtTime(.35,o),a.gain.exponentialRampToValueAtTime(.001,o+.05),s.connect(r).connect(a).connect(this.master),s.start(o,Math.random()),s.stop(o+.06)}}tone(t,e=.12,n="sine",s=.15,r=0,a=0){let o=this.c;if(!o||!this.on)return;let l=o.currentTime+r,c=o.createOscillator(),h=o.createGain();c.type=n,c.frequency.setValueAtTime(t,l),a&&c.frequency.exponentialRampToValueAtTime(a,l+e),h.gain.setValueAtTime(s,l),h.gain.exponentialRampToValueAtTime(8e-4,l+e),c.connect(h).connect(this.master),c.start(l),c.stop(l+e+.02)}thud(){this.tone(160,.14,"sine",.22,0,55)}pop(){this.tone(420,.09,"sine",.16,0,900),this.tone(900,.08,"triangle",.06,.05)}boing(){this.tone(220,.25,"triangle",.12,0,520)}click(){this.tone(1400,.03,"square",.05)}chime(){[880,1320,1760].forEach((t,e)=>this.tone(t,.5,"sine",.08,e*.09))}sparkle(){[1320,1760,2093,2637].forEach((t,e)=>this.tone(t,.16,"sine",.05,e*.05))}get musicOn(){return!!this.music}startMusic(){let t=this.c;if(!t||this.music)return;let e=t.createGain();e.gain.value=1e-4,e.gain.exponentialRampToValueAtTime(.42,t.currentTime+.6);let n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=3200,e.connect(n).connect(this.master);let s=t.createDelay(1);s.delayTime.value=60/88*.75;let r=t.createGain();r.gain.value=.28;let a=t.createGain();a.gain.value=.3,s.connect(r).connect(s),s.connect(a).connect(e);let o=t.createBufferSource();o.buffer=this.noiseBuf(),o.loop=!0;let l=t.createBiquadFilter();l.type="highpass",l.frequency.value=4e3;let c=t.createGain();c.gain.value=.012,o.connect(l).connect(c).connect(e),o.start();let h=88,f=60/h/2,d=x=>440*Math.pow(2,(x-69)/12),u=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],_=[41,40,38,36],y=[72,74,76,79,81,84,86],m={bus:e,dl:s,cr:o,step:0,next:t.currentTime+.12,t0:t.currentTime+.12,bpm:h,sp:f,timer:0,mel:3},p=(x,R,A,g,S,U=e)=>{let L=t.createOscillator(),G=t.createGain();L.type=g,L.frequency.value=R,G.gain.setValueAtTime(1e-4,x),G.gain.exponentialRampToValueAtTime(S,x+.012),G.gain.exponentialRampToValueAtTime(1e-4,x+A),L.connect(G).connect(U),L.start(x),L.stop(x+A+.05)},v=(x,R)=>{if(R==="k"){let U=t.createOscillator(),L=t.createGain();U.frequency.setValueAtTime(140,x),U.frequency.exponentialRampToValueAtTime(42,x+.18),L.gain.setValueAtTime(.9,x),L.gain.exponentialRampToValueAtTime(.001,x+.3),U.connect(L).connect(e),U.start(x),U.stop(x+.32);return}let A=t.createBufferSource();A.buffer=this.noiseBuf();let g=t.createBiquadFilter(),S=t.createGain();R==="s"?(g.type="bandpass",g.frequency.value=1900,g.Q.value=.8,S.gain.setValueAtTime(.35,x),S.gain.exponentialRampToValueAtTime(.001,x+.16)):(g.type="highpass",g.frequency.value=7500,S.gain.setValueAtTime(.07,x),S.gain.exponentialRampToValueAtTime(.001,x+.04)),A.connect(g).connect(S).connect(e),A.start(x,Math.random()),A.stop(x+.2)},b=()=>{for(;m.next<t.currentTime+.15;){let x=m.step,R=m.next,A=Math.floor(x/8)%4,g=x%8;if(g===0&&u[A].forEach((S,U)=>{p(R+U*.018,d(S),2.6,"triangle",.05),p(R+U*.018,d(S)*1.003,2.2,"sine",.05)}),(g===0||g===5)&&p(R,d(_[A]),.6,"sine",.32),(g===0||g===3&&Math.random()<.4||g===4&&A%2)&&v(R,"k"),(g===2||g===6)&&v(R,"s"),v(R+(g%2?f*.12:0),"h"),Math.random()<(g%2?.25:.5)){m.mel=Math.max(0,Math.min(y.length-1,m.mel+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)]));let S=d(y[m.mel]);p(R,S,.5,"sine",.09),p(R,S*2,.25,"triangle",.015);let U=t.createGain();U.gain.value=.5;let L=t.createOscillator();L.type="sine",L.frequency.value=S;let G=t.createGain();G.gain.setValueAtTime(.04,R),G.gain.exponentialRampToValueAtTime(1e-4,R+.35),L.connect(G).connect(m.dl),L.start(R),L.stop(R+.4)}m.step++,m.next+=f}};b(),m.timer=setInterval(b,30),this.music=m}stopMusic(){let t=this.music;if(!t)return;this.music=null,clearInterval(t.timer);let e=this.ctx,n=e.currentTime;t.bus.gain.cancelScheduledValues(n),t.bus.gain.setValueAtTime(t.bus.gain.value,n),t.bus.gain.exponentialRampToValueAtTime(1e-4,n+.4),setTimeout(()=>{try{t.cr.stop(),t.bus.disconnect()}catch{}},600)}beat(){let t=this.music;if(!t||!this.ctx)return null;let e=60/t.bpm,n=(this.ctx.currentTime-t.t0)/e;return n<0?null:{i:Math.floor(n),p:n-Math.floor(n)}}dispose(){this.stopMusic()}};var Bi=(i=0,t=0,e=0)=>new k(i,t,e),Of=(i,t)=>new vt(i,t),mn=(i,t,e)=>Math.max(t,Math.min(e,i)),Ht=(i=0,t=0,e=0,n)=>{let s=new Ke;return s.position.set(i,t,e),n&&n.add(s),s},na=(i,t,e)=>(i.userData.pick=t,e&&(i.userData.data=e),i),xl={out:i=>1-Math.pow(1-i,3),back:i=>1+(1.70158+1)*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2)},ge=5.2,Kt=-2.2,$n=1.7,cs=2.6,Kn=$n+8.5,Qn=4.6,eh=1.4,yl=2.1,H_=(i,t)=>t>=0&&t<i.length?Ks[(i[t].room??t)%Ks.length].id:"",Ks=[{id:"kitchen",name:"Kitchen"},{id:"bedroom",name:"Bedroom"},{id:"garden",name:"Garden"},{id:"lobby",name:"Lobby"},{id:"kitchen2",name:"Kitchen"},{id:"laundry",name:"Laundry room"},{id:"common",name:"Common room"}],Pf=[[.75,.5],[1.6,-.3],[2.45,.55],[3.35,-.25],[4.25,.45]],If=[2.95,1.05],Lf=[4.55,-.75],Df=[4.98,-.78],ls=.15,vl=(i,t,e=8)=>Ne(512,512,(n,s,r)=>{let a=s/e;for(let o=0;o<e;o++)for(let l=0;l<e;l++)n.fillStyle=(l+o)%2?i:t,n.fillRect(l*a,o*a,a,a);n.strokeStyle="rgba(120,80,50,.10)",n.lineWidth=3;for(let o=0;o<=e;o++)n.beginPath(),n.moveTo(o*a,0),n.lineTo(o*a,r),n.stroke(),n.beginPath(),n.moveTo(0,o*a),n.lineTo(s,o*a),n.stroke()}),sh=(i,t)=>Ne(512,512,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s);let r=6,a=s/r;for(let o=0;o<r;o++){e.fillStyle=o%2?t:i,e.fillRect(0,o*a,n,a-4),e.fillStyle="rgba(110,60,30,.18)",e.fillRect(0,o*a+a-4,n,4);let l=o*173%n;e.fillRect(l,o*a,4,a)}e.strokeStyle="rgba(110,60,30,.07)",e.lineWidth=2;for(let o=0;o<40;o++){let l=o*37%s;e.beginPath(),e.moveTo(o*91%n,l+8),e.quadraticCurveTo(n/2,l+2,o*91%n+140,l+10),e.stroke()}}),V_=()=>Ne(512,512,(i,t,e)=>{i.fillStyle="#8ED67F",i.fillRect(0,0,t,e);for(let n=0;n<1400;n++){let s=n*97%t,r=(n*61+n*n%37)%e;i.strokeStyle=n%3?"rgba(70,160,80,.35)":"rgba(200,240,170,.45)",i.lineWidth=2,i.beginPath(),i.moveTo(s,r),i.lineTo(s+n%5-2,r-8),i.stroke()}for(let n=0;n<26;n++)i.fillStyle=["#FFF","#FFE27A","#FFB3CC"][n%3],i.beginPath(),i.arc(n*151%t,n*233%e,3,0,7),i.fill()}),Qs=(i,t,e)=>Ne(512,512,(n,s,r)=>{if(n.fillStyle=i,n.fillRect(0,0,s,r),e){n.fillStyle=t;for(let a=0;a<s;a+=64)n.fillRect(a,0,26,r*.62)}else{n.fillStyle=t;for(let a=24;a<r*.62;a+=64)for(let o=a/64%2*32+16;o<s;o+=64)n.beginPath(),n.arc(o,a,5,0,7),n.fill()}n.fillStyle="rgba(255,255,255,.55)",n.fillRect(0,r*.62,s,r*.38),n.fillStyle="rgba(120,70,40,.10)";for(let a=0;a<s;a+=56)n.fillRect(a,r*.62,3,r*.38);n.fillStyle="#FFF6EC",n.fillRect(0,r*.62-8,s,10)}),W_=()=>Ne(512,256,(i,t,e)=>{i.fillStyle="#FFFFFF",i.fillRect(0,0,t,e),i.strokeStyle="#D7ECF2",i.lineWidth=4;for(let n=0;n<=e;n+=32){i.beginPath(),i.moveTo(0,n),i.lineTo(t,n),i.stroke();for(let s=n/32%2*32;s<=t;s+=64)i.beginPath(),i.moveTo(s,n),i.lineTo(s,n+32),i.stroke()}});function X_(i,{w:t=512,h:e=256,bg:n=null,fg:s="#5A3418",sub:r="#8A5634"}={}){return Ne(t,e,a=>{a.clearRect(0,0,t,e),n&&(a.fillStyle=n,a.fillRect(0,0,t,e)),a.textAlign="center",a.textBaseline="middle";let[o,l]=i;a.fillStyle=s,a.font=`900 ${l?84:96}px Nunito, "M PLUS Rounded 1c", sans-serif`,Nf(a,o,t*.9,l?84:96,900),a.fillText(o,t/2,l?e*.38:e/2),l&&(a.fillStyle=r,Nf(a,l,t*.88,44,800),a.fillText(l,t/2,e*.74))})}function Nf(i,t,e,n,s){let r=n;for(i.font=`${s} ${r}px Nunito, "M PLUS Rounded 1c", sans-serif`;i.measureText(t).width>e&&r>18;)r-=4,i.font=`${s} ${r}px Nunito, "M PLUS Rounded 1c", sans-serif`}function q_(i,t,e){return Ne(256,256,(n,s,r)=>{n.clearRect(0,0,s,r);let a=i==="done"?"#34C77B":i==="locked"?"#CDBFB2":e;n.fillStyle=a,n.beginPath(),n.arc(128,128,124,0,7),n.fill(),n.fillStyle="#FFFFFF",n.beginPath(),n.arc(128,128,98,0,7),n.fill(),n.strokeStyle=a,n.fillStyle=a,n.lineCap="round",n.lineJoin="round",i==="done"?(n.lineWidth=26,n.beginPath(),n.moveTo(78,132),n.lineTo(114,168),n.lineTo(180,94),n.stroke()):i==="locked"?(n.lineWidth=16,n.beginPath(),n.arc(128,112,30,Math.PI,0),n.stroke(),n.fillRect(86,112,84,64)):([[84,92,18],[114,74,18],[144,74,18],[174,92,18]].forEach(([o,l,c])=>{n.beginPath(),n.ellipse(o,l,c*.8,c,0,0,7),n.fill()}),n.beginPath(),n.ellipse(128,150,50,42,0,0,7),n.fill(),n.fillStyle="#FFFFFF",n.font="900 64px Nunito, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(t),128,154))})}function Y_(i,t,e,n,s="#3BA8F5"){let r=Ht(t,e,n,i);T(new xn([[0,0],[.06,0],[.09,.08],[.08,.16],[.04,.24],[.05,.27]].map(([o,l])=>Of(o,l)),24),C(s,{roughness:.3,side:Fe}),0,0,0,r);let a=["#FF6FA8","#FFC93C","#FFFFFF","#FF8F5A","#9B7BF7"];for(let o=0;o<6;o++){let l=o/6*Math.PI*2,c=Math.cos(l)*.07,h=Math.sin(l)*.07,f=.34+o%3*.05,d=T(wt(.005,.005,f,5),C("#4FB55A"),c*.4,.1+f/2,h*.4,r);d.rotation.set(h*1.8,0,-c*1.8),d.castShadow=!1,T(qt(.04,10,8),C(a[o%5],{roughness:.7}),c*1.25,.1+f,h*1.25,r).scale.set(1,.7,1)}return r}function nh(i,t,e,n,s="#FF8F5A",r){let a=Ht(t,e,n,i);if(T(wt(.13,.1,.02,28),C("#FFFFFF",{roughness:.35}),0,.01,0,a),T(new We(.115,.008,6,28),C(s,{roughness:.4}),0,.022,0,a).rotation.x=Math.PI/2,r==="fish"&&(T(qt(.06,14,10),C("#7FC6F7",{roughness:.4}),0,.04,0,a).scale.set(1.3,.45,.6),T(new on(.035,.05,3),C("#7FC6F7"),.09,.04,0,a).rotation.z=Math.PI/2),r==="egg"){let o=T(wt(.07,.07,.01,20),C("#FFFFFF"),0,.03,0,a);T(qt(.03,12,8),C("#FFC93C"),0,.035,0,a).scale.y=.5,o.castShadow=!1}return a}function $s(i,t,e,n,s="#FF6FA8"){let r=Ht(t,e,n,i);return T(wt(.045,.035,.08,18,!0),C(s,{roughness:.4,side:Fe}),0,.04,0,r),T(wt(.035,.035,.005,14),C("#8A5634"),0,.07,0,r),T(new We(.022,.007,6,12),C(s),.05,.045,0,r),r}function Uf(i,t,e,n,s="#FFC93C"){let r=Ht(t,0,e,i);r.rotation.y=n;let a=C("#D08E5C",{roughness:.55});return T(at(.42,.05,.42,.02),C(s,{roughness:.7}),0,.46,0,r),[[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]].forEach(([o,l])=>T(wt(.022,.018,.46,8),a,o,.23,l,r)),T(at(.42,.42,.05,.03),a,0,.7,-.19,r),T(at(.3,.1,.055,.02),C(s),0,.82,-.19,r),r}function zf(i,t,e,n,s,r,a){let o=Ne(256,256,(c,h,f)=>{for(let d=0;d<6;d++)c.fillStyle=d%2?a:r,c.beginPath(),c.arc(128,128,128-d*20,0,7),c.fill()}),l=T(new Wn(1,48),C("#fff",{map:o,roughness:1}),t,.006,e,i);return l.rotation.x=-Math.PI/2,l.scale.set(n,s,1),l.castShadow=!1,l}function rh(i,t,e,n,s,r="#FF8FB1",a=1.1,o=.8){let l=Ht(t,e,Kt+.01,i);T(new Ae(a,o),new tn({map:n}),0,0,.005,l).castShadow=!1;let c=T(new Ae(a,o),new tn({map:s,transparent:!0,depthWrite:!1}),0,0,.008,l);c.castShadow=!1;let h=C("#FFFFFF",{roughness:.5});if([o/2,-o/2].forEach(f=>T(at(a+.12,.07,.08,.02),h,0,f,.04,l)),[-a/2,a/2].forEach(f=>T(at(.07,o+.05,.08,.02),h,f,0,.04,l)),T(at(.035,o,.05,.01),h,0,0,.03,l),T(at(a+.3,.05,.18,.02),h,0,-o/2-.05,.08,l),r){let f=new Ae(.34,o+.3,16,1),d=f.attributes.position;for(let u=0;u<d.count;u++)d.setZ(u,Math.sin(d.getX(u)*40)*.02);f.computeVertexNormals(),[-1,1].forEach(u=>T(f,C(r,{side:Fe,roughness:.9}),u*(a/2+.08),-.05,.12,l)),T(wt(.018,.018,a+.8,8),C("#C98A5A"),0,o/2+.12,.13,l).rotation.z=Math.PI/2}return{win:l,clouds:c}}function Ml(i,t,e,n,s,r=.4,a=.5){let o=Ht(t,e,Kt+.01,i);return T(at(r,a,.04,.015),C(s,{roughness:.5}),0,0,.02,o),T(new Ae(r-.08,a-.08),C("#fff",{map:ml(n),roughness:.6}),0,0,.042,o).castShadow=!1,o}function kf(i,t,e,n,s,r=0){let a=["#3BA8F5","#FF6FA8","#34C77B","#9B7BF7","#FFC93C","#F2545B","#19B5A5"],o=t;for(let l=0;l<s;l++){let c=.26+l*7%4*.025,h=.05+l*5%3*.012,f=T(at(h,c,.22,.008,2),C(a[l*3%7]),o+h/2,e+c/2,n,i);l===s-1&&r&&(f.rotation.z=-.3,f.position.x+=.05),o+=h+.006}}function Z_(i,t,e,n=1,s="#FFFFFF"){let r=Ht(t,0,e,i);r.scale.setScalar(n);let a=[];T(new xn([[0,0],[.16,0],[.2,.3],[.22,.32],[.22,.35],[.19,.35]].map(([o,l])=>Of(o,l)),24),C(s,{roughness:.5,side:Fe}),0,0,0,r),T(wt(.19,.19,.02,20),C("#6B4430"),0,.33,0,r);for(let o=0;o<7;o++){let l=o/7*Math.PI*2+.3,c=Ht(0,.34,0,r);c.rotation.y=l,a.push(c);let h=.5+o%3*.22,f=.42+o%2*.12;T(wt(.008,.01,f,5),C("#3E9A5B"),0,f/2*Math.cos(h),f/2*Math.sin(h),c).rotation.x=h;let d=T(qt(.13,12,8),C(o%2?"#4CBF7A":"#3EAA6A",{roughness:.6}),0,f*Math.cos(h)+.02,f*Math.sin(h)+.05,c);d.scale.set(.75,.16,1.15),d.rotation.x=h-.4}return{g:r,leaves:a}}function js(i,t,e,n,s={}){let r=Ht(t,0,0,i),a=s.h||cs;e.map&&(e.map.repeat.y*=(Kn-Kt)/($n-Kt));let o=T(new Ae(ge,Kn-Kt),e,ge/2,0,(Kn+Kt)/2,r);if(o.rotation.x=-Math.PI/2,o.castShadow=!1,na(o,"floor"),n){n.map&&a!==cs&&(n.map.repeat.y*=a/cs);let l=T(new Ae(ge,a),n,ge/2,a/2,Kt,r);l.castShadow=!1,T(at(ge,.1,.05,.02),C("#FFF6EC"),ge/2,.05,Kt+.025,r),T(at(ge,.08,.12,.03),C("#FFF6EC"),ge/2,a-.02,Kt+.04,r).castShadow=!1}if(s.ceil!==!1){let l=C(s.ceil||"#FFF7EE",{roughness:.95,side:Fe}),c=T(new Ae(ge,Kn-Kt),l,ge/2,a,(Kn+Kt)/2,r);c.rotation.x=Math.PI/2,c.castShadow=!1,c.receiveShadow=!1;for(let h=Kt+1.1;h<Kn;h+=1.6){let f=T(at(ge,.12,.16,.02),C(s.beam||"#F6E2CC",{roughness:.85}),ge/2,a-.06,h,r);f.castShadow=!1,f.receiveShadow=!1}if(s.lamp!==!1){let h=Ht(ge/2,a,-.2,r);T(wt(.006,.006,.35,4),C("#3A2A20"),0,-.18,0,h).castShadow=!1,T(qt(.22,20,12,0,Math.PI*2,0,Math.PI/2),C(s.lamp||"#FFFFFF",{side:Fe,roughness:.5}),0,-.4,0,h).castShadow=!1,T(qt(.08,12,8),C("#FFF3C4",{emissive:"#FFD27A",emissiveIntensity:1.4}),0,-.44,0,h).castShadow=!1}}return r.userData.h=a,r}function ih(i,t,e="#FFF1E2",n={}){let s=Ht(t,0,0,i),r=n.h||cs,a=C(e,{roughness:.85}),o=C("#FFF6EC",{roughness:.6}),l=.16,c=(d,u,_,y)=>{let m=T(new Dn(l,y-_,u-d),a,0,(_+y)/2,(d+u)/2,s);return m.castShadow=!1,m};if(n.solid)return c(Kt,Kn,0,r),s;let h=ls-eh/2,f=ls+eh/2;if(c(Kt,h,0,r),c(f,$n,0,r),c(h,f,yl,r),[h,f].forEach(d=>T(at(l+.06,yl,.08,.02),o,0,yl/2,d+(d===h?.04:-.04),s).castShadow=!1),T(at(l+.06,.1,eh,.03),o,0,yl+.05,ls,s).castShadow=!1,T(at(l+.06,r,.12,.05),o,0,r/2,$n,s).castShadow=!1,T(at(l+.04,.1,$n-Kt,.02),o,0,.05,($n+Kt)/2,s).castShadow=!1,n.soffit){let d=T(new Dn(l,Qn-cs,Kn-$n),a,0,(Qn+cs)/2,(Kn+$n)/2,s);d.castShadow=!1}return s}function Bf(i,t,e,n){let s=e?Qs("#FFF3C4","#FFE27A",!0):Qs("#D9F2EC","#BFE8DE",!1);s.wrapS=ze,s.repeat.set(2,1);let r=e?vl("#FFF6EC","#FFD6A8"):vl("#FFF6EC","#FFD9C7");r.wrapS=r.wrapT=ze,r.repeat.set(2.6,2);let a=js(i,t,C("#fff",{map:r,roughness:.55}),C("#fff",{map:s})),o=C("#FFFFFF",{roughness:.5}),l=C(e?"#FFB57A":"#7FD1C1",{roughness:.55}),c=C("#D08E5C",{roughness:.5}),h=Ht(1.15,0,Kt+.32,a);T(at(2,.84,.62,.03),o,0,.42,0,h);for(let A=0;A<4;A++)T(at(.44,.62,.03,.03),l,-.72+A*.48,.42,.315,h),T(at(.12,.025,.03,.01),C("#FFFFFF"),-.72+A*.48,.66,.335,h);T(at(2.08,.06,.68,.02),c,0,.87,.02,h);let f=W_();T(new Ae(2,.55),C("#fff",{map:f}),0,1.17,-.3,h).castShadow=!1,T(at(.6,.04,.38,.02),C("#C9D3DC",{roughness:.25,metalness:.4}),.3,.885,.02,h);let d=Ht(.3,.9,-.2,h);T(wt(.02,.02,.24,10),C("#C0C4CC",{metalness:.7,roughness:.25}),0,.12,0,d),T(new We(.08,.018,8,16,Math.PI),C("#C0C4CC",{metalness:.7,roughness:.25}),0,.24,.08,d).rotation.y=Math.PI/2,[0,1,2].forEach(A=>{let g=T(wt(.12,.12,.015,24),C("#FFFFFF",{roughness:.3}),-.55+A*.05,1.02,.02,h);g.rotation.z=Math.PI/2-.15}),T(at(.3,.03,.3,.01),C("#7FD1C1"),-.5,.9,.02,h),$s(h,-.85,.9,.05,"#FFC93C"),$s(h,.8,.9,.1,"#3BA8F5");for(let A=0;A<3;A++)T(at(.62,.55,.34,.03),o,-.66+A*.66,1.85,-.14,h),T(at(.54,.46,.03,.03),l,-.66+A*.66,1.85,.04,h);let u=Ht(2.62,0,Kt+.32,a);T(at(.7,.84,.62,.03),o,0,.42,0,u),T(at(.56,.36,.03,.04),C("#3A2A20",{roughness:.3}),0,.45,.315,u),T(at(.72,.05,.64,.02),C("#FFFFFF",{roughness:.3}),0,.87,0,u),[[-.16,-.12],[.16,-.12],[-.16,.14],[.16,.14]].forEach(([A,g])=>T(wt(.1,.1,.012,20),C("#3A2A20"),A,.9,g,u));let _=Ht(-.16,.9,.14,u);T(wt(.13,.12,.16,24),C(e?"#F2545B":"#F07A1F",{roughness:.35}),0,.08,0,_),T(wt(.135,.135,.02,24),C(e?"#F2545B":"#F07A1F",{roughness:.35}),0,.17,0,_),T(qt(.025),C("#3A2A20"),0,.19,0,_);let y=Ht(.17,.9,-.12,u);T(qt(.1,16,12),C("#3BA8F5",{roughness:.3}),0,.09,0,y).scale.y=.9,T(new We(.07,.012,6,14,Math.PI),C("#3A2A20"),0,.17,0,y),T(wt(.014,.02,.12,8),C("#3BA8F5"),.11,.1,0,y).rotation.z=-1;let m=Ht(3.55,0,Kt+.38,a);T(at(.78,1.9,.7,.08),C(e?"#FFE27A":"#BFE8F5",{roughness:.35}),0,.95,0,m),T(at(.74,.02,.02,.01),C("#9FC8D8"),0,1.2,.355,m),[1.5,.75].forEach(A=>T(at(.04,.32,.05,.02),C("#FFFFFF"),-.3,A,.37,m)),[["#FF6FA8",.12,1.55],["#FFC93C",-.08,1.45],["#34C77B",.15,.95]].forEach(([A,g,S])=>T(qt(.04,10,8),C(A),g,S,.36,m).scale.z=.4);let p=Ht(2.05,0,-1.08,a);if(T(wt(.5,.5,.05,40),c,0,.72,0,p),T(wt(.47,.47,.012,40),C(e?"#FFF3C4":"#FFFFFF",{roughness:.8}),0,.75,0,p).castShadow=!1,T(wt(.05,.07,.7,12),c,0,.36,0,p),T(wt(.26,.28,.04,24),c,0,.02,0,p),nh(p,-.24,.755,.12,"#FF8F5A",e?"egg":"fish"),nh(p,.25,.755,.1,"#3BA8F5","egg"),nh(p,.02,.755,.3,"#34C77B"),$s(p,-.3,.755,-.18,"#FF6FA8"),$s(p,.32,.755,-.16,"#FFC93C"),e){let A=Ht(0,.755,-.06,p);T(wt(.13,.13,.1,24),C("#FFE6D1"),0,.05,0,A),T(wt(.135,.135,.03,24),C("#FF8FB1"),0,.11,0,A),[0,2.1,4.2].forEach(g=>{T(wt(.008,.008,.06,6),C("#3BA8F5"),Math.cos(g)*.06,.15,Math.sin(g)*.06,A),T(qt(.012,6,4),C("#FFC93C",{emissive:"#FFB347",emissiveIntensity:1}),Math.cos(g)*.06,.19,Math.sin(g)*.06,A)})}else Y_(p,0,.755,-.08,"#3BA8F5");Uf(a,1.4,-1.08,Math.PI/2,e?"#FF8FB1":"#FFC93C"),Uf(a,2.7,-1.08,-Math.PI/2,e?"#FF8FB1":"#FFC93C");let v=rh(a,1.45,1.75,_i(e?"evening":"day"),os(),e?"#FFC93C":"#FF8FB1",.9,.5),b=Ht(4.45,1.5,Kt+.05,a);T(wt(.012,.012,.8,8),C("#C0C4CC",{metalness:.6}),0,0,0,b).rotation.z=Math.PI/2,[-.3,-.1,.1,.3].forEach((A,g)=>{let S=Ht(A,0,.02,b);T(wt(.008,.008,.22,6),C("#C98A5A"),0,-.13,0,S);let U=T(g%2?qt(.04,10,8):at(.07,.09,.015,.01),C(g%2?"#F07A1F":"#C0C4CC",{metalness:g%2?0:.5}),0,-.27,0,S);U.scale.z=.4});let x=Ht(.35,0,1.25,a);T(wt(.16,.12,.08,24),C("#F07A1F",{roughness:.4}),0,.04,0,x),T(wt(.13,.13,.01,20),C("#B0703A"),0,.075,0,x);let R=T(at(.22,.3,.12,.04),C("#3BA8F5",{roughness:.6}),.68,.15,1.3,a);return R.rotation.y=-.4,n.clouds.push(v.clouds),a}function J_(i,t,e){let n=Qs("#EDE4FF","#D9CCFF",!1);n.wrapS=ze,n.repeat.set(2,1);let s=sh("#F1C59A","#EDBB8B");s.wrapS=s.wrapT=ze,s.repeat.set(2,2);let r=js(i,t,C("#fff",{map:s,roughness:.6}),C("#fff",{map:n})),a=C("#C98A5A",{roughness:.55}),o=Ht(2.1,0,Kt+.82,r);T(at(1.5,.3,1.6,.06),a,0,.2,0,o),T(at(1.42,.2,1.5,.08),C("#FFFFFF",{roughness:.9}),0,.44,0,o),T(at(1.46,.08,1,.05),C("#FF8FB1",{roughness:.95}),0,.56,.27,o),T(at(1.48,.06,.18,.04),C("#FFC1D3",{roughness:.95}),0,.59,-.2,o),[-.36,.36].forEach(y=>{let m=T(at(.56,.14,.32,.07),C("#FFF6EC",{roughness:1}),y,.62,-.56,o);m.rotation.x=-.25}),T(at(1.6,1,.1,.06),a,0,.55,-.8,o),T(at(1.3,.55,.04,.05),C("#9B7BF7",{roughness:.8}),0,.68,-.74,o);let l=Ht(.25,.64,.35,o);T(qt(.11,14,10),C("#3BA8F5",{roughness:1}),0,0,0,l).scale.set(1.4,.6,.7),T(new on(.07,.1,3),C("#3BA8F5"),.17,0,0,l).rotation.z=Math.PI/2;let c=Ht(.85,0,Kt+.35,r);T(at(.5,.55,.42,.04),C("#FFE3CC",{roughness:.6}),0,.275,0,c),T(at(.42,.18,.02,.03),C("#FFC93C"),0,.33,.21,c);let h=Ht(0,.55,0,c);T(wt(.06,.09,.05,16),C("#3A2A20"),0,.025,0,h),T(wt(.012,.012,.3,8),C("#3A2A20"),0,.17,0,h),T(wt(.1,.17,.2,24,!0),C("#FFE9B8",{side:Fe,emissive:"#FFC56B",emissiveIntensity:.6}),0,.36,0,h),T(at(.12,.04,.16,.01),C("#34C77B"),.12,.57,.08,c).rotation.y=.3;let f=Ht(4.35,0,Kt+.35,r);T(at(1,2.1,.62,.05),C("#FFFFFF",{roughness:.5}),0,1.05,0,f),[-.245,.245].forEach(y=>{T(at(.46,1.9,.03,.04),C("#B7E3F8"),y,1.05,.31,f),T(wt(.018,.018,.25,8),C("#F07A1F"),y*.2,1.1,.34,f)}),kf(f,-.3,2.1,0,5,!0);let d=rh(r,3.35,1.7,_i("day"),os(),"#9B7BF7",.75,.75);e.clouds.push(d.clouds),Ml(r,1.65,1.75,0,"#FFC93C",.36,.44),Ml(r,2.55,1.85,3,"#FF6FA8",.32,.4);let u=["#FF6FA8","#FFC93C","#3BA8F5","#34C77B","#9B7BF7"];for(let y=0;y<9;y++){let m=T(new on(.06,.14,3),C(u[y%5]),1.1+y*.22,2.35-Math.sin(y/8*Math.PI)*.12,Kt+.03,r);m.rotation.x=Math.PI,m.scale.z=.25,m.castShadow=!1}zf(r,2.6,.25,1.4,.95,"#FFD6E5","#FFC1D3");let _=Ht(.35,0,1.2,r);return T(new We(.22,.09,12,28),C("#9B7BF7",{roughness:1}),0,.09,0,_).rotation.x=Math.PI/2,T(wt(.2,.2,.05,24),C("#E6DCFF",{roughness:1}),0,.04,0,_),r}function $_(i,t,e){let n=V_();n.wrapS=n.wrapT=ze,n.repeat.set(2.5,2);let s=js(i,t,C("#fff",{map:n,roughness:.95}),null,{ceil:!1}),r=T(new Ae(ge+.02,Qn+2),new tn({map:_i("day")}),ge/2,(Qn+2)/2,Kt-.02,s);r.castShadow=!1;let a=T(new Ae(ge,3.6),new tn({map:os(),transparent:!0,depthWrite:!1}),ge/2,2.6,Kt-.01,s);a.castShadow=!1,e.clouds.push(a);let o=C("#C98A5A",{roughness:.7});for(let u=Kt+1.4;u<Kn;u+=1.5){let _=T(at(ge,.1,.14,.02),o,ge/2,3,u,s);_.castShadow=!1}[.15,ge-.15].forEach(u=>{for(let _=Kt+1.4;_<$n+.1;_+=3)T(at(.12,3,.12,.03),o,u,1.5,_,s).castShadow=!1});for(let u=0;u<7;u++){let _=Ht(.5+u*.7,3,Kt+1.4+u%2*1.5,s);e.sway.push(_);for(let y=0;y<7;y++){let m=T(qt(y%3===2?.06:.1,10,8),C(y%3===2?["#FF6FA8","#FFC93C","#FFFFFF"][(u+y)%3]:y%2?"#4CBF7A":"#3EAA6A",{roughness:.85}),Math.sin(y*2.1+u)*.09,-.06-y*.075,Math.cos(y*1.7)*.05,_);m.scale.set(1,.8,.7),m.castShadow=!1}}for(let u=0;u<7;u++)T(qt(.42,16,12),C(u%2?"#4CBF7A":"#3EAA6A",{roughness:.9}),.35+u*.75,.35,Kt+.2,s).scale.set(1.1,.95,.6);let l=C("#FFFFFF",{roughness:.6});for(let u=0;u<18;u++){let _=.15+u*.29;T(at(.1,.62,.04,.02),l,_,.31,Kt+.55,s),T(new on(.07,.08,4),l,_,.66,Kt+.55,s).rotation.y=Math.PI/4}[.22,.48].forEach(u=>T(at(ge-.2,.05,.03,.01),l,ge/2,u,Kt+.52,s));let c=Ht(.75,0,Kt+1.05,s);e.sway.push(c),T(wt(.11,.16,1.3,12),C("#A0663C",{roughness:.9}),0,.65,0,c),[[0,1.55,0,.55],[-.35,1.3,.1,.38],[.36,1.35,-.05,.4],[.05,1.95,0,.38]].forEach(([u,_,y,m])=>T(qt(m,18,14),C("#4CBF7A",{roughness:.8}),u,_,y,c)),[[.3,1.5,.4],[-.3,1.6,.35],[.1,1.9,.35],[-.15,1.25,.45]].forEach(([u,_,y])=>T(qt(.06,10,8),C("#F2545B",{roughness:.5}),u,_,y,c)),[[2.1,"#FF6FA8"],[3.35,"#FFC93C"]].forEach(([u,_],y)=>{let m=Ht(u,0,Kt+1,s);T(at(1,.22,.5,.03),C("#C98A5A",{roughness:.8}),0,.11,0,m),T(at(.92,.04,.42,.02),C("#6B4430"),0,.22,0,m);for(let p=0;p<10;p++){let v=-.38+p%5*.19,b=p<5?-.1:.1,x=.18+p%3*.06;T(wt(.008,.008,x,5),C("#3E9A5B"),v,.22+x/2,b,m).castShadow=!1;let R=Ht(v,.22+x,b,m);e.sway.push(R);let A=[_,"#FFFFFF",y?"#FF8F5A":"#9B7BF7"][p%3];for(let g=0;g<5;g++){let S=g/5*Math.PI*2,U=T(qt(.03,8,6),C(A,{roughness:.7}),Math.cos(S)*.035,0,Math.sin(S)*.035,R);U.scale.set(1,.45,1),U.castShadow=!1}T(qt(.02,8,6),C("#FFE27A"),0,.01,0,R).castShadow=!1}});let h=Ht(4.55,0,Kt+1.1,s);T(wt(.08,.13,.55,16),C("#E8E1D8",{roughness:.8}),0,.28,0,h),T(wt(.3,.18,.1,24),C("#E8E1D8",{roughness:.8}),0,.6,0,h),T(wt(.26,.26,.01,24),C("#7CC8FF",{roughness:.1,metalness:.2}),0,.645,0,h).castShadow=!1;let f=Ht(.2,.68,.05,h);e.bob.push(f),T(qt(.06,12,10),C("#3BA8F5"),0,.05,0,f).scale.set(1.2,1,1),T(qt(.04,10,8),C("#3BA8F5"),.06,.1,0,f),T(new on(.015,.04,6),C("#FFC93C"),.11,.1,0,f).rotation.z=-Math.PI/2;let d=Ht(1,0,1.25,s);return d.rotation.y=.5,T(wt(.12,.14,.24,20),C("#34C77B",{roughness:.4}),0,.12,0,d),T(wt(.015,.03,.26,8),C("#34C77B"),.16,.2,0,d).rotation.z=-.9,T(new We(.09,.015,6,16,Math.PI),C("#34C77B"),0,.25,0,d),[[.35,1.3,.08],[.5,1.45,.06],[3.9,1.35,.07]].forEach(([u,_,y])=>{let m=Ht(u,0,_,s);T(wt(y*.35,y*.4,y*1.2,10),C("#FFF6EC"),0,y*.6,0,m);let p=T(qt(y,14,10,0,Math.PI*2,0,Math.PI/2),C("#F2545B"),0,y*1.15,0,m);p.scale.y=.75}),s}function K_(i,t,e){let n=Qs("#FFE3CC","#FFCDAA",!0);n.wrapS=ze,n.repeat.set(2,1);let s=sh("#C98A5A","#BF7F50");s.wrapS=s.wrapT=ze,s.repeat.set(2,2);let r=js(i,t,C("#fff",{map:s,roughness:.6}),C("#fff",{map:n}),{h:Qn,lamp:!1}),a=Ht(.95,0,Kt+.02,r);T(at(.95,2,.08,.04),C("#FFFFFF",{roughness:.5}),0,1,0,a),T(at(.8,1.88,.06,.06),C("#F07A1F",{roughness:.45}),0,.98,.04,a),T(qt(.11,16,12,0,Math.PI*2,0,Math.PI/2),C("#BFE8F5",{roughness:.1}),0,1.5,.07,a).rotation.x=Math.PI/2,T(qt(.035,10,8),C("#FFC93C",{metalness:.5,roughness:.3}),.3,.95,.1,a),T(at(.8,.02,.45,.01),C("#B9783F",{roughness:1}),0,.012,.3,a);let o=Ht(2.25,0,Kt+.45,r),l=C("#D08E5C",{roughness:.55}),c=C("#FFFFFF",{roughness:.5});for(let g=0;g<9;g++)T(at(.28,.24*(g+1),.85,.02),c,g*.27,.12*(g+1),0,o),T(at(.3,.04,.88,.015),l,g*.27,.24*(g+1)+.02,0,o),T(at(.22,.015,.5,.01),C("#F2545B",{roughness:1}),g*.27,.24*(g+1)+.045,0,o).castShadow=!1,T(wt(.015,.015,.7,8),c,g*.27,.24*(g+1)+.37,.42,o);let h=T(at(2.55,.05,.06,.02),l,1.08,1.68,.42,o);h.rotation.z=Math.atan2(.24,.27),T(wt(.05,.05,1,12),l,-.12,.5,.42,o),T(qt(.07),l,-.12,1.03,.42,o);let f=.24*9+.04,d=Ht(4.62,0,Kt+.55,r);T(at(1,.16,1.1,.03),l,0,f-.08,0,d),T(at(1,f-.16,.08,.02),c,0,(f-.16)/2,.51,d),T(at(.06,f,.06,.02),l,-.47,f/2,.51,d);for(let g=0;g<5;g++)T(wt(.015,.015,.7,8),c,-.4+g*.2,f+.35,.5,d);T(at(1,.05,.06,.02),l,0,f+.72,.5,d);let u=Ht(4.62,f,Kt+.03,r);T(at(.9,1.95,.08,.04),C("#FFFFFF",{roughness:.5}),0,.98,0,u),T(at(.76,1.82,.06,.06),C("#9B7BF7",{roughness:.45}),0,.95,.04,u),T(qt(.035,10,8),C("#FFC93C",{metalness:.5,roughness:.3}),.27,.95,.1,u);let _=Ne(256,96,(g,S,U)=>{g.fillStyle="#FFF6EC",g.beginPath(),g.roundRect(4,4,S-8,U-8,18),g.fill(),g.fillStyle="#5A3418",g.font="800 44px Nunito, sans-serif",g.textAlign="center",g.textBaseline="middle",g.fillText("Upstairs \u2191",S/2,U/2+2)});T(new Ae(.6,.22),C("#fff",{map:_,transparent:!0}),0,1.55,.08,u).castShadow=!1,e.clouds.push(rh(r,2.1,3.3,_i("day"),os(),"#F2545B",1.1,1.1).clouds);let y=Ht(1.6,Qn,-.4,r);T(wt(.008,.008,1.2,4),C("#3A2A20"),0,-.6,0,y).castShadow=!1,T(new We(.32,.025,8,32),C("#FFC93C",{metalness:.5,roughness:.3}),0,-1.25,0,y).rotation.x=Math.PI/2;for(let g=0;g<6;g++){let S=g/6*Math.PI*2;T(qt(.06,10,8),C("#FFF3C4",{emissive:"#FFD27A",emissiveIntensity:1.3}),Math.cos(S)*.32,-1.18,Math.sin(S)*.32,y).castShadow=!1}let m=Ht(3.6,0,Kt+.02,r);T(at(.5,.8,.05,.03),C("#FFB57A",{roughness:.5}),0,.42,.9,m),T(qt(.03,8,6),C("#FFC93C"),.16,.42,.94,m);let p=Ht(1.75,0,Kt+.35,r);T(wt(.025,.025,1.7,10),l,0,.85,0,p),T(wt(.18,.2,.04,16),l,0,.02,0,p),[0,2.1,4.2].forEach(g=>{T(wt(.012,.012,.18,6),l,Math.cos(g)*.07,1.6,Math.sin(g)*.07,p).rotation.set(Math.sin(g)*.9,0,-Math.cos(g)*.9)});let v=T(at(.1,.6,.04,.03),C("#FF6FA8",{roughness:1}),.1,1.3,.05,p);v.rotation.z=.08,T(qt(.16,14,10,0,Math.PI*2,0,Math.PI/2),C("#FFC93C"),-.05,1.68,.02,p);let b=Ht(.3,0,Kt+.5,r);T(wt(.12,.12,.42,16,!0),C("#3BA8F5",{side:Fe}),0,.21,0,b),[["#F2545B",.03],["#34C77B",-.04]].forEach(([g,S])=>{let U=T(new on(.06,.6,8),C(g),S,.55,0,b);U.rotation.z=S*3});let x=Ht(3.2,Qn,.6,r);T(wt(.006,.006,.5,4),C("#3A2A20"),0,-.25,0,x),T(qt(.2,18,12,0,Math.PI*2,0,Math.PI/2),C("#FFC93C",{side:Fe,roughness:.6}),0,-.55,0,x).rotation.x=Math.PI,T(qt(.07),C("#FFF3C4",{emissive:"#FFD27A",emissiveIntensity:1.2}),0,-.6,0,x),Ml(r,1.75,2.15,1,"#9B7BF7",.32,.34);let R=Z_(r,4.75,Kt+.4,.9,"#F07A1F");e.leaves.push(...R.leaves);let A=T(new Ae(4.6,.8),C("#fff",{map:Ne(512,128,(g,S,U)=>{g.fillStyle="#F2545B",g.fillRect(0,0,S,U),g.fillStyle="#FFC93C",g.fillRect(0,10,S,8),g.fillRect(0,U-18,S,8),g.fillStyle="rgba(255,255,255,.35)";for(let L=20;L<S;L+=48)g.beginPath(),g.moveTo(L,U/2-14),g.lineTo(L+14,U/2),g.lineTo(L,U/2+14),g.lineTo(L-14,U/2),g.fill()}),roughness:1}),ge/2,.005,.15,r);return A.rotation.x=-Math.PI/2,A.castShadow=!1,r}function Q_(i,t,e){let n=Qs("#E3F4FF","#C8E8FA",!0);n.wrapS=ze,n.repeat.set(2,1);let s=vl("#FFFFFF","#D6EEFA",10);s.wrapS=s.wrapT=ze,s.repeat.set(2.6,2);let r=js(i,t,C("#fff",{map:s,roughness:.5}),C("#fff",{map:n})),a=(p,v,b)=>{let x=Ht(p,0,Kt+.36,r);T(at(.78,.9,.66,.06),C("#FFFFFF",{roughness:.35}),0,.45,0,x),T(at(.74,.14,.03,.03),C(v),0,.78,.33,x),[-.22,-.12].forEach(A=>T(wt(.025,.025,.02,12),C("#FFFFFF"),A,.78,.35,x).rotation.x=Math.PI/2),T(at(.16,.05,.02,.01),C("#3A2A20",{emissive:"#34C77B",emissiveIntensity:.5}),.18,.78,.35,x),T(new We(.22,.04,10,32),C("#C0C4CC",{metalness:.5,roughness:.3}),0,.38,.34,x);let R=T(new Wn(.2,32),C(b,{roughness:.15,metalness:.1}),0,.38,.335,x);return R.castShadow=!1,{m:x,glass:R}},o=a(.6,"#3BA8F5","#7FC6F7"),l=a(1.45,"#FF8FB1","#FFD6E5");e.spin.push(o.glass);let c=T(at(.12,.05,.02,.02),C("#F2545B"),.06,0,.002,o.glass);c.castShadow=!1;let h=Ht(1,1.55,Kt+.16,r);T(at(1.7,.05,.3,.02),C("#C98A5A"),0,0,0,h),[["#34C77B",-.65,.3],["#9B7BF7",-.4,.24],["#FFC93C",-.15,.32],["#3BA8F5",.15,.22],["#FF6FA8",.45,.28]].forEach(([p,v,b])=>{T(at(.16,b,.12,.04),C(p,{roughness:.4}),v,b/2+.025,0,h),T(wt(.025,.025,.05,10),C("#FFFFFF"),v,b+.05,0,h)});let f=Ht(2.35,0,Kt+.55,r);T(wt(.3,.24,.42,28,!0),C("#fff",{map:ta(),side:Fe,roughness:.9}),0,.21,0,f),T(wt(.24,.24,.02,24),C("#C48A50"),0,.01,0,f),[["#FFC93C",-.08,.4],["#3BA8F5",.1,.42],["#FF6FA8",0,.46]].forEach(([p,v,b],x)=>{T(qt(.15,14,10),C(p,{roughness:1}),v,b,x*.05-.05,f).scale.set(1.3,.5,1)}),[2.85,4.85].forEach(p=>T(wt(.025,.025,2,8),C("#C98A5A"),p,1,Kt+.45,r)),T(wt(.006,.006,2,4),C("#FFFFFF"),3.85,1.85,Kt+.45,r).rotation.z=Math.PI/2,[["shirt","#3BA8F5",3.15],["sock","#F2545B",3.55],["shirt","#FFC93C",3.9],["sock","#34C77B",4.25],["towel","#FF8FB1",4.55]].forEach(([p,v,b])=>{let x=Ht(b,1.85,Kt+.45,r);e.sway.push(x),p==="shirt"?(T(at(.28,.32,.02,.02),C(v,{roughness:1}),0,-.2,0,x),[-1,1].forEach(R=>{let A=T(at(.12,.12,.02,.02),C(v,{roughness:1}),R*.17,-.09,0,x);A.rotation.z=R*.6})):p==="sock"?(T(at(.07,.22,.02,.02),C(v,{roughness:1}),0,-.12,0,x),T(at(.12,.07,.02,.02),C(v,{roughness:1}),.03,-.22,0,x)):T(at(.26,.42,.015,.01),C(v,{roughness:1}),0,-.22,0,x),T(at(.02,.06,.03,.005),C("#FFE27A"),0,-.01,.01,x)});let _=Ht(3.75,0,Kt+.98,r),y=T(at(1,.04,.32,.12),C("#B7E3F8",{roughness:.9}),0,.82,0,_);[-1,1].forEach(p=>{let v=T(wt(.012,.012,.95,6),C("#C0C4CC",{metalness:.5}),0,.42,0,_);v.rotation.z=p*.45});let m=Ht(.25,.84,0,_);T(at(.22,.07,.1,.03),C("#FFFFFF"),0,.035,0,m),T(at(.14,.03,.03,.01),C("#3BA8F5"),0,.1,0,m),[[.4,1.3,"#FFC93C"],[.4,1.3,"#FF8FB1"],[.4,1.3,"#7FD1C1"]].forEach(([p,v,b],x)=>T(at(.36,.08,.26,.04),C(b,{roughness:1}),p,.04+x*.08,v,r));for(let p=0;p<6;p++){let v=T(qt(.04+p%3*.02,12,10),new fi({color:"#FFFFFF",transparent:!0,opacity:.45,roughness:.1}),.5+p*.18,1+p%3*.2,Kt+.8,r);v.castShadow=!1,e.bubbles.push(v)}return r}function j_(i,t,e){let n=Qs("#FFE3CC","#FFB98C",!1);n.wrapS=ze,n.repeat.set(2,1);let s=sh("#F1C59A","#E8B587");s.wrapS=s.wrapT=ze,s.repeat.set(2,2);let r=js(i,t,C("#fff",{map:s,roughness:.6}),C("#fff",{map:n})),a=Ht(.75,0,Kt+.22,r);T(at(1,1.1,.4,.03),C("#F2E3D3",{roughness:.8}),0,.55,0,a),T(at(.6,.55,.05,.08),C("#3A2A20"),0,.35,.18,a),T(at(1.15,.07,.48,.02),C("#C98A5A"),0,1.12,.02,a);let o=Ht(0,.12,.15,a);e.fire.push(o),[["#FFC93C",0,.16],["#F07A1F",-.1,.12],["#F2545B",.1,.11]].forEach(([x,R,A])=>T(new on(A*.55,A*1.6,10),C(x,{emissive:x,emissiveIntensity:1.4}),R,A*.8,0,o).castShadow=!1),[-.12,.12].forEach(x=>{T(wt(.035,.035,.34,8),C("#8A5634"),x,.04,.18,a).rotation.set(0,.5,Math.PI/2)}),[["#FF6FA8",-.35],["#FFC93C",.32]].forEach(([x,R])=>T(wt(.035,.035,.18,10),C("#FFF6EC",{emissive:"#FFF6EC",emissiveIntensity:.1}),R,1.25,.05,a)),Ml(r,.75,1.7,2,"#FFFFFF",.5,.4);let l=Ht(2.15,0,Kt+.45,r),c=C("#3FB4A2",{roughness:.92}),h=C("#36A090",{roughness:.92});T(at(1.7,.26,.78,.08),h,0,.23,0,l),[-.41,.41].forEach(x=>T(at(.8,.16,.68,.07),c,x,.42,.04,l)),T(at(1.7,.6,.22,.1),c,0,.6,-.3,l).rotation.x=-.08,[-.85,.85].forEach(x=>T(at(.2,.44,.8,.09),h,x,.42,0,l)),T(at(.3,.28,.12,.1),C("#FFC93C",{roughness:.95}),-.55,.62,-.14,l).rotation.set(-.25,.25,.12),T(at(.3,.28,.12,.1),C("#FF8FB1",{roughness:.95}),.55,.61,-.14,l).rotation.set(-.25,-.3,-.1);let u=Ht(2.15,0,-.95,r);T(at(1,.06,.5,.03),C("#D08E5C",{roughness:.5}),0,.42,0,u),[[-.42,-.18],[.42,-.18],[-.42,.18],[.42,.18]].forEach(([x,R])=>T(wt(.025,.02,.4,8),C("#FFFFFF"),x,.2,R,u));let _=T(at(.34,.02,.34,.01),C("#fff",{map:vl("#FFFFFF","#F07A1F",6)}),-.15,.46,0,u);_.rotation.y=.2,$s(u,.25,.45,.05,"#3BA8F5"),$s(u,.38,.45,-.1,"#FF6FA8");let y=Ht(3.65,0,Kt+.3,r);T(at(.9,.45,.4,.04),C("#FFFFFF",{roughness:.5}),0,.225,0,y),[-.22,.22].forEach(x=>T(at(.4,.35,.02,.03),C("#FFC93C"),x,.225,.2,y)),T(at(.9,.55,.06,.04),C("#3A2A20",{roughness:.3}),0,.85,-.05,y);let m=T(new Ae(.82,.47),new tn({map:Ne(256,160,(x,R,A)=>{let g=x.createLinearGradient(0,0,0,A);g.addColorStop(0,"#7CC8FF"),g.addColorStop(1,"#CDEBFF"),x.fillStyle=g,x.fillRect(0,0,R,A),x.fillStyle="#3A2A20",x.beginPath(),x.ellipse(128,104,46,40,0,0,7),x.fill(),x.beginPath(),x.moveTo(94,80),x.lineTo(96,40),x.lineTo(118,66),x.fill(),x.beginPath(),x.moveTo(162,80),x.lineTo(160,40),x.lineTo(138,66),x.fill(),x.fillStyle="#FFC93C",x.beginPath(),x.ellipse(112,98,6,8,0,0,7),x.ellipse(144,98,6,8,0,0,7),x.fill(),x.fillStyle="#9ED8B5",x.fillRect(0,A-20,R,20)})}),0,.85,-.015,y);m.castShadow=!1;let p=Ht(4.75,0,Kt+.25,r);T(at(.7,1.8,.36,.03),C("#F2A766",{roughness:.6}),0,.9,0,p),[.35,.8,1.25].forEach(x=>kf(p,-.3,x,.05,6,x>1)),T(qt(.08,14,10),C("#3BA8F5"),.2,1.88,0,p),zf(r,2.3,.15,1.6,1,"#FFE27A","#FFD27A");let v=Ht(.4,0,1.2,r);T(at(.5,.06,.5,.03),C("#B9783F"),0,.03,0,v),T(wt(.06,.06,.6,12),C("#fff",{map:ta()}),0,.33,0,v),T(wt(.22,.22,.06,24),C("#9B7BF7",{roughness:1}),0,.64,0,v);let b=T(qt(.06,12,10),C("#fff",{map:Zs("#FF6FA8")}),.15,.5,.1,v);return e.bob.push(b),r}function tx(i,t,e,n,s="#E7A15F",r=1.95){let a=Ht(t,0,e,i);T(wt(.04,.05,r,10),C("#A0663C",{roughness:.8}),0,r/2,0,a),T(qt(.055,10,8),C("#A0663C"),0,r+.02,0,a);let o=new $i,l=1,c=.44,h=.2;o.moveTo(-l/2,-c/2),o.lineTo(l/2,-c/2),o.lineTo(l/2+h,0),o.lineTo(l/2,c/2),o.lineTo(-l/2,c/2),o.lineTo(-l/2,-c/2);let f=new Bs(o,{depth:.05,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:2}),d=r-.32,u=-.74;T(f,C(s,{roughness:.7}),u,d,.03,a);let _=T(new Ae(l+.04,c),C("#fff",{map:X_(n,{w:512,h:224,fg:"#5A3418",sub:"#7A4A26"}),transparent:!0,roughness:.8}),u,d,.1,a);return _.castShadow=!1,na(a,"sign"),a}function ex(i,t={}){let e=(B,z)=>{try{t.onEvent&&t.onEvent(B,z)}catch(V){console.warn(V)}},n=new Js;n.on=t.sound!==!1;let s=t.units||[],r=s.length,a=new qs({antialias:!0,alpha:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.outputColorSpace=Xe,a.toneMapping=is,a.toneMappingExposure=1.08,a.shadowMap.enabled=!0,a.shadowMap.type=di;let o=a.domElement;o.style.cssText="display:block;width:100%;height:100%;touch-action:none;outline:none",i.appendChild(o);let l=new qi;l.background=new ue("#CDEBFF");let c=new $e(60,1,.05,80);c.rotation.order="YXZ";let h=new Qi("#FFF2E2","#D9A27A",1.2);l.add(h);let f=new ji("#FFF1DC",2);f.castShadow=!0,f.shadow.mapSize.set(1024,1024),Object.assign(f.shadow.camera,{left:-4.5,right:4.5,top:4,bottom:-4,near:1,far:20}),f.shadow.bias=-8e-4,f.shadow.normalBias=.02,l.add(f),l.add(f.target);let d={clouds:[],sway:[],bob:[],leaves:[],spin:[],fire:[],bubbles:[]},u=Ht(0,0,0,l),_={kitchen:B=>Bf(u,B,!1,d),kitchen2:B=>Bf(u,B,!0,d),bedroom:B=>J_(u,B,d),garden:B=>$_(u,B,d),lobby:B=>K_(u,B,d),laundry:B=>Q_(u,B,d),common:B=>j_(u,B,d)},y=[];for(let B=0;B<r;B++){let z=Ks[(s[B].room??B)%Ks.length],V=_[z.id](B*ge);if(y.push(V),B>0){let st=H_(s,B-1),I=z.id,W=st==="lobby"||I==="lobby"||st==="garden"||I==="garden";ih(u,B*ge,st==="garden"||I==="garden"?"#FFE9D2":"#FFF1E2",{h:W?Qn:cs,soffit:(st==="lobby"||I==="lobby")&&st!=="garden"&&I!=="garden"})}}ih(u,0,"#FFF1E2",{solid:!0,h:Qn}),ih(u,r*ge,"#FFF1E2",{solid:!0,h:Qn});let m=[],p=[],v=[],b=[],x=t.current||{u:0,j:0},R={},A=(B,z,V)=>{let st=B+z+V;return R[st]||(R[st]=q_(B,z,V))};for(let B=0;B<r;B++){let z=s[B],V=B*ge;Pf.forEach(([ce,P],N)=>{let O=z.locked?"locked":z.done[N]?"done":B===x.u&&N===x.j?"next":"open",ft=z.skills&&z.skills[N]&&z.skills[N].color||"#F07A1F",At=Ht(V+ce,0,P,u);T(wt(.34,.36,.06,40),C(O==="done"?"#2BAE69":O==="locked"?"#B8A898":nx(ft,.85),{roughness:.6}),0,.03,0,At);let Tt=T(new Wn(.33,40),C("#fff",{map:A(O==="next"?"open":O,N+1,ft),roughness:.55}),0,.062,0,At);Tt.rotation.x=-Math.PI/2,Tt.castShadow=!1;let be={u:B,j:N,g:At,state:O,pos:Bi(V+ce,0,P)};if(O==="next"){let Le=T(new We(.42,.025,8,48),new tn({color:"#FFC93C",transparent:!0,opacity:.9}),0,.07,0,At);Le.rotation.x=Math.PI/2,Le.castShadow=!1,be.ring=Le;let jn=Ht(0,1.25,0,At);be.arrow=jn,T(new on(.11,.2,4),C("#F07A1F",{emissive:"#F07A1F",emissiveIntensity:.35}),0,0,0,jn).rotation.x=Math.PI,T(at(.07,.14,.07,.02),C("#F07A1F",{emissive:"#F07A1F",emissiveIntensity:.35}),0,.15,0,jn)}na(At,"station",{u:B,j:N}),m.push(At),p.push(be)});let st=Ht(V+If[0],0,If[1],u);st.rotation.y=-.25;let I=!!z.chest,W=!z.locked&&z.done.slice(0,3).every(Boolean)&&!I;T(at(.42,.26,.3,.04),C(z.locked?"#BFA58A":"#C98A5A",{roughness:.6}),0,.13,0,st),T(at(.44,.04,.32,.01),C("#FFC93C",{metalness:.3,roughness:.4}),0,.2,0,st);let K=Ht(0,.26,-.15,st);T(at(.43,.12,.31,.05),C(z.locked?"#BFA58A":"#D99A62",{roughness:.6}),0,.06,.15,K),T(at(.06,.08,.03,.01),C("#FFC93C",{metalness:.3}),0,0,.31,K),I&&(K.rotation.x=-1.1,T(qt(.1,12,8),C("#FFC93C",{emissive:"#FFB347",emissiveIntensity:.5}),0,.22,0,st).scale.y=.5),v.push({u:B,g:st,lid:K,ready:W,opened:I}),na(st,"chest",{u:B}),m.push(st);let yt=Ht(V+Lf[0],0,Lf[1],u),xt=!z.locked&&z.done.every(Boolean),bt=C("#A0663C",{roughness:.6});T(wt(.2,.24,.05,20),bt,0,.025,0,yt),T(wt(.06,.08,.6,12),bt,0,.32,0,yt);let Ut=Ht(0,.64,.02,yt);Ut.rotation.x=.55,T(at(.56,.04,.4,.015),bt,0,-.03,0,Ut),T(at(.52,.03,.36,.012),C(z.locked?"#B8A898":z.color||"#9B7BF7",{roughness:.6}),0,0,0,Ut),[-1,1].forEach(ce=>{let P=T(at(.24,.025,.32,.01),C("#FFFDF7",{roughness:.8}),ce*.125,.03,0,Ut);P.rotation.z=-ce*.1}),T(at(.02,.005,.2,.002),C("#F2545B"),.02,.05,.14,Ut);let ie=null,mt=new $i;for(let ce=0;ce<10;ce++){let P=ce%2?.05:.12,N=ce/10*Math.PI*2+Math.PI/2;ce?mt.lineTo(Math.cos(N)*P,Math.sin(N)*P):mt.moveTo(Math.cos(N)*P,Math.sin(N)*P)}ie=T(new Bs(mt,{depth:.04,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01,bevelSegments:1}),C(xt?"#FFC93C":"#E3D6C8",{emissive:xt?"#FFB347":"#000000",emissiveIntensity:xt?.6:0,roughness:.4}),0,1.05,0,yt),ie.castShadow=!1,b.push({u:B,g:yt,glow:ie,bk:Ut}),na(yt,"book",{u:B}),m.push(yt);let Gt=B+1<r?s[B+1]:null,ae=Gt?Ks[(Gt.room??B+1)%7].name:t.nextLabel||"Upstairs",Pt=tx(u,V+Df[0],Df[1],[ae,Gt?`Unit ${Gt.num} \xB7 ${Gt.name}`:t.nextSub||"Next chapter"],Gt&&Gt.locked?"#CDB59C":"#E7A15F");Pt.userData.data={u:B+1},m.push(Pt)}let g=[Bi(-.05,0,ls)];for(let B=0;B<r;B++)Pf.forEach(([z,V])=>g.push(Bi(B*ge+z,0,V))),g.push(Bi((B+1)*ge,0,ls));let S=new Ri(g,!1,"catmullrom",.35),U=S.getLength(),L=Math.max(200,Math.round(U*40)),G=S.getSpacedPoints(L),F=B=>{let z=0,V=1e9;for(let st=0;st<G.length;st++){let I=G[st].distanceToSquared(B);I<V&&(V=I,z=st)}return z};p.forEach(B=>{B.idx=F(B.pos)});let $=p.find(B=>B.u===x.u&&B.j===x.j)||p[0],D=$?$.idx:0,Y=new Ci(.075,.085,.025,14),J=C("#FFB57A",{roughness:.7}),Z=C("#FFF6EC",{roughness:.7}),pt=C("#E3D6C8",{roughness:.8}),nt=Math.round(L/U*.24);for(let B=0;B<G.length;B+=nt){let z=G[B];if(p.some(W=>Math.hypot(W.pos.x-z.x,W.pos.z-z.z)<.45))continue;let V=mn(Math.floor(z.x/ge),0,r-1),st=s[V]&&s[V].locked,I=T(Y,B<D?J:st?pt:Z,z.x,.012,z.z,u);I.castShadow=!1,I.scale.set(1+B*7%5*.06,1,.8+B*3%4*.06),I.rotation.y=B}let Q=_l(t.coat);l.add(Q.group),Q.group.scale.setScalar(1.15);let it={idx:D,target:D,onArrive:null,heading:0};(()=>{let B=G[it.idx];Q.group.position.set(B.x-.42,0,B.z+.05)})(),Q.P.sit=1;let Nt={},tt=[];function Mt(B,z,V=1,st={}){Nt[B]=Nt[B]||ea(B);for(let I=0;I<V;I++){let W=new Zi(new Ti({map:Nt[B],transparent:!0,depthWrite:!1}));W.position.copy(z).add(Bi((Math.random()-.5)*(st.spread||.3),Math.random()*.05,(Math.random()-.5)*.2)),W.scale.set(.001,.001,1),l.add(W),tt.push({s:W,v:Bi((Math.random()-.5)*.3,(st.up||.6)*(.8+Math.random()*.4),0),life:0,max:st.life||1.4,sz:(st.size||.16)*(.8+Math.random()*.4),delay:I*(st.stagger||.08)})}}function Lt(B){for(let z=tt.length-1;z>=0;z--){let V=tt[z];if(V.delay>0){V.delay-=B;continue}V.life+=B;let st=V.life/V.max;if(st>=1){l.remove(V.s),V.s.material.dispose(),tt.splice(z,1);continue}V.s.position.addScaledVector(V.v,B);let I=V.sz*(st<.2?xl.back(st/.2):1);V.s.scale.set(I,I,1),V.s.material.opacity=st>.65?1-(st-.65)/.35:1}}let zt=$n+4.4,rt={x:0,v:0,follow:!0,y:1.6,pitch:.3,dz:0,g:null,minX:1.4,maxX:1.4};function Yt(B){c.position.set(B,rt.y,zt+rt.dz),c.rotation.set(-rt.pitch,0,0),c.updateMatrixWorld()}let ne=1,Jt=1,oe=B=>B.clone().project(c).y;function Qt(){let B=i.getBoundingClientRect();ne=Math.max(1,B.width),Jt=Math.max(1,B.height),a.setSize(ne,Jt,!1),c.aspect=ne/Jt;let z=t.pad||{top:.14,bottom:.3},V=zt-ls,st=mn(1.8*Math.max(1,ne/Jt/.47)**.6,1.8,6);c.fov=mn(2*Math.atan(st/V/c.aspect)*180/Math.PI,38,68),c.updateProjectionMatrix();let I=Bi(0,0,1),W=Bi(0,1.9,Kt),K=-1+z.bottom*2+.06,yt=1-z.top*2-.02,xt=1e9,bt=1.6,Ut=.3;for(let mt=.9;mt<=2.3;mt+=.02)for(let Gt=0;Gt<=40;Gt+=.25){rt.y=mt,rt.pitch=Gt*Math.PI/180,Yt(0);let ae=(oe(I)-K)**2+(oe(W)-yt)**2*.6+(mt-1.6)**2*.002;ae<xt&&(xt=ae,bt=mt,Ut=rt.pitch)}rt.y=bt,rt.pitch=Ut,Yt(0);let ie=Math.tan(c.fov*Math.PI/360)*c.aspect*V;rt.minX=Math.min(ge/2,Math.max(.9,ie-.6)),rt.maxX=Math.max(rt.minX,r*ge-rt.minX)}let ut=new ResizeObserver(()=>{Qt()});ut.observe(i),Qt();let dt=()=>rt.minX,gt=()=>rt.maxX;rt.x=mn(G[D].x,dt(),gt());let Rt=()=>2*Math.tan(c.fov*Math.PI/360)*(zt-ls)*c.aspect/ne,Ct=B=>B<.5?4*B*B*B:1-Math.pow(-2*B+2,3)/2;function te(B){let z=mn(B,dt(),gt()),V=Math.abs(z-rt.x);V<.02||(rt.follow=!1,rt.v=0,rt.g={from:rt.x,to:z,t:0,dur:mn(.9+V*.18,1,2.6),back:Math.min(1.1,V*.16)})}let kt=new ts,jt=new vt,Zt=null,fe=-1,H=B=>{n.c,o.setPointerCapture&&o.setPointerCapture(B.pointerId),Zt={x:B.clientX,y:B.clientY,cx:rt.x,t:performance.now(),lx:B.clientX,lt:performance.now()},rt.v=0,rt.follow=!1,rt.g=null},Me=B=>{if(!Zt)return;let z=performance.now();rt.x=mn(Zt.cx-(B.clientX-Zt.x)*Rt(),dt()-.5,gt()+.5);let V=Math.max(1,z-Zt.lt);rt.v=-(B.clientX-Zt.lx)*Rt()/(V/1e3),Zt.lx=B.clientX,Zt.lt=z},ee=B=>{if(!Zt)return;let z=Math.hypot(B.clientX-Zt.x,B.clientY-Zt.y)>10;if(Zt=null,z)return;rt.v=0;let V=o.getBoundingClientRect();jt.set((B.clientX-V.left)/V.width*2-1,-((B.clientY-V.top)/V.height)*2+1),kt.setFromCamera(jt,c);let st=kt.intersectObjects([Q.group,...m],!0);for(let I of st){let W=I.object;for(;W&&!W.userData.pick;)W=W.parent;if(W){_t(W,I.point);return}}},Se=B=>{B.preventDefault(),rt.follow=!1,rt.g=null,rt.x=mn(rt.x+(Math.abs(B.deltaX)>Math.abs(B.deltaY)?B.deltaX:B.deltaY)*Rt(),dt(),gt())};o.addEventListener("pointerdown",H),o.addEventListener("pointermove",Me),o.addEventListener("pointerup",ee),o.addEventListener("pointercancel",()=>{Zt=null}),o.addEventListener("wheel",Se,{passive:!1});let St=[],ve=(B,z=.5)=>St.push({o:B,t:0,a:z,s0:B.scale.clone()});function lt(B,z){if(it.target=mn(B,0,G.length-1),it.onArrive=z||null,rt.follow=!0,rt.g=null,Q.P.sit=0,Math.abs(it.target-it.idx)<2){it.idx=it.target;let V=it.onArrive;it.onArrive=null,V&&V()}}function _t(B,z){let V=B.userData.pick,st=B.userData.data||{};if(V==="cat"){n.meow(Math.random()<.2?"long":"normal"),Q.P.happy=1,setTimeout(()=>Q.P.happy=0,900),Mt("heart",Q.group.position.clone().setY(.8),2),e("cat");return}if(V==="station"){let I=p.find(W=>W.u===st.u&&W.j===st.j);if(ve(B,.3),!I||I.state==="locked"){n.tone(220,.12,"triangle",.08),e("locked",st);return}n.pop(),lt(I.idx,()=>{Q.P.happy=1,setTimeout(()=>Q.P.happy=0,700),e("station",{u:st.u,j:st.j,state:I.state})});return}if(V==="chest"){let I=v.find(W=>W.u===st.u);ve(B,.4),I&&I.ready&&!I.opened?(I.opened=!0,I.ready=!1,I.anim=0,n.sparkle(),Mt("fish",I.g.position.clone().setY(.5),6,{spread:.5,stagger:.06,up:.9}),Mt("star",I.g.position.clone().setY(.6),3,{spread:.6}),e("chest",{u:st.u,open:!0})):(n.tone(300,.1,"triangle",.08),e("chest",{u:st.u,open:!1,opened:I&&I.opened}));return}if(V==="book"){ve(B,.4),n.chime(),e("book",{u:st.u,done:!s[st.u].locked&&s[st.u].done.every(Boolean)});return}if(V==="sign"){ve(B,.5),n.click();let I=mn(st.u??0,0,r-1);te(I*ge+ge/2),e("sign",{u:st.u});return}}let w=!0,M=0,q=performance.now(),ht=0;function ct(){if(!w)return;if(!i.isConnected){Et();return}if(M=requestAnimationFrame(ct),document.hidden)return;let B=performance.now(),z=Math.min(.05,(B-q)/1e3),V=B/1e3;if(q=B,ht=Math.min(1,ht+z/1.2),it.idx!==it.target){let W=Math.sign(it.target-it.idx),K=Math.abs(it.target-it.idx),yt=Math.max(L/U*1.6,K/1.6),xt=Math.max(1,Math.round(yt*z)),bt=G[it.idx];it.idx=W>0?Math.min(it.target,it.idx+xt):Math.max(it.target,it.idx-xt);let Ut=G[it.idx],ie=Math.atan2(Ut.x-bt.x,Ut.z-bt.z);if(it.heading+=((ie-it.heading+Math.PI*3)%(Math.PI*2)-Math.PI)*Math.min(1,z*10),Q.P.walk=Math.min(1,Q.P.walk+z*6),Q.P.walkPh+=z*14,Q.P.sit=Math.max(0,Q.P.sit-z*5),Q.group.position.set(Ut.x,0,Ut.z+.02),Q.group.rotation.y=it.heading,it.idx===it.target){let mt=it.onArrive;it.onArrive=null,setTimeout(()=>mt&&mt(),220)}}else Q.P.walk=Math.max(0,Q.P.walk-z*6),Q.P.walk<.05&&(Q.P.sit+=(1-Q.P.sit)*(1-Math.exp(-z*6)),it.heading+=(.35-it.heading)*Math.min(1,z*4),Q.group.rotation.y=it.heading);if(rt.dz=0,rt.g){let W=rt.g;W.t=Math.min(1,W.t+z/W.dur),rt.x=W.from+(W.to-W.from)*Ct(W.t),rt.dz=Math.sin(Math.PI*W.t)*W.back,W.t>=1&&(rt.g=null)}else rt.follow?rt.x+=(mn(Q.group.position.x,dt(),gt())-rt.x)*(1-Math.exp(-z*2.2)):!Zt&&Math.abs(rt.v)>.01&&(rt.x=mn(rt.x+rt.v*z,dt(),gt()),rt.v*=Math.exp(-z*3));!Zt&&!rt.g&&(rt.x+=(mn(rt.x,dt(),gt())-rt.x)*(1-Math.exp(-z*8)));let st=(1-xl.out(ht))*1.4;rt.dz+=st,Yt(rt.x+(1-xl.out(ht))*-.8),f.position.set(rt.x+2.5,6,4),f.target.position.set(rt.x,0,-.5);let I=mn(Math.floor(rt.x/ge),0,r-1);I!==fe&&(fe=I,e("room",{u:I})),d.clouds.forEach(W=>{W.material.map.offset.x=V*.01%1}),d.sway.forEach((W,K)=>{W.rotation.z=Math.sin(V*1.3+K)*.05}),d.leaves.forEach((W,K)=>{W.rotation.z=Math.sin(V*1.1+K)*.03}),d.bob.forEach((W,K)=>{W.position.y+=Math.sin(V*3+K)*.0015}),d.spin.forEach(W=>{W.rotation.z=V*2.4}),d.fire.forEach(W=>{W.scale.y=1+Math.sin(V*9)*.08+Math.sin(V*13)*.05}),d.bubbles.forEach((W,K)=>{W.position.y=1+(V*.18+K*.37)%1.3,W.material.opacity=.45*(1-(V*.18+K*.37)%1.3/1.3)}),p.forEach(W=>{if(W.ring){let K=V*.9%1;W.ring.scale.setScalar(1+K*.35),W.ring.material.opacity=.9*(1-K)}W.arrow&&(W.arrow.position.y=1.2+Math.abs(Math.sin(V*3))*.14,W.arrow.rotation.y=V*1.5)}),v.forEach(W=>{W.ready&&(W.g.rotation.z=Math.sin(V*10)*.03*(Math.sin(V*1.7)>.6?1:0),Math.random()<z*1.2&&Mt("star",W.g.position.clone().setY(.45),1,{size:.1,up:.4,spread:.4})),W.anim!=null&&(W.anim=Math.min(1,W.anim+z*2.5),W.lid.rotation.x=-1.1*xl.back(W.anim),W.anim>=1&&(W.anim=null))}),b.forEach((W,K)=>{W.glow&&(W.glow.rotation.y=V*1.6+K,W.glow.position.y=1.05+Math.sin(V*2+K)*.04)});for(let W=St.length-1;W>=0;W--){let K=St[W];K.t+=z;let yt=K.t/.5;if(yt>=1){K.o.scale.copy(K.s0),St.splice(W,1);continue}let xt=Math.sin(yt*Math.PI*3)*(1-yt)*.12*K.a;K.o.scale.set(K.s0.x*(1+xt),K.s0.y*(1-xt),K.s0.z*(1+xt))}Lt(z),Q.update(z,c.position),a.render(l,c)}ct();function Et(){if(w){w=!1,cancelAnimationFrame(M),ut.disconnect(),n.dispose();try{n.ctx&&n.ctx.close()}catch{}l.traverse(B=>{B.geometry&&B.geometry.dispose(),B.material&&(Array.isArray(B.material)?B.material:[B.material]).forEach(z=>{z.map&&z.map.dispose(),z.dispose()})}),a.dispose();try{a.forceContextLoss()}catch{}o.remove()}}return{destroy:Et,goToStation:(B,z,V)=>{let st=p.find(I=>I.u===B&&I.j===z);st&&lt(st.idx,V)},showRoom:B=>{te(mn(B,0,r-1)*ge+ge/2)},focusCat:()=>{rt.follow=!0,rt.g=null},react:B=>{let z=Q.group.position.clone().setY(.8);B==="star"?(Mt("star",z,5,{spread:.5}),n.sparkle()):B==="fish"?Mt("fish",z,4,{spread:.5}):(Q.P.happy=1,Mt("heart",z,3),setTimeout(()=>Q.P.happy=0,1e3))},meow:B=>n.meow(B),setSound:B=>{n.on=!!B},get roomIndex(){return fe}}}function nx(i,t){let e=new ue(i);return e.multiplyScalar(t),"#"+e.getHexString()}var pe=(i=0,t=0,e=0)=>new k(i,t,e),ia=(i,t,e)=>Math.max(t,Math.min(e,i)),sa={out:i=>1-Math.pow(1-i,3),inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,back:i=>1+(1.70158+1)*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2)},ix=(i,t)=>{let e=t-i;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e},sx={floor:["box","sofa"],box:["floor"],sofa:["floor","table"],table:["sofa","books"],books:["table"]};function rx(i,t){if(i===t)return[i];let e={[i]:null},n=[i];for(;n.length;){let a=n.shift();for(let o of sx[a])o in e||(e[o]=a,n.push(o))}let s=[],r=t;for(;r;)s.unshift(r),r=e[r];return s}var ax=[[-1.37,-1.98,.47,-1.13],[.56,-1.05,1.56,-.05],[1.05,-1.98,1.9,-1.53],[-1.95,-1.9,-1.45,-1.45],[-1.87,-.71,-1.29,-.13],[-1.52,.64,-.72,1.32],[1.45,1.38,1.9,1.86],[-1.92,1.5,-1.52,1.92]],Gf=(i,t,e=0)=>ax.find(n=>i>n[0]-e&&i<n[2]+e&&t>n[1]-e&&t<n[3]+e);function PM(i,t={}){let e=(P,N)=>{try{t.onEvent&&t.onEvent(P,N)}catch(O){console.warn(O)}},n=new Js;n.on=t.sound!==!1;let s=new qs({antialias:!0,alpha:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.outputColorSpace=Xe,s.toneMapping=is,s.toneMappingExposure=1.08,s.shadowMap.enabled=!0,s.shadowMap.type=di;let r=s.domElement;r.style.cssText="display:block;width:100%;height:100%;touch-action:none;outline:none",i.appendChild(r);let a=new qi,o=new $e(34,1,.1,60),l=(t.az??26)*Math.PI/180,c=(t.el??31)*Math.PI/180,h=pe(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)),f=t.target?pe(...t.target):pe(-.05,.95,-.15),d=9,u=0,_=new Qi("#FFF2E2","#D9A27A",1.15);a.add(_);let y=new ji("#FFF1DC",2.1);y.position.set(3.2,6.5,4.2),y.castShadow=!0,y.shadow.mapSize.set(1024,1024),Object.assign(y.shadow.camera,{left:-3.2,right:3.2,top:3.2,bottom:-3.2,near:1,far:16}),y.shadow.bias=-8e-4,y.shadow.normalBias=.02,y.shadow.radius=4,a.add(y);let m=new zs("#CFE8FF",1.2,4.5,1.6);m.position.set(-.45,1.9,-1.6),a.add(m);let p=new zs("#FFB45A",0,4.5,1.4);p.position.set(-1.72,1.45,1.72),a.add(p);let v=wf(a),b=_l(t.coat);a.add(b.group),b.group.scale.setScalar(1.3);let x=null,R={};function A(P){x=P,R[P]=R[P]||_i(P),v.sky.material.map=R[P],v.sky.material.needsUpdate=!0;let N=P==="night",O=P==="evening";_.intensity=N?.55:O?.95:1.15,_.color.set(N?"#B9B8FF":O?"#FFD9B8":"#FFF2E2"),y.intensity=N?.35:O?1.6:2.1,y.color.set(N?"#9FA8FF":O?"#FFC58A":"#FFF1DC"),m.color.set(N?"#8C95FF":O?"#FFB27A":"#CFE8FF"),m.intensity=N?.6:1.2,p.intensity=N?2.6:O?1.2:0,v.shadeM.emissiveIntensity=N?.9:O?.45:0,v.clouds.material.opacity=N?.18:O?.7:.95,s.toneMappingExposure=N?1.2:1.08}let g=new Date().getHours();A(t.sky||(g>=20||g<6?"night":g>=17||g<7?"evening":"day"));let S={},U=[];function L(P,N,O=1,ft={}){S[P]=S[P]||ea(P);for(let At=0;At<O;At++){let Tt=new Zi(new Ti({map:S[P],transparent:!0,depthWrite:!1}));Tt.position.copy(N).add(pe((Math.random()-.5)*(ft.spread||.2),Math.random()*.05,(Math.random()-.5)*(ft.spread||.2)));let be=(ft.size||.13)*(.8+Math.random()*.4);Tt.scale.set(.001,.001,1),a.add(Tt),U.push({s:Tt,v:pe((Math.random()-.5)*.25,(ft.up||.55)*(.8+Math.random()*.4),(Math.random()-.5)*.25),life:0,max:(ft.life||1.4)*(.85+Math.random()*.3),sz:be,wob:Math.random()*6,delay:At*(ft.stagger||.08)})}}function G(P){for(let N=U.length-1;N>=0;N--){let O=U[N];if(O.delay>0){O.delay-=P;continue}O.life+=P;let ft=O.life/O.max;if(ft>=1){a.remove(O.s),O.s.material.dispose(),U.splice(N,1);continue}O.s.position.addScaledVector(O.v,P),O.s.position.x+=Math.sin(O.life*5+O.wob)*P*.12;let At=O.sz*(ft<.2?sa.back(ft/.2):1);O.s.scale.set(At,At,1),O.s.material.opacity=ft>.65?1-(ft-.65)/.35:1}}let F={spot:"box",pos:v.spots.box.p.clone(),heading:.55,queue:[],cur:null,idleT:0,busy:0,mood:"calm",lastPet:0};b.group.position.copy(F.pos),b.group.rotation.y=F.heading;let $=()=>Math.atan2(o.position.x-F.pos.x,o.position.z-F.pos.z);function D(P,N,O=[]){(F.cur&&F.cur.type==="jump"&&F.cur.phase!=="turn"?[]:null)||(F.cur=null);let At=rx(F.spot,P),Tt=[],be=F.spot;for(let Le of At.slice(1))Le==="floor"?Tt.push({type:"jump",to:(v.spots[be].floor||pe(0,0,0)).clone(),spot:"floor"}):be==="floor"?(Tt.push({type:"walk",to:v.spots[Le].floor.clone()}),Tt.push({type:"jump",to:v.spots[Le].p.clone(),spot:Le})):Tt.push({type:"jump",to:v.spots[Le].p.clone(),spot:Le}),be=Le;P==="floor"&&N&&Tt.push({type:"walk",to:N.clone()}),Tt.push(...O),O.length||Tt.push({type:"face"},{type:"sit"}),F.queue=Tt,F.idleT=0}let Y=P=>{let N=ia(P.x,-1.75,1.75),O=ia(P.z,-1,1.75),ft=Gf(N,O,.12);if(!ft)return pe(N,0,O);let At=[[ft[0]-.14,O],[ft[2]+.14,O],[N,ft[1]-.14],[N,ft[3]+.14]].filter(([Tt,be])=>Math.abs(Tt)<1.8&&be>-1.1&&be<1.8).sort((Tt,be)=>Math.hypot(Tt[0]-N,Tt[1]-O)-Math.hypot(be[0]-N,be[1]-O))[0]||[0,.3];return pe(At[0],0,At[1])};function J(P,N,O=7){let ft=ix(F.heading,N);return F.heading+=ia(ft,-O*P,O*P),Math.abs(ft)<.12}function Z(P,N){let O=b.P;switch(P.t=(P.t||0)+N,P.type){case"wait":return P.t>(P.dur||1);case"sit":return O.sit+=(1-O.sit)*(1-Math.exp(-N*8)),O.walk=Math.max(0,O.walk-N*6),O.sit>.97&&(O.sit=1);case"face":return O.walk=Math.max(0,O.walk-N*6),J(N,P.ang??$(),5);case"walk":{let ft=pe(P.to.x-F.pos.x,0,P.to.z-F.pos.z),At=ft.length();if(O.sit>.05)return O.sit=Math.max(0,O.sit-N*5),!1;if(At<.03)return O.walk=Math.max(0,O.walk-N*8),O.walk<=.01;let Tt=J(N,Math.atan2(ft.x,ft.z),8),be=(P.run?1.7:.85)*(Tt?1:.25)*Math.min(1,At/.12+.3);return F.pos.addScaledVector(ft.normalize(),Math.min(At,be*N)),O.walk=Math.min(1,O.walk+N*6),O.walkPh+=N*(P.run?16:10),!1}case"jump":{if(P.phase||(P.phase="turn",P.from=F.pos.clone()),P.phase==="turn")return O.sit=Math.max(0,O.sit-N*5),O.walk=Math.max(0,O.walk-N*6),J(N,Math.atan2(P.to.x-F.pos.x,P.to.z-F.pos.z),9)&&O.sit<.05&&(P.phase="crouch",P.t=0,P.from=F.pos.clone()),!1;if(P.phase==="crouch"){if(O.crouch=sa.out(Math.min(1,P.t/.17)),P.t>=.17){P.phase="air",P.t=0;let ft=P.from.distanceTo(P.to);P.dur=.36+ft*.12,P.ctrl=P.from.clone().lerp(P.to,.5),P.ctrl.y=Math.max(P.from.y,P.to.y)+.32+ft*.1,n.tone(380,.12,"sine",.06,0,620)}return!1}if(P.phase==="air"){let ft=Math.min(1,P.t/P.dur),At=ft,Tt=1-At;return F.pos.set(Tt*Tt*P.from.x+2*Tt*At*P.ctrl.x+At*At*P.to.x,Tt*Tt*P.from.y+2*Tt*At*P.ctrl.y+At*At*P.to.y,Tt*Tt*P.from.z+2*Tt*At*P.ctrl.z+At*At*P.to.z),O.crouch=Math.max(0,O.crouch-N*10),O.stretch=Math.sin(ft*Math.PI)*.9,O.air=Math.sin(ft*Math.PI),b.rig.rotation.x=(ft-.5)*.6*Math.sign(P.to.y-P.from.y||1)*-1,ft>=1&&(P.phase="land",P.t=0,F.spot=P.spot,F.pos.copy(P.to),O.stretch=0,O.air=0,b.rig.rotation.x=0,n.thud(),e("spot",F.spot)),!1}if(P.phase==="land"){let ft=Math.min(1,P.t/.26);return O.crouch=Math.sin(ft*Math.PI)*.8*(1-ft*.5),ft>=1&&!(O.crouch=0)}return!0}case"pounce":{if(P.phase||(P.phase="aim",P.from=F.pos.clone()),P.phase==="aim")return O.sit=Math.max(0,O.sit-N*6),J(N,Math.atan2(P.to.x-F.pos.x,P.to.z-F.pos.z),10),O.crouch=Math.min(1,O.crouch+N*3),b.P.tailAmp=1.6,b.P.tailSpeed=5,P.t>.55&&(P.phase="air",P.t=0,P.from=F.pos.clone()),!1;if(P.phase==="air"){let ft=Math.min(1,P.t/.32);return F.pos.lerpVectors(P.from,P.to,ft),F.pos.y=Math.sin(ft*Math.PI)*.22,O.crouch=0,O.stretch=Math.sin(ft*Math.PI),O.air=Math.sin(ft*Math.PI),ft>=1&&(F.pos.y=0,O.stretch=0,O.air=0,P.phase="land",P.t=0,n.thud(),P.onLand&&P.onLand()),!1}if(P.phase==="land"){let ft=Math.min(1,P.t/.3);return O.crouch=Math.sin(ft*Math.PI)*.7,ft>=1?(O.crouch=0,b.P.tailAmp=.4,b.P.tailSpeed=1.6,!0):!1}return!0}case"eat":{O.sit=Math.max(0,O.sit-N*4),J(N,Math.atan2(Nt.x-F.pos.x,Nt.z-F.pos.z),6);let ft=Math.max(0,Math.sin(P.t*6));return O.eat=.55+ft*.45,Math.floor(P.t*3)!==P.lastC&&(P.lastC=Math.floor(P.t*3),n.crunch(),rt()),P.t>3.4?(O.eat=0,e("fed"),!0):!1}case"lick":return O.happy=1,O.mouth=.3+.2*Math.sin(P.t*14),P.t>1.2?(O.mouth=0,O.happy=0,!0):!1;case"call":return P.fn&&P.fn(),!0}return!0}function pt(P){!F.cur&&F.queue.length&&(F.cur=F.queue.shift()),F.cur?(Z(F.cur,P)&&(F.cur=null),F.idleT=0):(F.idleT+=P,b.P.walk=Math.max(0,b.P.walk-P*6),F.idleT>22&&!dt.on&&Math.random()<P*.15&&nt()),b.group.position.copy(F.pos),b.group.rotation.y=F.heading}function nt(){let P=["sofa","box","floor","table","floor"],N=P[Math.floor(Math.random()*P.length)];N===F.spot&&N!=="floor"||D(N,N==="floor"?Y(pe(Math.random()*2.4-1.2,0,Math.random()*1.6-.2)):null)}let Q={pointer:pe(),pointerT:-10,idle:pe(),idleT:0},it=0;function Dt(P){let N=ne.find(O=>O.speed>.06||O.air);return N?N.mesh.position:dt.on&&dt.feather.visible?dt.feather.position:P-Q.pointerT<2.6?Q.pointer:tt.visible&&F.cur&&F.cur.type!=="eat"?Nt:F.cur&&(F.cur.type==="walk"||F.cur.type==="jump")?F.cur.to.clone().setY((F.cur.to.y||0)+.3):(P>Q.idleT&&(Q.idleT=P+2.5+Math.random()*3,Q.idle.copy(Math.random()<.6?o.position:pe(Math.random()*3-1.5,Math.random()*1.5+.3,Math.random()*3-1.5))),Q.idle)}let Nt=pe(.25,0,1.25),tt=new Ke;tt.position.copy(Nt),tt.visible=!1,a.add(tt);{let P=[[0,0],[.14,0],[.17,.02],[.19,.08],[.2,.085],[.17,.085],[.15,.03],[0,.03]].map(([ft,At])=>new vt(ft,At));T(new xn(P,40),C("#FF6FA8",{roughness:.35}),0,0,0,tt);let N=ea("fish"),O=T(new Ae(.09,.09),new tn({map:N,transparent:!0}),0,.05,.172,tt);O.rotation.x=-.25,O.castShadow=!1}let Mt=[],Lt=["#B26B3A","#C98552","#9C5A2E"];for(let P=0;P<16;P++){let N=P*2.4,O=.03+P%5*.023,ft=T(qt(.022,8,6),C(Lt[P%3]),Math.cos(N)*O,.045+P%3*.012,Math.sin(N)*O,tt);ft.scale.y=.7,Mt.push(ft)}let zt=null;function rt(){let P=Mt.find(N=>N.visible);P&&(P.visible=!1)}function Yt(){if(F.cur&&F.cur.type==="eat")return;Mt.forEach(N=>N.visible=!0),tt.visible=!0,zt={t:0,dir:1},n.pop(),n.tone(1100,.06,"square",.03,.15),n.tone(1300,.06,"square",.03,.22),L("fish",Nt.clone().setY(.2),3,{spread:.3,size:.12});let P=Nt.clone().add(pe(-.36,0,-.08));dt.set(!1),D("floor",P,[{type:"eat"},{type:"lick"},{type:"call",fn:()=>{L("heart",F.pos.clone().setY(.6),4,{stagger:.12}),n.meow("happy"),setTimeout(()=>{zt={t:0,dir:-1}},900)}},{type:"face"},{type:"sit"}]),setTimeout(()=>ee("short"),250)}let ne=[],Jt=new fi({roughness:1});function oe(){if(ne.length>=3){let At=ne.shift();At.dying=0,Qt.push(At)}let P=v.yarnCols[Math.floor(Math.random()*v.yarnCols.length)],N=.085,ft={mesh:T(qt(N,24,16),C("#fff",{map:Zs(P),roughness:1}),-1.58,.42,-.42,a),r:N,vel:pe(1.4+Math.random()*.9,1.5,.5+Math.random()*1.1),air:!0,speed:0,col:P,pts:[pe(-1.55,.36,-.42)],trail:null,born:performance.now()};ne.push(ft),n.boing(),Zt(v.bucket,.5),e("wool"),(F.spot==="floor"||F.spot==="box")&&setTimeout(()=>{b.P.tailAmp=1.4,b.P.tailSpeed=4},200)}let Qt=[];function ut(P){for(let N of ne){let O=N.mesh.position,ft=N.vel;if(N.air&&(ft.y-=9.8*P),O.addScaledVector(ft,P),O.y<=N.r&&(O.y=N.r,N.air&&(Math.abs(ft.y)>.6?(ft.y=-ft.y*.38,n.tone(140,.06,"sine",.08)):(ft.y=0,N.air=!1))),!N.air){let Tt=Math.hypot(ft.x,ft.z),be=Math.max(0,Tt-.65*P);Tt>0&&(ft.x*=be/Tt,ft.z*=be/Tt)}if(O.x<-1.95+N.r&&(O.x=-1.95+N.r,ft.x=Math.abs(ft.x)*.6),O.x>1.95-N.r&&(O.x=1.95-N.r,ft.x=-Math.abs(ft.x)*.6),O.z<-1.95+N.r&&(O.z=-1.95+N.r,ft.z=Math.abs(ft.z)*.6),O.z>1.95-N.r&&(O.z=1.95-N.r,ft.z=-Math.abs(ft.z)*.6),O.y<.5){let Tt=Gf(O.x,O.z,N.r*.6);if(Tt&&!(Tt[0]<-1.8&&Tt[1]>-.8&&Tt[3]<0&&performance.now()-N.born<600)){let be=Math.min(O.x-Tt[0],Tt[2]-O.x),Le=Math.min(O.z-Tt[1],Tt[3]-O.z);be<Le?(ft.x=(O.x-(Tt[0]+Tt[2])/2>0?1:-1)*Math.abs(ft.x)*.6,O.x+=Math.sign(ft.x)*.02):(ft.z=(O.z-(Tt[1]+Tt[3])/2>0?1:-1)*Math.abs(ft.z)*.6,O.z+=Math.sign(ft.z)*.02)}}if(N.speed=Math.hypot(ft.x,ft.z),N.speed>.001){let Tt=pe(ft.z,0,-ft.x).normalize();N.mesh.rotateOnWorldAxis(Tt,N.speed*P/N.r)}if(N.pts[N.pts.length-1].distanceTo(O)>.06&&N.pts.length<160&&(N.pts.push(pe(O.x,N.air?O.y:.008,O.z)),N.dirty=(N.dirty||0)+1),(N.dirty>3||N.dirty&&N.speed<.05)&&(N.dirty=0,N.trail&&(N.trail.geometry.dispose(),a.remove(N.trail)),N.pts.length>2)){let Tt=new Ri(N.pts),be=Jt.clone();be.color.set(N.col),N.trail=new _n(new Ur(Tt,N.pts.length*3,.007,5,!1),be),N.trail.castShadow=!0,a.add(N.trail)}if(!N.air&&N.speed<.05&&!N.batted&&!F.cur&&!F.queue.length&&(F.spot==="floor"||F.spot==="box")&&performance.now()-N.born>2200&&(N.batted=!0,Math.random()<.7)){let Tt=Y(O.clone().add(pe(-.32,0,-.1)));D("floor",Tt,[{type:"pounce",to:pe(O.x-.12,0,O.z-.04),onLand:()=>{N.vel.set(.8+Math.random(),.9,(Math.random()-.5)*1.6),N.air=!0,N.batted=!1,N.born=performance.now(),n.meow("short"),e("bat")}},{type:"face"},{type:"sit"}])}}for(let N=Qt.length-1;N>=0;N--){let O=Qt[N];O.dying+=P;let ft=Math.max(.001,1-O.dying*3);O.mesh.scale.setScalar(ft),O.trail&&(O.trail.material.opacity=ft,O.trail.material.transparent=!0),ft<=.001&&(a.remove(O.mesh),O.trail&&a.remove(O.trail),Qt.splice(N,1))}}let dt={on:!1,feather:new Ke,target:pe(.2,.3,.6),lastPounce:0,set:null};{let P=dt.feather;a.add(P),P.visible=!1,P.scale.setScalar(1.5);let N=T(wt(.008,.008,.6,8),C("#C98B5B"),0,.3,0,P);N.castShadow=!1,P.userData.stick=N;let O=new Ke;P.add(O),P.userData.tip=O,["#FF6FA8","#FFC93C","#3BA8F5","#9B7BF7"].forEach((ft,At)=>{let Tt=T(qt(.05,12,8),C(ft,{roughness:.9}),Math.cos(At*1.6)*.03,-.06-At*.025,Math.sin(At*1.6)*.03,O);Tt.scale.set(.45,1.6,.18),Tt.rotation.z=(At-1.5)*.4}),T(qt(.025),C("#FFFFFF"),0,0,0,O)}let gt=new Ji(new Ge().setFromPoints([pe(),pe()]),new wi({color:"#7A5A44"}));a.add(gt),gt.visible=!1,dt.set=P=>{dt.on=P,dt.feather.visible=P,gt.visible=P,P&&(dt.target.set(F.pos.x+.5,.25,F.pos.z+.4),F.spot!=="floor"&&D("floor",Y(pe(.1,0,.5))),n.sparkle()),e("play",P)};function Rt(P,N){if(!dt.on)return;let O=dt.feather;O.position.lerp(dt.target,1-Math.exp(-P*10)),O.userData.tip.position.set(Math.sin(N*.004)*.02,0,Math.cos(N*.005)*.02),O.userData.tip.rotation.z=Math.sin(N*.006)*.4;let ft=O.position.clone().add(pe(0,.62,.15));if(O.userData.stick.position.set(0,.3,.07),O.userData.stick.rotation.x=.25,gt.geometry.setFromPoints([O.position.clone().add(pe(0,.6,.15)),O.position.clone()]),F.spot!=="floor")return;let At=Math.hypot(O.position.x-F.pos.x,O.position.z-F.pos.z);if(!F.cur&&!F.queue.length){if(At<.5&&N-dt.lastPounce>1200)dt.lastPounce=N,F.queue=[{type:"pounce",to:Y(pe(O.position.x-Math.sin(F.heading)*.12,0,O.position.z-Math.cos(F.heading)*.12)),onLand:()=>{L("star",O.position.clone().setY(.3),3,{spread:.25,size:.1}),Math.random()<.5&&ee("happy"),e("caught")}}];else if(At>.45){let Tt=Y(pe(O.position.x-(O.position.x-F.pos.x)/At*.36,0,O.position.z-(O.position.z-F.pos.z)/At*.36));F.queue=[{type:"walk",to:Tt,run:At>1}]}}else if(F.cur&&F.cur.type==="walk"){let Tt=Y(pe(O.position.x-(O.position.x-F.pos.x)/Math.max(At,.01)*.36,0,O.position.z-(O.position.z-F.pos.z)/Math.max(At,.01)*.36));F.cur.to.copy(Tt)}}function Ct(){n.musicOn?(n.stopMusic(),v.radioDial.material.emissiveIntensity=0,e("radio",!1)):(n.startMusic(),v.radioDial.material.emissiveIntensity=1.2,e("radio",!0),L("note",v.radioTop,2,{spread:.2,size:.12})),n.click()}let te=-1;function kt(P){let N=n.beat(),O=v.radioBody;if(!N){O.scale.lerp(pe(1,1,1),1-Math.exp(-P*10)),O.rotation.z*=.9,v.antenna.rotation.z=-.35,b.P.musicBob*=.9;return}let ft=Math.pow(1-N.p,3);O.scale.set(1+ft*.07,1-ft*.06+Math.max(0,Math.sin(N.p*Math.PI))*.04,1+ft*.07),O.position.y=Math.max(0,Math.sin(N.p*Math.PI))*.025*(N.i%2?1:.5),O.rotation.z=Math.sin((N.i+N.p)*Math.PI)*.05,v.antenna.rotation.z=-.35+Math.sin((N.i+N.p)*Math.PI*2)*.18,b.P.musicBob=Math.sin((N.i+N.p)*Math.PI),N.i!==te&&(te=N.i,N.i%2===0&&L(Math.random()<.5?"note":"note2",v.radioTop,1,{spread:.15,size:.11,up:.45,life:2}))}let jt=[];function Zt(P,N=1){P&&(P.userData.base=P.userData.base||{s:P.scale.clone(),r:P.rotation.clone()},jt.push({obj:P,t:0,amp:N}))}function fe(P){for(let N=jt.length-1;N>=0;N--){let O=jt[N];O.t+=P;let ft=O.t/.6,At=O.obj.userData.base;if(ft>=1){O.obj.scale.copy(At.s),O.obj.rotation.copy(At.r),jt.splice(N,1);continue}let Tt=Math.sin(ft*Math.PI*3)*(1-ft)*O.amp;O.obj.scale.set(At.s.x*(1+Tt*.06),At.s.y*(1-Tt*.06),At.s.z*(1+Tt*.06)),O.obj.rotation.z=At.r.z+Tt*.04}}let H={};function Me(P,N=1.5){if(!(P in b.P))if(P==="love"||P==="wave")P="happy";else if(P==="surprise"||P==="curious"){b.P.earFlick=1,b.P.tRoll=P==="curious"?.25:0,setTimeout(()=>{b.P.tRoll=0},N*1e3);return}else return;b.P[P]=1,clearTimeout(H[P]),(P==="love"||P==="surprise")&&(b.P.sad=0),P==="sad"&&(b.P.love=0,b.P.happy=0),H[P]=setTimeout(()=>{b.P[P]=0},N*1e3)}function ee(P="normal"){let N=n.meow(P),O=b.P,ft=performance.now(),At=()=>{let Tt=(performance.now()-ft)/1e3/N;if(Tt>=1){O.mouth=0,O.tPitch=0;return}O.mouth=Math.sin(Math.min(1,Tt*1.2)*Math.PI)*.95,requestAnimationFrame(At)};return At(),O.earFlick=1,O.tRoll=(Math.random()-.5)*.3,setTimeout(()=>{O.tRoll=0},700),e("meow",P),N}function Se(){let P=performance.now();P-F.lastPet<900||(F.lastPet=P,b.P.happy=1,Me("love",1.8),n.purr(1.6),L("heart",F.pos.clone().setY(F.pos.y+.7),2,{stagger:.15}),b.P.tailAmp=.9,setTimeout(()=>{b.P.happy=0,b.P.tailAmp=.4},1500),e("pet"))}let St=new ts,ve=new vt,lt=new gn(pe(0,0,1),-.2),_t=new gn(pe(0,1,0),-.25),w=P=>{let N=r.getBoundingClientRect();ve.set((P.clientX-N.left)/N.width*2-1,-((P.clientY-N.top)/N.height)*2+1),St.setFromCamera(ve,o)},M=()=>[b.group,...ne.map(P=>P.mesh),...v.pick];function q(P){w(P);let N=St.intersectObjects(M(),!0);for(let O of N){let ft=O.object;if(ft===dt.feather)continue;let At=ne.find(Tt=>Tt.mesh===ft);if(At)return{kind:"ball",ball:At,point:O.point};for(;ft&&!ft.userData.pick;)ft=ft.parent;if(ft)return{kind:ft.userData.pick,obj:ft,point:O.point}}return null}let ht=null,ct=!1,Et=P=>{w(P);let N=St.intersectObjects(v.pick,!0);if(N[0]?Q.pointer.copy(N[0].point):St.ray.intersectPlane(lt,Q.pointer),Q.pointerT=performance.now()/1e3,st.tx=ve.x,st.ty=ve.y,dt.on){let O=pe();St.ray.intersectPlane(_t,O)&&dt.target.set(ia(O.x,-1.8,1.8),.25,ia(O.z,-1,1.85))}ht&&ht.kind==="cat"&&Math.hypot(P.clientX-ht.x,P.clientY-ht.y)>18&&(ct=!0,Se())},B=P=>{n.c,r.setPointerCapture&&r.setPointerCapture(P.pointerId);let N=q(P);ht={x:P.clientX,y:P.clientY,kind:N&&N.kind,h:N},ct=!1,Et(P)},z=P=>{if(!ht)return;let N=ht.h,O=Math.hypot(P.clientX-ht.x,P.clientY-ht.y)>14;ht=null,!(O||!N)&&V(N)};function V(P){let N=P.kind;if(e("tap",N),N==="cat"){ct||(ee(Math.random()<.2?"long":"normal"),L("heart",F.pos.clone().setY(F.pos.y+.7),1));return}if(N==="ball"){let O=P.ball;O.vel.set((Math.random()-.5)*2.4,1.2,(Math.random()-.5)*2.4),O.air=!0,O.born=performance.now(),O.batted=!1,n.boing();return}if(!(dt.on&&N==="floor")){if(N==="sofa"||N==="table"||N==="books"||N==="box"){if(Zt(P.obj,.4),F.spot===N&&!F.cur){ee("short");return}dt.set(!1),D(N);return}if(N==="floor"){dt.set(!1),D("floor",Y(P.point));return}if(N==="radio"){Zt(v.radio,.8),Ct();return}if(N==="wool"){oe();return}if(N==="window"){let O=["day","evening","night"];A(O[(O.indexOf(x)+1)%3]),n.chime(),e("sky",x);return}if(N==="clock"){Zt(v.clock,1),n.chime(),e("clock",new Date);return}if(N==="lamp"){Zt(v.lamp,.6);let O=p.intensity<.5;p.intensity=O?2.4:0,v.shadeM.emissiveIntensity=O?.9:0,n.click();return}if(N==="frame"||N==="plant"){Zt(P.obj,1),n.tone(700,.08,"triangle",.06),e(N);return}}}r.addEventListener("pointermove",Et),r.addEventListener("pointerdown",B),r.addEventListener("pointerup",z),r.addEventListener("pointercancel",()=>{ht=null});let st={x:0,y:0,tx:0,ty:0},I=[pe(1.88,0,-1.6),pe(1.7,.3,1.5),pe(-1.45,0,1.3),pe(-1.95,2.45,-.9),pe(-.45,2.5,-2),pe(1.7,2.2,-2)],W=1,K=1;function yt(P){o.position.copy(f).addScaledVector(h,P),o.position.x+=st.x*.35,o.position.y+=st.y*.2,o.lookAt(f),o.updateMatrixWorld()}function xt(){let P=i.getBoundingClientRect();W=Math.max(1,P.width),K=Math.max(1,P.height),s.setSize(W,K,!1),o.aspect=W/K,o.updateProjectionMatrix();let N=t.pad||{top:.12,bottom:.2},O=3,ft=40;for(let Oi=0;Oi<28;Oi++){let Cn=(O+ft)/2;yt(Cn);let tr=!0;for(let aa of I){let ti=aa.clone().project(o);if(Math.abs(ti.x)>.98||ti.y>1-N.top*2+0||ti.y<-1+N.bottom*2){tr=!1;break}}tr?ft=Cn:O=Cn}d=ft*(t.zoom||1),yt(d);let At=1,Tt=-1;for(let Oi of I){let Cn=Oi.clone().project(o);At=Math.min(At,Cn.y),Tt=Math.max(Tt,Cn.y)}let be=(1-N.top*2+(-1+N.bottom*2))/2,Le=(At+Tt)/2,jn=Math.tan(o.fov*Math.PI/360)*d,ra=new k(0,1,0).applyQuaternion(o.quaternion);return f.addScaledVector(ra,(Le-be)*jn),bt}let bt=0;function Ut(){for(bt=0;bt<3;bt++)xt()}let ie=new ResizeObserver(()=>Ut());ie.observe(i),Ut();let mt=!0,Gt=0,ae=performance.now();function Pt(){if(!mt)return;if(!i.isConnected){ce();return}if(Gt=requestAnimationFrame(Pt),document.hidden)return;let P=performance.now(),N=Math.min(.05,(P-ae)/1e3),O=P/1e3;if(ae=P,u=Math.min(1,u+N/1.4),st.x+=(st.tx-st.x)*(1-Math.exp(-N*2)),st.y+=(st.ty-st.y)*(1-Math.exp(-N*2)),yt(d*(1+(1-sa.out(u))*.35)),t.debugView){let At=t.debugView(F,b);o.position.copy(At.p),o.lookAt(At.t.x,At.t.y,At.t.z)}if(pt(N),ut(N),Rt(N,P),kt(N),fe(N),G(N),b.update(N,Dt(O)),zt){zt.t+=N;let At=Math.min(1,zt.t/.45),Tt=zt.dir>0?sa.back(At):1-sa.out(At);tt.scale.setScalar(Math.max(.001,Tt)),At>=1&&(zt.dir<0&&(tt.visible=!1),zt=null)}if(it+=N,it>.25){it=0;let At=new Date,Tt=At.getSeconds(),be=At.getMinutes()+Tt/60,Le=At.getHours()%12+be/60;v.hands.s.rotation.z=-Tt/60*Math.PI*2,v.hands.m.rotation.z=-be/60*Math.PI*2,v.hands.h.rotation.z=-Le/12*Math.PI*2}v.clouds.material.map.offset.x=O*.012%1,v.curtains.forEach((At,Tt)=>At.rotation.y=Math.sin(O*.8+Tt)*.03),v.leaves.forEach((At,Tt)=>At.rotation.z=Math.sin(O*1.1+Tt)*.03);let ft=x==="night"&&F.idleT>30&&!n.musicOn;b.P.sleep+=((ft?1:0)-b.P.sleep)*(1-Math.exp(-N*1.5)),!ft&&!F.cur&&F.idleT>6&&Math.random()<N*.04&&Me(Math.random()<.5?"curious":"wave",1.4),ft&&Math.random()<N*.7&&L("zz",F.pos.clone().setY(F.pos.y+.7),1,{size:.1,up:.3,life:2.2}),s.render(a,o)}Pt();function ce(){if(mt){mt=!1,cancelAnimationFrame(Gt),ie.disconnect(),n.dispose();try{n.ctx&&n.ctx.close()}catch{}a.traverse(P=>{P.geometry&&P.geometry.dispose(),P.material&&(Array.isArray(P.material)?P.material:[P.material]).forEach(N=>{N.map&&N.map.dispose(),N.dispose()})}),s.dispose();try{s.forceContextLoss()}catch{}r.remove()}}return{destroy:ce,meow:ee,feed:Yt,dropWool:oe,toggleRadio:Ct,pet:Se,setPlay:P=>dt.set(P??!dt.on),get playing(){return dt.on},goTo:P=>D(P),setTalking:P=>{b.P.talk=!!P,P||(b.P.mouth=0)},setListening:P=>{b.P.listen=P?1:0,b.P.earFlick=1},react:P=>{let N=F.pos.clone().setY(F.pos.y+.75);P==="happy"?(b.P.happy=1,L("heart",N,3,{stagger:.1}),setTimeout(()=>b.P.happy=0,1200)):P==="star"?(L("star",N,5,{spread:.4,stagger:.06}),n.sparkle()):P==="think"?(L("q",N,1,{size:.16,up:.25,life:1.6}),Me("curious",1.6)):P==="love"?(Me("love",2.2),L("heart",N,4,{stagger:.12}),n.purr(1.4)):P==="surprised"?(Me("surprise",1.1),b.P.earFlick=1):P==="sad"?Me("sad",2.4):P==="curious"?Me("curious",2):P==="laugh"?(b.P.happy=1,b.P.tailAmp=1,setTimeout(()=>{b.P.happy=0,b.P.tailAmp=.4},1400),L("note",N,2,{stagger:.15})):P==="wave"&&Me("wave",1.6)},expr:(P,N)=>Me(P,N),setSound:P=>{n.on=!!P,P||n.stopMusic()},get radioOn(){return n.musicOn},get spot(){return F.spot},get sky(){return x},audio:n}}export{Ks as HOUSE_ROOMS,PM as mountCatRoom,ex as mountHousePath};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
