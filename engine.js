(()=>{var Lu=0,Hc=1,Fu=2;var Ii=1,Uu=2,pr=3,qn=0,Kt=1,_t=2,ui=0,fs=1,pa=2,Vc=3,Gc=4,Nu=5;var Wi=100,Ou=101,Bu=102,zu=103,ku=104,Hu=200,Vu=201,Gu=202,Wu=203,oo=204,lo=205,Xu=206,qu=207,Yu=208,Zu=209,$u=210,Ju=211,Ku=212,ju=213,Qu=214,co=0,ho=1,uo=2,ds=3,fo=4,po=5,mo=6,go=7,Wc=0,ef=1,tf=2,Jn=0,Xc=1,qc=2,Yc=3,xs=4,Zc=5,$c=6,Jc=7,Ac="attached",nf="detached",Kc=300,Ki=301,_s=302,qo=303,Yo=304,ma=306,ai=1e3,ri=1001,xo=1002,sn=1003,sf=1004;var ga=1005;var cn=1006,Zo=1007;var ji=1008;var Mn=1009,jc=1010,Qc=1011,mr=1012,$o=1013,Kn=1014,Pn=1015,fi=1016,Jo=1017,Ko=1018,gr=1020,eh=35902,th=35899,nh=1021,ih=1022,Dn=1023,oi=1026,Qi=1027,jo=1028,Qo=1029,vs=1030,el=1031;var tl=1033,xa=33776,_a=33777,va=33778,ya=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,ul=37490,fl=37491,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,_l=37813,vl=37814,yl=37815,Ml=37816,bl=37817,Sl=37818,wl=37819,El=37820,Tl=37821,Al=36492,Cl=36494,Rl=36495,Il=36283,Pl=36284,Dl=36285,Ll=36286;var Br=2300,_o=2301,ro=2302,Cc=2303,Rc=2400,Ic=2401,Pc=2402;var rf=3200;var sh=0,af=1,jn="",Vt="srgb",ps="srgb-linear",zr="linear",St="srgb";var hs=7680;var Dc=519,of=512,lf=513,cf=514,Fl=515,hf=516,uf=517,Ul=518,ff=519,Lc=35044;var rh="300 es",Xn=2e3,Ks=2001;function Od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=js("canvas");return i.style.display="block",i}var jh={},Qs=null;function ah(...i){let e="THREE."+i.shift();Qs?Qs("log",e,...i):console.log(e,...i)}function pf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=pf(i);let e="THREE."+i.shift();if(Qs)Qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=pf(i);let e="THREE."+i.shift();if(Qs)Qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kr(...i){let e=i.join(" ");e in jh||(jh[e]=!0,Je(...i))}function mf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gf={[co]:ho,[uo]:mo,[fo]:go,[ds]:po,[ho]:co,[mo]:uo,[go]:fo,[po]:ds},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,Fr=Math.PI/180,er=180/Math.PI;function es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function oh(i,e){return(i%e+e)%e}function zd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function kd(i,e,t){return i!==e?(t-i)/(e-i):0}function Ur(i,e,t){return(1-t)*i+t*e}function Hd(i,e,t,n){return Ur(i,e,1-Math.exp(-t*n))}function Vd(i,e=1){return e-Math.abs(oh(i,e*2)-e)}function Gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qd(i,e){return i+Math.random()*(e-i)}function Yd(i){return i*(.5-Math.random())}function Zd(i){i!==void 0&&(Qh=i);let e=Qh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $d(i){return i*Fr}function Jd(i){return i*er}function Kd(i){return(i&i-1)===0&&i!==0}function jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ep(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $s(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var hn={DEG2RAD:Fr,RAD2DEG:er,generateUUID:es,clamp:ct,euclideanModulo:oh,mapLinear:zd,inverseLerp:kd,lerp:Ur,damp:Hd,pingpong:Vd,smoothstep:Gd,smootherstep:Wd,randInt:Xd,randFloat:qd,randFloatSpread:Yd,seededRandom:Zd,degToRad:$d,radToDeg:Jd,isPowerOfTwo:Kd,ceilPowerOfTwo:jd,floorPowerOfTwo:Qd,setQuaternionFromProperEuler:ep,normalize:vn,denormalize:$s},ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),x=Math.sin(_);m=Math.sin(m*_)/x,o=Math.sin(o*_)/x,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+v*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new P,eu=new Gt,lt=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],_=s[1],x=s[4],y=s[7],E=s[2],w=s[5],C=s[8];return r[0]=a*v+o*_+l*E,r[3]=a*g+o*x+l*w,r[6]=a*m+o*y+l*C,r[1]=c*v+h*_+f*E,r[4]=c*g+h*x+f*w,r[7]=c*m+h*y+f*C,r[2]=u*v+d*_+p*E,r[5]=u*g+d*x+p*w,r[8]=u*m+d*y+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tc.makeScale(e,t)),this}rotate(e){return this.premultiply(tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tc=new lt,tu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return kr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return kr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var gt=tp();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Us===void 0&&(Us=js("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},np=0,tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nc(s[a].image)):r.push(nc(s[a]))}else r=nc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var ip=0,ic=new P,mn=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=cn,a=ji,o=Dn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=es(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ic).x}get height(){return this.source.getSize(ic).y}get depth(){return this.source.getSize(ic).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Kc;mn.DEFAULT_ANISOTROPY=1;var Pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(d+1)/2,E=(m+1)/2,w=(h+u)/4,C=(f+v)/4,M=(p+g)/4;return x>y&&x>E?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=C/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new mn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var et=class i{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,p,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,v,g)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,rp)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Oi.crossVectors(n,En),Oi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Oi.crossVectors(n,En)),Oi.normalize(),Da.crossVectors(En,Oi),s[0]=Oi.x,s[4]=Da.x,s[8]=En.x,s[1]=Oi.y,s[5]=Da.y,s[9]=En.y,s[2]=Oi.z,s[6]=Da.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],x=n[7],y=n[11],E=n[15],w=s[0],C=s[4],M=s[8],S=s[12],D=s[1],I=s[5],O=s[9],z=s[13],G=s[2],U=s[6],N=s[10],F=s[14],V=s[3],W=s[7],K=s[11],te=s[15];return r[0]=a*w+o*D+l*G+c*V,r[4]=a*C+o*I+l*U+c*W,r[8]=a*M+o*O+l*N+c*K,r[12]=a*S+o*z+l*F+c*te,r[1]=h*w+f*D+u*G+d*V,r[5]=h*C+f*I+u*U+d*W,r[9]=h*M+f*O+u*N+d*K,r[13]=h*S+f*z+u*F+d*te,r[2]=p*w+v*D+g*G+m*V,r[6]=p*C+v*I+g*U+m*W,r[10]=p*M+v*O+g*N+m*K,r[14]=p*S+v*z+g*F+m*te,r[3]=_*w+x*D+y*G+E*V,r[7]=_*C+x*I+y*U+E*W,r[11]=_*M+x*O+y*N+E*K,r[15]=_*S+x*z+y*F+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],_=l*d-c*u,x=o*d-c*f,y=o*u-l*f,E=a*d-c*h,w=a*u-l*h,C=a*f-o*h;return t*(v*_-g*x+m*y)-n*(p*_-g*E+m*w)+s*(p*x-v*E+m*C)-r*(p*y-v*w+g*C)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=t*o-n*a,x=t*l-s*a,y=t*c-r*a,E=n*l-s*o,w=n*c-r*o,C=s*c-r*l,M=h*v-f*p,S=h*g-u*p,D=h*m-d*p,I=f*g-u*v,O=f*m-d*v,z=u*m-d*g,G=_*z-x*O+y*I+E*D-w*S+C*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/G;return e[0]=(o*z-l*O+c*I)*U,e[1]=(s*O-n*z-r*I)*U,e[2]=(v*C-g*w+m*E)*U,e[3]=(u*w-f*C-d*E)*U,e[4]=(l*D-a*z-c*S)*U,e[5]=(t*z-s*D+r*S)*U,e[6]=(g*y-p*C-m*x)*U,e[7]=(h*C-u*y+d*x)*U,e[8]=(a*O-o*D+c*M)*U,e[9]=(n*D-t*O-r*M)*U,e[10]=(p*w-v*y+m*_)*U,e[11]=(f*y-h*w-d*_)*U,e[12]=(o*S-a*I-l*M)*U,e[13]=(t*I-n*S+s*M)*U,e[14]=(v*x-p*E-g*_)*U,e[15]=(h*E-f*x+u*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,g=a*f,m=o*f,_=l*c,x=l*h,y=l*f,E=n.x,w=n.y,C=n.z;return s[0]=(1-(v+m))*E,s[1]=(d+y)*E,s[2]=(p-x)*E,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(u+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+x)*C,s[9]=(g-_)*C,s[10]=(1-(u+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let c=1/a,h=1/o,f=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=f,Vn.elements[9]*=f,Vn.elements[10]*=f,t.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Xn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ks)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Xn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ks)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new P,Vn=new et,sp=new P(0,0,0),rp=new P(1,1,1),Oi=new P,Da=new P,En=new P,iu=new et,su=new Gt,Nt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return su.setFromEuler(this),this.setFromQuaternion(su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nt.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ap=0,ru=new P,Os=new Gt,vi=new et,La=new P,Ar=new P,op=new P,lp=new Gt,au=new P(1,0,0),ou=new P(0,1,0),lu=new P(0,0,1),cu={type:"added"},cp={type:"removed"},Bs={type:"childadded",child:null},sc={type:"childremoved",child:null},rn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Nt,n=new Gt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new lt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(au,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return ru.copy(e).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(au,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?La.copy(e):La.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Ar,La,this.up):vi.lookAt(La,Ar,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(vi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cp),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cu),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new P(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ft=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=oh(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rc(a,r,e+1/3),this.g=rc(a,r,e),this.b=rc(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return gt.workingToColorSpace(pn.copy(this),e),Math.round(ct(pn.r*255,0,255))*65536+Math.round(ct(pn.g*255,0,255))*256+Math.round(ct(pn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Vt){gt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Fa);let n=Ur(Bi.h,Fa.h,t),s=Ur(Bi.s,Fa.s,t),r=Ur(Bi.l,Fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new we;we.NAMES=xf;var Gr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nt,this.environmentIntensity=1,this.environmentRotation=new Nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new P,yi=new P,ac=new P,Mi=new P,zs=new P,ks=new P,hu=new P,oc=new P,lc=new P,cc=new P,hc=new Pt,uc=new Pt,fc=new Pt,Gi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),yi.subVectors(n,t),ac.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(yi),l=Gn.dot(ac),c=yi.dot(yi),h=yi.dot(ac),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return hc.setScalar(0),uc.setScalar(0),fc.setScalar(0),hc.fromBufferAttribute(e,t),uc.fromBufferAttribute(e,n),fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hc,r.x),a.addScaledVector(uc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),yi.subVectors(e,t),Gn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Gn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),ks.subVectors(r,n),oc.subVectors(e,n);let l=zs.dot(oc),c=ks.dot(oc);if(l<=0&&c<=0)return t.copy(n);lc.subVectors(e,s);let h=zs.dot(lc),f=ks.dot(lc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(zs,a);cc.subVectors(e,r);let d=zs.dot(cc),p=ks.dot(cc);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ks,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return hu.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(hu,o);let m=1/(g+v+u);return a=v*m,o=u*m,t.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),Na.subVectors(this.max,Cr),Hs.subVectors(e.a,Cr),Vs.subVectors(e.b,Cr),Gs.subVectors(e.c,Cr),zi.subVectors(Vs,Hs),ki.subVectors(Gs,Vs),as.subVectors(Hs,Gs);let t=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-as.z,as.y,zi.z,0,-zi.x,ki.z,0,-ki.x,as.z,0,-as.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-as.y,as.x,0];return!dc(t,Hs,Vs,Gs,Na)||(t=[1,0,0,0,1,0,0,0,1],!dc(t,Hs,Vs,Gs,Na))?!1:(Oa.crossVectors(zi,ki),t=[Oa.x,Oa.y,Oa.z],dc(t,Hs,Vs,Gs,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new P,new P,new P,new P,new P,new P,new P,new P],Wn=new P,Ua=new Yn,Hs=new P,Vs=new P,Gs=new P,zi=new P,ki=new P,as=new P,Cr=new P,Na=new P,Oa=new P,os=new P;function dc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){os.fromArray(i,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Xt=new P,Ba=new ve,up=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$s(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$s(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$s(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$s(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$s(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),n=vn(n,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lc&&(e.usage=this.usage),e}};var Wr=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},fp=new Yn,Rr=new P,pc=new P,Zn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(pc)),this.expandByPoint(Rr.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dp=0,On=new et,mc=new rn,Ws=new P,Tn=new Yn,Ir=new Yn,nn=new P,Dt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Od(e)?Xr:Wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Tn.min,Ir.min),Tn.expandByPoint(nn),nn.addVectors(Tn.max,Ir.max),Tn.expandByPoint(nn)):(Tn.expandByPoint(Ir.min),Tn.expandByPoint(Ir.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),nn.add(Ws)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let M=0;M<n.count;M++)o[M]=new P,l[M]=new P;let c=new P,h=new P,f=new P,u=new ve,d=new ve,p=new ve,v=new P,g=new P;function m(M,S,D){c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,D),u.fromBufferAttribute(r,M),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,D),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(I),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),o[M].add(v),o[S].add(v),o[D].add(v),l[M].add(g),l[S].add(g),l[D].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let M=0,S=_.length;M<S;++M){let D=_[M],I=D.start,O=D.count;for(let z=I,G=I+O;z<G;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let x=new P,y=new P,E=new P,w=new P;function C(M){E.fromBufferAttribute(s,M),w.copy(E);let S=o[M];x.copy(S),x.sub(E.multiplyScalar(E.dot(S))).normalize(),y.crossVectors(w,S);let I=y.dot(l[M])<0?-1:1;a.setXYZW(M,x.x,x.y,x.z,I)}for(let M=0,S=_.length;M<S;++M){let D=_[M],I=D.start,O=D.count;for(let z=I,G=I+O;z<G;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,f=new P;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new wt(u,h,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pp=0,li=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=es(),this.name="",this.type="Material",this.blending=fs,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=lo,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oo&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Si=new P,gc=new P,za=new P,Hi=new P,xc=new P,ka=new P,_c=new P,ir=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gc.copy(e).add(t).multiplyScalar(.5),za.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(gc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(za),o=Hi.dot(this.direction),l=-Hi.dot(za),c=Hi.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gc).addScaledVector(za,u),d}intersectSphere(e,t){Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,s,r){xc.subVectors(t,e),ka.subVectors(n,e),_c.crossVectors(xc,ka);let a=this.direction.dot(_c),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,e);let l=o*this.direction.dot(ka.crossVectors(Hi,ka));if(l<0)return null;let c=o*this.direction.dot(xc.cross(Hi));if(c<0||l+c>a)return null;let h=-o*Hi.dot(_c);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uu=new et,ls=new ir,Ha=new Zn,fu=new P,Va=new P,Ga=new P,Wa=new P,vc=new P,Xa=new P,du=new P,qa=new P,xt=class extends rn{constructor(e=new Dt,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(vc.fromBufferAttribute(f,e),a?Xa.addScaledVector(vc,h):Xa.addScaledVector(vc.sub(t),h))}t.add(Xa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(Ha.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Ha,fu)===null||ls.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(uu.copy(r).invert(),ls.copy(e.ray).applyMatrix4(uu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=x;y<E;y+=3){let w=o.getX(y),C=o.getX(y+1),M=o.getX(y+2);s=Ya(this,m,e,n,c,h,f,w,C,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),x=o.getX(g+1),y=o.getX(g+2);s=Ya(this,a,e,n,c,h,f,_,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=x;y<E;y+=3){let w=y,C=y+1,M=y+2;s=Ya(this,m,e,n,c,h,f,w,C,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,x=g+1,y=g+2;s=Ya(this,a,e,n,c,h,f,_,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function mp(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===qn,o),l===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:i}}function Ya(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Va),i.getVertexPosition(l,Ga),i.getVertexPosition(c,Wa);let h=mp(i,e,t,n,Va,Ga,Wa,du);if(h){let f=new P;Gi.getBarycoord(du,Va,Ga,Wa,f),s&&(h.uv=Gi.getInterpolatedAttribute(s,o,l,c,f,new ve)),r&&(h.uv1=Gi.getInterpolatedAttribute(r,o,l,c,f,new ve)),a&&(h.normal=Gi.getInterpolatedAttribute(a,o,l,c,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Gi.getNormal(Va,Ga,Wa,u.normal),h.face=u,h.barycoord=f}return h}var pu=new P,mu=new Pt,gu=new Pt,gp=new P,xu=new et,Za=new P,yc=new Zn,_u=new et,Mc=new ir,qr=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ac,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Yn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(s),e.ray.intersectsSphere(yc)!==!1&&(_u.copy(s).invert(),Mc.copy(e.ray).applyMatrix4(_u),!(this.boundingBox!==null&&Mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ac?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;mu.fromBufferAttribute(s.attributes.skinIndex,e),gu.fromBufferAttribute(s.attributes.skinWeight,e),pu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=gu.getComponent(r);if(a!==0){let o=mu.getComponent(r);xu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(gp.copy(pu).applyMatrix4(xu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},sr=class extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},rr=class extends mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=sn,h=sn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vu=new et,xp=new et,Yr=class i{constructor(e=[],t=[]){this.uuid=es(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:xp;vu.multiplyMatrices(o,t[r]),vu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new rr(t,e,e,Dn,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Je("Skeleton: No bone found with UUID:",r),a=new sr),this.bones.push(a),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Zr=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new et,yu=new et,$a=[],Mu=new Yn,_p=new et,Pr=new xt,Dr=new Zn,Xi=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_p)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Mu.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(Mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),Dr.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xs),yu.multiplyMatrices(n,Xs),Pr.matrixWorld=yu,Pr.raycast(e,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,jo,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bc=new P,vp=new P,yp=new lt,si=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bc.subVectors(n,t).cross(vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yp.getNormalMatrix(e),s=this.coplanarPoint(bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new Zn,Mp=new ve(.5,.5),Ja=new P,ar=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],x=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,m-p,E-_).normalize(),s[1].setComponents(c+a,d+h,m+p,E+_).normalize(),s[2].setComponents(c+o,d+f,m+v,E+x).normalize(),s[3].setComponents(c-o,d-f,m-v,E-x).normalize(),n)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,d-u,m-g,E-y).normalize();else if(s[4].setComponents(c-l,d-u,m-g,E-y).normalize(),t===Xn)s[5].setComponents(c+l,d+u,m+g,E+y).normalize();else if(t===Ks)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=Mp.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bo=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bu=new et,Fc=new ir,Ka=new Zn,ja=new P,$r=class extends rn{constructor(e=new Dt,t=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;bu.copy(s).invert(),Fc.copy(e.ray).applyMatrix4(bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,v=d;p<v;p++){let g=c.getX(p);ja.fromBufferAttribute(f,g),Su(ja,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,v=d;p<v;p++)ja.fromBufferAttribute(f,p),Su(ja,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Su(i,e,t,n,s,r,a){let o=Fc.distanceSqToPoint(i);if(o<t){let l=new P;Fc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jr=class extends mn{constructor(e=[],t=Ki,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qi=class extends mn{constructor(e,t,n=Kn,s,r,a,o=sn,l=sn,c,h=oi,f=1){if(h!==oi&&h!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},So=class extends qi{constructor(e,t=Kn,n=Ki,s,r,a=sn,o=sn,l,c=oi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kr=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bt=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2));function p(v,g,m,_,x,y,E,w,C,M,S){let D=y/C,I=E/M,O=y/2,z=E/2,G=w/2,U=C+1,N=M+1,F=0,V=0,W=new P;for(let K=0;K<N;K++){let te=K*I-z;for(let Q=0;Q<U;Q++){let me=Q*D-O;W[v]=me*_,W[g]=te*x,W[m]=G,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),f.push(Q/C),f.push(1-K/M),F+=1}}for(let K=0;K<M;K++)for(let te=0;te<C;te++){let Q=u+te+U*K,me=u+te+U*(K+1),Ye=u+(te+1)+U*(K+1),Pe=u+(te+1)+U*K;l.push(Q,me,Pe),l.push(me,Ye,Pe),V+=6}o.addGroup(d,V,S),d+=V,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},jr=class i extends Dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+r,v=s+1,g=new P,m=new P;for(let _=0;_<=p;_++){let x=0,y=0,E=0,w=0;if(_<=n){let S=_/n,D=S*Math.PI/2;y=-h-e*Math.cos(D),E=e*Math.sin(D),w=-e*Math.cos(D),x=S*f}else if(_<=n+r){let S=(_-n)/r;y=-h+S*t,E=e,w=0,x=f+S*u}else{let S=(_-n-r)/n,D=S*Math.PI/2;y=h+e*Math.sin(D),E=e*Math.cos(D),w=e*Math.sin(D),x=f+u+S*f}let C=Math.max(0,Math.min(1,x/d)),M=0;_===0?M=.5/s:_===p&&(M=-.5/s);for(let S=0;S<=s;S++){let D=S/s,I=D*Math.PI*2,O=Math.sin(I),z=Math.cos(I);m.x=-E*z,m.y=y,m.z=E*O,o.push(m.x,m.y,m.z),g.set(-E*z,w,E*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(D+M,C)}if(_>0){let S=(_-1)*v;for(let D=0;D<s;D++){let I=S+D,O=S+D+1,z=_*v+D,G=_*v+D+1;a.push(I,O,z),a.push(O,G,z)}}}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var It=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function _(){let y=new P,E=new P,w=0,C=(t-e)/n;for(let M=0;M<=r;M++){let S=[],D=M/r,I=D*(t-e)+e;for(let O=0;O<=s;O++){let z=O/s,G=z*l+o,U=Math.sin(G),N=Math.cos(G);E.x=I*U,E.y=-D*n+g,E.z=I*N,f.push(E.x,E.y,E.z),y.set(U,C,N).normalize(),u.push(y.x,y.y,y.z),d.push(z,1-D),S.push(p++)}v.push(S)}for(let M=0;M<s;M++)for(let S=0;S<r;S++){let D=v[S][M],I=v[S+1][M],O=v[S+1][M+1],z=v[S][M+1];(e>0||S!==0)&&(h.push(D,I,z),w+=3),(t>0||S!==r-1)&&(h.push(I,O,z),w+=3)}c.addGroup(m,w,0),m+=w}function x(y){let E=p,w=new ve,C=new P,M=0,S=y===!0?e:t,D=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,g*D,0),u.push(0,D,0),d.push(.5,.5),p++;let I=p;for(let O=0;O<=s;O++){let G=O/s*l+o,U=Math.cos(G),N=Math.sin(G);C.x=S*N,C.y=g*D,C.z=S*U,f.push(C.x,C.y,C.z),u.push(0,D,0),w.x=U*.5+.5,w.y=N*.5*D+.5,d.push(w.x,w.y),p++}for(let O=0;O<s;O++){let z=E+O,G=I+O;y===!0?h.push(G,G+1,z):h.push(G+1,G,z),M+=3}c.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class i extends It{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wo=class i extends Dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new P,y=new P,E=new P;for(let w=0;w<t.length;w+=3)d(t[w+0],x),d(t[w+1],y),d(t[w+2],E),l(x,y,E,_)}function l(_,x,y,E){let w=E+1,C=[];for(let M=0;M<=w;M++){C[M]=[];let S=_.clone().lerp(y,M/w),D=x.clone().lerp(y,M/w),I=w-M;for(let O=0;O<=I;O++)O===0&&M===w?C[M][O]=S:C[M][O]=S.clone().lerp(D,O/I)}for(let M=0;M<w;M++)for(let S=0;S<2*(w-M)-1;S++){let D=Math.floor(S/2);S%2===0?(u(C[M][D+1]),u(C[M+1][D]),u(C[M][D])):(u(C[M][D+1]),u(C[M+1][D+1]),u(C[M+1][D]))}}function c(_){let x=new P;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(_),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let _=new P;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let y=g(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(y,1-E)}p(),f()}function f(){for(let _=0;_<a.length;_+=6){let x=a[_+0],y=a[_+2],E=a[_+4],w=Math.max(x,y,E),C=Math.min(x,y,E);w>.9&&C<.1&&(x<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,x){let y=_*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function p(){let _=new P,x=new P,y=new P,E=new P,w=new ve,C=new ve,M=new ve;for(let S=0,D=0;S<r.length;S+=9,D+=6){_.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),w.set(a[D+0],a[D+1]),C.set(a[D+2],a[D+3]),M.set(a[D+4],a[D+5]),E.copy(_).add(x).add(y).divideScalar(3);let I=g(E);v(w,D+0,_,I),v(C,D+2,x,I),v(M,D+4,y,I)}}function v(_,x,y,E){E<0&&_.x===1&&(a[x]=_.x-1),y.x===0&&y.z===0&&(a[x]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Qr=class i extends wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new et;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},or=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eo=class extends or{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Qa=new P,Sc=new lh,wc=new lh,Ec=new lh,Ci=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Qa.subVectors(s[0],s[1]).add(s[0]),c=Qa);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Sc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),wc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),Ec.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ec.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Sc.calc(l),wc.calc(l),Ec.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function bp(i,e){let t=1-i;return t*t*e}function Sp(i,e){return 2*(1-i)*i*e}function wp(i,e){return i*i*e}function Nr(i,e,t,n){return bp(i,e)+Sp(i,t)+wp(i,n)}function Ep(i,e){let t=1-i;return t*t*t*e}function Tp(i,e){let t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Cp(i,e){return i*i*i*e}function Or(i,e,t,n,s){return Ep(i,e)+Tp(i,t)+Ap(i,n)+Cp(i,s)}var ea=class extends Rn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends Rn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y),Or(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends Rn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends Rn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Rn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Rn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y),Nr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(wu(o,l.x,c.x,h.x,f.x),wu(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Co=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:Ci,CubicBezierCurve:ea,CubicBezierCurve3:To,EllipseCurve:or,LineCurve:ta,LineCurve3:Ao,QuadraticBezierCurve:na,QuadraticBezierCurve3:ia,SplineCurve:sa}),Ro=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Co[s.type]().fromJSON(s))}return this}},ra=class extends Ro{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ta(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new na(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ea(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new or(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ci=class extends ra{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ra().fromJSON(s))}return this}};function Rp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_f(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Fp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return aa(r,a,t,o,l,c,0),a}function _f(i,e,t,n,s){let r;if(s===Xp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Eu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Eu(a/n|0,i[a],i[a+1],r);return r&&lr(r,r.next)&&(la(r),r=r.next),r}function ms(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lr(t,t.next)||Ot(t.prev,t,t.next)===0)){if(la(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function aa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&zp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Pp(i,n,s,r):Ip(i)){e.push(l.i,i.i,c.i),la(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Dp(ms(i),e),aa(i,e,t,n,s,r,2)):a===2&&Lp(i,e,t,n,s,r):aa(ms(i),e,t,n,s,r,1);break}}}function Ip(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Lr(s,o,r,l,a,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Pp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),g=Math.max(h,f,u),m=Uc(d,p,e,t,n),_=Uc(v,g,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=m&&y&&y.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Lr(o,h,l,f,c,u,x.x,x.y)&&Ot(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Lr(o,h,l,f,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=v&&x.y>=p&&x.y<=g&&x!==s&&x!==a&&Lr(o,h,l,f,c,u,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Lr(o,h,l,f,c,u,y.x,y.y)&&Ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Dp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!lr(n,s)&&yf(n,t,t.next,s)&&oa(n,s)&&oa(s,n)&&(e.push(n.i,t.i,s.i),la(t),la(t.next),t=i=s),t=t.next}while(t!==i);return ms(t)}function Lp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vp(a,o)){let l=Mf(a,o);a=ms(a,a.next),l=ms(l,l.next),aa(a,e,t,n,s,r,0),aa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=_f(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hp(c))}s.sort(Up);for(let r=0;r<s.length;r++)t=Np(s[r],t);return t}function Up(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Np(i,e){let t=Op(i,e);if(!t)return e;let n=Mf(t,i);return ms(n,n.next),ms(t,t.next)}function Op(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(lr(i,t))return t;do{if(lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);oa(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Bp(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Bp(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Uc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Uc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Lr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&vf(i,e,t,n,s,r,a,o)}function Vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gp(i,e)&&(oa(i,e)&&oa(e,i)&&Wp(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||lr(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lr(i,e){return i.x===e.x&&i.y===e.y}function yf(i,e,t,n){let s=to(Ot(i,e,t)),r=to(Ot(i,e,n)),a=to(Ot(t,n,i)),o=to(Ot(t,n,e));return!!(s!==r&&a!==o||s===0&&eo(i,t,e)||r===0&&eo(i,n,e)||a===0&&eo(t,i,n)||o===0&&eo(t,e,n))}function eo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function to(i){return i>0?1:i<0?-1:0}function Gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function oa(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function Wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mf(i,e){let t=Nc(i.i,i.x,i.y),n=Nc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eu(i,e,t,n){let s=Nc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Oc=class{static triangulate(e,t,n=2){return Rp(e,t,n)}},us=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tu(e),Au(n,e);let a=e.length;t.forEach(Tu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Au(n,t[l]);let o=Oc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Tu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Au(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ri=class i extends Dt{constructor(e=new ci([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:qp,x,y=!1,E,w,C,M;if(m){x=m.getSpacedPoints(h),y=!0,u=!1;let $=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,$),w=new P,C=new P,M=new P}u||(g=0,d=0,p=0,v=0);let S=o.extractPoints(c),D=S.shape,I=S.holes;if(!us.isClockWise(D)){D=D.reverse();for(let $=0,oe=I.length;$<oe;$++){let re=I[$];us.isClockWise(re)&&(I[$]=re.reverse())}}function z($){let re=10000000000000001e-36,Me=$[0];for(let R=1;R<=$.length;R++){let He=R%$.length,Se=$[He],Ze=Se.x-Me.x,_e=Se.y-Me.y,A=Ze*Ze+_e*_e,b=Math.max(Math.abs(Se.x),Math.abs(Se.y),Math.abs(Me.x),Math.abs(Me.y)),L=re*b*b;if(A<=L){$.splice(He,1),R--;continue}Me=Se}}z(D),I.forEach(z);let G=I.length,U=D;for(let $=0;$<G;$++){let oe=I[$];D=D.concat(oe)}function N($,oe,re){return oe||Qe("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(oe,re)}let F=D.length;function V($,oe,re){let Me,R,He,Se=$.x-oe.x,Ze=$.y-oe.y,_e=re.x-$.x,A=re.y-$.y,b=Se*Se+Ze*Ze,L=Se*A-Ze*_e;if(Math.abs(L)>Number.EPSILON){let J=Math.sqrt(b),ne=Math.sqrt(_e*_e+A*A),Z=oe.x-Ze/J,Ie=oe.y+Se/J,ge=re.x-A/ne,Ge=re.y+_e/ne,$e=((ge-Z)*A-(Ge-Ie)*_e)/(Se*A-Ze*_e);Me=Z+Se*$e-$.x,R=Ie+Ze*$e-$.y;let le=Me*Me+R*R;if(le<=2)return new ve(Me,R);He=Math.sqrt(le/2)}else{let J=!1;Se>Number.EPSILON?_e>Number.EPSILON&&(J=!0):Se<-Number.EPSILON?_e<-Number.EPSILON&&(J=!0):Math.sign(Ze)===Math.sign(A)&&(J=!0),J?(Me=-Ze,R=Se,He=Math.sqrt(b)):(Me=Se,R=Ze,He=Math.sqrt(b/2))}return new ve(Me/He,R/He)}let W=[];for(let $=0,oe=U.length,re=oe-1,Me=$+1;$<oe;$++,re++,Me++)re===oe&&(re=0),Me===oe&&(Me=0),W[$]=V(U[$],U[re],U[Me]);let K=[],te,Q=W.concat();for(let $=0,oe=G;$<oe;$++){let re=I[$];te=[];for(let Me=0,R=re.length,He=R-1,Se=Me+1;Me<R;Me++,He++,Se++)He===R&&(He=0),Se===R&&(Se=0),te[Me]=V(re[Me],re[He],re[Se]);K.push(te),Q=Q.concat(te)}let me;if(g===0)me=us.triangulateShape(U,I);else{let $=[],oe=[];for(let re=0;re<g;re++){let Me=re/g,R=d*Math.cos(Me*Math.PI/2),He=p*Math.sin(Me*Math.PI/2)+v;for(let Se=0,Ze=U.length;Se<Ze;Se++){let _e=N(U[Se],W[Se],He);be(_e.x,_e.y,-R),Me===0&&$.push(_e)}for(let Se=0,Ze=G;Se<Ze;Se++){let _e=I[Se];te=K[Se];let A=[];for(let b=0,L=_e.length;b<L;b++){let J=N(_e[b],te[b],He);be(J.x,J.y,-R),Me===0&&A.push(J)}Me===0&&oe.push(A)}}me=us.triangulateShape($,oe)}let Ye=me.length,Pe=p+v;for(let $=0;$<F;$++){let oe=u?N(D[$],Q[$],Pe):D[$];y?(C.copy(E.normals[0]).multiplyScalar(oe.x),w.copy(E.binormals[0]).multiplyScalar(oe.y),M.copy(x[0]).add(C).add(w),be(M.x,M.y,M.z)):be(oe.x,oe.y,0)}for(let $=1;$<=h;$++)for(let oe=0;oe<F;oe++){let re=u?N(D[oe],Q[oe],Pe):D[oe];y?(C.copy(E.normals[$]).multiplyScalar(re.x),w.copy(E.binormals[$]).multiplyScalar(re.y),M.copy(x[$]).add(C).add(w),be(M.x,M.y,M.z)):be(re.x,re.y,f/h*$)}for(let $=g-1;$>=0;$--){let oe=$/g,re=d*Math.cos(oe*Math.PI/2),Me=p*Math.sin(oe*Math.PI/2)+v;for(let R=0,He=U.length;R<He;R++){let Se=N(U[R],W[R],Me);be(Se.x,Se.y,f+re)}for(let R=0,He=I.length;R<He;R++){let Se=I[R];te=K[R];for(let Ze=0,_e=Se.length;Ze<_e;Ze++){let A=N(Se[Ze],te[Ze],Me);y?be(A.x,A.y+x[h-1].y,x[h-1].x+re):be(A.x,A.y,f+re)}}}H(),ae();function H(){let $=s.length/3;if(u){let oe=0,re=F*oe;for(let Me=0;Me<Ye;Me++){let R=me[Me];Te(R[2]+re,R[1]+re,R[0]+re)}oe=h+g*2,re=F*oe;for(let Me=0;Me<Ye;Me++){let R=me[Me];Te(R[0]+re,R[1]+re,R[2]+re)}}else{for(let oe=0;oe<Ye;oe++){let re=me[oe];Te(re[2],re[1],re[0])}for(let oe=0;oe<Ye;oe++){let re=me[oe];Te(re[0]+F*h,re[1]+F*h,re[2]+F*h)}}n.addGroup($,s.length/3-$,0)}function ae(){let $=s.length/3,oe=0;se(U,oe),oe+=U.length;for(let re=0,Me=I.length;re<Me;re++){let R=I[re];se(R,oe),oe+=R.length}n.addGroup($,s.length/3-$,1)}function se($,oe){let re=$.length;for(;--re>=0;){let Me=re,R=re-1;R<0&&(R=$.length-1);for(let He=0,Se=h+g*2;He<Se;He++){let Ze=F*He,_e=F*(He+1),A=oe+Me+Ze,b=oe+R+Ze,L=oe+R+_e,J=oe+Me+_e;De(A,b,L,J)}}}function be($,oe,re){l.push($),l.push(oe),l.push(re)}function Te($,oe,re){Fe($),Fe(oe),Fe(re);let Me=s.length/3,R=_.generateTopUV(n,s,Me-3,Me-2,Me-1);Be(R[0]),Be(R[1]),Be(R[2])}function De($,oe,re,Me){Fe($),Fe(oe),Fe(Me),Fe(oe),Fe(re),Fe(Me);let R=s.length/3,He=_.generateSideWallUV(n,s,R-6,R-3,R-2,R-1);Be(He[0]),Be(He[1]),Be(He[3]),Be(He[1]),Be(He[2]),Be(He[3])}function Fe($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Be($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Co[s.type]().fromJSON(s)),new i(n,e.options)}},qp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-f),new ve(u,1-p),new ve(v,1-m)]:[new ve(o,1-l),new ve(h,1-f),new ve(d,1-p),new ve(g,1-m)]}};function Yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cr=class i extends Dt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,f=new P,u=new ve,d=new P,p=new P,v=new P,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let x=n+_*h*s,y=Math.sin(x),E=Math.cos(x);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*y,f.y=e[w].y,f.z=e[w].x*E,a.push(f.x,f.y,f.z),u.x=_/t,u.y=w/(e.length-1),o.push(u.x,u.y);let C=l[3*w+0]*y,M=l[3*w+1],S=l[3*w+0]*E;c.push(C,M,S)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let y=x+_*e.length,E=y,w=y+e.length,C=y+e.length+1,M=y+1;r.push(E,w,M),r.push(C,M,w)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var $t=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*u-a;for(let x=0;x<c;x++){let y=x*f-r;p.push(y,-_,0),v.push(0,0,1),g.push(x/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let x=_+c*m,y=_+c*(m+1),E=_+1+c*(m+1),w=_+1+c*m;d.push(x,y,w),d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var mt=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new P,u=new P,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],x=m/n,y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let w=E/t;f.x=-e*Math.cos(s+w*r)*Math.sin(a+x*o),f.y=e*Math.cos(a+x*o),f.z=e*Math.sin(s+w*r)*Math.sin(a+x*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(w+y,1-x),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let x=h[m][_+1],y=h[m][_],E=h[m+1][_],w=h[m+1][_+1];(m!==0||a>0)&&d.push(x,y,w),(m!==n-1||l<Math.PI)&&d.push(y,E,w)}this.setIndex(d),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jt=class i extends Dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new P,d=new P,p=new P;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,x=(s+1)*(v-1)+g,y=(s+1)*v+g;l.push(m,_,y),l.push(_,x,y)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yi=class i extends Dt{constructor(e=new ia(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ve,h=new P,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function v(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),_(),m()}function g(x){h=e.getPointAt(x/t,h);let y=a.normals[x],E=a.binormals[x];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,M=Math.sin(C),S=-Math.cos(C);l.x=S*y.x+M*E.x,l.y=S*y.y+M*E.y,l.z=S*y.z+M*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){let E=(s+1)*(x-1)+(y-1),w=(s+1)*x+(y-1),C=(s+1)*x+y,M=(s+1)*(x-1)+y;p.push(E,w,M),p.push(w,C,M)}}function _(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Co[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ca=class extends li{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new we(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Zp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var bf={clone:ys,merge:gn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Io=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ht=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hr=class extends ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Po=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function no(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=e,o=2*t-n;break;case Pc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ic:a=e,l=2*n-t;break;case Pc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,x=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+_*a[c+E]+x*a[l+E]+y*a[f+E];return r}},Fo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Uo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},No=class extends Zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,f=h.inTangents,u=h.outTangents;if(!f||!u){let v=(n-t)/(s-t),g=1-v;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*v;return r}let d=o*2,p=e-1;for(let v=0;v!==o;++v){let g=a[c+v],m=a[l+v],_=p*d+v*2,x=u[_],y=u[_+1],E=e*d+v*2,w=f[E],C=f[E+1],M=(n-t)/(s-t),S,D,I,O,z;for(let G=0;G<8;G++){S=M*M,D=S*M,I=1-M,O=I*I,z=O*I;let N=z*t+3*O*M*x+3*I*S*w+D*s-n;if(Math.abs(N)<1e-10)break;let F=3*O*(x-t)+6*I*M*(w-x)+3*S*(s-w);if(Math.abs(F)<1e-10)break;M=M-N/F,M=Math.max(0,Math.min(1,M))}r[v]=z*g+3*O*M*y+3*I*S*C+D*m}return r}},In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=no(t,this.TimeBufferType),this.values=no(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:no(e.times,Array),values:no(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new No(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Br:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case Cc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Bd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[u+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=_o;var $i=class extends In{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Br;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="color";var Bo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="number";var zo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Gt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends In{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Br;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};ko.prototype.ValueTypeName="vector";var ao={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Cu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Cu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ho=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sf=new Ho,ur=class{constructor(e){this.manager=e!==void 0?e:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new WeakMap,Vo=class extends ur{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ao.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=qs.get(a);f===void 0&&(f=[],qs.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=js("img");function l(){h(),t&&t(this);let f=qs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),ao.remove(`image:${e}`);let u=qs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ao.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ua=class extends ur{constructor(e){super(e)}load(e,t,n,s){let r=new mn,a=new Vo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},fr=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gs=class extends fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Tc=new et,Ru=new P,Iu=new P,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ru),Iu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Iu),t.updateMatrixWorld(),Tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Ks||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},io=new P,so=new Gt,ii=new P,fa=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(io,so,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(io,so,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vi=new P,Pu=new ve,Du=new ve,Zt=class extends fa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Du),t.subVectors(Du,Pu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bc=class extends Go{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},da=class extends fr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dr=class extends fa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zc=class extends Go{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hi=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ys=-90,Zs=1,Wo=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Ys,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xo=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var hh="\\[\\]\\.:\\/",Kp=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",jp="[^"+hh.replace("\\.","")+"]",Qp=/((?:WC+[\/:])*)/.source.replace("WC",uh),em=/(WCOD+)?/.source.replace("WCOD",jp),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),im=new RegExp("^"+Qp+em+tm+nm+"$"),sm=["material","materials","bones","map"],kc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){let t=im.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=kc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bv=new Float32Array(1);function fh(i,e,t,n){let s=rm(n);switch(t){case nh:return i*e;case jo:return i*e/s.components*s.byteLength;case Qo:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case el:return i*e*2/s.components*s.byteLength;case ih:return i*e*3/s.components*s.byteLength;case Dn:return i*e*4/s.components*s.byteLength;case tl:return i*e*4/s.components*s.byteLength;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(e,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(e,8)/2;case al:case ol:case cl:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:case ul:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Al:case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Il:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Dl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rm(i){switch(i){case Mn:case jc:return{byteLength:1,components:1};case mr:case Qc:case fi:return{byteLength:2,components:1};case Jo:case Ko:return{byteLength:2,components:4};case Kn:case $o:case Pn:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window!="undefined"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function qf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function om(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],v=f[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#endif`,e0=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,a0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,o0=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lg=`uniform sampler2D t2D;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,mg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Eg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Ig=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Pg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:_m,beginnormal_vertex:vm,bsdfs:ym,iridescence_fragment:Mm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Cm,color_pars_vertex:Rm,color_vertex:Im,common:Pm,cube_uv_reflection_fragment:Dm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Um,emissivemap_fragment:Nm,emissivemap_pars_fragment:Om,colorspace_fragment:Bm,colorspace_pars_fragment:zm,envmap_fragment:km,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Vm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:e0,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:Zm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Jm,lights_lambert_fragment:Km,lights_lambert_pars_fragment:jm,lights_pars_begin:Qm,lights_toon_fragment:t0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:a0,lights_fragment_begin:o0,lights_fragment_maps:l0,lights_fragment_end:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:v0,morphinstance_vertex:y0,morphcolor_vertex:M0,morphnormal_vertex:b0,morphtarget_pars_vertex:S0,morphtarget_vertex:w0,normal_fragment_begin:E0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:C0,normal_vertex:R0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:F0,opaque_fragment:U0,packing:N0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:$0,skinnormal_vertex:J0,specularmap_fragment:K0,specularmap_pars_fragment:j0,tonemapping_fragment:Q0,tonemapping_pars_fragment:eg,transmission_fragment:tg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:sg,uv_vertex:rg,worldpos_vertex:ag,background_vert:og,background_frag:lg,backgroundCube_vert:cg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:fg,depth_vert:dg,depth_frag:pg,distance_vert:mg,distance_frag:gg,equirect_vert:xg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:yg,meshbasic_vert:Mg,meshbasic_frag:bg,meshlambert_vert:Sg,meshlambert_frag:wg,meshmatcap_vert:Eg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Cg,meshphong_vert:Rg,meshphong_frag:Ig,meshphysical_vert:Pg,meshphysical_frag:Dg,meshtoon_vert:Lg,meshtoon_frag:Fg,points_vert:Ug,points_frag:Ng,shadow_vert:Og,shadow_frag:Bg,sprite_vert:zg,sprite_frag:kg},Ee={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},pi={basic:{uniforms:gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:gn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:gn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:gn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new we(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:gn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:gn([Ee.points,Ee.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:gn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:gn([Ee.common,Ee.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:gn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:gn([Ee.sprite,Ee.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:gn([Ee.common,Ee.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:gn([Ee.lights,Ee.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};pi.physical={uniforms:gn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Nl={r:0,b:0,g:0},Ms=new Nt,Hg=new et;function Vg(i,e,t,n,s,r){let a=new we(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(_){let x=_.isScene===!0?_.background:null;if(x&&x.isTexture){let y=_.backgroundBlurriness>0;x=e.get(x,y)}return x}function p(_){let x=!1,y=d(_);y===null?g(a,o):y&&y.isColor&&(g(y,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,x){let y=d(x);y&&(y.isCubeTexture||y.mapping===ma)?(c===void 0&&(c=new xt(new Bt(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ys(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ms.copy(x.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Ms)),c.material.toneMapped=gt.getTransfer(y.colorSpace)!==St,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new xt(new $t(2,2),new an({name:"BackgroundMaterial",uniforms:ys(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=gt.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,x){_.getRGB(Nl,ch(i)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,x,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),o=x,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:v,dispose:m}}function Gg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,O,z,G,U){let N=!1,F=f(I,G,z,O);r!==F&&(r=F,c(r.object)),N=d(I,G,z,U),N&&p(I,G,z,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,y(I,O,z,G),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,O,z,G){let U=G.wireframe===!0,N=n[O.id];N===void 0&&(N={},n[O.id]=N);let F=I.isInstancedMesh===!0?I.id:0,V=N[F];V===void 0&&(V={},N[F]=V);let W=V[z.id];W===void 0&&(W={},V[z.id]=W);let K=W[U];return K===void 0&&(K=u(l()),W[U]=K),K}function u(I){let O=[],z=[],G=[];for(let U=0;U<t;U++)O[U]=0,z[U]=0,G[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:z,attributeDivisors:G,object:I,attributes:{},index:null}}function d(I,O,z,G){let U=r.attributes,N=O.attributes,F=0,V=z.getAttributes();for(let W in V)if(V[W].location>=0){let te=U[W],Q=N[W];if(Q===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),te===void 0||te.attribute!==Q||Q&&te.data!==Q.data)return!0;F++}return r.attributesNum!==F||r.index!==G}function p(I,O,z,G){let U={},N=O.attributes,F=0,V=z.getAttributes();for(let W in V)if(V[W].location>=0){let te=N[W];te===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));let Q={};Q.attribute=te,te&&te.data&&(Q.data=te.data),U[W]=Q,F++}r.attributes=U,r.attributesNum=F,r.index=G}function v(){let I=r.newAttributes;for(let O=0,z=I.length;O<z;O++)I[O]=0}function g(I){m(I,0)}function m(I,O){let z=r.newAttributes,G=r.enabledAttributes,U=r.attributeDivisors;z[I]=1,G[I]===0&&(i.enableVertexAttribArray(I),G[I]=1),U[I]!==O&&(i.vertexAttribDivisor(I,O),U[I]=O)}function _(){let I=r.newAttributes,O=r.enabledAttributes;for(let z=0,G=O.length;z<G;z++)O[z]!==I[z]&&(i.disableVertexAttribArray(z),O[z]=0)}function x(I,O,z,G,U,N,F){F===!0?i.vertexAttribIPointer(I,O,z,U,N):i.vertexAttribPointer(I,O,z,G,U,N)}function y(I,O,z,G){v();let U=G.attributes,N=z.getAttributes(),F=O.defaultAttributeValues;for(let V in N){let W=N[V];if(W.location>=0){let K=U[V];if(K===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let te=K.normalized,Q=K.itemSize,me=e.get(K);if(me===void 0)continue;let Ye=me.buffer,Pe=me.type,H=me.bytesPerElement,ae=Pe===i.INT||Pe===i.UNSIGNED_INT||K.gpuType===$o;if(K.isInterleavedBufferAttribute){let se=K.data,be=se.stride,Te=K.offset;if(se.isInstancedInterleavedBuffer){for(let De=0;De<W.locationSize;De++)m(W.location+De,se.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let De=0;De<W.locationSize;De++)g(W.location+De);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let De=0;De<W.locationSize;De++)x(W.location+De,Q/W.locationSize,Pe,te,be*H,(Te+Q/W.locationSize*De)*H,ae)}else{if(K.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)m(W.location+se,K.meshPerAttribute);I.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let se=0;se<W.locationSize;se++)g(W.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let se=0;se<W.locationSize;se++)x(W.location+se,Q/W.locationSize,Pe,te,Q*H,Q/W.locationSize*se*H,ae)}}else if(F!==void 0){let te=F[V];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(W.location,te);break;case 3:i.vertexAttrib3fv(W.location,te);break;case 4:i.vertexAttrib4fv(W.location,te);break;default:i.vertexAttrib1fv(W.location,te)}}}}_()}function E(){S();for(let I in n){let O=n[I];for(let z in O){let G=O[z];for(let U in G){let N=G[U];for(let F in N)h(N[F].object),delete N[F];delete G[U]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let z in O){let G=O[z];for(let U in G){let N=G[U];for(let F in N)h(N[F].object),delete N[F];delete G[U]}}delete n[I.id]}function C(I){for(let O in n){let z=n[O];for(let G in z){let U=z[G];if(U[I.id]===void 0)continue;let N=U[I.id];for(let F in N)h(N[F].object),delete N[F];delete U[I.id]}}}function M(I){for(let O in n){let z=n[O],G=I.isInstancedMesh===!0?I.id:0,U=z[G];if(U!==void 0){for(let N in U){let F=U[N];for(let V in F)h(F[V].object),delete F[V];delete U[N]}delete z[G],Object.keys(z).length===0&&delete n[O]}}}function S(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Wg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v]*u[v];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Dn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let M=C===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Pn&&!M)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,maxSamples:E,samples:w}}function qg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,x=_*4,y=m.clippingState||null;l.value=y,y=h(p,u,x,d);for(let E=0;E!==x;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=d;x!==v;++x,y+=4)a.copy(f[x]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var ts=4,wf=[.125,.215,.35,.446,.526,.582],Ss=20,Yg=256,Ma=new dr,Ef=new we,dh=null,ph=0,mh=0,gh=!1,Zg=new P,vr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zg}=r;dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(dh,ph,mh),this._renderer.xr.enabled=gh,e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:fi,format:Dn,colorSpace:ps,depthBuffer:!1},s=Tf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=$g(r)),this._blurMaterial=Kg(r,e,t),this._ggxMaterial=Jg(r,e,t)}return s}_compileMaterial(e){let t=new xt(new Dt,e);this._renderer.compile(t,Ma)}_sceneToCubeUV(e,t,n,s,r){let l=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Ef),f.toneMapping=Jn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new xt(new Bt,new Cn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,g=v.material,m=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,m=!0):(g.color.copy(Ef),m=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let E=this._cubeSize;xr(s,y*E,x>2?E:0,E,E),f.setRenderTarget(s),m&&f.render(v,l),f.render(e,l)}f.toneMapping=d,f.autoClear=u,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ki||e.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Af());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;xr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ma)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-h*h),u=0+c*1.25,d=f*u,{_lodMax:p}=this,v=this._sizeLods[n],g=3*v*(n>p-ts?n-p+ts:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,xr(r,g,m,3*v,2*v),s.setRenderTarget(r),s.render(o,Ma),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,xr(e,g,m,3*v,2*v),s.setRenderTarget(e),s.render(o,Ma)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Qe("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ss-1),v=r/p,g=isFinite(r)?1+Math.floor(h*v):Ss;g>Ss&&Je(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ss}`);let m=[],_=0;for(let C=0;C<Ss;++C){let M=C/v,S=Math.exp(-M*M/2);m.push(S),C===0?_+=S:C<g&&(_+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let y=this._sizeLods[s],E=3*y*(s>x-ts?s-x+ts:0),w=4*(this._cubeSize-y);xr(t,E,w,3*y,2*y),l.setRenderTarget(t),l.render(f,Ma)}};function $g(i){let e=[],t=[],n=[],s=i,r=i-ts+1+wf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ts?l=wf[a-i+ts-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*d),x=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let w=0;w<d;w++){let C=w%3*2/3-1,M=w>2?0:-1,S=[C,M,0,C+2/3,M,0,C+2/3,M+1,0,C,M,0,C+2/3,M+1,0,C,M+1,0];_.set(S,v*p*w),x.set(u,g*p*w);let D=[w,w,w,w,w,w];y.set(D,m*p*w)}let E=new Dt;E.setAttribute("position",new wt(_,v)),E.setAttribute("uv",new wt(x,g)),E.setAttribute("faceIndex",new wt(y,m)),n.push(new xt(E,null)),s>ts&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Tf(i,e,t){let n=new An(i,e,t);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Jg(i,e,t){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Yg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Kg(i,e,t){let n=new Float32Array(Ss),s=new P(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Af(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Cf(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}var Bl=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bt(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:ui});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===ji&&(t.minFilter=cn),new Wo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function jg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===qo||d===Yo)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Bl(p.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let d=u.mapping,p=d===qo||d===Yo,v=d===Ki||d===_s;if(p||v){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new vr(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new vr(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===qo?u.mapping=Ki:d===Yo&&(u.mapping=_s),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Qg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kr("WebGLRenderer: "+n+" extension not supported."),s}}}function ex(i,e,t,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,v=0;if(p===void 0)return;if(d!==null){let _=d.array;v=d.version;for(let x=0,y=_.length;x<y;x+=3){let E=_[x+0],w=_[x+1],C=_[x+2];u.push(E,w,w,C,C,E)}}else{let _=p.array;v=p.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let E=x+0,w=x+1,C=x+2;u.push(E,w,w,C,C,E)}}let g=new(p.count>=65535?Xr:Wr)(u,1);g.version=v;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function tx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function f(u,d,p,v){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*v[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function nx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ix(i,e,t){let n=new WeakMap,s=new Pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let y=o.attributes.position.count*x,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*E*4*f),C=new Hr(w,y,E,f);C.type=Pn,C.needsUpdate=!0;let M=x*4;for(let D=0;D<f;D++){let I=g[D],O=m[D],z=_[D],G=y*E*4*D;for(let U=0;U<I.count;U++){let N=U*M;d===!0&&(s.fromBufferAttribute(I,U),w[G+N+0]=s.x,w[G+N+1]=s.y,w[G+N+2]=s.z,w[G+N+3]=0),p===!0&&(s.fromBufferAttribute(O,U),w[G+N+4]=s.x,w[G+N+5]=s.y,w[G+N+6]=s.z,w[G+N+7]=0),v===!0&&(s.fromBufferAttribute(z,U),w[G+N+8]=s.x,w[G+N+9]=s.y,w[G+N+10]=s.z,w[G+N+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new ve(y,E)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var rx={[Xc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[xs]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function ax(i,e,t,n,s){let r=new An(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),a=new An(e,t,{type:fi,depthBuffer:!1,stencilBuffer:!1}),o=new Dt;o.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ot([0,2,0,0,2,0],2));let l=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new xt(o,l),h=new dr(-1,1,1,-1,0,1),f=null,u=null,d=!1,p,v=null,g=[],m=!1;this.setSize=function(_,x){r.setSize(_,x),a.setSize(_,x);for(let y=0;y<g.length;y++){let E=g[y];E.setSize&&E.setSize(_,x)}},this.setEffects=function(_){g=_,m=g.length>0&&g[0].isRenderPass===!0;let x=r.width,y=r.height;for(let E=0;E<g.length;E++){let w=g[E];w.setSize&&w.setSize(x,y)}},this.begin=function(_,x){if(d||_.toneMapping===Jn&&g.length===0)return!1;if(v=x,x!==null){let y=x.width,E=x.height;(r.width!==y||r.height!==E)&&this.setSize(y,E)}return m===!1&&_.setRenderTarget(r),p=_.toneMapping,_.toneMapping=Jn,!0},this.hasRenderPass=function(){return m},this.end=function(_,x){_.toneMapping=p,d=!0;let y=r,E=a;for(let w=0;w<g.length;w++){let C=g[w];if(C.enabled!==!1&&(C.render(_,E,y,x),C.needsSwap!==!1)){let M=y;y=E,E=M}}if(f!==_.outputColorSpace||u!==_.toneMapping){f=_.outputColorSpace,u=_.toneMapping,l.defines={},gt.getTransfer(f)===St&&(l.defines.SRGB_TRANSFER="");let w=rx[u];w&&(l.defines[w]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,_.setRenderTarget(v),_.render(c,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Yf=new mn,vh=new qi(1,1),Zf=new Hr,$f=new Mo,Jf=new Jr,Rf=[],If=[],Pf=new Float32Array(16),Df=new Float32Array(9),Lf=new Float32Array(4);function Mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rf[s];if(r===void 0&&(r=new Float32Array(s),Rf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=If[e];t===void 0&&(t=new Int32Array(e),If[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Lf.set(n),i.uniformMatrix2fv(this.addr,!1,Lf),Qt(t,n)}}function fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Df.set(n),i.uniformMatrix3fv(this.addr,!1,Df),Qt(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Pf.set(n),i.uniformMatrix4fv(this.addr,!1,Pf),Qt(t,n)}}function px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vh.compareFunction=t.isReversedDepthBuffer()?Ul:Fl,r=vh):r=Yf,t.setTexture2D(e||r,s)}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$f,s)}function wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jf,s)}function Ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zf,s)}function Tx(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return vx;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Ax(i,e){i.uniform1fv(this.addr,e)}function Cx(i,e){let t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Rx(i,e){let t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ix(i,e){let t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Px(i,e){let t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dx(i,e){let t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lx(i,e){let t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fx(i,e){i.uniform1iv(this.addr,e)}function Ux(i,e){i.uniform2iv(this.addr,e)}function Nx(i,e){i.uniform3iv(this.addr,e)}function Ox(i,e){i.uniform4iv(this.addr,e)}function Bx(i,e){i.uniform1uiv(this.addr,e)}function zx(i,e){i.uniform2uiv(this.addr,e)}function kx(i,e){i.uniform3uiv(this.addr,e)}function Hx(i,e){i.uniform4uiv(this.addr,e)}function Vx(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vh:a=Yf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Gx(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$f,r[a])}function Wx(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Jf,r[a])}function Xx(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zf,r[a])}function qx(i){switch(i){case 5126:return Ax;case 35664:return Cx;case 35665:return Rx;case 35666:return Ix;case 35674:return Px;case 35675:return Dx;case 35676:return Lx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ux;case 35668:case 35672:return Nx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return zx;case 36295:return kx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}var yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tx(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qx(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Ff(i,e){i.seq.push(e),i.map[e.id]=e}function Yx(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ff(t,c===void 0?new yh(o,i,e):new Mh(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new bh(o),Ff(t,f)),t=f}}}var _r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Yx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Uf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zx=37297,$x=0;function Jx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nf=new lt;function Kx(i){gt._getMatrix(Nf,gt.workingColorSpace,i);let e=`mat3( ${Nf.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case zr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Of(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Jx(i.getShaderSource(e),o)}else return r}function jx(i,e){let t=Kx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Qx={[Xc]:"Linear",[qc]:"Reinhard",[Yc]:"Cineon",[xs]:"ACESFilmic",[$c]:"AgX",[Jc]:"Neutral",[Zc]:"Custom"};function e_(i,e){let t=Qx[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new P;function t_(){gt.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function i_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sa(i){return i!==""}function Bf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(r_,o_)}var a_=new Map;function o_(i,e){let t=ut[e];if(t===void 0){let n=a_.get(e);if(n!==void 0)t=ut[n],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sh(t)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kf(i){return i.replace(l_,c_)}function c_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var h_={[Ii]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function u_(i){return h_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f_={[Ki]:"ENVMAP_TYPE_CUBE",[_s]:"ENVMAP_TYPE_CUBE",[ma]:"ENVMAP_TYPE_CUBE_UV"};function d_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":f_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var p_={[_s]:"ENVMAP_MODE_REFRACTION"};function m_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":p_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g_={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[tf]:"ENVMAP_BLENDING_ADD"};function x_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":g_[i.combine]||"ENVMAP_BLENDING_NONE"}function __(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function v_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=u_(t),c=d_(t),h=m_(t),f=x_(t),u=__(t),d=n_(t),p=i_(r),v=s.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Sa).join(`
`),m.length>0&&(m+=`
`)):(g=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),m=[Hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ut.tonemapping_pars_fragment:"",t.toneMapping!==Jn?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Sh(a),a=Bf(a,t),a=zf(a,t),o=Sh(o),o=Bf(o,t),o=zf(o,t),a=kf(a),o=kf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=_+g+a,y=_+m+o,E=Uf(s,s.VERTEX_SHADER,x),w=Uf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,E),s.attachShader(v,w),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",z=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(w)||"",U=O.trim(),N=z.trim(),F=G.trim(),V=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,w);else{let K=Of(s,E,"vertex"),te=Of(s,w,"fragment");Qe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+K+`
`+te)}else U!==""?Je("WebGLProgram: Program Info Log:",U):(N===""||F==="")&&(W=!1);W&&(I.diagnostics={runnable:V,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:F,prefix:m}})}s.deleteShader(E),s.deleteShader(w),M=new _r(s,v),S=s_(s,v)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,Zx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$x++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var y_=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eh(e),t.set(e,n)),n}},Eh=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function M_(i,e,t,n,s,r){let a=new Vr,o=new wh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function v(M,S,D,I,O){let z=I.fog,G=O.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,N=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,F=e.get(M.envMap||U,N),V=F&&F.mapping===ma?F.image.height:null,W=d[M.type];M.precision!==null&&(u=n.getMaxPrecision(M.precision),u!==M.precision&&Je("WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let K=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,te=K!==void 0?K.length:0,Q=0;G.morphAttributes.position!==void 0&&(Q=1),G.morphAttributes.normal!==void 0&&(Q=2),G.morphAttributes.color!==void 0&&(Q=3);let me,Ye,Pe,H;if(W){let yt=pi[W];me=yt.vertexShader,Ye=yt.fragmentShader}else me=M.vertexShader,Ye=M.fragmentShader,o.update(M),Pe=o.getVertexShaderID(M),H=o.getFragmentShaderID(M);let ae=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),be=O.isInstancedMesh===!0,Te=O.isBatchedMesh===!0,De=!!M.map,Fe=!!M.matcap,Be=!!F,$=!!M.aoMap,oe=!!M.lightMap,re=!!M.bumpMap,Me=!!M.normalMap,R=!!M.displacementMap,He=!!M.emissiveMap,Se=!!M.metalnessMap,Ze=!!M.roughnessMap,_e=M.anisotropy>0,A=M.clearcoat>0,b=M.dispersion>0,L=M.iridescence>0,J=M.sheen>0,ne=M.transmission>0,Z=_e&&!!M.anisotropyMap,Ie=A&&!!M.clearcoatMap,ge=A&&!!M.clearcoatNormalMap,Ge=A&&!!M.clearcoatRoughnessMap,$e=L&&!!M.iridescenceMap,le=L&&!!M.iridescenceThicknessMap,pe=J&&!!M.sheenColorMap,Ue=J&&!!M.sheenRoughnessMap,ze=!!M.specularMap,Ae=!!M.specularColorMap,rt=!!M.specularIntensityMap,B=ne&&!!M.transmissionMap,xe=ne&&!!M.thicknessMap,de=!!M.gradientMap,Le=!!M.alphaMap,fe=M.alphaTest>0,ee=!!M.alphaHash,ke=!!M.extensions,nt=Jn;M.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(nt=i.toneMapping);let bt={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:me,fragmentShader:Ye,defines:M.defines,customVertexShaderID:Pe,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:Te,batchingColor:Te&&O._colorsTexture!==null,instancing:be,instancingColor:be&&O.instanceColor!==null,instancingMorph:be&&O.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ps,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:Fe,envMap:Be,envMapMode:Be&&F.mapping,envMapCubeUVHeight:V,aoMap:$,lightMap:oe,bumpMap:re,normalMap:Me,displacementMap:R,emissiveMap:He,normalMapObjectSpace:Me&&M.normalMapType===af,normalMapTangentSpace:Me&&M.normalMapType===sh,metalnessMap:Se,roughnessMap:Ze,anisotropy:_e,anisotropyMap:Z,clearcoat:A,clearcoatMap:Ie,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ge,dispersion:b,iridescence:L,iridescenceMap:$e,iridescenceThicknessMap:le,sheen:J,sheenColorMap:pe,sheenRoughnessMap:Ue,specularMap:ze,specularColorMap:Ae,specularIntensityMap:rt,transmission:ne,transmissionMap:B,thicknessMap:xe,gradientMap:de,opaque:M.transparent===!1&&M.blending===fs&&M.alphaToCoverage===!1,alphaMap:Le,alphaTest:fe,alphaHash:ee,combine:M.combine,mapUv:De&&p(M.map.channel),aoMapUv:$&&p(M.aoMap.channel),lightMapUv:oe&&p(M.lightMap.channel),bumpMapUv:re&&p(M.bumpMap.channel),normalMapUv:Me&&p(M.normalMap.channel),displacementMapUv:R&&p(M.displacementMap.channel),emissiveMapUv:He&&p(M.emissiveMap.channel),metalnessMapUv:Se&&p(M.metalnessMap.channel),roughnessMapUv:Ze&&p(M.roughnessMap.channel),anisotropyMapUv:Z&&p(M.anisotropyMap.channel),clearcoatMapUv:Ie&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&p(M.sheenRoughnessMap.channel),specularMapUv:ze&&p(M.specularMap.channel),specularColorMapUv:Ae&&p(M.specularColorMap.channel),specularIntensityMapUv:rt&&p(M.specularIntensityMap.channel),transmissionMapUv:B&&p(M.transmissionMap.channel),thicknessMapUv:xe&&p(M.thicknessMap.channel),alphaMapUv:Le&&p(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Me||_e),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(De||Le),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||G.attributes.normal===void 0&&Me===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:He&&M.emissiveMap.isVideoTexture===!0&&gt.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_t,flipSided:M.side===Kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function g(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)S.push(D),S.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(m(S,M),_(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function m(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let S=d[M.type],D;if(S){let I=pi[S];D=bf.clone(I.uniforms)}else D=M.uniforms;return D}function y(M,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new v_(i,S,M,s),c.push(D),h.set(S,D)),D}function E(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function w(M){o.remove(M)}function C(){o.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:x,acquireProgram:y,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:C}}function b_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function S_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,g,m){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[e]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=m),e++,_}function l(u,d,p,v,g,m){let _=o(u,d,p,v,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(u,d,p,v,g,m){let _=o(u,d,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,d){t.length>1&&t.sort(u||S_),n.length>1&&n.sort(d||Vf),s.length>1&&s.sort(d||Vf)}function f(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function w_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gf,i.set(n,[a])):s>=r.length?(a=new Gf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function E_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new we};break;case"SpotLight":t={position:new P,direction:new P,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function T_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var A_=0;function C_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R_(i){let e=new E_,t=T_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new et,a=new et;function o(c){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,_=0,x=0,y=0,E=0,w=0,C=0;c.sort(C_);for(let S=0,D=c.length;S<D;S++){let I=c[S],O=I.color,z=I.intensity,G=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===vs?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*z,f+=O.g*z,u+=O.b*z;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],z);C++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let F=I.shadow,V=t.get(I);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=N,d++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(O).multiplyScalar(z),N.distance=G,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[v]=N;let F=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,F.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[v]=F.matrix,I.castShadow){let V=t.get(I);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=U,y++}v++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(O).multiplyScalar(z),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=N,g++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let F=I.shadow,V=t.get(I);V.shadowIntensity=F.intensity,V.shadowBias=F.bias,V.shadowNormalBias=F.normalBias,V.shadowRadius=F.radius,V.shadowMapSize=F.mapSize,V.shadowCameraNear=F.camera.near,V.shadowCameraFar=F.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=I.shadow.matrix,x++}n.point[p]=N,p++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(z),N.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[m]=N,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let M=n.hash;(M.directionalLength!==d||M.pointLength!==p||M.spotLength!==v||M.rectAreaLength!==g||M.hemiLength!==m||M.numDirectionalShadows!==_||M.numPointShadows!==x||M.numSpotShadows!==y||M.numSpotMaps!==E||M.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,M.directionalLength=d,M.pointLength=p,M.spotLength=v,M.rectAreaLength=g,M.hemiLength=m,M.numDirectionalShadows=_,M.numPointShadows=x,M.numSpotShadows=y,M.numSpotMaps=E,M.numLightProbes=C,n.version=A_++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let x=c[m];if(x.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Wf(i){let e=new R_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function I_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wf(i),e.set(s,[o])):r>=a.length?(o=new Wf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`,L_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],F_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Xf=new et,ba=new P,_h=new P;function U_(i,e,t){let n=new ar,s=new ve,r=new ve,a=new Pt,o=new Po,l=new Do,c={},h=t.maxTextureSize,f={[qn]:Kt,[Kt]:qn,[_t]:_t},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:P_,fragmentShader:D_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Dt;p.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new xt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ii;let m=this.type;this.render=function(w,C,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Uu&&(Je("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ii);let S=i.getRenderTarget(),D=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ui),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=m!==this.type;z&&C.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(U=>U.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,U=w.length;G<U;G++){let N=w[G],F=N.shadow;if(F===void 0){Je("WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||z===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===pr){if(N.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new An(s.x,s.y,{format:vs,type:fi,minFilter:cn,magFilter:cn,generateMipmaps:!1}),F.map.texture.name=N.name+".shadowMap",F.map.depthTexture=new qi(s.x,s.y,Pn),F.map.depthTexture.name=N.name+".shadowMapDepth",F.map.depthTexture.format=oi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=sn,F.map.depthTexture.magFilter=sn}else N.isPointLight?(F.map=new Bl(s.x),F.map.depthTexture=new So(s.x,Kn)):(F.map=new An(s.x,s.y),F.map.depthTexture=new qi(s.x,s.y,Kn)),F.map.depthTexture.name=N.name+".shadowMap",F.map.depthTexture.format=oi,this.type===Ii?(F.map.depthTexture.compareFunction=W?Ul:Fl,F.map.depthTexture.minFilter=cn,F.map.depthTexture.magFilter=cn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=sn,F.map.depthTexture.magFilter=sn);F.camera.updateProjectionMatrix()}let K=F.map.isWebGLCubeRenderTarget?6:1;for(let te=0;te<K;te++){if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,te),i.clear();else{te===0&&(i.setRenderTarget(F.map),i.clear());let Q=F.getViewport(te);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(a)}if(N.isPointLight){let Q=F.camera,me=F.matrix,Ye=N.distance||Q.far;Ye!==Q.far&&(Q.far=Ye,Q.updateProjectionMatrix()),ba.setFromMatrixPosition(N.matrixWorld),Q.position.copy(ba),_h.copy(Q.position),_h.add(L_[te]),Q.up.copy(F_[te]),Q.lookAt(_h),Q.updateMatrixWorld(),me.makeTranslation(-ba.x,-ba.y,-ba.z),Xf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Xf,Q.coordinateSystem,Q.reversedDepth)}else F.updateMatrices(N);n=F.getFrustum(),y(C,M,F.camera,N,this.type)}F.isPointLightShadow!==!0&&this.type===pr&&_(F,M),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,D,I)};function _(w,C){let M=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new An(s.x,s.y,{format:vs,type:fi})),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,M,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,M,d,v,null)}function x(w,C,M,S){let D=null,I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)D=I;else if(D=M.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=D.uuid,z=C.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let U=G[z];U===void 0&&(U=D.clone(),G[z]=U,C.addEventListener("dispose",E)),D=U}if(D.visible=C.visible,D.wireframe=C.wireframe,S===pr?D.side=C.shadowSide!==null?C.shadowSide:C.side:D.side=C.shadowSide!==null?C.shadowSide:f[C.side],D.alphaMap=C.alphaMap,D.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,D.map=C.map,D.clipShadows=C.clipShadows,D.clippingPlanes=C.clippingPlanes,D.clipIntersection=C.clipIntersection,D.displacementMap=C.displacementMap,D.displacementScale=C.displacementScale,D.displacementBias=C.displacementBias,D.wireframeLinewidth=C.wireframeLinewidth,D.linewidth=C.linewidth,M.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let O=i.properties.get(D);O.light=M}return D}function y(w,C,M,S,D){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===pr)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let z=e.update(w),G=w.material;if(Array.isArray(G)){let U=z.groups;for(let N=0,F=U.length;N<F;N++){let V=U[N],W=G[V.materialIndex];if(W&&W.visible){let K=x(w,W,S,D);w.onBeforeShadow(i,w,C,M,z,K,V),i.renderBufferDirect(M,null,z,K,w,V),w.onAfterShadow(i,w,C,M,z,K,V)}}}else if(G.visible){let U=x(w,G,S,D);w.onBeforeShadow(i,w,C,M,z,U,null),i.renderBufferDirect(M,null,z,U,w,null),w.onAfterShadow(i,w,C,M,z,U,null)}}let O=w.children;for(let z=0,G=O.length;z<G;z++)y(O[z],C,M,S,D)}function E(w){w.target.removeEventListener("dispose",E);for(let M in c){let S=c[M],D=w.target.uuid;D in S&&(S[D].dispose(),delete S[D])}}}function N_(i,e){function t(){let B=!1,xe=new Pt,de=null,Le=new Pt(0,0,0,0);return{setMask:function(fe){de!==fe&&!B&&(i.colorMask(fe,fe,fe,fe),de=fe)},setLocked:function(fe){B=fe},setClear:function(fe,ee,ke,nt,bt){bt===!0&&(fe*=nt,ee*=nt,ke*=nt),xe.set(fe,ee,ke,nt),Le.equals(xe)===!1&&(i.clearColor(fe,ee,ke,nt),Le.copy(xe))},reset:function(){B=!1,de=null,Le.set(-1,0,0,0)}}}function n(){let B=!1,xe=!1,de=null,Le=null,fe=null;return{setReversed:function(ee){if(xe!==ee){let ke=e.get("EXT_clip_control");ee?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),xe=ee;let nt=fe;fe=null,this.setClear(nt)}},getReversed:function(){return xe},setTest:function(ee){ee?ae(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(ee){de!==ee&&!B&&(i.depthMask(ee),de=ee)},setFunc:function(ee){if(xe&&(ee=gf[ee]),Le!==ee){switch(ee){case co:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=ee}},setLocked:function(ee){B=ee},setClear:function(ee){fe!==ee&&(fe=ee,xe&&(ee=1-ee),i.clearDepth(ee))},reset:function(){B=!1,de=null,Le=null,fe=null,xe=!1}}}function s(){let B=!1,xe=null,de=null,Le=null,fe=null,ee=null,ke=null,nt=null,bt=null;return{setTest:function(yt){B||(yt?ae(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(yt){xe!==yt&&!B&&(i.stencilMask(yt),xe=yt)},setFunc:function(yt,bn,kn){(de!==yt||Le!==bn||fe!==kn)&&(i.stencilFunc(yt,bn,kn),de=yt,Le=bn,fe=kn)},setOp:function(yt,bn,kn){(ee!==yt||ke!==bn||nt!==kn)&&(i.stencilOp(yt,bn,kn),ee=yt,ke=bn,nt=kn)},setLocked:function(yt){B=yt},setClear:function(yt){bt!==yt&&(i.clearStencil(yt),bt=yt)},reset:function(){B=!1,xe=null,de=null,Le=null,fe=null,ee=null,ke=null,nt=null,bt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,x=null,y=null,E=null,w=null,C=new we(0,0,0),M=0,S=!1,D=null,I=null,O=null,z=null,G=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=F>=1):V.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=F>=2);let W=null,K={},te=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),me=new Pt().fromArray(te),Ye=new Pt().fromArray(Q);function Pe(B,xe,de,Le){let fe=new Uint8Array(4),ee=i.createTexture();i.bindTexture(B,ee),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<de;ke++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(xe+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ee}let H={};H[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(ds),re(!1),Me(Hc),ae(i.CULL_FACE),$(ui);function ae(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function se(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function be(B,xe){return f[B]!==xe?(i.bindFramebuffer(B,xe),f[B]=xe,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xe),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Te(B,xe){let de=d,Le=!1;if(B){de=u.get(xe),de===void 0&&(de=[],u.set(xe,de));let fe=B.textures;if(de.length!==fe.length||de[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,ke=fe.length;ee<ke;ee++)de[ee]=i.COLOR_ATTACHMENT0+ee;de.length=fe.length,Le=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Le=!0);Le&&i.drawBuffers(de)}function De(B){return p!==B?(i.useProgram(B),p=B,!0):!1}let Fe={[Wi]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[Bu]:i.FUNC_REVERSE_SUBTRACT};Fe[zu]=i.MIN,Fe[ku]=i.MAX;let Be={[Hu]:i.ZERO,[Vu]:i.ONE,[Gu]:i.SRC_COLOR,[oo]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[Wu]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[qu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[Ku]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[Qu]:i.ONE_MINUS_CONSTANT_ALPHA};function $(B,xe,de,Le,fe,ee,ke,nt,bt,yt){if(B===ui){v===!0&&(se(i.BLEND),v=!1);return}if(v===!1&&(ae(i.BLEND),v=!0),B!==Nu){if(B!==g||yt!==S){if((m!==Wi||y!==Wi)&&(i.blendEquation(i.FUNC_ADD),m=Wi,y=Wi),yt)switch(B){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pa:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",B);break}else switch(B){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",B);break}_=null,x=null,E=null,w=null,C.set(0,0,0),M=0,g=B,S=yt}return}fe=fe||xe,ee=ee||de,ke=ke||Le,(xe!==m||fe!==y)&&(i.blendEquationSeparate(Fe[xe],Fe[fe]),m=xe,y=fe),(de!==_||Le!==x||ee!==E||ke!==w)&&(i.blendFuncSeparate(Be[de],Be[Le],Be[ee],Be[ke]),_=de,x=Le,E=ee,w=ke),(nt.equals(C)===!1||bt!==M)&&(i.blendColor(nt.r,nt.g,nt.b,bt),C.copy(nt),M=bt),g=B,S=!1}function oe(B,xe){B.side===_t?se(i.CULL_FACE):ae(i.CULL_FACE);let de=B.side===Kt;xe&&(de=!de),re(de),B.blending===fs&&B.transparent===!1?$(ui):$(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Le=B.stencilWrite;o.setTest(Le),Le&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),He(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(B){D!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),D=B)}function Me(B){B!==Lu?(ae(i.CULL_FACE),B!==I&&(B===Hc?i.cullFace(i.BACK):B===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),I=B}function R(B){B!==O&&(N&&i.lineWidth(B),O=B)}function He(B,xe,de){B?(ae(i.POLYGON_OFFSET_FILL),(z!==xe||G!==de)&&(z=xe,G=de,a.getReversed()&&(xe=-xe),i.polygonOffset(xe,de))):se(i.POLYGON_OFFSET_FILL)}function Se(B){B?ae(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Ze(B){B===void 0&&(B=i.TEXTURE0+U-1),W!==B&&(i.activeTexture(B),W=B)}function _e(B,xe,de){de===void 0&&(W===null?de=i.TEXTURE0+U-1:de=W);let Le=K[de];Le===void 0&&(Le={type:void 0,texture:void 0},K[de]=Le),(Le.type!==B||Le.texture!==xe)&&(W!==de&&(i.activeTexture(de),W=de),i.bindTexture(B,xe||H[B]),Le.type=B,Le.texture=xe)}function A(){let B=K[W];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function J(){try{i.texSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ne(){try{i.texSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ge(){try{i.texStorage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function Ge(){try{i.texStorage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function $e(){try{i.texImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function le(){try{i.texImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function pe(B){me.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),me.copy(B))}function Ue(B){Ye.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Ye.copy(B))}function ze(B,xe){let de=c.get(xe);de===void 0&&(de=new WeakMap,c.set(xe,de));let Le=de.get(B);Le===void 0&&(Le=i.getUniformBlockIndex(xe,B.name),de.set(B,Le))}function Ae(B,xe){let Le=c.get(xe).get(B);l.get(xe)!==Le&&(i.uniformBlockBinding(xe,Le,B.__bindingPointIndex),l.set(xe,Le))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,K={},f={},u=new WeakMap,d=[],p=null,v=!1,g=null,m=null,_=null,x=null,y=null,E=null,w=null,C=new we(0,0,0),M=0,S=!1,D=null,I=null,O=null,z=null,G=null,me.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:se,bindFramebuffer:be,drawBuffers:Te,useProgram:De,setBlending:$,setMaterial:oe,setFlipSided:re,setCullFace:Me,setLineWidth:R,setPolygonOffset:He,setScissorTest:Se,activeTexture:Ze,bindTexture:_e,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:L,texImage2D:$e,texImage3D:le,updateUBOMapping:ze,uniformBlockBinding:Ae,texStorage2D:ge,texStorage3D:Ge,texSubImage2D:J,texSubImage3D:ne,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ie,scissor:pe,viewport:Ue,reset:rt}}function O_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,b){return d?new OffscreenCanvas(A,b):js("canvas")}function v(A,b,L){let J=1,ne=_e(A);if((ne.width>L||ne.height>L)&&(J=L/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let Z=Math.floor(J*ne.width),Ie=Math.floor(J*ne.height);f===void 0&&(f=p(Z,Ie));let ge=b?p(Z,Ie):f;return ge.width=Z,ge.height=Ie,ge.getContext("2d").drawImage(A,0,0,Z,Ie),Je("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+Ie+")."),ge}else return"data"in A&&Je("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,b,L,J,ne=!1){if(A!==null){if(i[A]!==void 0)return i[A];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=b;if(b===i.RED&&(L===i.FLOAT&&(Z=i.R32F),L===i.HALF_FLOAT&&(Z=i.R16F),L===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(Z=i.R8UI),L===i.UNSIGNED_SHORT&&(Z=i.R16UI),L===i.UNSIGNED_INT&&(Z=i.R32UI),L===i.BYTE&&(Z=i.R8I),L===i.SHORT&&(Z=i.R16I),L===i.INT&&(Z=i.R32I)),b===i.RG&&(L===i.FLOAT&&(Z=i.RG32F),L===i.HALF_FLOAT&&(Z=i.RG16F),L===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(Z=i.RG8UI),L===i.UNSIGNED_SHORT&&(Z=i.RG16UI),L===i.UNSIGNED_INT&&(Z=i.RG32UI),L===i.BYTE&&(Z=i.RG8I),L===i.SHORT&&(Z=i.RG16I),L===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),L===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),L===i.UNSIGNED_INT&&(Z=i.RGB32UI),L===i.BYTE&&(Z=i.RGB8I),L===i.SHORT&&(Z=i.RGB16I),L===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),L===i.UNSIGNED_INT&&(Z=i.RGBA32UI),L===i.BYTE&&(Z=i.RGBA8I),L===i.SHORT&&(Z=i.RGBA16I),L===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let Ie=ne?zr:gt.getTransfer(J);L===i.FLOAT&&(Z=i.RGBA32F),L===i.HALF_FLOAT&&(Z=i.RGBA16F),L===i.UNSIGNED_BYTE&&(Z=Ie===St?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(A,b){let L;return A?b===null||b===Kn||b===gr?L=i.DEPTH24_STENCIL8:b===Pn?L=i.DEPTH32F_STENCIL8:b===mr&&(L=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Kn||b===gr?L=i.DEPTH_COMPONENT24:b===Pn?L=i.DEPTH_COMPONENT32F:b===mr&&(L=i.DEPTH_COMPONENT16),L}function E(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==sn&&A.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){let b=A.target;b.removeEventListener("dispose",w),M(b),b.isVideoTexture&&h.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),D(b)}function M(A){let b=n.get(A);if(b.__webglInit===void 0)return;let L=A.source,J=u.get(L);if(J){let ne=J[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(A),Object.keys(J).length===0&&u.delete(L)}n.remove(A)}function S(A){let b=n.get(A);i.deleteTexture(b.__webglTexture);let L=A.source,J=u.get(L);delete J[b.__cacheKey],a.memory.textures--}function D(A){let b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ne=0;ne<b.__webglFramebuffer[J].length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[J][ne]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let L=A.textures;for(let J=0,ne=L.length;J<ne;J++){let Z=n.get(L[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(L[J])}n.remove(A)}let I=0;function O(){I=0}function z(){let A=I;return A>=s.maxTextures&&Je("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function G(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function U(A,b){let L=n.get(A);if(A.isVideoTexture&&Se(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&L.__version!==A.version){let J=A.image;if(J===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{H(L,A,b);return}}else A.isExternalTexture&&(L.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+b)}function N(A,b){let L=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&L.__version!==A.version){H(L,A,b);return}else A.isExternalTexture&&(L.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+b)}function F(A,b){let L=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&L.__version!==A.version){H(L,A,b);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+b)}function V(A,b){let L=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&L.__version!==A.version){ae(L,A,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+b)}let W={[ai]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},K={[sn]:i.NEAREST,[sf]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},te={[of]:i.NEVER,[ff]:i.ALWAYS,[lf]:i.LESS,[Fl]:i.LEQUAL,[cf]:i.EQUAL,[Ul]:i.GEQUAL,[hf]:i.GREATER,[uf]:i.NOTEQUAL};function Q(A,b){if(b.type===Pn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===cn||b.magFilter===Zo||b.magFilter===ga||b.magFilter===ji||b.minFilter===cn||b.minFilter===Zo||b.minFilter===ga||b.minFilter===ji)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,W[b.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,W[b.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,W[b.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,K[b.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,K[b.minFilter]),b.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==ga&&b.minFilter!==ji||b.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function me(A,b){let L=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",w));let J=b.source,ne=u.get(J);ne===void 0&&(ne={},u.set(J,ne));let Z=G(b);if(Z!==A.__cacheKey){ne[Z]===void 0&&(ne[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),ne[Z].usedTimes++;let Ie=ne[A.__cacheKey];Ie!==void 0&&(ne[A.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(b)),A.__cacheKey=Z,A.__webglTexture=ne[Z].texture}return L}function Ye(A,b,L){return Math.floor(Math.floor(A/L)/b)}function Pe(A,b,L,J){let Z=A.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,L,J,b.data);else{Z.sort((le,pe)=>le.start-pe.start);let Ie=0;for(let le=1;le<Z.length;le++){let pe=Z[Ie],Ue=Z[le],ze=pe.start+pe.count,Ae=Ye(Ue.start,b.width,4),rt=Ye(pe.start,b.width,4);Ue.start<=ze+1&&Ae===rt&&Ye(Ue.start+Ue.count-1,b.width,4)===Ae?pe.count=Math.max(pe.count,Ue.start+Ue.count-pe.start):(++Ie,Z[Ie]=Ue)}Z.length=Ie+1;let ge=i.getParameter(i.UNPACK_ROW_LENGTH),Ge=i.getParameter(i.UNPACK_SKIP_PIXELS),$e=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let le=0,pe=Z.length;le<pe;le++){let Ue=Z[le],ze=Math.floor(Ue.start/4),Ae=Math.ceil(Ue.count/4),rt=ze%b.width,B=Math.floor(ze/b.width),xe=Ae,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,rt,B,xe,de,L,J,b.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,$e)}}function H(A,b,L){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let ne=me(A,b),Z=b.source;t.bindTexture(J,A.__webglTexture,i.TEXTURE0+L);let Ie=n.get(Z);if(Z.version!==Ie.__version||ne===!0){t.activeTexture(i.TEXTURE0+L);let ge=gt.getPrimaries(gt.workingColorSpace),Ge=b.colorSpace===jn?null:gt.getPrimaries(b.colorSpace),$e=b.colorSpace===jn||ge===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let le=v(b.image,!1,s.maxTextureSize);le=Ze(b,le);let pe=r.convert(b.format,b.colorSpace),Ue=r.convert(b.type),ze=x(b.internalFormat,pe,Ue,b.colorSpace,b.isVideoTexture);Q(J,b);let Ae,rt=b.mipmaps,B=b.isVideoTexture!==!0,xe=Ie.__version===void 0||ne===!0,de=Z.dataReady,Le=E(b,le);if(b.isDepthTexture)ze=y(b.format===Qi,b.type),xe&&(B?t.texStorage2D(i.TEXTURE_2D,1,ze,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,ze,le.width,le.height,0,pe,Ue,null));else if(b.isDataTexture)if(rt.length>0){B&&xe&&t.texStorage2D(i.TEXTURE_2D,Le,ze,rt[0].width,rt[0].height);for(let fe=0,ee=rt.length;fe<ee;fe++)Ae=rt[fe],B?de&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ae.width,Ae.height,pe,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,fe,ze,Ae.width,Ae.height,0,pe,Ue,Ae.data);b.generateMipmaps=!1}else B?(xe&&t.texStorage2D(i.TEXTURE_2D,Le,ze,le.width,le.height),de&&Pe(b,le,pe,Ue)):t.texImage2D(i.TEXTURE_2D,0,ze,le.width,le.height,0,pe,Ue,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){B&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,ze,rt[0].width,rt[0].height,le.depth);for(let fe=0,ee=rt.length;fe<ee;fe++)if(Ae=rt[fe],b.format!==Dn)if(pe!==null)if(B){if(de)if(b.layerUpdates.size>0){let ke=fh(Ae.width,Ae.height,b.format,b.type);for(let nt of b.layerUpdates){let bt=Ae.data.subarray(nt*ke/Ae.data.BYTES_PER_ELEMENT,(nt+1)*ke/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,nt,Ae.width,Ae.height,1,pe,bt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Ae.width,Ae.height,le.depth,pe,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,ze,Ae.width,Ae.height,le.depth,0,Ae.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Ae.width,Ae.height,le.depth,pe,Ue,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,ze,Ae.width,Ae.height,le.depth,0,pe,Ue,Ae.data)}else{B&&xe&&t.texStorage2D(i.TEXTURE_2D,Le,ze,rt[0].width,rt[0].height);for(let fe=0,ee=rt.length;fe<ee;fe++)Ae=rt[fe],b.format!==Dn?pe!==null?B?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Ae.width,Ae.height,pe,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,ze,Ae.width,Ae.height,0,Ae.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?de&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ae.width,Ae.height,pe,Ue,Ae.data):t.texImage2D(i.TEXTURE_2D,fe,ze,Ae.width,Ae.height,0,pe,Ue,Ae.data)}else if(b.isDataArrayTexture)if(B){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,ze,le.width,le.height,le.depth),de)if(b.layerUpdates.size>0){let fe=fh(le.width,le.height,b.format,b.type);for(let ee of b.layerUpdates){let ke=le.data.subarray(ee*fe/le.data.BYTES_PER_ELEMENT,(ee+1)*fe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,le.width,le.height,1,pe,Ue,ke)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,pe,Ue,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,le.width,le.height,le.depth,0,pe,Ue,le.data);else if(b.isData3DTexture)B?(xe&&t.texStorage3D(i.TEXTURE_3D,Le,ze,le.width,le.height,le.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,pe,Ue,le.data)):t.texImage3D(i.TEXTURE_3D,0,ze,le.width,le.height,le.depth,0,pe,Ue,le.data);else if(b.isFramebufferTexture){if(xe)if(B)t.texStorage2D(i.TEXTURE_2D,Le,ze,le.width,le.height);else{let fe=le.width,ee=le.height;for(let ke=0;ke<Le;ke++)t.texImage2D(i.TEXTURE_2D,ke,ze,fe,ee,0,pe,Ue,null),fe>>=1,ee>>=1}}else if(rt.length>0){if(B&&xe){let fe=_e(rt[0]);t.texStorage2D(i.TEXTURE_2D,Le,ze,fe.width,fe.height)}for(let fe=0,ee=rt.length;fe<ee;fe++)Ae=rt[fe],B?de&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,pe,Ue,Ae):t.texImage2D(i.TEXTURE_2D,fe,ze,pe,Ue,Ae);b.generateMipmaps=!1}else if(B){if(xe){let fe=_e(le);t.texStorage2D(i.TEXTURE_2D,Le,ze,fe.width,fe.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ue,le)}else t.texImage2D(i.TEXTURE_2D,0,ze,pe,Ue,le);g(b)&&m(J),Ie.__version=Z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ae(A,b,L){if(b.image.length!==6)return;let J=me(A,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+L);let Z=n.get(ne);if(ne.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+L);let Ie=gt.getPrimaries(gt.workingColorSpace),ge=b.colorSpace===jn?null:gt.getPrimaries(b.colorSpace),Ge=b.colorSpace===jn||Ie===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let $e=b.isCompressedTexture||b.image[0].isCompressedTexture,le=b.image[0]&&b.image[0].isDataTexture,pe=[];for(let ee=0;ee<6;ee++)!$e&&!le?pe[ee]=v(b.image[ee],!0,s.maxCubemapSize):pe[ee]=le?b.image[ee].image:b.image[ee],pe[ee]=Ze(b,pe[ee]);let Ue=pe[0],ze=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),rt=x(b.internalFormat,ze,Ae,b.colorSpace),B=b.isVideoTexture!==!0,xe=Z.__version===void 0||J===!0,de=ne.dataReady,Le=E(b,Ue);Q(i.TEXTURE_CUBE_MAP,b);let fe;if($e){B&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,rt,Ue.width,Ue.height);for(let ee=0;ee<6;ee++){fe=pe[ee].mipmaps;for(let ke=0;ke<fe.length;ke++){let nt=fe[ke];b.format!==Dn?ze!==null?B?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke,0,0,nt.width,nt.height,ze,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke,rt,nt.width,nt.height,0,nt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke,0,0,nt.width,nt.height,ze,Ae,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke,rt,nt.width,nt.height,0,ze,Ae,nt.data)}}}else{if(fe=b.mipmaps,B&&xe){fe.length>0&&Le++;let ee=_e(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,rt,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(le){B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,pe[ee].width,pe[ee].height,ze,Ae,pe[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,pe[ee].width,pe[ee].height,0,ze,Ae,pe[ee].data);for(let ke=0;ke<fe.length;ke++){let bt=fe[ke].image[ee].image;B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke+1,0,0,bt.width,bt.height,ze,Ae,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke+1,rt,bt.width,bt.height,0,ze,Ae,bt.data)}}else{B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ze,Ae,pe[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,rt,ze,Ae,pe[ee]);for(let ke=0;ke<fe.length;ke++){let nt=fe[ke];B?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke+1,0,0,ze,Ae,nt.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke+1,rt,ze,Ae,nt.image[ee])}}}g(b)&&m(i.TEXTURE_CUBE_MAP),Z.__version=ne.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function se(A,b,L,J,ne,Z){let Ie=r.convert(L.format,L.colorSpace),ge=r.convert(L.type),Ge=x(L.internalFormat,Ie,ge,L.colorSpace),$e=n.get(b),le=n.get(L);if(le.__renderTarget=b,!$e.__hasExternalTextures){let pe=Math.max(1,b.width>>Z),Ue=Math.max(1,b.height>>Z);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Z,Ge,pe,Ue,b.depth,0,Ie,ge,null):t.texImage2D(ne,Z,Ge,pe,Ue,0,Ie,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),He(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ne,le.__webglTexture,0,R(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ne,le.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(A,b,L){if(i.bindRenderbuffer(i.RENDERBUFFER,A),b.depthBuffer){let J=b.depthTexture,ne=J&&J.isDepthTexture?J.type:null,Z=y(b.stencilBuffer,ne),Ie=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;He(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R(b),Z,b.width,b.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,R(b),Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,A)}else{let J=b.textures;for(let ne=0;ne<J.length;ne++){let Z=J[ne],Ie=r.convert(Z.format,Z.colorSpace),ge=r.convert(Z.type),Ge=x(Z.internalFormat,Ie,ge,Z.colorSpace);He(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,R(b),Ge,b.width,b.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,R(b),Ge,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(A,b,L){let J=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(b.depthTexture);if(ne.__renderTarget=b,(!ne.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J){if(ne.__webglInit===void 0&&(ne.__webglInit=!0,b.depthTexture.addEventListener("dispose",w)),ne.__webglTexture===void 0){ne.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Q(i.TEXTURE_CUBE_MAP,b.depthTexture);let $e=r.convert(b.depthTexture.format),le=r.convert(b.depthTexture.type),pe;b.depthTexture.format===oi?pe=i.DEPTH_COMPONENT24:b.depthTexture.format===Qi&&(pe=i.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,pe,b.width,b.height,0,$e,le,null)}}else U(b.depthTexture,0);let Z=ne.__webglTexture,Ie=R(b),ge=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,Ge=b.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===oi)He(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ge,ge,Z,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ge,ge,Z,0);else if(b.depthTexture.format===Qi)He(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ge,ge,Z,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ge,ge,Z,0);else throw new Error("Unknown depthTexture format")}function De(A){let b=n.get(A),L=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=J}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(L)for(let J=0;J<6;J++)Te(b.__webglFramebuffer[J],A,J);else{let J=A.texture.mipmaps;J&&J.length>0?Te(b.__webglFramebuffer[0],A,0):Te(b.__webglFramebuffer,A,0)}else if(L){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),be(b.__webglDepthbuffer[J],A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Z)}}else{let J=A.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),be(b.__webglDepthbuffer,A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(A,b,L){let J=n.get(A);b!==void 0&&se(J.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&De(A)}function Be(A){let b=A.texture,L=n.get(A),J=n.get(b);A.addEventListener("dispose",C);let ne=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Ie=ne.length>1;if(Ie||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),Z){L.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0){L.__webglFramebuffer[ge]=[];for(let Ge=0;Ge<b.mipmaps.length;Ge++)L.__webglFramebuffer[ge][Ge]=i.createFramebuffer()}else L.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){L.__webglFramebuffer=[];for(let ge=0;ge<b.mipmaps.length;ge++)L.__webglFramebuffer[ge]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ge=0,Ge=ne.length;ge<Ge;ge++){let $e=n.get(ne[ge]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&He(A)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ge=0;ge<ne.length;ge++){let Ge=ne[ge];L.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[ge]);let $e=r.convert(Ge.format,Ge.colorSpace),le=r.convert(Ge.type),pe=x(Ge.internalFormat,$e,le,Ge.colorSpace,A.isXRRenderTarget===!0),Ue=R(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,pe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,L.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),be(L.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Q(i.TEXTURE_CUBE_MAP,b);for(let ge=0;ge<6;ge++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ge=0;Ge<b.mipmaps.length;Ge++)se(L.__webglFramebuffer[ge][Ge],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ge);else se(L.__webglFramebuffer[ge],A,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ge=0,Ge=ne.length;ge<Ge;ge++){let $e=ne[ge],le=n.get($e),pe=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,le.__webglTexture),Q(pe,$e),se(L.__webglFramebuffer,A,$e,i.COLOR_ATTACHMENT0+ge,pe,0),g($e)&&m(pe)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,J.__webglTexture),Q(ge,b),b.mipmaps&&b.mipmaps.length>0)for(let Ge=0;Ge<b.mipmaps.length;Ge++)se(L.__webglFramebuffer[Ge],A,b,i.COLOR_ATTACHMENT0,ge,Ge);else se(L.__webglFramebuffer,A,b,i.COLOR_ATTACHMENT0,ge,0);g(b)&&m(ge),t.unbindTexture()}A.depthBuffer&&De(A)}function $(A){let b=A.textures;for(let L=0,J=b.length;L<J;L++){let ne=b[L];if(g(ne)){let Z=_(A),Ie=n.get(ne).__webglTexture;t.bindTexture(Z,Ie),m(Z),t.unbindTexture()}}}let oe=[],re=[];function Me(A){if(A.samples>0){if(He(A)===!1){let b=A.textures,L=A.width,J=A.height,ne=i.COLOR_BUFFER_BIT,Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(A),ge=b.length>1;if(ge)for(let $e=0;$e<b.length;$e++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Ge=A.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let $e=0;$e<b.length;$e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[$e]);let le=n.get(b[$e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,L,J,0,0,L,J,ne,i.NEAREST),l===!0&&(oe.length=0,re.length=0,oe.push(i.COLOR_ATTACHMENT0+$e),A.depthBuffer&&A.resolveDepthBuffer===!1&&(oe.push(Z),re.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let $e=0;$e<b.length;$e++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[$e]);let le=n.get(b[$e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$e,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function R(A){return Math.min(s.maxSamples,A.samples)}function He(A){let b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Se(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Ze(A,b){let L=A.colorSpace,J=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||L!==ps&&L!==jn&&(gt.getTransfer(L)===St?(J!==Dn||ne!==Mn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",L)),b}function _e(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=F,this.setTextureCube=V,this.rebindTextures=Fe,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=se,this.useMultisampledRTT=He,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function B_(i,e){function t(n,s=jn){let r,a=gt.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===Dn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===el)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===xa||n===_a||n===va||n===ya)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ul)return r.COMPRESSED_RG11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===bl||n===Sl||n===wl||n===El||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Cl||n===Rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Pl||n===Dl||n===Ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding!="undefined",g=new Th,m={},_=t.getContextAttributes(),x=null,y=null,E=[],w=[],C=new ve,M=null,S=new Zt;S.viewport=new Pt;let D=new Zt;D.viewport=new Pt;let I=[S,D],O=new Xo,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ae=E[H];return ae===void 0&&(ae=new nr,E[H]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(H){let ae=E[H];return ae===void 0&&(ae=new nr,E[H]=ae),ae.getGripSpace()},this.getHand=function(H){let ae=E[H];return ae===void 0&&(ae=new nr,E[H]=ae),ae.getHandSpace()};function U(H){let ae=w.indexOf(H.inputSource);if(ae===-1)return;let se=E[ae];se!==void 0&&(se.update(H.inputSource,H.frame,c||a),se.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let H=0;H<E.length;H++){let ae=w[H];ae!==null&&(w[H]=null,E[H].disconnect(ae))}z=null,G=null,g.reset();for(let H in m)delete m[H];e.setRenderTarget(x),d=null,u=null,f=null,s=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,be=null,Te=null;_.depth&&(Te=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=_.stencil?Qi:oi,be=_.stencil?gr:Kn);let De={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(De),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new An(u.textureWidth,u.textureHeight,{format:Dn,type:Mn,depthTexture:new qi(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new An(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(H){for(let ae=0;ae<H.removed.length;ae++){let se=H.removed[ae],be=w.indexOf(se);be>=0&&(w[be]=null,E[be].disconnect(se))}for(let ae=0;ae<H.added.length;ae++){let se=H.added[ae],be=w.indexOf(se);if(be===-1){for(let De=0;De<E.length;De++)if(De>=w.length){w.push(se),be=De;break}else if(w[De]===null){w[De]=se,be=De;break}if(be===-1)break}let Te=E[be];Te&&Te.connect(se)}}let V=new P,W=new P;function K(H,ae,se){V.setFromMatrixPosition(ae.matrixWorld),W.setFromMatrixPosition(se.matrixWorld);let be=V.distanceTo(W),Te=ae.projectionMatrix.elements,De=se.projectionMatrix.elements,Fe=Te[14]/(Te[10]-1),Be=Te[14]/(Te[10]+1),$=(Te[9]+1)/Te[5],oe=(Te[9]-1)/Te[5],re=(Te[8]-1)/Te[0],Me=(De[8]+1)/De[0],R=Fe*re,He=Fe*Me,Se=be/(-re+Me),Ze=Se*-re;if(ae.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ze),H.translateZ(Se),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Te[10]===-1)H.projectionMatrix.copy(ae.projectionMatrix),H.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let _e=Fe+Se,A=Be+Se,b=R-Ze,L=He+(be-Ze),J=$*Be/A*_e,ne=oe*Be/A*_e;H.projectionMatrix.makePerspective(b,L,J,ne,_e,A),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function te(H,ae){ae===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ae.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ae=H.near,se=H.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(se=g.depthFar)),O.near=D.near=S.near=ae,O.far=D.far=S.far=se,(z!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,G=O.far),O.layers.mask=H.layers.mask|6,S.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let be=H.parent,Te=O.cameras;te(O,be);for(let De=0;De<Te.length;De++)te(Te[De],be);Te.length===2?K(O,S,D):O.projectionMatrix.copy(S.projectionMatrix),Q(H,O,be)};function Q(H,ae,se){se===null?H.matrix.copy(ae.matrixWorld):(H.matrix.copy(se.matrixWorld),H.matrix.invert(),H.matrix.multiply(ae.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ae.projectionMatrix),H.projectionMatrixInverse.copy(ae.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=er*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(H){return m[H]};let me=null;function Ye(H,ae){if(h=ae.getViewerPose(c||a),p=ae,h!==null){let se=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let be=!1;se.length!==O.cameras.length&&(O.cameras.length=0,be=!0);for(let Be=0;Be<se.length;Be++){let $=se[Be],oe=null;if(d!==null)oe=d.getViewport($);else{let Me=f.getViewSubImage(u,$);oe=Me.viewport,Be===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let re=I[Be];re===void 0&&(re=new Zt,re.layers.enable(Be),re.viewport=new Pt,I[Be]=re),re.matrix.fromArray($.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray($.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(oe.x,oe.y,oe.width,oe.height),Be===0&&(O.matrix.copy(re.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),be===!0&&O.cameras.push(re)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Be=f.getDepthInformation(se[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Be=0;Be<se.length;Be++){let $=se[Be].camera;if($){let oe=m[$];oe||(oe=new Kr,m[$]=oe);let re=f.getCameraImage($);oe.sourceTexture=re}}}}for(let se=0;se<E.length;se++){let be=w[se],Te=E[se];be!==null&&Te!==void 0&&Te.update(be,ae,c||a)}me&&me(H,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}let Pe=new qf;Pe.setAnimationLoop(Ye),this.setAnimationLoop=function(H){me=H},this.dispose=function(){}}},bs=new Nt,H_=new et;function V_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ch(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,x,y){m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),x=_.envMap,y=_.envMapRotation;x&&(g.envMap.value=x,bs.copy(y),bs.x*=-1,bs.y*=-1,bs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(bs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){let y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=s[_.id];y===void 0&&(p(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let E=x.program;n.updateUBOMapping(_,E);let w=e.render.frame;r[_.id]!==w&&(u(_),r[_.id]=w)}function h(_){let x=f();_.__bindingPointIndex=x;let y=i.createBuffer(),E=_.__size,w=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let x=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,C=y.length;w<C;w++){let M=Array.isArray(y[w])?y[w]:[y[w]];for(let S=0,D=M.length;S<D;S++){let I=M[S];if(d(I,w,S,E)===!0){let O=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],G=0;for(let U=0;U<z.length;U++){let N=z[U],F=v(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,O+G,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,G),G+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,x,y,E){let w=_.value,C=x+"_"+y;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{let M=E[C];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return E[C]=w,!0}else if(M.equals(w)===!1)return M.copy(w),!0}return!1}function p(_){let x=_.uniforms,y=0,E=16;for(let C=0,M=x.length;C<M;C++){let S=Array.isArray(x[C])?x[C]:[x[C]];for(let D=0,I=S.length;D<I;D++){let O=S[D],z=Array.isArray(O.value)?O.value:[O.value];for(let G=0,U=z.length;G<U;G++){let N=z[G],F=v(N),V=y%E,W=V%F.boundary,K=V+W;y+=W,K!==0&&E-K<F.storage&&(y+=E-K),O.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=F.storage}}}let w=y%E;return w>0&&(y+=E-w),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Je("WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var W_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function X_(){return di===null&&(di=new rr(W_,16,16,vs,fi),di.name="DFG_LUT",di.minFilter=cn,di.magFilter=cn,di.wrapS=ri,di.wrapT=ri,di.generateMipmaps=!1,di.needsUpdate=!0),di}var yr=class{constructor(e={}){let{canvas:t=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([tl,el,Qo]),m=new Set([Mn,Kn,mr,gr,Jo,Ko]),_=new Uint32Array(4),x=new Int32Array(4),y=null,E=null,w=[],C=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,D=!1;this._outputColorSpace=Vt;let I=0,O=0,z=null,G=-1,U=null,N=new Pt,F=new Pt,V=null,W=new we(0),K=0,te=t.width,Q=t.height,me=1,Ye=null,Pe=null,H=new Pt(0,0,te,Q),ae=new Pt(0,0,te,Q),se=!1,be=new ar,Te=!1,De=!1,Fe=new et,Be=new P,$=new Pt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Me(){return z===null?me:1}let R=n;function He(T,k){return t.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",bt,!1),R===null){let k="webgl2";if(R=He(k,T),R===null)throw He(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Qe("WebGLRenderer: "+T.message),T}let Se,Ze,_e,A,b,L,J,ne,Z,Ie,ge,Ge,$e,le,pe,Ue,ze,Ae,rt,B,xe,de,Le;function fe(){Se=new Qg(R),Se.init(),xe=new B_(R,Se),Ze=new Xg(R,Se,e,xe),_e=new N_(R,Se),Ze.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),A=new nx(R),b=new b_,L=new O_(R,Se,_e,b,Ze,xe,A),J=new jg(S),ne=new om(R),de=new Gg(R,ne),Z=new ex(R,ne,A,de),Ie=new sx(R,Z,ne,de,A),Ae=new ix(R,Ze,L),pe=new qg(b),ge=new M_(S,J,Se,Ze,de,pe),Ge=new V_(S,b),$e=new w_,le=new I_(Se),ze=new Vg(S,J,_e,Ie,p,l),Ue=new U_(S,Ie,Ze),Le=new G_(R,A,Ze,_e),rt=new Wg(R,Se,A),B=new tx(R,Se,A),A.programs=ge.programs,S.capabilities=Ze,S.extensions=Se,S.properties=b,S.renderLists=$e,S.shadowMap=Ue,S.state=_e,S.info=A}fe(),v!==Mn&&(M=new ax(v,t.width,t.height,s,r));let ee=new Ah(S,R);this.xr=ee,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=Se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T!==void 0&&(me=T,this.setSize(te,Q,!1))},this.getSize=function(T){return T.set(te,Q)},this.setSize=function(T,k,Y=!0){if(ee.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}te=T,Q=k,t.width=Math.floor(T*me),t.height=Math.floor(k*me),Y===!0&&(t.style.width=T+"px",t.style.height=k+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(te*me,Q*me).floor()},this.setDrawingBufferSize=function(T,k,Y){te=T,Q=k,me=Y,t.width=Math.floor(T*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(v===Mn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(H)},this.setViewport=function(T,k,Y,q){T.isVector4?H.set(T.x,T.y,T.z,T.w):H.set(T,k,Y,q),_e.viewport(N.copy(H).multiplyScalar(me).round())},this.getScissor=function(T){return T.copy(ae)},this.setScissor=function(T,k,Y,q){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,k,Y,q),_e.scissor(F.copy(ae).multiplyScalar(me).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){_e.setScissorTest(se=T)},this.setOpaqueSort=function(T){Ye=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Y=!0){let q=0;if(T){let X=!1;if(z!==null){let Ce=z.texture.format;X=g.has(Ce)}if(X){let Ce=z.texture.type,Oe=m.has(Ce),Re=ze.getClearColor(),Ve=ze.getClearAlpha(),Xe=Re.r,at=Re.g,ft=Re.b;Oe?(_[0]=Xe,_[1]=at,_[2]=ft,_[3]=Ve,R.clearBufferuiv(R.COLOR,0,_)):(x[0]=Xe,x[1]=at,x[2]=ft,x[3]=Ve,R.clearBufferiv(R.COLOR,0,x))}else q|=R.COLOR_BUFFER_BIT}k&&(q|=R.DEPTH_BUFFER_BIT),Y&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",bt,!1),ze.dispose(),$e.dispose(),le.dispose(),b.dispose(),J.dispose(),Ie.dispose(),de.dispose(),Le.dispose(),ge.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",j),ee.removeEventListener("sessionend",ce),ie.stop()};function ke(T){T.preventDefault(),ah("WebGLRenderer: Context Lost."),D=!0}function nt(){ah("WebGLRenderer: Context Restored."),D=!1;let T=A.autoReset,k=Ue.enabled,Y=Ue.autoUpdate,q=Ue.needsUpdate,X=Ue.type;fe(),A.autoReset=T,Ue.enabled=k,Ue.autoUpdate=Y,Ue.needsUpdate=q,Ue.type=X}function bt(T){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function yt(T){let k=T.target;k.removeEventListener("dispose",yt),bn(k)}function bn(T){kn(T),b.remove(T)}function kn(T){let k=b.get(T).programs;k!==void 0&&(k.forEach(function(Y){ge.releaseProgram(Y)}),T.isShaderMaterial&&ge.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Y,q,X,Ce){k===null&&(k=oe);let Oe=X.isMesh&&X.matrixWorld.determinant()<0,Re=Et(T,k,Y,q,X);_e.setMaterial(q,Oe);let Ve=Y.index,Xe=1;if(q.wireframe===!0){if(Ve=Z.getWireframeAttribute(Y),Ve===void 0)return;Xe=2}let at=Y.drawRange,ft=Y.attributes.position,qe=at.start*Xe,Tt=(at.start+at.count)*Xe;Ce!==null&&(qe=Math.max(qe,Ce.start*Xe),Tt=Math.min(Tt,(Ce.start+Ce.count)*Xe)),Ve!==null?(qe=Math.max(qe,0),Tt=Math.min(Tt,Ve.count)):ft!=null&&(qe=Math.max(qe,0),Tt=Math.min(Tt,ft.count));let Ht=Tt-qe;if(Ht<0||Ht===1/0)return;de.setup(X,q,Re,Y,Ve);let zt,At=rt;if(Ve!==null&&(zt=ne.get(Ve),At=B,At.setIndex(zt)),X.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*Me()),At.setMode(R.LINES)):At.setMode(R.TRIANGLES);else if(X.isLine){let fn=q.linewidth;fn===void 0&&(fn=1),_e.setLineWidth(fn*Me()),X.isLineSegments?At.setMode(R.LINES):X.isLineLoop?At.setMode(R.LINE_LOOP):At.setMode(R.LINE_STRIP)}else X.isPoints?At.setMode(R.POINTS):X.isSprite&&At.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)kr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))At.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let fn=X._multiDrawStarts,We=X._multiDrawCounts,wn=X._multiDrawCount,vt=Ve?ne.get(Ve).bytesPerElement:1,Hn=b.get(q).currentProgram.getUniforms();for(let ni=0;ni<wn;ni++)Hn.setValue(R,"_gl_DrawID",ni),At.render(fn[ni]/vt,We[ni])}else if(X.isInstancedMesh)At.renderInstances(qe,Ht,X.count);else if(Y.isInstancedBufferGeometry){let fn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,We=Math.min(Y.instanceCount,fn);At.renderInstances(qe,Ht,We)}else At.render(qe,Ht)};function Ql(T,k,Y){T.transparent===!0&&T.side===_t&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,dt(T,k,Y),T.side=qn,T.needsUpdate=!0,dt(T,k,Y),T.side=_t):dt(T,k,Y)}this.compile=function(T,k,Y=null){Y===null&&(Y=T),E=le.get(Y),E.init(k),C.push(E),Y.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights();let q=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ce=X.material;if(Ce)if(Array.isArray(Ce))for(let Oe=0;Oe<Ce.length;Oe++){let Re=Ce[Oe];Ql(Re,Y,X),q.add(Re)}else Ql(Ce,Y,X),q.add(Ce)}),E=C.pop(),q},this.compileAsync=function(T,k,Y=null){let q=this.compile(T,k,Y);return new Promise(X=>{function Ce(){if(q.forEach(function(Oe){b.get(Oe).currentProgram.isReady()&&q.delete(Oe)}),q.size===0){X(T);return}setTimeout(Ce,10)}Se.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ds=null;function Pa(T){Ds&&Ds(T)}function j(){ie.stop()}function ce(){ie.start()}let ie=new qf;ie.setAnimationLoop(Pa),typeof self!="undefined"&&ie.setContext(self),this.setAnimationLoop=function(T){Ds=T,ee.setAnimationLoop(T),T===null?ie.stop():ie.start()},ee.addEventListener("sessionstart",j),ee.addEventListener("sessionend",ce),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;let Y=ee.enabled===!0&&ee.isPresenting===!0,q=M!==null&&(z===null||Y)&&M.begin(S,z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(k),k=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(S,T,k,z),E=le.get(T,C.length),E.init(k),C.push(E),Fe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),be.setFromProjectionMatrix(Fe,Xn,k.reversedDepth),De=this.localClippingEnabled,Te=pe.init(this.clippingPlanes,De),y=$e.get(T,w.length),y.init(),w.push(y),ee.enabled===!0&&ee.isPresenting===!0){let Oe=S.xr.getDepthSensingMesh();Oe!==null&&he(Oe,k,-1/0,S.sortObjects)}he(T,k,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(Ye,Pe),re=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,re&&ze.addToRenderList(y,T),this.info.render.frame++,Te===!0&&pe.beginShadows();let X=E.state.shadowsArray;if(Ue.render(X,T,k),Te===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(q&&M.hasRenderPass())===!1){let Oe=y.opaque,Re=y.transmissive;if(E.setupLights(),k.isArrayCamera){let Ve=k.cameras;if(Re.length>0)for(let Xe=0,at=Ve.length;Xe<at;Xe++){let ft=Ve[Xe];Ke(Oe,Re,T,ft)}re&&ze.render(T);for(let Xe=0,at=Ve.length;Xe<at;Xe++){let ft=Ve[Xe];Ne(y,T,ft,ft.viewport)}}else Re.length>0&&Ke(Oe,Re,T,k),re&&ze.render(T),Ne(y,T,k)}z!==null&&O===0&&(L.updateMultisampleRenderTarget(z),L.updateRenderTargetMipmap(z)),q&&M.end(S),T.isScene===!0&&T.onAfterRender(S,T,k),de.resetDefaultState(),G=-1,U=null,C.pop(),C.length>0?(E=C[C.length-1],Te===!0&&pe.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?y=w[w.length-1]:y=null};function he(T,k,Y,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||be.intersectsSprite(T)){q&&$.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Fe);let Oe=Ie.update(T),Re=T.material;Re.visible&&y.push(T,Oe,Re,Y,$.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||be.intersectsObject(T))){let Oe=Ie.update(T),Re=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),$.copy(T.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),$.copy(Oe.boundingSphere.center)),$.applyMatrix4(T.matrixWorld).applyMatrix4(Fe)),Array.isArray(Re)){let Ve=Oe.groups;for(let Xe=0,at=Ve.length;Xe<at;Xe++){let ft=Ve[Xe],qe=Re[ft.materialIndex];qe&&qe.visible&&y.push(T,Oe,qe,Y,$.z,ft)}}else Re.visible&&y.push(T,Oe,Re,Y,$.z,null)}}let Ce=T.children;for(let Oe=0,Re=Ce.length;Oe<Re;Oe++)he(Ce[Oe],k,Y,q)}function Ne(T,k,Y,q){let{opaque:X,transmissive:Ce,transparent:Oe}=T;E.setupLightsView(Y),Te===!0&&pe.setGlobalState(S.clippingPlanes,Y),q&&_e.viewport(N.copy(q)),X.length>0&&tt(X,k,Y),Ce.length>0&&tt(Ce,k,Y),Oe.length>0&&tt(Oe,k,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ke(T,k,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let qe=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new An(1,1,{generateMipmaps:!0,type:qe?fi:Mn,minFilter:ji,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Ce=E.state.transmissionRenderTarget[q.id],Oe=q.viewport||N;Ce.setSize(Oe.z*S.transmissionResolutionScale,Oe.w*S.transmissionResolutionScale);let Re=S.getRenderTarget(),Ve=S.getActiveCubeFace(),Xe=S.getActiveMipmapLevel();S.setRenderTarget(Ce),S.getClearColor(W),K=S.getClearAlpha(),K<1&&S.setClearColor(16777215,.5),S.clear(),re&&ze.render(Y);let at=S.toneMapping;S.toneMapping=Jn;let ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),Te===!0&&pe.setGlobalState(S.clippingPlanes,q),tt(T,Y,q),L.updateMultisampleRenderTarget(Ce),L.updateRenderTargetMipmap(Ce),Se.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Tt=0,Ht=k.length;Tt<Ht;Tt++){let zt=k[Tt],{object:At,geometry:fn,material:We,group:wn}=zt;if(We.side===_t&&At.layers.test(q.layers)){let vt=We.side;We.side=Kt,We.needsUpdate=!0,je(At,Y,q,fn,We,wn),We.side=vt,We.needsUpdate=!0,qe=!0}}qe===!0&&(L.updateMultisampleRenderTarget(Ce),L.updateRenderTargetMipmap(Ce))}S.setRenderTarget(Re,Ve,Xe),S.setClearColor(W,K),ft!==void 0&&(q.viewport=ft),S.toneMapping=at}function tt(T,k,Y){let q=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Ce=T.length;X<Ce;X++){let Oe=T[X],{object:Re,geometry:Ve,group:Xe}=Oe,at=Oe.material;at.allowOverride===!0&&q!==null&&(at=q),Re.layers.test(Y.layers)&&je(Re,k,Y,Ve,at,Xe)}}function je(T,k,Y,q,X,Ce){T.onBeforeRender(S,k,Y,q,X,Ce),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(S,k,Y,q,T,Ce),X.transparent===!0&&X.side===_t&&X.forceSinglePass===!1?(X.side=Kt,X.needsUpdate=!0,S.renderBufferDirect(Y,k,q,X,T,Ce),X.side=qn,X.needsUpdate=!0,S.renderBufferDirect(Y,k,q,X,T,Ce),X.side=_t):S.renderBufferDirect(Y,k,q,X,T,Ce),T.onAfterRender(S,k,Y,q,X,Ce)}function dt(T,k,Y){k.isScene!==!0&&(k=oe);let q=b.get(T),X=E.state.lights,Ce=E.state.shadowsArray,Oe=X.state.version,Re=ge.getParameters(T,X.state,Ce,k,Y),Ve=ge.getProgramCacheKey(Re),Xe=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let at=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=J.get(T.envMap||q.environment,at),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",yt),Xe=new Map,q.programs=Xe);let ft=Xe.get(Ve);if(ft!==void 0){if(q.currentProgram===ft&&q.lightsStateVersion===Oe)return pt(T,Re),ft}else Re.uniforms=ge.getUniforms(T),T.onBeforeCompile(Re,S),ft=ge.acquireProgram(Re,Ve),Xe.set(Ve,ft),q.uniforms=Re.uniforms;let qe=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=pe.uniform),pt(T,Re),q.needsLights=Nn(T),q.lightsStateVersion=Oe,q.needsLights&&(qe.ambientLightColor.value=X.state.ambient,qe.lightProbe.value=X.state.probe,qe.directionalLights.value=X.state.directional,qe.directionalLightShadows.value=X.state.directionalShadow,qe.spotLights.value=X.state.spot,qe.spotLightShadows.value=X.state.spotShadow,qe.rectAreaLights.value=X.state.rectArea,qe.ltc_1.value=X.state.rectAreaLTC1,qe.ltc_2.value=X.state.rectAreaLTC2,qe.pointLights.value=X.state.point,qe.pointLightShadows.value=X.state.pointShadow,qe.hemisphereLights.value=X.state.hemi,qe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,qe.spotLightMatrix.value=X.state.spotLightMatrix,qe.spotLightMap.value=X.state.spotLightMap,qe.pointShadowMatrix.value=X.state.pointShadowMatrix),q.currentProgram=ft,q.uniformsList=null,ft}function st(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=_r.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function pt(T,k){let Y=b.get(T);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Et(T,k,Y,q,X){k.isScene!==!0&&(k=oe),L.resetTextureUnits();let Ce=k.fog,Oe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Re=z===null?S.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ps,Ve=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xe=J.get(q.envMap||Oe,Ve),at=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ft=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),qe=!!Y.morphAttributes.position,Tt=!!Y.morphAttributes.normal,Ht=!!Y.morphAttributes.color,zt=Jn;q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(zt=S.toneMapping);let At=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,fn=At!==void 0?At.length:0,We=b.get(q),wn=E.state.lights;if(Te===!0&&(De===!0||T!==U)){let tn=T===U&&q.id===G;pe.setState(q,T,tn)}let vt=!1;q.version===We.__version?(We.needsLights&&We.lightsStateVersion!==wn.state.version||We.outputColorSpace!==Re||X.isBatchedMesh&&We.batching===!1||!X.isBatchedMesh&&We.batching===!0||X.isBatchedMesh&&We.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&We.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&We.instancing===!1||!X.isInstancedMesh&&We.instancing===!0||X.isSkinnedMesh&&We.skinning===!1||!X.isSkinnedMesh&&We.skinning===!0||X.isInstancedMesh&&We.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&We.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&We.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&We.instancingMorph===!1&&X.morphTexture!==null||We.envMap!==Xe||q.fog===!0&&We.fog!==Ce||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==pe.numPlanes||We.numIntersection!==pe.numIntersection)||We.vertexAlphas!==at||We.vertexTangents!==ft||We.morphTargets!==qe||We.morphNormals!==Tt||We.morphColors!==Ht||We.toneMapping!==zt||We.morphTargetsCount!==fn)&&(vt=!0):(vt=!0,We.__version=q.version);let Hn=We.currentProgram;vt===!0&&(Hn=dt(q,k,X));let ni=!1,rs=!1,Ls=!1,Rt=Hn.getUniforms(),ln=We.uniforms;if(_e.useProgram(Hn.program)&&(ni=!0,rs=!0,Ls=!0),q.id!==G&&(G=q.id,rs=!0),ni||U!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Rt.setValue(R,"projectionMatrix",T.projectionMatrix),Rt.setValue(R,"viewMatrix",T.matrixWorldInverse);let Ni=Rt.map.cameraPosition;Ni!==void 0&&Ni.setValue(R,Be.setFromMatrixPosition(T.matrixWorld)),Ze.logarithmicDepthBuffer&&Rt.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Rt.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),U!==T&&(U=T,rs=!0,Ls=!0)}if(We.needsLights&&(wn.state.directionalShadowMap.length>0&&Rt.setValue(R,"directionalShadowMap",wn.state.directionalShadowMap,L),wn.state.spotShadowMap.length>0&&Rt.setValue(R,"spotShadowMap",wn.state.spotShadowMap,L),wn.state.pointShadowMap.length>0&&Rt.setValue(R,"pointShadowMap",wn.state.pointShadowMap,L)),X.isSkinnedMesh){Rt.setOptional(R,X,"bindMatrix"),Rt.setOptional(R,X,"bindMatrixInverse");let tn=X.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Rt.setValue(R,"boneTexture",tn.boneTexture,L))}X.isBatchedMesh&&(Rt.setOptional(R,X,"batchingTexture"),Rt.setValue(R,"batchingTexture",X._matricesTexture,L),Rt.setOptional(R,X,"batchingIdTexture"),Rt.setValue(R,"batchingIdTexture",X._indirectTexture,L),Rt.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&Rt.setValue(R,"batchingColorTexture",X._colorsTexture,L));let Ui=Y.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&Ae.update(X,Y,Hn),(rs||We.receiveShadow!==X.receiveShadow)&&(We.receiveShadow=X.receiveShadow,Rt.setValue(R,"receiveShadow",X.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(ln.envMapIntensity.value=k.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=X_()),rs&&(Rt.setValue(R,"toneMappingExposure",S.toneMappingExposure),We.needsLights&&Sn(ln,Ls),Ce&&q.fog===!0&&Ge.refreshFogUniforms(ln,Ce),Ge.refreshMaterialUniforms(ln,q,me,Q,E.state.transmissionRenderTarget[T.id]),_r.upload(R,st(We),ln,L)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(_r.upload(R,st(We),ln,L),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Rt.setValue(R,"center",X.center),Rt.setValue(R,"modelViewMatrix",X.modelViewMatrix),Rt.setValue(R,"normalMatrix",X.normalMatrix),Rt.setValue(R,"modelMatrix",X.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let tn=q.uniformsGroups;for(let Ni=0,Fs=tn.length;Ni<Fs;Ni++){let Kh=tn[Ni];Le.update(Kh,Hn),Le.bind(Kh,Hn)}}return Hn}function Sn(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Nn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,k,Y){let q=b.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),b.get(T.texture).__webglTexture=k,b.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Y=b.get(T);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};let ti=R.createFramebuffer();this.setRenderTarget=function(T,k=0,Y=0){z=T,I=k,O=Y;let q=null,X=!1,Ce=!1;if(T){let Re=b.get(T);if(Re.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(R.FRAMEBUFFER,Re.__webglFramebuffer),N.copy(T.viewport),F.copy(T.scissor),V=T.scissorTest,_e.viewport(N),_e.scissor(F),_e.setScissorTest(V),G=-1;return}else if(Re.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(Re.__hasExternalTextures)L.rebindTextures(T,b.get(T.texture).__webglTexture,b.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let at=T.depthTexture;if(Re.__boundDepthTexture!==at){if(at!==null&&b.has(at)&&(T.width!==at.image.width||T.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}let Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);let Xe=b.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[k])?q=Xe[k][Y]:q=Xe[k],X=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?q=b.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[Y]:q=Xe,N.copy(T.viewport),F.copy(T.scissor),V=T.scissorTest}else N.copy(H).multiplyScalar(me).floor(),F.copy(ae).multiplyScalar(me).floor(),V=se;if(Y!==0&&(q=ti),_e.bindFramebuffer(R.FRAMEBUFFER,q)&&_e.drawBuffers(T,q),_e.viewport(N),_e.scissor(F),_e.setScissorTest(V),X){let Re=b.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,Re.__webglTexture,Y)}else if(Ce){let Re=k;for(let Ve=0;Ve<T.textures.length;Ve++){let Xe=b.get(T.textures[Ve]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ve,Xe.__webglTexture,Y,Re)}}else if(T!==null&&Y!==0){let Re=b.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Re.__webglTexture,Y)}G=-1},this.readRenderTargetPixels=function(T,k,Y,q,X,Ce,Oe,Re=0){if(!(T&&T.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){_e.bindFramebuffer(R.FRAMEBUFFER,Ve);try{let Xe=T.textures[Re],at=Xe.format,ft=Xe.type;if(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Re),!Ze.textureFormatReadable(at)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(ft)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&Y>=0&&Y<=T.height-X&&R.readPixels(k,Y,q,X,xe.convert(at),xe.convert(ft),Ce)}finally{let Xe=z!==null?b.get(z).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(T,k,Y,q,X,Ce,Oe,Re=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=b.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve)if(k>=0&&k<=T.width-q&&Y>=0&&Y<=T.height-X){_e.bindFramebuffer(R.FRAMEBUFFER,Ve);let Xe=T.textures[Re],at=Xe.format,ft=Xe.type;if(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Re),!Ze.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,qe),R.bufferData(R.PIXEL_PACK_BUFFER,Ce.byteLength,R.STREAM_READ),R.readPixels(k,Y,q,X,xe.convert(at),xe.convert(ft),0);let Tt=z!==null?b.get(z).__webglFramebuffer:null;_e.bindFramebuffer(R.FRAMEBUFFER,Tt);let Ht=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await mf(R,Ht,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,qe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ce),R.deleteBuffer(qe),R.deleteSync(Ht),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Y=0){let q=Math.pow(2,-Y),X=Math.floor(T.image.width*q),Ce=Math.floor(T.image.height*q),Oe=k!==null?k.x:0,Re=k!==null?k.y:0;L.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,Oe,Re,X,Ce),_e.unbindTexture()};let Tr=R.createFramebuffer(),Nd=R.createFramebuffer();this.copyTextureToTexture=function(T,k,Y=null,q=null,X=0,Ce=0){let Oe,Re,Ve,Xe,at,ft,qe,Tt,Ht,zt=T.isCompressedTexture?T.mipmaps[Ce]:T.image;if(Y!==null)Oe=Y.max.x-Y.min.x,Re=Y.max.y-Y.min.y,Ve=Y.isBox3?Y.max.z-Y.min.z:1,Xe=Y.min.x,at=Y.min.y,ft=Y.isBox3?Y.min.z:0;else{let ln=Math.pow(2,-X);Oe=Math.floor(zt.width*ln),Re=Math.floor(zt.height*ln),T.isDataArrayTexture?Ve=zt.depth:T.isData3DTexture?Ve=Math.floor(zt.depth*ln):Ve=1,Xe=0,at=0,ft=0}q!==null?(qe=q.x,Tt=q.y,Ht=q.z):(qe=0,Tt=0,Ht=0);let At=xe.convert(k.format),fn=xe.convert(k.type),We;k.isData3DTexture?(L.setTexture3D(k,0),We=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(L.setTexture2DArray(k,0),We=R.TEXTURE_2D_ARRAY):(L.setTexture2D(k,0),We=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);let wn=R.getParameter(R.UNPACK_ROW_LENGTH),vt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Hn=R.getParameter(R.UNPACK_SKIP_PIXELS),ni=R.getParameter(R.UNPACK_SKIP_ROWS),rs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,zt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,zt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Xe),R.pixelStorei(R.UNPACK_SKIP_ROWS,at),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ft);let Ls=T.isDataArrayTexture||T.isData3DTexture,Rt=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let ln=b.get(T),Ui=b.get(k),tn=b.get(ln.__renderTarget),Ni=b.get(Ui.__renderTarget);_e.bindFramebuffer(R.READ_FRAMEBUFFER,tn.__webglFramebuffer),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Fs=0;Fs<Ve;Fs++)Ls&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,b.get(T).__webglTexture,X,ft+Fs),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,b.get(k).__webglTexture,Ce,Ht+Fs)),R.blitFramebuffer(Xe,at,Oe,Re,qe,Tt,Oe,Re,R.DEPTH_BUFFER_BIT,R.NEAREST);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||b.has(T)){let ln=b.get(T),Ui=b.get(k);_e.bindFramebuffer(R.READ_FRAMEBUFFER,Tr),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nd);for(let tn=0;tn<Ve;tn++)Ls?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ln.__webglTexture,X,ft+tn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ln.__webglTexture,X),Rt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ui.__webglTexture,Ce,Ht+tn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ui.__webglTexture,Ce),X!==0?R.blitFramebuffer(Xe,at,Oe,Re,qe,Tt,Oe,Re,R.COLOR_BUFFER_BIT,R.NEAREST):Rt?R.copyTexSubImage3D(We,Ce,qe,Tt,Ht+tn,Xe,at,Oe,Re):R.copyTexSubImage2D(We,Ce,qe,Tt,Xe,at,Oe,Re);_e.bindFramebuffer(R.READ_FRAMEBUFFER,null),_e.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Rt?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(We,Ce,qe,Tt,Ht,Oe,Re,Ve,At,fn,zt.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(We,Ce,qe,Tt,Ht,Oe,Re,Ve,At,zt.data):R.texSubImage3D(We,Ce,qe,Tt,Ht,Oe,Re,Ve,At,fn,zt):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ce,qe,Tt,Oe,Re,At,fn,zt.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ce,qe,Tt,zt.width,zt.height,At,zt.data):R.texSubImage2D(R.TEXTURE_2D,Ce,qe,Tt,Oe,Re,At,fn,zt);R.pixelStorei(R.UNPACK_ROW_LENGTH,wn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Hn),R.pixelStorei(R.UNPACK_SKIP_ROWS,ni),R.pixelStorei(R.UNPACK_SKIP_IMAGES,rs),Ce===0&&k.generateMipmaps&&R.generateMipmap(We),_e.unbindTexture()},this.initRenderTarget=function(T){b.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){I=0,O=0,z=null,_e.reset(),de.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Ln=Uint8Array,br=Uint16Array,q_=Int32Array,Kf=new Ln([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jf=new Ln([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Y_=new Ln([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Qf=function(i,e){for(var t=new br(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new q_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},ed=Qf(Kf,2),td=ed.b,Z_=ed.r;td[28]=258,Z_[258]=28;var nd=Qf(jf,0),$_=nd.b,LM=nd.r,Ih=new br(32768);for(Mt=0;Mt<32768;++Mt)Di=(Mt&43690)>>1|(Mt&21845)<<1,Di=(Di&52428)>>2|(Di&13107)<<2,Di=(Di&61680)>>4|(Di&3855)<<4,Ih[Mt]=((Di&65280)>>8|(Di&255)<<8)>>1;var Di,Mt,wa=(function(i,e,t){for(var n=i.length,s=0,r=new br(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new br(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new br(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Ih[f]>>l]=c}else for(o=new br(n),s=0;s<n;++s)i[s]&&(o[s]=Ih[a[i[s]-1]++]>>15-i[s]);return o}),Ea=new Ln(288);for(Mt=0;Mt<144;++Mt)Ea[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)Ea[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)Ea[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)Ea[Mt]=8;var Mt,id=new Ln(32);for(Mt=0;Mt<32;++Mt)id[Mt]=5;var Mt;var J_=wa(Ea,9,1);var K_=wa(id,5,1),Ch=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Qn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Rh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},j_=function(i){return(i+7)/8|0},Q_=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Ln(i.subarray(e,t))};var ev=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ei=function(i,e,t){var n=new Error(e||ev[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ei),!t)throw n;return n},tv=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,f=e.p||0,u=e.b||0,d=e.l,p=e.d,v=e.m,g=e.n;if(!s||h&&!d)return o?new Ln(0):t.subarray(0,e.b||0);o&&(t=new Ln(s*3));var m=function(De){var Fe=t.length;if(De>Fe){var Be=new Ln(Math.max(Fe*2,De));Be.set(t),t=Be}};do{if(!d){h=Qn(i,f,1);var _=Qn(i,f+1,3);if(f+=3,_)if(_==1)d=J_,p=K_,v=9,g=5;else if(_==2){var w=Qn(i,f,31)+257,C=Qn(i,f+10,15)+4,M=w+Qn(i,f+5,31)+1;f+=14;for(var S=new Ln(M),D=new Ln(19),I=0;I<C;++I)D[Y_[I]]=Qn(i,f+I*3,7);f+=C*3;for(var O=Ch(D),z=(1<<O)-1,G=wa(D,O,1),I=0;I<M;){var U=G[Qn(i,f,z)];f+=U&15;var x=U>>4;if(x<16)S[I++]=x;else{var N=0,F=0;for(x==16?(F=3+Qn(i,f,3),f+=2,N=S[I-1]):x==17?(F=3+Qn(i,f,7),f+=3):x==18&&(F=11+Qn(i,f,127),f+=7);F--;)S[I++]=N}}var V=S.subarray(0,w),W=S.subarray(w);v=Ch(V),g=Ch(W),d=wa(V,v,1),p=wa(W,g,1)}else ei(1);else{var x=j_(f)+4,y=i[x-4]|i[x-3]<<8,E=x+y;if(E>s){l&&ei(0);break}c&&m(u+y),t.set(i.subarray(x,Math.min(E,x+t.length-u)),u),e.b=u+=y,e.p=f=E*8,e.f=h;continue}if(f>a){l&&ei(0);break}}c&&m(u+131072);for(var K=(1<<v)-1,te=(1<<g)-1,Q=f;;Q=f){var N=d[Rh(i,f)&K],me=N>>4;if(f+=N&15,f>a){l&&ei(0);break}if(N||ei(2),me<256)t[u++]=me;else if(me==256){Q=f,d=null;break}else{var Ye=me-254;if(me>264){var I=me-257,Pe=Kf[I];Ye=Qn(i,f,(1<<Pe)-1)+td[I],f+=Pe}var H=p[Rh(i,f)&te],ae=H>>4;H||ei(3),f+=H&15;var W=$_[ae];if(ae>3){var Pe=jf[ae];W+=Rh(i,f)&(1<<Pe)-1,f+=Pe}if(f>a){l&&ei(0);break}c&&m(u+131072);var se=u+Ye;if(u<W){var be=r-W,Te=Math.min(W,se);for(be+u<0&&ei(3);u<Te;++u)t[u]=n[be+u]}for(;u<se;++u)t[u]=t[u-W]}}e.l=d,e.p=Q,e.b=u,e.f=h,d&&(h=1,e.m=v,e.d=p,e.n=g)}while(!h&&(c||u<t.length));return u!=t.length&&o?Q_(t,0,u):t.subarray(0,u)};var nv=new Ln(0);var iv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ei(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},sv=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function sd(i,e){var t=iv(i),n=i.length-t-8,s=sv(i);return(n<0||s>n*1032)&&ei(6,"invalid gzip data"),tv(i.subarray(t,-8),{i:2},e&&e.out||new Ln(s),e&&e.dictionary)}var rv=typeof TextDecoder!="undefined"&&new TextDecoder,av=0;try{rv.decode(nv,{stream:!0}),av=1}catch{}var ov={f:Float32Array,I:Uint32Array,h:Int16Array,H:Uint16Array},yn=(i,[e,t,n])=>new ov[n](i,e,t),Ph="./human/",Dh="",ud=(i,e)=>{Ph=i,Dh=e?"?v="+e:""};async function fd(i,e=3){for(let t=1;;t++)try{let n=await fetch(Ph+i+Dh);if(n.ok)return n;throw new Error(n.status+" "+i)}catch(n){if(t>=e)throw n;await new Promise(s=>setTimeout(s,400*t))}}var mi=i=>fd(i).then(e=>e.json());async function Li(i){let e=new Uint8Array(await(await fd(i+".gz")).arrayBuffer()),t=e[0]===31&&e[1]===139?sd(e):e;return t.buffer.byteLength===t.byteLength?t.buffer:t.slice().buffer}function dd(i,e){for(let[t,n,,s]of Object.values(e)){if(s!=="planes"&&s!=="xyz")continue;let r=new Uint8Array(i,t,n*2),a=r.slice();if(s==="planes")for(let o=0;o<n;o++)r[o*2]=a[o],r[o*2+1]=a[n+o];else{let o=n/3;for(let l=0;l<3;l++)for(let c=0;c<o;c++){let h=l*o+c,f=(c*3+l)*2;r[f]=a[h],r[f+1]=a[n+h]}}}return i}function rd(i,e,t){let n=yn(i,e[t+":g"]),s=new Uint32Array(n.length);for(let r=0,a=-1;r<n.length;r++)s[r]=a+=n[r];return{idx:s,d:yn(i,e[t+":d"])}}var ye={ready:null,ok:!1};function gi(){return ye.ready||(ye.ready=(async()=>{let[i,e,t,n,s,r,a,o,l,c,h,f,u]=await Promise.all([mi("base.json"),Li("base.bin"),mi("macros.json"),Li("macros.bin"),mi("modifiers.json"),Li("modifiers.bin"),mi("extra.json"),Li("extra.bin"),mi("faces.json"),Li("faces.bin"),mi("rig.json"),Li("skin.bin"),mi("tex.json")]);[[e,i],[n,t],[r,s],[o,a],[c,l],[f,h]].forEach(([g,m])=>dd(g,m.layout));let d={},p=(g,m)=>Object.keys(m.layout).forEach(_=>{_.endsWith(":g")&&(d[_.slice(0,-2)]=rd(g,m.layout,_.slice(0,-2)))});p(n,t),p(r,s),p(o,a);let v={};return Object.keys(l.layout).forEach(g=>{g.endsWith(":g")&&(v[g.slice(0,-2)]=rd(c,l.layout,g.slice(0,-2)))}),Object.assign(ye,{N:i.vertexCount,quant:t.quant,T:d,FT:v,rig:h,tex:u,rest:yn(e,i.layout.positions),src:yn(e,i.layout.source),uv:yn(e,i.layout.uv),idx:yn(e,i.layout.indices),joints:yn(f,h.layout.joints),weights:yn(f,h.layout.weights),bones:h.bones,bi:Object.fromEntries(h.bones.map((g,m)=>[g.name,m])),ok:!0}),ye})(),ye.ready.catch(()=>{ye.ready=null})),ye.ready}var Bn=(i,e,t)=>Math.max(e,Math.min(t,i)),ad=i=>((i||5.5)-5.5)/4.5,od={eu:{caucasian:1},ea:{asian:1},sea:{asian:.82,african:.18},me:{caucasian:.82,asian:.08,african:.1},sa:{caucasian:.62,african:.22,asian:.16},la:{caucasian:.52,asian:.38,african:.1},af:{african:1},pi:{asian:.5,african:.38,caucasian:.12}},pd=i=>i==="af"?"african":i==="ea"||i==="sea"||i==="pi"?"asian":"caucasian";function ld(i){return i<.5?[["min",1-i*2],["average",i*2]]:[["average",2-i*2],["max",i*2-1]]}function Lh(i){let e=i.g,t=e.p,n=e.sex==="f",s=[],r=n?"female":"male",a=e.bulk||0,o=od[e.eth]||od.eu;for(let x in o)s.push([`${x}-${r}-young`,o[x]]);let l=t.muscle||5,c=n?Bn(.28+.055*l,.2,.84):Bn(.1+.095*l,.12,1)-(t.build>8&&l<8?.18:0),h=n?0:Bn((l-7)*.07,0,.21)+Bn(a*.075,0,.5),f=Bn(.5+ad(t.build)*(n?.34:.5),.05,1);for(let[x,y]of ld(c))for(let[E,w]of ld(f))y*w>.005&&s.push([`universal-${r}-young-${x}muscle-${E}weight`,y*w]);let u=f>.8?(f-.8)*2.6:f<.3?-(.3-f)*2.2:0;u&&!a&&s.push([`universal-${r}-young-averagemuscle-${u>0?"max":"min"}weight`,Math.abs(u)],[`universal-${r}-young-averagemuscle-averageweight`,-Math.abs(u)]);let d=1-Bn((f-.72)/.28,0,1);s.push([`macrodetails/proportions/${r}-young-${c>.75?"max":"average"}muscle-averageweight-idealproportions`,((n?.5:.55)*d+.06)*Bn(c*1.5,.2,1)]),n||(s.push(["torso/torso-vshape-incr",.25*d*Bn(c,.3,1)+a*.05],["torso/torso-muscle-pectoral-incr",.18*c+a*.1],["torso/torso-muscle-dorsi-incr",a*.16]),f<.62&&s.push(["stomach/stomach-tone-incr",Bn(c-.45,0,.55)])),f>.85&&c<.85&&s.push(["stomach/stomach-pregnant-incr",(f-.85)*3.2],["neck/neck-double-incr",(f-.85)*3]),h>.01&&s.push([`universal-${r}-young-maxmuscle-averageweight`,h],[`universal-${r}-young-averagemuscle-averageweight`,-h]);let p=(x,y,E,w=1)=>{let C=ad(t[x])*w,M=C<0?y:E;M&&Math.abs(C)>.02&&[].concat(M).forEach(S=>s.push([S,Math.abs(C)]))},v=x=>[x.replace("/","/l-"),x.replace("/","/r-")],g=.62;p("faceW","head/head-scale-horiz-decr","head/head-scale-horiz-incr",g),p("faceLen","head/head-scale-vert-decr","head/head-scale-vert-incr",g*.8),p("jaw",["chin/chin-width-decr","chin/chin-triangle"],["chin/chin-width-incr","head/head-square"],.55),p("eyeSize",v("eyes/eye-scale-decr"),v("eyes/eye-scale-incr"),g*.9),p("eyeSpace",v("eyes/eye-trans-in"),v("eyes/eye-trans-out"),g*.7),p("eyeTilt",v("eyes/eye-corner1-down"),v("eyes/eye-corner1-up"),g),p("eyeHeight",v("eyes/eye-trans-up"),v("eyes/eye-trans-down"),g*.5),p("noseSize","nose/nose-volume-decr","nose/nose-volume-incr",.8),p("noseSize","nose/nose-scale-depth-decr","nose/nose-scale-depth-incr",.4),p("noseWidth","nose/nose-scale-horiz-decr","nose/nose-scale-horiz-incr",.65),p("noseHeight","nose/nose-scale-vert-incr","nose/nose-scale-vert-decr",.5),p("mouthW","mouth/mouth-scale-horiz-decr","mouth/mouth-scale-horiz-incr",.7),p("lip",["mouth/mouth-upperlip-volume-decr","mouth/mouth-lowerlip-volume-decr"],["mouth/mouth-upperlip-volume-incr","mouth/mouth-lowerlip-volume-incr"],.6),p("mouthHeight","mouth/mouth-trans-up","mouth/mouth-trans-down",.5),p("smile","mouth/mouth-angles-down","mouth/mouth-angles-up",.6),p("earSize",v("ears/ear-scale-decr"),v("ears/ear-scale-incr"),.8),p("browTilt","eyebrows/eyebrows-angle-down","eyebrows/eyebrows-angle-up",.8),n||s.push(["eyebrows/eyebrows-angle-up",.25],["cheek/l-cheek-bones-incr",.35],["cheek/r-cheek-bones-incr",.35]);let m=e.age||30;m>42&&s.push(["head/head-age-incr",Bn((m-42)/40,0,1)],["mouth/mouth-laugh-lines-in",Bn((m-42)/40,0,.8)],...v("eyes/eye-bag-incr").map(x=>[x,Bn((m-42)/45,0,.8)])),f<.35?s.push(["head/head-fat-decr",.5]):f>.8&&s.push(["head/head-fat-incr",(f-.8)*4]);let _={angry:[["browDownLeft",.9],["browDownRight",.9],["mouthPressLeft",.4],["mouthPressRight",.4]],stern:[["browDownLeft",.55],["browDownRight",.55]],snarl:[["browDownLeft",1],["browDownRight",1],["ey_eh_uh_04",.55],["cheekSquintLeft",.7],["cheekSquintRight",.7]],smirk:[["mouthSmileLeft",.6],["browDownRight",.3]],grin:[["mouthSmileLeft",.7],["mouthSmileRight",.7],["cheekSquintLeft",.5],["cheekSquintRight",.5]],sad:[["browInnerUp",.6],["mouthFrownLeft",.7],["mouthFrownRight",.7]],calm:[]}[e.expr]||[["browDownLeft",.4],["browDownRight",.4]];return{S:s,ex:_,mu:c,we:f,F:n}}function Fh(i){let e=i.p,t=(n,s,r)=>s*Math.pow(r/s,(n-1)/9);return{leg:t(e.legLen,.84,1.19),arm:e.armLen>=10?1.3:t(e.armLen,.86,1.16),head:t(e.headSize,.88,1.2),sh:t(e.shoulder,.88,1.16),neck:t(e.neck,.78,1.24)}}function Uh(i,e){let t=new Float32Array(ye.rest);for(let[n,s]of i){let r=ye.T[n];if(!r||!s)continue;let a=s*ye.quant,o=r.d;for(let l=0;l<r.idx.length;l++){let c=r.idx[l]*3;t[c]+=o[l*3]*a,t[c+1]+=o[l*3+1]*a,t[c+2]+=o[l*3+2]*a}}for(let[n,s]of e){let r=ye.FT[n];if(!r)continue;let a=s*ye.quant;for(let o=0;o<r.idx.length;o++){let l=r.idx[o]*3;for(let c=0;c<3;c++)t[l+c]+=r.d[o*3+c]*a}}return t}var cd=(i,e)=>{let t=[0,0,0];return e.forEach(n=>{for(let s=0;s<3;s++)t[s]+=i[n*3+s]/e.length}),t},hd=(i,e)=>e.cube?cd(i,ye.rig.cubes[e.cube]):cd(i,e.mean);function Nh(i,e){let t=ye.bones,n=t.length,s=t.map(f=>hd(i,f.head)),r=t.map(f=>hd(i,f.tail)),a=[],o=[];t.forEach((f,u)=>{let d=f.name,p=[0,1,2].map(E=>r[u][E]-s[u][E]),v=Math.hypot(...p)||1,g=1,m=1,_=1;/^(thigh|calf)/.test(d)?g=e.leg:/^(upperarm|lowerarm)/.test(d)?g=e.arm:d==="neck_01"?g=e.neck:/^(head|eye_)/.test(d)?m=e.head:/^clavicle/.test(d)?g=e.sh:d==="spine_03"?_=1+(e.sh-1)*.6:d==="spine_02"&&(_=1+(e.sh-1)*.3);let x=p.map(E=>E/v),y=[];for(let E=0;E<3;E++)for(let w=0;w<3;w++)y.push((E===w?m:0)+(g-1)*x[E]*x[w]);if(y[0]*=_,o.push(y),f.parent<0)a.push(s[u].slice());else{let E=o[f.parent],w=[0,1,2].map(C=>s[u][C]-s[f.parent][C]);a.push([0,1,2].map(C=>a[f.parent][C]+E[C*3]*w[0]+E[C*3+1]*w[1]+E[C*3+2]*w[2]))}});let l=ye.joints,c=ye.weights,h=new Float32Array(i.length);for(let f=0;f<ye.N;f++){let u=i[f*3],d=i[f*3+1],p=i[f*3+2],v=0,g=0,m=0,_=0;for(let x=0;x<4;x++){let y=c[f*4+x];if(!y)continue;let E=l[f*4+x],w=s[E],C=o[E],M=a[E],S=u-w[0],D=d-w[1],I=p-w[2];_+=y,v+=y*(M[0]+C[0]*S+C[1]*D+C[2]*I),g+=y*(M[1]+C[3]*S+C[4]*D+C[5]*I),m+=y*(M[2]+C[6]*S+C[7]*D+C[8]*I)}_<.5?(h[f*3]=u,h[f*3+1]=d,h[f*3+2]=p):(h[f*3]=v/_,h[f*3+1]=g/_,h[f*3+2]=m/_)}return{P:h,heads:a}}var lv=new ua,Hl=new Map;function xi(i,e=!0){let t=i+e;if(Hl.has(t))return Hl.get(t);let n={t:null,p:null};return n.p=new Promise((s,r)=>{n.t=lv.load(Ph+"tex/"+i+Dh,a=>s(a),void 0,()=>r(new Error("tex "+i)))}),n.t.colorSpace=e?Vt:jn,n.t.flipY=!0,n.t.anisotropy=4,Hl.set(t,n),n.p.catch(()=>Hl.delete(t)),n}var Vl=new Map;function md(i){if(!Vl.has(i)){let e=(async()=>{let[t,n]=await Promise.all([mi(`items/${i}.json`),Li(`items/${i}.bin`)]),s=t.layout;return dd(n,s),{id:i,info:t,source:yn(n,s.source),uv:yn(n,s.uv),idx:yn(n,s.indices),refs:yn(n,s.refs),w:yn(n,s.weights),off:yn(n,s.offsets),hides:yn(n,s.delete)}})();Vl.set(i,e),e.catch(()=>Vl.delete(i))}return Vl.get(i)}function Ta(i,e){let t=i.info.scale,n=(h,f)=>t[h]?Math.abs(e[t[h][0]*3+f]-e[t[h][1]*3+f])/t[h][2]:1,s=[n("x",0),n("y",1),n("z",2)],r=i.info.vertexCount,a=new Float32Array(r*3),o=i.refs,l=i.w,c=i.off;for(let h=0;h<r;h++)for(let f=0;f<3;f++)a[h*3+f]=l[h*3]*e[o[h*3]*3+f]+l[h*3+1]*e[o[h*3+1]*3+f]+l[h*3+2]*e[o[h*3+2]*3+f]+c[h*3+f]*s[f];return a}function gd(i){if(i.skin)return i.skin;let e=i.info.vertexCount,t=new Uint16Array(e*4),n=new Float32Array(e*4);for(let s=0;s<e;s++){let r=new Map;for(let l=0;l<3;l++){let c=i.refs[s*3+l],h=Math.max(0,i.w[s*3+l]);for(let f=0;f<4;f++){let u=ye.weights[c*4+f]*h;u>0&&r.set(ye.joints[c*4+f],(r.get(ye.joints[c*4+f])||0)+u)}}let a=[...r].sort((l,c)=>c[1]-l[1]).slice(0,4),o=a.reduce((l,c)=>l+c[1],0)||1;a.forEach(([l,c],h)=>{t[s*4+h]=l,n[s*4+h]=c/o})}return i.skin={J:t,W:n}}function Gl(i,e,t,n,s,r,a){let o=n.length,l=new Float32Array(o*3),c=new Uint16Array(o*4),h=new Float32Array(o*4),f=a?new Float32Array(o*3):null;for(let g=0;g<o;g++){let m=n[g];for(let _=0;_<3;_++)l[g*3+_]=i[m*3+_],f&&(f[g*3+_]=a[m*3+_]);for(let _=0;_<4;_++)c[g*4+_]=e[m*4+_],h[g*4+_]=t[m*4+_]}let u=new Dt;u.setAttribute("position",new wt(l,3)),u.setAttribute("uv",new wt(s,2)),u.setAttribute("skinIndex",new wt(c,4)),u.setAttribute("skinWeight",new wt(h,4)),f&&u.setAttribute("aRest",new wt(f,3));let d=i.length/3,p=new Float32Array(d*3);for(let g=0;g<r.length;g+=3){let m=n[r[g]]*3,_=n[r[g+1]]*3,x=n[r[g+2]]*3,y=i[_]-i[m],E=i[_+1]-i[m+1],w=i[_+2]-i[m+2],C=i[x]-i[m],M=i[x+1]-i[m+1],S=i[x+2]-i[m+2],D=E*S-w*M,I=w*C-y*S,O=y*M-E*C;for(let z of[m,_,x])p[z]+=D,p[z+1]+=I,p[z+2]+=O}let v=new Float32Array(o*3);for(let g=0;g<o;g++){let m=n[g]*3,_=Math.hypot(p[m],p[m+1],p[m+2])||1;v[g*3]=p[m]/_,v[g*3+1]=p[m+1]/_,v[g*3+2]=p[m+2]/_}return u.setAttribute("normal",new wt(v,3)),u.setIndex(new wt(r,1)),u}var on=(i=0,e=0,t=0)=>new P(i,e,t),Wl=()=>new Gt,Ut={ready:null};function is(){return Ut.ready||(Ut.ready=(async()=>{let[i,e]=await Promise.all([mi("moves.json"),Li("moves.bin")]);Ut.bones=i.bones,Ut.par=i.parents,Ut.fps=i.fps,Ut.clips={};for(let t in i.clips){let n=i.clips[t];Ut.clips[t]=Object.assign({},n,{q:new Int16Array(e,n.q[0],n.q[1]),r:new Int16Array(e,n.r[0],n.r[1]),dur:(n.n-1)/i.fps})}for(let t in Ut.clips)hv(Ut.clips[t],cv[t]||(Ut.clips[t].e?.75:1.3));return uv(),Ut})())}var cv={guard:2.2,hurt:2.2,idle:3,limp:1.8,run:1};function hv(i,e){let t=i.n,n=Math.ceil(e*2.5),s=[];for(let l=-n;l<=n;l++)s.push(Math.exp(-l*l/(2*e*e)));let r=l=>i.loop?(l%(t-1)+(t-1))%(t-1):i.pp?(l=(l%(2*t-2)+2*t-2)%(2*t-2),l>t-1?2*t-2-l:l):Math.max(0,Math.min(t-1,l)),a=new Float32Array(i.q.length),o=new Float32Array(i.r.length);for(let l=0;l<t;l++){for(let h=0;h<Fn;h++){let f=(l*Fn+h)*4,u=0,d=0,p=0,v=0;for(let m=-n;m<=n;m++){let _=(r(l+m)*Fn+h)*4,x=i.q[f]*i.q[_]+i.q[f+1]*i.q[_+1]+i.q[f+2]*i.q[_+2]+i.q[f+3]*i.q[_+3],y=x<0?-s[m+n]:s[m+n];u+=i.q[_]*y,d+=i.q[_+1]*y,p+=i.q[_+2]*y,v+=i.q[_+3]*y}let g=Math.hypot(u,d,p,v)||1;a[f]=u/g,a[f+1]=d/g,a[f+2]=p/g,a[f+3]=v/g}let c=0;for(let h=-n;h<=n;h++){let f=r(l+h)*4;c+=s[h+n];for(let u=0;u<4;u++)o[l*4+u]+=i.r[f+u]*s[h+n]}for(let h=0;h<4;h++)o[l*4+h]/=c}i.q=a,i.r=o}function uv(){let i=Ut.clips.idle,e=Sr(),t=i.n;for(let s=0;s<Fn;s++){let r=0,a=0,o=0,l=0;for(let c=0;c<t;c++){let h=(c*Fn+s)*4,f=i.q[s*4]*i.q[h]+i.q[s*4+1]*i.q[h+1]+i.q[s*4+2]*i.q[h+2]+i.q[s*4+3]*i.q[h+3],u=f<0?-1:1;r+=i.q[h]*u,a+=i.q[h+1]*u,o+=i.q[h+2]*u,l+=i.q[h+3]*u}e.q[s].set(r,a,o,l).normalize()}for(let s=0;s<4;s++){let r=0;for(let a=0;a<t;a++)r+=i.r[a*4+s];e.r[s]=r/t/4e3}e.r[0]=e.r[2]=0;let n=(s,r)=>{let a=e.q[Ut.bones.indexOf(s)];un.setFromEuler(vd.set(r,0,0)),a.premultiply(un)};n("spine_01",-.03),n("spine_02",-.05),n("spine_03",-.05),n("neck_01",.05),n("head",.04),Xl.idle={_o:e},delete Ut.clips.idle}var Fn=22,qt=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),un=Wl(),Es=Wl(),xd=Wl(),_d=on(),ws=on(),fv=on(),dv=new et,vd=new Nt;function yd(i,e,t){let n,s=i.n-1;n=e*Ut.fps,i.loop?n=(n%s+s)%s:i.pp?n=s*(1-Math.cos(Math.PI*n/s))/2:n=Math.max(0,Math.min(s,n));let r=Math.floor(n),a=n-r,o=Math.min(s,r+1);for(let l=0;l<Fn;l++){let c=(r*Fn+l)*4,h=(o*Fn+l)*4;un.set(i.q[c],i.q[c+1],i.q[c+2],i.q[c+3]).normalize(),Es.set(i.q[h],i.q[h+1],i.q[h+2],i.q[h+3]).normalize(),t.q[l].slerpQuaternions(un,Es,a)}for(let l=0;l<4;l++)t.r[l]=(i.r[r*4+l]*(1-a)+i.r[o*4+l]*a)/4e3;return t}var Sr=()=>({q:Array.from({length:Fn},Wl),r:[0,1.1,0,0]}),Xl={};function pv(i){let e=Sr();return Ut.bones.forEach((t,n)=>{let s=i[t];s?e.q[n].setFromEuler(new Nt(s[0]*Math.PI/180,(s[1]||0)*Math.PI/180,(s[2]||0)*Math.PI/180,"YXZ")):e.q[n].identity()}),e.r=i.root||[0,1.1,0,0],e}var ns=class{constructor(e){this.f=e,this.cur=Sr(),this.from=Sr(),this.out=Sr(),this.clip=null,this.t=0,this.speed=1,this.fade=0,this.ft=1,this.base=on(),this.yaw=0,this.scale=1,this.spr={},["spine","neck","pelvis"].forEach(t=>this.spr[t]={p:on(),v:on()}),this.ik=[],this.look=null,this.lookW=0,this.rootK=1,this.off=on(),this.offFrom=on(),this.y=0,this.lie=0,this.tremble=0,this.roll=0,this.slump=0,this.idx=Ut.bones.map(t=>e.bone(t)),this.play("guard",{fade:0}),this.t=Math.random()*3}play(e,t={}){var r,a,o;let n=typeof e=="string"?Ut.clips[e]:null,s=n?null:typeof e=="string"?Xl[e]:e;if(!(!n&&!s)){for(let l=0;l<Fn;l++)this.from.q[l].copy(this.out.q[l]);for(let l=0;l<4;l++)this.from.r[l]=this.out.r[l];return this.offFrom.copy(this.off),this.clip=n,this.name=typeof e=="string"?e:"pose",this.pose=s?s._o||(s._o=pv(s)):null,this.t=t.t||0,this.speed=(r=t.speed)!=null?r:1,this.fade=(a=t.fade)!=null?a:.18,this.ft=0,this.rootK=(o=t.root)!=null?o:1,this.end=t.end,this.onEnd=t.onEnd||null,this.hold=t.hold,this.t0=t.t||0,this}}hit(e,t=1,n=0){let s=this.spr,r=t;e==="head"?(s.neck.v.x-=9*r,s.neck.v.y+=n*9*r,s.neck.v.z+=n*3*r,s.spine.v.x-=4*r,s.spine.v.y+=n*4*r):e==="gut"?(s.spine.v.x+=9*r,s.neck.v.x+=5*r,s.pelvis.v.x-=2.5*r):e==="leg"?(s.pelvis.v.z+=(n||1)*4*r,s.spine.v.z-=(n||1)*3*r,s.spine.v.x+=2*r):(s.spine.v.x-=5*r,s.spine.v.y+=n*7*r,s.neck.v.x-=5*r)}update(e){var v,g,m,_;let t=this.f,n=this.out;if(this.clip){this.t+=e*this.speed,yd(this.clip,this.t,this.cur);let x=(v=this.end)!=null?v:this.clip.dur;if(!this.clip.loop&&!this.clip.pp&&this.t>=x){this.end!=null&&(this.t=x);let y=this.onEnd;y&&(this.onEnd=null,y())}}else{this.t+=e;for(let x=0;x<Fn;x++)this.cur.q[x].copy(this.pose.q[x]);for(let x=0;x<4;x++)this.cur.r[x]=this.pose.r[x]}this.ft+=e;let s=this.fade>0?qt(this.ft/this.fade):1;for(let x=0;x<Fn;x++)n.q[x].slerpQuaternions(this.from.q[x],this.cur.q[x],s);for(let x=0;x<4;x++)n.r[x]=this.from.r[x]+(this.cur.r[x]-this.from.r[x])*s;for(let x in this.spr){let y=this.spr[x],E=x==="neck"?170:130,w=x==="neck"?15:13,C=Math.max(1,Math.ceil(e/.008)),M=e/C;for(let D=0;D<C;D++)y.v.addScaledVector(y.p,-E*M).multiplyScalar(Math.exp(-w*M)),y.p.addScaledVector(y.v,M);let S=x==="neck"?.75:.6;y.p.clampLength(0,S)}for(let x=0;x<Fn;x++)this.idx[x].quaternion.copy(n.q[x]);let r=(x,y,E)=>{let w=t.bone(x);un.setFromEuler(new Nt(y.p.x*E,y.p.y*E,y.p.z*E)),w.quaternion.premultiply(un)};r("spine_01",this.spr.spine,.35),r("spine_02",this.spr.spine,.35),r("spine_03",this.spr.spine,.35),r("neck_01",this.spr.neck,.5),r("head",this.spr.neck,.6),r("pelvis",this.spr.pelvis,.5),this.slump&&(un.setFromEuler(new Nt(this.slump*.35,0,0)),t.bone("spine_02").quaternion.premultiply(un),t.bone("neck_01").quaternion.premultiply(un));{this.bp=(this.bp||0)+e*(this.breath||(this.name==="idle"?1.5:2.2));let x=Math.sin(this.bp+.35*Math.sin(this.bp)),y=x*(this.name==="idle"?.017:.012*(this.breathA||1)),E=(w,C,M)=>{un.setFromEuler(vd.set(C,0,M||0)),t.bone(w).quaternion.premultiply(un)};E("spine_02",-y*.5),E("spine_03",-y),E("neck_01",y*1.1),E("clavicle_l",0,y*1.5),E("clavicle_r",0,-y*1.5),E("upperarm_l",y*.6,-y*1.3),E("upperarm_r",y*.6,y*1.3)}if(this.tremble){let x=this.tremble;un.setFromEuler(new Nt(Math.sin(performance.now()/23)*.03*x,Math.sin(performance.now()/31)*.03*x,0)),t.bone("spine_01").quaternion.premultiply(un)}let a=t.leg,o=t.bone("pelvis"),l=t.bones[0];this.off.set(n.r[0]*a*this.rootK,0,n.r[2]*a*this.rootK);let c=l.userData.rest;l.position.copy(c);let h=o.userData.rest;o.position.set(h.x,h.y,h.z),t.root.position.copy(this.base),t.root.rotation.set(0,this.yaw,0),t.root.scale.setScalar(this.scale),t.body.position.set(0,0,0),t.root.updateMatrixWorld(!0);let f=this.scale/t.H,u=1e9,d=1/f,p=this.base.y;for(let x of this.lowSet||gv){let y=t.bone(x),E=(y.matrixWorld.elements[13]-p)*d,w=(m=(g=t.radius[x])!=null?g:xv[x])!=null?m:.5;E-w<u&&(u=E-w)}if(l.position.y=c.y-u+(n.r[3]||0)*a+this.y,l.position.x=c.x+this.off.x,l.position.z=c.z+this.off.z,l.updateMatrixWorld(!0),this.look&&this.lookW>0){let x=t.bone("head");x.getWorldPosition(_d),ws.copy(this.look).sub(_d),t.root.worldToLocal(fv.copy(this.look)),x.parent.getWorldQuaternion(un).invert(),ws.applyQuaternion(un);let y=Math.atan2(ws.x,ws.z),E=-Math.atan2(ws.y,Math.hypot(ws.x,ws.z));Es.setFromEuler(new Nt(Math.max(-.5,Math.min(.55,E)),Math.max(-1,Math.min(1,y)),0,"YXZ")),x.quaternion.slerp(Es,this.lookW*.8),x.updateMatrixWorld(!0)}if(this.pose&&mv.has(this.name)&&this.ft>.02)for(let x of["l","r"]){if(t.stump.leg[x==="r"?0:1])continue;let y=t.bone("foot_"+x),E=y.getWorldPosition(on()),w=this.base.y+((_=t.radius["foot_"+x])!=null?_:t.radius.foot_l)*f;E.y>w+.004*this.scale&&(E.y=w,this.solve({chain:["thigh_"+x,"calf_"+x,"foot_"+x],target:E,w:Math.min(1,this.ft/.12)}))}for(let x of this.ik)x.w>0&&this.solve(x)}solve(e){let t=this.f,[n,s,r]=e.chain.map(C=>t.bone(C)),a=n.getWorldPosition(on()),o=s.getWorldPosition(on()),l=r.getWorldPosition(on()),c=a.distanceTo(o),h=o.distanceTo(l),f=l.clone().lerp(e.target,e.w),u=f.clone().sub(a),d=Math.max(Math.abs(c-h)*1.01,Math.min((c+h)*.998,u.length()));u.normalize();let p=o.clone().sub(a),v=p.clone().addScaledVector(u,-p.dot(u));v.lengthSq()<1e-8&&v.set(0,-1,0).addScaledVector(u,u.y),v.normalize();let g=(c*c+d*d-h*h)/(2*c*d),m=Math.sqrt(Math.max(0,1-g*g)),_=a.clone().addScaledVector(u,c*g).addScaledVector(v,c*m),x=a.clone().addScaledVector(u,d),y=(C,M,S)=>{un.setFromUnitVectors(M.normalize(),S.normalize()),C.getWorldQuaternion(Es),Es.premultiply(un),C.parent.getWorldQuaternion(xd).invert(),C.quaternion.copy(xd.multiply(Es)),C.updateMatrixWorld(!0)};y(n,o.clone().sub(a),_.clone().sub(a));let E=s.getWorldPosition(on()),w=r.getWorldPosition(on());y(s,w.sub(E),x.clone().sub(E))}wpos(e,t=on()){return this.f.bone(e).getWorldPosition(t)}},mv=new Set(["grab","butt0","butt1","ram0","ram1","fold","reel","drag","groin","dive"]),gv=["foot_l","foot_r","ball_l","ball_r","pelvis","spine_03","head","calf_l","calf_r","hand_l","hand_r","lowerarm_l","lowerarm_r"],xv={foot_r:.7,ball_r:.35,calf_l:.45,calf_r:.45,hand_l:.25,hand_r:.25,lowerarm_l:.35,lowerarm_r:.35};function Oh(i,e,t){let n=Ut.clips[e],s=i.f,r=Sr();yd(n,n.c,r);let a=i.idx.map(f=>f.quaternion.clone());i.idx.forEach((f,u)=>f.quaternion.copy(r.q[u]));let o=s.bone(t||n.e),l=new et,c=[];for(let f=o;f&&f!==s.body;f=f.parent)c.unshift(f);l.identity();for(let f of c){let u=f===s.bones[0]?on(r.r[0]*s.leg,0,r.r[2]*s.leg):f.userData.rest;l.multiply(dv.compose(u,f.quaternion,on(1,1,1)))}i.idx.forEach((f,u)=>f.quaternion.copy(a[u]));let h=l.elements;return on(h[12],h[13],h[14]).multiplyScalar(i.scale/s.H)}var Bh=new Map;function _v(i,e=256){let t=document.createElement("canvas");t.width=t.height=e,i(t.getContext("2d"),e);let n=new Ai(t);return n.wrapS=n.wrapT=ai,n.anisotropy=4,n}var wr=i=>()=>(i=i*16807%2147483647)/2147483647;function ql(i,e,t,n,s,r,a=.25){let o=wr(r);for(let l=0;l<s;l++){let c=Math.floor(t+(n-t)*o());i.fillStyle=`rgba(${c},${c},${c},${a})`;let h=1+o()*3;i.fillRect(o()*e,o()*e,h,h)}}var vv={mail(i,e,t){i.fillStyle=t?"#000":"#55585e",i.fillRect(0,0,e,e);let n=8,s=e/n;for(let r=-1;r<=n*2;r++)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2;i.lineWidth=s*.17;let c=i.createLinearGradient(o,l-s*.4,o,l+s*.4);t?(c.addColorStop(0,"#fff"),c.addColorStop(1,"#555")):(c.addColorStop(0,"#e4e6ea"),c.addColorStop(1,"#8b8e94")),i.strokeStyle=c,i.beginPath(),i.ellipse(o,l,s*.4,s*.34,0,0,7),i.stroke()}},scale(i,e,t){i.fillStyle=t?"#000":"#222",i.fillRect(0,0,e,e);let n=4,s=e/n;for(let r=n*2;r>=-2;r--)for(let a=-1;a<=n;a++){let o=(a+(r%2?.5:0)+.5)*s,l=r*s/2,c=i.createLinearGradient(0,l,0,l+s);t?(c.addColorStop(0,"#222"),c.addColorStop(.8,"#fff"),c.addColorStop(1,"#999")):(c.addColorStop(0,"#777"),c.addColorStop(.75,"#fff"),c.addColorStop(1,"#aaa")),i.fillStyle=c,i.strokeStyle="#111",i.lineWidth=2.5,i.beginPath(),i.moveTo(o-s*.49,l),i.lineTo(o-s*.49,l+s*.55),i.quadraticCurveTo(o-s*.4,l+s*.95,o,l+s),i.quadraticCurveTo(o+s*.4,l+s*.95,o+s*.49,l+s*.55),i.lineTo(o+s*.49,l),i.closePath(),i.fill(),i.stroke(),i.fillStyle=t?"#fff":"#ddd",i.beginPath(),i.arc(o,l+s*.62,s*.05,0,7),i.fill()}},leather(i,e,t){i.fillStyle=t?"#888":"#d8d8d8",i.fillRect(0,0,e,e),ql(i,e,t?30:90,255,9e3,7,.16);let n=wr(5);i.lineCap="round";for(let s=0;s<70;s++){i.strokeStyle=t?"rgba(0,0,0,.35)":"rgba(40,25,15,.18)",i.lineWidth=.6+n()*1.6;let r=n()*e,a=n()*e;i.beginPath(),i.moveTo(r,a);for(let o=0;o<4;o++)r+=(n()-.5)*40,a+=(n()-.5)*40,i.lineTo(r,a);i.stroke()}},quilt(i,e,t){i.fillStyle=t?"#000":"#c9c9c9",i.fillRect(0,0,e,e);let n=4,s=e/n;for(let r=-1;r<=n;r++)for(let a=-1;a<=n;a++)for(let o of[0,.5]){let l=(a+.5+o)*s,c=(r+.5+o)*s,h=i.createRadialGradient(l,c,0,l,c,s*.5);h.addColorStop(0,"#fff"),h.addColorStop(1,t?"rgba(60,60,60,1)":"rgba(150,150,150,1)"),i.fillStyle=h,i.beginPath(),i.moveTo(l,c-s*.48),i.lineTo(l+s*.48,c),i.lineTo(l,c+s*.48),i.lineTo(l-s*.48,c),i.fill()}ql(i,e,90,255,4e3,3,.12)},cloth(i,e,t){i.fillStyle=t?"#777":"#ddd",i.fillRect(0,0,e,e);for(let n=0;n<e;n+=4)i.fillStyle=t?"rgba(255,255,255,.5)":"rgba(255,255,255,.25)",i.fillRect(n,0,2,e),i.fillStyle=t?"rgba(0,0,0,.45)":"rgba(0,0,0,.12)",i.fillRect(0,n,e,2);ql(i,e,60,255,5e3,11,.14)},fur(i,e,t){i.fillStyle=t?"#444":"#8a8a8a",i.fillRect(0,0,e,e);let n=wr(9);for(let s=0;s<5200;s++){let r=Math.floor(60+195*n());i.strokeStyle=`rgba(${r},${r},${r},.55)`,i.lineWidth=.8+n();let a=n()*e,o=n()*e;for(let[l,c]of[[0,0],[-e,0],[0,-e]])i.beginPath(),i.moveTo(a+l,o+c),i.quadraticCurveTo(a+l+(n()-.5)*8,o+c+9,a+l+(n()-.5)*14,o+c+14+n()*12),i.stroke()}},strand(i,e,t){i.fillStyle=t?"#666":"#7d7d7d",i.fillRect(0,0,e,e);let n=wr(13);for(let s=0;s<900;s++){let r=Math.floor(40+215*n());i.strokeStyle=`rgba(${r},${r},${r},.4)`,i.lineWidth=.6+n()*1.4;let a=n()*e;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*10,e*.3,a+(n()-.5)*10,e*.7,a,e),i.stroke()}},metal(i,e,t){i.fillStyle=t?"#888":"#d5d5d5",i.fillRect(0,0,e,e),ql(i,e,t?60:120,255,7e3,21,.1);let n=wr(77);for(let s=0;s<60;s++){i.strokeStyle=t?"rgba(0,0,0,.4)":"rgba(255,255,255,.35)",i.lineWidth=.5+n();let r=n()*e,a=n()*e;i.beginPath(),i.moveTo(r,a),i.lineTo(r+(n()-.5)*60,a+(n()-.5)*60),i.stroke()}for(let s=0;s<14;s++){let r=n()*e,a=n()*e,o=8+n()*18,l=i.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,t?"rgba(0,0,0,.35)":"rgba(60,50,40,.22)"),l.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=l,i.fillRect(r-o,a-o,o*2,o*2)}},wood(i,e,t){i.fillStyle=t?"#777":"#c8c8c8",i.fillRect(0,0,e,e);let n=wr(31);for(let s=0;s<120;s++){let r=n()<.5?"0,0,0":"255,255,255";i.strokeStyle=`rgba(${r},${.08+n()*.22})`,i.lineWidth=.5+n()*2.5;let a=n()*e;i.beginPath(),i.moveTo(a,0),i.bezierCurveTo(a+(n()-.5)*18,e*.3,a+(n()-.5)*18,e*.6,a,e),i.stroke()}}};function Ts(i,e){let t=i+(e?"b":"");if(!Bh.has(t)){let n=_v((s,r)=>vv[i](s,r,e));e||(n.colorSpace=Vt),Bh.set(t,n)}return Bh.get(t)}function Ct(i,e,t={}){var s,r,a;let n=t.metal||0;return new ht(Object.assign({map:Ts(i),bumpMap:Ts(i,!0),bumpScale:(s=t.bump)!=null?s:1.2,color:e,metalness:n,roughness:(r=t.rough)!=null?r:n?.38:.85,side:(a=t.side)!=null?a:qn},{}))}var zn=(i,e,t)=>new P(i,e,t),ue=(i,e,t,n,s)=>{let r=new xt(i,e);return t&&r.position.set(...t),n&&r.rotation.set(...n),s&&r.scale.set(...Array.isArray(s)?s:[s,s,s]),r.castShadow=!0,r},kt=(i="#8b9096",e=.35)=>Ct("metal",i,{metal:.92,rough:e,bump:.6}),As=(i="#7a5230")=>Ct("wood",i,{rough:.75,bump:1}),Cs=(i="#4a3020")=>Ct("leather",i,{rough:.8}),Hh=(i,e=28)=>new cr(i.map(t=>new ve(t[0],t[1])),e);function zh(i,e,t){let n=new ci;i.forEach((o,l)=>{l===0?n.moveTo(o[0],o[1]):o.length===2?n.lineTo(o[0],o[1]):n.quadraticCurveTo(o[0],o[1],o[2],o[3])});let s=new Ri(n,{depth:1,steps:1,bevelEnabled:!1,curveSegments:14}),r=s.attributes.position,a=0;for(let o=0;o<r.count;o++)a=Math.max(a,r.getX(o));for(let o=0;o<r.count;o++){let l=r.getX(o),c=1-Math.pow(Math.max(0,l)/a,1.5)*.93;r.setZ(o,(r.getZ(o)-.5)*e*c)}return s.computeVertexNormals(),s}function kh(i,e,t,n=!0,s=0){let r=new Ft,a=new Ci([zn(0,-i*.3,0),zn(s*.4,0,0),zn(s,i*.35,0),zn(0,i*.7,0)]);if(r.add(ue(new Yi(a,18,e,10),t)),r.add(ue(new mt(e*1.25,10,8),t,[0,-i*.3,0])),n)for(let o=0;o<7;o++)r.add(ue(new Jt(e*1.08,e*.22,5,12),Cs("#3a2517"),[s*.2,-i*.12+o*e*1.1,0],[Math.PI/2+.12,0,0]));return r}function yv(i){let e=new Ft,t=new ht({color:"#cbb98f",roughness:.7}),n=new ht({color:"#120c08",roughness:1});return e.add(ue(new mt(i,14,12),t,[0,0,0],null,[.85,1,1.05])),e.add(ue(new Bt(i*.9,i*.55,i*.8),t,[0,-i*.85,i*.25])),[-1,1].forEach(s=>e.add(ue(new mt(i*.26,8,8),n,[s*i*.36,-i*.1,i*.86]))),e.add(ue(new $n(i*.13,i*.25,4),n,[0,-i*.42,i*.95])),e}function Md(i){let e=new Ft;if(i==="club"){let t=As("#7b5634");e.add(ue(Hh([[0,-1.5],[.2,-1.48],[.17,-1.2],[.2,0],[.3,2],[.5,4.4],[.55,5.4],[.42,5.95],[0,6.05]],16),t));let n=kt("#6d7177");for(let s=0;s<4;s++)for(let r=0;r<6;r++){let a=r/6*6.28+s*.5,o=.44+s*.025;e.add(ue(new $n(.085,.26,6),n,[Math.cos(a)*(o+.09),3.7+s*.55,Math.sin(a)*(o+.09)],[0,-a,-Math.PI/2]))}[3.35,5.62].forEach(s=>e.add(ue(new Jt(s>5?.53:.43,.055,6,18),n,[0,s,0],[Math.PI/2,0,0])))}else if(i==="axe"){e.add(kh(6.4,.15,As("#80593a")));let t=kt("#9aa0a6",.3);e.add(ue(zh([[-.32,.34],[.35,.3],[.8,.62,1.75,1.05],[1.98,.1,1.7,-.95],[.95,-.5,.35,-.3],[-.32,-.34]],.36),t,[0,4,0])),e.add(ue(new It(.26,.26,.72,12),t,[0,4,0]))}else if(i==="vaxe"){e.add(kh(7.4,.17,As("#5d3b22"),!0,.12));let t=kt("#59616a",.34);e.add(ue(zh([[-.3,.5],[.5,.42],[1.2,.55,2.3,1.55],[3.05,.2,2.35,-1.75],[1.9,-1,1.15,-.75],[.7,-.45,-.3,-.45]],.4),t,[0,4.7,0])),e.add(ue(zh([[-.2,.3],[-.2,-.3],[.85,-.05],[.85,.05]],.3),t,[0,4.7,0],[0,Math.PI,0])),e.add(ue(new It(.3,.33,1.15,14),t,[0,4.65,0]));let n=new ht({color:"#b9c4c9",metalness:.8,roughness:.3});for(let r=0;r<5;r++)[-1,1].forEach(a=>{e.add(ue(new Bt(.03,.3,.02),n,[.85+r*.24,4.72-r*.1,a*(.15-r*.012)],[0,0,r%2?.5:-.35])),e.add(ue(new Bt(.03,.16,.02),n,[.92+r*.24,4.78-r*.1,a*(.15-r*.012)],[0,0,.9]))});[3.7,5.35].forEach(r=>e.add(ue(new Jt(.22,.06,6,16),kt("#3d4247"),[.05,r,0],[Math.PI/2,0,0])));let s=yv(.34);s.position.set(0,-2.55,0),e.add(s)}else if(i==="sword"){let t=kt("#c3c9cf",.2),n=new ci;n.moveTo(-.27,0),n.lineTo(-.2,6.2),n.lineTo(0,7),n.lineTo(.2,6.2),n.lineTo(.27,0);let s=new Ri(n,{depth:.03,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:1});e.add(ue(s,t,[0,.75,-.015])),e.add(ue(new Bt(.13,5.4,.17),kt("#8d949b",.4),[0,3.5,0]));let r=kt("#8a6a36",.35);e.add(ue(new jr(.14,1.5,4,8),r,[0,.68,0],[0,0,Math.PI/2])),e.add(ue(new It(.13,.15,1.35,10),Cs("#2c1b10"),[0,-.02,0]));for(let a=0;a<6;a++)e.add(ue(new Jt(.145,.025,4,10),r,[0,-.5+a*.2,0],[Math.PI/2,.15,0]));e.add(ue(new mt(.27,12,10),r,[0,-.85,0],null,[1,.8,.7]))}else{e.add(kh(8,.17,As("#6d4a2b")));let t=kt("#666c73",.45);e.add(ue(new Bt(2.3,1.15,1.15,1,1,1),t,[0,5.2,0])),[-1,1].forEach(n=>e.add(ue(new It(.66,.74,.28,8),kt("#7d848b",.4),[n*1.2,5.2,0],[0,Math.PI/8,Math.PI/2]))),e.add(ue(new Bt(.5,1.3,1.3),kt("#4a4f55"),[0,5.2,0]))}return e.traverse(t=>{t.isMesh&&(t.castShadow=!0)}),e}var Mv=(i,e,t={})=>{let n=new mt(1,32,18,0,6.2832,0,(t.cut||.5)*Math.PI);return ue(n,e,[i.c[0],i.c[1]+(t.dy||0),i.c[2]],null,[i.rx*(t.f||1.05),i.ry*(t.h||1.06),i.rz*(t.f||1.05)])};function bv(i,e,t,n=1.06,s=.14){let r=new It(1,1,s,32,1,!0);return e.side=_t,ue(r,e,[i.c[0],i.c[1]+t,i.c[2]],null,[i.rx*n,1,i.rz*n])}function Sv(i,e,t,n,s=14,r=1.07){for(let a=0;a<s;a++){let o=a/s*6.283;e.add(ue(new mt(.045,6,5),t,[i.c[0]+Math.cos(o)*i.rx*r,i.c[1]+n,i.c[2]+Math.sin(o)*i.rz*r]))}}function wv(i,e,t=1){let n=new Ci([zn(0,0,0),zn(e*.55*t,.1*t,0),zn(e*.98*t,.55*t,.05),zn(e*1.02*t,1.25*t,.12)]),s=new Yi(n,22,.24*t,12),r=s.attributes.position;for(let a=0;a<=22;a++){let o=n.getPoint(a/22),l=1-Math.pow(a/22,1.4)*.94;for(let c=0;c<=12;c++){let h=a*13+c;r.setXYZ(h,o.x+(r.getX(h)-o.x)*l,o.y+(r.getY(h)-o.y)*l,o.z+(r.getZ(h)-o.z)*l)}}return s.computeVertexNormals(),ue(s,i)}function bd(i,e,t){let n=new Ft,s=!["bowl","hood","bear","cap","flower","grass"].includes(i),r=s?kt(e,i==="steel"?.2:.36):i==="bowl"?As(e):i==="bear"?Ct("fur",e,{rough:1,bump:3}):Cs(e),a=kt(s?new we(e).multiplyScalar(.62).getStyle():"#6b5a3a",.42);if(i==="flower"){for(let c=0;c<16;c++){let h=c/16*6.283,f=["#f28cb1","#ffd84d","#ffffff","#c69cf2","#ff9a5c"][c%5],u=t.c[0]+Math.cos(h)*t.rx*1.05,d=t.c[2]+Math.sin(h)*t.rz*1.05,p=t.c[1]+.18;for(let v=0;v<5;v++)n.add(ue(new mt(.11,6,5),new ht({color:f,roughness:.8}),[u+Math.cos(v*1.256)*.12*Math.sin(h),p+Math.sin(v*1.256)*.12,d-Math.cos(v*1.256)*.12*Math.cos(h)]));n.add(ue(new mt(.08,6,5),new ht({color:"#e0a020"}),[u*1.02,p,d*1.02]))}return n.add(ue(new Jt(1,.07,6,30),new ht({color:"#4e7a2e"}),[t.c[0],t.c[1]+.18,t.c[2]],[Math.PI/2,0,0],[t.rx*1.03,t.rz*1.03,1])),n}if(r.side=_t,i==="hood"||i==="bear"){let c=i==="bear"?1.14:1.07,h=new mt(1,36,24),f=h.attributes.position,u=[...h.index.array],d=[];for(let p=0;p<u.length;p+=3){let v=0,g=0,m=0;for(let _=0;_<3;_++)m+=f.getX(u[p+_])/3,v+=f.getY(u[p+_])/3,g+=f.getZ(u[p+_])/3;g>.12&&v<.3&&Math.abs(m)<.9||v<-.55||d.push(u[p],u[p+1],u[p+2])}if(h.setIndex(d),n.add(ue(h,r,t.c,null,[t.rx*c,t.ry*c*1.02,t.rz*c])),n.add(ue(new cr([[1,.1],[1.03,-.4],[1.14,-.95],[1.4,-1.3]].map(p=>new ve(...p)),30,.62,6.283-1.24),r,[t.c[0],t.c[1],t.c[2]-.12],null,[t.rx*c*.98,t.ry*.92,t.rz*c*.95])),i==="bear"){let p=Ct("fur","#2e2118",{rough:1,bump:3});[-1,1].forEach(v=>{n.add(ue(new mt(.34,12,10),r,[t.c[0]+v*t.rx*.78,t.c[1]+t.ry*.98,t.c[2]],null,[1,1,.55])),n.add(ue(new mt(.2,10,8),p,[t.c[0]+v*t.rx*.78,t.c[1]+t.ry*.98,t.c[2]+.13],null,[1,1,.5]))}),n.add(ue(new mt(.55,16,12),r,[t.c[0],t.c[1]+t.ry*.72,t.c[2]+t.rz*.98],null,[.85,.55,.9])),n.add(ue(new mt(.17,10,8),new ht({color:"#0d0a08",roughness:.35}),[t.c[0],t.c[1]+t.ry*.78,t.c[2]+t.rz*1.42],null,[1.2,.8,.8]));for(let v=-2;v<=2;v++)v&&n.add(ue(new $n(.045,.22,6),new ht({color:"#e6dcc0"}),[t.c[0]+v*.13,t.c[1]+t.ry*.44,t.c[2]+t.rz*1.17],[Math.PI,0,0]))}return n}let o=1.075;n.add(Mv(t,r,{f:o,h:1.1,cut:.5,dy:.02})),n.add(bv(t,a,.06,o+.012,.2)),(s||i==="cap")&&Sv(t,n,kt("#c9b98a",.3),.06,16,o+.03);let l=(c,h,f,u,d=Math.PI)=>{let p=new Jt(1,.03,4,30,d),v=ue(p,u,[t.c[0],t.c[1]+.02,t.c[2]],[0,c,0]);return v.scale.set(t.rx*(o+.01),t.ry*1.11,t.rz*(o+.01)*1),v};if(["spangen","nasal","spect","horn","bowl","cap","steel"].includes(i)&&[0,Math.PI/2].forEach(c=>{let h=[];for(let u=0;u<=20;u++){let d=u/20*Math.PI;h.push(zn(t.c[0]+Math.cos(d)*t.rx*(o+.012)*Math.cos(c),t.c[1]+.02+Math.sin(d)*t.ry*1.115,t.c[2]+Math.cos(d)*t.rz*(o+.012)*Math.sin(c)))}let f=new Yi(new Ci(h),30,.07,6);n.add(ue(f,a))}),["nasal","spect","horn","steel"].includes(i)&&n.add(ue(new Bt(.2,1,.07),a,[t.c[0],t.c[1]-.42,t.c[2]+t.rz*(o+.05)],[.02,0,0])),(i==="spect"||i==="steel")&&[-1,1].forEach(c=>{let h=ue(new Jt(.31,.05,8,18),a,[t.c[0]+c*.41,t.c[1]-.34,t.c[2]+t.rz*(o-.04)],[0,c*.35,0],[1.05,.85,1]);n.add(h)}),(i==="steel"||i==="dome"||i==="spangen")&&[-1,1].forEach(c=>{let h=new ci;h.moveTo(-.42,0),h.lineTo(.42,0),h.quadraticCurveTo(.45,-.8,.12,-1.25),h.lineTo(-.25,-1.1),h.quadraticCurveTo(-.45,-.6,-.42,0);let f=new Ri(h,{depth:.05,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1});n.add(ue(f,r,[t.c[0]+c*t.rx*1.06,t.c[1]-.02,t.c[2]+.25],[0,c*Math.PI/2,0],[c>0?-1:1,1,1]))}),i==="horn"){let c=new ht({color:"#d8c9a2",roughness:.5});[-1,1].forEach(h=>{let f=wv(c,h,1.15);f.position.set(t.c[0]+h*t.rx*.95,t.c[1]+t.ry*.42,t.c[2]),n.add(f),n.add(ue(new It(.3,.33,.2,14),a,[t.c[0]+h*t.rx*1.02,t.c[1]+t.ry*.42,t.c[2]],[0,0,Math.PI/2]))})}return i==="dome"&&n.add(ue(new $n(.16,.5,12),a,[t.c[0],t.c[1]+t.ry*1.2,t.c[2]])),i==="steel"&&n.add(ue(new mt(.14,10,8),kt("#c9a14a",.25),[t.c[0],t.c[1]+t.ry*1.16,t.c[2]])),n}var Ev={1:["#0c0c0e",2.15,.12,.72,1.35,"cyl",.82],2:["#15151a",0,0,.95,1,"step"],3:["#101014",0,0,.95,.9,"wing"],4:["#b99b62",2.4,1.1,0,0,"cone"],5:["#c9ad72",1.75,.05,.85,.75,"dome"],6:["#14141a",0,0,.95,1.5,"cyl"],7:["#1a1a22",0,0,1.05,.7,"veil"],8:["#23262b",2,.55,.2,.5,"cone"],9:["#101014",0,0,.9,1.3,"fold"],10:["#c2a467",2.3,.95,0,0,"cone"],11:["#d8bf83",2.35,1.05,0,0,"cone"],12:["#c79a4a",2.7,-.25,.85,1.25,"cyl"],13:["#9c2424",0,0,.95,1.1,"taper"],14:["#e9e3d3",0,0,1.05,.5,"veil"],15:["#c8702a",0,0,1.2,.9,"turban"],16:["#5a4632",0,0,1.12,1,"fur"],17:["#23272f",0,0,1.45,.3,"beret"],18:["#6b4a2b",2.05,-.15,.92,1.05,"cyl"],19:["#3f5a38",1.5,0,.88,.95,"taper"],20:["#7a3b2a",0,0,1.08,1,"fur"],21:["#17171b",1.35,-.06,.98,.95,"dome"],22:["#c0407a",0,0,1.35,1.1,"turban"],23:["#2f5a3a",0,0,1,.6,"cyl"],24:["#8a7a4e",2,-.1,.95,.95,"dome"],25:["#22324a",1.2,.15,1.02,.55,"cyl"],26:["#1a1518",1.85,0,.95,.75,"cyl"],27:["#a33b3b",0,0,1.07,1,"knit"],28:["#f1efe8",0,0,1.1,.8,"veil"],29:["#141418",0,0,1,.75,"cyl"]};function Sd(i,e){let t=Ev[i];if(!t)return null;let[n,s,r,a,o,l,c]=t,h=new Ft,f=l==="fur"?Ct("fur",n,{rough:1,bump:3}):Ct("cloth",n,{rough:.9,side:_t});f.side=_t,c&&(f.transparent=!0,f.opacity=c);let u=Math.max(e.rx,e.rz),d=e.c[1]+e.ry*.32,p=g=>(h.add(g),g),v=(g,m=36)=>ue(Hh(g,m),f,[e.c[0],d,e.c[2]-.02]);if(l==="cone")return p(v([[s*u,-r*u*.55],[s*u*.55,r*u*.15],[.12,r*u*.62+.55],[0,r*u*.64+.58]])),h;if(s&&p(v([[u*1,0],[u*s*.8,-Math.abs(r)*.3*Math.sign(r)],[u*s,-r*u*.5],[u*s,-r*u*.5-.04],[u*1,-.05]])),l==="cyl")p(v([[u*1.06,-.12],[u*a*1.14,o*.5],[u*a*1.08,o*1.05],[0,o*1.12]]));else if(l==="taper")p(v([[u*1.07,-.12],[u*.82,o],[0,o*1.05]]));else if(l==="dome"||l==="knit"||l==="fur")p(v([[u*1.1,-.35],[u*1.12,.1],[u*1,o*.75],[u*.62,o*1.2],[0,o*1.38]]));else if(l==="turban"){for(let g=0;g<5;g++)p(ue(new Jt(u*(1.03-g*.09),.27,10,30),f,[e.c[0],d-.05+g*.23,e.c[2]],[Math.PI/2+(g%2?.1:-.1),g%2?.09:-.09,0]));p(v([[u*.8,.7],[u*.4,1.25],[0,1.35]]))}else if(l==="beret")p(v([[u*1.02,-.1],[u*1.45,.12],[u*1.3,.4],[0,.52]])).rotation.z=.16;else if(l==="veil"){p(v([[u*1.1,-.2],[u*1.12,.2],[u*.95,.85],[u*.5,1.2],[0,1.28]]));let g=p(ue(new It(u*1.12,u*1.35,2.4,24,1,!0,Math.PI*.6,Math.PI*.8*1),f,[e.c[0],d-1.3,e.c[2]-.05]));g.rotation.y=0,i===14&&[0,.16].forEach(m=>p(ue(new Jt(u*1.12,.07,6,28),new ht({color:"#141414"}),[e.c[0],d+.28+m,e.c[2]],[Math.PI/2,0,0])))}else(l==="step"||l==="wing"||l==="fold")&&(p(v([[u*1.06,-.12],[u*1.04,o*.55],[0,o*.6]])),p(ue(Hh([[u*.9,0],[u*.82,o*.75],[0,o*.8]],30),f,[e.c[0],d+o*.35,e.c[2]-u*.22],null,[.95,1,.7])),l==="wing"&&[-1,1].forEach(g=>p(ue(new mt(1,16,8),f,[e.c[0]+g*u*1.65,d+.25,e.c[2]-u*.6],null,[.8,.3,.05]))));return[1,5,12,18,19,21,24,26].includes(i)&&p(ue(new It(u*a*1.15,u*a*1.17,.2,30,1,!0),Ct("cloth",i===5?"#e9e2cf":i===12?"#a33020":"#241a12",{side:_t}),[e.c[0],d+.16,e.c[2]-.02])),(i===1||i===4||i===5)&&[-1,1].forEach(g=>{let m=new Ci([zn(g*e.rx*1.02,d,0),zn(g*e.rx*.98,e.c[1]-e.ry*.6,.25),zn(g*.35,e.c[1]-e.ry*1.12,.75)]);p(ue(new Yi(m,14,.035,5),new ht({color:i===5?"#e9e2cf":"#111"})))}),i===5&&[-1,1].forEach(g=>p(ue(new mt(.3,12,10),new ht({color:"#f3efe4",roughness:1}),[e.c[0]+g*u*.85,d+.35,e.c[2]+u*.4]))),i===6&&p(ue(new Bt(u*1.9,.9,.1),f,[e.c[0],d+o*1.1,e.c[2]+u*.1])),i===27&&p(ue(new mt(.36,12,10),Ct("fur","#efe8dc",{bump:3}),[e.c[0],d+1.55,e.c[2]])),(i===13||i===29)&&p(ue(new It(.03,.09,.9,6),new ht({color:"#141414"}),[e.c[0]+u*.5,d+o*.7,e.c[2]],[0,0,.25])),i===16&&[-1,1].forEach(g=>p(ue(new mt(1,14,10),f,[e.c[0]+g*e.rx*1.12,d-.65,e.c[2]],null,[.2,.75,.5]))),h}var Fi=(i,e,t)=>new P(i,e,t),wd=["#F6DCCB","#EFC9AE","#E5B48F","#D79F76","#C48560","#A96B47","#8A5336","#5E3624","#46291C","#362117"],Tv=i=>{let e=2166136261;for(let t of String(i))e^=t.charCodeAt(0),e=Math.imul(e,16777619);return(e>>>0)/4294967296},Vh=`float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return vn(p)*.55+vn(p*2.1)*.3+vn(p*4.3)*.15;}
float scalpD(vec3 r){float hl=r.z>.95?mix(7.62,7.98,smoothstep(.95,1.3,r.z)):r.z>.62?mix(6.95,7.62,smoothstep(.62,.95,r.z)):r.z>.1?mix(7.32,6.95,smoothstep(.45,.62,r.z)):mix(6.45,7.32,smoothstep(-.12,.1,r.z));return r.y-hl;}`;function Av(i,e,t){let n=new hr({map:e.map,roughness:.56,metalness:0,sheen:.35,sheenRoughness:.55,sheenColor:new we("#ff9a7a").multiplyScalar(.35),specularIntensity:.55});return t!=="low"&&(n.bumpMap=e.map,n.bumpScale=2.2),n.onBeforeCompile=s=>{Object.assign(s.uniforms,e.u),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;uniform vec3 uTint,uUw,uHair;uniform float uFem,uScalp,uScalpMode,uStub,uTat,uScar,uBlood,uBloodF,uDirt,uWet,uBrkA,uBrkB,uPale;uniform sampler2D uBeard;float gCloth=0.,gBl=0.;
${Vh}`).replace("#include <map_fragment>",`#include <map_fragment>
      diffuseColor.rgb*=uTint; vec3 r=vR; float ax=abs(r.x); float n1=fbm(r*3.1), n2=fbm(r*9.);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.1,.86,.8),smoothstep(.55,.85,n1)*.35);
      // 두피
      float sd=scalpD(r); float ear=step(.755,ax)*step(6.75,r.y)*step(r.y,7.55); float sc=smoothstep(-.03,.06,sd+(n2-.5)*.12)*(1.-ear)*step(6.3,r.y);
      if(uScalpMode>.5&&uScalpMode<1.5) sc*=1.-smoothstep(7.35,7.65,r.y+(n2-.5)*.2); if(uScalpMode>1.5&&uScalpMode<2.5) sc*=mix(.45,1.,step(ax,.42)); if(uScalpMode>2.5) sc*=1.-smoothstep(-.3,.25,r.z);
      diffuseColor.rgb=mix(diffuseColor.rgb,uHair*(.75+.5*h3(floor(r*70.))),sc*uScalp);
      // 수염 그림자
      if(uStub>0.){ float b=texture2D(uBeard,vMapUv).r; diffuseColor.rgb=mix(diffuseColor.rgb,uHair*(.8+.4*h3(floor(r*90.))),smoothstep(.15,.75,b)*uStub); }
      // 문신
      if(uTat>.5&&r.y<6.1){ float t=0.; if(uTat<1.5){ float d=abs(sin(r.y*7.+sin(r.z*5.)*1.3)); t=step(1.75,ax)*step(3.6,r.y)*step(d,.33);} else if(uTat<2.5){ vec2 q=r.xy-vec2(.62*sign(r.x),4.1); float a=atan(q.y,q.x),l=length(q); t=step(.1,r.z)*step(l,.75)*step(abs(sin(a*3.+l*13.)),.38);} else { float d=min(abs(fract(r.y*1.1+ax*.8)-.5),abs(fract(r.y*1.1-ax*.8)-.5)); t=step(r.z,.35)*step(2.2,r.y)*step(r.y,5.3)*step(ax,1.35)*step(d,.07);} diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.16,.22,.32),t*.82); }
      // 흉터
      if(uScar>.5){ float e=abs((r.x-.33)*.9+(r.y-7.2)*.35+(n2-.5)*.05); float f=smoothstep(.045,.0,e)*step(6.75,r.y)*step(r.y,7.75)*step(.6,r.z); float c=smoothstep(.06,0.,abs(r.x*.7+(r.y-3.6)*.6+.2+(n2-.5)*.12))*step(2.6,r.y)*step(r.y,4.6)*step(.4,r.z); f=max(f,c*.8); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.26,.2)*(.4+length(uTint)*.35),f*.75); }
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*vec3(.92,.98,1.),uPale);
      if(uBrkA>.5||uBrkB>.5){ float side=step(0.,r.x); float a=uBrkA>.5?1.:0.; }
      // 흙
      float dm=smoothstep(.62-uDirt*.4,.95-uDirt*.4,fbm(r*vec3(2.2,1.7,2.2)+7.)+smoothstep(-2.,-8.,r.y)*.25)*uDirt; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.085,.05),dm*.75);
      // 피: 얼굴에서 흘러내려 가슴까지
      float run=fbm(vec3(r.x*5.,r.y*.9,r.z*3.)+3.), sp=fbm(r*6.+11.); float face=smoothstep(5.9,6.9,r.y)*smoothstep(.2,.8,r.z)*smoothstep(8.1,7.4,r.y); float body=smoothstep(.0,.6,r.z)*smoothstep(1.2,5.2,r.y)*step(r.y,6.2);
      gBl=max(smoothstep(.70-uBloodF*.42,.76-uBloodF*.42,run)*face*step(.02,uBloodF),smoothstep(.80-uBlood*.42,.86-uBlood*.42,max(run*body*1.04,sp*.9*mix(.66,1.,smoothstep(.44,.62,fbm(r*.8+23.))))))*step(.02,uBlood+uBloodF); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.006,.004)*(.7+.6*sp),gBl*.93);
      // 속옷
      float wl=uFem>.5?.92+.12*sin(ax*1.5):1.32+.05*sin(ax*2.), ll=uFem>.5?-.15+ax*.62:-1.15-.12*sin(r.z*2.); gCloth=smoothstep(ll-.012,ll+.012,r.y)*smoothstep(wl+.012,wl-.012,r.y)*step(ax,2.4);
      if(uFem>.5){ float bt=4.32-ax*.1, bb=3.02; float br=smoothstep(bb-.012,bb+.012,r.y)*smoothstep(bt+.012,bt-.012,r.y)*step(ax,1.62); float st=step(abs(ax-.86),.075)*step(4.,r.y)*step(r.y,5.7); gCloth=max(gCloth,max(br,st)); }
      float band=gCloth*step(wl-.22,r.y)*step(r.y,2.); vec3 uc=uUw*(.82+.3*vn(r*vec3(46.,46.,46.)))*(1.+band*.35); diffuseColor.rgb=mix(diffuseColor.rgb,uc,gCloth);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.32,uWet*.7);roughnessFactor=mix(roughnessFactor,.18,gBl);roughnessFactor=mix(roughnessFactor,.92,gCloth);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      { float a=1.-gCloth; reflectedLight.directDiffuse*=mix(vec3(1.),vec3(1.06,.98,.95),a); float l=clamp(dot(reflectedLight.directDiffuse,vec3(.4)),0.,1.); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.20,.045,.02)*a*exp(-l*16.)*.55*smoothstep(.02,.3,dot(diffuseColor.rgb,vec3(.33))); }`)},n.customProgramCacheKey=()=>"skin3",n}function Aa(i,e,t={}){var l,c;let n=xi(i),s=ye.tex[i]||[.1,.1,.1],r=.3*s[0]+.59*s[1]+.11*s[2],a=new ht({map:n.t,alphaTest:(l=t.cut)!=null?l:.42,side:_t,roughness:(c=t.rough)!=null?c:.5,metalness:0});t.blend&&(a.alphaTest=.06,a.transparent=!0,a.depthWrite=!1);let o=new we(e);return a.userData.p=n.p,a.onBeforeCompile=h=>{h.uniforms.uH={value:o},h.uniforms.uL={value:Math.sqrt(Math.max(.002,r))},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uH;uniform float uL;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=sqrt(max(0.,dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))))/uL; diffuseColor.rgb=(uH+.004)*clamp(.35+.65*l*l,.15,2.3); }`)},a.customProgramCacheKey=()=>"hair2",a}var Ed={m:{1:["short02","short01","short03"],2:["culturalibre_hair_05","cortu_short_messy_hair"],3:["long01","faydaen_hair_1"],4:["braid01"],5:["short04"],6:["short04"],8:["ponytail01"],9:["long01"],13:["short04"],14:["long01"],15:["ponytail01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]},f:{1:["bob02","short04"],2:["bob01","toigo_blunt_bob","bob02"],3:["long01","cortu_straight_bangs","faydaen_hair_1"],4:["braid01"],5:["ponytail01"],6:["short01"],8:["ponytail01"],9:["long01"],14:["long01"],15:["ponytail01"],18:["braid01"],19:["afro01","cortu_strawberry_cloud_hair"],20:["cortu_shaggy_green_hair","faydaen_hair_1"]}},Cv=[5,8,10,11,12,13,14,17,18],Rv=["eyebrow006","eyebrow001","eyebrow003","eyebrow010","eyebrow008"],Td={"#3A2415":"brown","#6A4420":"brown","#8A6A2F":"brownlight","#4E6E3E":"green","#4A7AA8":"blue","#7F8B94":"grey","#2A1A10":"brown"};function _i(i,e){let t=i.onBeforeCompile;i.onBeforeCompile=(s,r)=>{t&&t.call(i,s,r),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+Vh).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 r=vR; float ax=abs(r.x), n=vn(r*vec3(24.,7.,24.))-.5; if(${e}) discard; }`)};let n=i.customProgramCacheKey?i.customProgramCacheKey():"";return i.customProgramCacheKey=()=>"cut"+e+n,i}function Un(i,e,t){let n=ye.rest,s=ye.src,r=ye.idx,a=new Map,o=[],l=[],c=[],h=ye.joints,f=ye.weights,u=new Uint8Array(ye.N);for(let v=0;v<s.length;v++){let g=s[v];u[g]||(u[g]=t.pick(n[g*3],n[g*3+1],n[g*3+2])?2:1)}for(let v=0;v<r.length;v+=3){let g=[s[r[v]],s[r[v+1]],s[r[v+2]]];g.some(m=>u[m]!==2)||g.forEach(m=>{a.has(m)||(a.set(m,o.length),o.push(m)),l.push(a.get(m))})}let d=new Float32Array(i.length);o.forEach(v=>{let g=typeof t.t=="function"?t.t(n[v*3],n[v*3+1],n[v*3+2]):t.t;for(let m=0;m<3;m++)d[v*3+m]=i[v*3+m]+e[v*3+m]*g});let p=t.tile||1;return o.forEach(v=>{let g=n[v*3],m=n[v*3+1],_=n[v*3+2],x=Math.abs(g),y,E;if(x>1.72&&m>1.2){let w=((x-1.68)*1.45+(5.25-m)*1.76)/2.28,C=x-1.68-w*.636,M=5.25-m-w*.772;y=Math.atan2(_-.13,C*.77-M*.64),y=Math.abs(y)*.62,E=w}else if(m<.1){let w=1.1+(.49-m)*.118;y=Math.abs(Math.atan2(x-w,_-.2))*.95,E=m}else y=Math.abs(Math.atan2(g,_-.3))*1.45,E=m;c.push(y*p,E*p)}),Gl(d,h,f,Uint32Array.from(o),new Float32Array(c),Uint32Array.from(l),n)}function Iv(i){let e=new Float32Array(i.length),t=ye.src,n=ye.idx;for(let s=0;s<n.length;s+=3){let r=t[n[s]]*3,a=t[n[s+1]]*3,o=t[n[s+2]]*3,l=i[a]-i[r],c=i[a+1]-i[r+1],h=i[a+2]-i[r+2],f=i[o]-i[r],u=i[o+1]-i[r+1],d=i[o+2]-i[r+2],p=c*d-h*u,v=h*f-l*d,g=l*u-c*f;for(let m of[r,a,o])e[m]+=p,e[m+1]+=v,e[m+2]+=g}for(let s=0;s<e.length;s+=3){let r=Math.hypot(e[s],e[s+1],e[s+2])||1;e[s]/=r,e[s+1]/=r,e[s+2]/=r}return e}var Pv=i=>Object.keys(i.p).sort().map(e=>Math.round(i.p[e])).join(".")+"|"+[i.sex,i.eth,i.skin,i.hairStyle|0,i.beard|0,i.age|0].join(".");async function Er(i,e={}){var Ds,Pa;await gi();let t=i.g,n=t.sex==="f",s=e.q||"high",r=Lh(i),a=Tv(Pv(t)),o=e.vis||{},{P:l,heads:c}=Nh(Uh(r.S,e.expr||r.ex),Fh(t)),h=1e9,f=-1e9;for(let j of ye.src){let ce=l[j*3+1];ce<h&&(h=ce),ce>f&&(f=ce)}let u=new Ft,d=new Ft;u.add(d);let p=ye.bones.map((j,ce)=>{let ie=new sr;ie.name=j.name;let he=j.parent<0?[0,0,0]:c[j.parent];return ie.position.set(c[ce][0]-he[0],c[ce][1]-he[1],c[ce][2]-he[2]),ie.userData.rest=ie.position.clone(),ie});ye.bones.forEach((j,ce)=>{j.parent>=0&&p[j.parent].add(p[ce])}),d.add(p[0]),p[0].updateMatrixWorld(!0);let v=c.map(j=>new et().makeTranslation(-j[0],-j[1],-j[2])),g=new Yr(p,v),m="",_=[],x=j=>p[ye.bi[j]],y=[],E=(j,ce,ie={})=>{let he=new qr(j,ce);return he.bind(g,new et),he.frustumCulled=!1,he.castShadow=ie.cast!==!1,he.receiveShadow=!0,ie.order&&(he.renderOrder=ie.order),d.add(he),y.push(he),he.userData.tag=m,ce.userData.p&&_.push(ce.userData.p),he},w=Iv(l),C=[],M=i.outfit||{},S=o.top,D=o.bottom,I=[],O=async(j,ce,ie={})=>{let he=await md(j);if(ie.hide!==!1&&C.push(he.hides),j==="rehmanpolanski_viking_tunic"){let dt=[];for(let st of new Set(ye.src)){let pt=Math.abs(ye.rest[st*3]),Et=ye.rest[st*3+1];pt>.95&&pt<2.9&&Et>3.6&&Et<5.7&&dt.push(st)}C.push(dt)}let Ne=gd(he),Ke=Ta(he,l);ie.push;let tt=Gl(Ke,Ne.J,Ne.W,he.source,he.uv,he.idx);if(ie.rest){let dt=Ta(he,ye.rest),st=new Float32Array(he.source.length*3);for(let pt=0;pt<he.source.length;pt++)for(let Et=0;Et<3;Et++)st[pt*3+Et]=dt[he.source[pt]*3+Et];tt.setAttribute("aRest",new wt(st,3))}ie.uvs&&tt.setAttribute("uv",new wt(z(he,ie.uvs),2));let je=E(tt,ce(he),ie);return je.userData.it=he,je},z=(j,ce)=>{let ie=Ta(j,ye.rest),he=j.source.length,Ne=new Float32Array(he*2);for(let Ke=0;Ke<he;Ke++){let tt=j.source[Ke]*3,je=ie[tt],dt=ie[tt+1],st=ie[tt+2],pt=Math.abs(je),Et,Sn;if(pt>1.8&&dt>1.8){let Nn=((pt-1.68)*1.45+(5.25-dt)*1.76)/2.28,ti=pt-1.68-Nn*.636,Tr=5.25-dt-Nn*.772;Et=Math.abs(Math.atan2(st-.13,ti*.77-Tr*.64))*.8,Sn=Nn}else Et=Math.abs(Math.atan2(je,st-.3))*1.6,Sn=dt;Ne[Ke*2]=Et*ce,Ne[Ke*2+1]=Sn*ce}return Ne},G=(j,ce,ie={})=>{var Ke;let he=xi(j.info.texture),Ne=new ht({map:he.t,roughness:(Ke=ie.rough)!=null?Ke:.9,metalness:0,side:_t});if(s!=="low"&&(Ne.bumpMap=he.t,Ne.bumpScale=2.5),ce){let tt=ye.tex[j.info.texture],je=Math.max(.02,.3*tt[0]+.59*tt[1]+.11*tt[2]),dt=new we(ce);Ne.onBeforeCompile=st=>{st.uniforms.uC2={value:dt},st.fragmentShader=st.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uC2;`).replace("#include <map_fragment>",`#include <map_fragment>
{ float l=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11))/${je.toFixed(4)}; diffuseColor.rgb=mix(diffuseColor.rgb,uC2*clamp(l,.15,2.6)*1.35,.86); }`)},Ne.customProgramCacheKey=()=>"cloth"+je.toFixed(4)}return Ne.userData.p=he.p,Ne},U=(j,ce,ie)=>Math.abs(j)<1.62&&ce>.7&&ce<5.55&&!(ce>5&&Math.abs(j)<.75-(ce-5)*.2&&ie>.2),N=(j,ce)=>{E(Un(l,w,{pick:(Ke,tt,je)=>tt>.7&&tt<1.95&&Math.abs(Ke)<2,t:ce?.2:.17,tile:.5}),_i(Cs(j),"r.y<1.08||r.y>1.5"));let ie=ue(new Jt(.3,.07,8,20),kt("#b08a48",.3),null,null,[1,.8,1]),he=x("spine_01"),Ne=F(l,1.3);ie.position.set(0,-0+(1.3-1.19),Ne-c[ye.bi.spine_01][2]+.2),he.add(ie)},F=(j,ce)=>{let ie=-9;for(let he of ye.src)Math.abs(ye.rest[he*3+1]-ce)<.16&&Math.abs(ye.rest[he*3])<.25&&(ie=Math.max(ie,j[he*3+2]));return ie};if(S){let j=S.col,ce=S.tile;if(S.kind==="vest"){let ie=ce==="fur";if(E(Un(l,w,{pick:(he,Ne,Ke)=>Math.abs(he)<2.1&&Ne>.3&&Ne<5.9,t:ie?.17:.12,tile:.45}),_i(Ct(ce,j,{rough:.9,bump:ie?5:2,side:_t}),`(r.z>0.&&ax<.13+max(0.,r.y-2.6)*.17+n*${ie?".2":".02"}&&r.y>${ie?".0":"1.9"})||r.y<.82+n*${ie?".5":".03"}||ax+max(0.,(r.y-4.2))*-.12>1.5+n*${ie?".18":".02"}||r.y>5.62-ax*.12+n*.1`)),ie)E(Un(l,w,{pick:(he,Ne,Ke)=>Ne>4.2&&Ne<6&&Math.abs(he)<2.2,t:(he,Ne,Ke)=>.3+.12*Math.sin(he*17+Ke*7)*Math.cos(Ne*13),tile:.7}),_i(Ct("fur",j,{rough:1,bump:6,side:_t}),"r.y<4.75+n*.35-smoothstep(.2,.9,r.z)*.6||ax>1.6+n*.2||(r.z>.1&&ax<.36+n*.2)"));else{for(let he=0;he<4;he++){let Ne=1.2+he*.62}N("#2c1b10")}}else if(S.kind==="cloth"&&ce==="tunic")await O("rehmanpolanski_viking_tunic",ie=>G(ie,j));else if(await O("rehmanpolanski_viking_tunic",()=>Ct(ce,j,{metal:S.metal?.6:0,rough:S.metal?.5:.85,bump:S.metal?2.4:2,side:_t}),{uvs:ce==="mail"?.95:ce==="scale"?.62:.55}),S.kind!=="plate"&&N("#3a2416",S.metal),S.kind==="plate"){let ie=Ke=>"#"+new we(j).lerp(new we("#dfe5ea"),.3).multiplyScalar(Ke).getHexString(),he=(Ke,tt)=>{let je=kt(ie(Ke),tt);return je.metalness=.62,je.envMapIntensity=2.2,je},Ne=()=>he(1,.34);E(Un(l,w,{pick:(Ke,tt,je)=>Math.abs(Ke)<1.75&&tt>1.6&&tt<5.6,t:(Ke,tt,je)=>.36+(je>0?.12*Math.exp(-Ke*Ke*3)*Math.exp(-Math.pow(tt-3.9,2)):0),tile:.35}),_i(Ne(),"r.y<2.05||ax>1.42||r.y>5.15-smoothstep(.9,.2,ax)*.45")),E(Un(l,w,{pick:(Ke,tt,je)=>Math.abs(Ke)<2.1&&tt>.1&&tt<2.6,t:(Ke,tt)=>.33+.07*Math.abs(Math.sin(tt*5.2)),tile:.35}),_i(he(.78,.38),"r.y<.55||r.y>2.12")),["l","r"].forEach((Ke,tt)=>{let je=tt?-1:1,dt=x("upperarm_"+Ke);[0,1,2].forEach(st=>{let pt=ue(new mt(1,24,12,0,6.3,0,1.35),st?he(.85,.34):Ne(),[je*(.02+st*.3),.02-st*.34,0],[0,0,-je*(.5+st*.14)],[.98-st*.1,.62,.98-st*.08]);pt.material.side=_t,dt.add(pt)}),E(Un(l,w,{pick:(st,pt,Et)=>st*je>3.25&&pt<3.4&&pt>2.3&&Math.abs(st)<4.25,t:.16,tile:.35}),Ne())})}}S&&(S.kind==="cloth"||S.kind==="mail")&&["l","r"].forEach((j,ce)=>{let ie=ce?-1:1;E(Un(l,w,{pick:(he,Ne,Ke)=>he*ie>3.25&&Ne<3.4&&Math.abs(he)<4.2&&Ne>2.4,t:.075,tile:.5}),Cs(S.tier>5?"#3c2517":"#4a3222"))});let V=!1;if(D){let j=D.col;if(V=!0,D.kind==="loin"||D.kind==="grass"){V=!1;let ce=D.kind==="grass"?46:0,ie=new Ft,he=x("pelvis"),Ne=c[ye.bi.pelvis];E(Un(l,w,{pick:(je,dt,st)=>dt>0&&dt<1.9&&Math.abs(je)<2.2,t:.13,tile:.6}),_i(Ct(ce?"cloth":"fur",j,{rough:1,bump:ce?1:4,side:_t}),"r.y>1.36+n*.1||r.y<.45+n*.4"));let Ke=je=>{let dt=0,st=Math.sin(je),pt=Math.cos(je);for(let Et of ye.src)if(Math.abs(ye.rest[Et*3+1]-.8)<.2&&Math.abs(ye.rest[Et*3])<2.1){let Sn=l[Et*3]-Ne[0],Nn=l[Et*3+2]-Ne[2],ti=Sn*st+Nn*pt;ti>dt&&Math.abs(Sn*pt-Nn*st)<.35&&(dt=ti)}return dt+.12},tt=Ct(ce?"leather":"fur",j,{rough:1,bump:ce?1:4,side:_t});if(ce)for(let je=0;je<ce;je++){let dt=je/ce*6.283,st=Ke(dt),pt=2.1+.5*Math.sin(je*7.1),Et=new $t(.34,pt,1,3);ie.add(ue(Et,tt,[Math.sin(dt)*(st+.04*(je%3)),.1-pt/2,Math.cos(dt)*(st+.04*(je%3))],[.05*(je%3),dt,.08*Math.sin(je*3)]))}else[0,Math.PI].forEach(je=>{let dt=new $t(1.5,2.3,6,8),st=dt.attributes.position;for(let pt=0;pt<st.count;pt++){let Et=st.getX(pt),Sn=st.getY(pt);st.setZ(pt,-Et*Et*.22+.06*Math.sin(Et*6)),Sn<-1.1&&st.setY(pt,Sn+.22*Math.sin(Et*5+1))}dt.computeVertexNormals(),ie.add(ue(dt,tt,[Math.sin(je)*Ke(je),-.95,Math.cos(je)*Ke(je)],[0,je,0]))});he.add(ie)}else D.tile==="pants"?await O("rehmanpolanski_viking_pants",ce=>G(ce,j)):E(Un(l,w,{pick:(ce,ie,he)=>ie<1.9&&ie>-7.4&&Math.abs(ce)<3,t:(ce,ie)=>ie>-.6?.13:.17,tile:D.tile==="mail"?.75:.5}),_i(Ct(D.tile,j,{metal:D.metal?.6:0,rough:D.metal?.5:.88,bump:2.4,side:_t}),"r.y>1.4||r.y<-6.95")),D.greave&&(E(Un(l,w,{pick:(ce,ie,he)=>ie<-3.6&&ie>-7.4,t:.27,tile:.35}),_i(kt(D.greave,.3),"r.y>-4.15||r.y<-7.0")),["l","r"].forEach(ce=>x("calf_"+ce).add(ue(new mt(.62,18,12),kt(D.greave,.28),[0,.05,.52],null,[1,1,.55]))))}(o.boots||D&&D.kind==="pants"&&D.tier>=5||S&&S.tier>=6)&&await O("rehmanpolanski_viking_boots",j=>G(j,null)),o.fur&&E(Un(l,w,{pick:(j,ce,ie)=>ce>3.9&&ce<6.1&&Math.abs(j)<2.6,t:(j,ce,ie)=>.42+.16*Math.sin(j*21+ie*9)*Math.cos(ce*17),tile:.7}),_i(Ct("fur",t.furC||"#6E6256",{rough:1,bump:6,side:_t}),"r.y<4.5+n*.5||r.y>5.85+n*.1||ax>2.15+n*.3||(r.z>.7&&ax<.16+n*.2)"));let W=t.age||30,K=W<38?"young":W<58?"middleage":"old",te=`skin_${K}_${pd(t.eth)}_${n?"female":"male"}.webp`,Q=xi(te),me=ye.tex[te],Ye=new we(wd[(t.skin||3)-1]);_.push(Q.p);let Pe=new we(t.hairColor||"#2E1F14"),H=t.hairStyle|0,ae=!!o.helm,se=!ae&&t.khat|0,be=ae||se,Te=new we(Math.pow(Ye.r/me[0],.72),Math.pow(Ye.g/me[1],.72),Math.pow(Ye.b/me[2],.72)),De=H===0,Fe={uTint:{value:Te},uUw:{value:new we(V?"#2a2622":t.uw||"#1E1E22")},uHair:{value:Pe.clone().multiplyScalar(.8)},uFem:{value:n?1:0},uScalp:{value:De?W<45?0:.12:H===21?.86:H===7?.8:.9},uScalpMode:{value:H===7?1:H===6?0:H===16?3:0},uStub:{value:[0,.42,.8,.75,.7,0,.12,.1][t.beard|0]||0},uTat:{value:t.tattoo|0},uScar:{value:t.scar?1:0},uBlood:{value:0},uBloodF:{value:0},uDirt:{value:0},uWet:{value:0},uBrkA:{value:0},uBrkB:{value:0},uPale:{value:0},uBeard:{value:xi("mask_beard.webp",!1).t}};S&&n&&(Fe.uFem.value=1);let Be=Av(t,{map:Q.t,u:Fe},s),$=ye.idx;if(C.length){let j=new Uint8Array(ye.N);C.forEach(ie=>{for(let he of ie)j[he]=1});let ce=[];for(let ie=0;ie<$.length;ie+=3)j[ye.src[$[ie]]]&&j[ye.src[$[ie+1]]]&&j[ye.src[$[ie+2]]]||ce.push($[ie],$[ie+1],$[ie+2]);$=Uint32Array.from(ce)}let oe=E(Gl(l,ye.joints,ye.weights,ye.src,ye.uv,$,ye.rest),Be),re=j=>`eye_${Td[(j||"").toUpperCase()]||Td[j]||"brown"}.webp`;await O("low-poly",j=>{let ce=xi(re(t.eyeColor)),ie=new hr({map:ce.t,roughness:.12,clearcoat:.8,clearcoatRoughness:.06});return ie.userData.p=ce.p,ie},{cast:!1}),await O("eyelashes01",j=>Aa(j.info.texture,"#0d0906",{blend:!0}),{cast:!1,order:3}),await O("teeth_front",j=>{let ce=xi(j.info.texture),ie=new ht({map:ce.t,roughness:.35});return ie.userData.p=ce.p,ie},{cast:!1}),await O(Rv[Math.max(0,Math.min(4,Math.round(((t.p.brow||5)-1)/9*4)))],j=>Aa(j.info.texture,W>66?"#a8a49c":Pe.clone().multiplyScalar(.62).getStyle(),{blend:!0}),{cast:!1,order:2});let Me=0,R=9,He=-9,Se=-9,Ze=ye.bi.head,_e=c[Ze];for(let j of ye.src){let ce=ye.rest[j*3];ye.rest[j*3+1]>7.45&&(Se=Math.max(Se,l[j*3+1]),Math.abs(ce)<.8&&(Me=Math.max(Me,Math.abs(l[j*3])),R=Math.min(R,l[j*3+2]),He=Math.max(He,l[j*3+2])))}let A=0,b=0;for(let j of ye.src)Math.abs(ye.rest[j*3+1]-7.66)<.06&&(A+=l[j*3+1],b++);A/=b||1;let L={c:[0,A-_e[1],(R+He)/2-_e[2]],rx:Me,ry:Se-A,rz:(He-R)/2},J=x("head");m="hair";let ne=t.hairColor||"#2E1F14",Z=new Ft;J.add(Z);let Ie=(n?Ed.f:Ed.m)[H],ge=()=>new ht({map:Ts("fur"),bumpMap:Ts("fur",!0),bumpScale:2,color:Pe.clone().multiplyScalar(1.5),roughness:.5});if(!De&&H!==21&&H!==7&&H!==16&&Ie&&!(be&&["afro01","cortu_strawberry_cloud_hair"].includes(Ie[0]))&&!(be&&/^short|cortu_short|cultural/.test(Ie[Math.floor(a*Ie.length)]))){let j=Ie[Math.floor(a*Ie.length)];await O(j,ce=>be?_i(Aa(ce.info.texture,ne),"r.y>7.5"):Aa(ce.info.texture,ne),{hide:!1,rest:be})}let Ge=!be,$e=()=>{let j=ge();return j.map=Ts("strand"),j.bumpMap=Ts("strand",!0),j.bumpScale=3,j.onBeforeCompile=ce=>{ce.vertexShader=ce.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aRest;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=aRest;`),ce.fragmentShader=ce.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;`+Vh).replace("#include <map_fragment>",`#include <map_fragment>
if(scalpD(vR)+(vn(vR*22.)-.5)*.14<.02) discard;`)},j.customProgramCacheKey=()=>"slick",j};if(Ge&&Cv.includes(H)||H===16&&Ge){H!==16&&!Ie&&E(Un(l,w,{pick:(he,Ne,Ke)=>Ne>6.3&&!(Math.abs(he)>.74&&Ne<7.56&&Ne>6.7),t:.085,tile:1.2}),$e());let j=(he,Ne,Ke,tt=1)=>Z.add(ue(new mt(Ke,18,14),ge(),[0,L.c[1]+L.ry*he,L.c[2]+Ne],null,[tt,1,1])),ce=(he,Ne,Ke,tt,je,dt=0,st=0)=>Z.add(ue(new Jt(tt,je,10,26),ge(),[he,L.c[1]+L.ry*Ne,L.c[2]+Ke],[dt,st,0])),ie=(he,Ne,Ke,tt)=>Z.add(ue(new Jt(tt,.06,8,18),new ht({color:he,roughness:.6}),[0,L.c[1]+L.ry*Ne,L.c[2]+Ke],[Math.PI/2,0,0]));if((H===5||H===13||H===17)&&(Z.add(ue(new It(.2,.26,.5,14),ge(),[0,L.c[1]+L.ry*1.12,L.c[2]-.1])),j(1.42,-.1,H===17?.3:.38,1),ie(H===13?"#b3221c":"#2a1a10",1.1,-.1,.27),H===17&&E(Un(l,w,{pick:(he,Ne,Ke)=>Ne>7.55&&Ne<8.02,t:.13,tile:1.6}),Ct("cloth","#141210",{side:_t}))),(H===8||H===12)&&(ce(0,1.45,-.35,.42,.15,.3,Math.PI/2),ie("#c9a33a",1.08,-.25,.26)),H===10&&[-1,1].forEach(he=>ce(he*L.rx*.62,1.32,-.1,.36,.13,0,he*.5)),H===11&&(j(.15,-L.rz*1.05,.5,1.25),Z.add(ue(new It(.045,.045,1.9,8),kt("#c9a33a",.25),[0,L.c[1]+L.ry*.25,L.c[2]-L.rz*1.1],[0,0,1.3]))),H===12&&j(1,-.55,.52,1.3),H===14&&(j(1.12,-.25,.3),Z.add(ue(new It(.34,.28,.36,14,1,!0),kt("#d5dade",.2),[0,L.c[1]+L.ry*1.12,L.c[2]-.25]))),H===16||H===18){let he=new Ft;for(let Ne=0;Ne<15;Ne++)he.add(ue(new mt(.24-.007*Ne,10,8),ge(),[Ne%2?.07:-.07,-Ne*.26,-.1-Math.sin(Math.min(1,Ne/4))*.25],null,[1,1.1,.8]));H===18&&he.add(ue(new Bt(.6,.8,.08),new ht({color:"#b3221c",roughness:.7}),[0,-4,-.4])),he.position.set(0,L.c[1]-L.ry*.35,L.c[2]-L.rz*.98),H===16&&Z.add(he)}}let le=t.beard|0,pe=j=>O(j,ce=>Aa(ce.info.texture,ne,{cut:.35}),{hide:!1});if(le===3&&await pe("beard_short"),(le===4||le===7)&&await pe("rehmanpolanski_beard_viking"),le===6&&await pe("beard_goatee"),(le===5||le===6||le===4)&&await pe("rehmanpolanski_moustache_viking"),ae)Z.add(bd(o.helm.style,o.helm.col,L));else if(se){let j=Sd(se,L);j&&Z.add(j)}m="";let Ue=null,ze=i.weapon&&i.weapon.kind,Ae=(t.armOk||[1,1])[0]?"r":"l",rt=c[ye.bi["hand_"+Ae]],B=c[ye.bi["index_01_"+Ae]],xe=c[ye.bi["pinky_01_"+Ae]],de=Fi(B[0]-xe[0],B[1]-xe[1],B[2]-xe[2]).normalize(),Le=Fi((B[0]+xe[0])/2-rt[0],(B[1]+xe[1])/2-rt[1],(B[2]+xe[2])/2-rt[2]),fe=Fi().crossVectors(de,Le).normalize();if(ze&&ze!=="tank"){Ue=Md(ze),Le.addScaledVector(de,-Le.dot(de));let j=Le.clone().normalize(),ce=Fi().crossVectors(j,de).normalize();Ue.quaternion.setFromRotationMatrix(new et().makeBasis(j,de,ce)),Ue.position.copy(Le).multiplyScalar(.95).addScaledVector(fe,Ae==="r"?.24:-.24),x("hand_"+Ae).add(Ue)}let ee=(j,ce)=>{let ie=c[ye.bi["index_01_"+j]],he=c[ye.bi["pinky_01_"+j]],Ne=Fi(ie[0]-he[0],ie[1]-he[1],ie[2]-he[2]).normalize(),Ke=j==="l"?1:-1;["index","middle","ring","pinky"].forEach(Nn=>[1.25,1.75,1].forEach((ti,Tr)=>x(`${Nn}_0${Tr+1}_${j}`).quaternion.setFromAxisAngle(Ne,-Ke*ti*ce)));let tt=c[ye.bi["thumb_01_"+j]],je=c[ye.bi["thumb_02_"+j]],dt=Fi(je[0]-tt[0],je[1]-tt[1],je[2]-tt[2]).normalize(),st=c[ye.bi["hand_"+j]],pt=Fi((ie[0]+he[0])/2-st[0],(ie[1]+he[1])/2-st[1],(ie[2]+he[2])/2-st[2]).normalize(),Et=Fi().crossVectors(Ne,pt).normalize().multiplyScalar(Ke),Sn=Fi().crossVectors(dt,Et.clone().addScaledVector(pt,.6)).normalize();[.35,.55,.75].forEach((Nn,ti)=>x(`thumb_0${ti+1}_${j}`).quaternion.setFromAxisAngle(Sn,Nn*ce))};ee("l",(Ds=e.fist)!=null?Ds:1),ee("r",(Pa=e.fist)!=null?Pa:1);let ke=t.armOk||[!0,!0],nt=t.legOk||[!0,!0],bt={arm:[!ke[0],!ke[1]],leg:[!nt[0],!nt[1]]},yt=()=>Ct("cloth","#b7a487",{rough:1,bump:2}),bn=[];["r","l"].forEach((j,ce)=>{if(bt.arm[ce]){let ie=x("lowerarm_"+j);ie.scale.setScalar(.001);let he=ue(new mt(.46,14,12),yt(),ie.position.toArray(),null,[1,1.1,1]);x("upperarm_"+j).add(he),bn.push({arm:1,b:ie,add:[he]})}if(bt.leg[ce]){let ie=x("calf_"+j),he=c[ye.bi["calf_"+j]][1]-h;ie.scale.setScalar(.001);let Ne=x("thigh_"+j),Ke=Ne.children.length;Ne.add(ue(new It(.62,.5,1.1,16),Cs("#3a2517"),[ie.position.x,ie.position.y+.15,ie.position.z]));let tt=As("#7b5634");Ne.add(ue(new It(.3,.16,he,12),tt,[ie.position.x,ie.position.y-he/2,ie.position.z])),Ne.add(ue(new It(.24,.26,.25,12),kt("#5a5f65"),[ie.position.x,ie.position.y-he+.12,ie.position.z])),bn.push({arm:0,b:ie,add:Ne.children.slice(Ke)})}}),d.scale.setScalar(1/(f-h)),d.position.y=0;let kn=Math.abs(c[ye.bi.thigh_l][1]-c[ye.bi.foot_l][1]);return await Promise.all(_.map(j=>j.catch(()=>null))),{extra:Z,stumps:bn,tintOf:j=>{let ce=new we(wd[(j||3)-1]);return new we(Math.pow(ce.r/me[0],.72),Math.pow(ce.g/me[1],.72),Math.pow(ce.b/me[2],.72))},eyeTex:j=>xi(re(j)),root:u,body:d,bones:p,bone:x,heads:c,skel:g,skin:oe,u:Fe,wpn:Ue,head:J,k:L,leg:kn,ymin:h,ymax:f,H:f-h,F:n,stump:bt,meshes:y,h:i,radius:{pelvis:.95,spine_03:.95,head:.95,foot_l:Math.max(.4,c[ye.bi.foot_l][1]-h),ball_l:Math.max(.2,c[ye.bi.ball_l][1]-h)},dispose(){y.forEach(j=>{j.geometry.dispose(),j.material.dispose()}),g.dispose&&g.dispose(),d.traverse(j=>{j.isMesh&&!j.isSkinnedMesh&&(j.geometry.dispose(),j.material.dispose&&j.material.dispose())})}}}function Gh(i,e){let t=Lh({g:e}),{P:n,heads:s}=Nh(Uh(t.S,t.ex),Fh(e)),r=1e9,a=-1e9;for(let c of ye.src){let h=n[c*3+1];h<r&&(r=h),h>a&&(a=h)}let o=(c,h,f)=>{let u=h.length,d=c.length/3,p=new Float32Array(d*3),v=new Float32Array(u*3),g=new Float32Array(u*3);for(let m=0;m<f.length;m+=3){let _=h[f[m]]*3,x=h[f[m+1]]*3,y=h[f[m+2]]*3,E=c[x]-c[_],w=c[x+1]-c[_+1],C=c[x+2]-c[_+2],M=c[y]-c[_],S=c[y+1]-c[_+1],D=c[y+2]-c[_+2],I=w*D-C*S,O=C*M-E*D,z=E*S-w*M;p[_]+=I,p[_+1]+=O,p[_+2]+=z,p[x]+=I,p[x+1]+=O,p[x+2]+=z,p[y]+=I,p[y+1]+=O,p[y+2]+=z}for(let m=0;m<u;m++){let _=h[m]*3,x=Math.hypot(p[_],p[_+1],p[_+2])||1;for(let y=0;y<3;y++)v[m*3+y]=c[_+y],g[m*3+y]=p[_+y]/x}return{p:v,n:g}},l=[];return i.meshes.forEach(c=>{if(c===i.skin)l.push([c,o(n,ye.src,c.geometry.index.array)]);else if(c.userData.it&&c.userData.tag!=="hair"){let h=c.userData.it;l.push([c,o(Ta(h,n),h.source,h.idx)])}}),{heads:s,parts:l,H:a-r,leg:Math.abs(s[ye.bi.thigh_l][1]-s[ye.bi.foot_l][1]),rf:Math.max(.4,s[ye.bi.foot_l][1]-r),rb:Math.max(.2,s[ye.bi.ball_l][1]-r)}}function Yl(i,e,t,n){let s=1-n;e.parts.forEach(([o,l],c)=>{let h=t.parts[c][1],f=o.geometry.attributes.position,u=o.geometry.attributes.normal,d=f.array,p=u.array;if(n>=1)d.set(h.p),p.set(h.n);else for(let v=0;v<d.length;v++)d[v]=l.p[v]*s+h.p[v]*n,p[v]=l.n[v]*s+h.n[v]*n;f.needsUpdate=u.needsUpdate=!0});let r=(o,l)=>o*s+l*n,a=e.heads.map((o,l)=>[0,1,2].map(c=>r(o[c],t.heads[l][c])));ye.bones.forEach((o,l)=>{let c=o.parent<0?[0,0,0]:a[o.parent],h=i.bones[l];h.position.set(a[l][0]-c[0],a[l][1]-c[1],a[l][2]-c[2]),h.userData.rest.copy(h.position),i.skel.boneInverses[l].makeTranslation(-a[l][0],-a[l][1],-a[l][2])}),i.leg=r(e.leg,t.leg),i.H=r(e.H,t.H),i.body.scale.setScalar(1/i.H),i.radius.foot_l=r(e.rf,t.rf),i.radius.ball_l=r(e.rb,t.rb)}var Cd=i=>()=>(i=i*16807%2147483647)/2147483647,Ad={clear:["#5f86ad","#e8b98a","#ffdcb0",2.7,"#c9a184",.7],cloudy:["#67717c","#a7a8a6","#e6e2da",1.6,"#9aa0a4",.85],rain:["#4b5661","#7d878e","#ccd4da",1.25,"#7c868d",.8],storm:["#333c49","#5a636f","#c3d0e2",1.5,"#5a6470",1.05],snow:["#93a3b2","#d5dbe0","#f3f3f6",1.7,"#cfd6dc",1],heat:["#7fa3bf","#f3c27a","#ffd08a",3.3,"#e0b27a",.75],spring:["#79a9cf","#f1d3c2","#ffe9cf",2.7,"#dcc3b6",.85],dusk:["#29354e","#d0764a","#ffb072",2.4,"#8a5a48",.6]};function Wh(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Ai(s);return r.colorSpace=Vt,n&&(r.wrapS=r.wrapT=ai,r.repeat.set(...n)),r.anisotropy=4,r}function Dv(i){return Wh(512,512,(e,t)=>{let n=Cd(17);e.fillStyle=i?"#b9bcbf":"#6d553d",e.fillRect(0,0,t,t);for(let s=0;s<900;s++){let r=n()*t,a=n()*t,o=6+n()*42,l=n()<.5;for(let[c,h]of[[0,0],[t,0],[-t,0],[0,t],[0,-t]]){let f=e.createRadialGradient(r+c,a+h,0,r+c,a+h,o);f.addColorStop(0,l?i?"rgba(225,230,236,.22)":"rgba(140,112,80,.2)":i?"rgba(120,125,135,.14)":"rgba(48,34,22,.2)"),f.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=f,e.fillRect(r+c-o,a+h-o,o*2,o*2)}}for(let s=0;s<5200;s++){let r=n();e.fillStyle=r<.5?`rgba(35,25,17,${.15+n()*.3})`:`rgba(178,152,118,${.1+n()*.28})`;let a=.6+n()*2.2;e.fillRect(n()*t,n()*t,a,a*.8)}},[7,7])}function Lv(i){let e=new an({transparent:!0,depthWrite:!1,blending:pa,side:_t,uniforms:{t:{value:0},s:{value:Math.random()*9}},vertexShader:"varying vec2 v;void main(){v=uv;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 v;uniform float t,s;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 u=vec2((v.x-.5)*2.,v.y);float q=n(vec2(u.x*2.5+s,u.y*3.-t*2.6))*.6+n(vec2(u.x*6.,u.y*7.-t*5.+s))*.4;float w=(1.-u.y)*.62;float d=abs(u.x+(q-.5)*.7*u.y)/max(.02,w*sqrt(max(0.,u.y*4.)));float f=smoothstep(1.,.15,d)*smoothstep(1.,.35,u.y+q*.35)*smoothstep(0.,.08,u.y);vec3 c=mix(vec3(1.4,.22,.02),vec3(2.2,1.35,.4),f*f);gl_FragColor=vec4(c*f,f);}`}),t=new xt(new $t(1,1),e);return t.scale.set(i,i*1.8,1),t.renderOrder=5,t}function Rd(i,e,t,n="clear",s=null){let r=new Ft,a=Cd(4242),o=Ad[n]||Ad.clear,l=n==="snow",c=[],h={t:0};i.add(r),i.background=null,i.fog=new Gr(new we(o[4]),e*5,e*34);let f=new xt(new mt(e*60,32,20),new an({side:Kt,depthWrite:!1,fog:!1,uniforms:{a:{value:new we(o[0])},b:{value:new we(o[1])},t:{value:0},k:{value:["cloudy","rain","storm","snow"].includes(n)?.85:.45}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 a,b;uniform float t,k;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){float y=max(0.,p.y);vec3 c=mix(b,a,pow(clamp(y*2.2,0.,1.),.6));vec2 q=p.xz/(y+.12)*1.1+t*.01;float f=n(q)*.5+n(q*2.1)*.27+n(q*4.3)*.15+n(q*9.)*.08;float cl=smoothstep(.72-k*.42,.95-k*.25,f)*smoothstep(.0,.16,y);c=mix(c,mix(a*.75,b*1.15+.05,f),cl*.8);c+=vec3(1.,.62,.3)*pow(max(0.,dot(p,normalize(vec3(-.55,.16,-.8)))),26.)*(1.-k)*.9;gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}));r.add(f);let u=new hi(o[2],o[3]);u.position.set(-e*1.15,e*1.55,e*1.1),u.castShadow=t!=="low",u.shadow.mapSize.setScalar(t==="high"?2048:1024);let d=u.shadow.camera;d.left=d.bottom=-e*1.15,d.right=d.top=e*1.15,d.near=.1,d.far=e*6,u.shadow.bias=-8e-4,u.shadow.normalBias=.012*e,u.shadow.radius=3,r.add(u,u.target);let p=new hi(n==="heat"||n==="clear"?"#ffb27a":"#a9c1e6",n==="storm"?.7:1.35);p.position.set(e,e*.7,-e*1.4),r.add(p),r.add(new gs(new we(o[0]).lerp(new we("#fff"),.35),l?"#c8cdd3":"#5c4531",o[5]*1.35));let v=Dv(l),g=new ht({map:v,bumpMap:v,bumpScale:3,roughness:["rain","storm"].includes(n)?.42:.96,metalness:0}),m=new $t(e*70,e*70,1,1),_=m.attributes.uv;v.repeat.set(1,1);for(let U=0;U<_.count;U++)_.setXY(U,_.getX(U)*70*e/2.6,_.getY(U)*70*e/2.6);let x=new xt(m,g);x.rotation.x=-Math.PI/2,x.receiveShadow=!0,r.add(x);{let U=t==="low"?500:1500,N=new Dt;N.setAttribute("position",new ot([-.5,0,0,.5,0,0,.15,1,.2,-.4,0,.2,.45,0,-.3,-.35,.8,-.25],3)),N.computeVertexNormals();let F=new Xi(N,new ht({color:l?"#c9cfd2":n==="spring"?"#6c8a3e":"#6a6b3a",roughness:1,side:_t}),U),V=new et,W=new Nt,K=new Gt,te=new we,Q=0;for(;Q<U;){let me=a()*6.283,Ye=e*(1.25+Math.pow(a(),1.6)*7),Pe=Math.sin(me)*Ye;if(Pe>e*2.2)continue;let H=e*(.03+a()*.055);W.set((a()-.5)*.4,a()*6.28,(a()-.5)*.4),V.compose(new P(Math.cos(me)*Ye,0,Pe),K.setFromEuler(W),new P(e*.02,H,e*.02)),F.setMatrixAt(Q,V),F.setColorAt(Q,te.setScalar(.6+a()*.7)),Q++}F.receiveShadow=!0,r.add(F)}let y=Ct("wood","#6a5b4a",{rough:.95,bump:3}),E=Ct("wood","#4a3f34",{rough:.95,bump:3}),w=new ht({color:"#77736c",roughness:1});{let N=new It(1,1.1,1,7),F=new $n(1,1,7),V=new Xi(N,y,64),W=new Xi(F,y,64),K=new et,te=new Gt,Q=new P,me=new P;for(let Pe=0;Pe<64;Pe++){let H=Math.PI+(Pe+.5)/64*Math.PI,ae=Math.cos(H)*e*2.5,se=Math.sin(H)*e*1.9-e*.15,be=e*(.44+a()*.12),Te=e*.052;te.setFromEuler(new Nt((a()-.5)*.08,a()*3,(a()-.5)*.08)),K.compose(Q.set(ae,be/2,se),te,me.set(Te,be,Te)),V.setMatrixAt(Pe,K),K.compose(Q.set(ae,be+Te*.9,se),te,me.set(Te,Te*2,Te)),W.setMatrixAt(Pe,K)}V.castShadow=V.receiveShadow=!0,r.add(V,W);let Ye=["#7d2018","#23415e","#b28a35","#3d4a34","#6a5a48"];for(let Pe=0;Pe<9;Pe++){let H=Math.PI+(Pe+.8)/9.6*Math.PI,ae=Math.cos(H)*e*2.41,se=Math.sin(H)*e*1.8-e*.12,be=new Ft,Te=Wh(128,128,De=>{if(De.fillStyle=Ye[Pe%5],De.fillRect(0,0,128,128),De.fillStyle="rgba(230,215,180,.85)",Pe%3===0)De.fillRect(56,0,16,128),De.fillRect(0,56,128,16);else if(Pe%3===1)for(let Fe=0;Fe<4;Fe++)De.beginPath(),De.moveTo(64,64),De.arc(64,64,92,Fe*1.571,Fe*1.571+.785),De.fill();De.strokeStyle="rgba(0,0,0,.35)";for(let Fe=0;Fe<7;Fe++)De.beginPath(),De.moveTo(Fe*20+6,0),De.lineTo(Fe*20+6,128),De.stroke()});be.add(ue(new It(e*.15,e*.15,e*.02,24),[Ct("metal","#5a5148",{metal:.7}),new ht({map:Te,roughness:.85}),E])),be.add(ue(new Jt(e*.15,e*.012,6,24),Ct("metal","#6a6f75",{metal:.8}),null,[Math.PI/2,0,0])),be.add(ue(new mt(e*.035,12,8),Ct("metal","#8a8f95",{metal:.85}),[0,e*.012,0],null,[1,.8,1])),be.position.set(ae,e*.34,se),be.rotation.set(Math.PI/2,0,0),be.rotation.order="YXZ",be.rotation.y=Math.atan2(-ae,-se),r.add(be)}}[[-1.55,-.95],[1.55,-.95],[-2.35,.35],[2.35,.35]].forEach(([U,N],F)=>{let V=new Ft;V.position.set(U*e,0,N*e),V.add(ue(new It(e*.022,e*.03,e*.8,8),E,[0,e*.4,0])),V.add(ue(new It(e*.085,e*.045,e*.1,12,1,!0),Ct("metal","#3c3f43",{metal:.8,side:_t}),[0,e*.83,0]));let W=Lv(e*.28);if(W.position.y=e*1.06,V.add(W),c.push(W),F<2){let K=new da("#ff8a3c",e*e*2.1,e*4,2);K.position.set(0,e*1.05,e*.1),V.add(K),W.userData.l=K,W.userData.i=K.intensity}r.add(V)}),[[-2.05,-1.25],[2.1,-1.2],[.05,-2.05]].forEach(([U,N])=>{r.add(ue(new It(e*.015,e*.018,e*1.05,6),E,[U*e,e*.52,N*e],[0,0,.04]));let F=new ht({color:"#c9bb96",roughness:.8}),V=new Ft;V.add(ue(new mt(e*.055,14,12),F,null,null,[.85,1,1.05])),V.add(ue(new Bt(e*.05,e*.035,e*.05),F,[0,-e*.05,e*.015])),[-1,1].forEach(W=>V.add(ue(new mt(e*.016,8,6),new Cn({color:"#0c0806"}),[W*e*.021,-e*.004,e*.047]))),V.position.set(U*e,e*1.08,N*e),r.add(V)}),[[-4.6,-6.6,.45,1.15],[4.4,-7.4,-.4,1.25],[-9.2,-9.5,.6,1.2],[9.6,-10,-.7,1.2]].forEach(([U,N,F,V],W)=>{if(t==="low"&&W>1)return;let K=new Ft,te=e*2.3*V,Q=e*1*V,me=e*.62*V,Ye=Ct("fur",l?"#d8dde2":"#6e5b3c",{rough:1,bump:6});Ye.map=Ye.map.clone(),Ye.map.repeat.set(4,3),K.add(ue(new Bt(te,me,Q),y,[0,me/2,0]));let Pe=new ci;Pe.moveTo(-Q*.72,0),Pe.quadraticCurveTo(-Q*.3,Q*.42,0,Q*.95),Pe.quadraticCurveTo(Q*.3,Q*.42,Q*.72,0);let H=new Ri(Pe,{depth:te*1.08,bevelEnabled:!1,steps:1,curveSegments:8}),ae=H.attributes.uv;for(let se=0;se<ae.count;se++)ae.setXY(se,ae.getX(se)/e/1.1,ae.getY(se)/e/1.1);K.add(ue(H,Ye,[-te*.54,me*.92,0],[0,Math.PI/2,0])),[-1,1].forEach(se=>[-1,1].forEach(be=>K.add(ue(new Bt(e*.05,Q*1.45,e*.06),E,[se*te*.55,me+Q*.45,be*Q*.26],[be*-.72,0,0])))),K.add(ue(new $t(e*.34*V,me*.8),new Cn({color:"#ff9a48"}),[0,me*.4,Q*.505])),K.add(ue(new $t(e*.12,e*.12),new Cn({color:"#ffb05a"}),[te*.3,me*.6,Q*.505])),K.position.set(U*e,0,N*e),K.rotation.y=F,r.add(K)});let C=new xt(new $t(e*80,e*22),new ht({color:new we(o[0]).multiplyScalar(.55),roughness:.18,metalness:.35}));C.rotation.x=-Math.PI/2,C.position.set(0,e*.02,-e*21),r.add(C);let M=(U,N,F)=>{let V=Math.sin(U*127.1+N*311.7+F*74.7)*43758.5453;return V-Math.floor(V)},S=(U,N,F)=>{let V=Math.floor(U),W=Math.floor(N),K=U-V,te=N-W,Q=K*K*(3-2*K),me=te*te*(3-2*te);return(M(V,W,F)*(1-Q)+M(V+1,W,F)*Q)*(1-me)+(M(V,W+1,F)*(1-Q)+M(V+1,W+1,F)*Q)*me},D=(U,N,F)=>{let V=0,W=.5,K=1;for(let te=0;te<5;te++){let Q=1-Math.abs(S(U,N,F+te*9)*2-1),me=Q*Q*K;V+=me*W,K=Math.min(1,me*1.6),W*=.52,U=U*2.03+1.7,N=N*2.03+3.1}return V},I=Wh(256,256,(U,N)=>{let F=U.createImageData(N,N);for(let V=0;V<N;V++)for(let W=0;W<N;W++){let K=(H,ae)=>D(H/32,ae/32,5),te=W/N,Q=V/N,me=(K(W,V)*(1-te)+K(W-N,V)*te)*(1-Q)+(K(W,V-N)*(1-te)+K(W-N,V-N)*te)*Q,Ye=Math.min(255,165+me*130),Pe=(V*N+W)*4;F.data[Pe]=F.data[Pe+1]=F.data[Pe+2]=Ye,F.data[Pe+3]=255}U.putImageData(F,0,0)},[1,1]),O=(U,N,F,V,W)=>{let K=t==="low"?70:130,te=t==="low"?24:44,Q=[],me=[],Ye=[],Pe=new we("#33404f").lerp(new we(o[4]),.42),H=new we("#59606a").lerp(new we(o[4]),.42),ae=new we("#eef2f6").lerp(new we(o[4]),.18),se=[];for(let Fe=0;Fe<=te;Fe++)for(let Be=0;Be<=K;Be++){let $=Be/K,oe=Fe/te,re=Math.pow(Math.sin($*Math.PI),.75),Me=.52+.48*Math.pow(S($*4.5,W,W),1.2)+.16*(S($*13,W+4,W)-.5),R=D($*8+W+oe*1.2,oe*3.2,W),He=re*F*Math.max(0,Me*Math.pow(1-oe,1.15)+(R-.42)*.95*(1-oe*.7)*Math.min(1,oe*5+.25));se.push(He),Q.push(($-.5)*V,He,oe*V*.34)}for(let Fe=0;Fe<=te;Fe++)for(let Be=0;Be<=K;Be++){let $=Fe*(K+1)+Be,oe=se[$],re=(se[$+(Be<K?1:0)]-se[$-(Be>0?1:0)])/(2*V/K),Me=(se[$+(Fe<te?K+1:0)]-se[$-(Fe>0?K+1:0)])/(2*V*.34/te),R=Math.hypot(re,Me),He=hn.smoothstep(oe/F+(S(Be*.35,Fe*.35,W)-.5)*.3-Math.max(0,R-1)*.17,.2,.31),Se=Pe.clone().lerp(H,hn.clamp(oe/F*1.6,0,1)).multiplyScalar(.85+.3*S(Be*.8,Fe*.8,W+2)).lerp(ae,He);me.push(Se.r,Se.g,Se.b)}for(let Fe=0;Fe<te;Fe++)for(let Be=0;Be<K;Be++){let $=Fe*(K+1)+Be;Ye.push($,$+K+1,$+1,$+1,$+K+1,$+K+2)}let be=[];for(let Fe=0;Fe<Q.length;Fe+=3)be.push(Q[Fe]/(e*5),(Q[Fe+1]*1.1+Q[Fe+2]*.6)/(e*5));let Te=new Dt;Te.setAttribute("position",new ot(Q,3)),Te.setAttribute("uv",new ot(be,2)),Te.setAttribute("color",new ot(me,3)),Te.setIndex(Ye),Te.computeVertexNormals();let De=new xt(Te,new ht({vertexColors:!0,map:I,bumpMap:I,bumpScale:e*1.2,roughness:1,fog:!1}));De.position.set(U*e,-e*.1,N*e),r.add(De)};O(-15,-37,e*13,e*34,3),O(14,-39,e*15,e*38,8),O(0,-46,e*10,e*50,21);{let U=t==="low"?60:150,N=new $n(1,1,7),F=new Xi(N,new ht({color:l?"#a9b4b8":"#2f3f35",roughness:1}),U*3),V=new et,W=new Gt,K=0;for(let te=0;te<U;te++){let Q=a()<.5?-1:1,me=Q*e*(4.5+a()*16),Ye=-e*(3+a()*12),Pe=e*(1.4+a()*1.8);for(let H=0;H<3;H++)V.compose(new P(me,Pe*(.32+H*.24),Ye),W,new P(Pe*(.24-H*.06),Pe*.45,Pe*(.24-H*.06))),F.setMatrixAt(K++,V)}r.add(F)}let z=[];if(s){let U=s.n,N=[];for(let F=0;F<13;F++)N.push(F);N.forEach(F=>{let V=Math.PI+(F+.5)/13*Math.PI,W=(F*3+1)%U,K=s.t.clone();K.repeat.set(1/U,1),K.offset.set(W/U,0),a()<.5&&(K.repeat.x=-1/U,K.offset.x=(W+1)/U),K.needsUpdate=!0;let te=e*(1.02+a()*.16),Q=new xt(new $t(te*s.ar,te),new ht({color:"#a8988a",map:K,alphaTest:.5,roughness:1,side:_t}));Q.position.set(Math.cos(V)*e*(3+a()*.3),te/2-e*.02,Math.sin(V)*e*(2.7+a()*.45)-e*.2),Q.rotation.y=Math.atan2(-Q.position.x*.5,-Q.position.z+e*3)*.6,Q.userData={y:Q.position.y,p:a()*6.28,s:.7+a()*.6},r.add(Q),z.push(Q)})}let G=0;return{g:r,sun:u,rim:p,ground:x,cheer(U){G=Math.max(G,U)},update(U,N){f.material.uniforms.t.value=U,c.forEach((F,V)=>{F.material.uniforms.t.value=U,F.userData.l&&(F.userData.l.intensity=F.userData.i*(.82+.18*Math.sin(U*11+V*4)+.1*Math.sin(U*23+V)))}),G=Math.max(0,G-N*.35),z.forEach(F=>{let V=F.userData;F.position.y=V.y+e*(.012*Math.abs(Math.sin(U*2.2*V.s+V.p))+G*.11*Math.abs(Math.sin(U*7.5*V.s+V.p))),F.rotation.z=Math.sin(U*1.4*V.s+V.p)*.015*(1+G*3)})},dispose(){r.traverse(U=>{U.geometry&&U.geometry.dispose()}),i.remove(r)}}}function Zl(i,{sky:e="#8fa3b8",hor:t="#e8b98a",gnd:n="#2a1d14",sun:s=3}={}){let r=new Ti,a=new mt(10,24,16),o=[],l=a.attributes.position,c=new we(e),h=new we(t),f=new we(n);for(let g=0;g<l.count;g++){let m=l.getY(g)/10,_=m>0?h.clone().lerp(c,Math.pow(m,.5)):h.clone().multiplyScalar(.6).lerp(f,Math.min(1,-m*4));o.push(_.r,_.g,_.b)}a.setAttribute("color",new ot(o,3)),r.add(new xt(a,new Cn({vertexColors:!0,side:Kt})));let u=new xt(new mt(1.6,12,8),new Cn({color:new we("#ffe2b8").multiplyScalar(s*4)}));u.position.set(-5,6,5),r.add(u);let d=new xt(new Bt(.6,6,3),new Cn({color:new we("#9fc0e8").multiplyScalar(s)}));d.position.set(8,2,-3),r.add(d);let p=new vr(i),v=p.fromScene(r,.03).texture;return p.dispose(),v}var _n=null,Is=null,qh=null,Rs=!0;var $l=null,Xh=()=>{if(!_n){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;_n=new i;let e=_n.createDynamicsCompressor();e.threshold.value=-14,Is=_n.createGain(),Is.gain.value=Rs?.8:0,Is.connect(e),e.connect(_n.destination),qh=_n.createBuffer(1,_n.sampleRate*2,_n.sampleRate);let t=qh.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1}return _n.state==="suspended"&&_n.resume().catch(()=>{}),_n},Pd=(i,e,t,n,s)=>{i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(n,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+s)};function xn(i,e,t,n,s,r,a,o){let l=_n.createBufferSource(),c=_n.createBiquadFilter(),h=_n.createGain();l.buffer=qh,l.loop=!0,c.type=e,c.Q.value=s,c.frequency.setValueAtTime(t,i),c.frequency.exponentialRampToValueAtTime(Math.max(30,n),i+r+o),Pd(h,i,r,a,o),l.connect(c),c.connect(h),h.connect(Is),l.start(i,Math.random()),l.stop(i+r+o+.05)}function ss(i,e,t,n,s,r,a){let o=_n.createOscillator(),l=_n.createGain();o.type=e,o.frequency.setValueAtTime(t,i),o.frequency.exponentialRampToValueAtTime(Math.max(20,n),i+s+a),Pd(l,i,s,r,a),o.connect(l),l.connect(Is),o.start(i),o.stop(i+s+a+.05)}var Id={punch(i,e){ss(i,"sine",150,48,.002,.75*e,.13),xn(i,"bandpass",1500,380,.8,.001,.55*e,.07)},heavy(i,e){ss(i,"sine",120,34,.002,1*e,.26),xn(i,"lowpass",1800,160,.7,.001,.8*e,.16),xn(i+.012,"bandpass",2600,900,1.4,.001,.35*e,.06)},blade(i,e){xn(i,"highpass",2600,4200,.7,.002,.35*e,.12),[2140,3270,4710].forEach((t,n)=>ss(i,"triangle",t,t*.985,.002,.09*e/(n+1),.5)),xn(i+.02,"lowpass",1400,200,.8,.001,.7*e,.15)},bone(i){for(let e=0;e<4;e++)xn(i+e*.022,"bandpass",2100-e*260,900,5,.001,.8,.028)},whoosh(i,e){xn(i,"bandpass",420,1500,1.3,.08,.32*e,.13)},fall(i,e){ss(i,"sine",82,30,.003,.9*e,.3),xn(i,"lowpass",700,90,.6,.004,.7*e,.28)},step(i){xn(i,"lowpass",420,110,.8,.003,.22,.07)},splat(i){xn(i,"bandpass",900,260,1.2,.002,.5,.12)},thunder(i){xn(i,"lowpass",3e3,120,.5,.004,1,.4),xn(i+.12,"lowpass",420,46,.6,.05,.95,2.2)},cheer(i,e){xn(i,"bandpass",620,820,.8,.28,.26*e,1.5),xn(i,"bandpass",1250,1e3,1.1,.35,.14*e,1.3);for(let t=0;t<5;t++)ss(i+Math.random()*.3,"sawtooth",150+Math.random()*130,120+Math.random()*90,.18,.018*e,.9)},drum(i,e){ss(i,"sine",96,40,.002,.85*e,.42),xn(i,"lowpass",500,100,.7,.001,.3*e,.09)},horn(i){[98,147,196].forEach((e,t)=>{ss(i,"sawtooth",e*.96,e,.22,.085/(t+1),1.4)})},coin(i){[1320,1980].forEach((e,t)=>ss(i+t*.07,"triangle",e,e,.002,.16,.28))},tap(i){xn(i,"bandpass",1800,900,2,.001,.14,.03)}},Wt={play(i,e=1){if(!(!Rs||!Id[i]))try{let t=Xh();t&&Id[i](t.currentTime+.005,e)}catch{}},unlock(){try{Xh()}catch{}},set(i){Rs=!!i,Is&&(Is.gain.value=Rs?.8:0),Rs||this.stopDrums()},get on(){return Rs},drums(){if(!Rs||$l||!Xh())return;let i=0,e=[1,0,.45,0,.8,.35,.5,0];$l=setInterval(()=>{let t=e[i++%8];t&&document.visibilityState!=="hidden"&&this.play("drum",t*.42)},290)},stopDrums(){clearInterval($l),$l=null}};var it=(i=0,e=0,t=0)=>new P(i,e,t),Ps=i=>i[Math.floor(Math.random()*i.length)],Yt=(i,e)=>i+Math.random()*(e-i),Yh=(i,e,t)=>Math.max(e,Math.min(t,i));Object.assign(Xl,{kneel:{thigh_l:[-8,0,4],thigh_r:[-8,0,-4],calf_l:[98,0,0],calf_r:[98,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[8],spine_02:[8],spine_03:[6],neck_01:[-12],head:[-14]},bow:{thigh_l:[-62,0,6],thigh_r:[-62,0,-6],calf_l:[140,0,0],calf_r:[140,0,0],foot_l:[30,0,0],foot_r:[30,0,0],spine_01:[22],spine_02:[20],spine_03:[16],neck_01:[8],head:[-8]},mount:{pelvis:[14],thigh_l:[-46,0,26],thigh_r:[-46,0,-26],calf_l:[118,0,0],calf_r:[118,0,0],foot_l:[40,0,0],foot_r:[40,0,0],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[8],head:[6]},groin:{pelvis:[18],thigh_l:[-52,0,2],thigh_r:[-44,0,-2],calf_l:[64,0,0],calf_r:[60,0,0],foot_l:[-26],foot_r:[-30],spine_01:[22],spine_02:[20],spine_03:[14],neck_01:[10],head:[-8]},grab:{pelvis:[4,-14],thigh_l:[-34,0,4],calf_l:[34],thigh_r:[22,0,-6],calf_r:[24],foot_r:[-30],spine_01:[6],spine_02:[4],spine_03:[2],neck_01:[2],head:[-4]},butt0:{pelvis:[-6,-8],thigh_l:[-30,0,4],calf_l:[34],thigh_r:[26,0,-6],calf_r:[18],foot_r:[-34],spine_01:[-12],spine_02:[-10],spine_03:[-8],neck_01:[-16],head:[-14]},butt1:{pelvis:[10,0],thigh_l:[-44,0,4],calf_l:[38],thigh_r:[30,0,-6],calf_r:[14],foot_r:[-40],spine_01:[18],spine_02:[14],spine_03:[10],neck_01:[26],head:[14]},ram0:{pelvis:[24,24],thigh_l:[-56,0,4],calf_l:[62],thigh_r:[18,0,-6],calf_r:[44],foot_r:[-44],spine_01:[14],spine_02:[10],spine_03:[6],neck_01:[-14],head:[-16]},ram1:{pelvis:[36,42],thigh_l:[-62,0,4],calf_l:[40],thigh_r:[36,0,-6],calf_r:[16],foot_r:[-50],spine_01:[16],spine_02:[10],spine_03:[6,10],neck_01:[-10,-18],head:[-16,-14]},dive:{pelvis:[62,0],thigh_l:[-52,0,6],calf_l:[60],thigh_r:[14,0,-6],calf_r:[24],foot_r:[-46],spine_01:[8],spine_02:[4],spine_03:[2],neck_01:[-22],head:[-22]},fold:{pelvis:[22],thigh_l:[-40,0,4],calf_l:[48],thigh_r:[8,0,-4],calf_r:[34],foot_r:[-34],spine_01:[24],spine_02:[20],spine_03:[14],neck_01:[8],head:[2]},drag:{pelvis:[16],thigh_l:[-38,0,5],calf_l:[42],thigh_r:[10,0,-5],calf_r:[28],foot_r:[-32],spine_01:[14],spine_02:[12],spine_03:[8],neck_01:[14],head:[6]},reel:{pelvis:[-10,-10],thigh_l:[-26,0,8],calf_l:[22],thigh_r:[26,0,-8],calf_r:[22],foot_r:[-36],spine_01:[-10],spine_02:[-10],spine_03:[-8],neck_01:[-18],head:[-14]}});var en=i=>["upperarm_"+i,"lowerarm_"+i,"hand_"+i],Dd=i=>["thigh_"+i,"calf_"+i,"foot_"+i],Ca=null,Fv=async()=>{if(Ca)return Ca;try{let i=await xi("crowd.webp").p;i.wrapS=ai,Ca={t:i,n:8,ar:.8333}}catch{Ca=null}return Ca},Jl=class{constructor(e,t){this.cv=e,this.o=t,this.q=t.q||"high",this.now=0,this.ts=1,this.slow=0,this.queue=[],this.run=!1,this.dead=!1,this.shake=0,this.zoom=0,this.parts=[],this.focus=it(),this.fx=[]}async init(){let e=this.o;if(await Promise.all([gi(),is()]),this.dead)return;let t=this.r=new yr({canvas:this.cv,antialias:this.q!=="low",powerPreference:"high-performance"});t.shadowMap.enabled=this.q!=="low",t.shadowMap.type=Ii,t.toneMapping=xs,t.toneMappingExposure=1.08;let n=async(h,f,u)=>{let d=await Er(h,{q:this.q,vis:f}),p=new ns(d);return p.scale=Math.max(.2,(h.cm||170)/100),p.h=h,p.side=u,p.yaw=u<0?Math.PI/2:-Math.PI/2,p.slowK=Yh(Math.pow((h.cm||170)/175,-.22),.72,1.3),p.wk=h.weapon&&h.weapon.kind!=="tank"?h.weapon.kind:null,p.int=h.st&&h.st.int||50,p.brk={arm:[0,0],leg:[0,0]},p.dir=-u,d.root.traverse(v=>{v.isMesh&&(v.receiveShadow=!0)}),p},[s,r]=await Promise.all([n(e.me,e.visA,-1),n(e.foe,e.visB,1)]);if(this.dead)return;this.A=s,this.B=r,s.foe=r,r.foe=s;let a=Math.max(s.scale,r.scale),o=Math.min(s.scale,r.scale);this.big=a,this.RR=Math.max(1.6,a)*1.12;let l=this.s=new Ti,c=await Fv();return l.environment=Zl(t,{sky:"#8fa3b8",hor:"#e0b690"}),l.environmentIntensity=.34,this.arena=Rd(l,this.RR,this.q,e.weather||"clear",c),l.add(s.f.root,r.f.root),this.cam=new Zt(30,1,.05*a,this.RR*140),this.camP=it(0,1,5),this.camT=it(0,.8,0),this.gap0=(s.scale+r.scale)*.27+.05*a,this.home=[-this.gap0/2,this.gap0/2],s.home=this.home[0],r.home=this.home[1],[s,r].forEach(h=>{h.look=it(),h.lookW=0,h.x0=h.side*this.RR*2.15,h.base.set(h.x0,0,0),h.vx=0,h.tx=null}),this.makeFx(),this.resize(),this.warm(),this.ok=!0,this}warm(){this.step(0);try{this.r.compile(this.s,this.cam)}catch{}this.render()}resize(){let e=this.cv.clientWidth||360,t=this.cv.clientHeight||420,n=Math.min(this.q==="high"?2:this.q==="mid"?1.5:1,window.devicePixelRatio||1);this.W===e&&this.Hh===t||(this.W=e,this.Hh=t,this.r.setPixelRatio(n),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix())}after(e,t){let n={t:this.now+e,fn:t};return this.queue.push(n),n}tween(e,t,n){this.fx.push({t:0,d:Math.max(.001,e),fn:t,done:n})}start(){this.run=!0;let e=performance.now(),t=n=>{if(!this.run||this.dead)return;if(this.raf=requestAnimationFrame(t),!this.cv.isConnected){this.dispose();return}let s=Math.min(.05,(n-e)/1e3);e=n,this.resize(),this.step(s),this.render()};this.raf=requestAnimationFrame(t)}step(e){if(!this.ok&&e)return;this.slow>0&&(this.slow-=e,this.slow<=0&&(this.ts=1));let t=e*this.ts*(this.rate||1);this.now+=t,this.real=(this.real||0)+e;for(let r=0;r<this.queue.length;r++)if(this.queue[r].t<=this.now){let a=this.queue.splice(r,1)[0];r--,a.fn()}for(let r=0;r<this.fx.length;r++){let a=this.fx[r];a.t+=t;let o=Math.min(1,a.t/a.d);a.fn(o),o>=1&&(this.fx.splice(r,1),r--,a.done&&a.done())}let{A:n,B:s}=this;[n,s].forEach(r=>{var o;let a=r.foe;if(r.tx!=null){let l=r.tx-r.base.x,c=(r.spd||2.4)*r.scale*.6*t;Math.abs(l)<=c?(r.base.x=r.tx,r.tx=null):r.base.x+=Math.sign(l)*c}r.lie||(a.wposH=null),r.look.copy(a.base).setY(a.scale*.85),r.lookT=(o=r.lookT)!=null?o:1,r.lookW+=(r.lookT-r.lookW)*Math.min(1,t*6)}),[n,s].forEach(r=>{r.onStep&&r.onStep(t),r.update(t)}),[n,s].forEach(r=>{r.post&&r.post(t)}),this.arena.update(this.real,e),this.particles(t),this.camera(e)}render(){this.r&&!this.dead&&this.r.render(this.s,this.cam)}camera(e){var f;let{A:t,B:n}=this,s=this.big,r=t.base.x+(t.off,0),a=n.base.x,o,l,c=s*1.12;if(this.mode==="run"){let u=qt(this.now/this.introD),d=it(hn.lerp(-this.RR*3.6,0,u),hn.lerp(this.RR*1.5,s*.72,u),hn.lerp(this.dist(s*1.4,this.RR*4.6)*.92,this.dist(s*1.14,this.gap0+s*.62),u));this.camP.copy(d),this.camT.set(0,hn.lerp(s*.42,s*.53,u),0)}else{let u=C=>C.gone?C.home:C.base.x+(C.lie&&!this.mt?C.side*C.scale*.55:0),d=u(t),p=u(n),v=this.fcx!=null?this.fcx:(d+p)/2,g=Math.max(this.gap0+s*.62,Math.min(this.RR*3.2,Math.abs(p-d)+s*.6)),m=1-.2*this.zoom,_=this.dist(s*1.14,g)*m,x=(this.orbit||0)+Math.sin(this.real*.23)*.1,y=it(v+Math.sin(x)*_,s*(.66+(this.camH||0)),Math.cos(x)*_),E=it(v,s*(((f=this.lowT)!=null?f:.53)-(this.lift||0)*_/s),0),w=1-Math.exp(-e*(this.camK||3.2));this.camP.lerp(y,w),this.camT.lerp(E,w),this.zoom=Math.max(0,this.zoom-e*.9)}this.shake=Math.max(0,this.shake-e*2.6);let h=this.shake*this.shake*s*.05;this.cam.position.set(this.camP.x+Yt(-h,h),this.camP.y+Yt(-h,h),this.camP.z),this.cam.lookAt(this.camT.x+Yt(-h,h)*.5,this.camT.y+Yt(-h,h)*.5,this.camT.z)}dist(e,t){let n=Math.tan(this.cam.fov*Math.PI/360);return Math.max(e/2/n,t/2/(n*this.cam.aspect))*1.06}project(e,t=1.05){let n=e.lie?e.wpos("spine_03").add(it(0,e.scale*.25,0)):it(e.wpos("head").x,Math.max(e.scale*.3,e.wpos("head").y+e.scale*.12),0);return n.project(this.cam),{x:(n.x+1)/2*this.W,y:(1-n.y)/2*this.Hh}}makeFx(){let e=this.q==="low"?160:420,t=new Dt;this.pn=e,this.pp=new Float32Array(e*3).fill(-99),this.pc=new Float32Array(e*4),this.ps=new Float32Array(e),t.setAttribute("position",new wt(this.pp,3)),t.setAttribute("col",new wt(this.pc,4)),t.setAttribute("sz",new wt(this.ps,1));let n=new an({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute vec4 col;attribute float sz;varying vec4 c;uniform float k;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(180.,sz*k/-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,c.a<.5?0.:.55,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);}"});this.pm=n;let s=new $r(t,n);s.frustumCulled=!1,s.renderOrder=6,this.s.add(s),this.pts=s,this.pl=Array.from({length:e},()=>({l:0,v:it()})),this.pi=0,this.decals=[];let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.fillStyle="#fff";for(let o=0;o<26;o++){let l=Yt(0,6.28),c=Math.pow(Math.random(),1.5)*46;a.beginPath(),a.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,Yt(2,18)*(1-c/64),0,7),a.fill()}this.dt=new Ai(r),this.dm=new ht({color:"#3a0503",alphaMap:this.dt,transparent:!0,roughness:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})}emit(e,t){var n,s;for(let r=0;r<t.n;r++){let a=this.pi=(this.pi+1)%this.pn,o=this.pl[a];o.m=o.l=Yt(.6,1.2)*(t.life||.7),o.v.set(Yt(-1,1),Yt(-1,1),Yt(-1,1)).multiplyScalar(t.spread||1).add(t.v||it()).multiplyScalar(this.big*.55),o.g=(n=t.g)!=null?n:9,o.kind=t.kind,o.a=(s=t.a)!=null?s:1,o.grow=t.grow||0,this.pp.set([e.x,e.y,e.z],a*3);let l=t.c,c=Yt(.75,1.2);this.pc.set([l[0]*c,l[1]*c,l[2]*c,o.a],a*4),this.ps[a]=(t.s||.03)*Yt(.5,1.5)*this.big}}blood(e,t,n=16){this.emit(e,{n:n*2,c:[.3,.012,.008],s:.011,v:it(t*1.6,.9,.3),spread:1.1,kind:"b",life:.9}),this.emit(e,{n:Math.ceil(n/3),c:[.3,.02,.01],s:.13,v:it(t*.7,.2,0),spread:.35,a:.3,g:1,life:.3})}dust(e,t=10,n=1){this.emit(it(e,.03*this.big,0),{n:t,c:this.o.weather==="snow"?[.8,.83,.87]:[.42,.34,.25],s:.3*n,v:it(0,.5,0),spread:.9,a:.2,g:-.1,life:1.1,grow:1.2})}decal(e,t,n){if(this.decals.length>26)return;let s=new xt(new $t(1,1),this.dm);return s.rotation.set(-Math.PI/2,0,Yt(0,6.28)),s.position.set(e,.003*this.big+this.decals.length*2e-4,t),s.scale.setScalar(n),s.receiveShadow=!0,this.s.add(s),this.decals.push(s),s}particles(e){this.pm.uniforms.k.value=this.Hh*Math.min(2,window.devicePixelRatio||1)/(2*Math.tan(this.cam.fov*Math.PI/360));for(let n=0;n<this.pn;n++){let s=this.pl[n];if(s.l<=0)continue;s.l-=e,s.v.y-=s.g*e*this.big*.55;let r=n*3;this.pp[r]+=s.v.x*e,this.pp[r+1]+=s.v.y*e,this.pp[r+2]+=s.v.z*e,s.grow&&(this.ps[n]*=1+e*s.grow,s.v.multiplyScalar(1-e*1.5)),s.kind==="b"&&this.pp[r+1]<.004&&(Math.random()<.35&&this.decal(this.pp[r],this.pp[r+2],this.big*Yt(.03,.09)),s.l=0),this.pc[n*4+3]=s.a*Math.min(1,s.l/s.m*2),s.l<=0&&(this.pp[r+1]=-99)}let t=this.pts.geometry.attributes;t.position.needsUpdate=t.col.needsUpdate=t.sz.needsUpdate=!0}stop(e=.07,t=.04){this.ts=t,this.slow=e}guard(e,t=.25){if(!(e.ko||e.beg||e.gone)&&(e.ik.length=0,e.slump=e.tired?.5:0,e.lowSet=null,e.y=0,e.lie=0,e.onStep=e.post=null,e.f.root.rotation.z=0,e.lookT=1,e.play(e.hurt?"hurt":"guard",{fade:t,speed:e.hurt?.8:.6}),e.breath=2.2,e.breathA=e.tired?3:1.2,e.wk&&!e.hurt&&!e.brk.arm[e.f.stump.arm[0]?1:0])){let n=e.f.stump.arm[0]?"l":"r",s={chain:en(n),target:it(),w:0,g:1};e.ik=[s],e.onStep=r=>{let a=e.wpos("spine_03"),o=Math.sin(this.now*2.1)*.008;s.target.set(a.x+e.dir*e.scale*(.15+o),a.y-e.scale*(.055-o),(n==="r"?1:-1)*e.dir*e.scale*.095),s.w=Math.min(.92,s.w+r*4)}}}toHome(e,t=2.6){e.tx=e.home,e.spd=t}intro(e){this.mode="run",this.introD=e;let{A:t,B:n}=this;[t,n].forEach(s=>{let r=s.int<=10;s.play("run",{fade:0,root:0,speed:r?1.25:s.slowK*1.05}),s.t=Math.random(),r&&(s.slump=1.5),s.lookT=.6;let a=s.side*this.gap0*1.05;this.tween(e,o=>{s.base.x=hn.lerp(s.x0,a,o);let l=Math.floor(this.now/.34);s.st0!==l&&(s.st0=l,Wt.play("step"),this.dust(s.base.x,2,.6))})}),this.after(e,()=>{this.mode==="run"&&this.settle()})}settle(){this.mode=null,[this.A,this.B].forEach(e=>{e.name==="run"&&!e.busy&&this.guard(e,.2)})}sp(e,t){let n={head:"head",chest:"spine_03",gut:"spine_01",knee:"calf_l",groin:"pelvis"}[t]||"spine_03",s=e.wpos(n);return t==="head"&&(s.y+=e.scale*.045),t==="chest"&&(s.y+=e.scale*.03),s}strike(e,t,n,s={}){let r=e.foe,a=Ut.clips[t],o=(s.speed||1)*e.slowK,l=s.t0||0,c=(a.c-l)/o,h=s.end||a.e,f=/^hand/.test(h)?en(h.slice(-1)):Dd(h.slice(-1)),u=Oh(e,t),d=r.scale*(n==="head"?.052:.07),p=e.wk&&s.weapon?e.scale*.2:e.scale*.018,v=this.sp(r,n),g=v.x-e.dir*(u.z+d+p);e.busy=!0,e.play(t,{fade:Math.min(.14,c*.5),t:l,speed:o});let m=e.base.x,_=s.miss?g-e.dir*e.scale*.06:g;e.tx=null,this.tween(c,w=>{e.base.x=hn.lerp(m,_,qt(w))});let x={chain:f,target:v.clone(),w:0};s.weapon&&e.wk||e.ik.push(x);let y=.13/o;e.onStep=()=>{let w=e.t-a.c;if(s.miss)x.target.set(v.x+e.dir*e.scale*.1,v.y,0);else{let S=this.sp(r,n);x.target.set(S.x-e.dir*(d+e.scale*.012),S.y,S.z*.6)}let C=Math.abs(v.y-u.y)/e.scale,M=Yh(.35+C*2,.45,1)*(s.miss?.5:1);x.w=w<0?qt(1+w/(y*o*1.4))*M:qt(1-w/.2)*M},this.after(c,()=>{s.onHit&&s.onHit(this.sp(r,n)),s.miss||this.stop(s.crit?.13:.06)});let E=Math.max(.15,(a.dur-a.c)/o-.12);return this.after(c+E,()=>{e.busy=!1,!e.ko&&!e.beg&&!e.gone&&(this.guard(e,.28),this.toHome(e))}),c}react(e,t,n,s,r={}){if(e.ko)return;let a=t==="head"?"head":t==="knee"?"leg":t==="gut"||t==="groin"?"gut":"chest";e.hit(a,n*(a==="head"?1.05:1),Yt(-1,1));let o=e.scale*.1*n*Yh(e.foe.scale/e.scale,.3,2.2);e.busy||n>1.15&&(e.busy=!0,e.ik.length=0,e.onStep=null,e.play(a==="gut"?"fold":"reel",{fade:.1}),this.after(.42,()=>{e.busy=!1,!e.ko&&!e.beg&&this.guard(e,.4)}));let l=e.base.x;e.tx=null,this.tween(.26,c=>{e.base.x=l+s*o*(1-Math.pow(1-c,2))},()=>{!e.ko&&!e.beg&&!e.gone&&!e.lie&&this.toHome(e,1.6)})}gore(e,t,n,s){var o;let r=e.f.u,a=Math.max(0,(o=e.hpf)!=null?o:1);e.wound=Math.min(1,(e.wound||0)+n/Math.max(60,e.h.maxhp||150)*.9+(s?.08:0)),t==="head"&&(r.uBloodF.value=Math.min(.72,r.uBloodF.value+.09+(s?.2:0))),r.uBlood.value=Math.min(.5,e.wound*.6),r.uDirt.value=Math.min(.7,r.uDirt.value+.015),r.uWet.value=Math.min(1,r.uWet.value+.05)}event(e,t){let{A:n,B:s}=this,r=e.by==="A"?n:e.by==="B"?s:null,a=e.target==="A"?n:e.target==="B"?s:null,o=()=>t&&t();if(this.mode==="run"&&e.kind!=="info"&&e.kind!=="weather"&&e.kind!=="charge"&&this.settle(),a&&e.dmg!=null){let c=a===n?this.o.me.maxhp:this.o.foe.maxhp;a.hpf=(a===n?e.hpA:e.hpB)/c}if(r&&a&&r!==a&&(["hit","crit","counter","miss"].includes(e.kind)||e.kind==="kill"&&e.move))return this.attack(e,r,a,o);switch(e.kind){case"info":case"weather":return o(),e.kind==="info"?.75:1.15;case"charge":return this.charge(e,r,a,o);case"gp":return this.pound(e,r,a,o);case"escape":return this.escape(e,r,a,o);case"hair":return this.hair(e,r,a,o);case"tangle":return this.tangle(e,r,a,o);case"sand":case"stone":return this.throwIt(e,r,a,o);case"self":return a.busy=!0,a.ik.length=0,a.onStep=null,a.lookT=0,a.tx=null,a.play("slip",{fade:.12,t:.28,speed:1.15,root:.5,end:1.25}),this.after(.62,()=>{o(),Wt.play("fall",.8),this.shake=.6,this.dust(a.base.x,12),a.f.u.uDirt.value=Math.min(1,a.f.u.uDirt.value+.3),a.lie=1}),this.after(1.25,()=>this.rise(a)),2.5;case"stun":return o(),e.groin?this.groin(a,1.3):(a.play("hurt",{fade:.25}),a.hit("head",.5,Yt(-1,1)),a.slump=.8,this.after(1,()=>this.guard(a,.3))),1.25;case"tired":return o(),a.tired=1,a.play("hurt",{fade:.3}),a.breath=9,a.breathA=5,this.after(1.25,()=>{a.tired=0,this.guard(a,.35)}),1.45;case"blind":return o(),this.eyes(a,1.1),1.25;case"env":return o(),a.hit("gut",.35),e.word==="덜덜"&&(a.tremble=1),this.after(.8,()=>a.tremble=0),e.word==="뚝"&&this.blood(a.wpos("spine_03"),a.side,6),.85;case"bolt":return o(),Wt.play("thunder"),this.flash=1,a.tremble=3,a.busy=!0,a.play("reel",{fade:.06}),this.shake=1,this.emit(a.wpos("head"),{n:40,c:[1.6,1.7,2.2],s:.035,spread:2.4,life:.4}),a.f.u.uDirt.value=1,this.after(1.1,()=>{a.tremble=0,a.busy=!1,this.guard(a,.4)}),1.7;case"guts":return o(),a.play("hurt",{fade:.15}),a.hit("gut",1.1),this.zoom=1,this.after(.85,()=>{a.hit("chest",-.6),this.guard(a,.3)}),1.5;case"peace":return o(),[n,s].forEach(c=>{c.gone=!1,c.ik.length=0,c.busy=!0,c.play("idle",{fade:.5})}),e.broken?this.after(.8,()=>[n,s].forEach(c=>{c.yaw=c.side<0?-Math.PI/2:Math.PI/2,c.lookT=0,c.play("limp",{fade:.4,root:0}),c.tx=c.side*this.RR*2,c.spd=.8})):this.after(.6,()=>[n,s].forEach(c=>{c.ik.push({chain:en("r"),target:it(),w:0});let h=c.ik[0];c.onStep=()=>{let f=c.foe.wpos("upperarm_l");h.target.copy(f),h.w=Math.min(.9,h.w+.03)},c.tx=c.side*(n.scale+s.scale)*.13,c.spd=1})),2.6;case"flee":return this.flee(r,o);case"kill":{if(this.mt){let c=a;return o(),c.ko=1,c.ik.length=0,c.tremble=0,c.play("fallback",{fade:.3,t:1.9}),this.after(.5,()=>this.dismount(!0)),this.pool(c),this.arena.cheer(1.2),1.8}return!r&&/벼락/.test(e.text||"")&&(this.flash=1,this.emit(a.wpos("head"),{n:50,c:[1.6,1.7,2.2],s:.035,spread:2.6,life:.4})),o(),this.die(a,a.side,.6),2.2}default:return o(),1}}attack(e,t,n,s){let r=e.kind==="kill",a=e.kind==="crit",o=e.kind==="miss",l=e.kind==="counter",c=e.weapon&&t.wk,h=c?"w":e.move||"punch",f=e.part||"",u={head:"head",kick:"chest",slam:"chest",bite:"chest",w:"chest",punch:Math.random()<.72?"head":"gut"}[h]||"chest";/턱|코|얼굴|이마/.test(f)?u="head":/명치/.test(f)?u="gut":/무릎|다리/.test(f)?u="knee":/낭심/.test(f)?u="groin":/팔|갈비/.test(f)&&(u="chest"),h==="w"&&Math.random()<.5&&(u="head"),n.scale<t.scale*.55&&(u==="gut"||u==="chest")&&(u="head"),n.scale>t.scale*1.9&&u==="head"&&(u="gut"),n.scale>t.scale*2.6&&(u="knee");let d=(a||r?1.45:.85)*(h==="slam"||h==="w"?1.2:1),p=a||r,v=E=>{if(s(),o){Wt.play("whoosh",.8);return}if(Wt.play(h==="w"?t.wk==="club"||t.wk==="maul"?"heavy":"blade":p||h==="slam"||h==="head"?"heavy":"punch",p?1:.75),(e.brk||/뼈|무릎/.test(f))&&Wt.play("bone"),p&&Wt.play("splat"),this.blood(E,t.dir,(p?26:9)*(h==="w"?1.5:1)),this.gore(n,u,e.dmg||10,a),this.shake=Math.max(this.shake,p?1:.45),p&&(this.zoom=1),e.brk&&this.breakLimb(n,e.brk),r){this.beggar(e)?this.beg(n):(this.stop(.5,.22),this.die(n,t.dir,d));return}if(e.groin){this.react(n,"gut",1,t.dir),this.after(.18,()=>this.groin(n,1.9));return}this.react(n,u,d,t.dir),this.arena.cheer(p?1:.25)};if(o&&this.after(.12,()=>this.dodge(n)),h==="head")return this.butt(t,n,v,o,p);if(h==="slam")return this.ram(t,n,v,o,p);if(h==="bite")return this.bite(t,n,v,o);let g,m={miss:o,crit:p,onHit:v,weapon:!!c},_=t.f.stump.arm,x=t.f.stump.leg;if(h==="w")g=Ps(["chop","slash","slash2"]),m.end="hand_"+(_[0]?"l":"r"),m.speed=1.1,m.t0=g==="chop"?0:g==="slash"?.12:.05;else if(h==="kick")g=x[1]?"kickr":x[0]?"kickl":Ps(["kickl","kickr"]),m.t0=.12,m.speed=1.12;else if(g=Ps(l?["cross2","hookl"]:p?["hook","cross","cross2"]:["jab","jab","cross","cross2","hookl","combo"]),_[0]&&/cross|hook$|combo/.test(g)&&(g="jab"),_[1]&&/jab|hookl/.test(g)&&(g="cross2"),g==="hook"&&(m.t0=.22),g==="combo"&&!o){let E=Ut.clips.combo;this.after(E.c2/t.slowK,()=>{if(!t.busy||n.ko||n.beg)return;let w=this.sp(n,"head");this.blood(w,t.dir,6),n.hit("head",.7,Yt(-1,1)),this.shake=.4,this.stop(.05)})}return this.strike(t,g,u,m)+(p?1.15:l?.75:.62)+(r?1.2:0)+(e.groin?1.2:0)}dodge(e){if(e.busy||e.ko||e.beg)return;e.busy=!0;let t=e.base.x;Math.random()<.45&&!e.f.stump.leg.some(n=>n)?e.play("duck",{fade:.12,t:.12,speed:1.7,end:1.1}):e.play("reel",{fade:.12}),this.tween(.3,n=>{e.base.x=t+e.side*e.scale*.13*qt(n)}),this.after(.6,()=>{e.busy=!1,e.ko||(this.guard(e,.3),this.toHome(e))})}hold(e,t,n,s){e.ik=[{chain:en("l"),target:it(),w:0,b:n},{chain:en("r"),target:it(),w:0,b:s}],e.wk&&e.ik.splice(e.f.stump.arm[0]?0:1,1),e.onStep=r=>{e.ik.forEach(a=>{let o=t.wpos(a.b[0]);a.target.set(o.x-e.dir*t.scale*(a.b[2]||0),o.y+t.scale*(a.b[1]||0),o.z),a.w=Math.min(a.mx||1,a.w+r*7)})}}near(e,t,n,s){let r=e.base.x,a=t.base.x-e.dir*n;e.tx=null,this.tween(s,o=>e.base.x=hn.lerp(r,a,qt(o)))}butt(e,t,n,s,r){e.busy=!0;let a=(e.scale+t.scale)/2;return this.near(e,t,a*.29,.34),e.play("butt0",{fade:.3}),s||this.hold(e,t,["upperarm_r",.02],["upperarm_l",.02]),this.after(.42,()=>{e.play("butt1",{fade:.13}),this.near(e,t,a*(s?.26:.2),.12),this.after(.1,()=>{let o=this.sp(t,"head");n(o),s||this.stop(r?.13:.07),e.hit("head",.35)}),this.after(.42,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})}),r?1.75:1.35}ram(e,t,n,s,r){e.busy=!0;let a=(e.scale+t.scale)/2;e.play("ram0",{fade:.2}),e.ik=[{chain:en("l"),target:it(),w:.8},{chain:en("r"),target:it(),w:.8}],e.onStep=()=>{let l=e.wpos("spine_03");e.ik[0].target.set(l.x+e.dir*e.scale*.13,l.y-e.scale*.05,-e.side*e.scale*-.03),e.ik[1].target.set(l.x+e.dir*e.scale*.12,l.y-e.scale*.09,e.side*e.scale*-.03)};let o=e.base.x;return this.tween(.22,l=>e.base.x=o+e.side*e.scale*.12*qt(l),()=>{e.play("ram1",{fade:.13}),this.near(e,t,a*(s?.02:.2),.17),this.dust(e.base.x,5),this.after(.15,()=>{let l=this.sp(t,"chest");n(l),s||(this.stop(r?.13:.08),this.dust(t.base.x,6))}),this.after(.5,()=>{e.busy=!1,this.guard(e,.35),this.toHome(e)})}),r?1.8:1.4}bite(e,t,n,s){e.busy=!0;let r=(e.scale+t.scale)/2;return this.near(e,t,r*.24,.32),e.play("grab",{fade:.25}),s||this.hold(e,t,["upperarm_r",0],["upperarm_l",0]),this.after(.42,()=>{e.play("butt1",{fade:.2}),this.after(.14,()=>{if(n(this.sp(t,"chest").setY(this.sp(t,"head").y-t.scale*.09)),!s)for(let a=1;a<4;a++)this.after(a*.13,()=>{e.hit("head",.5,a%2?1:-1),t.hit("chest",.35,a%2?1:-1)})}),this.after(.75,()=>{e.busy=!1,this.guard(e,.3),this.toHome(e)})}),1.6}groin(e,t){e.busy=!0,e.tx=null,e.play("groin",{fade:.16}),e.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],e.wk&&e.ik.splice(e.f.stump.arm[0]?0:1,1),e.lookT=0,e.tremble=.3,e.onStep=n=>e.ik.forEach((s,r)=>{let a=e.wpos("pelvis");s.target.set(a.x+e.dir*e.scale*.1,a.y-e.scale*.02,(r?-1:1)*e.scale*.02*-e.side),s.w=Math.min(1,s.w+n*6)}),this.after(t,()=>{e.busy=!1,e.tremble=0,!e.ko&&!e.beg&&this.guard(e,.4)})}eyes(e,t){e.busy=!0,e.play("hurt",{fade:.15}),e.lookT=0,e.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],e.wk&&e.ik.splice(e.f.stump.arm[0]?0:1,1),e.onStep=n=>e.ik.forEach((s,r)=>{let a=e.wpos("head");s.target.set(a.x+e.dir*e.scale*(.085+.008*Math.sin(this.now*22+r)),a.y+e.scale*(.03+.008*Math.sin(this.now*19)),(r?-1:1)*-e.side*e.scale*.03),s.w=Math.min(1,s.w+n*6)}),this.after(t,()=>{e.busy=!1,!e.ko&&!e.beg&&this.guard(e,.3)})}rise(e){e.ko||(e.lie=1,e.play("getup",{fade:.35,t:.55,speed:2.6,root:.3,end:3.45}),this.after(1.05,()=>{e.busy=!1,e.lie=0,this.guard(e,.3),this.toHome(e)}))}charge(e,t,n,s){let r=Math.max(.05,(this.introD||0)-this.now);t.busy=!0;let a=()=>{this.mode==="run"&&(this.mode=null),n.name==="run"&&this.guard(n,.18);let c=(t.scale+n.scale)/2;if(e.move==="fly"&&!t.f.stump.leg.some(h=>h)){let h=Ut.clips.fly,f=1*t.slowK,u=0,d=(h.c-u)/f,p=Oh(t,"fly");p.z-=Ut.clips.fly.r[Math.round(h.c*30)*4+2]/4e3*t.f.leg*t.scale/t.f.H;let v=this.sp(n,n.scale>t.scale*1.5?"gut":"chest");t.play("fly",{fade:.12,t:u,speed:f,root:0}),t.lookT=.3;let g=t.base.x,m=v.x-t.dir*(p.z+n.scale*.06)+(e.hit?0:t.dir*t.scale*.25),_={chain:Dd("r"),target:v.clone(),w:0};return e.hit&&(t.ik=[_]),t.onStep=()=>{let x=t.t-h.c;_.target.copy(this.sp(n,"chest")),_.w=x<0?qt(1+x/.2)*.85:qt(1-x/.15)*.85},this.tween(d,x=>t.base.x=hn.lerp(g,m,x)),e.hit||this.after(d-.2,()=>this.dodge(n)),this.after(d,()=>{s(),Wt.play(e.hit?"heavy":"whoosh"),e.hit?(this.blood(v,t.dir,14),this.gore(n,"chest",e.dmg||12,1),this.shake=1,this.zoom=.8,this.stop(.16),this.arena.cheer(1),this.down(n,t.dir,!this.lethalNext)):this.crash(t,e)}),this.after(d+(h.dur-h.c)/f-.1,()=>{e.hit&&(t.busy=!1,this.guard(t,.3),this.toHome(t))}),d+(e.hit?1.95:2.4)}return e.move==="takedown"?(t.play("dive",{fade:.2}),this.near(t,n,c*.22,.28),t.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],t.onStep=h=>t.ik.forEach((f,u)=>{let d=n.wpos("pelvis");f.target.set(d.x-t.dir*n.scale*.02,d.y+n.scale*.02,(u?1:-1)*t.dir*n.scale*.09),f.w=Math.min(1,f.w+h*6)}),this.after(.3,()=>{if(e.hit)this.shake=.9,Wt.play("heavy",.8),this.mount(t,n),this.after(.42,s);else{s(),n.hit("gut",.6),t.hit("chest",.8);let h=t.base.x;this.tween(.35,f=>t.base.x=h+t.side*t.scale*.3*qt(f)),this.after(.4,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})}}),e.hit?1.35:1.4):(t.play("ram1",{fade:.18}),this.near(t,n,c*(e.hit?.2:-.35),.26),e.hit||this.after(.05,()=>this.dodge(n)),this.after(.24,()=>{s(),Wt.play(e.hit?"heavy":"whoosh"),e.hit?(this.shake=1,this.zoom=.8,this.stop(.16),this.dust(n.base.x,14),this.gore(n,"chest",e.dmg||12,1),this.blood(this.sp(n,"head"),t.dir,8),this.arena.cheer(1),this.down(n,t.dir,!this.lethalNext),this.after(.45,()=>{t.busy=!1,this.guard(t,.3),this.toHome(t)})):this.crash(t,e)}),e.hit?2.2:2.6)},o=0,l=Math.max(0,r-.32);return this.after(l,()=>{o=a()}),l+(e.move==="takedown"?1.4:e.hit?2.35:2.75)}crash(e,t){e.ik.length=0,e.onStep=null,e.lookT=0,e.play("slip",{fade:.12,t:.62,speed:1.1,root:.25,end:1.3}),e.lie=1,this.shake=.7,this.dust(e.base.x,14),e.f.u.uDirt.value=Math.min(1,e.f.u.uDirt.value+.4);let n=e.base.x;this.after(.95,()=>{this.rise(e)})}down(e,t,n=!0){e.busy=!0,e.ik.length=0,e.onStep=null,e.lookT=0,e.tx=null;let s=e.base.x;e.play("fallback",{fade:.1,t:.12,speed:1.5,root:0,end:1.2}),this.tween(.55,r=>{e.base.x=s+t*e.scale*.42*(1-Math.pow(1-r,2)),e.y=Math.sin(r*Math.PI)*e.f.leg*.22},()=>{Wt.play("fall",.8),this.dust(e.base.x+t*e.scale*.3,14),this.shake=Math.max(this.shake,.6),e.lie=1,e.f.u.uDirt.value=Math.min(1,e.f.u.uDirt.value+.3)}),this.after(.85,()=>{!e.ko&&n&&this.rise(e)})}die(e,t,n=1){if(!e.ko){if(e.ko=1,e.busy=!0,e.ik.length=0,e.onStep=null,e.tremble=0,e.lookT=0,e.lookW*=.3,e.tx=null,e.slump=0,e.lie)e.play("fallback",{fade:.4,t:1.95});else if(e.kn){e.play("fallback",{fade:.28,t:.52,speed:.9,root:0});let s=e.base.x;this.tween(.5,r=>{e.base.x=s+t*e.scale*.16*r},()=>{e.lie=1,this.shake=.6,this.dust(e.base.x+t*e.scale*.25,10)})}else{let s=e.base.x,r=Math.random()<.3;e.play(r?"slip":"fallback",{fade:.12,t:r?.42:.1,speed:r?1:1.2,root:0}),this.tween(.62,a=>{e.base.x=s+t*e.scale*(.2+.22*n)*(1-Math.pow(1-a,2)),e.y=Math.sin(a*Math.PI)*e.f.leg*.13*n},()=>{e.lie=1,Wt.play("fall"),this.shake=.8,this.dust(e.base.x+t*e.scale*.25,18)}),e.f.wpn&&this.dropWeapon(e,t),r&&this.after(1.25,()=>e.play("fallback",{fade:.8,t:1.95,root:0}))}this.after(.95,()=>this.pool(e)),this.arena.cheer(1.6),Wt.play("cheer",1.1),this.tween(1.6,s=>{this.orbit=e.side*.34*qt(s),this.lowT=.53-.14*qt(s)})}}pool(e){let t=e.wpos("spine_03"),n=e.wpos("head"),s=this.decal(hn.lerp(t.x,n.x,.6),t.z+e.scale*.03,.01);s&&this.tween(4,r=>s.scale.setScalar(e.scale*.62*Math.sqrt(r)+.01)),e.f.u.uPale.value=.35}dropWeapon(e,t){let n=e.f.wpn;n.updateWorldMatrix(!0,!1),Wt.play("blade",.25);let s=it(),r=new Gt,a=it();n.matrixWorld.decompose(s,r,a),this.s.add(n),n.position.copy(s),n.quaternion.copy(r),n.scale.copy(a),e.f.wpn=null;let o=it(t*Yt(.4,1),2.1,Yt(.2,.8)).multiplyScalar(e.scale*.7),l=it(0,0,-t).normalize(),c=9.8*e.scale*.5,h=Yt(6,10),f=!1,u=this.now;this.tween(2,()=>{let d=Math.min(.05,this.now-u);if(u=this.now,!f&&(o.y-=c*d,n.position.addScaledVector(o,d),n.quaternion.premultiply(new Gt().setFromAxisAngle(l,h*d)),n.position.y<e.scale*.02))if(n.position.y=e.scale*.02,o.y<-1*e.scale*.4)o.y*=-.28,o.x*=.5,o.z*=.5,h*=.4;else{f=!0;let p=it(0,1,0).applyQuaternion(n.quaternion);p.y=0,p.normalize(),n.quaternion.setFromRotationMatrix(new et().makeBasis(it().crossVectors(p,it(0,1,0)).normalize(),p,it(0,-1,0).multiplyScalar(-1)))}})}breakLimb(e,t){let n=t.i?"l":"r";e.brk[t.t][t.i]=1;let s=(t.t==="arm"?"lowerarm_":"calf_")+n,r=e.f.bone(s),a=e.post;e.limp=(e.limp||[]).concat([[t.t,n]]),e._lu||(e._lu=e.update,e.update=o=>{if(e._lu.call(e,o),!e.ko){for(let[l,c]of e.limp)if(l==="arm"){let h=e.f.bone("upperarm_"+c),f=e.f.bone("lowerarm_"+c),u=Math.sin(this.now*3)*.08;h.quaternion.slerp(new Gt().setFromEuler(new Nt(u,0,(c==="l"?-1:1)*.62)),.85),f.quaternion.slerp(new Gt().setFromEuler(new Nt(.5,0,(c==="l"?1:-1)*.5)),.85),h.updateMatrixWorld(!0)}}}),t.t==="leg"&&(e.hurt=1)}mount(e,t){this.mt={a:e,t};let n=t.scale;t.busy=e.busy=!0,t.ik.length=0,t.onStep=null,t.lookT=0,t.lie=1;let s=t.base.x;t.play("fallback",{fade:.12,t:.2,speed:1.9,root:0,end:1.25}),this.tween(.4,r=>t.base.x=s+e.dir*n*.2*qt(r),()=>{this.dust(t.base.x+e.dir*n*.3,14),this.shake=.8}),this.after(.25,()=>{e.ik.length=0,e.onStep=null,e.play("mount",{fade:.25}),e.lowSet=["foot_l","foot_r","calf_l","calf_r","ball_l","ball_r"];let r=e.base.x;this.tween(.28,a=>{let o=t.wpos("pelvis").x;e.base.x=hn.lerp(r,o+e.dir*e.scale*.02,qt(a))}),e.lookT=0}),this.after(.55,()=>{this.mt&&(t.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],t.onStep=r=>t.ik.forEach((a,o)=>{let l=t.wpos("head");a.target.set(l.x-e.dir*n*-.02,l.y+n*(.1+.012*Math.sin(this.now*13+o*2)),(o?-1:1)*n*.05),a.w=Math.min(.95,a.w+r*5)}),e.ik=[{chain:en("l"),target:it(),w:.8},{chain:en("r"),target:it(),w:.8}],e.gs=0,e.onStep=()=>{let r=e.wpos("spine_03"),a=t.wpos("head");e.ik.forEach((o,l)=>{var d,p;let c=this.now-((p=(d=e.gt)==null?void 0:d[l])!=null?p:-9),h=it(r.x+e.dir*e.scale*.1,r.y+e.scale*.13,(l?1:-1)*e.scale*.1*e.dir),f=it(a.x-e.dir*0,a.y+n*.06,a.z),u=c<0?0:c<.16?qt(c/.16):c<.42?1-qt((c-.16)/.26):0;o.target.lerpVectors(h,f,u)})})}),this.fcx=t.base.x,this.lowT=.36}pound(e,t,n,s){if(!this.mt)return s(),.6;let r=2;t.gt=t.gt||[];for(let a=0;a<r;a++)this.after(a*.3,()=>{t.gs^=1,t.gt[t.gs]=this.now,t.hit("gut",.35,t.gs?1:-1),this.after(.15,()=>{a===0&&s(),Wt.play("punch",.85);let o=n.wpos("head").add(it(0,n.scale*.05,0));this.blood(o,t.dir,9),n.hit("head",.7,t.gs?1:-1),this.gore(n,"head",(e.dmg||10)/r,0),this.shake=.55,this.stop(.045),this.arena.cheer(.5)})});return .78}dismount(){let e=this.mt;if(!e)return;this.mt=null,this.fcx=null,this.lowT=void 0;let{a:t,t:n}=e;t.ik.length=0,t.onStep=null,t.lowSet=null,t.busy=!1,this.guard(t,.45);let s=n.wpos("pelvis").x;t.tx=s+t.side*(t.scale+n.scale)*.3,t.spd=2.5,t.home=t.tx}escape(e,t,n,s){if(s(),!this.mt)return 1;let r=t,a=n;return r.ik.length=0,r.onStep=null,this.shake=.5,a.home=a===this.A?this.home[0]:this.home[1],r.home=r===this.A?this.home[0]:this.home[1],this.dismount(),a.home=a===this.A?this.home[0]:this.home[1],this.toHome(a,3),this.rise(r),1.35}hair(e,t,n,s){s(),this.tg={a:t,t:n},t.busy=n.busy=!0;let r=(t.scale+n.scale)/2;this.near(t,n,r*.43,.3),t.play("grab",{fade:.25}),this.hold(t,n,["head",.05,.02],["head",.07,-.01]),n.play("drag",{fade:.3}),n.lookT=0,this.after(.35,()=>{this.hold(n,t,["lowerarm_r",0],["lowerarm_l",0]),n.ik.forEach(o=>o.mx=.75),this.shake=.5});let a=t.base.x;return 1.35}tangle(e,t,n,s){this.tg||this.hair(e,t,n,()=>{});let r=Ps([-1,1]),{A:a,B:o}=this,l=a.base.x,c=o.base.x;this.tween(.4,f=>{let u=Math.sin(f*Math.PI)*r*.07*this.big;a.base.x=l+u,o.base.x=c+u}),this.after(.16,()=>{s(),Wt.play("punch",.6),t.hit("gut",.5,r),n.hit("head",1,r),this.blood(this.sp(n,"head"),t.dir,5),this.gore(n,"head",e.dmg||5,0),this.shake=.4}),clearTimeout(0);let h=this.tgId=(this.tgId||0)+1;return this.after(1.05,()=>{this.tgId===h&&this.untangle()}),.95}untangle(){this.tg&&(this.tg=null,[this.A,this.B].forEach(e=>{e.busy=!1,!e.ko&&!e.beg&&(this.guard(e,.3),this.toHome(e))}))}throwIt(e,t,n,s){t.busy=!0;let r=e.kind==="sand",a=Ut.clips.throwr;return t.ik.length=0,t.play("duck",{fade:.2,t:.25,speed:1.6,end:.75}),this.after(.42,()=>{r&&this.dust(t.base.x+t.dir*t.scale*.12,5,.7),t.play("throwr",{fade:.16,t:.1,speed:1.25})}),this.after(.42+(a.c-.1)/1.25,()=>{let o=t.wpos("hand_r"),l=this.sp(n,"head");if(e.hit||(l.x+=t.dir*n.scale*.3,l.y+=n.scale*.12,this.dodge(n)),r)this.emit(o,{n:60,c:[.55,.43,.28],s:.02,v:l.clone().sub(o).multiplyScalar(2.6/(this.big*.55)).add(it(0,.6,0)),spread:.38,g:4,life:.5}),this.emit(o,{n:10,c:[.5,.4,.28],s:.16,v:l.clone().sub(o).multiplyScalar(2/(this.big*.55)),spread:.25,g:1,life:.6,a:.3}),this.after(.32,()=>{s(),e.hit&&(n.hit("head",.8),this.eyes(n,1))});else{let c=new xt(new Qr(t.scale*.028),new ht({color:"#77736b",roughness:1}));c.castShadow=!0,this.s.add(c),this.tween(.26,h=>{c.position.lerpVectors(o,l,h),c.position.y+=Math.sin(h*Math.PI)*t.scale*.07,c.rotation.x+=.4},()=>{if(s(),e.hit){this.blood(l,t.dir,14),this.gore(n,"head",e.dmg||8,1),this.react(n,"head",e.stun?1.4:.9,t.dir),this.shake=.5,this.stop(.06);let h=it(-t.dir*.6*t.scale,.5*t.scale,.3*t.scale),u=this.now;this.tween(1.2,()=>{let d=this.now-u;u=this.now,h.y-=6*t.scale*d,c.position.addScaledVector(h,d),c.position.y<t.scale*.02&&(c.position.y=t.scale*.02,h.set(0,0,0))})}})}}),this.after(1.35,()=>{t.busy=!1,this.guard(t,.3)}),1.95}flee(e,t){this.mt&&this.dismount(),t(),e.gone=!0,e.ik.length=0,e.onStep=null,e.lookT=0,e.busy=!0;let n=e.yaw,s=n+Math.PI;this.tween(.3,a=>e.yaw=hn.lerp(n,s,qt(a))),e.play("run",{fade:.2,root:0,speed:1.2*e.slowK}),e.tx=e.side*this.RR*6,e.spd=6.4,this.fcx=0;let r=e.foe;return this.after(.5,()=>{r.play("cheer",{fade:.3,t:.1}),r.lookT=1,this.arena.cheer(1.2)}),2.4}beggar(e){let t=this.o.mercy;return t&&e.target===(t===!0?"B":t)}beg(e){if(e.ko)return;e.beg=1,e.busy=!0,e.tx=null,e.ik.length=0,e.onStep=null,this.mt&&this.dismount(),e.play("reel",{fade:.1}),this.after(.35,()=>{e.play("kneel",{fade:.45}),e.kn=1,this.after(.4,()=>this.dust(e.base.x,6)),e.tremble=0,e.lookT=1,e.ik=[{chain:en("l"),target:it(),w:0},{chain:en("r"),target:it(),w:0}],e.wk&&e.f.wpn&&this.dropWeapon(e,e.side),e.onStep=n=>e.ik.forEach((s,r)=>{let a=e.wpos("spine_03"),o=Math.sin(this.now*2.6)*.02;s.target.set(a.x+e.dir*e.scale*(.2+o),a.y+e.scale*(.07+o),(r?-1:1)*-e.side*e.scale*.016),s.w=Math.min(1,s.w+n*3)})});let t=e.foe;this.after(1,()=>{t.busy||(t.tx=e.base.x-t.dir*(t.scale+e.scale)*.27,t.spd=1.1),this.camH=.05,this.zoom=0})}mercy(e,t){let n=this.A.beg?this.A:this.B,s=n.foe;if(!n.beg){t&&t();return}if(n.tremble=0,e){n.beg=0,n.ik.length=0,n.onStep=null,s.play("idle",{fade:.4}),n.play("bow",{fade:.4}),this.after(1.1,()=>{this.flee(n,()=>{}),t&&t()});return}s.ik.length=0;let r=s.wk?"chop":"hook";this.strike(s,r,"head",{weapon:!!s.wk,crit:!0,onHit:a=>{n.beg=0,this.blood(a,s.dir,50),this.gore(n,"head",80,1),this.shake=1.2,this.stop(.6,.2),this.die(n,s.dir,.5),t&&t()}})}cut(e=[]){this.queue.length=0,this.fx.length=0,this.mode=null,this.mt=this.tg=null,this.fcx=null,this.lowT=void 0,this.ts=1,this.slow=0,[this.A,this.B].forEach(t=>{t.ko=t.beg=0,t.busy=!1,t.gone=!1,t.ik.length=0,t.onStep=t.post=null,t.tx=null,t.lowSet=null,t.tremble=0,t.tired=0,t.slump=0,t.lie=0,t.kn=0,t.y=0,t.yaw=t.side<0?Math.PI/2:-Math.PI/2,t.home=t===this.A?this.home[0]:this.home[1],t.base.set(t.home,0,0)}),e.forEach(t=>{let n=t.target==="A"?this.A:t.target==="B"?this.B:null;n&&(t.brk&&this.breakLimb(n,t.brk),t.dmg&&t.hpA!=null&&(n.hpf=n===this.A?t.hpA/this.o.me.maxhp:t.hpB/this.o.foe.maxhp,this.gore(n,t.part==="턱"||/얼굴|코|이마/.test(t.part||"")?"head":"chest",t.dmg,t.kind==="crit")))}),[this.A,this.B].forEach(t=>this.guard(t,0)),this.camP.set(0,this.big*.66,this.dist(this.big*1.14,this.gap0+this.big*.75))}win(e){let t=e==="A"?this.A:this.B;if(t.ko||t.gone)return;t.busy=!0,t.ik.length=0,t.onStep=null,t.slump=0,t.lookT=0,this.arena.cheer(2),Wt.play("cheer",1.3),Wt.play("horn");let n=t.yaw,s=t.side<0?.5:-.5;this.after(.35,()=>{this.tween(.7,r=>t.yaw=hn.lerp(n,s,qt(r))),t.play(Ps(["flex","cheer"]),{fade:.4,t:.2,onEnd:()=>t.play("idle",{fade:.6})}),this.camK=1.6,this.fcx=t.base.x*.55+(t.foe.lie?t.foe.base.x*.45:0)})}dispose(){if(!this.dead){this.dead=!0,this.run=!1,cancelAnimationFrame(this.raf);try{[this.A,this.B].forEach(e=>e&&e.f.dispose()),this.arena&&this.arena.dispose(),this.s&&this.s.environment&&this.s.environment.dispose(),this.r&&(this.r.dispose(),this.r.forceContextLoss())}catch{}}}};var Ld=(i,e)=>JSON.stringify([i.g,i.outfit||{},i.weapon&&i.weapon.kind,!!e]),Kl=class{constructor(){this.views=new Set,this.cache=new Map,this.busy=!1,this.last=0}init(){if(this.r)return;let e=this.r=new yr({alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0});e.outputColorSpace=Vt,e.toneMapping=xs,e.toneMappingExposure=1.16,e.shadowMap.enabled=!0,e.shadowMap.type=Ii;let t=this.s=new Ti;t.environment=Zl(e,{sky:"#7f93ab",hor:"#e2b48a"}),t.environmentIntensity=.42;let n=this.k=new hi("#ffe9d0",2.7);n.position.set(-1.7,2.5,1.9),n.castShadow=!0,n.shadow.mapSize.setScalar(1024),Object.assign(n.shadow.camera,{left:-.8,right:.8,top:1.35,bottom:-.2,near:.1,far:7}),n.shadow.bias=-8e-4,n.shadow.normalBias=.006,n.shadow.radius=3;let s=new hi("#ff8f4a",1.9);s.position.set(1.8,1.3,-1.7);let r=new hi("#8fb4e8",1.1);r.position.set(-2,1,-2),t.add(n,s,r,new gs("#c6d0de","#5a4230",1.05));let a=new xt(new $t(4,4),new ca({opacity:.5}));a.rotation.x=-Math.PI/2,a.receiveShadow=!0,t.add(a),this.floor=a,this.c=new Zt(22,1,.05,30)}async fighter(e,t,n,s){let r=Ld(e,t);if(this.cache.has(r)){let o=this.cache.get(r);return this.cache.delete(r),this.cache.set(r,o),o}let a=(async()=>{await Promise.all([gi(),is()]);let o=await Er(e,{q:s||"high",vis:n}),l=new ns(o);return l.scale=1,l.play("idle",{fade:0}),l.lookW=0,t&&(o.u.uPale.value=.8,o.u.uDirt.value=.5),l})();for(this.cache.set(r,a),a.catch(()=>this.cache.delete(r));this.cache.size>4;){let o=this.cache.keys().next().value,l=this.cache.get(o);this.cache.delete(o),Promise.resolve(l).then(c=>{[...this.views].some(h=>h.a===c)||c.f.dispose()}).catch(()=>{})}return a}mount(e,t){let n=Object.assign({cv:e,yaw:t.mode==="bust"||t.mode==="thumb"?.28:.35,t:0},t);if(e._s=n,this.views.add(n),t.mode==="idle"||t.mode==="birth"){let s=null,r=0,a=0;e.style.touchAction="pan-y",e.addEventListener("pointerdown",l=>{s=l.clientX,r=n.yaw,a=0}),e.addEventListener("pointermove",l=>{if(s==null)return;let c=l.clientX-s;a=Math.max(a,Math.abs(c)),n.yaw=r+c*.012});let o=()=>{s!=null&&a<6&&n.a&&t.mode==="idle"&&(n.a.play("flex",{fade:.25,t:.15,speed:1.1,onEnd:()=>n.a&&n.a.play("idle",{fade:.5})}),n.onShout&&n.onShout()),s=null};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",()=>{s=null}),e.addEventListener("pointerleave",()=>{s=null})}if(t.mode==="thumb"&&window.IntersectionObserver){n.wait=!0;let s=new IntersectionObserver(r=>{r.some(a=>a.isIntersecting)&&(n.wait=!1,s.disconnect())},{rootMargin:"150px"});s.observe(e)}return!n.wait&&t.mode!=="thumb"&&this.load(n),n}async load(e){if(!e.loading){e.loading=!0;try{e.a=await this.fighter(e.h,e.dead,e.vis,e.mode==="thumb"?"low":"high"),e.cv.classList.add("ready"),e.onReady&&e.onReady()}catch(t){console.warn("전사 그리기 실패",t),e.failed=!0,e.onFail&&e.onFail(t)}}}warm(e){let t=document.createElement("canvas");this.draw({cv:t,stage:e.tick?e:Object.assign({tick(){},kick:0,h:1},e),w:64,hh:96,yaw:.3,mode:"roll"},performance.now(),.001)}roll(e,t){let n={cv:e,stage:t,a:t.a,h:t.d.h,yaw:.3,mode:"roll"};return e._s=n,e.classList.add("ready"),this.views.add(n),n}adopt(e,t){this.cache.set(Ld(e,!1),Promise.resolve(t))}draw(e,t,n){this.init(),e.stage&&(e.stage.tick(n),e.a=e.stage.actor);let s=e.cv,r=Math.min(e.stage?1.6:2,window.devicePixelRatio||1),a=Math.max(2,Math.round((e.w||s.clientWidth)*(e.w?1:r))),o=Math.max(2,Math.round((e.hh||s.clientHeight)*(e.w?1:r)));if(a<8||o<8)return!1;let l=e.a,c=e.mode==="bust"||e.mode==="thumb";(this.W!==a||this.Hh!==o)&&(this.r.setSize(a,o,!1),this.W=a,this.Hh=o),(s.width!==a||s.height!==o)&&(s.width=a,s.height=o),l.yaw=e.yaw,l.base.set(0,0,0),l.scale=e.stage?e.stage.h*(1+.02*e.stage.kick):1,l.cu!==t?(l.update(n),l.cu=t):(l.f.root.rotation.y=e.yaw,l.f.root.updateMatrixWorld(!0));let h=this.c;if(h.aspect=a/o,c){let u=l.wpos("head"),d=e.mode==="thumb";h.fov=16;let p=(d?1.02:1.55)*Math.max(1,.8/h.aspect);h.position.set(u.x*.6,u.y+.02,p),h.lookAt(u.x*.75,u.y-(d?0:.055),0),this.floor.visible=!1}else{h.fov=20;let u=1.24,d=u/2/Math.tan(h.fov*Math.PI/360)*Math.max(1,.62/u/h.aspect);if(h.position.set(0,.62,d),h.lookAt(0,.53,0),this.floor.visible=!0,e.stage&&e.stage.zoom>.002){let p=e.stage.zoom,v=l.wpos("head"),g=v.y+.03*l.scale,m=Math.max(.7,.44/h.aspect)*l.scale;h.position.set(v.x*p,.62+(g-.62)*p,d+(m-d)*p),h.lookAt(v.x*p,.53+(g-.53)*p,0)}}h.updateProjectionMatrix(),this.s.add(l.f.root),this.r.render(this.s,h),this.s.remove(l.f.root);let f=s.getContext("2d");return f.clearRect(0,0,a,o),f.drawImage(this.r.domElement,0,0),e.drawn=!0,!0}tick(e){if(this.paused)return;let t=Math.min(.06,(e-this.last)/1e3),n=!1;for(let a of this.views)a.stage&&(n=!0);let s=Math.min(.16,(e-this.last)/1e3);if(t<(n?.012:.028))return;this.last=e;let r=0;for(let a of this.views){if(!a.cv.isConnected){this.views.delete(a);continue}if(a.failed||a.wait)continue;if(!a.a){a.mode==="thumb"&&!a.loading&&!this.busy&&(this.busy=!0,this.load(a).finally(()=>{this.busy=!1}));continue}if(a.mode==="thumb"){!a.drawn&&r++<1&&this.draw(a,e,.001)&&(a.a=null,this.views.delete(a));continue}if(a.static&&a.drawn)continue;let o=a.cv.getBoundingClientRect();o.bottom<-40||o.top>innerHeight+40||this.draw(a,e,a.stage?s:t)}}async bust(e,t,n,s){let r=await this.fighter(e,!1,s,"high"),a=document.createElement("canvas");return this.draw({cv:a,a:r,w:t,hh:n,yaw:.28,mode:"bust"},performance.now(),.001),a}free(){this.paused=!0;for(let[,e]of this.cache)Promise.resolve(e).then(t=>t.f.dispose()).catch(()=>{});this.cache.clear(),this.views.clear(),this.r&&(this.r.dispose(),this.r.forceContextLoss(),this.r=null,this.s=null,this.W=0)}resume(){this.paused=!1}};var Ra=()=>new Promise(i=>setTimeout(i,12)),Uv=i=>i*i*(3-2*i),Zh=.15,Nv=.38;async function Fd(i,e){await Promise.all([gi(),is()]),await Ra();let t=async r=>{let a=await Er(r,{q:"high",vis:{}});await Ra();let o=new ns(a);return o.scale=1,o.lookW=0,o.play("idle",{fade:0}),o},n=new $h(i);n.a=await t(i.h);for(let r of i.hairs)n.hair.push(await t(r));let s=n.a.f;n.k0=Gh(s,i.g0),await Ra();for(let r of i.steps)if(r.geo)for(let a of[...r.cands,r.fin])a.k=Gh(s,a.g),await Ra();return i.steps.forEach(r=>r.cands.concat(r.fin).forEach(a=>{a.g.eyeColor&&r.eye&&(a.tex=s.eyeTex(a.g.eyeColor).t)})),e&&!e.paused&&(n.reset(),e.warm(n),await Ra(),n.hair.forEach(r=>e.warm({actor:r,zoom:1}))),n.reset(),n}var $h=class{constructor(e){this.d=e,this.hair=[],this.zoom=0,this.zt=0,this.h=.8,this.ht=.8,this.kick=0,this.i=-1,this.done=!1}get actor(){return this.show||this.a}reset(){let e=this.a.f,t=e.u;this.fin={tint:t.uTint.value.clone(),scalp:t.uScalp.value,stub:t.uStub.value,tat:t.uTat.value,scar:t.uScar.value,eye:e.meshes.find(n=>n.userData.it&&n.userData.it.id==="low-poly")},this.saved?this.fin=this.saved:(this.saved=this.fin,this.fin.eyeMap=this.fin.eye&&this.fin.eye.material.map),this.ka=this.kb=this.k0,this.t=1,Yl(e,this.k0,this.k0,1),t.uTat.value=0,t.uScar.value=0,t.uScalp.value=0,t.uStub.value=0,t.uPale.value=1,t.uTint.value.setRGB(.95,.95,.97),this.hairOn(!1),e.stumps.forEach(n=>this.stump(n,!1))}hairOn(e){let t=this.a.f;t.meshes.forEach(n=>{n.userData.tag==="hair"&&(n.visible=e)}),t.extra.visible=e}stump(e,t){e.b.scale.setScalar(t?.001:1),e.add.forEach(n=>n.visible=t)}play(e){this.cb=e,this.run=!0,this.wait=.5}to(e){let t=this.a.f,n=t.u,s=this.s;e.k&&(this.ka=this.kb,this.kb=e.k,this.t=0),s.skin&&(n.uPale.value=0,this.tf=n.uTint.value.clone(),this.tt=t.tintOf(e.g.skin),this.tk=0),e.tex&&this.fin.eye&&(this.fin.eye.material.map=e.tex),s.tall&&(this.ht=e.tall)}next(){this.i++;let e=this.s=this.d.steps[this.i];if(!e){this.end();return}this.j=0,this.zt=e.cam,this.cb.step(this.i,e),this.lead=Math.abs(this.zoom-this.zt)>.3?.34:.05,this.c=null}lock(){let e=this.a.f,t=e.u,n=this.s,s=this.fin;this.show=null,n.skin&&(this.tt=s.tint),n.key==="body"&&(t.uTat.value=s.tat),n.key==="face"&&(t.uScar.value=s.scar),n.key==="arm"&&e.stumps.forEach(r=>r.arm&&this.stump(r,!0)),n.key==="leg"&&e.stumps.forEach(r=>!r.arm&&this.stump(r,!0)),n.eye&&s.eye&&(s.eye.material.map=s.eyeMap),n.hair&&(this.hairOn(!0),t.uScalp.value=s.scalp,t.uStub.value=s.stub),this.kick=1,this.hold=Nv,this.cb.lock(this.i,n)}end(){this.run=!1,this.done=!0,this.a.f.u.uTint.value.copy(this.fin.tint),this.zt=0,this.ht=1,this.cb.done()}finish(){let e=this.a.f,t=e.u,n=this.fin,s=this.d.steps.filter(r=>r.geo).pop();this.show=null,this.tk=1,this.tt=null,Yl(e,s.fin.k,s.fin.k,1),this.ka=this.kb=s.fin.k,this.t=1,t.uPale.value=0,t.uTint.value.copy(n.tint),t.uTat.value=n.tat,t.uScar.value=n.scar,t.uScalp.value=n.scalp,t.uStub.value=n.stub,n.eye&&(n.eye.material.map=n.eyeMap),this.hairOn(!0),e.stumps.forEach(r=>this.stump(r,!0)),this.run=!1,this.done=!0,this.zt=0,this.ht=1,this.h=1}tick(e){if(this.zoom+=(this.zt-this.zoom)*(1-Math.exp(-e*6)),this.h+=(this.ht-this.h)*(1-Math.exp(-e*9)),this.kick=Math.max(0,this.kick-e*3.2),this.t<1&&(this.t=Math.min(1,this.t+e/Zh),Yl(this.a.f,this.ka,this.kb,Uv(this.t))),this.tt&&this.tk<1&&(this.tk=Math.min(1,this.tk+e/Zh),this.a.f.u.uTint.value.lerpColors(this.tf,this.tt,this.tk)),!this.run)return;if(this.wait>0){this.wait-=e,this.wait<=0&&this.next();return}if(this.lead>0){this.lead-=e,this.lead<=0&&(this.nextC=0);return}if(this.hold>0){this.hold-=e,this.hold<=0&&this.next();return}if(this.nextC-=e,this.nextC>0)return;let t=this.s;if(this.last){this.last=!1,this.lock();return}let n=this.j<t.cands.length?t.cands[this.j]:t.fin;t.hair&&n!==t.fin&&this.hair.length?this.show=this.hair[this.j%this.hair.length]:this.to(n),this.cb.spin(n.txt,n===t.fin),this.last=n===t.fin,this.j++,this.nextC=t.hair&&n===t.fin?.01:Zh+(this.last?0:.05)}dispose(e){this.hair.forEach(t=>t.f.dispose()),this.hair=[],e||this.a.f.dispose()}};var Ud=document.currentScript,Ov=Ud?Ud.src:"",jl=/^(.*\/)?engine\.js(?:\?v=(\w+))?/.exec(Ov);ud((jl&&jl[1]||"./")+"human/",jl&&jl[2]);var Jh=!1;try{let i=document.createElement("canvas"),e=i.getContext("webgl2");Jh=!!e;let t=e&&e.getExtension("WEBGL_lose_context");t&&t.loseContext()}catch{}var Ia=new Kl;window.BDE={ok:Jh,Battle:Jl,Sound:Wt,studio:Ia,vis:()=>({}),load:()=>Promise.all([gi(),is()]),mount:(i,e)=>Ia.mount(i,Object.assign({vis:window.BDE.vis(e.h)},e)),bust:(i,e,t)=>Ia.bust(i,e,t,window.BDE.vis(i)),prepBirth:i=>Fd(i,Ia),tick:i=>{if(Jh)try{Ia.tick(i)}catch(e){console.error(e)}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
